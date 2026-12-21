#!/usr/bin/env python3
"""Download question photos from Wikipedia / Wikimedia Commons.

For each entry in PHOTOS (id -> Wikipedia article title) this takes the
article's lead image, resizes it, and saves src/assets/photos/<id>.jpg.
Author and licence for every image go to src/assets/photos/CREDITS.md.

Run: python3 scripts/fetch-photos.py            (skips photos already saved)
     python3 scripts/fetch-photos.py --force     (downloads everything again)
     python3 scripts/fetch-photos.py --only=a,b  (just these ids)
Needs Pillow, and network access to en.wikipedia.org, commons.wikimedia.org
and upload.wikimedia.org.
"""
import io
import json
import os
import re
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', 'assets', 'photos')
UA = 'SahraTriviaAssets/1.0 (offline image bundling)'
MAX_SIDE = 560
QUALITY = 72

PHOTOS = {
    # Faces (cropped until the answer)
    'tesla': 'Nikola Tesla',
    'zaha': 'Zaha Hadid',
    'ummkulthum': 'Umm Kulthum',
    # Famous faces v2: known, but not instantly (no global megastars)
    'malek': 'Rami Malek',
    'mahrez': 'Riyad Mahrez',
    'ajram': 'Nancy Ajram',
    'hakimi': 'Achraf Hakimi',
    'amrdiab': 'Amr Diab',
    'jabeur': 'Ons Jabeur',
    'ramyyoussef': 'Ramy Youssef',
    'kadim': 'Kadim Al Sahir',
    'elissa': 'Elissa (singer)',
    'mofarah': 'Mo Farah',
    'zewail': 'Ahmed Zewail',
    'mahfouz': 'Naguib Mahfouz',
    'abdelhalim': 'Abdel Halim Hafez',
    'fatenhamama': 'Faten Hamama',
    'farid': 'Farid al-Atrash',
    'soad': 'Soad Hosny',
    'bounou': 'Yassine Bounou',
    'henedy': 'Mohamed Henedy',
    'adelemam': 'Adel Emam',
    'mounir': 'Mohamed Mounir',
    'helmy': 'Ahmed Helmy',
    'menamassoud': 'Mena Massoud',
    'khabib': 'Khabib Nurmagomedov',
    'omarabdulrahman': 'Omar Abdulrahman',
    'aldawsari': 'Salem Al-Dawsari',
    'fairuz': 'Fairuz',
    'ziyech': 'Hakim Ziyech',
    'rachidtaha': 'Rachid Taha',
    # International faces: well known, not megastars
    'cillian': 'Cillian Murphy',
    'pascal': 'Pedro Pascal',
    'zendaya': 'Zendaya',
    'pugh': 'Florence Pugh',
    'chalamet': 'Timothée Chalamet',
    'tomholland': 'Tom Holland',
    'haaland': 'Erling Haaland',
    'verstappen': 'Max Verstappen',
    'hamilton': 'Lewis Hamilton',
    'dualipa': 'Dua Lipa',
    'eilish': 'Billie Eilish',
    'weeknd': 'The Weeknd',
    'sheeran': 'Ed Sheeran',
    'biles': 'Simone Biles',
    'djokovic': 'Novak Djokovic',
    'nadal': 'Rafael Nadal',
    'zuckerberg': 'Mark Zuckerberg',
    'bezos': 'Jeff Bezos',
    'keanu': 'Keanu Reeves',
    'modric': 'Luka Modrić',
    'adele': 'Adele',
    'attenborough': 'David Attenborough',
    'ramsay': 'Gordon Ramsay',
    'rowling': 'J. K. Rowling',
    'gaga': 'Lady Gaga',
    # Close-ups (a small window of the photo)
    'strawberry': 'Strawberry',
    'pineapple': 'Pineapple',
    'pomegranate': 'Pomegranate',
    'zebra': 'Zebra',
    'peacock': 'Indian peafowl',
    'golfball': 'Golf ball',
    'romanesco': 'Romanesco broccoli',
    'chameleon': 'Chameleon',
    'giraffe': 'Giraffe',
    'pitaya': 'Pitaya',
    'sunflower': 'Common sunflower',
    'rubik': "Rubik's Cube",
    'owl': 'Barn owl',
    'tennisball': 'Tennis ball',
    # Places
    'petra': 'Petra',
    'machupicchu': 'Machu Picchu',
    'santorini': 'Santorini',
    'venice': 'Venice',
    'wadirum': 'Wadi Rum',
    'hegra': 'Hegra (Mada\'in Salih)',
    'neuschwanstein': 'Neuschwanstein Castle',
    'cappadocia': 'Cappadocia',
    'halong': 'Hạ Long Bay',
    'chefchaouen': 'Chefchaouen',
    'socotra': 'Dracaena cinnabari',
    'zayedmosque': 'Sheikh Zayed Grand Mosque',
    'fuji': 'Mount Fuji',
    'niagara': 'Niagara Falls',
    'matterhorn': 'Matterhorn',
    'edgeworld': 'Jebel Fihrayn',
    'uyuni': 'Salar de Uyuni',
    'greatwall': 'Great Wall of China',
    # Answer photos for text questions
    'koala': 'Koala',
    'platypus': 'Platypus',
    'flamingo': 'Flamingo',
    'hummingbird': 'Hummingbird',
    'octopus': 'Octopus',
    'falcon': 'Peregrine falcon',
    'olympusmons': 'Olympus Mons',
    'voyager': 'Voyager 1',
    'rosetta': 'Rosetta Stone',
    'diriyah': 'Diriyah',
    'machboos': 'Machboos',
    'saffron': 'Saffron',
    'croissant': 'Croissant',
    'yashin': 'Lev Yashin',
    'unicorn': 'Unicorn',
    'polarbear': 'Polar bear',
    'enamel': 'Tooth enamel',
    'bisht': 'Bisht (clothing)',
    'camel': 'Dromedary',
    'elephant': 'African bush elephant',
    'overlook': 'Timberline Lodge',
    'omarsharif': 'Omar Sharif',
    'neyadi': 'Sultan Al Neyadi',
    'hopeprobe': 'Emirates Mars Mission',
    'ibnhaytham': 'Ibn al-Haytham',
    'tahini': 'Tahini',
    'pesto': 'Pesto',
    'wasabi': 'Wasabi',
    'qatarflag': 'Flag of Qatar',
    'bolivianavy': 'Bolivian Navy',
    'lapaz': 'La Paz',
}


def ctx():
    cafile = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
    return ssl.create_default_context(cafile=cafile if os.path.exists(cafile) else None)


CTX = ctx()


def get(url, binary=False, tries=8):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, context=CTX, timeout=40) as r:
                data = r.read()
            return data if binary else json.loads(data)
        except urllib.error.HTTPError as e:  # rate limits: honour Retry-After, else back off
            wait = int(e.headers.get('Retry-After') or 0) or 20 * (i + 1)
            print(f'  retry in {wait}s: {e}', file=sys.stderr)
            time.sleep(wait)
        except Exception as e:
            print(f'  retry in 10s: {e}', file=sys.stderr)
            time.sleep(10)
    raise RuntimeError(f'failed: {url}')


def api(base, params):
    params = {**params, 'format': 'json', 'formatversion': '2'}
    return get(f'{base}?{urllib.parse.urlencode(params)}')


def chunks(xs, n):
    for i in range(0, len(xs), n):
        yield xs[i : i + n]


def strip_html(s):
    return re.sub(r'<[^>]+>', '', s or '').strip()


def main():
    force = '--force' in sys.argv
    os.makedirs(OUT, exist_ok=True)
    credits_path = os.path.join(OUT, 'credits.json')
    credits = json.load(open(credits_path)) if os.path.exists(credits_path) else {}
    have = lambda k: os.path.exists(os.path.join(OUT, f'{k}.jpg'))
    # Anything missing its photo or its credit line gets (re)looked up.
    wanted = {k: v for k, v in PHOTOS.items() if force or not have(k) or k not in credits}
    only = next((a.split('=', 1)[1].split(',') for a in sys.argv if a.startswith('--only=')), None)
    if only:
        wanted = {k: v for k, v in wanted.items() if k in only}

    # 1. Article -> lead image file name (50 titles per request).
    files = {}
    by_title = {}
    for k, v in wanted.items():
        by_title.setdefault(v, []).append(k)
    for group in chunks(list(by_title), 40):
        res = api('https://en.wikipedia.org/w/api.php', {'action': 'query', 'titles': '|'.join(group), 'prop': 'pageimages', 'piprop': 'name', 'redirects': 1})
        norm = {n['from']: n['to'] for n in res['query'].get('normalized', []) + res['query'].get('redirects', [])}
        pages = {p['title']: p for p in res['query']['pages']}
        for title in group:
            t = title
            while t in norm:
                t = norm[t]
            p = pages.get(t, {})
            if p.get('pageimage'):
                for k in by_title[title]:
                    files[k] = p['pageimage']
            else:
                print(f'no image: {title}', file=sys.stderr)
        time.sleep(1.5)

    # 2. File -> thumbnail URL + licence.
    info = {}
    names = sorted(set(files.values()))
    for group in chunks(names, 40):
        res = api(
            'https://commons.wikimedia.org/w/api.php',
            {'action': 'query', 'titles': '|'.join('File:' + n for n in group), 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 900},
        )
        for p in res['query']['pages']:
            ii = (p.get('imageinfo') or [None])[0]
            if ii:
                info[p['title'][5:].replace(' ', '_')] = ii
        time.sleep(1.5)

    # 3. Download, resize, save.
    for k, name in files.items():
        ii = info.get(name.replace(' ', '_'))
        if not ii:
            # Some lead images live on Wikipedia itself, not Commons.
            res = api('https://en.wikipedia.org/w/api.php', {'action': 'query', 'titles': 'File:' + name, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 900})
            ii = (res['query']['pages'][0].get('imageinfo') or [None])[0]
            time.sleep(1)
        if not ii:
            print(f'no file info: {k} ({name})', file=sys.stderr)
            continue
        url = (ii.get('thumburl') or ii['url']).replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/').split('?')[0]
        if url.lower().endswith('.svg'):
            print(f'skip svg: {k}', file=sys.stderr)
            continue
        if force or not have(k):
            try:
                img = Image.open(io.BytesIO(get(url, binary=True))).convert('RGB')
            except Exception as e:  # one bad file should not stop the rest
                print(f'skip {k}: {e}', file=sys.stderr)
                continue
            img.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
            img.save(os.path.join(OUT, f'{k}.jpg'), 'JPEG', quality=QUALITY, optimize=True, progressive=True)
            print(f'saved {k} {img.size}')
            time.sleep(1)
        meta = ii.get('extmetadata', {})
        credits[k] = {
            'file': ii.get('descriptionurl', ''),
            'author': strip_html(meta.get('Artist', {}).get('value', '')),
            'license': strip_html(meta.get('LicenseShortName', {}).get('value', '')),
        }
        write_credits(credits, credits_path)


def write_credits(credits, credits_path):
    json.dump(credits, open(credits_path, 'w'), indent=1, ensure_ascii=False, sort_keys=True)
    with open(os.path.join(OUT, 'CREDITS.md'), 'w') as f:
        f.write('# Photo credits\n\nPhotos from Wikipedia / Wikimedia Commons, resized. Each keeps its original licence.\n\n| Photo | Author | Licence | Source |\n| --- | --- | --- | --- |\n')
        for k in sorted(credits):
            c = credits[k]
            f.write(f"| {k} | {c['author'].replace('|', '/')} | {c['license']} | {c['file']} |\n")


if __name__ == '__main__':
    main()
