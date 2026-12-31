import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('sx_glue.js')+"function ccDraw(){var G=CCG;")
rep("try{MF_ZN.hook();MF_ZN.ui();}","try{MF_ZN.hook();MF_ZN.ui();MF_SX.hook();}")
# 進入の範囲と先に使った MP
rep("i=btNodeOf(e.boardId,e.col,e.row),cur=(S.turn&&S.turn.cur)||1;if(!G.length||i==null)return null;var Y=","i=btNodeOf(e.boardId,e.col,e.row),cur=(S.turn&&S.turn.cur)||1;if(i!=null){var _sx=sxEntry(e,G,i);if(_sx)return _sx;}if(!G.length||i==null)return null;var Y=")
rep("return {n:6,t:'OB: 6 MP を使った状態'};","return {n:6,t:'OB: 6 MP を使った状態'};if(sxHalf(e))return {n:(v.mp||0)/2,t:'SSR4: 通常の MP の半分だけ'};")
rep("[/SSR4/,function(){return Z.RE('東');},1]]","[/SSR4/,function(){return Z.RE('東');},1,'',5]]")
rep("z=nmZoneParse(t);}catch(e){}var tm=/T(\\d+)/.exec(t),r=znRule(t);","z=nmZoneParse(t);}catch(e){}var r=znRule(t),tm=r&&r[4]?[0,r[4]]:/T(\\d+)/.exec(t);")
# 突撃
rep("function lkAdv(h,sd,eh){var w=advWhy(eh);","function lkAdv(h,sd,eh){var _sm=sxNo(sd,eh,1);if(_sm){btToast(_sm);return;}var w=advWhy(eh);")
# 車両が入れないヘクス
rep("if(isVeh&&typeof window.ASLFULL_TOW_MF==='function'){","if(isVeh&&window.MF_SXNO){var _sn=MF_SXNO(rtBoardId,col);if(_sn){S_LOS.routeError=_sn;try{btToast(_sn);}catch(e){}return false;}}\n      if(isVeh&&typeof window.ASLFULL_TOW_MF==='function'){")
rep("function setV(k,v){st().v[k]=","window.MF_VCSET=function(k,v){try{setV(k,v);}catch(e){console.log('vcset',e);}};\nfunction setV(k,v){st().v[k]=")
# 配置の確かめ: 国境
rep("  if(sc==='BV1')P.forEach(","  if(sc==='BV124')P.forEach(function(p){if(p.nat==='FIN'&&String(p.e.boardId)==='4'&&p.e.col<losHexNameToColRow('N1').col)add(p,'芬蘭軍は国境(N列)より東に入れません','SSR3');});\n  if(sc==='BV1')P.forEach(")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.635"','APP_VERSION="ASLFULL-v0.636"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
