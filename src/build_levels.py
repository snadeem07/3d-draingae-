"""Build levels.html (high-level vs low-level pipe view) from the exported model JSON.

usage: node src/export_model.js model.json && python3 src/build_levels.py model.json src/underlay.jpg
"""
import base64
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parent.parent
data, underlay = (pathlib.Path(p) for p in sys.argv[1:3])
html = (root / "src" / "levels.template.html").read_text()
html = (html.replace("__DATA__", data.read_text())
            .replace("__UNDERLAY__", base64.b64encode(underlay.read_bytes()).decode()))
(root / "levels.html").write_text(html)
print("wrote", root / "levels.html", len(html) // 1024, "KB")
