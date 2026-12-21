#!/usr/bin/env python3
"""Download brand logos for the "Guess the logo" pack from Wikimedia Commons.

For each entry in LOGOS (id -> Commons file name) this saves src/assets/logos/<id>.svg (or .png)
and records author and licence in src/assets/logos/CREDITS.md. Logos are trademarks of their
owners; they are shown in a quiz to be identified.

Run: python3 scripts/fetch-logos.py           (skips logos already saved)
     python3 scripts/fetch-logos.py --force   (downloads everything again)
Needs network access to commons.wikimedia.org and upload.wikimedia.org.
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', 'assets', 'logos')
UA = 'SahraTriviaAssets/1.0 (offline image bundling)'
APIS = ['https://commons.wikimedia.org/w/api.php', 'https://en.wikipedia.org/w/api.php']

# Symbol-only logos: the picture must not spell out the brand.
LOGOS = {
    'apple': 'Apple_logo_black.svg',
    'mcdonalds': "McDonald's_Golden_Arches.svg",
    'nike': 'Logo_NIKE.svg',
    'whatsapp': 'WhatsApp.svg',
    'youtube': 'YouTube_full-color_icon_(2017).svg',
    'instagram': 'Instagram_logo_2016.svg',
    'starbucks': 'Starbucks_Corporation_Logo_2011.svg',
    'shell': 'Shell_logo.svg',
    'snapchat': 'Snapchat_logo.svg',
    'chrome': 'Google_Chrome_icon_(February_2022).svg',
    'mastercard': 'Mastercard-logo.svg',
    'netflix': 'Netflix_2015_N_logo.svg',
    'chanel': 'Chanel_logo_interlocking_cs.svg',
    'airbnb': 'Airbnb_Logo_Bélo.svg',
    'dropbox': 'Dropbox_Icon.svg',
    'playstation': 'PlayStation_logo.svg',
    'pepsi': 'Pepsi_logo_2014.svg',
    'spotify': 'Spotify_icon.svg',
}


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                time.sleep(int(e.headers.get('Retry-After') or 0) or 15 * (attempt + 1))
                continue
            raise
    raise RuntimeError(f'gave up on {url}')


def info(name):
    """File details from Commons, else from English Wikipedia (where many logos live)."""
    q = urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'titles': 'File:' + name,
        'iiprop': 'url|extmetadata|mime',
    })
    for api in APIS:
        pages = json.loads(get(f'{api}?{q}'))['query']['pages']
        page = next(iter(pages.values()))
        if 'imageinfo' in page:
            return page['imageinfo'][0]
        time.sleep(2)
    return None


def strip(html):
    return re.sub(r'<[^>]+>', '', html or '').strip()


def main():
    force = '--force' in sys.argv
    os.makedirs(OUT, exist_ok=True)
    cpath = os.path.join(OUT, 'credits.json')
    credits = json.load(open(cpath)) if os.path.exists(cpath) else {}
    missing = []
    for key, name in LOGOS.items():
        have = [f for f in os.listdir(OUT) if f.split('.')[0] == key and not f.endswith('.json')]
        if have and not force:
            continue
        ii = info(name)
        if not ii:
            missing.append((key, name))
            print('missing', key, name)
            continue
        ext = 'svg' if ii['mime'] == 'image/svg+xml' else 'png'
        data = get(ii['url'])
        with open(os.path.join(OUT, f'{key}.{ext}'), 'wb') as f:
            f.write(data)
        md = ii.get('extmetadata', {})
        credits[key] = {
            'file': name,
            'source': ii.get('descriptionurl'),
            'artist': strip(md.get('Artist', {}).get('value')),
            'license': strip(md.get('LicenseShortName', {}).get('value')),
        }
        print('saved', key, ext, len(data), credits[key]['license'])
        with open(cpath, 'w') as f:
            json.dump(credits, f, indent=1, ensure_ascii=False)
        time.sleep(3)
    lines = ['# Logo credits', '', 'Logos are trademarks of their owners, shown in a quiz to be identified.', '']
    for k, c in sorted(credits.items()):
        lines.append(f"- **{k}**: [{c['file']}]({c['source']}), {c['artist'] or 'unknown author'}, {c['license']}")
    open(os.path.join(OUT, 'CREDITS.md'), 'w').write('\n'.join(lines) + '\n')
    if missing:
        print('MISSING:', missing)


main()
