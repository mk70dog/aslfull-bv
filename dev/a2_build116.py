import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
def cut(a,b):
    global s
    assert s.count(a)==1,a; i=s.index(a); j=s.index(b,i); s=s[:i]+s[j:]
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()

rep("function ccDraw(){var G=CCG;",R('fln_glue.js')+"function ccDraw(){var G=CCG;")
rep("'swr','nt']","'swr','nt','fl']")
# --- NVR は Fire Lane の LOS を止めない(A9.22・E1.71)
rep("function ntNo(a,b,r){if(r==null||r<=0)return '';","function ntNo(a,b,r){if(NT_FL||r==null||r<=0)return '';")
# --- 判定のあと・残留火力の画面・移動パネル
rep("(この MG は ROF なし。通常の残留 FP はほかの FP で出す、A9.22)</div>';","(この MG は ROF なし。通常の残留 FP はほかの FP で出す、A9.22)</div>'+(window.MF_FLN_RES?MF_FLN_RES(F,res):'');")
rep("  L+=it('残留 FP','目標ヘクスに置かれている値',","  if(window.MF_FLNRS)L+=MF_FLNRS(rs);\n  L+=it('残留 FP',rs.fl?'Fire Lane の値':'目標ヘクスに置かれている値',")
rep("['hedge','生垣',0],['wall','壁',0],['rubble_w'","['hedge','生垣',rs.fl?1:0],['wall','壁',rs.fl?2:0],['rubble_w'")
rep("L+=it('目標の地形','生垣・壁は残留 FP を置くときに減らし済み(A8.2)',","L+=it('目標の地形',rs.fl?'MG の方から見た TEM(A9.222)':'生垣・壁は残留 FP を置くときに減らし済み(A8.2)',")
rep("var hasLosHindrance=residLosTotal(rs)>0;","var hasLosHindrance=residLosTotal(rs)>0||!!(rs.fl&&((rs.flH||0)>0||rs.fl.soft>0||(rs.tem||0)>0));",2)
rep("var plusDRM=residLosTotal(rs)+(rs.haz","var plusDRM=residLosTotal(rs)+(rs.fl?rs.flH||0:0)+(rs.haz",2)
rep("  if(window.MF_NTBAR)ext=MF_NTBAR(M,rh,B)+ext;","  if(window.MF_FLNBAR)ext=MF_FLNBAR(M,rh,B)+ext;\n  if(window.MF_NTBAR)ext=MF_NTBAR(M,rh,B)+ext;")
rep("  h+=nvHtml();","  h+=nvHtml()+flnBsHtml();")
rep("if(L&&/Open/.test(L.terrain||''))mfIjRs('ffmo',true);","if(L&&(/Open/.test(L.terrain||'')||window.MF_FLOG&&MF_FLOG(L)))mfIjRs('ffmo',true);")
# --- 道路・小川の調べを覚える(E1.531 が 1 ヘクス 0.4 秒かかっていた)
rep("function nvRd(h){if(h.lv)return '';","var NVRC={};function nvNb(h){var k='n'+(S.scen&&S.scen.sel)+ntK(h);return NVRC[k]||(NVRC[k]=flnV().map(function(v){var c=ntC(h);return flnHx(c.x+v.x,c.y+v.y);}).filter(Boolean));}\nfunction nvRd(h){if(h.lv)return '';var k='r'+(S.scen&&S.scen.sel)+ntK(h)+(window.RUBV||'');return k in NVRC?NVRC[k]:(NVRC[k]=nvRd0(h));}\nfunction nvRd0(h){")
rep("return advNb(h).some(function(q){try{return !!losRoadHexsideType(a,","return nvNb(h).some(function(q){try{return !!losRoadHexsideType(a,")
rep("if(r)v=r+'の上にいる';else advNb(h).some(","if(r)v=r+'の上にいる';else nvNb(h).some(")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.650','APP_VERSION="ASLFULL-v0.651',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
