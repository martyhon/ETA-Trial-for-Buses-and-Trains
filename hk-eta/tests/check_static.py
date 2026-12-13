from pathlib import Path
import struct
import json
import re

root = Path(__file__).resolve().parent.parent
required = [
    "index.html", "manifest.json", "sw.js", "icon-192.png",
    "icon-512.png", "README.md", "LICENSE",
]
for name in required:
    assert (root/name).is_file(), f"Missing {name}"
manifest = json.loads((root/"manifest.json").read_text(encoding="utf-8"))
html = (root/"index.html").read_text(encoding="utf-8")
sw = (root/"sw.js").read_text(encoding="utf-8")
assert manifest["start_url"] == "./index.html"
assert 'href="manifest.json"' in html
assert "navigator.serviceWorker.register('sw.js')" in html
for icon in manifest["icons"]:
    name = icon["src"]
    assert (root/name).is_file(), f"Missing manifest icon {name}"
    assert icon["type"] == "image/png"
    dimensions = tuple(map(int, icon["sizes"].split("x")))
    data = (root/name).read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n"
    assert struct.unpack(">II", data[16:24]) == dimensions
    assert name in sw, f"Icon not precached: {name}"
assert "Never cache live ETA" in sw
assert re.search(r"<script>\s*(.*?)\s*</script>", html, flags=re.S)
print("PASS: all required assets, PWA icon formats and references are valid.")
