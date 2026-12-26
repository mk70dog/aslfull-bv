/* ---------- v611(sample-ui76): Armored Assault(D9.31) ----------
   車両の「移動」の小窓から。M.aa=[{g,sd,o:取り消し用,cap,ro:道路ボーナスの上限,ex:[{n,mf,t}],dt:0|1(始めに +2)|2(途中 +1),am,off:離れた時の経路の長さ,min}]。
   歩兵の MF は車両が 1 ヘクス進むたびに歩兵の表で数え、経路のヘクスに aa[g]={c,ro,mn} で残す(1 ヘクス取り消しで一緒に戻る)。
   離れた後も数え続ける(AFV は、その歩兵がずっと一緒だった時より遠くへ行けない)。
   終わったら部隊に st.aa=車両の vid(一緒に止まった部隊。DFPh の +1)、st.mfU/st.mfC(使った MF と全 MF、残りは歩兵の「移動」で)。 */
var AAL=null,AAC=null;
function aaM(){var M=null;try{M=MF_MVA();}catch(e){}return M&&M.veh&&M.aa&&M.aa.length&&!M.test?M:null;}
function aaE(g){return rdAll().filter(function(e){return e&&e.grp===g&&!e.veh&&!e.gun;})[0]||null;}
function aaTyp(V){var v=rdV(V);if(!v.lbl&&!v.id||v.unarmored||V.off)return false;try{if(ASLFULL_IS_MOTO(V.veh)||ASLFULL_IS_CUPOLA(V.veh))return false;}catch(e){}return true;}
function aaRh(M){return (M===MF_MVA()&&S_LOS.route&&S_LOS.route.hexes)||M.aaH||[];}
/* その部隊が使った MF。to=経路の長さ(省略なら今まで) */
function aaU(M,q,to){var h=aaRh(M),n=to||h.length,u=0,i;for(i=1;i<n&&i<h.length;i++)if(h[i].aa&&h[i].aa[q.g])u+=h[i].aa[q.g].c;(q.ex||[]).forEach(function(x){if(x.n<=n)u+=x.mf;});return rdNum(u);}
function aaRo(M,q){return aaRh(M).slice(1).every(function(x){return !x.aa||!x.aa[q.g]||x.aa[q.g].ro;});}
function aaCap(g,dt){var S0={t:S_LOS.mfEntityType,s:S_LOS.mfSource,c:S.move&&S.move.mfCalc},r=0;try{var fg=losPrimaryFireGroup();if(fg&&fg.activeGroupSlot!==g)FgSelectGroupSlot(fg.id,g);S_LOS.mfEntityType='infantry';S_LOS.mfSource='group';if(S.move)S.move.mfCalc=Object.assign({troopClass:'reg',leader:false,pp:0,carrier:'mmc'},S0.c,{cx:false,doubleTime:!!dt,dtLate:dt===2,ldrDt:true});r=losStackMFDetails().mf||0;}catch(e){console.log('rf aaCap',e);}finally{S_LOS.mfEntityType=S0.t;S_LOS.mfSource=S0.s;if(S.move)S.move.mfCalc=S0.c;}return r;}
function aaBad(g){return rdItems(g).filter(function(u){return u.x.broken||u.x.pinned;});}
function aaHexNm(x){return x.boardId+losHexNameFromColRow(x.col,x.row);}
/* 一緒に動けるか。返り値=だめな理由 */
function aaWhy(M,e){var st=nmStOf(e),I=rdItems(e.grp);if(!I.some(function(u){return u.kind==='mmc'||u.kind==='smc';}))return '歩兵がいない';if(I.some(function(u){return u.x.broken;}))return '混乱している部隊がいる';if(I.some(function(u){return u.x.pinned;})||st.pin)return 'PIN の部隊がいる';
  if(st.mel)return '白兵戦(Melee)の中';if(st.fired)return '射撃した部隊(A3.3)';if(st.ti)return 'TI(A4.8)';if(st.noLv||st.mfU||st.mv)return 'この MPh にもう動いた';if(I.some(function(u){return u.x.berserk;}))return '狂乱の部隊(A15.43 の突進だけ)';if(I.some(function(u){return u.kind==='una';}))return '捕虜・非武装の部隊は手で';return '';}
function aaHere(M){return nmSideList(M.sd).filter(function(e){return e&&e.grp&&!e.veh&&!e.gun&&!e.rd&&rdHere(e,M.eh)&&!(window.MF_FL&&MF_FL.of(e));});}
function aaCan(M){return M&&M.veh&&!M.test&&rdLen()<2&&!M.orig.st.mpu&&(!M.orig.st.mv||M.orig.st.mv==='mot')&&aaTyp(M.eh);}
window.mfAaAdd=function(g){var M=MF_MVA();if(!aaCan(M)){btToast('一緒に動くのは、MPh の始めに車両の下にいる歩兵だけ。動く前に選びます(D9.31)');return;}if(rdSide(M.sd))return;var L=M.aa||(M.aa=[]),i=-1;L.forEach(function(q,j){if(q.g===g)i=j;});
  if(i>=0){aaBack(L[i]);L.splice(i,1);if(!L.length)M.aa=null;Draw();return;}var e=aaE(g),w=e?aaWhy(M,e):'部隊がいない';if(w){btToast(w+'ので Armored Assault はできません');return;}
  rdId(M.eh);L.push({g:g,sd:M.sd,o:{b:e.boardId,c:e.col,r:e.row,st:deepCopy(e.st||{})},cap:aaCap(g,0),ex:[],dt:0,am:0,off:0});AAL=M;Draw();btToast(nmGrpLbl(g)+' が車両と一緒に動きます(D9.31)。進むヘクスをタップ');};
function aaBack(q){var e=aaE(q.g);if(!e||!q.o)return;e.boardId=q.o.b;e.col=q.o.c;e.row=q.o.r;e.st=q.o.st;if(window.MF_FL)MF_FL.put(e,0);}
window.mfAaDt=function(i){var M=aaM(),q=M&&M.aa[i];if(!q)return;if(q.dt){if(q.dt===1&&rdLen()>1||q.dn&&aaU(M,q)>aaCap(q.g,0)+1e-9){btToast('急速歩の MF を使ったので外せません');return;}q.dt=0;q.cap=aaCap(q.g,0);Draw();return;}
  var I=rdItems(q.g);if(I.some(function(u){return u.x.cx;})){btToast('CX の部隊は急速歩移動できません(A4.51)');return;}if(I.some(function(u){return u.kind==='smc'&&u.x.wounded;})){btToast('負傷した SMC は急速歩移動できません(A17.2)');return;}if(q.am){btToast('Assault Movement とは一緒にできません(A4.61)');return;}
  q.dt=aaU(M,q)>0?2:1;q.dn=1;q.cap=aaCap(q.g,q.dt);Draw();btToast('急速歩移動: +'+(q.dt===1?2:1)+'MF、終わると CX(A4.5)');};
window.mfAaAm=function(i){var M=aaM(),q=M&&M.aa[i];if(!q)return;if(aaU(M,q)>0){btToast('Assault Movement は動く前に宣言します(A4.61)');return;}if(q.dt){btToast('急速歩とは一緒にできません(A4.61)');return;}q.am=q.am?0:1;Draw();};
/* 進まずに使う MF(煙幕手榴弾など) */
window.mfAaMf=function(i,d){var M=aaM(),q=M&&M.aa[i],n=rdLen();if(!q||q.off)return;if(d<0){for(var j=q.ex.length-1;j>=0;j--)if(q.ex[j].n===n&&!q.ex[j].t){q.ex.splice(j,1);break;}}else{if(aaU(M,q)+1>q.cap+1e-9){btToast('MF が足りません');return;}if(q.am&&aaU(M,q)+1>=q.cap-1e-9){btToast('Assault Movement は全部の MF を使えません(A4.61)');return;}q.ex.push({n:n,mf:1});}Draw();};
window.mfAaOff=function(i){var M=aaM(),q=M&&M.aa[i];if(!q)return;q.off=q.off?(q.off===rdLen()?0:q.off):rdLen();aaTick();try{saveState();}catch(e){}Draw();if(q.off)btToast(nmGrpLbl(q.g)+' はここで離れます。車両は、この部隊が一緒だった時に行ける所までしか進めません(D9.31)');};
/* 鉄条網から出る dr(B26.4) */
window.mfAaWr=function(i,n){var M=aaM(),q=M&&M.aa[i];if(!q||q.off)return;var dr=ryRoll(n||0),rest=q.cap-aaU(M,q),st=dr>rest+1e-9;q.ex.push({n:rdLen(),mf:Math.max(0,Math.min(dr,rest)),t:'w',dr:dr});if(st)q.off=rdLen();M.aaLk=rdLen();rdSave();btToast('鉄条網の dr '+dr+': '+(st?'引っかかった。この部隊も車両もここまで(B26.4・D9.31)':'下へ入った。一緒に進める'));};
function aaWr(M,q){var h=aaRh(M),n=h.length,L=h[n-1],e=aaE(q.g);if(!L||!wrAt(mnK(L)))return false;if(n<2&&!(e&&e.st&&e.st.wire==='on'))return false;return !q.ex.some(function(x){return x.t==='w'&&x.n===n;});}
/* 敵のいるヘクス(A4.14): 隠蔽していない、武装した敵 */
function aaFoe(M,b){return rdAll().some(function(e){if(!e||rdSd(e)===M.sd||!rdHere(e,b)||e.off)return false;if(e.veh)return !e.conc&&!nmStOf(e).aband;if(!e.grp||e.rd)return false;return rdItems(e.grp).some(function(u){return (u.kind==='mmc'||u.kind==='smc')&&!u.x.conc&&!u.x.disr;});});}
/* 車両が 1 ヘクス進む前に、歩兵の MF を数える(rtPushHex から)。{err} か {aa} */
function aaStep(o){var M=aaM();if(!M)return null;var R=S_LOS.route,n=R.hexes.length,last=R.hexes[n-1],out={},b={boardId:o.bd,col:o.col,row:o.row},k=0;
  for(;k<M.aa.length;k++){var q=M.aa[k],nm=nmGrpLbl(q.g),u=aaU(M,q);
    if(!q.off){var bad=aaBad(q.g),all=rdItems(q.g).length;if(!all||!aaE(q.g)||bad.length===all)q.off=n;else if(bad.length)return {err:nm+' に混乱・PIN のユニットがいます。先に「✂ 残す」で分けてください'};
      if(!q.off&&q.am&&u>0)return {err:nm+' は Assault Movement なので 1 ヘクスだけ(A4.61)。車両もここまで(D9.31)'};
      if(!q.off&&aaWr(M,q))return {err:nm+' は鉄条網の上。先に出る dr(B26.4)'};
      if(!q.off&&aaFoe(M,b))return {err:'敵のいるヘクスに歩兵は入れません(A4.14)。車両だけで進むなら、先に '+nm+' を「ここで離れる」'};}
    var ro=aaRo(M,q),S0={r:S_LOS.route,t:S_LOS.mfEntityType,e:S_LOS.routeError},c=null,er='';
    try{S_LOS.mfEntityType='infantry';AAC=99;S_LOS.route={hexes:[Object.assign({},last,{aa:null,moveCum:0,cum:0,roadOk:ro,floor:0,ent:null,pill:null})],totalCost:0};if(o.run()&&S_LOS.route.hexes.length>1)c=S_LOS.route.hexes[S_LOS.route.hexes.length-1];else er=S_LOS.routeError||'';}catch(e){console.log('rf aaStep',e);}finally{AAC=null;S_LOS.route=S0.r;S_LOS.mfEntityType=S0.t;S_LOS.routeError=S0.e;}
    if(!c)return {err:'歩兵('+nm+')が入れないヘクスです'+(er?': '+er:'')+'。AFV は一緒だった時に行ける所まで(D9.31)'};
    var cst=c.moveCum;if(n<2)try{var en=window.MF_ENC&&MF_ENC.at({bd:String(last.boardId),col:last.col,row:last.row,lv:0},nmGeList(q.g).nat);if(en)cst*=2;}catch(e){} /* A7.7 */
    var r2=ro&&c.roadOk,cap=q.cap+(r2?1:0),mn=0;if(u+cst>cap+1e-9){if(n<2&&!q.am&&!q.ex.length){mn=1;cst=q.cap;}else return {err:nm+' の MF が足りません('+rdNum(u+cst)+'/'+cap+'MF)。'+(q.off?'離れた後も、':'')+'AFV は一緒だった時に行ける所まで(D9.31)'};}
    if(q.am&&!q.off&&u+cst>=q.cap-1e-9)return {err:nm+' は Assault Movement では全部の MF を使えません(A4.61)'};
    out[q.g]={c:cst,ro:r2,mn:mn};}
  return {aa:out};}
/* 部隊の位置を車両に合わせる。車両の移動が終わっていたら記録する */
function aaTick(){var M=aaM();if(M){AAL=M;var h=S_LOS.route&&S_LOS.route.hexes;if(h&&h.length)M.aaH=h;h=M.aaH||[];M.aa.forEach(function(q){q.ex=q.ex.filter(function(x){return x.n<=h.length;});if(q.off>h.length)q.off=0;var e=aaE(q.g);if(!e)return;var P=q.off?h[q.off-1]:M.eh;if(!P)return;if(!rdHere(e,P)){e.boardId=P.boardId;e.col=P.col;e.row=P.row;if(window.MF_FL)MF_FL.put(e,0);}if(aaU(M,q,q.off||0)>0)nmStOf(e).mv=1;else if(q.o)e.st.mv=q.o.st.mv;});return;}
  M=AAL;if(!M||MF_MVA()===M)return;AAL=null;if(!M.aa||M.aaX)return;var H=M.aaH||[],V=M.eh,ch=0;M.aa.forEach(function(q){var e=aaE(q.g),u=aaU(M,q,q.off||0);if(!e||!(u>0))return;var st=nmStOf(e),n=q.off||H.length,L=H[n-1],mn=H.slice(1,n).some(function(x){return x.aa&&x.aa[q.g]&&x.aa[q.g].mn;}),w=q.ex.filter(function(x){return x.t==='w'&&x.n===n;})[0];ch=1;
    st.mv=1;st.mfU=u;st.mfC=q.cap;st.mfRk=aaRo(M,q)?1:0;if(q.am||mn||u>=q.cap+(st.mfRk?1:0)-1e-9)st.noLv=q.am?'Assault Movement を終えた(A4.61)':'MF を全部使った';if(!q.off&&rdHere(e,V))st.aa=V.vid;
    if(L&&wrAt(mnK(L))&&n>1)st.wire=w&&!q.off?'under':'on';else delete st.wire;
    if(q.dt||mn)rdItems(q.g).forEach(function(x){x.x.cx=true;if(mn)x.x.pinned=true;});});if(ch){try{M.aa.forEach(function(q){if(aaE(q.g))nmGeSync(q.g);});}catch(e){}try{saveState();}catch(e){}}}
/* ---- TEM(D9.31・D9.3) ---- */
function aaRide(g){var M=aaM();return !!(M&&M.aa.some(function(q){return q.g===g&&!q.off&&aaE(g);}));}
/* この Location で +1 を受ける部隊。all=全部がそう。動いている間は動いている部隊だけが目標(A8.1) */
function aaAt(h,sd){var o={A:[],R:[],all:false},M;if(!h||h.lv)return o;var F=lkGrps({bd:h.bd,col:h.col,row:h.row,lv:0},sd).filter(function(e){return !e.rd;}),V=lkVehs({bd:h.bd,col:h.col,row:h.row,lv:0},sd),lv=rdPh()==='mph'&&(M=aaM())&&M.sd===sd&&V.indexOf(M.eh)>=0;
  F.forEach(function(e){var ok=lv?aaRide(e.grp)&&aaTyp(M.eh):!!(e.st&&e.st.aa&&V.some(function(v){return v.vid===e.st.aa&&aaTyp(v)&&!rfMot(v);}));if(lv&&!ok&&!aaRide(e.grp)){o.N=(o.N||[]).concat(e.grp);return;}(ok?o.A:o.R).push(e.grp);});o.lv=!!lv;o.all=o.A.length>0&&!o.R.length;return o;}
function aaPart(h,sd){var o=aaAt(h,sd);return o.A.length&&o.R.length&&!acBase(h,sd)?o:null;}
/* 目標の歩兵が車両と一緒に動いている: FFNAM(宣言した Assault Movement は除く)、FFMO なし */
function aaTgt(){var M=aaM(),T=rfB();if(!M||!T||T.h.lv||T.sd!==M.sd||rdPh()!=='mph'||!rdHere(M.eh,{boardId:T.h.bd,col:T.h.col,row:T.h.row}))return null;var L=M.aa.filter(function(q){return aaRide(q.g);});return L.length?{am:L.every(function(q){return q.am;}),mv:rdLen()>1||L.some(function(q){return aaU(M,q)>0;})}:null;}
/* 結果を入れる部隊をしぼる: 動いていない部隊を除く */
function aaRc(h,sd){var o=aaAt(h,sd);return o.lv&&o.A.length?{cl:'f',v:null,xg:(o.N||[]).concat(o.R)}:null;}
/* ---- 小窓 ---- */
function aaBar(M,B){if(!M||M.test)return '';var h='',L=M.aa||[];if(aaCan(M)){var E=aaHere(M).filter(function(e){return !L.some(function(q){return q.g===e.grp;});});E.forEach(function(e){var w=aaWhy(M,e);if(!w)h+=B('🚶 '+esc(nmGrpLbl(e.grp))+' と一緒に進む',"mfAaAdd('"+e.grp+"')",0,'Armored Assault(D9.31)');});}
  if(!L.length)return h;h+='<div class="mvH" style="color:#ffd24a">Armored Assault: 歩兵に +1、FFMO なし・FFNAM あり</div>';
  L.forEach(function(q,i){var u=aaU(M,q),cap=q.cap+(aaRo(M,q)&&rdLen()>1?1:0),bad=q.off?[]:aaBad(q.g),all=rdItems(q.g).length;h+='<div class="mvH"><b style="color:#e8eef4">'+esc(nmGrpLbl(q.g))+'</b> '+(q.off?'離れた '+esc(aaHexNm(aaRh(M)[q.off-1]||M.eh))+'・'+aaU(M,q,q.off)+'MF<br>車両の限度 ':'')+u+'/'+cap+'MF'+(q.dt?'・急速歩':'')+(q.am?'・Assault Move':'')+'</div>';
    if(q.off){if(q.off===rdLen()&&bad.length<all&&!M.aaLk)h+=B('↩ 離れるのをやめる','mfAaOff('+i+')');return;}
    if(aaWr(M,q)&&(rdLen()>1||1))h+=B('🎲 鉄条網から出る dr','mfAaWr('+i+')',1,'出た目の MF(B26.4)。ここで終わるなら振らない');
    if(bad.length&&bad.length<all)h+=B('✂ 混乱・PIN の '+bad.length+' を残す','mfAaSpl('+i+')',1);
    var S=function(on,l,f){return '<button onclick="event.stopPropagation();'+f+'" class="vSeg'+(on?' vOn':'')+'">'+l+'</button>';};
    h+='<div class="vRow"><div class="vSegs">'+S(q.dt,'急速歩','mfAaDt('+i+')')+S(q.am,'Assault Move','mfAaAm('+i+')')+'</div></div><div class="vRow"><span class="mvH">煙幕などの MF</span><div class="vSegs">'+S(0,'−1','mfAaMf('+i+',-1)')+S(0,'＋1','mfAaMf('+i+',1)')+'</div></div>';
    if(rdLen()>1)h+=B('🚶 '+esc(nmGrpLbl(q.g))+' はここで離れる','mfAaOff('+i+')');else h+=B('✕ '+esc(nmGrpLbl(q.g))+' は一緒に行かない',"mfAaAdd('"+q.g+"')");});
  var e=M.eh,rv=rdLen()>1&&L.some(function(q){return !q.off;})?MF_RESGET(e.boardId,e.col,e.row,0):0;if(rv)h+=B('✸ 残留火力 '+rv+'FP の攻撃','mfAaRes()',0,'一緒の歩兵に(FFNAM、AFV の +1)');return h;}
/* 攻撃を受けている間: 歩兵の結果を手で入れる・地雷 */
function aaAtk(M,B){if(!M||!M.aa||M.test)return '';var h='',z=M.atk&&M.atk.mn;M.aa.forEach(function(q,i){if(q.off)return;if(z&&mnAp(z.k)!==null)h+=B('💥 '+esc(nmGrpLbl(q.g))+' に地雷の攻撃','mfAaMn('+i+')',!aaMnD(M,q),'一緒の歩兵にも(B28.41)'+(aaMnD(M,q)?'　✓ 判定した':''));
    rdItems(q.g).forEach(function(u,j){var S=function(on,l,f,c){return '<button onclick="event.stopPropagation();'+f+'" class="maB" style="'+(on?'background:'+c+';border-color:'+c:'')+'">'+l+'</button>';};h+='<div class="maRow"><span>'+esc(u.lbl)+'</span><span style="flex:1"></span>'+S(u.x.broken,'混乱','mfAaTog('+i+','+j+",'brk')",'#c0392b')+S(u.x.pinned,'PIN','mfAaTog('+i+','+j+",'pin')",'#d68910')+S(0,'除去','mfAaTog('+i+','+j+",'el')",'')+'</div>';});});return h?'<div class="mvH" style="color:#ffd24a;margin-top:6px">一緒に動いている歩兵</div>'+h:'';}
window.mfAaTog=function(i,j,k){var M=aaM(),q=M&&M.aa[i];if(!q)return;var x=(nmGeList(q.g).items||[])[j];if(!x)return;if(k==='el'){var one=nmGeList(q.g).items.length<=1,e=aaE(q.g);try{nmGeDelCore(q.g,j);}catch(z){console.log('rf aaEl',z);}if(one&&e){var L=nmSideList(M.sd),n=L.indexOf(e);if(n>=0)L.splice(n,1);q.off=rdLen();}}else if(k==='brk'){x.broken=!x.broken;if(x.broken)x.pinned=false;}else{x.pinned=!x.pinned;if(x.pinned)x.broken=false;}try{nmGeSync(q.g);}catch(z){}rdSave();};
window.mfAaSpl=function(i){var M=aaM(),q=M&&M.aa[i];if(!q||q.off)return;var e=aaE(q.g),d=nmGeList(q.g),bad=aaBad(q.g);if(!e||!bad.length||bad.length>=d.items.length)return;var nk=nmGeFreeSlot();if(!nk){btToast('空いている編成がありません');return;}try{nmGrpTagFreeze(d.nat);var T=nmGrpTagMap(),t0=(T.t[q.g]||'A').replace(/\+$/,'');T.t[q.g]=t0+'1';T.t[nk]=t0+'2';}catch(z){}
  bad.forEach(function(u){nmGeMoveUnit(q.g,u.pid,nk,d.nat);});var st=deepCopy(e.st||{});st.mv=1;st.mfU=aaU(M,q);st.mfC=q.cap;st.noLv='混乱・PIN になった(A7.8・A10.31)';var x={boardId:e.boardId,col:e.col,row:e.row,st:st,grp:nk};if(window.MF_FL)MF_FL.put(x,0);nmSideList(M.sd).push(x);if(q.dt)rdItems(nk).forEach(function(u){u.x.cx=true;});M.aaLk=rdLen();try{nmGeSync(nk);nmGeSync(q.g);}catch(z){}rdSave();btToast(nmGrpLbl(nk)+' をここに残しました');};
function aaMnK(M){var z=M.atk&&M.atk.mn;return z?z.k+z.w+rdLen():'';}
function aaMnD(M,q){if(MNG&&MNG.g===q.g&&!MNG.id&&(MNG.dr||!MNG.fp))q.mn=MNG.dr?aaMnK(M):q.mn;return !!q.mn&&q.mn===aaMnK(M);}
window.mfAaMn=function(i){var M=aaM(),q=M&&M.aa[i];if(!q)return;if(mnDone(M))M.atk.mnSk=1;if(!aaMnD(M,q))MNG=null;mfMnOpen('',q.g);};
function aaGate(M){if(!M||!M.aa||!M.atk||!M.atk.mn||M.atk.aaSk||mnAp(M.atk.mn.k)===null||M.aa.every(function(q){return q.off||aaMnD(M,q);}))return true;M.atk.aaSk=1;btToast('一緒の歩兵への地雷の攻撃をまだ振っていません。手で済ませた時は、もう一度押すと進みます');return false;}
/* 地雷原を出る時の攻撃で混乱・PIN になった部隊は出られない(B28.412) */
function aaOut(M){if(!M||!M.aa)return;M.aa.forEach(function(q,i){if(q.off)return;var b=aaBad(q.g).length,n=rdItems(q.g).length;if(!n||b===n)q.off=rdLen();else if(b)mfAaSpl(i);});}
window.mfAaRes=function(){var M=aaM();if(!M)return;var e=M.eh,v=MF_RESGET(e.boardId,e.col,e.row,0);if(!v)return;try{if(!M.atk)mfVAtk('start');}catch(x){}try{var g=losColRowToGlobalCanon(e.boardId,e.col,e.row);S_LOS.pxA={x:g.x,y:g.y};S_LOS.pxB={x:g.x,y:g.y};if(window.MF_FL)MF_FL.same(e,0);try{LosRunPixel();}catch(x){}mfIjOpen();mfIjStep2();mfIjPh('dff');mfIjFx('mode','RESID');mfIjRs('rfp',v);mfIjRs('ffmo',false);mfIjRs('ffnam',!M.aa.filter(function(q){return !q.off;}).every(function(q){return q.am;}));var L=S_LOS.route.hexes[rdLen()-1];mfIjRs('tb',!!(L&&L.tb));}catch(x){console.log('rf aaRes',x);btToast('残留火力の攻撃を開けません');}};
(function(){var T0=MF_RD.tick;MF_RD.tick=function(){var r=T0.apply(this,arguments);try{aaTick();}catch(e){console.log('rf aaTick',e);}return r;};
  var oD=window.Draw;window.Draw=Draw=function(){try{aaTick();}catch(e){console.log('rf aaTick',e);}return oD.apply(this,arguments);};
  var rs=function(M){M.aaX=1;(M.aa||[]).forEach(aaBack);if(AAL===M)AAL=null;};
  var oC=window.mfVCancel;window.mfVCancel=function(){var M=MF_MVA(),a=M&&M.aa&&!M.test,r;if(a&&M.aaLk){btToast('判定したので取り消せません。「ここで止まる」で終えてください');return;}r=oC.apply(this,arguments);if(a&&MF_MVA()!==M){rs(M);try{saveState();}catch(e){}Draw();}return r;};
  var oT=window.mfVTest;window.mfVTest=function(){var M=MF_MVA();if(M&&M.aa){if(M.aaLk){btToast('判定した後は試し移動にできません');return;}M.aa.forEach(aaBack);M.aa=null;AAL=null;}return oT.apply(this,arguments);};
  var oU=window.mfMvUndo1;window.mfMvUndo1=function(){var M=aaM();if(M&&M.aaLk&&rdLen()<=M.aaLk){btToast('判定したので戻せません');return;}return oU.apply(this,arguments);};
  var gl=window.MF_GPLOCK;window.MF_GPLOCK=function(bd,c,r,dbl){var M=aaM();if(M&&M.aaLk&&S_LOS.route){var i=-1;S_LOS.route.hexes.forEach(function(x,k){if(String(x.boardId)===String(bd)&&x.col===c&&x.row===r)i=k;});if(i>=0&&(dbl||i<M.aaLk)){btToast('判定したので戻せません');return true;}}return gl?gl.apply(this,arguments):false;};
  var oF=losCurrentUnitMF;window.losCurrentUnitMF=losCurrentUnitMF=function(){if(AAC!=null)return AAC;var M=null;try{M=MF_MVA();}catch(e){}if(M&&!M.veh&&M.um&&nmStOf(M.eh).mfC)return Math.max(0.01,nmStOf(M.eh).mfC-M.um);return oF.apply(this,arguments);};
  /* 離れた・一緒に止まった部隊の続きの移動 */
  var oS=window.mfMvStart;window.mfMvStart=function(sd,eh){var s=eh&&eh.st||{};if(s.mfC&&s.noLv){btToast(s.noLv+'ので、この MPh はもう動けません');return;}var r=oS.apply(this,arguments),M=MF_MVA();if(M&&M.eh===eh&&s.mfC&&!s.mfRk&&S_LOS.route&&S_LOS.route.hexes[0]){S_LOS.route.hexes[0].roadOk=false;}return r;};
  var oE=window.mfMvEnd;window.mfMvEnd=function(){var M=MF_MVA(),mv=M&&!M.veh&&!M.test&&rdLen()>1,r=oE.apply(this,arguments);if(mv&&!MF_MVA()&&M.eh.st&&M.eh.st.aa){delete M.eh.st.aa;try{saveState();}catch(e){}}return r;};})();
/* 残留火力(A=B の同じヘクス)の TEM: 動いている側、いなければどちらか(D9.3) */
function aaCov0(){var h=hexOfPx(S_LOS.pxB),M=null;try{M=MF_MVA();}catch(e){}if(!h||window.MF_FL&&MF_FL.cur('B'))return false;h={bd:String(h.bd),col:h.col,row:h.row,lv:0};return (M?[M.sd]:['f','e']).some(function(s){return lkGrps(h,s).some(function(e){return !e.rd;})&&acCov(h,s);});}
window.MF_AA={gate:aaGate,out:aaOut,cov0:aaCov0,cv:cvHex,step:aaStep,bar:aaBar,atk:aaAtk,ride:aaRide,at:aaAt,part:aaPart,tgt:aaTgt,rc:aaRc,m:aaM,on:function(){return !!aaM();},tgt2:function(){var M=aaM();return M&&M.aa.every(function(q){return q.off||q.am;})?1:0;}};
