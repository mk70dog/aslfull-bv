import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
def cut(a,b):
    global s
    assert s.count(a)==1,a; i=s.index(a); j=s.index(b,i); s=s[:i]+s[j:]
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()

rep("function ccDraw(){var G=CCG;",R('vrs_glue.js')+"function ccDraw(){var G=CCG;")
rep("sd=as?lkOpp(as):lkGrps(b,'f').length?'f':'e';return {h:b,sd:sd};}","sd=as?lkOpp(as):lkGrps(b,'f').length?'f':'e';return {h:b,sd:vrsSd()||sd};}")
rep("function shHit(){return RF_AIR||","function shHit(){if(VRS_R)return false;return RF_AIR||")
rep("window.mfShUk=function(id,n){var F=f();","window.mfShUk=function(id,n){var F=S.resid&&S.resid.vh&&vrsM()?S.resid:f();")
# --- Fire Lane を車両にも
rep("if(!l||!M||M.veh)return;","if(!l||!M)return;")
rep("try{if(!M.atk)mfMaStart();}catch(x){console.log('flnMa',x);}","try{if(!M.atk){if(M.veh)mfVAtk('start');else mfMaStart();}}catch(x){console.log('flnMa',x);}if(M.veh&&!M.atk)return;")
rep("b:l.b,g:e.grp,soft:q.soft}","b:l.b,g:flnId(M),soft:q.soft}")
rep("rs.rd=0;rs.wd=0;rs.res=null;if(haz)mfIjRs('haz',true);","rs.rd=0;rs.wd=0;rs.res=null;if(M.veh)vrsSet(M,rs,tem,tid,sn);if(haz&&!M.veh)mfIjRs('haz',true);")
rep("var h=l.hit[M.eh.grp];if(h&&h.k===flnK(s.p))return null;","var h=l.hit[flnId(M)];if(h&&h.k===flnK(s.p))return null;")
# --- 画面
rep("  if(window.MF_FLNRS)L+=MF_FLNRS(rs);","  if(window.MF_FLNRS)L+=MF_FLNRS(rs);if(window.MF_VRSL)L+=MF_VRSL(rs);")
rep("'+r.raw+(r.drm?' '+sg(r.drm):'')+'→'+r.mod+'</span></span></div>';\n  if(IJ.miss","'+r.raw+(r.drm?' '+sg(r.drm):'')+'→'+r.mod+'</span></span></div>';\n  if(window.MF_VRS)R+=MF_VRS(rs);\n  if(IJ.miss")
rep("  if(r&&r.ift)R+='<div class=\"rmIt ij2Res\">","  if(r&&r.ift&&rs.vh&&!rs.vh.aa)R+='<div class=\"rmNote\">DR '+rs.rd+'+'+rs.wd+'='+r.raw+'・'+esc(r.ift.col)+'列</div>';else if(r&&r.ift)R+='<div class=\"rmIt ij2Res\">")
rep("  var h0=h;if(!C&&","  if(window.MF_VRBAR)h+=MF_VRBAR(M,rh,B);\n  var h0=h;if(!C&&")
rep("if(rv)h+=B('✸ 残留火力 '+rv+'FP の攻撃','mfAaRes()',0,'一緒の歩兵に(FFNAM、AFV の +1)');return h;}","return h;}")
rep("mfIjFx('mode','RESID');mfIjRs('rfp',v);var rh=","mfIjFx('mode','RESID');mfIjRs('rfp',v);if(window.MF_VRSMK)MF_VRSMK(S.resid,{bd:String(e.boardId),col:e.col,row:e.row,lv:window.MF_FL?MF_FL.of(e):0});var rh=")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.651','APP_VERSION="ASLFULL-v0.652',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
