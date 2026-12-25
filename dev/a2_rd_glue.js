/* ---------- v593(sample-ui58): 地図での乗車・下車・飛び降り(D6)と車両の放棄・乗り込み(D5.4)。
   乗っている部隊は歩兵のまま地図の一覧にあり eh.rd={v:車両の番号,k:'p' 中|'r' 上|}。車両が動くと一緒に動く(rdTick)。車両の番号は V.vid。
   MF: 乗る 1MF、降りる 1MF+車両が使った MP の 1/4 ごとに 1MF(D6.5)。乗り降りする部隊は SMC も未熟兵も 4MF(A4.11)、指揮官の +2MF なし(A4.12)、IPC の +1 はある(A4.42)。
   MP: 乗せた後に車両に残るのは、乗った部隊に残る MF×1/4(一番多く使った部隊、D6.4)。降ろすのは 1 スタック 1/4(切り上げ、D6.5)。st.mpu=動く前に乗り降りで使った MP */
try{if(UNITS.FIN&&!UNITS.FIN.mmc.some(function(u){return /^1-2-7/.test(u.lbl);}))UNITS.FIN.mmc.push({lbl:'1-2-7(乗員)',fp:1,rng:2,mor:7,bm:7,smk:0,sr:true,ei:false,hs:true,af:false,green:false,crew:true,note:'車両の乗員。国別能力表(FINNISH 1-2-7、混乱時 7)'});}catch(e){}
function rdAll(){return (S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]);}
function rdSd(e){return (S_LOS.friendHexes||[]).indexOf(e)>=0?'f':'e';}
function rdV(V){return nmAfv(V.veh)||{};}
function rdId(V){if(!V.vid)V.vid='v'+Date.now().toString(36)+Math.floor(Math.random()*46656).toString(36);return V.vid;}
function rdOf(V,k){if(!V||!V.vid)return [];return rdAll().filter(function(e){return e&&e.grp&&!e.veh&&!e.gun&&e.rd&&e.rd.v===V.vid&&(!k||e.rd.k===k);});}
function rdCar(e){return e&&e.rd?rdAll().filter(function(V){return V&&V.veh&&V.vid===e.rd.v;})[0]||null:null;}
function rdHere(a,b){return String(a.boardId)===String(b.boardId)&&a.col===b.col&&a.row===b.row;}
function rdPh(){return (S.turn&&S.turn.phase)||'';}
function rdTk(){var t=S.turn||{};return (t.cur||1)+'/'+(t.half||0);}
function rdNum(n){return Math.round(n*100)/100;}
function rdCarr(v){return /carrier|キャリア|キャリヤ/i.test((v.id||'')+' '+(v.lbl||''));}
function rdHt(v){return /ht/.test(String(v.vtype||''));}
function rdItems(g){var d=nmGeList(g);return (d.items||[]).map(function(x){return {x:x,pid:x.pid,kind:x.kind,lbl:x.label,nat:x.nat||d.nat};});}
function rdPp1(c){return c.t==='sw'?losSWPPFromUid(c.uid):c.t==='lw'?(latwListPP([{id:c.id,pid:null}])||0):((typeof DC_STAT!=='undefined'&&DC_STAT.pp)||1);}
function rdCarry(g){var C=nmSuCarry(g),d=nmGeList(g),L=rdItems(g),o={},f=L.filter(function(u){return u.kind==='mmc';})[0]||L[0];L.forEach(function(u){o[u.pid]=(C[u.pid]||[]).reduce(function(a,c){return a+rdPp1(c);},0);});
  if(f)(d.sw||[]).forEach(function(u){if(d.own[u]==null)o[f.pid]+=losSWPPFromUid(u);});return o;}
/* 乗り降りする時の MF(一番少ないユニット) */
function rdMf(g){var P=rdCarry(g),L=rdItems(g).filter(function(u){return u.kind==='mmc'||u.kind==='smc';}),ex={},m=4;L.forEach(function(u){var ipc=u.kind==='smc'?(u.x.wounded?0:1):3;if(u.x.cx)ipc=Math.max(0,ipc-1);ex[u.pid]=Math.max(0,P[u.pid]-ipc);});
  var done={};L.forEach(function(s){if(s.kind!=='smc'||s.x.wounded||s.x.broken||s.x.cx)return;var sp=1-P[s.pid];if(sp<=0)return;var b=L.filter(function(u){return u!==s&&!done[u.pid];}).sort(function(a,c){return ex[c.pid]-ex[a.pid];})[0];if(b&&ex[b.pid]>0){ex[b.pid]-=sp;done[b.pid]=1;}});
  L.forEach(function(u){m=Math.min(m,4-Math.max(0,ex[u.pid]));});return Math.max(0,m);}
function rdSize(gs){var pp=0,smc=0,mmc=0,una=0,sw=0;gs.forEach(function(g){var P=rdCarry(g);rdItems(g).forEach(function(u){sw+=P[u.pid]||0;if(u.kind==='smc')smc++;else if(u.kind==='mmc'){mmc++;pp+=sqHs({kind:'mmc',lbl:u.lbl,nat:u.nat})?5:10;}else una++;});});return {pp:pp+Math.floor(smc/5)*5+sw,smc:smc,mmc:mmc,sw:sw,una:una};}
function rdKinds(v,g){var un=!!v.unarmored,ht=rdHt(v),L=[],z=rdSize([g]);if((un||ht||rdCarr(v))&&!(v.pp==null&&v.listingH&&!rdCarr(v)))L.push('p');if(!un&&!ht||z.smc===1&&!z.mmc&&!z.una)L.push('r');return L;}
/* 定員・年(D6.1・D6.2)。返り値=乗れない理由 */
function rdWhy(V,g,k){var v=rdV(V),z=rdSize(rdOf(V,k).map(function(e){return e.grp;}).filter(function(x){return x!==g;}).concat([g])),y=prdYr(),t=String(v.vtype||''),nat=nmGeList(g).nat;
  if(z.una)return '捕虜・非武装の部隊は手で';if(nmStOf(V).aband)return '放棄された車両です';
  if(k==='r'){if(y&&y<1942)return '1942 年より前は Rider を使えない(D6.2)';if(y===1942&&nat!=='SOV')return '1942 年の Rider はソ連だけ(D6.2)';
    var big=!v.unarmored&&(!t||/^(MT|HT|LT|AG|TD|SPA|SPAA)/.test(t)&&!/ht|tr/.test(t)||rdCarr(v));if(!big&&(z.mmc||z.smc>1||z.sw>2))return 'この車両の上は SMC 1 人とその 2PP だけ(D6.2)';
    var c=rdCarr(v)?8:14;if(big&&z.pp>c)return '上は '+c+'PP まで(いま '+z.pp+'PP。分隊 10・HS 5・SW はその PP、D6.2)';}
  else{if(rdCarr(v)&&z.mmc)return 'Carrier の中は SMC・SW だけ(D6.81)';var p=rdCarr(v)?4:v.pp;if(p!=null&&z.pp>p)return '中は '+p+'PP まで(いま '+z.pp+'PP。分隊 10・HS 5・SW はその PP、D6.1)';}
  return '';}
function rdOffPh(){return /^(aph|ccph|rtph|dfph|afph)$/.test(rdPh())?'乗り降りは自分の移動フェイズだけ(D6.4・D6.5)':'';}
function rdSide(sd){try{if(window.nmOppLockSd&&nmOppLockSd()===sd){nmOppLockMsg();return true;}}catch(e){}return !!(window.MF_MVSTOP&&MF_MVSTOP(sd));}
function rdLen(){return ((S_LOS.route&&S_LOS.route.hexes)||[]).length;}
function rdMvU(){var h=(S_LOS.route&&S_LOS.route.hexes)||[],L=h[h.length-1];return L&&L.moveCum!=null?L.moveCum:h.length?+S_LOS.route.totalCost||0:0;}
function rdUsed(M){var h=(S_LOS.route&&S_LOS.route.hexes)||[];return (M.um||0)+rdMvU()+(M.enc&&h.length>1?+h[1].cost||0:0);}
function rdEndRoute(){mfMvDrop();if(S_LOS.routeMode)LosToggleRouteMode();S_LOS.route=null;}
function rdSave(){try{saveState();}catch(e){}Draw();}
function rdPos(e,V){e.boardId=V.boardId;e.col=V.col;e.row=V.row;if(window.MF_FL)MF_FL.put(e,0);}
function rdBad(g,f){return rdItems(g).filter(function(u){return f?f(u.x):u.x.broken||u.x.pinned;});}
function rdLbl(k){return k==='r'?'上':'中';}
/* ---- 乗る(D6.4): 歩兵の移動パネル。1MF を使い、防御射撃(FFNAM)を受けてから、PIN も混乱もなければ乗れる(D5.43) ---- */
function rdCand(M){if(!M||M.veh||window.MF_FL&&MF_FL.of(M.eh))return [];return nmSideList(M.sd).filter(function(V){return V&&V.veh&&rdHere(V,M.eh);});}
function rdLdWhy(M,V,k){var st=nmStOf(V),mf=rdMf(M.eh.grp),u=rdUsed(M),w=rdOffPh();if(w)return w;if(st.mv==='mot')return 'Motion の車両には乗れない(D6.4)';if(st.mv)return 'この車両はこの MPh にもう動いた(D6.4)';
  try{if(S.move&&S.move.mfCalc&&S.move.mfCalc.doubleTime)return '急速歩の部隊は乗り降りできない(A4.5)';}catch(e){}
  if(rdBad(M.eh.grp,function(x){return x.broken||x.pinned||x.berserk;}).length)return '統制で PIN でない部隊だけ乗れる';
  if(k!=='c'&&u+1>mf)return 'MF が足りない(使用 '+rdNum(u)+'+乗車 1 > '+mf+'。乗り降りする部隊は 4MF、SW の超過 1PP ごとに −1)';return k==='c'?'':rdWhy(V,M.eh.grp,k);}
function rdCrewL(M,V){var o=[];rdItems(M.eh.grp).forEach(function(u){if(u.x.broken||u.x.pinned||u.x.berserk)return;var q={kind:u.kind,lbl:u.lbl,nat:u.nat};if(u.kind==='smc')o.push({pid:u.pid,lb:u.lbl});else if(u.kind==='mmc'){if(sqHs(q))o.push({pid:u.pid,lb:u.lbl});else{var h=(CASUAL_MAP[u.nat]||{})[u.lbl];if(h)o.push({pid:u.pid,hs:h,lb:u.lbl+' の HS'});}}});return o;}
function rdBar(M,rh,B){if(M.test||M.atk)return '';var L=rdCand(M),h='';if(M.ld){var V0=L.filter(function(V){return V.vid===M.ld.v;})[0];return '<div class="mvH" style="color:#ffd24a">'+(M.ld.k==='c'?'操車に入る(全 MF、D5.42)':'乗車 1MF(D6.4)')+': '+(V0?esc(rdV(V0).lbl):'')+'</div><div class="mvH">防御射撃(FFNAM)があれば先に「攻撃を受ける」。PIN・混乱した部隊は乗れない(D5.43)</div>';}
  L.forEach(function(V){var v=rdV(V),nm=esc(v.lbl||V.veh),mf=rdMf(M.eh.grp),u=rdUsed(M);if(nmStOf(V).aband){var w0=rdOffPh()||(rh.length>1||M.um||M.orig.st.mv?'放棄された車両に入れるのは、MPh の始めに同じ Location にいる部隊(D5.42)':nmStOf(V).abT===rdTk()?'乗員が降りたのと同じ Player Turn には入れない(D5.42)':'');
      if(w0)h+='<div class="mvH">'+nm+': '+w0+'</div>';else rdCrewL(M,V).forEach(function(c){h+=B('🔧 '+esc(c.lb)+' が '+nm+' の乗員になる',"mfRdLd('"+rdId(V)+"','c',"+c.pid+","+(c.hs?1:0)+")",0,'全 MF を使う(D5.42)');});return;}
    var K=rdKinds(v,M.eh.grp),ws=[],n=0;K.forEach(function(k){var w=rdLdWhy(M,V,k);if(w){ws.push(w);return;}n++;var r=Math.max(0,Math.floor(mf-u-1));h+=B('🚚 '+nm+' の'+rdLbl(k)+'に乗る 1MF',"mfRdLd('"+rdId(V)+"','"+k+"')",0,'乗った後、車両に残るのは '+rdNum((v.mp||0)*r/4)+'MP(残り '+r+'MF×¼)');});
    if(!n)h+='<div class="mvH">'+nm+': '+(ws[0]||(v.pp==null&&v.listingH?'乗せる場所がない(#PP なし、D6.1)':'乗れない'))+'</div>';});return h;}
function rdBtns(M,B){return (M.ld.k==='c'?B('✓ 乗員になる','mfRdDo()',1):B('✓ 乗り終える','mfRdDo()',1,'射撃がない・受けた後'))+(window.NM_MVATK!==false?B('🎯 ここで攻撃を受ける','mfMaStart()'):'')+B('✕ 乗るのをやめる','mfRdNo()');}
window.mfRdLd=function(id,k,pid,hs){var M=MF_MVA();if(!M||M.veh)return;var V=rdCand(M).filter(function(x){return x.vid===id;})[0];if(!V)return;var w=rdLdWhy(M,V,k);if(w){btToast(w);return;}M.ld={v:id,k:k,pid:pid,hs:hs};Draw();btToast('FFNAM の防御射撃があれば先に結果を入れてください');};
window.mfRdNo=function(){var M=MF_MVA();if(M)M.ld=null;Draw();};
window.mfRdDo=function(){var M=MF_MVA(),Q=M&&M.ld;if(!Q)return;var V=rdCand(M).filter(function(x){return x.vid===Q.v;})[0],e=M.eh;if(!V){M.ld=null;Draw();btToast('車両がありません。乗れませんでした');return;}var v=rdV(V),st=nmStOf(e),vs=nmStOf(V);
  if(Q.k==='c'){rdCrewIn(M,V,Q);return;}
  if(rdBad(e.grp,function(x){return x.broken||x.pinned||x.berserk;}).length){btToast('PIN・混乱した部隊は乗れません(D5.43)。「攻撃を受ける」で分けて残すか、ここで止まってください');return;}var w=rdLdWhy(M,V,Q.k);if(w){btToast(w);return;}
  var u=rdUsed(M)+1,r=Math.max(0,Math.floor(rdMf(e.grp)-u)),tot=v.mp||0;try{nmBkSnap('乗車');}catch(z){}e.rd={v:V.vid,k:Q.k};st.mv=1;delete st.mfU;vs.mpu=rdNum(Math.max(vs.mpu||0,tot-tot*r/4));rdPos(e,V);rdEndRoute();try{nmGeSync(e.grp);}catch(z){}rdSave();
  btToast(nmGrpLbl(e.grp)+': '+(v.lbl||'')+' の'+rdLbl(Q.k)+'に乗った('+rdNum(u)+'MF)。車両はこの MPh にあと '+rdNum(tot-vs.mpu)+'MP');};
/* 放棄された車両の乗員になる(D5.42) */
function rdCrewIn(M,V,Q){var e=M.eh,u=lkUnits({bd:String(e.boardId),col:e.col,row:e.row,lv:0},M.sd).filter(function(x){return x.lk.g===e.grp&&x.lk.pid===Q.pid;})[0];if(!u||u.brk||u.pin){btToast('PIN・混乱した部隊は乗り込めません(D5.43)');return;}
  var v=rdV(V),vs=nmStOf(V),vn=String(Array.isArray(v.nat)?v.nat[0]:v.nat||'').split('/')[0],hs=Q.hs&&(CASUAL_MAP[u.nat]||{})[u.lbl],lb=hs||u.lbl,by={k:u.kind==='smc'?'smc':/乗員/.test(lb)?'crew':'hs',lbl:lb,nat:u.nat};
  rdEndRoute();u.inv=1;if(hs)u.lbl=hs;else u.gone=true;nmStOf(e).mv=1;lkSync({lk:1},[u]);delete vs.aband;delete vs.abT;vs.mpu=v.mp||0;if(V.capd)V.capd.by=by;delete V.tcrew;if(!V.capd&&!(by.k==='crew'&&/^1-2-/.test(lb)&&u.nat===vn))V.tcrew=by;rdSave();
  btToast(lb+' が '+(v.lbl||'')+' の乗員になった(全 MF)'+(V.tcrew||V.capd?'。臨時の乗員の制限は A21.22':''));}
/* ---- 車両のパネル・メニュー: 降ろす(D6.5)・飛び降り(D6.24)・放棄(D5.41) ---- */
function rdVU(V){var M=MF_MVA();return M&&M.veh&&M.eh===V?{M:M,u:rdMvU()+(M.extra||0)}:{M:null,u:nmStOf(V).mpu||0};}
function rdUlWhy(V,gs){var X=rdVU(V),M=X.M,st=nmStOf(V),tot=rdV(V).mp||0,q=Math.ceil(tot/4-1e-9),w=rdOffPh();if(w)return w;if(M&&(M.test||M.chk||M.atk))return '先に判定・攻撃の結果を入れる';
  if(M){if(!(M.stopped||rdLen()<2&&X.u===(M.ldx||0)&&M.orig.st.mv!=='mot'))return '降ろすのは「停止」してから(D6.5)';}else if(st.mv==='mot')return 'Motion 中。「移動」で停止してから(D6.5)';else if(st.mv)return 'この車両は移動を終えた。降ろすのは移動の途中で(D6.5)';
  if(X.u>tot*3/4+1e-9)return '車両が MP の 3/4 を超えて使った後は降りられない(D6.5)';if(X.u+q>tot+1e-9)return '降ろす MP が足りない('+rdNum(X.u)+'+'+q+' > '+tot+')';
  if(gs&&gs.some(function(e){return nmStOf(e).fired==='臨機';}))return 'この MPh に撃った部隊は降りられない(D6.5)';return '';}
window.mfRdUl=function(id,g){var V=rdAll().filter(function(x){return x&&x.veh&&x.vid===id;})[0];if(!V)return;var sd=rdSd(V);if(rdSide(sd))return;var L=rdOf(V).filter(function(e){return !g||e.grp===g;});if(!L.length)return;var w=rdUlWhy(V,L);if(w){btToast(w);return;}
  var X=rdVU(V),M=X.M,tot=rdV(V).mp||0,q=Math.ceil(tot/4-1e-9),pre=X.u>0?Math.ceil(X.u/(tot/4)-1e-9):0,vs=nmStOf(V),pf=(M?M.orig.st:vs).fired==='準備';try{nmBkSnap('下車');}catch(z){}
  if(M){M.extra=rdNum((M.extra||0)+q);if(rdLen()<2&&X.u===(M.ldx||0))M.ldx=(M.ldx||0)+q;M.uln=rdLen();if(!M.ulg)M.ulg=[];}else vs.mpu=rdNum(X.u+q);
  L.forEach(function(e){var st=nmStOf(e);if(M)M.ulg.push({e:e,rd:e.rd,st:deepCopy(st)});var pin=rdBad(e.grp).length;if(st.fired==='準備'||pf||pin)st.noLv=pin?'PIN・混乱した部隊は、降りたヘクスから出られない(D6.5)':'準備射撃をしたので、この MPh はこの Location から出られない(D6.5)';delete e.rd;st.mv=1;st.mfU=pre+1;rdPos(e,V);});rdSave();if(window.mfRmRe)try{if(MF_RM.h)mfRmRe();}catch(z){}
  btToast(L.map(function(e){return nmGrpLbl(e.grp);}).join('・')+' が降りた(車両 '+q+'MP、部隊は '+(pre+1)+'/4MF 使用)。続けて歩くなら部隊の「移動」で');};
/* 飛び降り(Bail Out): NMC と SW の dr。only=混乱・PIN のユニットだけ */
window.mfRdBo=function(g,only){var e=rdAll().filter(function(x){return x&&x.grp===g&&x.rd;})[0];if(!e)return;var sd=rdSd(e);var V=rdCar(e)||e,H={bd:String(e.boardId),col:e.col,row:e.row,lv:0};try{nmBkSnap('Bail Out');}catch(z){}
  if(only){var B=lkUnits(H,sd).filter(function(u){return u.lk.g===g&&(u.brk||u.pin);});if(B.length&&B.length<rdItems(g).length){lkMove(B,H,sd);g=B[0].lk.g;e=rdAll().filter(function(x){return x&&x.grp===g;})[0];if(!e)return;}}
  delete e.rd;rdPos(e,V);rdBoSet(e);rdSave();try{mfRmClose();}catch(z){}lkRun(function(){lkMc(H,sd,'NMC',0,{mv:g,bo:1});});btToast('Bail Out: NMC を受ける。車両は MP を使わない(D6.24)');};
function rdBoSet(e){var st=nmStOf(e);st.mv=1;st.noLv='Bail Out したフェイズはもう動けない(D6.24)';if(!rdItems(e.grp).every(function(u){return u.x.broken;}))st.fired=/^(dfph|afph)$/.test(rdPh())?'防御':'準備';if(rdItems(e.grp).some(function(u){return rdOwn(e.grp,u.pid).length;}))st.bo=1;}
/* ユニットの持ち物(SW・軽対戦車兵器・DC) */
function rdOwn(g,pid){return (nmSuCarry(g)[pid]||[]).map(function(c){var t=c.t==='sw'?swT(c.id):c.t==='lw'?LATW_DATA.filter(function(w){return w.id===c.id;})[0]:null;return {c:c,nm:c.t==='dc'?'DC':String((t||{}).lbl||c.id).replace(/\s*\(.*$/,''),x:c.t==='sw'?!!(t&&t.x&&t.x<99):true};});}
function rdDrop(g,c){if(c.t==='sw')nmSwGrpOut(g,c.uid);else if(c.t==='lw')nmSuLwDel(g,c.i);else nmSuDcDel(g,c.i);}
function rdNoMv(e){if(e.rd){btToast('乗車中です。車両を動かすか、先に降りてください');return true;}if(nmStOf(e).noLv){btToast(nmStOf(e).noLv);return true;}return false;}
function rdRow(t,b){return '<div class="umRow"><span class="umLb" style="font-size:13px;padding-left:6px">'+t+'</span><span class="umBs">'+b+'</span></div>';}
function rdB(t,f,red){return '<button class="umB" style="'+(red?'color:#ff7b72':'')+'" onclick="event.stopPropagation();'+f+'">'+t+'</button>';}
/* 部隊のメニュー */
function rdGRow(sd,e){var g=e.grp,h='',st=nmStOf(e);if(e.rd){var V=rdCar(e);if(!V)return '';var v=rdV(V),bad=rdBad(g).length,r=e.rd.k==='r',brk=rdBad(g,function(x){return x.broken;}).length;
    h+=rdRow('乗車中: '+esc(v.lbl||'')+' の'+rdLbl(e.rd.k)+(r&&bad?'<br><b style="color:#ff8a70">PIN・混乱: 飛び降りる(D6.23)</b>':''),rdB('降りる ¼MP',"mfRdUl('"+V.vid+"','"+g+"')")+(r?rdB('飛び降りる(Bail Out)',"mfRdBo('"+g+"')",1)+(bad&&bad<rdItems(g).length?rdB('PIN・混乱の '+bad+' 個だけ飛び降りる',"mfRdBo('"+g+"',1)",1):''):'')+(brk&&!r?rdB('車両の下へ潰走(D6.1)',"mfRdFx('"+g+"')"):'')+rdB('降ろす(直し)',"mfRdFx('"+g+"')"));}
  else{var L=nmSideList(sd).filter(function(V){return V&&V.veh&&rdHere(V,e)&&!(window.MF_FL&&MF_FL.of(e));}),b='';L.forEach(function(V){rdKinds(rdV(V),g).forEach(function(k){if(!rdWhy(V,g,k)&&!rdBad(g,function(x){return k==='r'&&(x.broken||x.pinned);}).length)b+=rdB(esc(rdV(V).lbl||'')+' の'+rdLbl(k),"mfRdFx('"+g+"','"+rdId(V)+"','"+k+"')");});});if(b)h+=rdRow('乗せる(配置・直し)<br><small style="color:#8899aa">MF を数えない。移動中は「移動」から</small>',b);}
  if(st.bo)h+=rdRow('Bail Out の SW の確認(D6.24)',rdB('dr を入れる',"mfRdPn('bo','"+g+"')"));if(e.sv)h+=rdRow('生存の判定(D6.9)',rdB('DR を入れる',"mfRdPn('sv')"));return h;}
window.mfRdFx=function(g,id,k){var e=rdAll().filter(function(x){return x&&x.grp===g&&!x.veh;})[0];if(!e)return;if(id){var V=rdAll().filter(function(x){return x&&x.vid===id;})[0];if(!V)return;var w=rdWhy(V,g,k);if(w){btToast(w);return;}e.rd={v:id,k:k};rdPos(e,V);}else delete e.rd;rdSave();try{mfRmRe();}catch(z){}};
/* 車両のメニュー・移動のパネル */
function rdVList(V){return rdOf(V).map(function(e){return {e:e,t:(e.rd.k==='r'?'上 ':'中 ')+nmGrpLbl(e.grp)+' '+(nmGrpText(e.grp)||''),bad:e.rd.k==='r'&&rdBad(e.grp).length};});}
function rdVRow(V,k){var L=rdVList(V),h='',st=nmStOf(V);if(L.length){var w=rdUlWhy(V),q=Math.ceil((rdV(V).mp||0)/4-1e-9);L.forEach(function(o){h+=rdRow(esc(o.t)+(o.bad?'<br><b style="color:#ff8a70">PIN・混乱: 飛び降りる(D6.23)</b>':''),rdB('降ろす '+q+'MP',"mfRdUl('"+V.vid+"','"+o.e.grp+"')")+(o.e.rd.k==='r'?rdB('飛び降りる',"mfRdBo('"+o.e.grp+"')",1):''));});if(L.length>1)h+=rdRow('1 スタックで全部',rdB('全部降ろす '+q+'MP',"mfRdUl('"+V.vid+"')"));if(w)h+='<div class="rmNote">'+w+'</div>';}
  if(st.mpu)h+='<div class="rmNote">この MPh に乗り降りで使った MP: '+st.mpu+'/'+(rdV(V).mp||0)+'</div>';if(V.tcrew)h+='<div class="rmNote">臨時の乗員: '+esc(V.tcrew.lbl)+'(A21.22)</div>';
  if(!st.aband&&rdHasCrew(V)){var a=rdAbWhy(V);h+=rdRow('乗員が車両を放棄(D5.41)'+(a?'<br><small style="color:#8899aa">'+a+'</small>':''),a?'':rdB('降りる(全 MF)',"mfRdAb('"+rdId(V)+"')",1));}return h;}
function rdHasCrew(V){if(V.capd)return !!(V.capd.by&&V.capd.by.k!=='drv');return vcpArm({v:rdV(V)});}
function rdAbWhy(V){var st=nmStOf(V);return rdOffPh()||(st.mv||st.mpu?'この Player Turn に動いた':st.fired?'この Player Turn に撃った':st.shock||st.uk?'ショック・UK':st.stun?'スタン':'');}
window.mfRdAb=function(id){var V=rdAll().filter(function(x){return x&&x.vid===id;})[0];if(!V)return;var sd=rdSd(V);if(rdSide(sd))return;var w=rdAbWhy(V);if(w){btToast(w);return;}try{nmBkSnap('放棄');}catch(z){}var e=rdCrewOut(V,sd,{mv:1,noLv:'車両を放棄した乗員は全 MF を使った(D5.41)'});if(!e)return;var st=nmStOf(V);st.aband=1;st.abT=rdTk();V.ce=false;delete V.tcrew;rdSave();try{mfRmRe();}catch(z){}
  var bk=rdOf(V).some(function(x){return rdBad(x.grp,function(y){return y.broken;}).length;});btToast('乗員 '+nmGrpText(e.grp)+' が車両の下へ。FFNAM で撃たれる(D5.43)'+(rdHt(rdV(V))&&!rdV(V).unarmored?'。MG を外して持つのは手で(D6.631)':'')+(bk?'。混乱した乗客は車両の下へ潰走する(D6.1)':''));};
/* 乗員のカウンターを車両のヘクスに置く: 車両乗員は 1-2-x(チャート)、臨時の乗員はその部隊 */
function rdCrewOut(V,sd,st){var v=rdV(V),by=V.capd?V.capd.by:V.tcrew,n=by&&by.nat||String(Array.isArray(v.nat)?v.nat[0]:v.nat||'').split('/')[0],kd=by&&by.k==='smc'?'smc':'mmc',lb=by&&by.lbl||((UNITS[n]&&UNITS[n].mmc||[]).filter(function(u){return /^1-2-\d.*乗員/.test(u.lbl);})[0]||{}).lbl;if(!lb){btToast('この国の車両乗員のカウンターがありません。手で置いてください');return null;}
  var g=nmGeFreeSlot();if(!g){btToast('空いている編成がありません');return null;}nmGeAddCore(g,n,kd,lb);nmGeSync(g);var e={boardId:V.boardId,col:V.col,row:V.row,st:st||{},grp:g};if(window.MF_FL)MF_FL.put(e,0);nmSideList(sd).push(e);return e;}
function rdVBar(M,B){var L=rdVList(M.eh),h='';if(!L.length||M.test||M.atk||M.chk)return '';var w=rdUlWhy(M.eh),q=Math.ceil((rdV(M.eh).mp||0)/4-1e-9);h+='<div class="mvH" style="color:#ffd24a">乗車: '+L.map(function(o){return esc(o.t);}).join(' / ')+'</div>';
  if(w)h+='<div class="mvH">'+w+'</div>';else{L.forEach(function(o){h+=B('🚶 '+esc(nmGrpLbl(o.e.grp))+' を降ろす '+q+'MP',"mfRdUl('"+M.eh.vid+"','"+o.e.grp+"')");});if(L.length>1)h+=B('🚶 1 スタックで全部降ろす '+q+'MP',"mfRdUl('"+M.eh.vid+"')");}
  L.forEach(function(o){if(o.e.rd.k==='r')h+=B('⤵ '+esc(nmGrpLbl(o.e.grp))+' が飛び降りる',"mfRdBo('"+o.e.grp+"')",o.bad?1:0,'NMC・SW の dr。MP は使わない(D6.24)');});return h;}
/* 上に乗ったまま入れない・出られない地形(D6.21)。vChkSync の前に呼ぶ */
function rdStep(M){if(!M||!M.veh||M.test||!rdOf(M.eh,'r').length)return false;var h=(S_LOS.route&&S_LOS.route.hexes)||[],n=h.length,L=h[n-1],P=h[n-2];if(n<2||L.vcaChange||L.onRoad||rdHere(L,P))return false;var bad=function(x){return x&&x.terrain&&(losBogTerrain(x.terrain)||/Orchard|Rubble|Water|River|Pond/i.test(x.terrain));};if(!bad(L)&&!bad(P))return false;
  LosRouteUndo();M.eh.boardId=P.boardId;M.eh.col=P.col;M.eh.row=P.row;if(P.vca!=null)M.eh.facing=P.vca;else if(n===2)M.eh.facing=M.orig.f;btToast('上に兵を乗せたまま、道路以外で林・果樹園・建物・瓦礫を通れません。先に飛び降りてください(D6.21)');rdTick();return true;}
function rdTca(V){if(!rdOf(V,'r').length)return false;btToast('砲塔を回すと Rider は飛び降りる。先に「飛び降りる」(D6.21)');return true;}
/* ---- 車両の撃破(D5.6・D6.9)と確認の小窓 ---- */
var RDP=null,RDC=[];
function rdDead(V,how,sd){var L=rdOf(V),v=rdV(V);if(how==='burn'){L.forEach(function(e){rdKill(e,rdItems(e.grp).map(function(u){return u.pid;}));});return L.length?'乗っていた部隊も除去(D5.6)':'';}
  L.forEach(function(e){delete e.rd;rdPos(e,V);var st=nmStOf(e);st.mv=1;st.noLv='生き残った部隊は残りの MF を全部使った(D5.6)';e.sv={cs:v.cs==null||v.cs==='null'?null:+v.cs,v:v.lbl||V.veh,p:rdItems(e.grp).map(function(u){return u.pid;})};});
  if(!nmStOf(V).aband&&rdHasCrew(V))RDC.push({V:deepCopy(V),sd:sd,cs:v.cs==null||v.cs==='null'?null:+v.cs,a:nmStOf(V).stun||nmStOf(V).shock||nmStOf(V).uk?1:0,f:!!(nmStOf(V).fired||nmStOf(V).mv)});
  if(L.length||RDC.length)setTimeout(function(){mfRdPn('sv');},60);return '';}
function rdKill(e,pids){var H={bd:String(e.boardId),col:e.col,row:e.row,lv:0},sd=rdSd(e),g=e.grp,U=lkUnits(H,sd).filter(function(u){return u.lk.g===g&&pids.indexOf(u.lk.pid)>=0;});U.forEach(function(u){rdOwn(g,u.lk.pid).reverse().forEach(function(o){rdDrop(g,o.c);});u.gone=true;});lkSync({lk:1},U);}
window.mfRdPn=function(k,g){RDP=k?{k:k,g:g}:null;rdPn();};
function rdPn(){var o=document.getElementById('mfRdP'),h='';if(RDP&&RDP.k==='bo')h=rdBoH();else if(RDP&&RDP.k==='sv')h=rdSvH();if(!h){RDP=null;if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='mfRdP';document.body.appendChild(o);}
  o.style.cssText='position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:9400;width:min(560px,94vw);max-height:70vh;overflow:auto;background:#141922;border:2px solid #3ca878;border-radius:14px;padding:12px;box-shadow:0 8px 28px #000c;font-family:AppFont,AppJP,monospace;color:#e8eef4;box-sizing:border-box';o.innerHTML='<style>#mfRdP .umB{font:inherit;font-weight:800;font-size:15px;min-width:38px;min-height:38px;padding:6px 9px;border-radius:9px;border:1px solid #4a5262;background:#2a313d;color:#e8eef4;cursor:pointer}</style>'+h;}
function rdHd(t,s){return '<div style="font-size:16px;font-weight:800;color:#7fd0a0">'+t+'</div><div style="font-size:12px;color:#aab4c0;margin:2px 0 8px">'+s+'</div>';}
function rdLn(l,b){return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 0;border-top:1px solid #2a313d"><span style="flex:1 1 150px;font-size:14px;font-weight:700">'+l+'</span><span style="display:flex;flex-wrap:wrap;gap:4px">'+b+'</span></div>';}
function rdBoH(){var e=rdAll().filter(function(x){return x&&x.grp===RDP.g&&x.st&&x.st.bo;})[0];if(!e)return '';var g=e.grp,h='',nt=0,ok=e.boOk||{};rdItems(g).forEach(function(u){rdOwn(g,u.pid).forEach(function(o){var key=o.c.uid||o.c.t+u.pid+'.'+o.c.i;if(ok[key]){h+=rdLn(esc(u.lbl)+' の '+esc(o.nm),'<span style="color:#7fd0a0">無事</span>');return;}nt++;
    h+=rdLn(esc(u.lbl)+' の '+esc(o.nm),u.x.broken?rdB('混乱したので除去',"mfRdSw('"+key+"',"+u.pid+",6)",1):[1,2,3,4,5,6].map(function(n){return rdB(String(n),"mfRdSw('"+key+"',"+u.pid+","+n+")",n>3);}).join('')+rdB('🎲',"mfRdSw('"+key+"',"+u.pid+",0)"));});});
  if(!nt){delete e.st.bo;delete e.st.boS;delete e.boOk;try{saveState();}catch(z){}if(!h)return '';}
  return rdHd('Bail Out: SW の確認(D6.24)','dr 1〜3 無事、4〜6 故障(X# の SW は除去)。部隊が混乱したら SW は除去')+h+'<div style="text-align:right;margin-top:8px">'+rdB(nt?'あとで':'閉じる','mfRdPn()')+'</div>';}
window.mfRdSw=function(key,pid,n){var e=rdAll().filter(function(x){return x&&x.grp===RDP.g;})[0];if(!e)return;var g=e.grp,u=rdItems(g).filter(function(x){return x.pid===pid;})[0],o=rdOwn(g,pid).filter(function(q){return (q.c.uid||q.c.t+pid+'.'+q.c.i)===key;})[0];if(!u||!o)return;n=n||1+Math.floor(Math.random()*6);var t;
  if(!u.x.broken&&n<=3){(e.boOk||(e.boOk={}))[key]=1;t='dr'+n+' 無事';}else if(u.x.broken||o.x){rdDrop(g,o.c);t=u.x.broken?'部隊が混乱: 除去':'dr'+n+' 除去(X#)';}else{rdDrop(g,o.c);(e.swMal||(e.swMal=[])).push({uid:o.c.uid,own:pid});t='dr'+n+' 故障';}
  try{logResult(function(){return {tabLbl:'Bail Out',text:u.lbl+' の '+o.nm+' '+t,color:'#c8a032',detail:null};});}catch(z){}try{nmGeSync(g);}catch(z){}rdSave();rdPn();btToast(o.nm+': '+t);};
function rdDrB(f){var b='';for(var i=2;i<=12;i++)b+=rdB(String(i),f+','+i+')');return b+rdB('🎲',f+',0)');}
function rdSvH(){var h='';RDC.forEach(function(c,i){h+=rdLn('乗員 '+esc(rdV(c.V).lbl||'')+'<br><small>'+(c.cs==null?'CS# をカウンターで確認':'CS'+c.cs+(c.a?'・ショック/スタン +1':'')+' → DR '+(c.cs-c.a)+' 以下')+'</small>',c.cs==null?rdCsB("mfRdCs('c',"+i):rdDrB("mfRdSv('c',"+i));});
  rdAll().forEach(function(e){if(!e||!e.sv)return;rdItems(e.grp).forEach(function(u){if(e.sv.p.indexOf(u.pid)<0)return;var a=u.x.broken?1:0;h+=rdLn(esc(u.lbl)+'<br><small>'+(e.sv.cs==null?'CS# をカウンターで確認':'CS'+e.sv.cs+(a?'・混乱 +1':'')+' → DR '+(e.sv.cs-a)+' 以下')+'</small>',e.sv.cs==null?rdCsB("mfRdCs('"+e.grp+"',"+u.pid):rdDrB("mfRdSv('"+e.grp+"',"+u.pid));});});
  if(!h)return '';return rdHd('生存の判定(D5.6・D6.9)','1 ユニットずつ DR。CS# 以下で生き残り、残骸の下に置く。外れたら SW と一緒に除去')+h+'<div style="text-align:right;margin-top:8px">'+rdB('あとで','mfRdPn()')+'</div>';}
function rdCsB(f){var b='';for(var i=2;i<=8;i++)b+=rdB('CS'+i,f+','+i+')');return b;}
window.mfRdCs=function(g,i,n){if(g==='c')RDC[i].cs=n;else{var e=rdAll().filter(function(x){return x&&x.grp===g&&x.sv;})[0];if(e)e.sv.cs=n;}rdPn();};
window.mfRdSv=function(g,i,dr){dr=dr||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);var t,nm;if(g==='c'){var c=RDC[i];if(!c)return;var ok=dr+c.a<=c.cs;nm='乗員 '+(rdV(c.V).lbl||'');RDC.splice(i,1);if(ok){var st={mv:1,noLv:'生き残った乗員は残りの MF を全部使った(D5.6)'};if(c.f)st.fired=/^(dfph|afph)$/.test(rdPh())?'防御':'準備';rdCrewOut(c.V,c.sd,st);if(window.MF_VCB)MF_VCB(c.sd,c.V);}t='DR'+dr+(ok?': 生き残った。残骸の下に置く':': 除去');}
  else{var e=rdAll().filter(function(x){return x&&x.grp===g&&x.sv;})[0],u=e&&rdItems(g).filter(function(x){return x.pid===i;})[0];if(!u)return;nm=u.lbl;var o2=dr+(u.x.broken?1:0)<=e.sv.cs;e.sv.p=e.sv.p.filter(function(p){return p!==i;});if(!e.sv.p.length)delete e.sv;if(!o2)rdKill(e,[i]);t='DR'+dr+(o2?': 生き残った':': 除去');}
  try{logResult(function(){return {tabLbl:'生存(CS)',text:nm+' '+t,color:'#c8a032',detail:null};});}catch(z){}rdSave();rdPn();btToast(nm+' '+t);};
/* ---- 描くたび: 乗っている部隊を車両の位置に合わせる。Bail Out の MC が済んだら SW の小窓 ---- */
function rdTick(){rdAll().forEach(function(e){if(!e)return;if(e.rd){var V=rdCar(e);if(!V)delete e.rd;else if(!rdHere(e,V)||window.MF_FL&&MF_FL.of(e))rdPos(e,V);}});
  if(!RDP&&!MC.open){var b=rdAll().filter(function(e){return e&&e.st&&e.st.bo&&!e.st.boS;})[0];if(b)setTimeout(function(){if(MC.open||RDP||!b.st||!b.st.bo||b.st.boS)return;b.st.boS=1;mfRdPn('bo',b.grp);},120);}}
(function(){var oK=window.mfMcClose;if(oK)window.mfMcClose=function(){var r=oK.apply(this,arguments);try{rdTick();}catch(e){}return r;};
  var oD=window.Draw;window.Draw=Draw=function(){try{rdTick();}catch(e){console.log('rd tick',e);}return oD.apply(this,arguments);};
  var oS=window.mfMvStart;window.mfMvStart=function(sd,eh){var r=oS.apply(this,arguments),M=MF_MVA();if(M&&eh&&M.eh===eh){M.um=nmStOf(eh).mfU||0;Draw();}return r;};
  var oE=window.mfMvEnd;window.mfMvEnd=function(){var M=MF_MVA(),u=M&&!M.veh&&!M.test&&M.um?rdUsed(M):0;var r=oE.apply(this,arguments);if(u&&!MF_MVA()){nmStOf(M.eh).mfU=u;try{saveState();}catch(e){}}return r;};
  var oV=window.mfVMvStart;window.mfVMvStart=function(sd,eh){var st=nmStOf(eh),v=nmAfv(eh.veh)||{};if(st.mpu&&v.mp!=null&&st.mpu>=v.mp-1e-9){btToast('この MPh の MP は乗り降りで使い切りました(D6.4・D6.5)');return;}var r=oV.apply(this,arguments),M=MF_MVA();if(M&&M.eh===eh&&st.mpu){M.extra=rdNum((M.extra||0)+st.mpu);M.ldx=st.mpu;Draw();}return r;};
  var oC=window.mfVCancel;window.mfVCancel=function(){var M=MF_MVA();if(M&&M.ulg)M.ulg.forEach(function(q){q.e.rd=q.rd;q.e.st=q.st;});return oC.apply(this,arguments);};
  var oU=window.mfMvUndo1;window.mfMvUndo1=function(){var M=MF_MVA();if(M&&M.uln&&rdLen()<=M.uln){btToast('ここで部隊を降ろしたので、1 ヘクスは戻せません。「取り消す」なら全部戻ります');return;}if(M&&M.ld){btToast('先に「乗るのをやめる」');return;}return oU.apply(this,arguments);};
  var oF=losCurrentUnitMF;window.losCurrentUnitMF=losCurrentUnitMF=function(){var M=null;try{M=MF_MVA();}catch(e){}if(M&&!M.veh&&M.um)return Math.max(0.01,rdMf(M.eh.grp)-M.um);return oF.apply(this,arguments);};})();
/* ---- 白兵戦の画面: 地図の乗車を引き継ぐ。Bail Out は地図にも ---- */
function rdCc(L,Vs){L.forEach(function(x){if(!x.lk)return;var e=rdAll().filter(function(q){return q&&q.grp===x.lk.g&&!q.veh;})[0],V=e&&e.rd&&Vs.filter(function(q){return q.e.vid===e.rd.v;})[0];if(V)x.rd={k:e.rd.k,V:V};});}
function rdCcBo(x){try{if(!x.lk)return;var e=rdAll().filter(function(q){return q&&q.grp===x.lk.g&&q.rd;})[0];if(!e)return;if(rdItems(e.grp).length>1){lkMove([x],x.lk.h,x.lk.sd);e=rdAll().filter(function(q){return q&&q.grp===x.lk.g;})[0];if(!e)return;}delete e.rd;if(rdOwn(e.grp,x.lk.pid).length){nmStOf(e).bo=1;}}catch(z){console.log('cc rd',z);}}
/* 射撃: BU の装甲ハーフトラックの中の部隊には別には当たらない(D6.61) */
function rdBu(g){var e=rdAll().filter(function(q){return q&&q.grp===g&&q.rd;})[0],V=e&&rdCar(e);return !!(V&&e.rd.k==='p'&&!rdV(V).unarmored&&!rdCarr(rdV(V))&&!V.ce);}
window.MF_RD={tick:rdTick,on:function(g){return rdAll().some(function(e){return e&&e.grp===g&&e.rd;});},of:rdOf,car:rdCar,mf:rdMf,noMv:rdNoMv,gRow:rdGRow,vRow:rdVRow,bar:rdBar,btns:rdBtns,vBar:rdVBar,step:rdStep,tca:rdTca,dead:rdDead,bu:rdBu,pend:function(){return RDC.length;},why:rdWhy,ulWhy:rdUlWhy,kinds:rdKinds};
