#!/usr/bin/env python3
"""Check internal links/asset references in the built Jekyll site.

Usage:
    python3 scripts/check_links.py <site_dir> [baseurl]

Walks every .html file under <site_dir>, extracts href/src attributes,
and verifies that internal targets (root-relative or relative, after
stripping an optional baseurl prefix) exist in the output directory.
External URLs (http/https/mailto/tel/data/#) are skipped. Fragments are
not validated. Exits 1 and prints each broken reference when found.
"""

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote


class RefCollector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("href", "src") and value:
                self.refs.append(value)


def resolve(site_dir: Path, baseurl: str, ref: str, page: Path):
    parsed = urlparse(ref)
    path = unquote(parsed.path)
    if not path:
        return None
    if path.startswith("//"):
        return None
    if baseurl and (path == baseurl or path.startswith(baseurl + "/")):
        path = path[len(baseurl):] or "/"
    if path.startswith("/"):
        target = site_dir / path.lstrip("/")
    else:
        target = (page.parent / path)
    # Normalize ../ and ./ segments without touching the filesystem.
    parts = []
    for part in target.parts:
        if part in ("", "."):
            continue
        if part == "..":
            if parts:
                parts.pop()
        else:
            parts.append(part)
    target = site_dir.joinpath(*parts) if parts else site_dir
    if path.endswith("/") or target.is_dir():
        target = target / "index.html"
    return target


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    site_dir = Path(sys.argv[1]).resolve()
    baseurl = sys.argv[2] if len(sys.argv) > 2 else ""
    if baseurl == "/":
        baseurl = ""

    broken = []
    checked = 0
    for page in sorted(site_dir.rglob("*.html")):
        collector = RefCollector()
        collector.feed(page.read_text(encoding="utf-8", errors="ignore"))
        for ref in collector.refs:
            if ref.startswith(("#", "mailto:", "tel:", "data:", "http://", "https://")):
                continue
            target = resolve(site_dir, baseurl, ref, page)
            if target is None:
                continue
            checked += 1
            if not target.exists():
                broken.append((page.relative_to(site_dir), ref))

    if broken:
        print(f"BROKEN internal references ({len(broken)}):")
        for page, ref in broken:
            print(f"  {page} -> {ref}")
        return 1
    print(f"OK: {checked} internal references checked, none broken.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
