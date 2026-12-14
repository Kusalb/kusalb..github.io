"""Check the published pages and their local references without network access."""
import json
import re
import xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
HOST = (ROOT / 'CNAME').read_text().strip()
errors = []


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = []
        self.links = []
        self.canonical = None
        self.headings = 0
        self.schema = False
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'h1':
            self.headings += 1
        if tag == 'img' and 'alt' not in attrs:
            errors.append(f'{self.path.name} needs alt text for {attrs.get("src")}')
        for key in ('href', 'src'):
            if key in attrs:
                self.links.append(attrs[key])
        if attrs.get('rel') == 'canonical':
            self.canonical = attrs['href']
        if attrs.get('property') == 'og:image' or attrs.get('name') == 'twitter:image':
            self.links.append(attrs['content'])
        if tag == 'script':
            self.schema = attrs.get('type') == 'application/ld+json'

    def handle_data(self, text):
        if self.schema:
            item = json.loads(text)
            if 'image' in item:
                self.links.append(item['image'])

    def handle_endtag(self, tag):
        if tag == 'script':
            self.schema = False


pages = {path.name: Page(path) for path in ROOT.glob('*.html')}


def check_url(source, value):
    url = urlsplit(value)
    if url.scheme == 'mailto' or (url.hostname and url.hostname != HOST):
        return
    path = unquote(url.path).lstrip('/') or ('index.html' if url.path else source)
    if not (ROOT / path).is_file():
        errors.append(f'{source} points to missing file {value}')
    if url.fragment and path in pages and unquote(url.fragment) not in pages[path].ids:
        errors.append(f'{source} points to missing anchor {value}')


for name, page in pages.items():
    if page.headings != 1:
        errors.append(f'{name} has {page.headings} primary headings')
    for element_id, count in Counter(page.ids).items():
        if count > 1:
            errors.append(f'{name} repeats id {element_id}')
    for link in page.links:
        check_url(name, link)

for sheet in ROOT.glob('*.css'):
    for path in re.findall(r'url\((.*?)\)', sheet.read_text(encoding='utf-8')):
        check_url(sheet.name, path.strip(" \"'"))
for icon in json.loads((ROOT / 'site.webmanifest').read_text())['icons']:
    check_url('site.webmanifest', icon['src'])

urls = [node.text for node in ET.parse(ROOT / 'sitemap.xml').findall('.//{*}loc')]
expected = [page.canonical for name, page in pages.items() if name != '404.html']
if set(urls) != set(expected) or len(urls) != len(expected):
    errors.append('Sitemap and canonical URLs differ')
for url in urls:
    check_url('sitemap.xml', url)

if errors:
    raise SystemExit('\n'.join(errors))
print(f'Checked {len(pages)} pages, local links, assets, structured data and sitemap.')
