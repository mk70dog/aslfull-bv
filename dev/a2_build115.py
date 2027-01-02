import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
def cut(a,b):
    global s
    assert s.count(a)==1,a; i=s.index(a); j=s.index(b,i); s=s[:i]+s[j:]
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()

rep("function ccDraw(){var G=CCG;",R('nv_glue.js')+"function ccDraw(){var G=CCG;")
# --- MF(E1.51・E1.42・E1.53)
rep("          var infCxMax=infEffMax+2;","          var infCxMax=infEffMax+(window.MF_NTDT?MF_NTDT():2);")
rep("      if(!isVeh){\n        var infMaxMF=losCurrentUnitMF();","      var _ntc=!isVeh&&window.MF_NTMF&&!woodsAllUsed?MF_NTMF({boardId:rtBoardId,col:col,row:row},!!roadSideType):0;stepCost+=_ntc; /* v650: E1.51 */\n      if(!isVeh){\n        var infMaxMF=losCurrentUnitMF();")
rep("if(cap&&u+x.c>cap+2+1e-9)","if(cap&&u+x.c>cap+MF_NTDT()+1e-9)")
rep("if(y&&y.cost)c=y.cost;}catch(e){}var cap=losCurrentUnitMF()||0;if(cap&&MF_MVU()+c>cap+2+1e-9)","if(y&&y.cost)c=y.cost;}catch(e){}c+=MF_NTMF(T,false);var cap=losCurrentUnitMF()||0;if(cap&&MF_MVU()+c>cap+MF_NTDT()+1e-9)")
rep("return {c:(c+_cd)*(en?2:1),all:all,en:en,up:up,crD:_cd};","return {c:(c+_cd)*(en?2:1)+MF_NTMF(t,!!rd,eh),all:all,en:en,up:up,crD:_cd};")
rep("return {c:c*(en?2:1),en:en};}","return {c:c*(en?2:1)+(h.lv===n.lv?0:MF_NTMF(n,false,eh)),en:en};}")
rep("function avQ(h,n,eh,sd,U,mode){var r=avCost(h,n,eh,sd,U.length?U[0].nat:'',U),R=avMf(U),","function avQ(h,n,eh,sd,U,mode){var r=avCost(h,n,eh,sd,U.length?U[0].nat:'',U),R=MF_NTAV(avMf(U),eh),")
rep("cx=mf+2, _sc=1+(window.MF_SMKMF?MF_SMKMF(String(last.boardId),last.col,last.row,op[j])||0:0);","cx=mf+(window.MF_NTDT?MF_NTDT():2), _sc=1+(window.MF_SMKMF?MF_SMKMF(String(last.boardId),last.col,last.row,op[j])||0:0)+(window.MF_NTMF?MF_NTMF(last,false):0);")
# --- 突撃(E1.21)
rep("function lkAdv(h,sd,eh){var _sm=sxNo(sd,eh,1);","function lkAdv(h,sd,eh){var _nv=nvNoGo(eh);if(_nv){btToast(_nv);return;}var _sm=sxNo(sd,eh,1);")
# --- 移動パネル
rep("  if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}","  if(window.MF_NTBAR)ext=MF_NTBAR(M,rh,B)+ext;\n  if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}")
# --- 隠蔽: 敵のいる Location に入る(E1.31)・Cloaking がなくなる(E1.43)
rep("if(window.MF_NTD&&MF_NTD(h)){if(act.og||act.na)return null;}","if(window.MF_NTD&&MF_NTD(h)){if(act.og&&L(op(sd)).some(function(q){return !q.hip&&!q.off&&hk(hp(q))===hk(h);}))return '敵のいる Location に入った(E1.31)';if(act.og||act.na)return null;}")
rep("if(isU(e)){nmStOf(e);delete e.st.conc;return;}var d=nmGeList(e.grp)","if(isU(e)){nmStOf(e);delete e.st.conc;return;}if(!only&&e.st)delete e.st.clk;var d=nmGeList(e.grp)")
rep("window.MF_CON={ud:","window.MF_CON={off:off,ud:")
# --- 射撃のあと・照明弾を撃った Cloaking
rep("if(foe)n.ga=1;try{if(syOnl())MF_ON.push();}catch(e){}","if(foe){n.ga=1;if(window.MF_NTA)MF_NTA(a,b);}try{if(syOnl())MF_ON.push();}catch(e){}")
rep("if(n.gf[k]===smOrd()&&(n.ga||!foe))return;","if(n.gf[k]===smOrd()&&!foe)return;")
rep("if(Q.ok)Q.T=ntTg();ntSave();return;}","if(Q.ok){Q.T=ntTg();rdAll().forEach(function(e){if(e&&e.grp===Q.g&&e.st&&e.st.clk)delete e.st.clk;});}ntSave();return;}")
rep("grp:isU(e)?qid(e):e.grp,st:{},floor:","grp:isU(e)?qid(e):e.grp,st:e.st&&e.st.clk?{clk:1}:{},floor:")
# --- 夜戦の札
rep("  h+='<div style=\"font-weight:700;color:#ffe08a;margin-top:8px\">Gunflash</div>'","  h+=nvHtml();\n  h+='<div style=\"font-weight:700;color:#ffe08a;margin-top:8px\">Gunflash</div>'")
rep("var due=ntDue(),t=92;","var due=ntDue()||MF_NV.due(),t=92;")
# --- HIP(E1.2): 分隊 13 の 25% = 4。隠蔽地形でなくてよい
rep("ZNHIP={BV1:['SOV',2],","ZNHIP={ASLH:['SOV',4],BV1:['SOV',2],")
rep("if(!con&&e.hip&&!e.gun&&!znMan(p))add(","if(!con&&e.hip&&!e.gun&&!znMan(p)&&sc!=='ASLH')add(")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.649','APP_VERSION="ASLFULL-v0.650',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
