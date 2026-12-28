#!/usr/bin/env python3
# Prüft die Website vor dem Online-Stellen, ganz ohne Internet:
# fehlende Dateien, alle 4 Sprachen vollständig, Produktseiten passend zu produkte.js,
# Amazon-Produktnummern im richtigen Format, gleiche ?v= überall, Angaben für Suchmaschinen, JavaScript ohne Syntaxfehler.
import os, re, subprocess, sys

WURZEL = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(WURZEL)
SPRACHEN = ["", "en/", "fr/", "it/"]
fehler = []

def lies(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

def dateien(endung):
    for r, d, f in os.walk("."):
        d[:] = [x for x in d if not x.startswith(".")]
        for x in f:
            if x.endswith(endung):
                yield os.path.relpath(os.path.join(r, x))

# 1. Jede Seite gibt es in allen 4 Sprachen
seiten = {p for p in os.listdir(".") if p.endswith(".html")}
for s in SPRACHEN[1:]:
    da = {p for p in os.listdir(s) if p.endswith(".html")}
    for p in sorted(seiten - da):
        fehler.append(f"{s}{p} fehlt (gibt es nur auf Deutsch)")
    for p in sorted(da - seiten):
        fehler.append(f"{s}{p} gibt es, aber nicht auf Deutsch")

# 2. Lokale Verweise in HTML und CSS zeigen auf vorhandene Dateien
for p in dateien(".html"):
    t = lies(p)
    for ziel in re.findall(r'(?:href|src)="([^"#?]+)', t):
        if re.match(r"(https?:|mailto:|tel:|data:|javascript:|/)", ziel):
            continue
        pfad = os.path.normpath(os.path.join(os.path.dirname(p), ziel))
        # Saubere Adressen ohne .html (wie Cloudflare sie ausliefert) zählen auch
        if not (os.path.exists(pfad) or os.path.exists(pfad + ".html")):
            fehler.append(f"{p}: Verweis auf {ziel}, die Datei fehlt")
for p in dateien(".css"):
    for ziel in re.findall(r"url\(['\"]?([^'\")]+)", lies(p)):
        if ziel.startswith(("data:", "http", "#", "%23")):
            continue
        if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(p), ziel))):
            fehler.append(f"{p}: url({ziel}), die Datei fehlt")
# Bilder, Schriften und Videos, die im JavaScript stehen (Kommentare zählen nicht)
for p in dateien(".js"):
    ohne = re.sub(r"/\*[\s\S]*?\*/", "", lies(p))
    for zeile in ohne.splitlines():
        if re.match(r"\s*//", zeile):
            continue
        for ziel in re.findall(r"(?:bilder|schriften|videos)/[A-Za-z0-9._-]+\.[a-z0-9]{2,5}", zeile):
            if not os.path.exists(ziel):
                fehler.append(f"{p}: {ziel} fehlt")

# Gemalte Modellbilder (app.js): Jedes Bild der Liste gibt es in drei Größen, außer es steht noch in MODELLBILDER_OFFEN
app = lies("app.js")
modelle = set(re.findall(r'": "([a-z0-9-]+)"', app.split("const MODELLBILDER = {")[1].split("};")[0]))
# eigene Bilder einzelner Sprachen (andere Farbe oder Packung); der Modellname muss auch in MODELLBILDER stehen
je_sprache = re.findall(r'"([^"]+)": "([a-z0-9-]+)"', app.split("const MODELLBILDER_SPRACHE = {")[1].split("// Ende MODELLBILDER_SPRACHE")[0])
modelle |= {d for _, d in je_sprache}
for n in sorted({n for n, _ in je_sprache}):
    if f'"{n}": "' not in app.split("const MODELLBILDER = {")[1].split("};")[0]:
        fehler.append(f"app.js: {n} steht in MODELLBILDER_SPRACHE, aber nicht in MODELLBILDER")
offen = set(re.findall(r'"([a-z0-9-]+)"', app.split("const MODELLBILDER_OFFEN = new Set([")[1].split("]);")[0]))
for m in sorted(offen - modelle):
    fehler.append(f"app.js: {m} steht in MODELLBILDER_OFFEN, aber nicht in MODELLBILDER")
for m in sorted(modelle):
    da = [os.path.exists(f"bilder/modelle/{m}-{w}.webp") for w in (400, 600, 800)]
    if m not in offen and not all(da):
        fehler.append(f"app.js: Modellbild {m} fehlt unter bilder/modelle/ (400, 600 und 800)")
    if m in offen and all(da):
        fehler.append(f"app.js: Modellbild {m} ist da, steht aber noch in MODELLBILDER_OFFEN")

# 3. Produkte: jedes Produkt hat seine Seite und jede Produktseite ihr Produkt, in jeder Sprache
for s in SPRACHEN:
    ids = re.findall(r'^ {4}id: "([a-z0-9-]+)"', lies(s + "produkte.js"), re.M)
    if not ids:
        fehler.append(f"{s}produkte.js: keine Produkte gefunden")
    for i in ids:
        if not os.path.exists(f"{s}{i}.html"):
            fehler.append(f"{s}produkte.js: Produkt {i} hat keine Seite {s}{i}.html")
    for p in sorted(os.listdir(s or ".")):
        if p.endswith(".html"):
            m = re.search(r'data-produkt="([^"]+)"', lies(s + p))
            if m and m.group(1) not in ids:
                fehler.append(f"{s}{p}: Produkt {m.group(1)} steht nicht in {s}produkte.js")

# 4. Amazon-Produktnummern: 10 Zeichen, nur Großbuchstaben und Ziffern
for s in SPRACHEN:
    m = re.search(r"const ASIN = \{([\s\S]*?)\n\};", lies(s + "produkte.js"))
    if not m:
        fehler.append(f"{s}produkte.js: ASIN-Liste nicht gefunden")
        continue
    for suche, asin in re.findall(r'"([^"]+)":\s*"([^"]*)"', m.group(1)):
        if not re.fullmatch(r"[A-Z0-9]{10}", asin):
            fehler.append(f'{s}produkte.js: "{suche}" hat keine gültige Amazon-Nummer ({asin})')
# Partner-IDs vorhanden
for s in SPRACHEN:
    t = lies(s + "einstellungen.js")
    if not re.search(r'partnerId:\s*"[a-z0-9-]+-2\d"', t):
        fehler.append(f"{s}einstellungen.js: Partner-ID fehlt oder hat ein falsches Format")

# 5. Überall dieselbe Version ?v= (sonst sehen Besucher alte CSS/JS aus dem Browser-Speicher)
versionen = {}
for p in dateien(".html"):
    for v in set(re.findall(r"\?v=(\w+)", lies(p))):
        versionen.setdefault(v, []).append(p)
if len(versionen) > 1:
    fehler.append("Unterschiedliche ?v= auf den Seiten: " + ", ".join(f"{v} ({len(ps)} Seiten)" for v, ps in versionen.items()))

# 5b. Seit 18.11. merkt sich der Browser JS und CSS ein Jahr lang (_headers). Wurde eine solche Datei geändert,
# muss deshalb die Nummer ?v= gegenüber dem letzten Stand auf main erhöht worden sein, sonst sähen Besucher die alte Datei.
try:
    letzte = subprocess.run(["git", "rev-parse", "--verify", "-q", "origin/main"], capture_output=True, text=True)
    if letzte.returncode == 0 and len(versionen) == 1:
        jetzt = next(iter(versionen))
        alt_html = subprocess.run(["git", "show", "origin/main:index.html"], capture_output=True, text=True).stdout
        alt = set(re.findall(r"\?v=(\w+)", alt_html))
        geaendert = [d for d in subprocess.run(["git", "diff", "--name-only", "origin/main", "--", "*.js", "*.css"],
                                               capture_output=True, text=True).stdout.split() if not d.startswith((".github/", "functions/"))]
        if geaendert and alt == {jetzt}:
            fehler.append("JS/CSS geändert, aber ?v=%s ist noch dieselbe wie auf main (Browser würden die alte Datei behalten): %s" % (jetzt, ", ".join(geaendert[:5])))
except Exception:
    pass

# 6. Weiterleitungen zeigen auf vorhandene Seiten
for zeile in lies("_redirects").splitlines():
    teile = zeile.split()
    if len(teile) >= 2 and not zeile.startswith("#"):
        ziel = teile[1].lstrip("/")
        if not (ziel == "" or os.path.exists(ziel) or os.path.exists(ziel + ".html") or os.path.exists(ziel + "index.html")):
            fehler.append(f"_redirects: Ziel {teile[1]} gibt es nicht")

# 7. Für Suchmaschinen: jede Seite mit hreflang hat canonical und og:url auf ihre eigene Adresse,
#    und sitemap.xml ist auf dem Stand (sonst: python3 .github/pruefung/sitemap.py)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sitemap
for datei, adresse, alle in sitemap.seiten():
    t = lies(datei)
    if f'<link rel="canonical" href="{adresse}">' not in t:
        fehler.append(f"{datei}: canonical fehlt oder zeigt nicht auf {adresse}")
    if f'<meta property="og:url" content="{adresse}">' not in t:
        fehler.append(f"{datei}: og:url fehlt oder zeigt nicht auf {adresse}")
    # Große Vorschaubilder in Google (Discover, Bildersuche) erlauben
    if '<meta name="robots" content="max-image-preview:large">' not in t:
        fehler.append(f'{datei}: <meta name="robots" content="max-image-preview:large"> fehlt')
    # Vorschaubild für geteilte Links (WhatsApp, Facebook usw.): muss es im Ordner bilder/ geben
    bild = re.search(r'<meta property="og:image" content="https://myle\.life/([^"?]+)', t)
    if not bild:
        fehler.append(f"{datei}: og:image fehlt")
    elif not os.path.exists(bild.group(1)):
        fehler.append(f"{datei}: og:image {bild.group(1)} gibt es nicht")
if not os.path.exists("sitemap.xml") or lies("sitemap.xml") != sitemap.sitemap():
    fehler.append("sitemap.xml ist nicht auf dem Stand: python3 .github/pruefung/sitemap.py ausführen")
for p in SPRACHEN:
    if not os.path.exists(p + "404.html"):
        fehler.append(f"{p}404.html fehlt")
# Bestätigungen für die Google Search Console und Pinterest auf der Startseite: Verschwinden sie, verliert Lukas den Zugang
if '<meta name="google-site-verification" content="0bX6O5wxhHzRc-fr-dc0sXwMYfErLPbDG_i1_N1fq04" />' not in lies("index.html"):
    fehler.append("index.html: die Google-Bestätigung (google-site-verification) fehlt, sie muss immer im <head> stehen")
if '<meta name="p:domain_verify" content="8ed2aeb5e21a67cf3b7b351a370d2077"/>' not in lies("index.html"):
    fehler.append("index.html: die Pinterest-Bestätigung (p:domain_verify) fehlt, sie muss immer im <head> stehen")
# Vorgerendert (für Suchmaschinen und KI-Suchen ohne JavaScript) und auf dem Stand, JSON-LD ohne Produkt- und
# Bewertungsangaben (sonst: node .github/pruefung/vorrendern.js, Einzelheiten in vorgerendert.py)
import vorgerendert
fehler += vorgerendert.fehler()
# Lukas 05.11.2026: heller Browser = helle Version „Salbei“, dunkler Browser = dunkle Version. Keine Seite erzwingt eine davon.
# Seit 15.11.2026 gibt es den Schalter Hell/Dunkel: Das Skript im <head> setzt die gemerkte Wahl, darum muss es auf jeder Seite stehen.
for p in dateien(".html"):
    if 'localStorage.getItem("myle-design")' not in lies(p).split("</head>", 1)[0]:
        fehler.append(f'{p}: Das Skript für den Schalter Hell/Dunkel fehlt im <head> (aus saugroboter.html übernehmen)')
    if "data-theme=" in lies(p).split("<head>", 1)[0]:
        fehler.append(f'{p}: <html> hat data-theme, die Seite soll dem Browser folgen (hell = Salbei, dunkel = dunkel)')
# Besucherstatistik: app.js lädt das Cloudflare-Zählskript nach, wenn Cloudflare es nicht selbst eingefügt hat (seit 09.11.2026).
# Jede Seite muss deshalb app.js laden, und app.js muss das Zählskript mit dem Token enthalten.
if "fc57503e21174189a7c2b18e0d23d3cd" not in lies("app.js") or "cloudflareinsights.com/beacon.min.js" not in lies("app.js"):
    fehler.append("app.js: Das Nachladen des Cloudflare-Zählskripts (Token fc57503e…) fehlt, die Besucherstatistik wäre blind")
for p in dateien(".html"):
    if not re.search(r'<script src="(\.\./)?app\.js\?v=', lies(p)):
        fehler.append(f"{p}: lädt app.js nicht, also auch nicht das Zählskript der Besucherstatistik")
# Kurzliste der Ratgeber für „Passende Ratgeber“ auf den Produktseiten (sonst: python3 .github/pruefung/ratgeber_seiten.py)
import ratgeber_seiten
for pre in ratgeber_seiten.SPRACHEN:
    rs = ratgeber_seiten.eintraege(pre)
    if rs and (not os.path.exists(pre + "ratgeber-kurz.js") or lies(pre + "ratgeber-kurz.js") != ratgeber_seiten.kurz_text(rs)):
        fehler.append(f"{pre}ratgeber-kurz.js ist nicht auf dem Stand: python3 .github/pruefung/ratgeber_seiten.py ausführen")

# 8. JavaScript ohne Syntaxfehler
for p in dateien(".js"):
    r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
    if r.returncode:
        fehler.append(f"{p}: Syntaxfehler\n{r.stderr.strip()[:400]}")

if fehler:
    print(f"{len(fehler)} Problem(e) gefunden, die Seite wird NICHT online gestellt:\n")
    print("\n".join("- " + f for f in fehler))
    sys.exit(1)
print("Alles in Ordnung.")
