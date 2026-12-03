"""Gera os ícones e a imagem Open Graph a partir do símbolo da logo (mark.svg).

Roda dentro do container do Playwright (não há Node/Python com browser no host):

    docker run --rm -v "$PWD":/w -w /w mcr.microsoft.com/playwright/python:v1.49.0-jammy \
      bash -c "pip install -q playwright==1.49.0 && python scripts/brand-assets/generate.py"

Saídas:
  src/app/favicon.ico            16/32/48 px (PNG embutido no ICO)
  src/app/apple-icon.png         180 px, fundo escuro
  src/app/opengraph-image.png    1200x630 (também usada como twitter-image)
  public/icon-192.png            manifest
  public/icon-512.png            manifest
  public/icon-maskable-512.png   manifest (área segura de 80%)
"""

import base64
import struct
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
BASE = '#141118'

mark = (HERE / 'mark.svg').read_text()
mark_uri = 'data:image/svg+xml;base64,' + base64.b64encode(mark.encode()).decode()
og_html = (HERE / 'og.html').read_text().replace('{{MARK}}', mark_uri)


def icon_html(size: int, background: str | None, scale: float) -> str:
    """Símbolo centrado; com fundo, o quadrado é cheio (iOS/Android aplicam a máscara)."""
    bg = background or 'transparent'
    inner = round(size * scale)
    return f"""<html><body style="margin:0;background:transparent">
<div style="width:{size}px;height:{size}px;display:grid;place-items:center;background:{bg}">
<img src="{mark_uri}" style="width:{inner}px;height:{inner}px"></div></body></html>"""


def render(page, html: str, width: int, height: int) -> bytes:
    page.set_viewport_size({'width': width, 'height': height})
    page.set_content(html, wait_until='networkidle')
    return page.screenshot(omit_background=True, clip={'x': 0, 'y': 0, 'width': width, 'height': height})


def write_ico(path: Path, pngs: list[tuple[int, bytes]]) -> None:
    header = struct.pack('<HHH', 0, 1, len(pngs))
    offset = 6 + 16 * len(pngs)
    entries, data = b'', b''
    for size, png in pngs:
        entries += struct.pack('<BBBBHHII', size % 256, size % 256, 0, 0, 1, 32, len(png), offset + len(data))
        data += png
    path.write_bytes(header + entries + data)


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(device_scale_factor=1)

    write_ico(ROOT / 'src/app/favicon.ico', [(s, render(page, icon_html(s, None, 1.0), s, s)) for s in (16, 32, 48)])
    (ROOT / 'src/app/apple-icon.png').write_bytes(render(page, icon_html(180, BASE, 0.68), 180, 180))
    (ROOT / 'public/icon-192.png').write_bytes(render(page, icon_html(192, None, 1.0), 192, 192))
    (ROOT / 'public/icon-512.png').write_bytes(render(page, icon_html(512, None, 1.0), 512, 512))
    (ROOT / 'public/icon-maskable-512.png').write_bytes(render(page, icon_html(512, BASE, 0.6), 512, 512))

    page.set_viewport_size({'width': 1200, 'height': 630})
    page.set_content(og_html, wait_until='networkidle')
    page.wait_for_timeout(500)
    (ROOT / 'src/app/opengraph-image.png').write_bytes(page.screenshot(type='png'))

    browser.close()

print('ok')
