#!/usr/bin/env python3
"""
sl_edu_fetch.py - polite crawler/downloader for Sri Lankan education PDFs.

  python scripts/sl_edu_fetch.py --list                # crawl only, write links.csv
  python scripts/sl_edu_fetch.py                       # crawl + download everything
  python scripts/sl_edu_fetch.py --only past_paper marking_scheme
  python scripts/sl_edu_fetch.py --only past_paper marking_scheme --missing-only
  python scripts/sl_edu_fetch.py --seed-only pastpapers

Requires: pip install requests beautifulsoup4
Optional: set ETHAKSALAWA_COOKIE="MoodleSession=..." if a page needs login.
"""
import argparse, csv, hashlib, json, os, re, time
from collections import deque
from pathlib import Path
from urllib import robotparser
from urllib.parse import urljoin, urlparse, unquote, urldefrag

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

UA = "LumaStudyBot/1.0 (educational research; contact: you@example.com)"
DELAY = 1.5          # seconds between requests per host
MAX_PAGES_PER_SEED = 400
FILE_EXT = (".pdf", ".zip", ".docx", ".doc", ".pptx")
SKIP_LINK = re.compile(r"(logout|login|signup|register|mailto:|javascript:|\.jpe?g$|\.png$|\.css$|\.js$)", re.I)

# name, url, default category, max crawl depth
SEEDS = [
    ("ethak-al-past-877",  "https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=877", "past_paper", 3),
    ("ethak-past-876",     "https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=876", "past_paper", 3),
    ("ethak-past-872",     "https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=872", "past_paper", 3),
    ("ethak-moodle",       "https://www.e-thaksalawa.moe.gov.lk/moodle/",                 "model_paper", 3),
    ("doenets",            "https://www.doenets.lk/",                                     "past_paper", 3),
    ("edupub",             "https://www.edupub.gov.lk/",                                  "textbook", 4),
    ("smarttextbook",      "http://smarttextbook.epd.gov.lk/",                            "textbook", 4),
    ("nie",                "https://nie.lk/",                                             "guide", 4),
    ("nie-channel",        "https://channelnie.nie.ac.lk/modules",                        "guide", 3),
    ("pastpapers-wiki",    "https://pastpapers.wiki/",                                    "model_paper", 3),
    ("itguru-ict",         "https://itguru.lk/al-ict-past-papers/",                       "past_paper", 3),
]

SUBJECTS = {
    "physics": r"physics|භෞතික|இயற்பியல்",
    "chemistry": r"chemistry|රසායන|வேதியியல்|இரசாயன",
    "biology": r"biology|ජීව|உயிரியல்",
    "combined_maths": r"combined[\s_-]*math|සංයුක්ත|ඒකාබද්ධ",
    "ict": r"\bict\b|information.{0,15}communication|තොරතුරු",
    "accounting": r"accounting|ගිණුම්කරණ",
    "economics": r"economics|ආර්ථික",
    "business_studies": r"business[\s_-]*stud",
    "common_general_test": r"common[\s_-]*general",
    "general_english": r"general[\s_-]*english",
}
MEDIUM = [("si", r"sinhala|[_\- ]si[_\-. ]|සිංහල"),
          ("ta", r"tamil|[_\- ]ta[_\-. ]|தமிழ்"),
          ("en", r"english|[_\- ]en[_\-. ]|eng[_\- ]")]
CATEGORY = [("marking_scheme", r"marking|scheme|answers?\b|ලකුණු|පිළිතුරු"),
            ("syllabus", r"syllabus|විෂය නිර්දේශ"),
            ("guide", r"teacher.?s?[\s_-]*guide|\bguide\b|tg[_\- ]"),
            ("term_paper", r"term[\s_-]*(test|paper)?"),
            ("model_paper", r"model|prototype|support|seminar"),
            ("textbook", r"textbook|text[\s_-]*book|grade[\s_-]*\d+")]
YEAR = re.compile(r"(?<!\d)(19[89]\d|20[0-3]\d)(?!\d)")

R2_SUBJECT_MAP = {
    "Physics": "physics",
    "Chemistry": "chemistry",
    "Biology": "biology",
    "Combined Mathematics": "combined_maths",
    "Information & Communication Technology": "ict",
}
R2_KIND_MAP = {
    "Question paper": "past_paper",
    "Paper with answers": "past_paper",
    "Marking scheme": "marking_scheme",
}


def load_r2_existing(archive_dir: Path):
    """Return (existing_keys, existing_hashes) from infrastructure/exam-archive/al-*-r2.json."""
    existing = set()
    hashes = set()
    if not archive_dir.exists():
        return existing, hashes
    for p in sorted(archive_dir.glob("al-*-r2.json")):
        data = json.loads(p.read_text(encoding="utf-8"))
        for rec in data.get("records", []):
            subj = R2_SUBJECT_MAP.get(rec.get("subject"))
            cat = R2_KIND_MAP.get(rec.get("kind"))
            med = rec.get("medium")
            yr = str(rec.get("year", ""))
            if subj and cat and med and yr:
                existing.add((cat, subj, med, yr))
            if rec.get("sha256"):
                hashes.add(rec["sha256"])
    return existing, hashes


def classify(text, default_cat):
    t = text.lower()
    cat = next((c for c, rx in CATEGORY if re.search(rx, t, re.I)), default_cat)
    subj = next((s for s, rx in SUBJECTS.items() if re.search(rx, t, re.I)), "unknown")
    med = next((m for m, rx in MEDIUM if re.search(rx, t, re.I)), "unknown")
    m = YEAR.search(t)
    return cat, subj, med, (m.group(1) if m else "unknown")


class Fetcher:
    def __init__(self):
        self.s = requests.Session()
        self.s.headers["User-Agent"] = UA
        if os.getenv("ETHAKSALAWA_COOKIE"):
            self.s.headers["Cookie"] = os.environ["ETHAKSALAWA_COOKIE"]
        self.s.mount("https://", HTTPAdapter(max_retries=Retry(
            total=4, backoff_factor=2, status_forcelist=(429, 500, 502, 503, 504))))
        self.s.mount("http://", self.s.adapters["https://"])
        self.last = {}
        self.robots = {}

    def allowed(self, url):
        host = urlparse(url).netloc
        if host not in self.robots:
            rp = robotparser.RobotFileParser()
            try:
                rp.set_url(f"{urlparse(url).scheme}://{host}/robots.txt"); rp.read()
            except Exception:
                rp = None
            self.robots[host] = rp
        rp = self.robots[host]
        return True if rp is None else rp.can_fetch(UA, url)

    def get(self, url, **kw):
        if not self.allowed(url):
            return None
        host = urlparse(url).netloc
        wait = DELAY - (time.time() - self.last.get(host, 0))
        if wait > 0:
            time.sleep(wait)
        self.last[host] = time.time()
        try:
            return self.s.get(url, timeout=45, allow_redirects=True, **kw)
        except requests.RequestException as e:
            print(f"  ! {url}: {e}")
            return None


def is_file_link(href):
    h = href.lower()
    return h.split("?")[0].endswith(FILE_EXT) or "pluginfile.php" in h \
        or "mod/resource/view.php" in h or "/download/" in h


def crawl(f, name, start, default_cat, depth_limit):
    """Yield dicts: url, anchor text, context text, default category."""
    host = urlparse(start).netloc.replace("www.", "")
    seen, found = {start}, {}
    q, pages = deque([(start, 0, "")]), 0
    while q and pages < MAX_PAGES_PER_SEED:
        url, depth, ctx = q.popleft()
        r = f.get(url)
        if r is None or r.status_code != 200:
            continue
        ctype = r.headers.get("Content-Type", "")
        if "html" not in ctype:  # redirect landed directly on a file
            found[r.url] = {"url": r.url, "text": ctx, "cat": default_cat}
            continue
        pages += 1
        soup = BeautifulSoup(r.text, "html.parser")
        title = (soup.title.string or "") if soup.title else ""
        for a in soup.find_all("a", href=True):
            href = urldefrag(urljoin(r.url, a["href"]))[0]
            if SKIP_LINK.search(href) or href in seen:
                continue
            text = " ".join(filter(None, [a.get_text(" ", strip=True), ctx, title]))
            if is_file_link(href):
                seen.add(href)
                found[href] = {"url": href, "text": text + " " + unquote(href), "cat": default_cat}
            elif depth < depth_limit and urlparse(href).netloc.replace("www.", "") == host:
                seen.add(href)
                q.append((href, depth + 1, a.get_text(" ", strip=True)))
    print(f"[{name}] pages={pages} files={len(found)}", flush=True)
    return list(found.values())


def filename_for(resp, url):
    cd = resp.headers.get("Content-Disposition", "")
    m = re.search(r'filename\*?=(?:UTF-8\'\')?"?([^";]+)', cd)
    name = unquote(m.group(1)) if m else unquote(Path(urlparse(resp.url).path).name)
    name = re.sub(r"[^\w.\- ()]", "_", name) or "file.pdf"
    if "." not in name:
        name += ".pdf"
    return name


def download(f, item, out, manifest, hashes, existing_r2=None):
    cat, subj, med, year = classify(item["text"], item["cat"])
    if existing_r2 is not None:
        if subj not in R2_SUBJECT_MAP.values():
            return
        if (cat, subj, med, year) in existing_r2:
            return
    r = f.get(item["url"], stream=True)
    if r is None or r.status_code != 200:
        return
    ctype = r.headers.get("Content-Type", "").lower()
    if "html" in ctype:
        return
    fname = filename_for(r, item["url"])
    cat, subj, med, year = classify(item["text"] + " " + fname, item["cat"])
    if existing_r2 is not None and (cat, subj, med, year) in existing_r2:
        return
    dest = out / cat / subj / med / year / fname
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 0:
        return
    h, tmp = hashlib.sha256(), dest.with_suffix(dest.suffix + ".part")
    with open(tmp, "wb") as fh:
        for chunk in r.iter_content(65536):
            fh.write(chunk); h.update(chunk)
    digest = h.hexdigest()
    if digest in hashes:           # same file already saved from another source
        tmp.unlink(); return
    tmp.rename(dest); hashes.add(digest)
    rec = dict(path=str(dest.relative_to(out)), sha256=digest, bytes=dest.stat().st_size,
               source_url=item["url"], source_host=urlparse(item["url"]).netloc,
               category=cat, subject=subj, medium=med, year=year,
               rights_holder="UNVERIFIED", redistribution_permission="UNVERIFIED")
    manifest.write(json.dumps(rec, ensure_ascii=False) + "\n"); manifest.flush()
    print(f"  + {dest.relative_to(out)}", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="downloads")
    ap.add_argument("--list", action="store_true", help="crawl only, write links.csv")
    ap.add_argument("--only", nargs="*", help="categories to keep (past_paper, marking_scheme, model_paper, term_paper, guide, syllabus, textbook)")
    ap.add_argument("--seed-only", nargs="*", help="substrings of seed names to include")
    ap.add_argument("--missing-only", action="store_true", help="skip papers already stored in infrastructure/exam-archive/al-*-r2.json")
    a = ap.parse_args()

    existing_r2, r2_hashes = (load_r2_existing(Path("infrastructure/exam-archive"))
                              if a.missing_only else (None, set()))
    if existing_r2 is not None:
        print(f"Loaded {len(existing_r2)} existing R2 entries ({len(r2_hashes)} hashes) to skip.", flush=True)

    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    f = Fetcher()
    items = []
    for name, url, cat, depth in SEEDS:
        if a.seed_only and not any(s in name for s in a.seed_only):
            continue
        items += crawl(f, name, url, cat, depth)

    seen, uniq = set(), []
    for it in items:
        if it["url"] not in seen:
            seen.add(it["url"]); uniq.append(it)

    with open(out / "links.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh); w.writerow(["category", "subject", "medium", "year", "url"])
        for it in uniq:
            c, s, m, y = classify(it["text"], it["cat"])
            w.writerow([c, s, m, y, it["url"]])
    print(f"{len(uniq)} unique file links -> {out/'links.csv'}", flush=True)
    if a.list:
        return

    mpath = out / "manifest.jsonl"
    hashes = set(r2_hashes)
    if mpath.exists():
        hashes |= {json.loads(l)["sha256"] for l in mpath.open(encoding="utf-8") if l.strip()}
    with open(mpath, "a", encoding="utf-8") as mf:
        for it in uniq:
            c, *_ = classify(it["text"], it["cat"])
            if a.only and c not in a.only:
                continue
            download(f, it, out, mf, hashes, existing_r2)


if __name__ == "__main__":
    main()
