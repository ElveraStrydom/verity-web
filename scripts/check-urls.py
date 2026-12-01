#!/usr/bin/env python3
"""Check that every public page points Google at the final URL form.

The final form of every page is https://veritywomen.com/<path>/ (https, no
www, trailing slash; home is https://veritywomen.com/). Any other form
redirects, and Search Console then reports "Page with redirect" or
"Duplicate without user-selected canonical".

Fails (exit 1) if:
  - a public page lacks exactly one canonical tag equal to its final URL;
  - an internal link (href, or an og:url / other content value) to a page
    is not in the final form;
  - a flat copy (privacy.html etc.) differs from its folder page;
  - sitemap.xml does not list exactly the canonical URLs of the repo's pages
    plus LIVE_ONLY_PATHS (live pages not in this repo), or robots.txt
    does not point at it.

Usage: python3 scripts/check-urls.py [site-root]   (default: repo root)
Standard library only. drvera/ is out of scope (disallowed in robots.txt).
"""
import os
import re
import sys

ORIGIN = "https://veritywomen.com"
FINAL_PATHS = ["/", "/privacy/", "/terms/", "/help/", "/delete-account/",
               "/consumer-health-data/"]

# Pages that are live on the server but not in this repo; kept in the sitemap
# so a deploy does not drop them. Add a path here only when the live page exists.
LIVE_ONLY_PATHS = ["/support/"]

# public file -> its final URL
PAGES = {
    "index.html": ORIGIN + "/",
    "privacy/index.html": ORIGIN + "/privacy/",
    "privacy.html": ORIGIN + "/privacy/",
    "terms/index.html": ORIGIN + "/terms/",
    "terms.html": ORIGIN + "/terms/",
    "help/index.html": ORIGIN + "/help/",
    "delete-account/index.html": ORIGIN + "/delete-account/",
    "delete-account.html": ORIGIN + "/delete-account/",
    "consumer-health-data/index.html": ORIGIN + "/consumer-health-data/",
    "consumer-health-data.html": ORIGIN + "/consumer-health-data/",
}
FLAT_COPIES = {
    "privacy.html": "privacy/index.html",
    "terms.html": "terms/index.html",
    "delete-account.html": "delete-account/index.html",
    "consumer-health-data.html": "consumer-health-data/index.html",
}
SCRIPTS = ["script.js"]

ASSET_EXT = re.compile(r"\.(css|js|png|jpe?g|gif|svg|webp|ico|xml|txt|pdf|woff2?|mp4|webm)$", re.I)
ATTR = re.compile(r"""\b(href|content|action)\s*=\s*(["'])(.*?)\2""", re.I | re.S)
CANONICAL = re.compile(r"""<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>""", re.I)
HREF_IN_TAG = re.compile(r"""\bhref\s*=\s*["']([^"']*)["']""", re.I)
OWN_HOST = re.compile(r"^(https?:)?//(www\.)?veritywomen\.com(?=[/?#]|$)", re.I)
JS_URL = re.compile(r"""["'`]((?:https?:)?//(?:www\.)?veritywomen\.com[^"'`]*|/(?:privacy|terms|help|delete-account|consumer-health-data)[^"'`]*)["'`]""", re.I)


def line_of(text, pos):
    return text.count("\n", 0, pos) + 1


def bad_internal(value):
    """Return a reason string if value is an internal page link not in final form."""
    v = value.strip()
    if not v or v.startswith("#"):
        return None
    if re.match(r"^[a-z][a-z0-9+.-]*:", v, re.I) and not re.match(r"^https?:", v, re.I):
        return None  # mailto:, tel:, sms:, javascript: ...
    m = OWN_HOST.match(v)
    if m:
        if not v.startswith(ORIGIN):
            return "not https://veritywomen.com (http, www or protocol-relative)"
        rest = v[len(ORIGIN):]
        if rest == "" or rest[0] in "?#":
            return "missing trailing slash after the domain"
    elif re.match(r"^https?:", v, re.I) or v.startswith("//"):
        return None  # another site (incl. subdomains such as waitlist.)
    elif v.startswith("/"):
        rest = v
    else:
        # relative link like "privacy.html" or "../terms"; only content= values
        # that are plain text never reach here (caller filters content=).
        return "relative link; use a root-relative final URL"
    path = re.split(r"[?#]", rest, maxsplit=1)[0]
    if ASSET_EXT.search(path):
        return None
    if path not in FINAL_PATHS:
        return "path %r is not a final page URL (needs trailing slash?)" % path
    return None


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else
                           os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    errors = []

    def read(rel):
        p = os.path.join(root, rel)
        if not os.path.isfile(p):
            errors.append("%s: missing file" % rel)
            return None
        with open(p, "rb") as fh:
            return fh.read()

    for rel, expected in PAGES.items():
        raw = read(rel)
        if raw is None:
            continue
        text = raw.decode("utf-8")
        tags = CANONICAL.findall(text)
        hrefs = [HREF_IN_TAG.search(t).group(1) if HREF_IN_TAG.search(t) else "" for t in tags]
        if len(tags) != 1:
            errors.append("%s: %d canonical tags (want exactly 1: %s) %s" % (rel, len(tags), expected, hrefs))
        elif hrefs[0] != expected:
            errors.append("%s: canonical is %r, want %r" % (rel, hrefs[0], expected))
        for m in ATTR.finditer(text):
            name, value = m.group(1).lower(), m.group(3)
            if name == "content" and not (OWN_HOST.match(value.strip()) or value.strip().startswith("/")):
                continue  # ordinary meta text
            reason = bad_internal(value)
            if reason:
                errors.append("%s:%d: %s=%r - %s" % (rel, line_of(text, m.start()), name, value, reason))

    for js in SCRIPTS:
        raw = read(js)
        if raw is None:
            continue
        text = raw.decode("utf-8")
        for m in JS_URL.finditer(text):
            reason = bad_internal(m.group(1))
            if reason:
                errors.append("%s:%d: %r - %s" % (js, line_of(text, m.start()), m.group(1), reason))

    for flat, folder in FLAT_COPIES.items():
        a, b = read(flat), read(folder)
        if a is not None and b is not None and a != b:
            errors.append("%s differs from %s (flat copy must be byte-identical)" % (flat, folder))

    canon = sorted(set(PAGES.values()) | {ORIGIN + p for p in LIVE_ONLY_PATHS})
    raw = read("sitemap.xml")
    if raw is not None:
        locs = re.findall(r"<loc>\s*(.*?)\s*</loc>", raw.decode("utf-8"))
        if sorted(locs) != canon or len(locs) != len(set(locs)):
            errors.append("sitemap.xml lists %s, want %s" % (sorted(locs), canon))
    raw = read("robots.txt")
    if raw is not None:
        if not re.search(r"^Sitemap:\s*%s/sitemap\.xml\s*$" % re.escape(ORIGIN),
                         raw.decode("utf-8"), re.M | re.I):
            errors.append("robots.txt has no 'Sitemap: %s/sitemap.xml' line" % ORIGIN)

    if errors:
        print("FAIL: %d problem(s)" % len(errors))
        for e in errors:
            print("  - " + e)
        return 1
    print("OK: %d pages have one final-form canonical; internal links are final form; "
          "flat copies match; sitemap.xml lists %d URLs; robots.txt points at it." % (len(PAGES), len(canon)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
