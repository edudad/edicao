"""Local audio-driven lip-sync using Wav2Lip GAN ONNX with AMD DirectML GPU acceleration."""

import argparse
import subprocess
from pathlib import Path
import cv2
import librosa
import numpy as np
import onnxruntime as ort
import requests

MODEL_URLS = [
    "https://huggingface.co/crj/dl-ws/resolve/main/wav2lip_gan.onnx",
    "https://huggingface.co/bluefoxcreation/Wav2lip-Onnx/resolve/main/wav2lip_gan.onnx",
]
MODELS_DIR = Path(__file__).resolve().parent.parent / "models"


def ensure_model(model_path: Path) -> Path:
    if model_path.exists() and model_path.stat().st_size > 50_000_000:
        return model_path
    model_path.parent.mkdir(parents=True, exist_ok=True)
    for url in MODEL_URLS:
        try:
            print(f"[wav2lip] Downloading {url}...")
            with requests.get(url, stream=True, timeout=120) as r:
                r.raise_for_status()
                with model_path.open("wb") as f:
                    for chunk in r.iter_content(chunk_size=1024 * 512):
                        f.write(chunk)
            if model_path.stat().st_size > 50_000_000:
                print(f"[wav2lip] Saved model to {model_path}")
                return model_path
        except Exception as exc:
            print(f"[wav2lip] Failed {url}: {exc}")
    raise RuntimeError("Could not download wav2lip_gan.onnx from any mirror.")


def compute_mels(audio_path: Path, fps: float, num_frames: int) -> list[np.ndarray]:
    wav, _ = librosa.load(str(audio_path), sr=16000)
    # Pre-emphasis + standard Wav2Lip mel parameters
    wav = np.append(wav[0], wav[1:] - 0.97 * wav[:-1])
    stft = np.abs(librosa.stft(wav, n_fft=800, hop_length=200, win_length=800))
    mel_basis = librosa.filters.mel(sr=16000, n_fft=800, n_mels=80, fmin=55, fmax=7600)
    mel = np.dot(mel_basis, stft)
    mel = 20 * np.log10(np.maximum(1e-5, mel)) - 20.0
    mel = np.clip((2 * 4.0) * ((mel + 100.0) / 100.0) - 4.0, -4.0, 4.0)

    mel_step_size = 16
    mel_idx_multiplier = 80.0 / fps
    chunks = []
    for i in range(num_frames):
        start_idx = int(i * mel_idx_multiplier)
        if start_idx + mel_step_size > mel.shape[1]:
            chunk = mel[:, -mel_step_size:]
        else:
            chunk = mel[:, start_idx : start_idx + mel_step_size]
        if chunk.shape[1] < mel_step_size:
            chunk = np.pad(chunk, ((0, 0), (0, mel_step_size - chunk.shape[1])), mode="edge")
        chunks.append(chunk.astype(np.float32))
    return chunks


def detect_face_boxes(frames: list[np.ndarray]) -> list[tuple[int, int, int, int]]:
    h_img, w_img = frames[0].shape[:2]
    detector = None
    try:
        cascade_path = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
        cls = getattr(cv2, "CascadeClassifier", None) or getattr(getattr(cv2, "objdetect", None), "CascadeClassifier", None)
        if cls is not None:
            detector = cls(cascade_path)
    except Exception:
        detector = None

    boxes = []
    last_box = None
    # Clean studio portrait default for 9:16 720x1280 centered presenter (face around y=18%-50%, x=26%-74%)
    default_box = (int(w_img * 0.25), int(h_img * 0.16), int(w_img * 0.75), int(h_img * 0.54))

    for idx, frame in enumerate(frames):
        if detector is not None and (idx % 2 == 0 or last_box is None):
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = detector.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(80, 80))
            if len(faces) > 0:
                x, y, w, h = max(faces, key=lambda b: b[2] * b[3])
                y1 = max(0, y - int(h * 0.05))
                y2 = min(h_img, y + int(h * 1.12))
                x1 = max(0, x - int(w * 0.05))
                x2 = min(w_img, x + int(w * 1.05))
                last_box = (x1, y1, x2, y2)
        if last_box is None:
            last_box = default_box
        boxes.append(last_box)

    arr = np.array(boxes, dtype=np.float32)
    smoothed = []
    for i in range(len(boxes)):
        s = max(0, i - 4)
        e = min(len(boxes), i + 5)
        b = np.mean(arr[s:e], axis=0).astype(int)
        smoothed.append((int(b[0]), int(b[1]), int(b[2]), int(b[3])))
    return smoothed


def make_feather_mask(h: int, w: int) -> np.ndarray:
    mask = np.zeros((h, w), dtype=np.float32)
    cv2.ellipse(mask, (w // 2, int(h * 0.62)), (int(w * 0.44), int(h * 0.34)), 0, 0, 360, 1.0, -1)
    mask = cv2.GaussianBlur(mask, (0, 0), sigmaX=max(5, w * 0.06), sigmaY=max(5, h * 0.06))
    return mask[:, :, None]


def run_lipsync(video_in: Path, audio_in: Path, output_mp4: Path, fps: float = 30.0):
    model_path = ensure_model(MODELS_DIR / "wav2lip_gan.onnx")

    # Get audio duration
    dur = float(
        subprocess.check_output(
            [
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1", str(audio_in),
            ],
            text=True,
        ).strip()
    )
    total_frames = int(np.ceil(dur * fps))

    # Read source video frames (we loop cleanly if source is shorter than audio)
    cap = cv2.VideoCapture(str(video_in))
    src_frames = []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        src_frames.append(frame)
    cap.release()
    if not src_frames:
        raise RuntimeError(f"Could not read frames from {video_in}")

    print(f"[wav2lip] Source frames: {len(src_frames)}, target frames: {total_frames} ({dur:.2f}s @ {fps}fps)")
    src_boxes = detect_face_boxes(src_frames)
    mel_chunks = compute_mels(audio_in, fps, total_frames)

    # Prefer AMD DirectML GPU, fall back to CPU cleanly
    available = ort.get_available_providers()
    providers = ["DmlExecutionProvider", "CPUExecutionProvider"] if "DmlExecutionProvider" in available else ["CPUExecutionProvider"]
    print(f"[wav2lip] ONNX Runtime providers: {providers}")
    sess = ort.InferenceSession(str(model_path), providers=providers)
    in_names = [inp.name for inp in sess.get_inputs()]
    # Identify which input is audio (shape [B, 1, 80, 16]) vs video (shape [B, 6, 96, 96])
    mel_name = next((inp.name for inp in sess.get_inputs() if 80 in [d for d in inp.shape if isinstance(d, int)]), in_names[0])
    vid_name = next(n for n in in_names if n != mel_name)

    h_out, w_out = src_frames[0].shape[:2]
    temp_silent = output_mp4.with_suffix(".silent.mp4")
    temp_silent.parent.mkdir(parents=True, exist_ok=True)
    writer = cv2.VideoWriter(str(temp_silent), cv2.VideoWriter_fourcc(*"mp4v"), fps, (w_out, h_out))

    batch_size = 16
    for start in range(0, total_frames, batch_size):
        end = min(total_frames, start + batch_size)
        vid_batch = []
        mel_batch = []
        meta = []
        for idx in range(start, end):
            src_idx = idx % len(src_frames)
            frame = src_frames[src_idx]
            x1, y1, x2, y2 = src_boxes[src_idx]
            face = cv2.resize(frame[y1:y2, x1:x2], (96, 96))
            face_masked = face.copy()
            face_masked[48:, :, :] = 0
            inp = np.concatenate((face_masked, face), axis=2) / 255.0
            inp = np.transpose(inp, (2, 0, 1)).astype(np.float32)
            vid_batch.append(inp)
            mel_batch.append(mel_chunks[idx][None, :, :])
            meta.append((src_idx, x1, y1, x2, y2))

        pred = sess.run(None, {
            vid_name: np.stack(vid_batch, axis=0),
            mel_name: np.stack(mel_batch, axis=0),
        })[0]
        pred = np.transpose(pred, (0, 2, 3, 1)) * 255.0
        pred = np.clip(pred, 0, 255).astype(np.uint8)

        for p_img, (src_idx, x1, y1, x2, y2) in zip(pred, meta):
            out_frame = src_frames[src_idx].copy()
            bh, bw = y2 - y1, x2 - x1
            resized = cv2.resize(p_img, (bw, bh))
            mask = make_feather_mask(bh, bw)
            roi = out_frame[y1:y2, x1:x2].astype(np.float32)
            blended = resized.astype(np.float32) * mask + roi * (1.0 - mask)
            out_frame[y1:y2, x1:x2] = blended.astype(np.uint8)
            writer.write(out_frame)

    writer.release()

    # Re-encode cleanly with H.264 + exact cloned audio
    cmd = [
        "ffmpeg", "-y",
        "-i", str(temp_silent),
        "-i", str(audio_in),
        "-map", "0:v", "-map", "1:a",
        "-c:v", "libx264", "-preset", "fast", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart",
        str(output_mp4),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg mux failed:\n{res.stderr}")
    temp_silent.unlink(missing_ok=True)
    print(f"[wav2lip] DONE -> {output_mp4}")


def main():
    parser = argparse.ArgumentParser(description="Local Wav2Lip ONNX DirectML lip-sync.")
    parser.add_argument("--video", type=Path, required=True)
    parser.add_argument("--audio", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--fps", type=float, default=30.0)
    args = parser.parse_args()
    run_lipsync(args.video, args.audio, args.out, args.fps)


if __name__ == "__main__":
    main()
