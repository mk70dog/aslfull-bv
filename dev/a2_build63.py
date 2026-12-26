import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()


rep("function ccDraw(){var G=CCG;",R('gp_glue.js')+"function ccDraw(){var G=CCG;")
# 経路
rep("      // 2026-09追加(ダルマ指示「歩兵ルートがMFをオーバーしている→MF+2(CX上限)を超えるヘクスは追加できないようブロック」):","      var _gp=!isVeh&&window.MF_GPUSH?window.MF_GPUSH({last:last,bd:rtBoardId,col:col,row:row,name:info?info.name:'',cost:stepCost,road:roadSideType,up:climbing,push:function(){return rtPushHex(col,row);}}):null;\n      if(_gp){if(_gp.err!=null){S_LOS.routeError=_gp.err||null;if(_gp.err)try{btToast(_gp.err);}catch(e){}return false;}stepCost=_gp.cost;} /* v598: 砲を押す(C10.3) */\n      // 2026-09追加(ダルマ指示「歩兵ルートがMFをオーバーしている→MF+2(CX上限)を超えるヘクスは追加できないようブロック」):")
rep("      if(rtIsDoubleTap){rtStart();return;}\n","      if(window.MF_GPLOCK&&window.MF_GPLOCK(rtBoardId,rtCol,rtRow,rtIsDoubleTap))return; /* v598 */\n      if(rtIsDoubleTap){rtStart();return;}\n")
# 小窓
rep("  if(window.MF_RD)try{ext=MF_RD.bar(M,rh||[],B)","  if(window.MF_GUN&&MF_GUN.ibar)try{ext=MF_GUN.ibar(M,rh||[],B)+ext;}catch(e){console.log('rf gpBar',e);}\n  if(window.MF_RD)try{ext=(M.gp?'':MF_RD.bar(M,rh||[],B))")
rep("var btns=M.atk?'':M.ld?","var btns=M.atk||M.gp&&M.gp.p?'':M.ld?")
rep("window.MF_GUN={of:gnOf,","window.MF_GUN={ibar:gpBar,of:gnOf,")
# つなぐ: 待ち(C10.31)・半分(C10.11)
rep("if(gs.fired||gs.ti)return 'この番に撃った砲・TI の砲はつなげない';if(!gnCrews(G).filter(function(e){return !e.st||e.st.fired!=='準備';}).length)","if(gs.fired||gs.ti&&!gs.pw)return 'この番に撃った砲・TI の砲はつなげない';if(!gnCrews(G).filter(function(e){return !e.st||e.st.fired!=='準備';}).length)")
rep("return gnCrewOk(e.grp)&&!(e.st&&(e.st.ti));}","return gnCrewOk(e.grp)&&!(e.st&&e.st.ti&&!e.st.pw)&&!(h.gun&&h.st&&h.st.pw&&!(e.st&&e.st.pw));}")
rep("gnCrews(e).forEach(function(c){var s=c.st&&c.st.mv?'・MF を半分より多く使った操作班は不可':'';","gnCrews(e).forEach(function(c){var s='';if(gnHalf(c)){h+='<div class=\"mvH\">'+gnCrLbl(c)+': MF を半分より多く使った('+c.st.mfg[0]+'/'+c.st.mfg[1]+')ので、つなげない(C10.11)</div>';return;}")
rep("if(Q.k==='h'){G.tow=rdId(V);","if(Q.k==='h'){delete gs.pw;delete cs.pw;G.tow=rdId(V);")
rep("function gnTick(){gnAll().forEach(function(G){if(!G.tow)return;","function gnTick(){if(rdPh()!=='mph')rdAll().forEach(function(e){if(e&&e.st&&e.st.pw)delete e.st.pw;});gnAll().forEach(function(G){if(!G.tow)return;")
rep("['mfU','noLv','mpu','ti','nof'].forEach","['mfU','noLv','mpu','ti','nof','mfg','hz','pw'].forEach")
rep("h+=rdRow('人力で押す(C10.3)',rdB('判定',","h+=rdRow('人力で押す(C10.3)<br><small style=\"color:#8899aa\">地図では、操作班の「移動」から'+(st.mvd?'。動いたので Emplaced でない(C11.2)':'')+(st.low?'。Low Ammo':'')+'</small>',rdB('判定だけ',")
# 危険移動(A4.62)
rep("  /* 既定値に戻す(旧タブの状態が残らないように) */\n","  if(X.haz==null&&window.MF_HZ)try{if(MF_HZ()===1){X.haz=true;X.ffmo=false;X.ffnam=false;}}catch(e){}\n  /* 既定値に戻す(旧タブの状態が残らないように) */\n")
rep("  if(ph==='dff'&&!F.tgtCrewCE)L+=it('目標の移動','A4.6・A4.62(FFMO と FFNAM は重ねられる)',","  var hz0=window.MF_HZ?MF_HZ():0;if((ph==='dff'||hz0)&&!F.tgtCrewCE)L+=it('目標の移動',hz0?(hz0===2?'砲を押した部隊だけ −2。ほかの部隊には「危険移動」を外して見る':'砲を押した部隊。PIN になるまで、どの射撃フェイズでも −2')+'(A4.62)':'A4.6・A4.62(FFMO と FFNAM は重ねられる)',")
rep("MF_ON.setMv=function(){if(S.turn.phase!=='mph'||MF_ON.isA())return;var m=cur();if(!m||m.v)return;","MF_ON.setMv=function(){if(S.turn.phase!=='mph'||MF_ON.isA())return;var m=cur();if(!m||m.v)return;if(window.MF_HZ&&MF_HZ()===1){mfIjFx('haz',true);return;}")
rep("var gm=IJ.gmv||{};S.gun.drm.ffmo","if(IJ.gmv==null&&window.MF_HZ&&MF_HZ()===1)IJ.gmv={hazardous:true};var gm=IJ.gmv||{};S.gun.drm.ffmo",2)
rep("else{LATWset('tgtType',lt);if(lt==='infantry')S.latw.drm.ftTargetCarrier=ftCount(sb);","else{LATWset('tgtType',lt);if(window.MF_HZ&&MF_HZ()===1&&IJ.lhz!==abKey()){IJ.lhz=abKey();S.latw.drm.ffmo=false;S.latw.drm.ffnam=false;S.latw.drm.hazardous=true;}else if(IJ.lhz&&IJ.lhz!==abKey()){IJ.lhz=null;S.latw.drm.hazardous=false;}if(lt==='infantry')S.latw.drm.ftTargetCarrier=ftCount(sb);")
# 残留火力も(A4.62)
rep("(rs.ffmo&&ffmoEligible?-1:0)+(rs.ffnam?-1:0)","(rs.haz?-2:(rs.ffmo&&ffmoEligible?-1:0)+(rs.ffnam?-1:0))",s.count("(rs.ffmo&&ffmoEligible?-1:0)+(rs.ffnam?-1:0)"))
rep("else if(k==='losClr')rs.los={};else rs[k]=v;","else if(k==='losClr')rs.los={};else{rs[k]=v;if(k==='haz'&&v){rs.ffmo=false;rs.ffnam=false;}if((k==='ffmo'||k==='ffnam')&&v)rs.haz=false;}")
rep("bt(rs.ffnam,'FFNAM −1',\"mfIjRs('ffnam',\"+!rs.ffnam+\")\"));","bt(rs.ffnam,'FFNAM −1',\"mfIjRs('ffnam',\"+!rs.ffnam+\")\")+bt(!!rs.haz,'危険移動 −2',\"mfIjRs('haz',\"+!rs.haz+\")\"));")
rep("mfIjRs('ffmo',true);mfIjRs('ffnam',true);}catch(x){console.log('resAtk'","mfIjRs('ffmo',true);mfIjRs('ffnam',true);if(e.st&&e.st.hz)mfIjRs('haz',true);}catch(x){console.log('resAtk'")
# 砲弾孔: 押している部隊に TEM なし(B2.3)
rep("['shell','砲弾孔(2 MF で入る)',2,1]","['shell','砲弾孔(2 MF で入る。押す時は TEM なし、B2.3)',2,0]")
# 砲の絵の入れ替わり
def sw(a,b): rep('"gun|%s":"%s"'%a,'"gun|%s":"%s"'%b)
for k,o,n in [('g_20flak30_ge','ge/gun/geAA2020.gif','ge/gun/geAA20L4.gif'),('g_20flak38_ge','ge/gun/geAA20L4.gif','ge/gun/geAA20L6.gif'),('g_20flakv38_ge','ge/gun/geAA20L6.gif','ge/gun/geAA2020.gif'),('g_20itk38bsw_fin','fi/gun/fi20L4 _2.png','fi/gun/fi20L6.png'),('g_20itk35br_fin','fi/gun/fi20L6.png','fi/gun/fi20L4 _2.png')]: sw((k,o),(k,n))
rep('"GER|2cm FlaK38 AA(20L)":"ge/gun/geAA20L4.gif"','"GER|2cm FlaK38 AA(20L)":"ge/gun/geAA20L6.gif"')
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.597"','var APP_VERSION="ASLFULL-v0.598"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
