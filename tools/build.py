#!/usr/bin/env python3
"""Fügt gemeinsame Teile (Header, Footer) in alle Seiten ein.

Die Seiten bleiben statische HTML-Dateien (Hosting unverändert, Ergebnis wird committed).
Quelle der Wahrheit:
  partials/header.{de,en}.html   Kopfbereich inkl. Navigation (Platzhalter siehe unten)
  partials/footer.{de,en}.html   Fußbereich
  partials/logo-{svg,anim}.{de,en}.html   Logo-Varianten (anim = Startseite)
  tools/pages.json               seitenspezifische Werte je Datei
Platzhalter im Header: {{LOGO}} {{LOGO_HREF}} {{LANG_HREF}} {{CTA_HREF}};
die aktive Navigation wird über "active" (Ziel-Link) mit aria-current="page" markiert.

Aufruf:  python3 tools/build.py          (schreibt die Seiten neu)
         python3 tools/build.py --check  (Exit 1, wenn eine Seite nicht aktuell ist; für CI/Review)
Neue Seite: Datei anlegen mit <!-- @include:header --><!-- @end:header --> bzw. footer
und einen Eintrag in tools/pages.json ergänzen.
"""
import hashlib, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = json.loads((ROOT / "tools/pages.json").read_text(encoding="utf-8"))
P = lambda n: (ROOT / "partials" / n).read_text(encoding="utf-8").rstrip("\n")

def render_header(lang, cfg):
    h = P(f"header.{lang}.html")
    h = h.replace("{{LOGO}}", P(f"logo-{cfg['logo']}.{lang}.html"))
    h = h.replace("{{LOGO_HREF}}", cfg["logo_href"]).replace("{{LANG_HREF}}", cfg["lang_href"]).replace("{{CTA_HREF}}", cfg["cta_href"])
    if cfg.get("active"):
        a = cfg["active"]
        h = h.replace(f'<a href="{a}"', f'<a href="{a}" aria-current="page"')
    return h

def block(name, body):
    return f"<!-- @include:{name} -->\n{body}\n<!-- @end:{name} -->"

# Dateien, deren Links eine Versionsnummer (Prüfsumme) bekommen, damit Browser nach
# einer Änderung nicht die alte Kopie aus dem Cache mit neuem HTML mischen.
VERSIONED = ("css/chrome.css", "js/nav.js")

def add_versions(s):
    for f in VERSIONED:
        v = hashlib.sha256((ROOT / f).read_bytes()).hexdigest()[:8]
        s = re.sub(rf'"{re.escape(f)}(\?v=\w+)?"', f'"{f}?v={v}"', s)
    return s

def build(name, cfg):
    lang = "en" if name.startswith("en-") else "de"
    s = (ROOT / name).read_text(encoding="utf-8")
    for key, body in (("header", render_header(lang, cfg)), ("footer", P(f"footer.{lang}.html"))):
        pat = re.compile(rf"<!-- @include:{key} -->.*?<!-- @end:{key} -->", re.S)
        if not pat.search(s):
            raise SystemExit(f"{name}: Marker @include:{key} fehlt")
        s = pat.sub(lambda m: block(key, body), s, count=1)
    return add_versions(s)

def main():
    check = "--check" in sys.argv
    stale = []
    for name, cfg in sorted(PAGES.items()):
        new = build(name, cfg)
        path = ROOT / name
        if path.read_text(encoding="utf-8") != new:
            stale.append(name)
            if not check:
                path.write_text(new, encoding="utf-8")
    if check:
        print("veraltet:", ", ".join(stale) if stale else "keine")
        sys.exit(1 if stale else 0)
    print(f"{len(stale)} Seiten aktualisiert, {len(PAGES)-len(stale)} unverändert")

main()
