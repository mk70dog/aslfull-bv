import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:110],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/con_glue.html',encoding='utf-8').read()
# 撃った時の確かめ(v581)は自動の判定に置きかえる
rep("if(E.length){R.rem=E[0];MF_ON.ui();}","if(E.length&&!window.MF_CON){R.rem=E[0];MF_ON.ui();}")
# メニュー(判定モード)
rep("    if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);\n    if(window.NM_SPLMRG","    if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);if(window.MF_CON)h+=MF_CON.row(o.sd,eh);\n    if(window.NM_SPLMRG")
rep("  if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);\n","  if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);if(window.MF_CON)h+=MF_CON.row(o.sd,eh);\n")
rep("window.MF_MVU=mvUsed; /* v580 */","window.MF_MVU=mvUsed;")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
# ユニットのデータ
rep("window.MF_CON={ud:null,","window.MF_CON={ud:function(n,l,k){var d=UNITS[n]||{};return (d[k]||[]).filter(function(x){return x.lbl===l;})[0]||null;},")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.581"',r'\1"ASLFULL-v0.582"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.582"' in s
open(p,'w',encoding='utf-8').write(s)
