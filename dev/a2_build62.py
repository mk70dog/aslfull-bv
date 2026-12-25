import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()

rep("function ccDraw(){var G=CCG;",R('gn_glue.js')+"function ccDraw(){var G=CCG;")
rep("  if(!RDP&&!MC.open){var b=rdAll().filter(","  try{gnTick();}catch(e){console.log('rf gnTick',e);}\n  if(!RDP&&!MC.open){var b=rdAll().filter(")
rep("function rdDead(V,how,sd){var L=rdOf(V),v=rdV(V);","function rdDead(V,how,sd){try{gnDead(V,sd);}catch(e){console.log('rf gnDead',e);}var L=rdOf(V),v=rdV(V);")
rep("var p=rdCarr(v)?4:v.pp;if(p!=null&&z.pp>p)return '中は '+p+'PP まで(いま '+z.pp+'PP。分隊 10・HS 5・SW はその PP、D6.1)';","var p=rdCarr(v)?4:v.pp,tp=gnPP(V);if(p!=null&&tp)p=Math.max(0,p-tp);if(p!=null&&z.pp>p)return '中は '+p+'PP まで(いま '+z.pp+'PP。分隊 10・HS 5・SW はその PP、D6.1'+(tp?'。牽引中の砲の弾薬 '+tp+'PP を引く、C10.13':'')+')';")
rep("function rdVBar(M,B){var L=rdVList(M.eh),h='';","function rdVBar(M,B){var L=rdVList(M.eh),h='';if(!M.atk&&!M.chk)try{h+=gnBar(M,B);}catch(e){console.log('rf gnBar',e);}if(M.gk)return h;")
rep("function judge2(w){if(shVNo())return;","function judge2(w){if(shVNo()||gnNo()||gnVNo())return;")
rep("function grpStack(h){var L=grpAt(h);","function grpStack(h){var L=grpAt(h).filter(function(e){return !(e.gun&&!e.veh&&e.tow)&&!(e.grp&&!e.veh&&e.st&&(e.st.ti||e.st.nof)&&rfRole(h));});")
rep("['mfU','noLv','mpu'].forEach(function(k){if(eh.st[k]!=null)delete eh.st[k];});","['mfU','noLv','mpu','ti','nof'].forEach(function(k){if(eh.st[k]!=null)delete eh.st[k];});")
rep("if(eh.veh&&eh.ce)o.push('CE');if(eh.acq)","if(st0.ti)o.push('TI');if(eh.gun&&!eh.veh&&st0.lim)o.push('Limbered');if(eh.veh&&window.MF_GUN&&MF_GUN.of(eh))o.push('牽引');if(eh.veh&&eh.ce)o.push('CE');if(eh.acq)")
rep("(window.NM_VEHMK!==false?vUmHTML(H):''):'')+(window.mfDropHTML","(window.NM_VEHMK!==false?vUmHTML(H):'')+(window.MF_GUN?MF_GUN.menu(H):''):'')+(window.mfDropHTML")
rep("を選んで、このヘクスに置く(向きも)',\"mfRmSub('veh')\"):'')","を選んで、このヘクスに置く(向きも)',\"mfRmSub('veh')\"):'')+(window.MF_GUN&&MF_GUN.has()?it('route','砲を置く','シナリオの OB の砲を選んで、このヘクスに置く(向き・牽引も)',\"mfRmSub('gun')\"):'')")
rep("RM.sub==='veh'?vehHTML(H):","RM.sub==='veh'?vehHTML(H):RM.sub==='gun'&&window.MF_GUN?head()+it('back','戻る',null,\"mfRmSub(null)\")+MF_GUN.put():")
rep("    try{if(window.mfFgSVG)h+=mfFgSVG(dl,'lbl');}catch(e){} /*","    try{if(window.MF_GUN)h+=MF_GUN.svg(dl);}catch(e){console.log('rf gnSVG',e);}\n    try{if(window.mfFgSVG)h+=mfFgSVG(dl,'lbl');}catch(e){} /*")
rep("window.mfVehSVG=function(dl){","window.MF_UMTAG=function(e,d){return umTagSVG(e,d);};\nwindow.mfVehSVG=function(dl){")
rep("if(v.some(function(x){return x.k==='n:afv';})&&by==='SOV')setV(","if(e.veh&&v.some(function(x){return x.k==='n:afv';})&&by==='SOV')setV(")
rep("MF_PRD.vp(e):vv(e);setV(k,cv(k)+n);btToast(lbl(by)+' CVP +'+n+'(計 '+cv(k)+')。乗員が脱出した時は −2 してください(A26.211)');","MF_PRD.vp(e):e.gun&&!e.veh?2:vv(e);setV(k,cv(k)+n);btToast(lbl(by)+' CVP +'+n+'(計 '+cv(k)+')'+(e.gun&&!e.veh?'':'。乗員が脱出した時は −2 してください(A26.211)'));")
rep("      if(isVeh&&typeof window.ASLFULL_TOW_MF==='function'){","      if(isVeh&&S_LOS.mfTowing&&window.MF_TOWSIDE){var _ts=MF_TOWSIDE(last,{boardId:rtBoardId,col:col,row:row},roadSideType);if(_ts){S_LOS.routeError=_ts;try{btToast(_ts);}catch(e){}return false;}}\n      if(isVeh&&typeof window.ASLFULL_TOW_MF==='function'){")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.596"','var APP_VERSION="ASLFULL-v0.597"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
