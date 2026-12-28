"""Check the generated manual using only the Python standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree
import json

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def values(self, tag, key, **filters):
        return [a[key] for t, a in self.tags if t == tag and key in a
                and all(a.get(k) == v for k, v in filters.items())]

base = 'https://pranayesse.github.io/the-mental-health-manual/'
pages = {p.name: Page(p) for p in Path('.').glob('*.html') if p.name != 'measure.html'}
locations = [el.text for el in ElementTree.parse('sitemap.xml').findall('.//{*}loc')]
assert len(locations) == len(set(locations)) == len(pages)
protected = {'resources','checks','help','abuse','self-harm','trauma','alcohol','psychosis','eating-disorders','postnatal-depression','exam-stress','body-dysmorphia','nicotine-withdrawal','dementia'}
titles, descriptions = set(), set()
for file, page in pages.items():
    url = base if file == 'index.html' else base + file
    assert page.values('link','href',rel='canonical') == [url] and url in locations, file
    assert page.values('meta','content',property='og:url') == [url]
    text = Path(file).read_text()
    title = text.split('<title>')[1].split('</title>')[0]
    desc, = page.values('meta','content',name='description')
    assert desc and title and desc not in descriptions and title not in titles, file
    titles.add(title)
    descriptions.add(desc)
    graph = json.loads(text.split('application/ld+json">')[1].split('</script>')[0])['@graph']
    assert graph[1]['url'] == url
    if file == 'index.html':
        items = graph[1]['mainEntity']['itemListElement']
        assert len(set(item['url'] for item in items)) == 30
        assert all(item['url'] in locations for item in items)
    if graph[1]['@type'] == 'Article':
        assert graph[2]['itemListElement'][-1]['item'] == url
    if file[:-5] in protected:
        assert page.values('body','data-count') == ['off']
    assert 'googletagmanager.com' not in text
    for tag, attrs in page.tags:
        if 'src' in attrs:
            assert Path(urlsplit(attrs['src']).path).is_file(), (file, attrs)
        if tag != 'a':
            continue
        target = urljoin(url, attrs['href'])
        if not target.startswith(base):
            continue
        parts = urlsplit(target[len(base):])
        dest = pages[parts.path or 'index.html']
        if parts.fragment:
            assert any(a.get('id') == parts.fragment for _, a in dest.tags), (file,target)
print(f'{len(pages)} public pages passed metadata, link, asset and exclusion checks.')
