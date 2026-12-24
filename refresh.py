"""Refresh reviewed public releases without copying their Git history."""
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent
RELEASES = {
    "dungeon": ("dungeon-descent", "29e603e3ad75496e600de2cbb5fa37692809b2d1", 13),
    "dungeon-64k": ("dungeon-descent-64k", "b16edccdf0da36a1516c428a3fa80b6536c27d1c", 64),
}

def build(folder, repo, revision, budget, work):
    work.mkdir()
    def run(*args):
        subprocess.run(args, cwd=work, check=True)
    run("git", "init", "-q")
    run("git", "fetch", "-q", "--depth=1", "--no-tags",
        f"https://github.com/EdwardAThomson/{repo}.git", revision)
    run("git", "-c", "core.autocrlf=false", "checkout", revision, "--",
        "index.html", "build.mjs", "package.json", "package-lock.json")
    run(shutil.which("npm"), "ci", "--ignore-scripts", "--no-audit", "--no-fund")
    run("node", "build.mjs")
    data = (work / "dist/index.html").read_bytes()
    archive = work / "dist/game.zip"
    size = archive.stat().st_size
    with ZipFile(archive) as z:
        if z.read("index.html") != data or size > budget * 1024:
            raise ValueError(f"Invalid build for {folder}")
    return data, size

with tempfile.TemporaryDirectory() as temp:
    builds = {folder: build(folder, *spec, Path(temp)/folder)
              for folder, spec in RELEASES.items()}
page = ROOT / "public/index.html"
html = page.read_text(encoding="utf8")
for folder, (data, size) in builds.items():
    html, count = re.subn(rf"('{folder}','[^']+','[^']+',')[\d.]+ KiB",
                          rf"\g<1>{size/1024:.1f} KiB", html)
    if count != 1:
        raise ValueError(folder)
for folder, (data, _) in builds.items():
    target = ROOT / "public" / folder
    target.mkdir(exist_ok=True)
    (target / "index.html").write_bytes(data)
page.write_bytes(html.encode())
