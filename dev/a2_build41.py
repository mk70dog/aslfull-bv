p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1,lo=0,hi=None):
    global s
    hi=len(s) if hi is None else hi
    c=s[lo:hi].count(a); assert c==n,(a[:110],c); s=s[:lo]+s[lo:hi].replace(a,b)+s[hi:]
glue=open('/home/claude/work/a2/uj_glue.js',encoding='utf-8').read()
A="/* ---------- v541: スポット判定 歩兵・SW の射撃(旧射撃タブの設定を全部入れる。"
rep(A,glue+A)
# ---- MC ----
rep("function mgMor(x){if(x.kind==='crew')return x.crewMor;","function mgMor(x){if(x.kind==='crew')return x.crewMor;if(x.bsk)return 10; /* A15.42 */")
rep("function mgLdrFor(x){var best=null,","function mgLdrFor(x){if(x.bsk)return {cmd:null,by:null}; /* A15.42 */var best=null,")
rep("if(L===x||L.kind!=='smc'||L.gone||L.brk||L.pin||!L.done)return;","if(L===x||L.kind!=='smc'||isHr(L)||L.bsk||L.gone||L.brk||L.pin||!L.done)return;")
rep("m.mor-d;\n  if(m.ptc)return","m.mor-d;\n  if(x&&x.bsk)return m.ptc?{d:d,t:'狂乱は PTC・LLMC・LLTC を受けない(A15.42)'}:{d:d,t:'DR '+Math.min(b,12)+' 以下で合格・それより上は損耗(狂乱は混乱しない、A15.42)'};\n  if(x&&x.kind==='smc'&&anyHr(x))return m.ptc?{d:d,t:'英雄は PIN にならない(A15.2)'}:{d:d,t:'DR '+Math.min(b,11)+' 以下で合格・それより上は'+(x.wnd?'除去(負傷した英雄)':'負傷(英雄は混乱しない)')};\n  if(m.ptc)return")
rep("function mgNeed(m){","function mgNeed(m,x){")
rep("mgNeed(mgCheck(x).m)","mgNeed(mgCheck(x).m,x)",2)
rep("N=G.type?mgNeed(C.m):null","N=G.type?mgNeed(C.m,x):null")
rep("else if(R.st==='casOnly')cas();\n  else if(R.st==='autoElim')","else if(R.st==='casOnly'||R.st==='bskCas')cas();\n  else if(R.st==='hrWnd'){x.needWound=true;lg.push('負傷(負傷判定)');}\n  else if(R.st==='autoElim'||R.st==='hrElim')")
rep("  x.brokeNow=!wasBrk&&x.brk;\n","  x.brokeNow=!wasBrk&&x.brk;\n  if(x.brk&&!m.ptc)x.dm=true; /* A10.62: 混乱した・NMC 以上を受けた混乱ユニットは DM */\n  if(/^(brk|auto|casOnly|autoElim|bskCas|hrWnd|hrElim)$/.test(R.st))x.conc=false; /* A12.14 */\n")
rep("function mgLL(k,L){var rev=","function mgLL(k,L){if(isHr(L))return; /* 英雄は指揮官ではない */var rev=L.bsk?0:")
rep("if(mm==null||mm>=e.mor)return false;","if(mm==null||mm>=e.mor||x.bsk)return false;if(e.k==='LLTC'&&anyHr(x))return false;")
rep("var R=MJUDGE_COMMON(C.m);if(!R)return;","var R=mgFix(x,MJUDGE_COMMON(C.m));if(!R)return;if(x.bsk&&MCG.ptc)R.st='na';")
rep("var R=MJUDGE_COMMON(m);if(!R)return;var keep=x.res;","var R=mgFix(x,MJUDGE_COMMON(m));if(!R)return;var keep=x.res;")
i=s.index("window.mfMgDr=function"); j=s.index("window.MF_MG={g:",i); t=s[i:j]; print('MSTAT',t.count("MSTAT(")); s=s[:i]+t.replace("MSTAT(","mgST(")+s[j:]
rep("else if(R.st==='ok'){}","else if(R.st==='ok'){}",0)
rep("window.mfMgTog=function(pid,k){var x=MCG.units.filter(function(u){return u.pid===pid;})[0];if(!x||x.res)return;x[k]=!x[k];if(k==='brk'&&x.brk)x.pin=false;mcDraw();};",
"window.mfMgTog=function(pid,k){var x=MCG.units.filter(function(u){return u.pid===pid;})[0];if(!x||x.res)return;if(k==='brk'&&!x.brk&&(x.bsk||(x.kind==='smc'&&anyHr(x)))){toast('狂乱・英雄は混乱しません(A15.42・A15.2)');return;}if(k==='bsk'&&!x.bsk&&anyHr(x)){toast('英雄は狂乱になりません(A15.2)');return;}x[k]=!x[k];if(k==='brk'&&x.brk){x.pin=false;x.dm=true;x.conc=false;}if(k==='brk'&&!x.brk)x.dm=false;if(k==='bsk'&&x.bsk){x.brk=x.pin=x.cx=x.dm=x.conc=false;}if(k==='hro'&&x.hro){x.brk=x.pin=x.dm=x.bsk=false;}mcDraw();};")
rep("""(x.kind==='smc'?bt(!!x.wnd,'負傷',"mfMgTog("+x.pid+",'wnd')"):''));
    h+='<div class="rmIt ij2Sum">'""","""(x.kind==='smc'?bt(!!x.wnd,'負傷',"mfMgTog("+x.pid+",'wnd')"):'')+(x.kind==='crew'||isHr(x)?'':bt(!!x.bsk,'狂乱',"mfMgTog("+x.pid+",'bsk')"))+(x.kind==='smc'&&!isHr(x)?bt(!!x.hro,'英雄',"mfMgTog("+x.pid+",'hro')"):''));
    h+='<div class="rmIt ij2Sum">'""")
rep("if(x.wnd)t.push('負傷');}return t.join('・')||'統制';}","if(x.wnd)t.push('負傷');if(x.bsk)t.push('狂乱');if(x.hro)t.push('英雄');}return t.join('・')||'統制';}")
rep("""onclick="event.stopPropagation();MCG.step=1;mcDraw()"><span class="rmIc">'""","""onclick="event.stopPropagation();'+(G.lk?'mfMcClose()':'MCG.step=1;mcDraw()')+'"><span class="rmIc">'""")
rep("""': 部隊の MC・PTC</span><span class="rmSub">ユニットの選択に戻る</span>""","""': 部隊の MC・PTC</span><span class="rmSub">'+(G.lk?esc(G.lk.h.bd+losHexNameFromColRow(G.lk.h.col,G.lk.h.row))+' の部隊。結果はカウンターの状態に入ります':'ユニットの選択に戻る')+'</span>""") if s.count("""': 部隊の MC・PTC</span><span class="rmSub">ユニットの選択に戻る</span>""") else rep(""": 部隊の MC・PTC</span><span class="rmSub">ユニットの選択に戻る</span>""",""": 部隊の MC・PTC</span><span class="rmSub">'+(G.lk?esc(G.lk.h.bd+losHexNameFromColRow(G.lk.h.col,G.lk.h.row))+' の部隊。結果はカウンターの状態に入ります':'ユニットの選択に戻る')+'</span>""")
rep("""h+=it('','',bt(false,'別の部隊を判定 →',"MCG.step=1;MCG.pick={};mcDraw()"));""","""h+=it('','',G.lk?bt(false,'同じ部隊でもう一度 →',"mfMgAgain()"):bt(false,'別の部隊を判定 →',"MCG.step=1;MCG.pick={};mcDraw()"));""")
rep("P.style.maxHeight=(window.innerHeight-70)+'px';P.scrollTop=sc;}\nwindow.mfMcDraw=mcDraw;","P.style.maxHeight=(window.innerHeight-70)+'px';P.scrollTop=sc;if(MCG&&MCG.lk)lkSync(MCG,MCG.units);}\nwindow.mfMcDraw=mcDraw;")
i=s.index("mfIjClose();mfMcOpen({nat:"); j=s.index('">',i); print(s[i:j]); s=s[:i]+"mfIjClose();mfMcFromB(\\''+mr[1]+'\\')"+s[j:]
# ---- 回復 ----
rep("if(!RYG)ryInit();var n=mcNats();if(!RP.nat)","if(!RYG||RYG.lk)ryInit();var n=mcNats();if(!RP.nat)")
rep("return L!==x&&L.kind==='smc'&&!L.gone&&!L.brk;})","return L!==x&&L.kind==='smc'&&!isHr(L)&&!L.bsk&&!L.gone&&!L.brk;})")
rep("window.mfRyDraw=ryDraw;","var ryDraw0=ryDraw;ryDraw=function(){ryDraw0();if(!RY.open)return;if(RY.mode==='rally'&&RYG&&RYG.lk)lkSync(RYG,RYG.units);else if(RY.mode==='cc'&&CCG&&CCG.lk)lkSync(CCG,CCG.A.concat(CCG.D));};window.mfRyDraw=ryDraw;")
# ---- 白兵戦 ----
rep("if(!CCG||CCG.kind!==kind)ccInit(kind);","if(!CCG||CCG.lk||CCG.kind!==kind)ccInit(kind);")
rep("window.mfCcGo=function(){var G=CCG;G.A=ccMk(G.pA,G.aNat,'A',0);G.D=G.kind==='inf'||G.kind==='va'?ccMk(G.pD,G.dNat,'D',100):[];","window.mfCcGo=function(){var G=CCG;if(G.lkU){G.A=G.lkU.A;G.D=G.lkU.D;G.A.forEach(function(x){x.side='A';});G.D.forEach(function(x){x.side='D';});}else{G.A=ccMk(G.pA,G.aNat,'A',0);G.D=G.kind==='inf'||G.kind==='va'?ccMk(G.pD,G.dNat,'D',100):[];}")
rep("L=A.filter(function(x){return x.kind==='smc'&&!x.pin;}).map(ccCmd)","bzA=A.some(function(x){return x.bsk;}),bzD=D.some(function(x){return x.bsk;}),L=(A.some(function(x){return x.bsk&&x.kind!=='smc';})?[]:A).filter(function(x){return x.kind==='smc'&&!x.pin&&!isHr(x)&&!x.bsk;}).map(ccCmd)")
rep("cap20ber:!!O.cap20ber,cc_defWd","cap20ber:!!O.cap20ber||bzA||bzD,mfHero:-A.filter(function(x){return x.kind==='smc'&&(isHr(x)||(x.hro&&ccCmd(x)>=0));}).length,cc_defWd")
rep("if(ex)p.push('捕獲など '+sg(ex));","if(c.mfHero)p.push('英雄 '+sg(c.mfHero)+'(A15.24)');ex-=c.mfHero||0;if(ex)p.push('捕獲など '+sg(ex));")
rep("    if(R.st==='elim')Z.D.forEach(","    if(!(ccAmbFor(s)==='success'&&R.st==='elim'))Z.A.forEach(function(x){if(x.conc)eff.push({x:x,unc:true});}); /* A11.19 */Z.D.forEach(function(x){if(x.brk)eff.push({x:x,dm:true});}); /* A10.62 */\n    if(R.st==='elim')Z.D.forEach(")
rep("var x=e.x;if(!x||x.gone)return;if(e.gone){x.gone=true;x.log.push(e.t);return;}","var x=e.x;if(!x||x.gone)return;if(e.unc){x.conc=false;return;}if(e.dm){x.dm=true;return;}if(e.gone){x.gone=true;x.log.push(e.t);return;}x.conc=false;")
rep("ccDoEff(E);G.applied=true;","ccDoEff(E);ccBskEnd();G.applied=true;")
rep("x.log.push('負傷判定 dr'+w+': 除去');}ryDraw();};\nwindow.mfCcPromo","x.log.push('負傷判定 dr'+w+': 除去');}ccBskEnd();ryDraw();};\nwindow.mfCcPromo")
rep("window.mfCcT=function(pid,k){var x=ccU(pid);if(!x||CCG.applied)return;x[k]=!x[k];if(k==='brk'&&x.brk)x.pin=false;","window.mfCcT=function(pid,k){var x=ccU(pid);if(!x||CCG.applied)return;if((k==='brk'&&!x.brk&&(x.bsk||(x.kind==='smc'&&anyHr(x))))||(k==='bsk'&&!x.bsk&&x.kind==='smc'&&anyHr(x))){toast('狂乱・英雄には付きません(A15.42・A15.2)');return;}x[k]=!x[k];if(k==='brk'&&x.brk){x.pin=false;x.conc=false;x.dm=true;}if(k==='bsk'&&x.bsk){x.brk=x.pin=x.cx=x.dm=x.conc=false;}")
rep("add((m.green||m.lax)?1:0,m.lax?'Lax':'未熟兵');","var bzL=L.some(function(x){return x.bsk;});add((m.green||m.lax||bzL)?1:0,bzL?'狂乱は Lax(A15.432)':m.lax?'Lax':'未熟兵');")
rep("tg('conc','隠蔽')+(x.kind==='smc'?tg('wnd','負傷'):'')","tg('conc','隠蔽')+(isHr(x)?'':tg('bsk','狂乱'))+(x.kind==='smc'?tg('wnd','負傷')+(isHr(x)?'':tg('hro','英雄')):'')")
# ---- 潰走 ----
rep("  var units=rtUnits(),nat=RT.nat;\n  h+=hd2('潰走するユニット','混乱状態の士気で判定');","  var units=rtUnits(),nat=RT.nat;\n  if(RT.lk){h+=hd2('潰走するユニット','ユニットごとに阻止の NMC(混乱状態の士気)');h+=it('','',RT.lk.B.map(function(u,k){return bt(RT.lk.k===k,esc(u.lbl)+(RT.lk.B.length>1?' #'+(k+1):''),\"mfRtLkU(\"+k+\")\");}).join(''));}else{\n  h+=hd2('潰走するユニット','混乱状態の士気で判定');")
i=s.index("  var LL=units.filter(function(u){return u.smc&&u.lbl!==RT.u;});"); s=s[:i]+"  }\n"+s[i:].replace("  var LL=units.filter(function(u){return u.smc&&u.lbl!==RT.u;});","  var LL=RT.lk?units.filter(function(u){return u.smc&&RT.lk.L.some(function(l){return l.lbl===u.lbl;});}):units.filter(function(u){return u.smc&&u.lbl!==RT.u;});",1)
rep("""  if(I.res.length)h+=it('','',bt(false,'やり直し',"mfRtIntRst()"));""","""  if(RT.lk&&I.wd==null){var lz=I.res[I.res.length-1];if(lz&&lz.st==='cas'&&RT.lk.B[RT.lk.k].kind==='smc')h+=it('負傷判定の dr','4 以下で負傷、5 以上で除去(A17.11)',[1,2,3,4,5,6].map(function(v){return bt(false,String(v),"mfRtWd("+v+")",'min-width:36px');}).join('')+bt(false,'🎲',"mfRtWd(0)"));}
  if(I.res.length)h+=it('','',bt(false,'やり直し',"mfRtIntRst()"));h+=lkRtHTML();""")
rep("window.mfRtIntRst=function(){RT.I.res=[];","window.mfRtIntRst=function(){RT.I.res=[];RT.I.wd=null;")
rep("function rtIntReset(){RT.I={res:[],hin:{}};}","function rtIntReset(){RT.I={res:[],hin:{}};if(RT.lk)RT.lk.I={};}")
rep("window.mfRtReset=function(){var n=RT.nat;","window.mfRtReset=function(){if(RT.lk){var K=RT.lk;lkRout(K.h,K.sd);return;}var n=RT.nat;")
rep("RT.pick&&RT.pick.inter.length?'color:#ff8a70':'')+rtB('やり直し'","RT.pick&&RT.pick.inter.length?'color:#ff8a70':'')+(RT.lk&&RT.pick?rtB('✔ 動かす','mfRtCommit()',true):'')+rtB('やり直し'")
# ---- 射撃 ----
rep("var st={nat:null,u:{},sw:{},grps:[]}","var st={nat:null,u:{},sw:{},grps:[],its:[]}")
rep("st.grps.push(e.grp);(d.items||[]).forEach(function(x){if(x.kind==='mmc'||x.kind==='smc')add(st.u,x.kind+'|'+x.label);});","st.grps.push(e.grp);(d.items||[]).forEach(function(x){if(x.kind==='mmc'||x.kind==='smc'){add(st.u,x.kind+'|'+x.label);st.its.push({kind:x.kind,label:x.label,broken:!!x.broken,pinned:!!x.pinned,cx:!!x.cx,wounded:!!x.wounded,berserk:!!x.berserk,hero:!!x.hero,conc:!!x.conc});}});")
rep("  try{fgPrep(F);}catch(e){console.log('fg',e);}\n","  IJ.stD=lkFireD(g0,sa);var tC=(sb&&!IJ.terrOnly&&sb.its)||[];IJ.tgC=tC.length?(tC.every(function(x){return x.conc;})?2:tC.some(function(x){return x.conc;})?1:0):0;\n  try{fgPrep(F);}catch(e){console.log('fg',e);}\n")
rep("function us(i){var X=fx();X.us=X.us||{};return X.us[i]||(X.us[i]={});}","function us(i){var X=fx();X.us=X.us||{};return X.us[i]||(X.us[i]=lkUs0(i));}")
rep("var u=(X.us||{})[i]||{};it.pinned=!!u.pin;it.cx=!!u.cx;it.broken=!!u.brk;it.wounded=it.kind==='smc'&&!!u.wnd;});","var u=(X.us||{})[i]||lkUs0(i);it.pinned=!!u.pin;it.cx=!!u.cx;it.broken=!!u.brk;it.wounded=it.kind==='smc'&&!!u.wnd;it.bsk=!!u.bsk;it.hro=!!u.hro;});")
rep("  F.cx=(g0.pickerItems||[]).some(function(it){return it.cx;});","  lkFireAdj(F);\n  F.cx=F.grps.some(function(g){return (g.pickerItems||[]).some(function(it){return it.cx&&!it.broken;});});")
rep("  F.tgtHIP=!!X.hip;\n","  F.tgtHIP=X.hip==null?IJ.tgC===2:!!X.hip;\n")
rep("try{fgAutoAssignSwOwner(g);}catch(x){}ownerAssign(g);g.range=e.los.range;","try{fgAutoAssignSwOwner(g);}catch(x){}ownerAssign(g);lkFireD(g,st).forEach(function(x,i){var p=g.pickerItems[i];if(!x)return;p.pinned=x.pinned;p.cx=x.cx;p.broken=x.broken;p.wounded=x.wounded;p.bsk=x.berserk;p.hro=x.hero;});try{fgRecomputeFromPicker(g);}catch(x){}g.range=e.los.range;")
rep("""bt(x.broken,'混乱',"mfIjUs("+i+",'brk')")+(x.kind==='smc'?bt(x.wounded,'負傷',"mfIjUs("+i+",'wnd')"):''),'ij2U');});""","""bt(x.broken&&!x.bskNo,'混乱',"mfIjUs("+i+",'brk')")+(x.kind==='smc'?bt(x.wounded,'負傷',"mfIjUs("+i+",'wnd')"):'')+(x.label==='1-4-9'?'':bt(x.bsk,'狂乱',"mfIjUs("+i+",'bsk')"))+(x.kind==='smc'&&x.label!=='1-4-9'?bt(x.hro,'英雄',"mfIjUs("+i+",'hro')"):''),'ij2U');});
  if(its.some(function(x){return x.bskNo;}))L+='<div class="rmNote" style="color:#ff8a70">狂乱のユニットは準備射撃できません(A15.432): FP に入れていません</div>';
  if(its.some(function(x){return x.bsk&&!x.bskNo&&!x.broken;}))L+='<div class="rmNote">狂乱: 指揮修正なし・畏縮なし(A15.42)</div>';
  if(F.mfHeroN)L+='<div class="rmNote" style="color:#ffd24a">英雄 '+sg(-F.mfHeroN)+' DRM(Normal Range、A15.24)</div>';""")
rep("  h+=it('隠蔽(?)・HIP','A12.14・A12.3 地域射撃で FP ½',","  if(IJ.tgC===1)h+='<div class=\"rmNote\" style=\"color:#ffcc66\">目標のヘクスに隠蔽(?)のユニットと見えているユニットがいます: 同じ DR で、? のユニットには FP ½(A12.13)</div>';\n  h+=it('隠蔽(?)・HIP','A12.14・A12.3 地域射撃で FP ½',")
rep("function fireHeroDrm(f){ try{","function fireHeroDrm(f){ if(f&&f.mfHeroN&&!(window.ASLFULL_BATTLE&&window.ASLFULL_BATTLE()))return -f.mfHeroN; /* v576: A15.24 スポット判定 */ try{")
rep("&&hasMmcShooter&&!ssrCowerExempt;","&&hasMmcShooter&&!ssrCowerExempt&&!fst.mfNoCower;")
rep("(g.pickerItems||[]).filter(function(it){return it.kind==='smc'&&!it.broken;}).forEach(function(smcItem){","(g.pickerItems||[]).filter(function(it){return it.kind==='smc'&&!it.broken&&!it.bsk&&!it.berserk&&it.label!=='1-4-9';}).forEach(function(smcItem){ /* v576: 狂乱の指揮官・英雄は指揮しない(A15.41・A15.24) */")
rep("var smcItem=(g.pickerItems||[]).filter(function(it){return it.kind==='smc'&&!it.broken;})[0];","var smcItem=(g.pickerItems||[]).filter(function(it){return it.kind==='smc'&&!it.broken&&!it.bsk&&!it.berserk&&it.label!=='1-4-9';})[0];")
rep("var g0=F.grps[0];F.grps=[g0];g0.pickerItems=[];g0.sw=[];","var g0=F.grps[0];F.grps=[g0];if(g0.activeGroupSlot){var aS=g0.activeGroupSlot,sG=nmGeSaved(aS);if((g0.pickerItems||[]).length||!sG||!(sG.pickerItems||[]).length)try{nmGeSync(aS);}catch(e){}g0.activeGroupSlot=null;} /* v576: 判定の射撃グループを部隊の編成から切り離す(前は、いま選んでいる編成の中身が撃つ側のユニットに書き換わっていた) */g0.pickerItems=[];g0.sw=[];")
rep("(g.pickerItems||[]).forEach(function(it){if(it.kind!=='mmc')return;var n=it.count||it.n||1;","(g.pickerItems||[]).forEach(function(it){if(it.label==='1-4-9'&&!it.broken){parts.push({src:uSrc(it.nat||nat,it.label),v:1,why:'英雄'});return;}if(it.kind!=='mmc')return;var n=it.count||it.n||1;")
rep("else if(v===0)why='射程外';","else if(v===0)why=it.bskNo?'狂乱':it.broken?'混乱':'射程外';")
rep("'ユニットの選択に戻る',\"RYG.step=1;ryDraw()\"","G.lk?lkNm(G.lk):'ユニットの選択に戻る',G.lk?'mfRyClose()':\"RYG.step=1;ryDraw()\"")
k=s.count("'ユニットの選択に戻る',\"CCG.step=1;ryDraw()\""); print('cc back',k)
rep("'ユニットの選択に戻る',\"CCG.step=1;ryDraw()\"","CCG.lk?lkNm(CCG.lk):'ユニットの選択に戻る',CCG.lk?'mfRyClose()':\"CCG.step=1;ryDraw()\"",k)
# ---- メニュー ----
i=s.index("    (d.items||[]).forEach(function(x,i){if(x.kind!=='mmc'&&x.kind!=='smc')return;var ch='';try{ch=nmCtrChip(nmCtrUid(x.nat||nat,x.label),44)||'';"); j=s.index("  });\n  return h;}\nwindow.mfUm=",i); t=s[i:j]
t=t.replace("umBtn('CX',\"mfUm('st',\"+k+\",\"+i+\",'cx')\",x.cx)","umBtn('CX',\"mfUm('st',\"+k+\",\"+i+\",'cx')\",x.cx)+(x.broken?umBtn('DM',\"mfUm('st',\"+k+\",\"+i+\",'dm')\",x.dm):'')")
t=t.replace("x.wounded):'')+umBtn('除去'","x.wounded):'')+umBtn('隠蔽 ?',\"mfUm('st',\"+k+\",\"+i+\",'conc')\",x.conc)+(x.label==='1-4-9'?'':umBtn('狂乱',\"mfUm('st',\"+k+\",\"+i+\",'bsk')\",x.berserk)+(x.kind==='smc'?umBtn('英雄',\"mfUm('st',\"+k+\",\"+i+\",'hro')\",x.hero):umBtn('＋英雄',\"mfUm('hero',\"+k+\")\",false)))+umBtn('除去'")
assert "'dm'" in t and "'hro'" in t
t+="""    try{mfUjList(o,k).forEach(function(q){h+=it(q.ic==='mark'?'ctr':q.ic,q.t,q.s,q.f,q.dis);});var mr=mfUjMore(o);if(mr.length)h+='<div class="umRow"><span class="umLb"><span>ほかの判定</span></span><span class="umBs">'+mr.map(function(q){return umBtn(q[1],"mfUj('"+q[0]+"',"+k+")",false);}).join('')+'</span></div>';}catch(e){console.log('ujList',e);}
"""
s=s[:i]+t+s[j:]
rep("  if(a==='st'){try{nmGrpStOne(0,g,i,v);}catch(e){console.log('umSt',e);}if(RM.h)draw();return;}","  if(a==='hero'){mfLkHero(g);if(RM.h)draw();return;}\n  if(a==='st'){try{if(/^(brk|cx|dm|bsk|hro|conc)$/.test(v))mfLkTag(g,i,v);else nmGrpStOne(0,g,i,v);}catch(e){console.log('umSt',e);}if(RM.h)draw();return;}")
rep("if(nw)o.push('負傷'+(nw>1?nw:''));}","if(nw)o.push('負傷'+(nw>1?nw:''));}var cT=function(k,t){var n=(d.items||[]).filter(function(x){return x[k];}).length;if(n)o.push(t+(n>1?n:''));};cT('dm','DM');cT('berserk','狂乱');cT('hero','英雄');cT('conc','?'); /* v576 */")
rep("/混乱/.test(t)?'#7a2a2a':'#3a4656'","/混乱|DM/.test(t)?'#7a2a2a':/狂乱/.test(t)?'#b8261e':/英雄/.test(t)?'#8a6a10':'#3a4656'")
rep("keep={broken:x.broken,pinned:x.pinned,wounded:x.wounded}","keep={broken:x.broken,pinned:x.pinned,wounded:x.wounded},kx=['cx','dm','berserk','hero','conc']")
i=s.index("keep={broken:x.broken,pinned:x.pinned,wounded:x.wounded},kx="); j=s.index("y.broken",i); s=s[:j]+"kx.forEach(function(q){if(x[q])y[q]=x[q];});"+s[j:]
rep("    var member={slot:slot,saved:g,inputs:inputs,mf:mf};","    try{var bz=(g.pickerItems||[]).filter(function(x){return x.berserk;});if(bz.length)mf=bz.some(function(x){return x.kind==='smc'&&x.wounded;})?3:8;}catch(e){} /* v576: A15.431 狂乱は 8MF(負傷は 3) */\n    var member={slot:slot,saved:g,inputs:inputs,mf:mf};")
rep("</style>\n<script id=\"mfTvUi\">","#mfAdvB{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9600;width:min(560px,calc(100vw - 90px));padding:8px 12px;border-radius:10px;background:#0d1520f2;border:1px solid #ffd24a;color:#e8eef4;box-shadow:0 6px 24px #000c}#mfAdvB .rtRow{display:flex;align-items:center;gap:8px}#mfAdvB .umB{height:34px;padding:0 14px;background:#14171d;border:1px solid #2a3340;border-radius:8px;color:#e8eef4;font:inherit}\n</style>\n<script id=\"mfTvUi\">")
rep('var APP_VERSION="ASLFULL-v0.575";','var APP_VERSION="ASLFULL-v0.576";')
open(p,'w',encoding='utf-8').write(s);print('ok')
