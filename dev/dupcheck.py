# 使い方: python3 dev/dupcheck.py dev/a2_xx_glue.js … 差し込む関数・変数の名前が、同じ <script> の中の別の物と重なっていないか調べる
import re,sys
F=open('index.html',encoding='utf-8').read();j=F.index('function ccDraw(){var G=CCG;');a=F.rfind('<script',0,j);C=F[a:F.index('</script>',j)]
for g in sys.argv[1:]:
    s=open(g,encoding='utf-8').read();fs=set(re.findall(r'(?:^|\n|\}|;)function ([A-Za-z0-9_]+)\(',s));print(g,[n for n in sorted(fs) if len(re.findall(r'function '+n+r'\(',C))>1])
# 閉じた中の var が、ほかの <script> の大域の表(SWT など)を隠していないかも調べる(v645 で SWT を隠した間違いから)
for g in sys.argv[1:]:
    s=open(g,encoding='utf-8').read();vs=set()
    for m in re.findall(r'(?:^|\n)var ([^\n;]*)',s): vs|=set(re.findall(r'(?:^|,)\s*([A-Za-z_]\w*)\s*(?==|,|$)',re.sub(r'\{[^}]*\}|\[[^\]]*\]|\'[^\']*\'','0',m)))
    R=F.replace(s,'');print(g,'var',[n for n in sorted(vs) if re.search(r'(?<![\w.$\'"])'+n+r'(?![\w\'"])\s*(?:=[^=]|\.|\[)',R)])
