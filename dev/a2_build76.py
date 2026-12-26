import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('aa_glue.js')+"function ccDraw(){var G=CCG;")
# 経路: 車両が 1 ヘクス進む前に歩兵の MF
rep("      var newMoveCum=last.moveCum+stepCost;\n      var stopAdd=isVeh?1:0;","      var _aa=null;if(isVeh&&window.MF_AA&&MF_AA.on()){_aa=MF_AA.step({bd:rtBoardId,col:col,row:row,run:function(){return rtPushHex(col,row);}});if(_aa&&_aa.err){S_LOS.routeError=_aa.err;try{btToast(_aa.err);}catch(e){}return false;}} /* v611: Armored Assault(D9.31) */\n      var newMoveCum=last.moveCum+stepCost;\n      var stopAdd=isVeh?1:0;")
rep("      if(driftFx)hexes[hexes.length-1].driftCross=true; /* v139 */","      if(_aa)hexes[hexes.length-1].aa=_aa.aa;\n      if(driftFx)hexes[hexes.length-1].driftCross=true; /* v139 */")
# 小窓
rep("if(window.MF_RD)h+=MF_RD.vBar(M,B);h+=","if(window.MF_RD)h+=MF_RD.vBar(M,B);if(window.MF_AA)try{h+=MF_AA.bar(M,B);}catch(e){console.log('rf aaBar',e);}h+=")
rep("return h+vAtkHTML(M,v,B)+'<div class=\"mvH\">攻撃の結果を入れるまで進めない</div>';","return h+vAtkHTML(M,v,B)+(window.MF_AA?MF_AA.atk(M,B):'')+'<div class=\"mvH\">攻撃の結果を入れるまで進めない</div>';")
rep("(M.um?'<div class=\"mvH\" style=\"color:#ffd24a\">降りるまでに '+M.um+'MF 使用済み(全部で 4MF、D6.5)</div>':'')","(M.um?'<div class=\"mvH\" style=\"color:#ffd24a\">'+(nmStOf(M.eh).mfC?'車両と一緒に '+M.um+'MF 使用済み(全部で '+nmStOf(M.eh).mfC+'MF、D9.31)':'降りるまでに '+M.um+'MF 使用済み(全部で 4MF、D6.5)')+'</div>':'')")
rep("['mfU','noLv','mpu',","['mfU','mfC','mfRk','aa','noLv','mpu',")
# TEM
rep("function acCov(h,sd){if(!h||h.lv)return false;","function acCov(h,sd){return acBase(h,sd)||aaAt(h,sd).all;}\nfunction acBase(h,sd){if(!h||h.lv)return false;")
# 目標: 動いている車両と一緒の歩兵
rep("if(mv&&v!==mv.vid)return;(o[c]","if(mv&&v!==mv.vid&&!aaRide(u.lk.g))return;(o[c]")
rep("動いている車両とそれに乗っている部隊だけが目標(A8.1)</div>'","動いている車両とそれに乗っている部隊'+(aaTgt()?'・一緒に動く歩兵(D9.31)':'')+'だけが目標(A8.1)</div>'")
rep("if(!mv&&!W.length&&!CR.length&&!L.some(function(x){return x.cl!=='f';})","var aP=!O&&!mv?aaPart(T.h,T.sd):null;if(!mv&&!aP&&!W.length&&!CR.length&&!L.some(function(x){return x.cl!=='f';})")
rep("var K=x.cl==='f'?['']:Object.keys(vs);","var K=x.cl==='f'?['']:Object.keys(vs);if(x.cl==='f'&&aP){K=['~a','~r'];vs={'~a':x.U.filter(function(u){return aP.A.indexOf(u.lk.g)>=0;}),'~r':x.U.filter(function(u){return aP.A.indexOf(u.lk.g)<0;})};}")
rep("    K.forEach(function(v){var U=vs[v];if(ft&&v){","    K.forEach(function(v){var U=vs[v],aq=v==='~a'?1:v==='~r'?2:0;if(aq){v='';if(!U.length)return;}if(ft&&v){")
rep("x.cl==='f'?fireDRM(F):fireDRM(","x.cl==='f'?fireDRM(aq===1&&!(F.tem>0)&&!F.aslSnap?Object.assign({},F,{tem:1,temId:'afv_cover',ffmo:false}):F):fireDRM(")
rep("+')':RF_NM[x.cl])+': <b style=\"color:#ffd24a\">'","+')':RF_NM[x.cl]+(aq===1?'・AFV と一緒に動いた(+1、D9.31)':aq?'・ほかの部隊':''))+': <b style=\"color:#ffd24a\">'")
rep("rfBtn(q.r,ci,{cl:x.cl,v:v||null,bv:U.some(function(u){return u._bv;})?1:0})","rfBtn(q.r,ci,Object.assign({cl:x.cl,v:v||null,bv:U.some(function(u){return u._bv;})?1:0},x.cl!=='f'?{}:aq?{xg:aq===1?aP.R:aP.A}:mv?aaRc(T.h,T.sd):{}))")
rep("window.mfRfGo=function(t,ci,rc){if(window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp()){","window.mfRfGo=function(t,ci,rc){if(window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp()){if(rc&&rc.xg)rc.xg=rc.xg.map(function(g){return String(g).replace(/^相手/,'');});")
rep("if(!h0&&shOn())sd=rfB().sd;if(window.MF_RDCL)","if(!h0&&shOn())sd=rfB().sd;if(!window.MF_RDCL&&M&&M.veh&&aaM()){var aR=aaRc(h,M.sd);if(aR&&(!sd0||sd0===M.sd)&&getFireState().fireMode==='RESID'){sd=M.sd;fo.rc=aR;}}if(window.MF_RDCL)")
# 移動の修正
rep("F.hazardous=!!X.haz;}\n","F.hazardous=!!X.haz;}\n  try{var aT=S.fireSub==='dff'&&!F.tgtCrewCE&&!F.tgtIsGun&&aaTgt();if(aT&&aT.mv){if(X.ffnam==null&&!X.haz)F.ffnam=!aT.am;if(X.ffmo==null)F.ffmo=false;}}catch(e){} /* v611: D9.31 */\n")
rep("function resGet(b,c,r,l){","window.MF_RESGET=function(){return resGet.apply(null,arguments);};function resGet(b,c,r,l){")
# 巻き込み・OBA・FFE
rep("(!O.only||!O.only.veh&&u.lk.g===O.only.grp);});","(!O.only||!O.only.veh&&u.lk.g===O.only.grp||O.only.veh&&aaRide(u.lk.g));}),_ap=O.foot&&!tI&&!O.nc&&!O.air&&!O.only?aaPart(h,sd):null;")
rep("  if(O.foot&&foot.length&&(O.only||hzG(h,sd).length))out+=hzFoot(","  if(_ap&&foot.length){var aw=function(U,d,t,rx){if(!U.length)return;var r=cvLook(O.raw+d,ci);out+=it('徒歩・'+t+': '+cvRes(r),cvNm(U)+'　'+sm(d),cvBtn(r,ci,cvRc(h,sd,Object.assign({},base,{cl:'f',v:null},rx))),'ij2W');};aw(foot.filter(function(u){return _ap.A.indexOf(u.lk.g)>=0;}),rev(1)+dm,'AFV と一緒に動いた(+1、D9.31)',{xg:_ap.R});aw(foot.filter(function(u){return _ap.A.indexOf(u.lk.g)<0;}),dm,'ほかの部隊',{xg:_ap.A});}\n  else if(O.foot&&foot.length&&(O.only||hzG(h,sd).length))out+=hzFoot(")
rep("  if(O.only){if(foot.length)row(foot,d0,'(入った部隊)',{g:O.only.grp});return out;}","  if(O.only&&O.only.veh){var aT=aaTgt(),dA=(aT&&aT.am||rdPh()!=='mph'?0:-1)+(O.tem>0||O.air?0:O.ch?-1:1);aaAt(h,sd).A.forEach(function(g){var U=foot.filter(function(u){return u.lk.g===g;});if(U.length)row(U,d0+dA,'(車両と一緒に入った部隊。'+(O.tem>0||O.air?'':'AFV +1、')+(aT&&aT.am?'':'FFNAM −1、')+'D9.31)',{g:g});});return out;}\n  if(O.only){if(foot.length)row(foot,d0,'(入った部隊)',{g:O.only.grp});return out;}")
# オンライン
rep("st:st,asl:O.asl,og:","st:st,aa:M.veh&&window.MF_AA&&MF_AA.on()?1:0,asl:M.veh&&window.MF_AA&&MF_AA.tgt2?MF_AA.tgt2():O.asl,og:")
rep("var m=cur();if(!m||m.v)return;","var m=cur();if(!m||m.v&&!m.aa)return;if(m.aa){mfIjFx('ffnam',!m.asl);mfIjFx('ffmo',false);return;}")
rep("  S.resid.tem=d.tem;S.resid.temId=d.temId;S.resid.res=null;","  S.resid.tem=d.tem;S.resid.temId=d.temId;S.resid.res=null;\n  try{if(d.range===0&&!d.tem&&window.MF_AA&&MF_AA.cov0()){S.resid.tem=1;S.resid.temId='afv_cover';S.resid.ffmo=false;}}catch(e){} /* v611: D9.3 */")
rep("['foxhole','たこつぼ',2]].map(function(t){return bt(rs.temId","['foxhole','たこつぼ',2],['afv_cover','AFV・残骸',1]].map(function(t){return bt(rs.temId")
rep("function mnGate(M){if(","function mnGate(M){if(window.MF_AA&&!MF_AA.gate(M))return false;if(")
rep("if(z.w==='out'&&m.rest){S_LOS.route=m.rest;","if(z.w==='out'&&m.rest){try{MF_AA.out(M);}catch(e){console.log('rf aaOut',e);}S_LOS.route=m.rest;")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.610"','var APP_VERSION="ASLFULL-v0.611"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
