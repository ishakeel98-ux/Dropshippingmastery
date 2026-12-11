#!/usr/bin/env python3
"""
Case research tool for a true crime channel.

For one case name it collects:
  * court filings and opinions from CourtListener
  * press releases from the U.S. Department of Justice
  * stock b-roll clips from Pexels and Pixabay
  * ready-made search links for sources without a usable API
    (MuckRock, FBI Vault, NamUs, YouTube, news)

Everything is saved in research/<case-name>/, with a README.md overview
and a facts-sheet.md template to fill in.

Only uses the Python standard library (Python 3.8+). See README.md for setup.

Usage:
  python case_research.py "Sherri Papini"
  python case_research.py "Chris Watts" --broll "police lights night" "interrogation room"
  python case_research.py "Sherri Papini" --download-pdfs 5 --download-broll 3
"""

import argparse
import datetime as dt
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

USER_AGENT = "case-research-tool/1.0 (personal research script)"
TIMEOUT = 30

COURTLISTENER_SEARCH = "https://www.courtlistener.com/api/rest/v4/search/"
COURTLISTENER_SITE = "https://www.courtlistener.com"
COURTLISTENER_STORAGE = "https://storage.courtlistener.com/"
DOJ_PRESS = "https://www.justice.gov/api/v1/press_releases.json"
PEXELS_VIDEOS = "https://api.pexels.com/videos/search"
PIXABAY_VIDEOS = "https://pixabay.com/api/videos/"

DEFAULT_BROLL = [
    "police car lights night",
    "interrogation room",
    "courtroom",
    "empty road night",
    "crime scene tape",
]


# --------------------------------------------------------------------------- helpers

def load_keys(script_dir: Path) -> dict:
    """API keys come from config.json next to the script, or environment variables."""
    keys = {}
    cfg = script_dir / "config.json"
    if cfg.exists():
        try:
            keys.update(json.loads(cfg.read_text(encoding="utf-8")))
        except json.JSONDecodeError as e:
            print(f"! config.json is not valid JSON: {e}")
    for name in ("COURTLISTENER_TOKEN", "PEXELS_API_KEY", "PIXABAY_API_KEY"):
        if os.environ.get(name):
            keys[name] = os.environ[name]
    return {k: v for k, v in keys.items() if v and "PASTE" not in str(v)}


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "case"


def http_get_json(url: str, params: dict = None, headers: dict = None):
    if params:
        url = f"{url}?{urllib.parse.urlencode(params, doseq=True)}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, **(headers or {})})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download(url: str, dest: Path, headers: dict = None) -> bool:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, **(headers or {})})
        with urllib.request.urlopen(req, timeout=120) as resp, open(dest, "wb") as f:
            while chunk := resp.read(1 << 16):
                f.write(chunk)
        return True
    except (urllib.error.URLError, OSError) as e:
        print(f"  ! download failed ({url}): {e}")
        if dest.exists():
            dest.unlink()
        return False


def safe_filename(text: str, max_len: int = 80) -> str:
    text = re.sub(r"[^\w\s.-]", "", text).strip().replace(" ", "_")
    return text[:max_len] or "file"


def fmt_date(value) -> str:
    """Dates arrive as ISO strings or unix timestamps; return YYYY-MM-DD."""
    if value in (None, ""):
        return ""
    s = str(value)
    if s.isdigit():
        try:
            return dt.datetime.fromtimestamp(int(s), dt.timezone.utc).strftime("%Y-%m-%d")
        except (ValueError, OSError):
            return s
    return s[:10]


def save_json(path: Path, data) -> None:
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")


# --------------------------------------------------------------------------- sources

def search_courtlistener(case: str, token: str, limit: int) -> dict:
    """RECAP (federal dockets with PDFs) and case-law opinions."""
    headers = {"Authorization": f"Token {token}"} if token else {}
    out = {"recap": [], "opinions": [], "errors": []}
    for kind, key in (("r", "recap"), ("o", "opinions")):
        try:
            data = http_get_json(
                COURTLISTENER_SEARCH,
                {"q": f'"{case}"', "type": kind, "order_by": "score desc"},
                headers,
            )
        except urllib.error.HTTPError as e:
            msg = f"CourtListener {key}: HTTP {e.code}"
            if e.code in (401, 403):
                msg += " (add a free API token, see README)"
            out["errors"].append(msg)
            continue
        except urllib.error.URLError as e:
            out["errors"].append(f"CourtListener {key}: {e.reason}")
            continue

        for r in (data.get("results") or [])[:limit]:
            item = {
                "case_name": r.get("caseName") or r.get("case_name") or "",
                "court": r.get("court") or r.get("court_id") or "",
                "docket_number": r.get("docketNumber") or r.get("docket_number") or "",
                "date_filed": fmt_date(r.get("dateFiled") or r.get("date_filed")),
                "url": COURTLISTENER_SITE + (r.get("docket_absolute_url") or r.get("absolute_url") or ""),
                "documents": [],
            }
            for d in r.get("recap_documents") or []:
                fp = d.get("filepath_local")
                item["documents"].append({
                    "description": d.get("description") or d.get("short_description") or "",
                    "date": fmt_date(d.get("entry_date_filed")),
                    "page": COURTLISTENER_SITE + (d.get("absolute_url") or ""),
                    "pdf": COURTLISTENER_STORAGE + fp if fp else "",
                })
            for o in r.get("opinions") or []:
                item["documents"].append({
                    "description": (o.get("snippet") or "").strip()[:200],
                    "date": item["date_filed"],
                    "page": item["url"],
                    "pdf": o.get("download_url") or "",
                })
            out[key].append(item)
        time.sleep(1)
    return out


def search_doj(case: str, limit: int) -> dict:
    out = {"press_releases": [], "errors": []}
    try:
        data = http_get_json(DOJ_PRESS, {
            "parameters[title]": case,
            "pagesize": limit,
            "sort": "date",
            "direction": "DESC",
        })
    except (urllib.error.URLError, json.JSONDecodeError) as e:
        out["errors"].append(f"DOJ: {e}")
        return out
    for r in (data.get("results") or [])[:limit]:
        components = r.get("component") or []
        office = ", ".join(c.get("name", "") for c in components if isinstance(c, dict))
        teaser = re.sub(r"<[^>]+>", "", r.get("teaser") or r.get("body") or "")
        out["press_releases"].append({
            "title": r.get("title", ""),
            "date": fmt_date(r.get("date")),
            "office": office,
            "url": r.get("url", ""),
            "summary": " ".join(teaser.split())[:400],
        })
    return out


def search_pexels(queries, key: str, per_query: int) -> list:
    clips = []
    for q in queries:
        try:
            data = http_get_json(PEXELS_VIDEOS,
                                 {"query": q, "per_page": per_query, "orientation": "landscape"},
                                 {"Authorization": key})
        except urllib.error.URLError as e:
            print(f"  ! Pexels '{q}': {e}")
            continue
        for v in data.get("videos") or []:
            files = [f for f in v.get("video_files") or [] if f.get("link")]
            # Prefer 1920 wide HD, else the largest file.
            files.sort(key=lambda f: (f.get("width") == 1920, f.get("width") or 0), reverse=True)
            best = files[0] if files else {}
            clips.append({
                "source": "Pexels",
                "query": q,
                "page": v.get("url", ""),
                "author": (v.get("user") or {}).get("name", ""),
                "duration_s": v.get("duration"),
                "width": best.get("width"),
                "height": best.get("height"),
                "download": best.get("link", ""),
            })
        time.sleep(0.5)
    return clips


def search_pixabay(queries, key: str, per_query: int) -> list:
    clips = []
    for q in queries:
        try:
            data = http_get_json(PIXABAY_VIDEOS,
                                 {"key": key, "q": q, "per_page": max(3, per_query), "safesearch": "true"})
        except urllib.error.URLError as e:
            print(f"  ! Pixabay '{q}': {e}")
            continue
        for h in (data.get("hits") or [])[:per_query]:
            vids = h.get("videos") or {}
            best = next((vids[s] for s in ("large", "medium", "small") if (vids.get(s) or {}).get("url")), {})
            clips.append({
                "source": "Pixabay",
                "query": q,
                "page": h.get("pageURL", ""),
                "author": h.get("user", ""),
                "duration_s": h.get("duration"),
                "width": best.get("width"),
                "height": best.get("height"),
                "download": best.get("url", ""),
            })
        time.sleep(0.5)
    return clips


def manual_links(case: str) -> dict:
    q = urllib.parse.quote_plus
    return {
        "MuckRock (public-records files)": f"https://www.muckrock.com/foi/list/?q={q(case)}",
        "FBI Vault": f"https://vault.fbi.gov/search?SearchableText={q(case)}",
        "NamUs (missing persons)": "https://namus.nij.ojp.gov/",
        "YouTube: official police/sheriff releases": (
            f"https://www.youtube.com/results?search_query={q(case + ' sheriff released interview')}"
        ),
        "YouTube: bodycam releases": f"https://www.youtube.com/results?search_query={q(case + ' police bodycam released')}",
        "Google News": f"https://news.google.com/search?q={q(case)}",
        "Wikipedia": f"https://en.wikipedia.org/w/index.php?search={q(case)}",
        "CourtListener (browse)": f"https://www.courtlistener.com/?q={q(chr(34) + case + chr(34))}",
    }


# --------------------------------------------------------------------------- report

def write_readme(folder: Path, case: str, court: dict, doj: dict, clips: list, links: dict) -> None:
    L = [f"# Research: {case}", "",
         f"_Collected {dt.date.today().isoformat()}. Verify every fact against the original document before recording._", ""]

    errors = court.get("errors", []) + doj.get("errors", [])
    if errors:
        L += ["## ⚠️ Problems while collecting", ""] + [f"- {e}" for e in errors] + [""]

    L += ["## Court records (CourtListener)", ""]
    for label, key in (("Federal dockets (RECAP)", "recap"), ("Court opinions", "opinions")):
        items = court.get(key, [])
        L.append(f"### {label}: {len(items)} found")
        for it in items:
            L.append(f"- **{it['case_name']}** — {it['court']} {it['docket_number']} "
                     f"(filed {it['date_filed'] or '?'}) — [open]({it['url']})")
            for d in it["documents"][:5]:
                pdf = f" · [PDF]({d['pdf']})" if d["pdf"] else ""
                L.append(f"  - {d['date']} {d['description'][:120]}{pdf}")
        L.append("")

    L += ["## DOJ press releases", ""]
    prs = doj.get("press_releases", [])
    if not prs:
        L.append("_None found (normal for state cases: check the county DA / sheriff website instead)._")
    for p in prs:
        L.append(f"- {p['date']} — [{p['title']}]({p['url']}) — {p['office']}")
        if p["summary"]:
            L.append(f"  > {p['summary']}")
    L.append("")

    L += ["## Stock b-roll", "", "| Source | Search | Size | Length | Page | Credit |", "|---|---|---|---|---|---|"]
    for c in clips:
        L.append(f"| {c['source']} | {c['query']} | {c['width']}x{c['height']} | {c['duration_s']}s | "
                 f"[view]({c['page']}) | {c['author']} |")
    if not clips:
        L.append("| — | add a Pexels or Pixabay key to fill this | | | | |")
    L.append("")

    L += ["## Search these by hand", ""] + [f"- [{k}]({v})" for k, v in links.items()] + [""]
    L += ["## Rules", "",
          "- Footage: download only from the agency's own release (police/sheriff/DA site or channel).",
          "- Never reuse clips from TV stations, Law&Crime, Court TV or other YouTubers.",
          "- Keep this file: it is your source list for the video description.", ""]
    (folder / "README.md").write_text("\n".join(L), encoding="utf-8")


def write_fact_sheet(folder: Path, case: str) -> None:
    path = folder / "facts-sheet.md"
    if path.exists():
        return  # never overwrite your notes
    path.write_text(f"""# Fact sheet: {case}

Fill in every line with a source link. If you can't source it, it doesn't go in the script.

## People
| Name | Role | Age at time | Source |
|---|---|---|---|
| | suspect | | |
| | victim | | |
| | investigator | | |

## Timeline
| Date / time | What happened | Source |
|---|---|---|
| | | |

## Official footage
| What (bodycam / interview / 911) | Released by | Date released | Link | Timestamps to use |
|---|---|---|---|---|
| | | | | |

## Charges & outcome
- Charges:
- Plea / verdict:
- Sentence:
- Source:

## Hook ideas (first 15 seconds)
1.
2.

## My analysis points (what I add that the footage doesn't say)
1.
2.
3.
""", encoding="utf-8")


# --------------------------------------------------------------------------- main

def main(argv=None) -> int:
    p = argparse.ArgumentParser(description="Collect research for a true crime case.")
    p.add_argument("case", help='case or person name, e.g. "Sherri Papini"')
    p.add_argument("--broll", nargs="*", default=None, help="stock footage searches (default: generic crime b-roll)")
    p.add_argument("--court-results", type=int, default=10, help="max court results per type (default 10)")
    p.add_argument("--doj-results", type=int, default=10, help="max DOJ press releases (default 10)")
    p.add_argument("--clips-per-search", type=int, default=3, help="stock clips per search, per site (default 3)")
    p.add_argument("--download-pdfs", type=int, default=0, metavar="N", help="download up to N court PDFs")
    p.add_argument("--download-broll", type=int, default=0, metavar="N", help="download up to N stock clips")
    p.add_argument("--out", default=None, help="output folder (default: research/ next to this script)")
    args = p.parse_args(argv)

    script_dir = Path(__file__).resolve().parent
    keys = load_keys(script_dir)
    folder = Path(args.out or script_dir / "research") / slugify(args.case)
    folder.mkdir(parents=True, exist_ok=True)
    print(f"Researching: {args.case}\nSaving to:   {folder}\n")

    print("1/4 Court records (CourtListener)...")
    if not keys.get("COURTLISTENER_TOKEN"):
        print("  (no COURTLISTENER_TOKEN: trying without one, results may be refused)")
    court = search_courtlistener(args.case, keys.get("COURTLISTENER_TOKEN", ""), args.court_results)
    save_json(folder / "court-records.json", court)
    print(f"  {len(court['recap'])} dockets, {len(court['opinions'])} opinions")

    print("2/4 DOJ press releases...")
    doj = search_doj(args.case, args.doj_results)
    save_json(folder / "doj-press-releases.json", doj)
    print(f"  {len(doj['press_releases'])} press releases")

    print("3/4 Stock b-roll...")
    queries = args.broll if args.broll else DEFAULT_BROLL
    clips = []
    if keys.get("PEXELS_API_KEY"):
        clips += search_pexels(queries, keys["PEXELS_API_KEY"], args.clips_per_search)
    if keys.get("PIXABAY_API_KEY"):
        clips += search_pixabay(queries, keys["PIXABAY_API_KEY"], args.clips_per_search)
    if not (keys.get("PEXELS_API_KEY") or keys.get("PIXABAY_API_KEY")):
        print("  (no PEXELS_API_KEY or PIXABAY_API_KEY: skipped)")
    save_json(folder / "stock-broll.json", clips)
    print(f"  {len(clips)} clips")

    print("4/4 Writing README.md and facts-sheet.md...")
    links = manual_links(args.case)
    write_readme(folder, args.case, court, doj, clips, links)
    write_fact_sheet(folder, args.case)

    if args.download_pdfs:
        pdf_dir = folder / "court-pdfs"
        pdf_dir.mkdir(exist_ok=True)
        pdfs = [d for k in ("recap", "opinions") for it in court[k] for d in it["documents"] if d["pdf"]]
        print(f"\nDownloading {min(len(pdfs), args.download_pdfs)} court PDFs...")
        for i, d in enumerate(pdfs[: args.download_pdfs], 1):
            name = f"{i:02d}_{safe_filename(d['description'] or 'document')}.pdf"
            if download(d["pdf"], pdf_dir / name):
                print(f"  ✓ {name}")
            time.sleep(1)

    if args.download_broll:
        broll_dir = folder / "broll"
        broll_dir.mkdir(exist_ok=True)
        todo = [c for c in clips if c["download"]][: args.download_broll]
        print(f"\nDownloading {len(todo)} stock clips...")
        for i, c in enumerate(todo, 1):
            name = f"{i:02d}_{c['source']}_{safe_filename(c['query'], 40)}.mp4"
            if download(c["download"], broll_dir / name):
                print(f"  ✓ {name}")

    print(f"\nDone. Open {folder / 'README.md'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
