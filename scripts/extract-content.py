#!/usr/bin/env python3
"""Extract structured content from the legacy .dc.html pages into JSON.

This is a one-time migration helper. The generated JSON is checked in and
hand-edited afterwards; the legacy site is never modified.
"""
import json, re, html, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEGACY = os.path.join(ROOT, "initial", "ALM-website-working-copy")
PAGES = os.path.join(LEGACY, "pages")
OUT = os.path.join(ROOT, "content")

seo = json.load(open(os.path.join(LEGACY, "export", "seo.json")))


def text(s):
    s = re.sub(r"<br\s*/?>", " ", s or "", flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def attr(tag, name):
    m = re.search(name + r'="([^"]*)"', tag or "", re.S)
    return html.unescape(m.group(1)) if m else ""


def blob(src):
    m = re.search(r"/_blob/([0-9a-f]{32})", src or "")
    return m.group(1) if m else None


def figures(section):
    out = []
    for fig in re.findall(r"<figure[^>]*>(.*?)</figure>", section, re.S):
        media = re.search(r"<(img|video)\b[^>]*>", fig, re.S)
        if not media:
            continue
        tag = media.group(0)
        kind = media.group(1)
        if kind == "img":
            src = attr(tag, "src")
            alt = attr(tag, "alt")
            poster = None
        else:
            source = re.search(r"<source[^>]*src=\"([^\"]+)\"", fig, re.S)
            src = source.group(1) if source else ""
            alt = attr(tag, "aria-label")
            poster = attr(tag, "poster") or None
        cap = re.search(r"<figcaption[^>]*>(.*?)</figcaption>", fig, re.S)
        out.append({
            "type": "video" if kind == "video" else "image",
            "id": blob(src),
            "alt": alt,
            "caption": text(cap.group(1)) if cap else "",
            "posterId": blob(poster) if poster else None,
        })
    return [f for f in out if f["id"]]


def parse_project(key, meta):
    src = open(os.path.join(PAGES, meta["file"]), encoding="utf-8").read()
    body = src.split("<x-dc>", 1)[1].split("</x-dc>", 1)[0]
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    sections = re.findall(r"<section\b[^>]*>.*?</section>", body, re.S)

    hero = sections[0]
    hero_media = re.search(r"<(img|video)\b[^>]*>", hero, re.S)
    hero_tag = hero_media.group(0) if hero_media else ""
    hero_kind = hero_media.group(1) if hero_media else "image"
    if hero_kind == "video":
        source = re.search(r"<source[^>]*src=\"([^\"]+)\"", hero, re.S)
        hero_src = source.group(1) if source else ""
        hero_poster = attr(hero_tag, "poster")
    else:
        hero_src = attr(hero_tag, "src")
        hero_poster = ""
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", hero, re.S)
    kicker = re.search(r"<p[^>]*letter-spacing: 0\.42em[^>]*>(.*?)</p>", hero, re.S)

    # meta strip
    meta_strip = {}
    for sec in sections:
        if "PROPERTY" in sec and "font-size: 11px" in sec:
            for label, value in re.findall(
                r'<div style="font-size: 11px; letter-spacing: 0\.32em; color: #9AA090">(.*?)</div><div[^>]*>(.*?)</div>',
                sec, re.S,
            ):
                meta_strip[text(label)] = text(value)
            break

    # story + scope
    story = ""
    scope = []
    for sec in sections:
        if "THE STORY" in sec:
            m = re.search(
                r'<p style="margin: 0; font-family: \'Cormorant Garamond\', serif; font-size: clamp\(30px, 3\.2vw, 46px\); line-height: 1\.2">(.*?)</p>',
                sec, re.S,
            )
            if m:
                story = text(m.group(1))
            scope = [text(x) for x in re.findall(r"<li[^>]*>(.*?)</li>", sec, re.S)]
            break

    # optional testimonial
    testimonial = None
    bq = re.search(r"<blockquote[^>]*>(.*?)</blockquote>", body, re.S)
    if bq:
        cap = re.search(r"<figcaption[^>]*>(.*?)</figcaption>", body, re.S)
        spans = [text(x) for x in re.findall(r"<span[^>]*>(.*?)</span>", cap.group(1), re.S)] if cap else []
        testimonial = {
            "quote": text(bq.group(1)).strip("“” "),
            "who": spans[0] if spans else "",
            "meta": spans[1] if len(spans) > 1 else "",
        }

    # numbered sections
    stages = []
    for sec in sections:
        num = re.search(
            r"<span style=\"font-family: 'Cormorant Garamond', serif; font-size: 96px; line-height: 0\.8; color: #C2A36B\">(\d+)</span>",
            sec, re.S,
        )
        if not num:
            continue
        kick = re.search(r"<p[^>]*letter-spacing: 0\.42em[^>]*>(.*?)</p>", sec, re.S)
        h2 = re.search(r"<h2[^>]*>(.*?)</h2>", sec, re.S)
        intro = re.search(r'<p style="margin: 0; max-width: 460px;[^"]*">(.*?)</p>', sec, re.S)
        stages.append({
            "num": num.group(1),
            "kicker": text(kick.group(1)) if kick else "",
            "title": text(h2.group(1)) if h2 else "",
            "body": text(intro.group(1)) if intro else "",
            "media": figures(sec),
        })

    # next project
    nxt = re.search(r'href="(Project-[^"]+\.dc\.html)"[^>]*>NEXT: ([^<]+)', body, re.S)
    next_file = nxt.group(1) if nxt else None
    next_label = text(nxt.group(2)) if nxt else None

    return {
        "key": key,
        "path": meta["path"],
        "title": meta["title"],
        "description": meta["desc"],
        "h1": meta["h"],
        "hero": {
            "type": "video" if hero_kind == "video" else "image",
            "id": blob(hero_src),
            "posterId": blob(hero_poster) if hero_poster else None,
            "alt": attr(hero_tag, "alt") or attr(hero_tag, "aria-label"),
        },
        "kicker": text(kicker.group(1)) if kicker else "",
        "headline": text(h1.group(1)) if h1 else "",
        "meta": meta_strip,
        "story": story,
        "scope": scope,
        "testimonial": testimonial,
        "stages": stages,
        "nextFile": next_file,
        "nextLabel": next_label,
    }


projects = []
for key, meta in seo.items():
    if meta["path"].startswith("/projects/"):
        projects.append(parse_project(key, meta))

# resolve next project paths
by_file = {seo[k]["file"]: seo[k] for k in seo}
for p in projects:
    nxt = by_file.get(p["nextFile"])
    p["next"] = {"path": nxt["path"], "label": p["nextLabel"]} if nxt else None
    del p["nextFile"]
    del p["nextLabel"]

os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "projects.generated.json"), "w", encoding="utf-8") as f:
    json.dump(projects, f, indent=2, ensure_ascii=False)

print(f"wrote {len(projects)} projects")
for p in projects:
    print(p["key"], p["path"], "stages:", len(p["stages"]), "media:", sum(len(s["media"]) for s in p["stages"]))
