/* ---------- v590(sample-ui55): 車両がいる Location の白兵戦(A11.31) ----------
 * 攻撃は 1 つずつ交互。車両のない側が先(両方にあれば手番の側)。不意打ちは成功した側が全部先(A11.32)、逃げる捕虜がいれば捕虜が全部先(A11.33)。番号の大きい決まりが優先(A11.34)。
 * G.sq={turn,V:{A,D},ps:{A,D},m 今の攻撃の種類,cv,va}。部隊の印: sa=もう攻撃した・sh=もう歩兵に攻撃された。作り方 dev/a2_build55.py */
function sqVeh(h,sd){return lkVehs(h,sd).map(function(e,i){var v=afvOf(e.veh)||{};return {e:e,v:v,i:i,lbl:v.lbl||e.veh,nat:v.nat,use:{},at:false,gone:false};});}
function sqSt(V){return V.e.st||{};}
function sqOff(V){var s=sqSt(V);return s.shock?'ショック':s.uk?'UK':s.stun?'スタン':s.aband?'放棄':'';}
function sqInit(h,sd,A,D){var S0={turn:'A',V:{A:sqVeh(h,sd),D:sqVeh(h,lkOpp(sd))},ps:{},m:'inf',cv:{vi:0,use:[],t:{}},va:{vi:0,mg:{},t:[],adj:0}};
  S0.base=S0.V.A.length&&!S0.V.D.length?'D':S0.V.D.length&&!S0.V.A.length?'A':(window.MF_PW&&MF_PW.phn&&nmSuSide(MF_PW.phn())!==sd?'D':'A');S0.turn=S0.base;return S0;}
function sqFoeI(s){return ccSide(ccOp(s)).filter(function(x){return !x.gone;});}
function sqVs(s){return CCG.sq.V[s].filter(function(V){return !V.gone;});}
/* 車両の機銃: 使えるもの(A11.62)。BMG は使えない。AAMG は CE */
function sqMg(V){var g=V.v.mg||{},s=sqSt(V),ma=V.v.ma,L=[];if(g.cmg&&!s.cmg)L.push(['cmg','CMG',g.cmg]);if(g.rmg)L.push(['rmg','RMG',g.rmg]);if(g.aamg)L.push(['aamg','AAMG',g.aamg,!V.e.ce]);if(ma&&ma.ife&&ma.cal<=15&&V.v.turretType&&!s.mal)L.push(['ife','主砲(IFE)',ma.ife]);return L;}
function sqMgLeft(V){return sqOff(V)?[]:sqMg(V).filter(function(q){return !V.use[q[0]]&&!q[3];});}
function sqSn(V){var m=V.v.smoke,L=m?(m.options&&m.options.length?m.options:[m]):[],q=L.filter(function(o){return o.type==='sN';})[0],un=q?skUse(q):null;if(un==null||un<0||V.e.ce||V.use.sn||sqOff(V))return null;return un;}
function sqSnOk(s,V){return sqSn(V)!=null&&(V.at||CCG.sq.pe&&CCG.sq.pe[s]||ccAmbFor(s)==='success');}
function sqUnits(s){return ccSide(s).filter(function(x){return ccCan(s,x);});}
function sqCan(s){var G=CCG,Q=G.sq,t=Q.turn,r;if(Q.ps[s])return false;Q.turn=s;var U=sqUnits(s),fi=sqFoeI(s),fv=sqVs(ccOp(s));r=U.length>0&&(fi.some(function(x){return !x.sh;})||(fv.length>0&&U.some(function(x){return !x.una;})));Q.turn=t;if(r)return true;if(G.pr&&!G.done1)return false;
  return sqVs(s).some(function(V){return (sqMgLeft(V).length&&fi.length)||sqSnOk(s,V)&&fi.length;});}
function sqBlank(){var G=CCG,Q=G.sq,s=Q.turn;G.atk={A:[],D:[]};G.atk[s]=[{a:[],t:[],dr:0,cr:null,o:{}}];Q.cv={vi:0,use:[],t:{}};Q.va={vi:0,mg:{},t:[],adj:0};var U=sqUnits(s),fi=sqFoeI(s).filter(function(x){return !x.sh;}),fv=sqVs(ccOp(s));
  Q.m=U.length&&fi.length?'inf':U.some(function(x){return !x.una;})&&fv.length?'cv':'va';}
/* 次の番。だれも攻撃できなければ終わり */
function sqNext(){var G=CCG,Q=G.sq,s=Q.turn,o=ccOp(s),f=G.pr&&!G.done1?'A':G.amb.res==='atk'?'A':G.amb.res==='def'?'D':null;
  if(G.pr&&!G.done1){if(sqCan('A')){Q.turn='A';sqBlank();ryDraw();return;}G.done1=true;Q.ps.A=false;f=G.amb.res==='atk'?'A':G.amb.res==='def'?'D':null;Q.turn=Q.base;s=ccOp(Q.base);o=Q.base;}
  if(f&&sqCan(f))Q.turn=f;else if(sqCan(o))Q.turn=o;else if(sqCan(s))Q.turn=s;else{sqBlank();G.atk={A:[],D:[]};ccFin(G);return;}
  sqBlank();ryDraw();}
function sqWait(){return CCG.A.concat(CCG.D).filter(function(x){return x.needWound;});}
window.mfSqM=function(m){CCG.sq.m=m;ryDraw();};
window.mfSqPass=function(){var G=CCG,Q=G.sq;G.log.push(ccNm(Q.turn)+': 残りの攻撃をパス');Q.ps[Q.turn]=true;sqNext();};
/* 混乱と混乱でない目標が混ざる時: 混乱には −2 で別に見る(A11.16、A11.622 の EX) */
function ccMix(Z,R){var b=Z.D.filter(function(x){return x.brk;});if(!b.length||b.length===Z.D.length||!R)return null;var m=R.mod-2;return {b:b,mod:m,st:m<R.elim?'elim':m===R.elim?'cas':'miss'};}
function sqMark(s,T){var Q=CCG.sq;Q.pe=Q.pe||{};if(sqVs(ccOp(s)).length)Q.pe[ccOp(s)]=true;}
window.mfSqInf=function(){var G=CCG,Q=G.sq,s=Q.turn,k=G.atk[s][0];if(!k||!k.dr||!ccCalc(s,k))return;var A=k.a.map(ccU),T=k.t.map(ccU),e=ccApplySide(s,G.log);ccDoEff(e);if(window.MF_PWCC)MF_PWCC(e,G,false);if(window.MF_PW)MF_PW.ccAfter(G);A.forEach(function(x){x.sa=1;});T.forEach(function(x){x.sh=1;});sqMark(s,T);sqNext();};
/* ---- 歩兵が車両を(A11.5) ---- */
function sqArm(x){return !x.gone&&!x.brk&&!x.pin&&!x.una&&x.kind!=='smc';}
function sqHs(x){return /乗員/.test(x.lbl)||/HS/.test(x.lbl)||!!((ccUD(x)||{}).hs);}
function sqInex(x){if(x.una)return x.kind!=='smc';try{return x.kind!=='smc'&&!!itemGreenClass({nat:x.nat,label:x.lbl});}catch(e){return false;}}
function sqCv(){var G=CCG,Q=G.sq,s=Q.turn,c=Q.cv,T=sqVs(ccOp(s)),V=T[c.vi]||T[0];if(!V)return null;var v=V.v,st=sqSt(V),t=c.t,A=c.use.map(ccU).filter(function(x){return x&&ccCan(s,x)&&!x.una;}),g=v.mg||{},off=sqOff(V);
  var af=[v.afFront,v.afSide].some(function(o){return o&&Object.keys(o).some(function(k){return o[k]!=null&&!isNaN(parseInt(o[k],10));});});
  var D={ot:!!v.ot,ce:!!V.e.ce&&!v.ot,unarm:!af,immob:!!(st.imm||st.bog||st.mired),motion:st.mv==='mot',nomg:!!off||!((g.cmg&&!st.cmg)||(g.bmg&&!st.bmg)||g.rmg||(g.aamg&&V.e.ce)||(v.ma&&v.ma.cal<=15&&v.turretType&&!st.mal)),sf:false,ae:false,halved:0,adj:0};Object.keys(t).forEach(function(k){D[k]=t[k];});
  if(D.unarm){D.ot=false;D.ce=false;}
  var es=0;ccSide(ccOp(s)).forEach(function(x){if(sqArm(x))es+=sqHs(x)?1:2;});
  var tp=ccvType(A),sj=tp!=='smc'&&A.some(function(x){return x.kind==='smc';})||A.length===2&&A.every(function(x){return x.kind==='smc';}),pin=A.some(function(x){return x.pin;})?1:0,inx=A.some(sqInex);
  var ccv=(CCV_BASE[tp]||0)+(sj?1:0)-pin-D.halved-(inx?1:0)+(D.ae?1:0)-aslAtmmPin(),amb=ccAmbFor(s),hr=-A.filter(function(x){return x.kind==='smc'&&(isHr(x)||x.hro);}).length,ld=0;
  if(A.length===2){var L=A.filter(function(x){return x.kind==='smc'&&!x.pin&&!isHr(x)&&!x.bsk;}).map(ccCmd).sort(function(a,b){return a-b;})[0];if(L!=null&&!A.some(function(x){return x.bsk&&x.kind!=='smc';}))ld=L;}
  var p=[],dr=0,ad=function(n,tx){if(n){dr+=n;p.push(tx+' '+sg(n));}};ad(ld,'指揮');ad(hr,'英雄');ad(A.some(function(x){return x.cx;})?1:0,'CX');ad(D.motion?2:0,'Motion');ad(D.immob?-1:0,'走行不能');ad(D.ot?-2:0,'OT・一部装甲');ad(D.ce?-1:0,'CE');ad(D.nomg?-1:0,'使える MG なし');ad(D.unarm?-3:0,'装甲なし');ad(es,'護衛の歩兵');ad(amb==='success'?-1:amb==='victim'?1:0,'不意打ち');ad(D.sf?-1:0,'Street Fighting');ad(aslAtmmDrm(),'ATMM');ad(D.adj,'手で');
  return {V:V,T:T,A:A,D:D,ccv:ccv,drm:dr,p:p,tp:tp,sj:sj,pin:pin,inx:inx};}
window.sqCv_t=sqCv;
window.mfSqCv=function(k,v){var c=CCG.sq.cv;if(k==='vi'){c.vi=v;c.t={};}else if(k==='u'){var i=c.use.indexOf(v),x=ccU(v);if(i>=0)c.use.splice(i,1);else{if(c.use.length>=2){toast('車両への攻撃は 2 ユニットまで(A11.5)');return;}if(c.use.length===1&&x.kind!=='smc'&&ccU(c.use[0]).kind!=='smc'){toast('2 ユニットで組むときは片方が指揮官・英雄(A11.5)');return;}c.use.push(v);}}else c.t[k]=v;ryDraw();};
function sqKill(s,V,burn){var L=nmSideList(s==='A'?CCG.lk.sd:lkOpp(CCG.lk.sd)),j=L.indexOf(V.e),k=V.e.boardId+':'+V.e.col+':'+V.e.row;try{if(!CCG._bk){CCG._bk=1;nmBkSnap('判定の結果');}}catch(e){}if(window.MF_VCV)MF_VCV(s==='A'?CCG.lk.sd:lkOpp(CCG.lk.sd),V.e);if(!S_LOS.wreckHexes)S_LOS.wreckHexes={};S_LOS.wreckHexes[k]=Math.min(3,(S_LOS.wreckHexes[k]||0)+1);if(j>=0)L.splice(j,1);V.gone=true;V.out=burn?'炎上する残骸':'撃破(残骸)';try{saveState();Draw();}catch(e){}}
function sqRes(X,dr){var mod=dr+X.drm;return {dr:dr,mod:mod,st:mod<X.ccv?(mod<=X.ccv/2?'burn':'kill'):mod===X.ccv?'imm':'miss'};}
window.mfSqCvDr=function(dr,x2){var G=CCG,Q=G.sq,s=Q.turn,X=sqCv();if(!X||!X.A.length){toast('攻撃する部隊を選んでください');return;}if(!dr)dr=2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);var R=sqRes(X,dr);
  if(dr===2&&R.st!=='burn'){x2=x2||1+Math.floor(Math.random()*6);var q=x2===1?'burn':x2===2?'kill':x2===3?'imm':'miss',rk={miss:0,imm:1,kill:2,burn:3};if(rk[q]>rk[R.st])R.st=q;R.x2=x2;}
  var o=ccOp(s),t={burn:'撃破・炎上',kill:'撃破',imm:'走行不能',miss:'効果なし'}[R.st],nm=X.A.map(function(x){return x.lbl;}).join('+');G.log.push(ccNm(s)+' '+nm+' → '+X.V.lbl+': CCV'+X.ccv+' DR'+dr+'→'+R.mod+' '+t+(R.x2?'(原 DR2 の dr'+R.x2+'、A11.501)':''));
  try{logResult(function(){return {tabLbl:T('対車両CC'),text:nm+' → '+X.V.lbl+' DR'+dr+'→'+R.mod+'(CCV'+X.ccv+') : '+t,color:R.st==='miss'?'#8899aa':R.st==='imm'?'#c8a032':'#cc3333',detail:null};});}catch(e){}
  if(R.st==='burn'||R.st==='kill')sqKill(o,X.V,R.st==='burn');else if(R.st==='imm'){nmStOf(X.V.e).imm=1;try{saveState();Draw();}catch(e){}}
  X.V.at=true;X.A.forEach(function(x){x.sa=1;if(!(ccAmbFor(s)==='success'&&/^(burn|kill)$/.test(R.st)))x.conc=false;});
  if(dr===12&&!/ショック|スタン|放棄/.test(sqOff(X.V))){G.log.push('原 DR12: 乗員の小火器で、攻撃した部隊が損耗(A11.621)');ccDoEff(X.A.map(function(x){return {x:x,cr:true};}));if(window.MF_PW)MF_PW.ccAfter(G);}
  if(dr===2){var mm=X.A.filter(function(x){return x.kind!=='smc';}).sort(function(a,b){return (ccMor(b)||0)-(ccMor(a)||0);})[0];if(mm&&mm.nat!=='FIN')G.promo.push({s:s,pid:mm.pid,low:X.D.unarm?0:1,vh:1,dr:0});}
  sqNext();};
/* ---- 車両が歩兵を(A11.62) ---- */
function sqVa(){var G=CCG,Q=G.sq,s=Q.turn,a=Q.va,T=sqVs(s),V=T[a.vi]||T[0];if(!V)return null;var M=sqMg(V),fp=0,n=0;M.forEach(function(q){if(a.mg[q[0]]&&!V.use[q[0]]&&!q[3]&&!sqOff(V)){fp+=q[2];n++;}});if(sqSt(V).mv==='mot')fp/=2;
  var o=ccOp(s),D=a.t.map(ccU).filter(function(x){return x&&!x.gone;}),df=0;ccGroups(o).forEach(function(g){var h=g.filter(function(x){return D.indexOf(x)>=0;});if(!h.length)return;var m=h.filter(function(x){return x.kind!=='smc';})[0],sm=h.filter(function(x){return x.kind==='smc';}).length,b=m?(/乗員/.test(m.lbl)&&!m.una?4:m.una?(m.us>2?5:3):sqHs(m)?3:5):2;df+=Math.max(1,b+(m?sm:sm-1)-(m&&sqInex(m)?1:0));});
  var conc=D.length>0&&D.every(function(x){return x.conc;}),amb=ccAmbFor(s),c={cc_mode:'vehAtk',af:fp,afGood:0,cc_atkPin:false,cc_defConc:conc,df:df,cc_ambush:amb,ccHasMmc:false},od=fp&&df?ccOdds(c):null;
  var b=D.filter(function(x){return x.brk;}),drm=(amb==='success'?-1:amb==='victim'?1:0)+(D.length&&D.every(function(x){return x.cx;})?-1:0)+(D.length&&b.length===D.length?-2:0)+a.adj;
  return {V:V,T:T,M:M,fp:fp,D:D,df:df,od:od,drm:drm,conc:conc,mix:b.length>0&&b.length<D.length};}
window.mfSqVa=function(k,v){var a=CCG.sq.va,s=CCG.sq.turn;if(k==='vi'){a.vi=v;a.mg={};}else if(k==='mg')a.mg[v]=!a.mg[v];else if(k==='adj')a.adj+=v;else{var g=ccGroups(ccOp(s)).filter(function(g){return g.some(function(x){return x.pid===v;});})[0]||[],on=a.t.indexOf(v)>=0;g.forEach(function(x){var i=a.t.indexOf(x.pid);if(on&&i>=0)a.t.splice(i,1);if(!on&&i<0)a.t.push(x.pid);});}ryDraw();};
window.mfSqVaDr=function(dr){var G=CCG,Q=G.sq,s=Q.turn,X=sqVa();if(!X||!X.od){toast('使う機銃と目標を選んでください');return;}if(!dr)dr=2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);
  var mod=dr+X.drm,f=function(m){return m<X.od.k?'elim':m===X.od.k?'cas':'miss';},st=f(mod),R={mod:mod,elim:X.od.k,st:st},mx=ccMix({D:X.D},R),E=[],pick=function(L,t){if(t==='elim')L.forEach(function(x){E.push({x:x,gone:true,t:'除去'});});else if(t==='cas')E.push({x:L[Math.floor(Math.random()*L.length)],cr:true});};
  X.D.forEach(function(x){if(x.brk)E.push({x:x,dm:true});});if(mx){pick(X.D.filter(function(x){return !x.brk;}),st);pick(mx.b,mx.st);}else pick(X.D,st);
  var J={elim:'除去',cas:'1 ユニット損耗',miss:'効果なし'},t=X.V.lbl+' '+X.fp+' 対 '+X.df+' '+X.od.r+' DR'+dr+'→'+mod+': '+J[st]+(mx?'・混乱した目標 '+J[mx.st]:'');G.log.push(ccNm(s)+' '+t);
  try{logResult(function(){return {tabLbl:T('白兵戦'),text:t,color:st==='miss'&&!(mx&&mx.st!=='miss')?'#8899aa':'#cc3333',detail:null};});}catch(e){}
  X.M.forEach(function(q){if(Q.va.mg[q[0]])X.V.use[q[0]]=1;});ccDoEff(E);if(window.MF_PW)MF_PW.ccAfter(G);sqNext();};
/* ---- 近接防御兵器 sN(A11.622): 16FP で、装甲のない全員(味方も)。白兵戦では LLMC・LLTC なし(A11.141) ---- */
window.mfSqSn=function(i,dr){var G=CCG,Q=G.sq,s=Q.turn,V=G.sq.V[s][i],un=V&&sqSnOk(s,V)?sqSn(V):null;if(un==null)return;if(!dr)dr=2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);V.use.sn=1;var ok=dr<=un,r=ok?iftR(16,dr):null,kk=r&&iftKind(r.r);G.log.push(V.lbl+' の近接防御兵器: DR'+dr+' '+(ok?'≦ '+un+' → 16FP '+r.r:'＞ '+un+' 効果なし')+'(A11.622)');
  try{logResult(function(){return {tabLbl:T('白兵戦'),text:V.lbl+' sN DR'+dr+' : '+(ok?r.r:'効果なし'),color:ok&&kk?'#cc8800':'#8899aa',detail:null};});}catch(e){}
  if(!kk){sqNext();return;}Q.sn=1;var h=G.lk.h,sd=G.lk.sd;RY.open=false;ryDraw();mfMcFromB(kk.t,r.ci,h,lkUnits(h,lkOpp(sd),0,1).length?lkOpp(sd):sd,1,'',1);if(!MC.open){Q.sn=0;RY.open=true;RY.mode='cc';sqNext();}};
/* 士気チェックの画面を閉じたら、部隊の状態を読み直して白兵戦に戻る */
(function(){var o=window.mfMcClose;window.mfMcClose=function(){var r=o.apply(this,arguments),G=CCG;if(G&&G.sq&&G.sq.sn){G.sq.sn=0;G.A.concat(G.D).forEach(function(x){if(x.gone||!x.lk)return;var q=lkGet(x.lk);if(!q){x.gone=true;x._lk=x.lk;x.lk=null;x.log.push('除去(sN)');return;}var y=q.x;x.brk=!!y.broken;x.pin=!!y.pinned;x.wnd=!!y.wounded;x.dm=!!y.dm;x.conc=!!y.conc;x.dis=!!y.disr;if(y.kind==='una'){x.us=y.us;if(x.kind!=='smc')x.lbl=y.label;}else x.lbl=y.label;x._s=lkSig(x);});RY.open=true;RY.mode='cc';sqNext();}return r;};})();
/* ---- 画面 ---- */
function sqVRow(s,V){var st=sqSt(V),img=vSrc('afv',V.e.veh,V.nat,V.v.lbl),t=[V.e.ce?'CE':'BU'];if(st.mv==='mot')t.push('Motion');if(st.imm)t.push('走行不能');if(sqOff(V))t.push(sqOff(V));Object.keys(V.use).forEach(function(k){t.push({cmg:'CMG',rmg:'RMG',aamg:'AAMG',ife:'主砲',sn:'sN'}[k]+' 使用済み');});return '<div class="rmIt mgU" style="cursor:default'+(V.gone?';opacity:.55':'')+'">'+(img?'<img src="'+img+'" alt="">':'<span class="mcTx">'+esc(V.lbl)+'</span>')+'<span class="rmTx"><span class="rmT">'+esc(V.lbl)+(V.gone?' <i style="color:#ff6a5a">'+esc(V.out)+'</i>':'')+'</span><span class="rmSub">'+esc(t.join('・'))+'</span></span></div>';}
function sqBand(f,cl){return '<div class="ccBand">'+[2,3,4,5,6,7,8,9,10,11,12].map(function(v){return '<button class="ccB '+cl(v)+'" onclick="event.stopPropagation();'+f+'('+v+')">'+v+'</button>';}).join('')+'<button class="ccB r" onclick="event.stopPropagation();'+f+'(0)">🎲</button></div>';}
function sqRight(){var G=CCG,Q=G.sq,s=Q.turn,o=ccOp(s),h='',W=sqWait();
  if(G.log.length)h+='<div class="rmNote">'+G.log.slice(-4).map(esc).join('<br>')+'</div>';
  if(W.length){W.forEach(function(x){h+=it(esc(x.lbl)+' の負傷判定','次の攻撃の前に。dr 4 以下で負傷・5 以上で除去'+(x.wnd?'(負傷中 +1)':''),ryD6(0,"mfCcWound("+x.pid+",",0));});return h+ryMiss();}
  var U=sqUnits(s),fi=sqFoeI(s).filter(function(x){return !x.sh;}),fv=sqVs(o),mv=sqVs(s);
  h+='<div class="ccSds" style="grid-template-columns:1fr"><div class="ccSd ccSd'+s+'"><div class="ccSdH"><b>'+ccNm(s)+' の番</b><span>'+(G.pr&&!G.done1?'捕虜が全部先(A11.33)':G.amb.res&&G.amb.res!=='none'&&ccAmbFor(s)==='success'?'不意打ち: 全部先(A11.32)':'1 つ攻撃したら相手の番(A11.31)')+'</span></div>';
  var tab=[];if(U.length&&fi.length)tab.push(['inf','歩兵を攻撃']);if(U.some(function(x){return !x.una;})&&fv.length)tab.push(['cv','車両を攻撃']);if(!(G.pr&&!G.done1)&&mv.some(function(V){return sqMgLeft(V).length||sqSn(V)!=null;})&&sqFoeI(s).length)tab.push(['va','車両で攻撃']);
  h+='<div class="rmBtns" style="justify-content:flex-start;margin:4px 0">'+tab.map(function(t){return bt(Q.m===t[0],t[1],"mfSqM('"+t[0]+"')");}).join('')+bt(false,'残りをパス',"mfSqPass()")+'</div>';
  if(Q.m==='inf'&&U.length&&fi.length){var k=G.atk[s][0];h+=ccPairHTML(s)+ccPairHTML(o)+ccAtkCard(s,0,k);var ok=k.dr&&ccCalc(s,k);h+='<div class="rmIt ij2Roll" onclick="event.stopPropagation();'+(ok?'mfSqInf()':'')+'" style="margin:8px 6px'+(ok?'':';opacity:.45')+'"><span class="rmTx" style="align-items:center"><span class="rmT">この攻撃の結果を反映</span></span></div>';}
  else if(Q.m==='cv'){var X=sqCv();if(X){if(X.T.length>1)h+=it('目標の車両','',X.T.map(function(V,i){return bt(V===X.V,esc(V.lbl),"mfSqCv('vi',"+i+")");}).join(''));
    h+=it('攻撃する部隊','2 つまで。組むなら片方は指揮官・英雄(A11.5)',U.filter(function(x){return !x.una;}).map(function(x){return bt(Q.cv.use.indexOf(x.pid)>=0,esc(x.lbl),"mfSqCv('u',"+x.pid+")");}).join(''));
    var tb=function(k2,t){return bt(!!X.D[k2],t,"mfSqCv('"+k2+"',"+!X.D[k2]+")");};h+=it('目標 '+esc(X.V.lbl),'地図の状態から。違えば押して直す',tb('ot','OT −2')+tb('ce','CE −1')+tb('unarm','装甲なし −3')+tb('nomg','使える MG なし −1')+tb('immob','走行不能 −1')+tb('motion','Motion +2')+tb('sf','Street Fighting −1')+tb('ae','Assault Engineer CCV +1'),'ij2W');
    h+=it('手で直す','CCV の半減 '+X.D.halved+'・DRM '+sg(X.D.adj),bt(false,'半減 ＋',"mfSqCv('halved',"+(X.D.halved+1)%4+")")+bt(false,'−1',"mfSqCv('adj',"+(X.D.adj-1)+")")+bt(false,'+1',"mfSqCv('adj',"+(X.D.adj+1)+")"));
    if(X.A.length){h+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">CCV <b style="color:#ffd24a;font-size:18px">'+X.ccv+'</b>　DRM <b>'+sg(X.drm)+'</b></span><span class="rmSub">'+esc(X.p.join('・')||'修正なし')+(X.pin?'・PIN で CCV −1':'')+(X.inx?'・未熟兵で CCV −1':'')+'</span></span></div>'+sqBand('mfSqCvDr',function(v){var r=sqRes(X,v).st;return r==='burn'||r==='kill'?'e':r==='imm'?'c':'n';})+'<div class="rmNote">赤=撃破(CCV の半分以下は炎上)・橙=走行不能・原 DR2 は必ず損害の可能性(A11.501)・原 DR12 は攻撃側が損耗(A11.621)</div>';}}}
  else if(Q.m==='va'){var Y=sqVa();if(Y){if(Y.T.length>1)h+=it('攻撃する車両','',Y.T.map(function(V,i){return bt(V===Y.V,esc(V.lbl),"mfSqVa('vi',"+i+")");}).join(''));var of=sqOff(Y.V);
    h+=it('使う機銃 '+esc(Y.V.lbl),of?of+': 攻撃できない':'BMG は使えない(A11.61)。それぞれ 1 回、まとめても別々でもよい(A11.62)',of?'':Y.M.map(function(q){return q[3]?'<span style="font-size:12px;color:#8899aa">'+q[1]+' は CE のときだけ</span>':Y.V.use[q[0]]?'<span style="font-size:12px;color:#8899aa">'+q[1]+' 使用済み</span>':bt(!!Q.va.mg[q[0]],q[1]+' '+q[2]+'FP',"mfSqVa('mg','"+q[0]+"')");}).join('')||'なし');
    h+=ccPairHTML(o)+it('目標','組になっている指揮官も一緒',ccGroups(o).map(function(g){return bt(Q.va.t.indexOf(g[0].pid)>=0,g.map(function(x){return esc(x.lbl)+(x.brk?'(混乱)':'');}).join('+'),"mfSqVa('t',"+g[0].pid+")");}).join(''),'ij2W');
    h+=it('DRM を手で','目標が Withdraw −2、狭い道の CMG +1 など: '+sg(Q.va.adj),bt(false,'−1',"mfSqVa('adj',-1)")+bt(false,'+1',"mfSqVa('adj',1)"));
    if(Y.od)h+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">FP <b>'+Y.od.a+'</b> 対 CCV <b>'+Y.df+'</b>　→ <b style="color:#ffd24a;font-size:18px">'+Y.od.r+'</b>　除去# <b>'+Y.od.k+'</b>　DRM <b>'+sg(Y.drm)+'</b></span><span class="rmSub">'+(Y.conc?'隠蔽の目標で FP 半分・':'')+(sqSt(Y.V).mv==='mot'?'Motion で FP 半分・':'')+(Y.mix?'混乱した目標だけ さらに −2(A11.16)':'')+'</span></span></div>'+sqBand('mfSqVaDr',function(v){var m=v+Y.drm;return m<Y.od.k?'e':m===Y.od.k?'c':'n';});
    var un=sqSn(Y.V);if(un!=null){var so=sqSnOk(s,Y.V);h+=it('近接防御兵器 sN','16FP、この Location の装甲のない全員(味方も)。DR '+un+' 以下で有効'+(so?'':'。自分か護衛が攻撃されたあとだけ'),so?sqBand('mfSqSn.bind(null,'+Y.V.i+')',function(v){return v<=un?'c':'n';}):'','ij2W');}}}
  h+='</div></div>';return h+ryMiss();}
