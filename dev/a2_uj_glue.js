/* ---------- v576(sample-ui41): ユニットのメニューから判定を始める(SK3 と同じ)。判定のユニットを地図の部隊につなぎ(lk={g:編成,pid})、結果をその場で部隊に書き戻す。
 * 状態の札: 狂乱(A15.4)・英雄(A15.2)・DM(A10.62)・隠蔽(A12)。それぞれの判定に効かせる。 */
var MF_ADV=null;
function isHr(x){return !!x&&(x.lbl||x.label)==='1-4-9';}
function anyHr(x){return isHr(x)||!!(x&&(x.hro||x.hero));}
function lkGrps(h,sd){try{return nmAllAt({boardId:h.bd,col:h.col,row:h.row},sd).filter(function(e){return e.grp&&!e.veh&&!e.gun;});}catch(e){return [];}}
function lkVehs(h,sd){try{return nmAllAt({boardId:h.bd,col:h.col,row:h.row},sd).filter(function(e){return !!e.veh;});}catch(e){return [];}}
function lkGet(l){var L=[];try{L=nmGeList(l.g).items||[];}catch(e){}for(var i=0;i<L.length;i++)if(L[i].pid===l.pid)return {x:L[i],i:i};return null;}
function lkSig(u){return [u.lbl,!!u.brk,!!u.pin,!!u.wnd,!!u.cx,!!u.dm,!!u.bsk,!!u.hro,!!u.conc,!!u.gone].join('|');}
function lkUnits(h,sd,id0){var U=[],id=id0||0;lkGrps(h,sd).forEach(function(e){var d=nmGeList(e.grp);(d.items||[]).forEach(function(x){if(x.kind!=='mmc'&&x.kind!=='smc')return;
  var u={pid:++id,kind:x.kind,lbl:x.label,nat:x.nat||d.nat,brk:!!x.broken,pin:!!x.pinned,wnd:!!x.wounded,cx:!!x.cx,dm:!!x.dm,bsk:!!x.berserk,hro:!!x.hero,conc:!!x.conc,by:null,log:[],lk:{g:e.grp,pid:x.pid,h:h,sd:sd}};u._s=lkSig(u);U.push(u);});});return U;}
/* 判定の画面を描くたびに、変わったユニットだけ部隊に書く */
function lkSync(G,U){if(!G||!G.lk||!U)return;var ch={},el=[];U.forEach(function(u){if(!u.lk)return;var s=lkSig(u);if(s===u._s)return;u._s=s;var q=lkGet(u.lk);if(!q){u.lk=null;return;}
    if(!G._bk){G._bk=1;try{nmBkSnap('判定の結果');}catch(e){}}var g=u.lk.g;ch[g]=1;
    if(u.gone){var ow=[];try{var d=nmGeList(g);(d.sw||[]).forEach(function(id){if(d.own[id]===u.lk.pid){var t=nmGeSwBase(id);ow.push((t&&t.lbl)||id);}});}catch(e){}
      var lk=u.lk;u.lk=null;try{nmGeDelCore(g,q.i);}catch(e){console.log('lkDel',e);}if(ow.length)el.push(u.lbl+' の SW('+ow.join('・')+')');lkEmpty(lk);return;}
    var x=q.x;x.label=u.lbl;x.broken=!!u.brk;x.pinned=!!u.pin;x.wounded=!!u.wnd;x.cx=!!u.cx;x.dm=!!(u.dm&&u.brk);x.berserk=!!u.bsk;x.hero=!!u.hro;x.conc=!!u.conc;});
  var K=Object.keys(ch);if(!K.length)return;K.forEach(function(g){try{var ga=nmGeActive(g);if(ga)fgRecomputeFromPicker(ga);}catch(e){}try{nmGeSync(g);}catch(e){}});
  try{saveState();}catch(e){}rtDraw();if(el.length)try{btToast(el.join('・')+' も一緒に外しました。ヘクスに残す時(A4.41)は「編成」で置き直してください');}catch(e){}}
function lkEmpty(lk){var d=nmGeList(lk.g);if((d.items||[]).length||(d.sw||[]).length)return;var L=lk.sd==='f'?S_LOS.friendHexes:S_LOS.enemyHexes;for(var i=(L||[]).length-1;i>=0;i--)if(L[i]&&L[i].grp===lk.g&&!L[i].veh&&!L[i].gun)L.splice(i,1);}
/* 状態の札の決まり: 狂乱・英雄・隠蔽 */
function lkTag(x,k,on){ /* x=部隊の item。返り値=断る理由 */
  if(k==='brk'&&on){if(x.berserk)return '狂乱のユニットは混乱しません(A15.42)';if(x.hero||x.label==='1-4-9')return '英雄は混乱しません。失敗したら負傷にします(A15.2)';x.broken=true;x.pinned=false;x.dm=true;x.conc=false;}
  else if(k==='brk'){x.broken=false;x.dm=false;}
  else if(k==='dm'){x.dm=on;}
  else if(k==='cx'){if(on&&x.berserk)return '狂乱のユニットに CX は付きません(A15.42)';x.cx=on;}
  else if(k==='bsk'){if(on&&(x.hero||x.label==='1-4-9'))return '英雄は狂乱になりません(A15.2)';x.berserk=on;if(on){x.broken=false;x.pinned=false;x.dm=false;x.cx=false;x.conc=false;}}
  else if(k==='hro'){x.hero=on;if(on){x.broken=false;x.dm=false;x.pinned=false;x.berserk=false;}}
  else if(k==='conc'){if(on&&x.broken)return '混乱したユニットは隠蔽(?)を持てません(A12.14)';if(on&&x.berserk)return '狂乱のユニットは隠蔽(?)を持てません(A15.42)';x.conc=on;}
  return null;}
window.mfLkTag=function(g,i,k){var x=(nmGeList(g).items||[])[i];if(!x)return;var F={brk:'broken',dm:'dm',cx:'cx',bsk:'berserk',hro:'hero',conc:'conc'}[k],r=lkTag(x,k,!x[F]);if(r){btToast(r);return;}try{var ga=nmGeActive(g);if(ga)fgRecomputeFromPicker(ga);}catch(e){}nmStSave(g);};
window.mfLkHero=function(g){var d=nmGeList(g);try{nmBkSnap('英雄を足す');nmGeAddCore(g,d.nat,'smc','1-4-9');nmStSave(g);btToast('英雄 1-4-9 を同じ部隊に足しました(A15.21)');}catch(e){console.log('lkHero',e);}};
/* ---- 狂乱・英雄を士気チェックに ---- */
function mgFix(x,R){if(!R)return R;var bad=/^(brk|auto|casOnly|autoElim)$/.test(R.st);if(x.bsk||(x.kind==='smc'&&anyHr(x))){R.ef=false;if(R.st==='pin'){R.st='ok';}else if(R.st==='ptcPin')R.st='ptcOk';else if(bad)R.st=x.bsk?'bskCas':(x.wnd?'hrElim':'hrWnd');}return R;}
var MG_ST={bskCas:['狂乱: 混乱せず損耗(A15.42)','#cc8800'],hrWnd:['英雄: 失敗 → 負傷(A15.2)','#cc8800'],hrElim:['負傷した英雄: 失敗 → 除去(A15.2)','#aa0000'],na:['受けない','#8899aa']};
function mgST(st,ef){var q=MG_ST[st];return q?{t:q[0],c:q[1],i:''}:MSTAT(st,ef);}
/* ---- 地形の −1(回復、A10.61): 林・建物 ---- */
function lkCover(h){try{return !!ASLFULL_RT_API.cover({bd:h.bd,col:h.col,row:h.row,lv:0});}catch(e){return false;}}
function lkRun(f){try{mfRmClose();}catch(e){}f();}
function lkOpp(sd){return sd==='f'?'e':'f';}
function lkMc(h,sd,type,fire){var U=lkUnits(h,sd);if(!U.length)return false;var nat=U[0].nat;mfMcOpen({nat:nat,type:type||null,ptc:type==='PTC'});MCG.units=U;MCG.lk={h:h,sd:sd};MCG.step=2;MCG.sel=null;
  if(fire)U.forEach(function(u){u.conc=false;}); /* A12.14: IFT で PTC 以上の結果を受けた ? は外れる(撃った側の LOS の中) */
  if(type)mfMgSet('type',type);else mcDraw();return true;}
window.mfMcFromB=function(type){var h=hexOfPx(S_LOS.pxB);if(!h)return;if(!CT()[hk(h)]){var sa=hexOfPx(S_LOS.pxA),sd=null;['f','e'].forEach(function(s){if(!sd&&lkGrps(h,s).length&&!(sa&&lkGrps(sa,s).length))sd=s;});if(!sd)sd=lkGrps(h,'f').length?'f':'e';if(lkMc(h,sd,type,true))return;}
  var sb=stackAt(h);mfMcOpen({nat:sb&&sb.nat,type:type,hex:h,ptc:type==='PTC'});};
window.mfMgAgain=function(){MCG.units=MCG.units.filter(function(u){return !u.gone;});MCG.units.forEach(function(u){u.res=null;u.done=false;u.log=[];u.brokeNow=false;});MCG.ll=[];MCG.type=null;MCG.ptc=false;MCG.sel=null;mcDraw();};
function lkRally(h,sd){var U=lkUnits(h,sd);if(!U.length)return;RYG=null;ryInit(U[0].nat);mfRyOpen('rally');RYG.units=U;RYG.lk={h:h,sd:sd};RYG.step=2;RYG.terr=lkCover(h);RYG.sel=(ryNext()||U[0]).pid;ryDraw();}
function lkCC(h,sd,kind){var od=lkOpp(sd),A,D=[];if(kind==='va'){var v=lkVehs(h,sd)[0];if(!v)return;D=lkUnits(h,od,100);if(!D.length)return;A=[];}
  else{A=lkUnits(h,sd,0);D=kind==='inf'?lkUnits(h,od,100):[];}
  CCG=null;ccInit(kind);var nO=D.length?D[0].nat:null,vo=lkVehs(h,od)[0],vs=lkVehs(h,sd)[0],vNat=function(e){var q=afvOf(e.veh),n=q&&q.nat;if(Array.isArray(n))n=n[0];n=n?String(n).split('/')[0]:null;return n&&mcNats().indexOf(n)>=0?n:null;};
  CCG.aNat=A.length?A[0].nat:(vs&&vNat(vs))||ccNat2(nO);CCG.dNat=nO||(vo&&vNat(vo))||ccNat2(CCG.aNat);if(kind==='veh')CCG.veh=vo&&vo.veh;if(kind==='va')CCG.veh=vs&&vs.veh;
  CCG.lk={h:h,sd:sd};CCG.lkU={A:A,D:D};RY.open=true;RY.mode='cc';RY.miss=null;RY.moreOpen=false;mfCcGo();if(kind==='inf'&&ccGroups('A').length===1&&ccGroups('D').length===1)mfCcSimple();}
/* A15.46: 自分の Location の敵を全部除去した狂乱は統制に戻る */
function ccBskEnd(){var G=CCG;if(!G||G.kind!=='inf')return;['A','D'].forEach(function(s){var o=ccSide(ccOp(s));if(!o.length||o.some(function(x){return !x.gone;}))return;ccSide(s).forEach(function(x){if(x.bsk&&!x.gone){x.bsk=false;x.log.push('敵を全部除去: 狂乱が終わる(A15.46)');}});});}
var OCAP=window.ASLFULL_CAP20_DRM;window.ASLFULL_CAP20_DRM=function(c){return (OCAP?OCAP(c):0)+((c&&(!c.cc_mode||c.cc_mode==='inf')&&c.mfHero)||0);}; /* A15.24: 白兵戦も英雄 1 人ごとに −1 */
/* ---- 潰走: 地図の敵を全部置いて始める ---- */
function lkFoes(sd){var M={},skip=0;nmSideList(lkOpp(sd)).forEach(function(e){if(!e)return;var k=e.boardId+':'+e.col+':'+e.row,r={bd:String(e.boardId),col:e.col,row:e.row,lv:0,rng:4,intd:false,kind:'inf',lbl:null,fac:null},ok=false;
    if(e.veh){var v=afvOf(e.veh),st=e.st||{};if(!v)return;r.kind='veh';r.lbl=v.lbl;r.rng=16;r.tur=!!v.turretType;r.fac=(e.tca!=null&&v.turretType)?e.tca:e.facing;r.intd=!(st.stun||st.shock||st.uk||st.recall);ok=true;}
    else if(e.gun){var gn=gunOf(e.gun),s2=e.st||{};r.kind='gun';r.lbl=gn&&gn.lbl;r.rng=16;r.fac=e.facing!=null?e.facing:null;r.intd=!(s2.brk||s2.pin||s2.mal);ok=true;}
    else if(e.grp){var d=nmGeList(e.grp),its=(d.items||[]).filter(function(x){return x.kind==='mmc'||x.kind==='smc';}),kn=its.filter(function(x){return !x.conc;});if(!its.length)return;if(!kn.length){skip++;return;} /* A10.533: Known の敵だけ */
      ok=true;var go=kn.filter(function(x){return x.kind==='mmc'&&!x.broken&&!x.pinned&&!x.cx&&!x.berserk;}),rg=0;go.forEach(function(x){var u=uData(x.nat||d.nat,x.label,'mmc');if(u&&(u.rng||0)>=rg){rg=u.rng||0;r.lbl=x.label;}});
      if(go.length)(d.sw||[]).forEach(function(id){if(d.own[id]!=null&&!go.some(function(x){return x.pid===d.own[id];}))return;var t=null;try{t=nmGeSwBase(id);}catch(x){}if(!t||/^(dc|ft|atr|piat|bzk|psk|pf)/i.test(t.id))return;var m=String(t.lbl).match(/(\d+)-(\d+)\s*$/);if(m&&+m[2]>rg){rg=Math.min(16,+m[2]);r.lbl=t.lbl;r.kind='sw';}});
      r.intd=!!go.length;r.rng=rg||4;if(!r.lbl)r.lbl=kn[0].label;}
    if(!ok)return;var o=M[k];if(!o||(!o.intd&&r.intd)||(o.intd===r.intd&&o.rng<r.rng))M[k]=r;});
  return {E:Object.keys(M).map(function(k){return M[k];}),skip:skip};}
function lkRout(h,sd){var U=lkUnits(h,sd),B=U.filter(function(u){return u.brk;});if(!B.length)return;var fo=lkFoes(sd);mfRtStart();RT.nat=B[0].nat;RT.E=fo.E;RT.lk={h:h,sd:sd,B:B,L:U.filter(function(u){return u.kind==='smc'&&!isHr(u)&&!u.brk&&!u.pin&&!u.bsk;}),k:0,I:{},on:{}};
  B.forEach(function(u){RT.lk.on[u.pid]=true;});RT.wnd=B.some(function(u){return u.wnd;});RT.u=B[0].lbl;RT.uWnd=B[0].wnd;MF_RT_TAP(h.bd,h.col,h.row);if(fo.skip)try{btToast('隠蔽(?)の敵 '+fo.skip+' か所は数えていません(A10.533 Known の敵だけ)。姿を見せるなら敵のヘクスをタップして足してください');}catch(e){}}
function lkLoadU(k){var K=RT.lk;K.I[K.B[K.k].pid]=RT.I;K.k=k;var u=K.B[k];RT.I=K.I[u.pid]||{res:[],hin:{}};RT.u=u.lbl;RT.uWnd=!!u.wnd;}
window.mfRtLkU=function(k){lkLoadU(k);ryDraw();};
window.mfRtLkOn=function(pid){var K=RT.lk;K.on[pid]=!K.on[pid];ryDraw();rtBanner();};
window.mfRtWd=function(v){var K=RT.lk,u=K.B[K.k];v=ryRoll(v);RT.I.wd=v+(u.wnd?1:0);ryDraw();};
function lkRtSt(u){var K=RT.lk,cur=K.B[K.k],I=cur===u?RT.I:(K.I[u.pid]||{res:[],hin:{}}),P=RT.pick;if(!P)return {t:'行き先を選ぶ'};var S0=RT.I;RT.I=I;var L=rtLegs();RT.I=S0;var R=I.res,la=R[R.length-1];
  if(la&&(la.st==='elim'||la.after===null))return {ok:true,gone:true,t:'除去',ldrGone:la.ldrGone};
  if(la&&la.st==='cas'&&u.kind==='smc'){if(I.wd==null)return {wd:true,t:'負傷判定が残っている'};return I.wd>=5?{ok:true,gone:true,t:'負傷判定 '+I.wd+': 除去',ldrGone:la.ldrGone}:{ok:true,wnd:true,at:L[R.length-1].i,t:'負傷・'+L[R.length-1].nm+' で止まる',ldrGone:la.ldrGone};}
  if(la&&la.stop)return {ok:true,at:L[R.length-1].i,lbl:la.after,t:L[R.length-1].nm+' で止まる(PIN)',ldrGone:la.ldrGone};
  if(R.length<L.length)return {t:'阻止の NMC が残っている('+R.length+'/'+L.length+')'};
  return {ok:true,at:P.path.length-1,lbl:la?la.after:u.lbl,t:rtNm(P.to)+' へ',ldrGone:la&&la.ldrGone};}
function lkRtHTML(){var K=RT.lk;if(!K||!RT.pick)return '';var h=hd2('地図の部隊に反映','');K.B.forEach(function(u){if(u.gone)return;var q=lkRtSt(u);h+=it(esc(u.lbl),K.on[u.pid]?esc(q.t):'このヘクスに残す',bt(!!K.on[u.pid],'潰走する',"mfRtLkOn("+u.pid+")"));});
  var all=K.B.filter(function(u){return K.on[u.pid];}),ok=all.length&&all.every(function(u){return lkRtSt(u).ok;});
  return h+'<div class="rmIt ij2Roll" onclick="event.stopPropagation();mfRtCommit()" style="margin:10px 6px'+(ok?'':';opacity:.45')+'"><span class="rmTx" style="align-items:center"><span class="rmT">カウンターを動かす</span><span class="rmSub">'+(ok?'結果を部隊に入れて、行き先のヘクスへ動かします':'阻止の NMC を全部終えると動かせます')+'</span></span></div>';}
window.mfRtCommit=function(){var K=RT.lk,P=RT.pick;if(!K||!P)return;var all=K.B.filter(function(u){return K.on[u.pid];});if(!all.length){btToast('潰走するユニットを選んでください');return;}
  if(P.man&&!P.endOk){btToast('この経路の終わりでは止まれません(A10.51)');return;}var Q=all.map(function(u){return {u:u,q:lkRtSt(u)};}),bad=Q.filter(function(z){return !z.q.ok;})[0];if(bad){btToast(bad.u.lbl+': '+bad.q.t);mfRtInt();return;}
  try{nmBkSnap('潰走');}catch(e){}var ldr=RT.ldr?K.L.filter(function(l){return l.lbl===RT.ldr;})[0]:null,ldGone=Q.some(function(z){return z.q.ldrGone;}),to={},msg=[],far=null;
  Q.forEach(function(z){var u=z.u,q=z.q;if(q.gone){u.gone=true;msg.push(u.lbl+' 除去');return;}if(q.lbl)u.lbl=q.lbl;if(q.wnd)u.wnd=true;var H=P.path[q.at],k=rtKey(H);(to[k]=to[k]||{H:H,U:[]}).U.push(u);if(!far||q.at>far.at)far={at:q.at,k:k};msg.push(u.lbl+' → '+rtNm(H));});
  if(ldr){if(ldGone){ldr.gone=true;msg.push('指揮官 '+ldr.lbl+' 除去');}else if(far){to[far.k].U.push(ldr);msg.push(ldr.lbl+' → '+rtNm(to[far.k].H));}}
  var G={lk:K,_bk:1};lkSync(G,K.B.concat(K.L));Object.keys(to).forEach(function(k){lkMove(to[k].U.filter(function(u){return u.lk;}),to[k].H,K.sd);});
  try{saveState();}catch(e){}mfRtEnd();btToast('潰走: '+msg.join('・'));};
/* ユニットを別のヘクスへ。編成の全員なら部隊ごと、一部なら新しい編成に分けて動かす */
function lkMove(U,H,sd){var by={};U.forEach(function(u){(by[u.lk.g]=by[u.lk.g]||[]).push(u);});Object.keys(by).forEach(function(g){var L=by[g],d=nmGeList(g),eh=nmSideList(sd).filter(function(e){return e&&e.grp===g&&!e.veh&&!e.gun;})[0];if(!eh)return;
    if((d.items||[]).length<=L.length){eh.boardId=H.bd;eh.col=H.col;eh.row=H.row;return;}
    var nk=nmGeFreeSlot();if(!nk){btToast('空いている編成がありません');return;}try{nmGrpTagFreeze(d.nat);var TM=nmGrpTagMap(),t0=(TM.t[g]||'A').replace(/\+$/,'');TM.t[g]=t0+'1';TM.t[nk]=t0+'2';}catch(e){}
    L.forEach(function(u){var y=nmGeMoveUnit(g,u.lk.pid,nk,d.nat);if(y)u.lk={g:nk,pid:y.pid,h:H,sd:sd};});nmSideList(sd).push({boardId:H.bd,col:H.col,row:H.row,st:{},grp:nk});nmGeSync(g);nmGeSync(nk);});}
/* ---- 突撃(前進、A4.7): 隣のヘクスをタップ ---- */
function advNb(h){var c=losColRowToGlobalCanon(h.bd,h.col,h.row),o={},r=LOS_GEO_HEX_W*1.0;if(!c)return [];for(var a=0;a<360;a+=10){var i=null;try{i=losHexIdentityAtGlobal(Math.round(c.x+Math.cos(a*Math.PI/180)*r),Math.round(c.y+Math.sin(a*Math.PI/180)*r));}catch(e){}if(!i)continue;var n={bd:String(i.boardId),col:i.col,row:i.row},k=rtKey(n);if(o[k]||k===rtKey(h))continue;try{if(ASLFULL_RT_API.adj(h,n))o[k]=n;}catch(e){}}return Object.keys(o).map(function(k){return o[k];});}
function advWhy(eh){var d=nmGeList(eh.grp),st=eh.st||{},w=[];(d.items||[]).forEach(function(x){if(x.broken)w.push(x.label+' 混乱');else if(x.pinned)w.push(x.label+' PIN');else if(x.berserk)w.push(x.label+' 狂乱(A15.431)');});return w;}
function lkAdv(h,sd,eh){var w=advWhy(eh);if(w.length){btToast('突撃できません: '+w.join('・')+'。動けるユニットだけなら「分割」してから');return;}MF_ADV={h:h,sd:sd,eh:eh,nb:advNb(h)};rtDraw();advBar();}
function advBar(){var b=document.getElementById('mfAdvB');if(!MF_ADV){if(b)b.remove();return;}if(!b){b=document.createElement('div');b.id='mfAdvB';b.onclick=function(e){e.stopPropagation();};document.body.appendChild(b);}
  b.innerHTML='<div class="rtRow"><b style="flex:1;color:#ffd24a">突撃(前進): 隣のヘクスをタップ</b><button class="umB" onclick="event.stopPropagation();mfAdvX()">中止</button></div><div style="font-size:12px;color:#8899aa;line-height:1.5">入るのに MF を全部使う地形は CX になる(CX なら入れない、A4.72)。階の上り下りも前進(A4.7)</div>';}
window.mfAdvX=function(){MF_ADV=null;advBar();rtDraw();};
function advTap(H){var M=MF_ADV,n={bd:String(H.boardId),col:H.col,row:H.row};if(!M.nb.some(function(q){return rtKey(q)===rtKey(n);})){btToast('隣のヘクスをタップしてください');return;}
  try{nmBkSnap('突撃');}catch(e){}M.eh.boardId=H.boardId;M.eh.col=H.col;M.eh.row=H.row;MF_ADV=null;advBar();try{saveState();}catch(e){}rtDraw();var od=lkOpp(M.sd),foe=lkGrps(n,od),fv=lkVehs(n,od),cc=(nmGeList(M.eh.grp).items||[]).some(function(x){return x.conc;}),opn=false;try{opn=!!ASLFULL_RT_API.open(n);}catch(e){}
  if(foe.length||fv.length){btToast('敵のヘクスに入りました: 白兵戦'+(cc||lkCover(n)?'(不意打ちの判定あり、A11.4)':''));lkCC(n,M.sd,foe.length?'inf':'veh');if(CCG&&CCG.kind==='inf'&&(cc||lkCover(n)||CCG.D.some(function(x){return x.conc;})))mfCcAmb('on',true);return;}
  btToast('突撃: '+rtNm(n)+(cc&&opn?'　開けた所: 統制の敵の LOS・16 ヘクス以内なら隠蔽(?)を外す(A12.14)':''));}
(function(){var C0=window.LosMapClick;window.LosMapClick=function(ev){if(MF_ADV){var H=null;try{H=losHexAtClient(ev.clientX,ev.clientY);}catch(e){}if(H)advTap(H);return;}return C0.apply(this,arguments);};
  var W0=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=W0.apply(this,arguments);if(MF_ADV)try{MF_ADV.nb.forEach(function(n){h+=rtPoly(n,dl,'fill="rgba(80,210,110,0.30)" stroke="#5fe08a" stroke-width="4"');});}catch(e){}return h;};})();
/* ---- ユニットのメニューに出す項目 ---- */
window.mfUjList=function(o,k){var eh=o.eh,sd=o.sd,h={bd:String(eh.boardId),col:eh.col,row:eh.row},d=nmGeList(eh.grp),its=(d.items||[]).filter(function(x){return x.kind==='mmc'||x.kind==='smc';}),L=[],od=lkOpp(sd);if(!its.length)return L;
  var all=lkUnits(h,sd),br=all.filter(function(u){return u.brk;}),foe=lkGrps(h,od),fv=lkVehs(h,od),mv=lkVehs(h,sd),ph=S.turn&&S.turn.phase,go=its.filter(function(x){return !x.broken;});
  var first=true;try{first=(window.MF_RM.u||[]).filter(function(q){return q.sd===sd;})[0]===o;}catch(e){}
  if(first){if(br.length){L.push(['mark','回復(混乱 '+br.length+')','同じヘクスの混乱したユニット。指揮官の回復・自己回復をダイスで'+(ph&&ph!=='rph'?'(今は RPh ではない)':''),'rally']);}
    L.push(['mark','士気チェック(MC・PTC)','このヘクスの部隊で判定(指揮官が先)。結果はそのまま状態に入る','mc']);
    if(br.length)L.push(foe.length?['route','潰走','敵と同じヘクス(Melee)では潰走しない。混乱したユニットは撤退(A11.16)',null]:['route','潰走(混乱 '+br.length+')','地図の敵から行き先と阻止を出す。阻止の NMC の後にカウンターを動かす','rout']);
    if(foe.length)L.push(['fire','白兵戦','このヘクスに敵がいる。両方が同時に攻撃(不意打ちは A11.4)','cc']);
    if(fv.length&&go.length)L.push(['fire','白兵戦(車両を攻撃)','このヘクスの敵の車両を攻撃(A11.5)','ccv']);
    if(mv.length&&foe.length)L.push(['fire','白兵戦(車両が攻撃)','このヘクスの自分の車両が歩兵を攻撃(A11.62)','ccva']);}
  if(!br.length||go.length)L.push(['route','突撃(前進)','APh に隣のヘクスへ(A4.7)。混乱・PIN・狂乱は不可。敵のヘクスへ入ると白兵戦','adv']);
  return L.map(function(q){return {ic:q[0],t:q[1],s:q[2],f:q[3]?"mfUj('"+q[3]+"',"+k+")":'',dis:!q[3]};});};
window.mfUjMore=function(o){var d=nmGeList(o.eh.grp),go=(d.items||[]).filter(function(x){return x.kind==='mmc'&&!x.broken&&!x.pinned;}),R=[];if(!go.length)return R;
  if(go.some(function(x){var u=uData(x.nat||d.nat,x.label,'mmc');return u&&(u.smk||0)>0;}))R.push(['smk','煙幕手榴弾']);
  if((nmSuDcList(o.eh.grp)||[]).length||(d.sw||[]).some(function(u){return /^dc/i.test(u);}))R.push(['dc','爆薬(DC)']);R.push(['pa','PAATC']);if((d.sw||[]).length)R.push(['repair','修理']);R.push(['recover','回収']);return R;};
window.mfUj=function(a,k){var o=(window.MF_RM.u||[])[k];if(!o)return;var eh=o.eh,sd=o.sd,h={bd:String(eh.boardId),col:eh.col,row:eh.row},d=nmGeList(eh.grp),nat=d.nat,go=(d.items||[]).filter(function(x){return x.kind==='mmc'&&!x.broken&&!x.pinned;}),L=(d.items||[]).filter(function(x){return x.kind==='smc'&&!x.broken&&!x.pinned&&!x.berserk&&x.label!=='1-4-9';})[0],cx=go.length&&go.every(function(x){return x.cx;});
  lkRun(function(){
    if(a==='mc')lkMc(h,sd);else if(a==='rally')lkRally(h,sd);else if(a==='rout')lkRout(h,sd);else if(a==='adv')lkAdv(h,sd,eh);
    else if(a==='cc')lkCC(h,sd,'inf');else if(a==='ccv')lkCC(h,sd,'veh');else if(a==='ccva')lkCC(h,sd,'va');
    else if(a==='smk'){SKG=null;mfSkOpen();mfSkSet('nat',nat);var s=go.filter(function(x){var u=uData(x.nat||nat,x.label,'mmc');return u&&(u.smk||0)>0;})[0];if(s){mfSkSet('u',s.label);if(s.cx)mfSkSet('cx',true);}}
    else if(a==='dc'){DCG=null;mfDcOpen();mfDcSet('nat',nat);if(go[0])mfDcSet('u',go[0].label);if(go[0]&&go[0].cx)mfDcSet('cx',true);if(L)mfDcSet('ldr',L.label);}
    else if(a==='pa'){PAG=null;mfCcOpen('pa');mfPaNat(nat);go.forEach(function(x){if(!x.berserk)mfPaPick(x.label,1);});if(L){mfPaSet('ldr',L.label);mfPaSet('ldrWnd',!!L.wounded);}} /* A15.42: 狂乱は PAATC を受けない */
    else if(a==='repair'){mfRyOpen('repair');RP.nat=nat;RP.kind=null;RP.id=null;var t=(d.sw||[])[0];if((d.sw||[]).length===1){try{t=nmGeSwBase(t).id;}catch(e){}mfRpPick('sw',t);}else ryDraw();}
    else if(a==='recover'){mfRyOpen('recover');RV.nat=nat;RV.kind=null;RV.id=null;mfRvCx(!!cx);}});};
/* ---- 射撃: 部隊の状態をスポット判定に入れる ---- */
function lkFireD(F,sa){var Q={};(sa&&sa.its||[]).forEach(function(x){var k=x.kind+'|'+x.label;(Q[k]=Q[k]||[]).push(x);});return (F.pickerItems||[]).map(function(p){return (Q[p.kind+'|'+p.label]||[]).shift()||null;});}
function lkUs0(i){var x=(IJ.stD||[])[i];return x?{pin:!!x.pinned,cx:!!x.cx,brk:!!x.broken,wnd:!!x.wounded,bsk:!!x.berserk,hro:!!x.hero}:{};}
function lkFireAdj(F){var ph=S.fireSub,I=[];F.grps.forEach(function(g){(g.pickerItems||[]).forEach(function(p){p.bskNo=false;if(p.bsk&&ph==='pfph'&&!p.broken){p.broken=true;p.bskNo=true;}if(!p.broken)I.push({p:p,g:g});});try{fgRecomputeFromPicker(g);}catch(e){}}); /* A15.432: 狂乱は PFPh に撃てない */
  F.mfNoCower=false;F.mfHeroN=0;var M=I.filter(function(z){return z.p.kind==='mmc';});
  I.forEach(function(z){var p=z.p;if(p.kind!=='smc'||p.bsk)return;if(p.label!=='1-4-9'){if(!p.hro)return;var u=uData(p.nat,p.label,'smc');if(((u&&u.cmd)||0)+(p.wounded?1:0)<0)return;} /* A15.21: 英雄の DRM と指揮修正は一緒に使えない。指揮修正がマイナスの指揮官は指揮修正を使う */
    var R=4,ow=Object.keys(z.g.swOwner||{}).filter(function(id){return z.g.swOwner[id]===p.pid&&(z.g.sw||[]).indexOf(id)>=0;});ow.forEach(function(id){var t=null;try{t=nmGeSwBase(id);}catch(e){}var m=t&&String(t.lbl).match(/(\d+)-(\d+)\s*$/);if(m)R=Math.max(R,+m[2]);});
    if((z.g.range||0)<=R)F.mfHeroN++;}); /* A15.24: Normal Range のとき、1 人ごとに −1 */
  if(M.length&&M.some(function(z){return z.p.bsk;})){F.ldr=0;F.ldrPresent=false;F.grps.forEach(function(g){g.ldrWith=false;});F.mfNoCower=M.every(function(z){return z.p.bsk;});}} /* A15.42: 指揮官の利益を受けない・畏縮しない */
function lkNm(lk){return lk.h.bd+losHexNameFromColRow(lk.h.col,lk.h.row)+' の部隊。結果はカウンターの状態に入ります';}
