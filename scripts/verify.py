#!/usr/bin/env python3
"""E2E verification: crawl the built site, check every page, link, and image."""
import re
import sys
import urllib.request
import urllib.error
from collections import defaultdict

BASE = "http://localhost:4321"
ROUTES = [
    "/", "/coaching", "/coaching/online", "/coaching/programs",
    "/store", "/shotanalyzer", "/about", "/team", "/book",
    "/new-athlete", "/contact", "/faq", "/disclaimer", "/404",
]

UA = {"User-Agent": "verify-bot"}


def get(path):
    url = BASE + path
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception as e:  # noqa: BLE001
        return None, str(e)


def head_ok(path):
    url = BASE + path
    try:
        req = urllib.request.Request(url, headers=UA, method="GET")
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status == 200
    except Exception:
        return False


errors = []
warnings = []
checked_assets = {}
internal_links = set()

print("== Page status checks ==")
pages_html = {}
for route in ROUTES:
    status, body = get(route)
    ok = status == 200
    print(f"  {'OK ' if ok else 'ERR'} {status}  {route}")
    if not ok:
        errors.append(f"{route} returned {status}")
    else:
        pages_html[route] = body

print("\n== Asset + link extraction ==")
img_re = re.compile(r'(?:src|href)="(/[^"]*\.(?:jpg|jpeg|png|webp|svg|css|js|xml|ico))"')
link_re = re.compile(r'href="(/[^"#?]*)"')

for route, body in pages_html.items():
    for m in img_re.finditer(body):
        checked_assets.setdefault(m.group(1), []).append(route)
    for m in link_re.finditer(body):
        internal_links.add(m.group(1))

# Verify every referenced static asset resolves
print(f"Checking {len(checked_assets)} unique static assets...")
asset_fail = 0
for asset, where in sorted(checked_assets.items()):
    if not head_ok(asset):
        asset_fail += 1
        errors.append(f"MISSING asset {asset} (referenced on {where[0]})")
        print(f"  ERR  {asset}  <- {where[0]}")
if asset_fail == 0:
    print("  All static assets resolve (200).")

# Verify every internal link target resolves
print(f"\nChecking {len(internal_links)} unique internal links...")
link_fail = 0
for link in sorted(internal_links):
    target = link.rstrip("/") or "/"
    if not head_ok(link):
        link_fail += 1
        errors.append(f"BROKEN link {link}")
        print(f"  ERR  {link}")
if link_fail == 0:
    print("  All internal links resolve (200).")

# Basic content / SEO sanity per page
print("\n== SEO / content sanity ==")
for route, body in pages_html.items():
    h1 = len(re.findall(r"<h1[ >]", body))
    has_title = "<title>" in body
    has_desc = 'name="description"' in body
    has_canonical = 'rel="canonical"' in body
    if h1 != 1:
        warnings.append(f"{route}: found {h1} <h1> (expected 1)")
    if not (has_title and has_desc and has_canonical):
        warnings.append(f"{route}: missing title/description/canonical")
print(f"  {len(warnings)} warning(s).")

print("\n================ SUMMARY ================")
print(f"Pages checked:    {len(ROUTES)}")
print(f"Assets checked:   {len(checked_assets)}")
print(f"Links checked:    {len(internal_links)}")
print(f"Errors:           {len(errors)}")
print(f"Warnings:         {len(warnings)}")
for w in warnings:
    print(f"  ! {w}")
for e in errors:
    print(f"  X {e}")
print("=========================================")
sys.exit(1 if errors else 0)
