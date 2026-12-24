"""Build the standalone game and arcade, checking the 13 KiB limit."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo
from shutil import make_archive
import re

root = Path(__file__).resolve().parent
public = root / "public"
game = (public / "race/index.html").read_bytes().replace(b"\r\n", b"\n")
archive = root / "night-shift.zip"
with ZipFile(archive, "w") as z:
    z.writestr(ZipInfo("index.html"), game, compress_type=ZIP_DEFLATED, compresslevel=9)
with ZipFile(archive) as z:
    assert z.namelist() == ["index.html"] and z.read("index.html") == game
size = archive.stat().st_size
print(f"Night Shift: {size} bytes zipped, {13312-size} bytes free")
if size > 13312:
    raise SystemExit("Over 13 KiB")
home = public / "index.html"
page = home.read_text(encoding="utf8")
updated, count = re.subn(r"('race','Night Shift','Racing',')[\d.]+ KiB", rf"\g<1>{size/1024:.1f} KiB", page)
assert count == 1
if updated != page:
    home.write_text(updated,encoding="utf8")
path = make_archive(str(root / "arcade-static"), "zip", public)
with ZipFile(path) as z:
    assert z.testzip() is None and z.read("race/index.html").replace(b"\r\n",b"\n") == game
