"""Studio vocal denoiser: 2-pass spectral gating (noisereduce) + FFmpeg gate & broadcast polish."""

import argparse
import subprocess
from pathlib import Path
import librosa
import noisereduce as nr
import numpy as np
import soundfile as sf


def denoise_to_studio_wav(src: Path, dst: Path):
    dst.parent.mkdir(parents=True, exist_ok=True)
    tmp_raw = dst.with_suffix(".pre.wav")
    tmp_nr = dst.with_suffix(".nr.wav")

    # 1. Decode to 24kHz mono float WAV with gentle highpass
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(src),
            "-af", "highpass=f=85,lowpass=f=11000",
            "-ac", "1", "-ar", "24000",
            str(tmp_raw),
        ],
        check=True,
        capture_output=True,
    )

    # 2. Two-pass spectral noise reduction (stationary hiss + non-stationary room noise)
    y, sr = librosa.load(str(tmp_raw), sr=24000, mono=True)
    y_clean = nr.reduce_noise(y=y, sr=sr, stationary=True, prop_decrease=0.92, n_std_thresh_stationary=1.2)
    y_clean = nr.reduce_noise(y=y_clean, sr=sr, stationary=False, prop_decrease=0.78, time_mask_smooth_ms=64)
    sf.write(str(tmp_nr), y_clean.astype(np.float32), sr, subtype="PCM_16")

    # 3. Clean studio noise gate on pauses + gentle compression + -16 LUFS loudnorm
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(tmp_nr),
            "-af", (
                "agate=threshold=-36dB:ratio=6:attack=5:release=110,"
                "acompressor=threshold=-20dB:ratio=2.2:attack=8:release=80,"
                "loudnorm=I=-16:TP=-1.5:LRA=8"
            ),
            "-ac", "1", "-ar", "24000", "-sample_fmt", "s16",
            str(dst),
        ],
        check=True,
        capture_output=True,
    )

    tmp_raw.unlink(missing_ok=True)
    tmp_nr.unlink(missing_ok=True)
    print(f"[denoise] Studio-cleaned WAV saved -> {dst}")


def main():
    parser = argparse.ArgumentParser(description="Deep-denoise voice recordings to studio noise floor.")
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    denoise_to_studio_wav(args.input, args.output)


if __name__ == "__main__":
    main()
