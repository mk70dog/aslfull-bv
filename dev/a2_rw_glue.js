/* ---------- v604(sample-ui69): 潰走の途中の地雷(B28.413)と鉄条網(B26.41)。地雷か鉄条網のヘクスで一度止め、判定が済んだら残りの経路を続ける。潰走は 1 個ずつ(A10.5) ---------- */
var MRT=null;
function rwLv(h){return h&&h.lv||0;}
function rwEh(g){return rdAll().filter(function(x){return x&&x.grp===g&&!x.veh;})[0];}
/* 経路の各ヘクスまでの MF */
function rwCum(P){if(P.cum)return P.cum;var c=[0];for(var i=1;i<P.path.length;i++){var q=null;try{q=RT.R.pre[rtManKey(P.path.slice(0,i+1))];}catch(e){}c.push(q&&q.mf!=null?q.mf:Math.round(P.mf*i/(P.path.length-1)*2)/2);}P.cum=c;return c;}
/* 経路の上で止まる所を順に。t=in(地雷に入った)/wire(鉄条網の下へ)/out(地雷を出る)。i=ヘクスの番号 */
function rwEv(P,g){var E=[],L=P.path,e=g&&rwEh(g),st=e&&e.st||{},dn=P.dn||{},q0=[];
  for(var i=0;i<L.length;i++){if(i&&q0.some(function(z){return z.w==='in';})){var tb=q0.filter(function(z){return z.w==='in';})[0].tb;E.push({t:'in',i:i,tb:tb});}
    var w=wrAt(mnK(L[i]))&&!rwLv(L[i])&&i<L.length-1;if(w&&(i>0||st.wire==='on'))E.push({t:'wire',i:i});
    q0=i<L.length-1?mnStepQ(mnK(L[i]),mnK(L[i+1]),{at:0,st:i?null:st,fa:rwLv(L[i]),fb:rwLv(L[i+1])}):[];if(q0.some(function(z){return z.w==='out';})&&!(i===0&&dn.out))E.push({t:'out',i:i});}return E;}
/* 阻止の NMC は、次に止まる所まで(入った地雷の攻撃は阻止より先、B28.413) */
function rwLeg(i){var P=RT.pick,K=RT.lk;if(!K||!P)return true;var u=K.B[K.k],e=rwEv(P,u&&u.lk&&u.lk.g)[0];return !e||(e.t==='in'?i<e.i:i<=e.i);}
function rwCut(P,j,incl){return {to:P.path[j],path:P.path.slice(0,j+1),mf:rwCum(P)[j],inter:P.inter.filter(function(i){return incl?i<=j:i<j;}),low:P.low,man:false,endOk:true,cov:P.cov,cum:rwCum(P).slice(0,j+1),dn:P.dn};}
var RWN={'in':'に入った: 地雷の攻撃(阻止より先、B28.413)',out:'を出る: 地雷の攻撃(まだこのヘクスにいる、B28.412)',wire:'の鉄条網: 下へ入る dr(B26.41)'};
function rwCommit(orig){var K=RT.lk,P=RT.pick;if(!K||!P)return orig();if(P.man&&!P.endOk)return orig();var on=K.B.filter(function(u){return K.on[u.pid];});if(!on.length)return orig();
  var cur=K.on[K.B[K.k].pid]?K.B[K.k]:on[0],E=rwEv(P,cur.lk.g),wEnd=P.path.length>1&&wrAt(mnK(P.to))&&!rwLv(P.to),spec=E.length||wEnd||RT.cont;if(!spec)return orig();
  var rest=on.length-1;if(rest){K.B.forEach(function(u){K.on[u.pid]=u===cur;});}if(K.B[K.k]!==cur)lkLoadU(K.B.indexOf(cur));
  var q=lkRtSt(cur);if(!q.ok){K.B.forEach(function(u){if(on.indexOf(u)>=0)K.on[u.pid]=true;});return orig();}
  var la=RT.I.res[RT.I.res.length-1],stop=!!(q.gone||q.wnd||la&&la.stop),e=stop?null:E[0]||null,full=P,used=RT.mfu||0,cap=RT.wnd||cur.wnd?3:6,sd=K.sd,st0=(rwEh(cur.lk.g)||{}).st||{},w0=st0.wire,t0=st0.tbp,ldr=RT.ldr?K.L.filter(function(l){return l.lbl===RT.ldr;})[0]:null,cum=rwCum(P),x0=P.path[0];
  if(e)RT.pick=rwCut(P,e.i,e.t!=='in');var at=stop?(q.gone?-1:q.at):e?e.i:P.path.length-1;orig();
  if(q.gone||at<0){MRT=null;rwBar();return;}
  var g=cur.lk&&cur.lk.g,eh=g&&rwEh(g);if(!eh){MRT=null;rwBar();return;}
  /* 同行の指揮官を同じ編成に(攻撃は一緒に受ける) */
  if(ldr&&!ldr.gone&&ldr.lk&&ldr.lk.g!==g){var y=nmGeMoveUnit(ldr.lk.g,ldr.lk.pid,g,cur.nat);if(y){var og=ldr.lk.g;ldr.lk={g:g,pid:y.pid};if(!(nmGeList(og).items||[]).length){var L0=nmSideList(sd),ix=L0.indexOf(L0.filter(function(x){return x&&x.grp===og&&!x.veh;})[0]);if(ix>=0)L0.splice(ix,1);}}}
  var st=nmStOf(eh);if(at>0){delete st.tbp;if(wrAt(mnK(eh))&&!rwLv(P.path[at]))st.wire='on';else delete st.wire;}else{if(w0&&wrAt(mnK(eh)))st.wire=w0;if(t0)st.tbp=t0;}
  used+=cum[at];if(stop){MRT=null;try{saveState();}catch(x){}rtDraw();rwBar();return;}
  if(!e&&st.wire==='on'&&at>0&&used<cap)e={t:'wire',i:at,opt:1};
  if(!e){MRT=null;try{saveState();}catch(x){}rtDraw();rwBar();if(rest)setTimeout(function(){btToast('残りの混乱した部隊は、もう一度「潰走」から。潰走は 1 個ずつ(A10.5)');},2400);return;}
  var c0=cum[e.i];MRT={g:g,sd:sd,nat:cur.nat,lbl:cur.lbl,ldr:ldr&&!ldr.gone?ldr.lbl:null,e:e,used:used,cap:cap,rest:rest,wnd:!!cur.wnd,stepC:e.i>0?cum[e.i]-cum[e.i-1]:0,P:{path:full.path.slice(e.i),low:full.low,cov:full.cov,cum:cum.slice(e.i).map(function(v){return v-c0;}),inter:full.inter.filter(function(i){return i>e.i||e.t==='in'&&i===e.i;}).map(function(i){return i-e.i;})}};
  try{saveState();}catch(x){}rtDraw();rwAct();}
function rwAct(){var M=MRT;if(!M)return;if(M.e.t!=='wire'){MNG=null;mfMnOpen('',M.g);}rwBar();}
function rwHere(){var e=MRT&&rwEh(MRT.g);return e?mnNm(mnK(e)):'?';}
function rwBar(){var b=document.getElementById('mfRtB');if(!MRT){if(b&&!RT.on)b.remove();return;}if(!b){b=document.createElement('div');b.id='mfRtB';b.onclick=function(e){e.stopPropagation();};document.body.appendChild(b);}
  var M=MRT,e=M.e,left=M.cap-M.used,h='<div class="rtRow"><b style="color:#ffd24a">潰走 '+esc(M.lbl)+'</b><b style="color:#ff8a65">'+esc(rwHere())+' '+(e.t==='in'?'の地雷原'+RWN.in:e.t==='out'?'の地雷原'+RWN.out:RWN.wire)+'</b></div>';
  if(M.fail){h='<div class="rtRow"><b style="color:#ffd24a">潰走 '+esc(M.lbl)+'</b><b style="color:#ff8a65">'+esc(rwHere())+' '+esc(M.fail)+'</b></div><div class="rtRow" style="max-width:640px;font-size:12px;color:#c8d4e0"><span>次のどちらかなら除去(潰走の失敗、B26.41): ① 開豁地にいて、既知の敵の Normal Range の中か、武装した混乱していない既知の敵に隣接。② 武装した混乱していない既知の敵に隣接したまま逃げられない(捕虜にできる時は投降、A20.21)。</span></div><div class="rtRow">'+rtB('除去する','mfRwX(1)',false,'color:#ff8a70')+rtB('ここに残る','mfRwX(0)',true)+'</div>';b.innerHTML=h;return;}
  if(e.t==='wire')h+='<div class="rtRow"><span style="font-size:12px;color:#c8d4e0">dr の数だけ MF を使う(残り '+rdNum(left)+')'+(e.opt?'。ここで終わるので、振らなくてもよい':'')+'</span></div><div class="rtRow">'+[1,2,3,4,5,6].map(function(n){return rtB(String(n),'mfRwW('+n+')',false,n<=left?'':'color:#ff8a70');}).join('')+rtB('🎲 振る','mfRwW(0)',true)+(e.opt?rtB('上のまま終わる','mfRwX(0)'):'')+'</div>';
  else h+='<div class="rtRow">'+rtB('💥 攻撃の画面','mfRwM()',!rwMnOk())+rtB('▶ 潰走を続ける','mfRwGo()',rwMnOk())+rtB('■ ここで終わる','mfRwX(0)')+(e.t==='in'&&e.tb&&rwTbC()<=left?rtB('TB を使う +'+rdNum(rwTbC())+'MF','mfRwTb()'):'')+'</div><div class="rtRow"><span style="font-size:12px;color:#c8d4e0">結果を部隊に反映してから続ける。分隊が HS に減っても、続けてよい(B28.413)</span></div>';
  b.innerHTML=h;}
function rwTbC(){return MRT.stepC||0;}
function rwMnOk(){return !!(MRT&&MNG&&MNG.g===MRT.g&&(MNG.dr||!MNG.fp&&MRT.sk));}
window.mfRwM=function(){if(!MRT)return;mfMnOpen('',MRT.g);};
/* 攻撃の後: 残った混乱した部隊が続ける */
function rwLeft(){var M=MRT,e=M&&rwEh(M.g);if(!e)return null;var L=(nmGeList(M.g).items||[]).filter(function(x){return (x.kind==='mmc'||x.kind==='smc')&&x.broken;});return L.length?{e:e,L:L}:null;}
window.mfRwGo=function(){var M=MRT;if(!M)return;if(!rwMnOk()&&!M.sk){M.sk=1;btToast('まだ地雷の攻撃を振っていません。手で済ませた時は、もう一度押すと進みます');return;}var q=rwLeft();if(!q){btToast('続ける混乱した部隊がいません');MRT=null;rwBar();return;}
  if(q.L.some(function(x){return x.wounded;})&&!M.wnd){M.wnd=true;M.cap=3;if(M.used>=3){btToast('負傷した: 潰走は 3 MF まで(A17.2)。ここで止まる');MRT=null;rwBar();rtDraw();return;}}
  if(M.e.t==='out')M.P.dn={out:1};rwNext();};
window.mfRwTb=function(){var M=MRT;if(!M)return;M.used+=rwTbC();btToast('TB を通って入った: 2 倍の MF、攻撃なし(B28.61)');rwNext();};
window.mfRwW=function(n){var M=MRT,e=M&&rwEh(M.g);if(!e)return;var d=ryRoll(n||0),left=M.cap-M.used;if(d>left){M.used=M.cap;nmStOf(e).wire='on';try{saveState();}catch(x){}if(M.e.opt){btToast('鉄条網の dr '+d+': 引っかかった(MF が足りない)。上のまま終わる');MRT=null;rwBar();rtDraw();return;}M.fail='の鉄条網に引っかかった(dr '+d+' > 残り '+rdNum(left)+' MF)';rwBar();rtDraw();return;}
  M.used+=d;nmStOf(e).wire='under';btToast('鉄条網の dr '+d+': 下へ入った。残り '+rdNum(M.cap-M.used)+' MF');if(M.e.opt){MRT=null;try{saveState();}catch(x){}rwBar();rtDraw();return;}rwNext();};
window.mfRwX=function(k){var M=MRT;if(!M)return;var e=rwEh(M.g);if(k===1&&e){var p={bd:String(e.boardId),col:e.col,row:e.row,lv:window.MF_FL?MF_FL.of(e):0},U=lkUnits(p,M.sd).filter(function(u){return u.lk.g===M.g&&u.brk;});U.forEach(function(u){u.gone=true;});try{nmBkSnap('潰走の失敗');}catch(x){}lkSync({lk:1,_bk:1},U);btToast(M.lbl+': 潰走の失敗で除去(B26.41)');}MRT=null;try{saveState();}catch(x){}rwBar();rtDraw();};
/* 残りの経路で潰走の画面を開き直す。阻止の NMC がなければ、そのまま次の所まで動かす */
function rwNext(){var M=MRT,q=rwLeft();if(!M||!q){MRT=null;rwBar();return;}MRT=null;var e=q.e,P=M.P,lv=window.MF_FL?MF_FL.of(e):0,h={bd:String(e.boardId),col:e.col,row:e.row,lv:lv},left=M.cap-M.used,need=P.cum[P.cum.length-1];
  if(P.path.length<2&&!P.inter.length){try{saveState();}catch(x){}var w=wrAt(mnK(e))&&nmStOf(e).wire==='on'&&!lv;if(w&&left>0){MRT=M;M.e={t:'wire',i:0,opt:1};}rwBar();rtDraw();return;}
  RT.mfu=0;lkRout(h,M.sd);if(!RT.lk){rwBar();return;}var K=RT.lk,k=-1;K.B.forEach(function(u,i){var me=u.lk.g===M.g;K.on[u.pid]=me&&k<0;if(me&&k<0)k=i;});if(k<0){mfRtEnd();return;}lkLoadU(k);RT.cont=1;RT.mfu=M.used;RT.wnd=M.wnd;RT.ldr=M.ldr&&K.L.some(function(l){return l.lbl===M.ldr&&l.lk.g===M.g;})?M.ldr:null;RT.pick=null;rtCalc();
  if(need>left){RT.pick=null;rtDraw();rtBanner();btToast('残り '+rdNum(left)+' MF では元の行き先に届きません(いる '+rdNum(need)+' MF)。行き先を選び直すか、行けなければ「終了」');if(!RT.R||!RT.R.dests.length&&!RT.R.crawl.length){mfRtEnd();MRT=M;M.fail='から潰走を続けられない(残り '+rdNum(left)+' MF)';rwBar();}return;}
  RT.pick={to:P.path[P.path.length-1],path:P.path,mf:need,inter:P.inter,low:P.low,man:false,endOk:true,cov:P.cov,cum:P.cum,dn:P.dn};rtDraw();rtBanner();if(rtLegs().length)mfRtInt();else mfRtCommit();}
/* 既知の地雷原を避けて、遠回りの行き先も選べる(B28.413) */
function rwPlan(h0,E,o){o.max=Math.max(0,o.max-(RT.mfu||0));window.MF_RTNO=null;var R=ASLFULL_RT_API.plan(h0,E,o),no={},n=0;Object.keys(S_LOS.mineHexes||{}).forEach(function(k){if(mnI(k).kn){no[k]=1;n++;}});if(!n)return R;var hit=R.dests.concat(R.crawl).some(function(P){return P.path.some(function(h,i){return i&&no[mnK(h)];});});if(!hit)return R;
  try{window.MF_RTNO=no;var Q=ASLFULL_RT_API.plan(h0,E,o),ky=function(P){return rtKey(P.to)+'/'+(P.to.lv||0);},add=function(a,b){b.forEach(function(P){var i=-1;a.forEach(function(z,j){if(ky(z)===ky(P))i=j;});if(i<0){P.avoid=1;a.push(P);}else if(a[i].path.some(function(h,j){return j&&no[mnK(h)];})){P.avoid=1;a[i]=P;}});};add(R.dests,Q.dests);add(R.crawl,Q.crawl);Object.keys(Q.pre).forEach(function(k){if(Q.pre[k].ok)R.pre[k]=Q.pre[k];});}finally{window.MF_RTNO=null;}return R;}
window.MF_RW={g:function(){return MRT;},ev:rwEv,plan:rwPlan,rt:function(){return RT;}};
(function(){setTimeout(function(){var rc=window.mfRtCommit;window.mfRtCommit=function(){var s=this,a=arguments;return rwCommit(function(){return rc.apply(s,a);});};},0);})();
