"""Build drainage3d.html: one self-contained file (three.js + drawing underlay inlined).

usage: python3 src/build.py <three.min.js> <OrbitControls.js> <underlay.jpg>
"""
import base64
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parent.parent
three, orbit, underlay = (pathlib.Path(p) for p in sys.argv[1:4])
html = (root / "src" / "drainage3d.template.html").read_text()
html = (html.replace("__THREE__", three.read_text())
            .replace("__ORBIT__", orbit.read_text())
            .replace("__UNDERLAY__", base64.b64encode(underlay.read_bytes()).decode()))
(root / "drainage3d.html").write_text(html)
print("wrote", root / "drainage3d.html", len(html) // 1024, "KB")
