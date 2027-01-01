/* ---------- v641(sample-ui106): 潰走の一覧(A10.5)と降伏(A20.21)・隠れた壕の守りの修正と公開(A12.33)・橋の上の瓦礫(B24.121) ----------
   一覧は RtPh の間、混乱した部隊の場所ごとに「潰走しなければならない・降伏する・除去」を計算する(潰走の画面と同じ rwPlan)。
   S.rlD={o:ターン,d:{'編成/pid':着いた所}} この RtPh に潰走した部隊。取り消しで元に戻れば所が合わないので、潰走していない扱いに戻る。作り方 dev/a2_build106.py */
var RLS={sig:'',t:0,q:[],rows:[],o:0,end:null};
function rlOn(){try{return nmModeNow()==='online'?frPl():nmModeNow()==='judge';}catch(e){return false;}}
function rlHk(h){return h.bd+':'+h.col+':'+h.row+':'+(h.lv||0);}
function rlSds(){var p=nmSuSide(smPhs(smOrd())),o=[p,lkOpp(p)];if(nmModeNow()==='online')o=o.filter(function(s){return s===nmSuSide(nmMyNatNow());});return o;} /* A10.5: 攻撃側から */
function rlDone(u,h){var D=S.rlD;return !!D&&D.o===smOrd()&&D.d[String(u.lk.g).replace(/^相手/,'')+'/'+u.lk.pid]===rlHk(h);}
/* 武装した、混乱していない、既知の敵(A10.5)。inf=歩兵の場所 */
function rlFoes(sd){var o=[];(nmSideList(lkOpp(sd))||[]).forEach(function(e){if(!e||e.off||e.hip||e.rd||e.wiped)return;var h=MF_FL.hOf(e);if(e.veh){var v=rdV(e),m=v.mg||{};if((e.st||{}).wk||!(v.ma||Object.keys(m).some(function(k){return k!=='bmgFixed'&&m[k];})))return;o.push({h:h,veh:1,t:v.lbl||e.veh});return;}
  if(e.grp){var L=(nmGeList(e.grp).items||[]).filter(function(x){return (x.kind==='mmc'||x.kind==='smc')&&!x.conc&&!x.msk&&!x.dmy;});if(!L.length)return;o.push({h:h,inf:1,ok:L.some(function(x){return !x.broken;}),t:L[0].label});}});return o;}
function rlAdj(a,b){try{return rlHk(a)!==rlHk(b)&&__v448().adjL(a,b);}catch(e){return false;}}
/* 場所ごとの部隊。潰走した・負傷・PIN で分ける */
function rlGrp(sd){var M={},o=[];(nmSideList(sd)||[]).forEach(function(e){if(!e||!e.grp||e.veh||e.gun||e.off||e.rd||e.wiped||nmOppTmp(e))return;var h=MF_FL.hOf(e),k=rlHk(h);if(M[k])return;M[k]=1;h={bd:String(h.bd),col:h.col,row:h.row,lv:h.lv||0};
  var by={};lkUnits(h,sd).forEach(function(u){if(!u.brk||window.MF_RD&&MF_RD.on(u.lk.g))return;var q=rlDone(u,h)?'r':u.pin?'p':u.wnd&&u.kind==='smc'?'w':'u';(by[q]=by[q]||[]).push(u);});Object.keys(by).forEach(function(q){o.push({h:h,sd:sd,q:q,U:by[q]});});});return o;}
function rlPlan(r){var h=Object.assign({},r.h),n=r.U[0].nat,f0=RT.mfu,R=null;if(h.lv===-1&&pbAt(h)){h.lv=0;h.pb=1;}h.cr=null;var cs=r.U.map(function(u){return crOf(enE(u.lk.g));});if(cs.every(function(x){return x!=null;}))h.cr=cs[0];h.en=h.pb||h.cr!=null||!(h.lv||0)&&r.U.every(function(u){return enIn(enE(u.lk.g));})?1:0;
  try{RT.mfu=0;window.MF_ENCRT=!!(window.MF_ENC&&MF_ENC.at(r.h,n));R=rwPlan(h,lkFoes(r.sd).E,{max:r.q==='w'?3:6,hin:[]});if(R&&h.pb){R.must=R.expo=false;if(pbFoe(h,r.sd)){R.dests=[];R.crawl=[];}}}finally{window.MF_ENCRT=false;RT.mfu=f0;}return R;}
function rlCalc(r){var F=rlFoes(r.sd),n=r.U[0].nat,c=MF_PW.opp(n),mel=F.some(function(f){return f.inf&&rlHk(f.h)===rlHk(r.h);}),A=F.filter(function(f){return (f.veh||f.ok)&&(rlAdj(r.h,f.h)||f.veh&&rlHk(f.h)===rlHk(r.h));});
  r.n=n;r.t=r.U.map(function(u){return u.lbl;}).join('・');r.st='';if(mel)return r; /* Melee の部隊は潰走しない */
  if(r.q==='r'||r.q==='p'){if(A.length){r.st='elim';r.why=(r.q==='p'?'PIN で動けない':'潰走を終えた')+'まま、武装した敵 '+A[0].t+' に隣接: 潰走の失敗で除去(A10.5'+(r.q==='p'?'・A10.53。PIN なので降伏もしない':'')+')';}return r;}
  var R=rlPlan(r);if(!R)return r;var C=MF_PW.captAdj(c,r.h),nv=r.U.map(function(u){return MF_PW.never(u.nat,u.lbl,u);}).filter(Boolean)[0]||'',dis=r.U.some(function(u){return u.dis;}),enc=!!(window.MF_ENC&&MF_ENC.at(r.h,n)),free=R.dests.some(function(d){return !d.inter.length;}),cr=dis?[]:R.crawl,must=A.length||R.expo||R.blaze;
  var w=A.length?'武装した敵 '+A[0].t+' に隣接':R.expo?'開豁地で、敵の LOS と Normal Range の中':'Blaze の中',way=free?'行ける所がある':R.dests.length?'阻止を受ける道'+(cr.length?'か匍匐':'')+'だけ':cr.length?'匍匐だけ':'';
  if(C.length&&!nv&&(dis||enc||!free)){r.st='sur';r.C=C;r.c=c;r.why=(dis?'壊乱':enc?'包囲されている':way?way:'行ける所がない')+'。隣の統制の敵 '+C.map(function(q){return q.x.label;}).slice(0,3).join('・')+' に降伏する(A20.21)';return r;}
  if(!must){if(r.U.some(function(u){return u.dm;})&&(free||R.dests.length||cr.length)&&!dis){r.st='may';r.why='DM なので潰走してよい(A10.5)';}return r;}
  if(!way){r.st='elim';r.why=w+'。行ける所がない'+(nv?'。降伏しない: '+nv:'')+'。潰走の失敗で除去(A10.5)';return r;}
  r.st='must';r.why=w+'。'+way+(nv&&C.length?'。降伏しない: '+nv:'');return r;}
function rlSig(){var D=S.rlD;return smOrd()+'|'+rdAll().map(function(e){return mnK(e)+(MF_FL.of(e)||0)+(e.hip?'h':'')+(e.grp?rdItems(e.grp).map(function(q){var x=q.x;return [x.label,x.broken?1:0,x.dm?1:0,x.pinned?1:0,x.conc?1:0,x.disr?1:0,x.wounded?1:0,x.berserk?1:0,x.fanatic?1:0,x.cx?1:0].join('');}).join():JSON.stringify(e.st||0)+e.facing);}).join(';')+'|'+(D&&D.o===smOrd()?JSON.stringify(D.d):'')+JSON.stringify(S_LOS.fireHexes||0)+JSON.stringify(S_LOS.smoke||0).length+JSON.stringify(S_LOS.mineHexes||0).length+JSON.stringify(MF_VC.st().v||0).length;}
function rlAlive(r){return r.U.every(function(u){return !u.lk||lkGet(u.lk);})&&lkUnits(r.h,r.sd).some(function(u){return u.brk&&r.U.some(function(z){return z.lk&&z.lk.g===u.lk.g&&z.lk.pid===u.lk.pid;});});}
function rlNeed(L){return (L||[]).filter(function(r){return r.st==='sur'||r.st==='must'||r.st==='elim';});}
function rlTick(){var map=document.querySelector('[onclick*="LosMapClick"]'),ph=rdPh(),o=smOrd();if(!rlOn()||!map||!curScen()||window.ASLFULL_BATTLE&&ASLFULL_BATTLE()){rlChip(0);return;}
  if(ph!=='rtph'){if(ph==='aph'&&RLS.o===o&&RLS.ph==='rtph'){var E=rlNeed(RLS.rows).filter(rlAlive);RLS.end=E.length?{o:o,L:E}:null;if(E.length)setTimeout(function(){btToast('潰走の失敗が残っています: '+E.map(function(r){return mnNm(rlHk(r.h).split(':').slice(0,3).join(':'))+' '+r.t;}).join('、')+'(A10.5)');},900);}
    RLS.ph=ph;RLS.sig='';RLS.q=[];if(!(ph==='aph'&&RLS.end&&RLS.end.o===o)){RLS.end=null;RLS.rows=[];rlChip(0);return;}RLS.end.L=RLS.end.L.filter(rlAlive);RLS.rows=RLS.end.L;rlChip(RLS.rows.length);return;}
  if(RT.on||MF_RW.g())return;
  var s=rlSig();if(s!==RLS.sig||RLS.ph!==ph){if(RLS.w!==s){RLS.w=s;if(RLS.ph===ph)return;}RLS.sig=s;RLS.ph=ph;RLS.o=o;RLS.q=[];RLS.nx=[];rlSds().forEach(function(d){RLS.q=RLS.q.concat(rlGrp(d));});if(!RLS.q.length){RLS.rows=[];if(RY.open&&RY.mode==='rl')ryDraw();}}
  if(RLS.q.length){var t=Date.now();while(RLS.q.length&&Date.now()-t<120){var r=RLS.q.shift();try{RLS.nx.push(rlCalc(r));}catch(e){console.log('rl',e);}}if(!RLS.q.length){var _rk={sur:0,elim:1,must:2,may:3};RLS.rows=RLS.nx.filter(function(r){return r.st;}).sort(function(a,b){return _rk[a.st]-_rk[b.st];});if(RY.open&&RY.mode==='rl')ryDraw();}}
  rlChip(rlNeed(RLS.rows).length);}
function rlChip(n){var c=document.getElementById('mfRlC');if(!n||RY.open){if(c)c.remove();return;}if(!c){c=document.createElement('button');c.id='mfRlC';c.onclick=function(e){e.stopPropagation();mfRlOpen();};document.body.appendChild(c);}
  c.style.cssText='position:fixed;left:12px;top:'+(document.getElementById('mfSxC')?138:92)+'px;z-index:60;font:700 13px AppFont,AppJP,monospace;padding:8px 12px;border-radius:10px;border:1px solid #ffb347;background:#3a2a10;color:#ffd060;box-shadow:0 3px 10px #0008';var t='● 潰走・降伏 '+n;if(c.textContent!==t)c.textContent=t;}
window.mfRlOpen=function(){RY.open=true;RY.mode='rl';RY.miss=null;RLS.sig='';RLS.w='';ryDraw();rlChip(0);};
function rlRow(r,i){var N={sur:['降伏','#ff8a70'],must:['潰走しなければならない','#ffcc66'],elim:['潰走の失敗','#ff6060'],may:['潰走してよい','#9fb2c8']}[r.st],b='',aph=rdPh()!=='rtph';
  if(r.st==='sur')b+=obBtn('mfRlSur('+i+')','降伏する');if(!aph&&(r.st==='must'||r.st==='may'))b+=obBtn('mfRlGo('+i+')','潰走 →');if(r.st==='elim'||aph||r.st==='must')b+='<button class="rmB" style="width:auto" onclick="event.stopPropagation();mfRlEl('+i+')">除去</button>';
  return it(esc(mnNm(r.h.bd+':'+r.h.col+':'+r.h.row)+(r.h.lv?'('+MF_FL.nm(r.h.lv)+')':''))+' '+esc(r.t)+' <b style="color:'+N[1]+'">'+N[0]+'</b>',esc(r.why),b,'ij2W');}
function rlHTML(){var ph=rdPh(),L=RLS.rows,o={f:'',e:''},G=rlSds(),D=(S.rlD&&S.rlD.o===smOrd())?Object.keys(S.rlD.d).length:0,h=ryHead('潰走の一覧(A10.5・A20.21)','マルチ判定に戻る');
  if(ph!=='rtph'&&!(ph==='aph'&&L.length))return '<div class="ij2Cols"><div>'+h+okBox(false,'今は潰走フェイズではありません','RtPh になると、混乱した部隊ごとに、潰走しなければならないか・降伏するか・除去かを出します')+'</div><div></div></div>';
  L.forEach(function(r,i){o[r.sd]+=rlRow(r,i);});var c=function(sd,i){return hd2(esc(nmNatLbl(rlNat(sd))||sd),i?'':'攻撃側から先に(A10.5)')+(o[sd]||'<div class="rmNote">'+(RLS.q.length?'計算中…':'潰走・降伏・除去が必要な部隊はいません。')+'</div>');};
  return '<div class="ij2Cols"><div>'+h+c(G[0],0)+'</div><div>'+(G[1]?c(G[1],1):'')+hd2('決まり','')+'<div class="rmNote">'+(D?'この RtPh に潰走した部隊: '+D+'(もう一度は潰走できない、A10.53)。<br>':'')+'・武装した混乱していない既知の敵に隣接、または開豁地で敵の LOS と Normal Range の中なら、潰走しなければ除去(A10.5)<br>・隣に統制の敵の歩兵がいて、阻止か匍匐でしか離れられない(壊乱・包囲なら必ず)部隊は降伏する。スタックは一緒に(A20.21)<br>・敵が Melee・狂乱・車両だけなら、降伏せず潰走か除去(A20.21)<br>・隠蔽・HIP の敵は数えていない</div></div></div>';}
function rlNat(sd){var c=curScen();return Object.keys((c&&c.f)||{}).filter(function(n){return nmSuSide(n)===sd;})[0]||'';}
window.mfRlGo=function(i){var r=RLS.rows[i];if(!r||!rlAlive(r))return;mfRyClose();lkRout(r.h,r.sd);};
/* 同じ場所で降伏する部隊は一緒に(A20.21) */
window.mfRlSur=function(i){var r=RLS.rows[i];if(!r||r.st!=='sur'||!rlAlive(r))return;var k=rlHk(r.h),L=RLS.rows.filter(function(q){return q.st==='sur'&&q.sd===r.sd&&rlHk(q.h)===k;}),U=[];L.forEach(function(q){U=U.concat(q.U);});var C=MF_PW.captAdj(r.c,r.h);if(!C.length)return;try{nmBkSnap('降伏');}catch(e){}
  var P=U.map(function(u){return MF_PW.rec(MF_PW.mk(u.nat,u.kind,u.lbl,r.c,r.h));});U.forEach(function(u){u.gone=true;});lkSync({lk:1,_bk:1},U);RLS.sig='';RLS.rows=RLS.rows.filter(function(q){return L.indexOf(q)<0;});mfRyClose();MF_PW.take(P,C,{k:'rt'});MF_PW.done();};
window.mfRlEl=function(i){var r=RLS.rows[i];if(!r||!rlAlive(r))return;try{nmBkSnap('潰走の失敗');}catch(e){}r.U.forEach(function(u){u.gone=true;});lkSync({lk:1,_bk:1},r.U);RLS.sig='';RLS.rows=RLS.rows.filter(function(q){return q!==r;});try{saveState();}catch(e){}Draw();ryDraw();btToast(r.t+': 潰走の失敗で除去(A10.5)');};
setTimeout(function(){var o=window.mfRtCommit;window.mfRtCommit=function(){var K=RT.lk,B=K?K.B.filter(function(u){return K.on[u.pid]&&u.lk;}).map(function(u){return [u,rlHk(K.h)];}):[],r=o.apply(this,arguments);try{B.forEach(function(z){var u=z[0],e=u.lk&&!u.gone&&enE(u.lk.g);if(!e)return;var k=rlHk(MF_FL.hOf(e));if(k===z[1]&&!u.pin&&!MF_RW.g())return;if(!S.rlD||S.rlD.o!==smOrd())S.rlD={o:smOrd(),d:{}};S.rlD.d[String(u.lk.g).replace(/^相手/,'')+'/'+u.lk.pid]=k;});saveState();}catch(e){console.log('rlC',e);}return r;};},120);
setInterval(function(){try{rlTick();}catch(e){console.log('rlT',e);}},400);
window.MF_RL={html:rlHTML,rows:function(){return RLS.rows;},busy:function(){return RLS.q.length||!RLS.sig;},run:rlTick};
/* ---- 隠れた壕の中の部隊が、守りの修正を使う: 相手に公開して、結果を出し直す(A12.33・B27.3) ----
   撃った側が結果と一緒に送る x={m:修正後の DR,t:使った TEM,o:砲撃,c:CH} */
window.MF_ORX=function(t,ci,o){if(o)return o.ch||o.cell&&!iftKind(o.cell)?undefined:{m:o.fin,t:o.tem||0,o:1};try{var F=getFireState(),c=F.rofChains&&F.rofActiveUid&&F.rofChains[F.rofActiveUid],r=c&&c.res&&c.res.ift?c.res:F.res;if(!r||!r.ift||r.ift.ci!==ci||(iftKind(r.ift.r)||{}).t!==t||F.ffmo||isAllFT(F))return undefined;return {m:r.mod,t:F.tem||0,o:F.ovrSrc||F.ovr?1:undefined};}catch(e){return undefined;}};
function fuAt(q){var h={bd:String(q.h[0]),col:q.h[1],row:q.h[2],lv:q.h[3]||0},sd=nmSuSide(nmMyNatNow());if(h.lv||!frHid('ent',h))return null;var U=lkUnits(h,sd),I=U.filter(function(u){return enIn(enE(u.lk.g));});if(!I.length)return null;var o={h:h,U:U,I:I};
  if(q.x&&q.ci>=0){var f=q.x.o?4:2,t=q.x.t||0,d=t>0?Math.max(0,f-t):f;o.f=f;o.d=d;o.m=q.x.m+d;o.r=IFT[Math.max(0,Math.min(15,o.m))][q.ci];}return o;}
function fuCard(q){var z=null;try{z=fuAt(q);}catch(e){console.log('fu',e);}if(!z||z.d===0)return '';var n=z.r!=null?(iftKind(z.r)||{t:'効果なし'}).t:'',i="'"+q.id+"'";
  return '<div class="evC evP"><div class="evT">相手の射撃: '+esc(q.n)+' の自分の部隊に <b>'+esc(q.t)+'</b></div><div class="evX">隠れた壕の中に '+esc(z.I.map(function(u){return u.lbl;}).join('・'))+'。守りの修正を使うと、壕は相手に見えます(A12.33)'+(z.r!=null?'':'。この攻撃は出し直しが自動でできません。使う時は、撃った側の画面に TEM を入れて判定し直してください')+'</div><div class="onR">'+(z.r!=null?'<button class="onB go" onclick="mfFuUse('+i+')">壕の +'+z.f+' を使う: '+esc(q.t)+' → '+esc(n)+'</button>':'<button class="onB go" onclick="mfFuUse('+i+',1)">壕を公開する</button>')+'<button class="onB" onclick="mfOnPend('+i+')">使わずに判定</button><button class="onB" onclick="mfOnPend('+i+',1)">済ませた</button></div></div>';}
window.mfFuUse=function(id,only){var q=MF_ON.pend(id),z=q&&fuAt(q);if(!z)return;frShow('ent:'+brKey(z.h),'守りの修正を使った。A12.33');if(only){frPush();MF_ON.pendSet(function(L){return L;});return;}
  var pk=function(U){return U.map(function(u){return String(u.lk.g).replace(/^相手/,'')+'/'+u.lk.pid;});},k=iftKind(z.r),N=[],O=z.U.filter(function(u){return z.I.indexOf(u)<0;}),b=q.rc||{cl:'f'};if(k)N.push(Object.assign({},q,{id:q.id+'i',t:k.t,x:undefined,rc:Object.assign({},b,{pk:pk(z.I)})}));if(O.length)N.push(Object.assign({},q,{id:q.id+'o',x:undefined,rc:Object.assign({},b,{pk:pk(O)})}));
  MF_ON.pendSet(function(L){return L.filter(function(x){return x.id!==id;}).concat(N);});try{S.log.unshift({t:'壕の守り',x:esc(q.n+' +'+z.f+': '+q.t+' → '+(k?k.t:'効果なし')),c:'#5fd08a',ts:Date.now(),d:null});}catch(e){}frPush();btToast('壕の +'+z.f+' を使った: 修正後 '+q.x.m+(z.d?sg(z.d):'')+'='+z.m+' → '+(k?k.t:'効果なし')+'。壕は相手に見えます(A12.33)');if(k)mfOnPend(q.id+'i');};
window.MF_FU={card:fuCard,at:fuAt};
/* ---- 橋の上の瓦礫(B24.121): 橋は残り、上に瓦礫が乗る。S_LOS.rubHex[k].br=1 ---- */
function rubBr(k){var o=(S_LOS.rubHex||{})[k];return !!(o&&o.br);}
window.MF_RUBBR=rubBr;window.MF_RUBVIC=rubVic;
/* 瓦礫に覆われた道路は無いのと同じ(B3.43)。その辺に TB があれば道路を使える。橋の表を作る時(RBRX)は元の道路で見る */
var RBRX=0;
window.MF_RUBRD=function(a,b){if(RBRX)return false;var ru=function(h){var o=(S_LOS.rubHex||{})[brKey(h)];if(o)return !o.lv;var n=losHexOverrideAt(h.boardId,h.col,h.row);return !!n&&/Rubble/.test(n);},tb=function(h,g){var k=brKey(h);return !!(S_LOS.tbHexes||{})[k]&&mnTbAt(k,mnDir(k,brKey(g)));};return ru(a)&&!tb(a,b)||ru(b)&&!tb(b,a);};
