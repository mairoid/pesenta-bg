# Логото с преведеното име: знакът от logo-en.svg + името от worker/src/marka.js (22.12.2026).
#   python -X utf8 tools/ezici/logo.py      → assets/img/logo-<код>.svg и tools/ezici/logo-shirini.json
# Unbounded няма гръцки, арабски и китайски букви: там името е със системния шрифт.
import re,os,json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
R=os.path.abspath(os.path.join(os.path.dirname(__file__),"..","..")); O=R+"/assets/img"; SH={}
txt=open(f"{R}/worker/src/marka.js",encoding="utf-8").read(); txt=txt[txt.index("MARKA = {"):txt.index("};")]
IME={a or b:c for a,b,c in re.findall(r'(?:"([\w-]+)"|\b(\w\w)): "([^"]+)"',txt)}
F=[]
for n in ("latin","latin-ext","cyrillic","cyrillic-ext"):
    f=TTFont(f"{R}/assets/fonts/unbounded-{n}.woff2")
    if "fvar" in f: f=instantiateVariableFont(f,{"wght":700})
    F.append(f)
src=open(f"{R}/assets/img/logo-en.svg",encoding="utf-8").read(); i=src.index("  <text"); znak=src[:i]
for z,ime in IME.items():
    x=60.0; put=""; lipsva=[]
    for ch in ime:
        f=next((f for f in F if ord(ch) in f.getBestCmap()),None)
        if not f: lipsva.append(ch); continue
        g=f.getBestCmap()[ord(ch)]; k=19/f["head"].unitsPerEm; p=SVGPathPen(f.getGlyphSet(),ntos=lambda v:("%.2f"%v).rstrip("0").rstrip(".")); f.getGlyphSet()[g].draw(TransformPen(p,(k,0,0,-k,x,30))); put+=p.getCommands(); x+=f["hmtx"][g][0]*k
    if lipsva:
        shir=64+len(ime)*(21 if z=="zh" else 11.5); telo=f'  <text x="60" y="30" font-family="{"'PingFang TC','Microsoft JhengHei','Noto Sans TC',sans-serif" if z=="zh" else "'Segoe UI',system-ui,Roboto,Arial,sans-serif"}" font-size="20" font-weight="700" fill="#F4F2FF">{ime}</text>\n</svg>\n'
    else: shir=x+2; telo=f'  <path fill="#F4F2FF" d="{put}"/>\n</svg>\n'
    w=round(shir); s=znak.replace('width="190"',f'width="{w}"').replace('viewBox="0 0 190 44"',f'viewBox="0 0 {w} 44"').replace('aria-label="Pesenta"',f'aria-label="{ime}"')
    open(f"{O}/logo-{z}.svg","w",encoding="utf-8",newline="\n").write(s+telo); SH[z]=w; print(z,ime,w,"шрифт на системата" if lipsva else "")
open(f"{R}/tools/ezici/logo-shirini.json","w",encoding="utf-8",newline="\n").write(json.dumps(SH)+"\n")
