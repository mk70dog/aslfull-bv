/* ---------- v644(sample-ui109): シナリオ固有の残り — BV5 孤立した部隊の弾薬(SSR3)・BV10「?」の下の数(SSR6)とキューポラの間隔(SSR3)・BV125 の乗員(SSR2)・BV135 の下水道のヘクス(SSR4・B8.1) ----------
   作り方 dev/a2_build109.py。盤の黒い丸(Manhole)の表 MHC は、盤の絵を目で読んだ物 */
var SPN=null;
/* ヘクスの網の隣 */
function spNb(){if(SPN&&SPN.g===BTG)return SPN.n;var N=BTG.nodes,n=N.map(function(){return [];});for(var i=0;i<N.length;i++)for(var j=i+1;j<N.length;j++){var dq=N[i].q-N[j].q,ds=N[i].s-N[j].s;if(Math.abs(dq)<=1&&Math.abs(ds)<=1&&Math.abs(dq-ds)<=1){n[i].push(j);n[j].push(i);}}SPN={g:BTG,n:n};return n;}
/* ---- BV5: 独軍に隣接せず独軍を含まないヘクスの列で、東端の外までたどれるか。部隊のいるヘクスは列に数えない ---- */
var SP5={k:'',ok:null};
function sp5Set(){var k=rdAll().map(function(e){return e&&!e.off?rdSd(e)+mnK(e)+(e.hip?'h':'')+(e.wiped?'w':'')+(e.grp?'g':'')+((e.st||{}).wk?'k':'')+((e.st||{}).aband?'a':''):'';}).join();if(SP5.ok&&SP5.k===k&&SP5.g===BTG)return SP5.ok;var nb=spNb(),bad={},ok={},q=[],E=Z.E('東');(nmSideList(nmSuSide('GER'))||[]).forEach(function(e){if(!e||e.off||e.wiped||e.hip||(e.st||{}).wk||(e.st||{}).aband||e.gun&&!e.grp&&!e.veh)return;/* 隠れた部隊は、いることが漏れるので数えない。無人の砲・車両は部隊でない */var i=btNodeOf(e.boardId,e.col,e.row);if(i==null)return;bad[i]=1;nb[i].forEach(function(j){bad[j]=1;});});
  BTG.nodes.forEach(function(n,i){if(!bad[i]&&E(i)){ok[i]=1;q.push(i);}});while(q.length){nb[q.pop()].forEach(function(j){if(!bad[j]&&!ok[j]){ok[j]=1;q.push(j);}});}SP5={k:k,ok:ok,g:BTG,E:E};return ok;}
/* 通常の補給下なら '' 、そうでなければ理由 */
function sp5Why(h,lv){if(!btGraphReady())return '';var ok=sp5Set(),i=btNodeOf(String(h.boardId!=null?h.boardId:h.bd),h.col,h.row);if(i==null)return '';if(window.MF_ENC&&MF_ENC.at({bd:String(h.boardId!=null?h.boardId:h.bd),col:h.col,row:h.row,lv:lv||0},'SOV'))return '包囲されている';return SP5.E(i)||spNb()[i].some(function(j){return ok[j];})?'':'東端まで、独軍に隣接しない道がない';}
var SP5T='';
window.MF_SP5={why:sp5Why,
  fire:function(){try{if(!S_LOS.pxA)return false;var L=[S_LOS.pxA].concat((S_LOS.fg||[]).filter(function(q){return q&&q.x!=null;})).map(hexOfPx).filter(Boolean),w=L.map(function(h){return sp5Why(h,0);}),n=w.filter(Boolean).length;if(!n)return false;if(n<L.length){var k=L.map(mnK).join();if(SP5T!==k){SP5T=k;setTimeout(function(){btToast('BV5 SSR3: 孤立した部隊と、そうでない部隊が一緒に撃っています。弾薬不足は '+L.filter(function(h,i){return w[i];}).map(function(h){return mnNm(mnK(h));}).join('・')+' の部隊だけ。故障と原 DR 12 は手で見てください(A19.131)');},80);}return false;}return true;}catch(e){console.log('sp5',e);return false;}},
  gun:function(gd){try{var G=rdAll().filter(function(e){return e&&e.gun===gd.id&&!e.off;});return G.length>0&&G.every(function(e){return !!sp5Why(e,0);});}catch(e){return false;}},
  row:function(){if(!btGraphReady())return '';var o={};sxL('SOV').forEach(function(e){if(!(e.grp||e.gun)||e.hip&&!syMine('BV5'))return;if(e.grp&&!rdItems(e.grp).some(function(u){return u.kind==='mmc'&&!u.x.dmy;}))return;var w=sp5Why(e,MF_FL.of(e));if(w)o[mnK(e)]=w;});var K=Object.keys(o);return K.length?sxP('まだ弾薬不足の部隊(SSR3): '+K.map(function(k){return '<b style="color:#ff8a70">'+esc(mnNm(k))+'</b> '+(/包囲/.test(o[k])?'包囲':'孤立');}).join('・')):sxP('全部の部隊が通常の補給下です(SSR3)。');}};
/* ---- BV10: 動く MMC の数(SSR6)。「?」の下では、SW・SMC と見せない限り、カウンター 1 個ずつを MMC と数える ---- */
function sp10N(e){var d=nmGeList(e.grp),I=(d.items||[]).filter(function(x){return !x.berserk;}),m=I.filter(function(x){return x.kind==='mmc'&&!x.dmy;}).length,hid=I.some(function(x){return x.conc||x.dmy;});if(!hid)return {n:m,m:m,x:0};var dm=I.filter(function(x){return x.dmy;}).length,o=I.filter(function(x){return x.kind==='smc'&&!x.dmy;}).length+(d.sw||[]).length+(d.latw||[]).length,sh=!!(e.st&&e.st.sx10===sxN());return {n:m+dm+(sh?0:o),m:m,x:o,sh:sh};}
function sp10Row(){var L=sxL('SOV').filter(sxFoot).map(function(e){return {e:e,q:sp10N(e)};}).filter(function(z){return z.q.x>0;});if(!L.length)return '';return '<div style="margin-top:8px;font-weight:700;color:#9ab">「?」の下の SMC・SW</div>'+L.map(function(z){return '<div class="sxR sxW"><span>'+esc(mnNm(mnK(z.e)))+(MF_FL.of(z.e)?'('+MF_FL.nm(MF_FL.of(z.e))+')':'')+' '+esc(nmGrpLbl(z.e.grp))+': <b style="color:#ffd060">'+z.q.n+' 個</b>と数える</span>'+sxB(z.q.sh?'✓ 見せた(SMC・SW '+z.q.x+' 個は数えない)':'SMC・SW '+z.q.x+' 個を見せる','mfSp10(\''+z.e.grp+'\')',z.q.sh)+'</div>';}).join('');}
window.mfSp10=function(g){if(!syMine('BV10'))return;var e=sxL('SOV').filter(function(x){return x.grp===g;})[0];if(!e)return;var st=nmStOf(e);e.st=e.st||st;if(e.st.sx10===sxN())delete e.st.sx10;else{e.st.sx10=sxN();var q=sp10N(e);try{logResult(function(){return {tabLbl:'シナリオの判定',text:mnNm(mnK(e))+' の「?」の下の SMC・SW '+q.x+' 個を見せた(BV10 SSR6)',color:'#ffd060',detail:null};});}catch(x){}}sxSave();};
/* ---- 下水道の入口(Manhole、B8.1): 黒い丸のヘクスと、舗装道路が 3 つ以上の辺を通るヘクス ---- */
var MHC={'20':'E1 K2 C3 G3 H3 J4 D4 F5 G6 C6 I7 B7 D8 G8 P2 U2 M4 S4 O5 L6 V7 O8 P8 P9 M9 CC2 AA3 Z3 W5 BB5 W7 DD6 Z7 FF7 W9 CC9 FF5'};/* FF5 は丸でなく、盤の端へ出る道との三差路(道が頂点を通るので辺では数えられない) */
var MHQ={};
function mhAt(bd,col,row){bd=String(bd);if(!MHC[bd])return null;var q=MHQ[bd];if(!q){q=MHQ[bd]={};MHC[bd].split(' ').forEach(function(n){var h=losHexNameToColRow(n);q[h.col+':'+h.row]=1;});}if(q[col+':'+row])return 'c';var T={boardId:bd,col:col,row:row},n=0,o=RBRX;RBRX=1;try{for(var s=0;s<6;s++){var x=ibG(T,s);if(x&&losRoadHexsideType(T,x))n++;}}finally{RBRX=o;}return n>=3?'r':'';}
window.MF_SEWH={at:mhAt,c:MHC};
function spMh(i){var N=BTG.nodes[i],r=mhAt(N.b,N.c,N.r);return r===null||!!r;}
/* ---- 配置の確かめに足す ---- */
function spSsr(sc,P,add){
  if(sc==='BV10'){var C=P.filter(function(p){return p.e.veh==='afv_cupola_sov';});C.forEach(function(p,x){var z=C.filter(function(q,y){return y<x&&btDist(p.i,q.i)<=5;})[0];if(z)add(p,'装甲キューポラが '+znNm(z.i)+' のキューポラから '+btDist(p.i,z.i)+' ヘクスです。5 ヘクス以内には置けません','SSR3');});}
  if(sc==='BV125'&&sxN()===1){var A=rdAll().filter(function(e){return e&&!e.off&&rdSd(e)===nmSuSide('GER');}),G=A.filter(function(e){return e.gun==='g_37pak3536_ge'&&!e.veh;}),pt=function(e){var i=btNodeOf(e.boardId,e.col,e.row);return i==null?null:{e:e,i:i,sd:rdSd(e),nat:'GER'};};G.forEach(function(g){var p=pt(g);if(!p)return;var V=A.filter(function(e){return e.veh&&e.vid&&e.vid===g.tow;})[0];if(!V||!/SPW ?251\/1/.test(znLbl(V))){add(p,'37mm 対戦車砲は、SPW 251/1 が牽引して始めます','SSR2');return;}
      if(!A.some(function(e){return e.grp&&e.rd&&e.rd.v===V.vid&&rdItems(e.grp).some(function(u){return u.kind==='mmc'&&/^2-2-8/.test(u.lbl);});}))add(p,'乗員 2-2-8 は、この SPW 251/1 に Passenger として乗って始めます','SSR2');});}
  if(sc==='BV135')P.forEach(function(p){if(p.nat!=='GER'||!p.U.some(function(u){return /^2-3-7/.test(u.lbl);}))return;if(!spMh(p.i))add(p,'ヒトラー・ユーゲントは下水道のヘクス(黒い丸か、道路が 3 辺以上を通るヘクス)に置きます','SSR4');if(!p.e.hip)add(p,'ヒトラー・ユーゲントは HIP で置きます','SSR4');});
}
window.MF_SP={n10:sp10N,ssr:spSsr,mh:spMh};
