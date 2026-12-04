"""Package the game with the Yandex Games SDK entry point."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent
destination = ROOT / "station-nord-yandex.zip"
page = (ROOT / "index.html").read_text(encoding="utf-8-sig")
marker = "<!-- SDK_SLOT -->"
if page.count(marker) != 1:
    raise ValueError("Expected one SDK insertion point")
with ZipFile(destination, "w", ZIP_DEFLATED) as archive:
    archive.writestr("index.html", page.replace(marker, '<script src="/sdk.js"></script>'))
    for relative in ("game.css", "game.js"):
        archive.write(ROOT / relative, relative)
    for asset in sorted((ROOT / "assets").glob("*.webp")):
        archive.write(asset, asset.relative_to(ROOT).as_posix())
print(destination)

