# 프로독 홈페이지: 네이버 블로그 새 글과 대표 사진을 posts.js에 채워 넣는 스크립트
# GitHub Actions에서 하루 한 번 실행됩니다. 외부 라이브러리 없이 동작합니다.
import json, re, time, html, pathlib, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

BLOG = 'prodog94130'
ROOT = pathlib.Path(__file__).resolve().parent.parent
POSTS_JS = ROOT / 'posts.js'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; prodog-homepage-bot)', 'Accept-Language': 'ko-KR,ko;q=0.9'}
SKIP_CATS = {'공지사항', '훈련소 소개', '훈련소장 소개', '프로독 소개', '훈련 프로그램', '정리 중'}
# 블로그 카테고리 → 홈페이지 주제 (블로그 카테고리를 우선으로 씁니다)
CAT_TOPIC = {'애견호텔': 'hotel', '노령견 호텔': 'senior', '실내 짖음': 'bark', '산책 줄당김, 짖음': 'walk',
             '공격성 입질': 'bite', '배변': 'potty', '분리불안': 'sep', '사회성, 예민': 'social',
             '퍼피 기본교육': 'puppy', '기타 노하우': 'etc'}
TOPIC_MAP = ROOT / 'scripts' / 'topic_map.json'   # 기존 글의 카테고리 정리 결과 {글번호: 주제}
TOPICS = [('senior', ['노견', '노령견']), ('hotel', ['호텔']), ('puppy', ['퍼피', '새끼', '아기']), ('sep', ['분리불안', '문 닫으면 우는', '낑']),
          ('bark', ['짖음', '짖는']), ('walk', ['산책', '줄당김', '줄이']), ('potty', ['배변']),
          ('social', ['사회화', '사회성', '겁']), ('bite', ['공격', '입질', '무는', '물림', '피가'])]
MAX_THUMB_FETCH = 600   # 한 번 실행에 대표 사진을 찾는 최대 글 수


def get(url, referer=None):
    h = dict(UA)
    if referer:
        h['Referer'] = referer
    with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=20) as r:
        return r.read().decode('utf-8', 'replace')


def topic(title):
    for key, words in TOPICS:
        if any(w in title for w in words):
            return key
    return 'etc'


def load():
    txt = POSTS_JS.read_text(encoding='utf-8').strip()
    txt = txt[txt.index('['):txt.rindex(']') + 1]
    return json.loads(txt)


def save(posts):
    posts.sort(key=lambda p: (p[1], p[2]), reverse=True)
    POSTS_JS.write_text('window.POSTS=' + json.dumps(posts, ensure_ascii=False, separators=(',', ':')) + ';', encoding='utf-8')


def from_rss():
    """RSS에서 최근 글 목록을 가져옵니다: [(제목, 날짜, 글번호, 카테고리)]"""
    out = []
    root = ET.fromstring(get(f'https://rss.blog.naver.com/{BLOG}.xml'))
    for it in root.iter('item'):
        link = (it.findtext('link') or '') + ' ' + (it.findtext('guid') or '')
        m = re.search(r'(?:logNo=|/)(\d{9,})', link)
        if not m:
            continue
        title = html.unescape((it.findtext('title') or '').strip())
        try:
            date = parsedate_to_datetime(it.findtext('pubDate')).strftime('%Y-%m-%d')
        except Exception:
            date = ''
        out.append((title, date, m.group(1), (it.findtext('category') or '').strip()))
    return out


def og_image(log_no):
    """글 페이지의 대표 사진(og:image) 주소를 찾습니다."""
    for url in (f'https://m.blog.naver.com/{BLOG}/{log_no}',
                f'https://blog.naver.com/PostView.naver?blogId={BLOG}&logNo={log_no}'):
        try:
            page = get(url, referer=f'https://m.blog.naver.com/{BLOG}')
        except Exception:
            continue
        m = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', page) or \
            re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image', page)
        if m:
            img = html.unescape(m.group(1))
            if 'blogpfthumb' in img or 'profile' in img:   # 블로그 프로필 사진은 제외
                return ''
            return img.replace('http://', 'https://')
    return ''


def main():
    posts = load()
    known = {p[2] for p in posts}
    added = 0
    try:
        for title, date, log_no, cat in from_rss():
            if log_no in known or cat in SKIP_CATS:
                continue
            posts.append([title, date, log_no, CAT_TOPIC.get(cat) or topic(title), ''])
            known.add(log_no)
            added += 1
    except Exception as e:
        print('RSS 읽기 실패:', e)

    if TOPIC_MAP.exists():
        tm = json.loads(TOPIC_MAP.read_text(encoding='utf-8'))
        for p in posts:
            if str(p[2]) in tm:
                p[3] = tm[str(p[2])]
            elif p[3] == 'hotel' and any(w in p[0] for w in ('노견', '노령견')):
                p[3] = 'senior'

    filled = tried = 0
    for p in posts:
        if len(p) < 5:
            p.append('')
        if p[4] or tried >= MAX_THUMB_FETCH:
            continue
        if len(p) > 5 and p[5] >= 3:   # 세 번 실패한 글은 건너뜀
            continue
        tried += 1
        img = og_image(p[2])
        if img:
            p[4] = img
            del p[5:]
            filled += 1
        else:
            if len(p) < 6:
                p.append(0)
            p[5] += 1
        time.sleep(0.4)

    save(posts)
    print(f'새 글 {added}개 추가, 대표 사진 {filled}개 채움 (시도 {tried}개), 전체 {len(posts)}개')


if __name__ == '__main__':
    main()
