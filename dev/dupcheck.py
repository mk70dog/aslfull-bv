# 使い方: python3 dev/dupcheck.py dev/a2_xx_glue.js … 差し込む関数・変数の名前が、同じ <script> の中の別の物と重なっていないか調べる
import re,sys
F=open('index.html',encoding='utf-8').read();j=F.index('function ccDraw(){var G=CCG;');a=F.rfind('<script',0,j);C=F[a:F.index('</script>',j)]
for g in sys.argv[1:]:
    s=open(g,encoding='utf-8').read();fs=set(re.findall(r'(?:^|\n|\}|;)function ([A-Za-z0-9_]+)\(',s));print(g,[n for n in sorted(fs) if len(re.findall(r'function '+n+r'\(',C))>1])
