# template.html + posts.json -> index.html
import pathlib
d = pathlib.Path(__file__).parent
t = (d / "template.html").read_text(encoding="utf-8")
p = (d / "posts.json").read_text(encoding="utf-8")
(d / "index.html").write_text(t.replace("__POSTS__", p), encoding="utf-8")
print("index.html 생성 완료")
