"""Render the current website walkthrough using the browser-based motion renderer."""
from pathlib import Path
import subprocess

if __name__ == "__main__":
    subprocess.run(
        ["node", str(Path(__file__).with_name("render_walkthrough.cjs"))],
        cwd=Path(__file__).resolve().parents[1],
        check=True,
    )
