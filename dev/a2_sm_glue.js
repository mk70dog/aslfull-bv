/* ---------- v642(sample-ui107): シナリオの判定をオンラインの相手に送る・橋の下の残骸(D10・B6)・階のある煙幕手榴弾(A24.1・A24.4)を「移動」から ----------
   作り方 dev/a2_build107.py */
/* ---- シナリオの判定(S.sxr)の同期。判定する側だけが入れ、結果は地図と一緒に相手へ。秘密の記録は送らない ---- */
var SYO={BV3:'SOV',ASLE:'GER',BV5:'SOV',BV7:'SOV',BV8:'GER',BV10:'SOV',BV129:'GER',BV131:'GER'},SYH={BV7:['ex','off7'],BV8:['g']};
var SYN={BV7:'ソ連軍は、離脱と再登場の dr を秘密に記録しています(SSR4)。再登場するまで、あなたには見えません。',BV8:'独軍は、組ごとの進入のターンと場所を秘密に決めています(SSR1)。あなたには見えません。'};
function syOnl(){try{return nmModeNow()==='online';}catch(e){return false;}}
function syMine(s){return !syOnl()||!SYO[s]||nmSuSide(SYO[s])===nmSuSide(nmMyNatNow());}
function syPay(o){try{var s=znId(),q=S.sxr;if(!SYO[s]||!q||q.sc!==s||!q.at)return o;var r={},h=SYH[s]||[];Object.keys(q.r).forEach(function(k){if(h.indexOf(k)<0)r[k]=q.r[k];});o.sxr={sc:s,at:q.at,r:r};}catch(e){console.log('syPay',e);}return o;}
function syRecv(m){var x=m&&m.sxr,s=znId();if(!x||x.sc!==s||!x.r||typeof x.r!=='object')return false;if(syOnl()&&syMine(s))return false;var r=sxR(),q=S.sxr,h=SYH[s]||[];if(q.at&&(syOnl()?q.at===x.at:q.at>=x.at))return false;var a=syTxt(s,q.r),b=syTxt(s,x.r),n={};h.forEach(function(k){if(r[k]!==undefined)n[k]=r[k];});Object.keys(x.r).forEach(function(k){if(h.indexOf(k)<0)n[k]=x.r[k];});q.r=n;q.at=x.at;if(b&&a!==b)setTimeout(function(){btToast('シナリオの判定: '+b);},600);sxDraw();return true;}
/* このターンの結果を短く */
function syTxt(s,r){var n=sxN(),d=r['d'+n];if(s==='BV5')return d?'T'+n+' 増援の DR 赤 '+d.c+'・白 '+d.w+' → '+(d.n?'6-2-8 が '+d.n+' 個'+(d.l?'と '+d.l:''):'増援なし')+(d.b?'。弾薬ボートが着いた':''):'';
  if(s==='BV10')return d?'T'+n+' 動ける MMC は dr '+d+'+'+n+'='+(d+n)+' 個':'';if(s==='BV129')return r.in?'独軍の AFV は T'+r.in+' に進入':d?'T'+n+' 増援の dr '+d+' → まだ来ない':'';if(s==='BV131')return r.in?'独軍の戦車は T'+r.in+' から進入できる':d?'T'+n+' 戦車の dr '+d+' → まだ進入できない':'';
  if(s==='ASLE')return r.tc?'開始時の TC: '+r.tc.length+' 個のうち '+r.tc.filter(function(q){return !q.ok;}).length+' 個が混乱':'';return '';}
function syNm(n){try{return nmNatLbl(n)||n;}catch(e){return n;}}
function syWrap(s,b){if(syMine(s))return b;if(SYN[s]){var t=s==='BV8'?sxP('盤 23 のソ連軍: <b>'+(sx8No(sxR())?'T3 まで移動・突撃できません(敗走はできます)':'動けます')+'</b>'):'';return sxP(SYN[s])+t;}return '<div class="sxRO">'+sxP('<b style="color:#8fd0a8">'+esc(syNm(SYO[s]))+'の側が判定します。</b>結果は自動で届きます。')+b+'</div>';}
function syLog(s,a,t0){var t=syTxt(s,sxR());if(t&&t!==t0&&/^(dr|bv5|tc)$/.test(a))try{logResult(function(){return {tabLbl:'シナリオの判定',text:t,color:'#ffd060',detail:null};});}catch(e){}}
window.MF_SY={pay:syPay,recv:syRecv,mine:syMine,txt:syTxt};
/* ---- 橋の下の残骸: 記録 wkL の u=1。個数 wreckHexes は上と下の合計(3 まで)。妨害・TEM・MP は同じ側の物だけ ---- */
var WKUN={}; /* いま橋の下を通る LOS として計算中の橋 */
function wkUL(k){return wkRs(k).filter(function(r){return r.u;});}
function wkUn(k){return wkUL(k).length;}
function wkTop(k){return Math.max(0,wkN(k)-wkUn(k));}
/* 下の残骸で、妨害・TEM になる数(炎上と、動いた番の AFPh までは除く、D9.4) */
function wkUA(k,hin){var hv=hin&&wdE().force==='heavy';return wkUL(k).filter(function(r){return !(r.fi&&!hv)&&!(r.o===smOrd()&&!acLate());}).length;}
function wkBrk(k){var H=wkH(k);return brUn(H);}
window.mfWkUn=function(k,i,v){try{nmBkSnap('残骸の橋の上・下');}catch(e){}var R=wkRs(k),r=i<0?null:R[i];if(!r){r={v:null};R.push(r);}if(v){r.u=1;delete r.b;}else delete r.u;wkPut(k,R);wkFb(k);wkAft();};
/* ---- 煙幕手榴弾(A24.1)を「移動」の小窓から ---- */
var SMG=null;
function smgE(u){var q=null;try{q=uData(u.nat,u.lbl,'mmc');}catch(e){}return q&&!q.hs&&+q.smk||0;}
function smgL(M){if(!M||M.veh||M.test||M.atk||rdPh()!=='mph'||nmStOf(M.eh).noLv)return [];var t=nmStOf(M.eh).smkT,T=t&&t.t===String(rdTk())?t.p:[];return lkUnits(MF_FL.hOf(M.eh),M.sd).filter(function(u){return u.lk.g===M.eh.grp&&u.kind==='mmc'&&!u.brk&&!u.pin&&!u.bsk&&smgE(u)>0&&T.indexOf(u.lk.pid)<0;});}
function smgEl(h){try{return losHexElevAt(h.bd,h.col,h.row)||0;}catch(e){return 0;}}
function smgK(h){return h.bd+':'+h.col+':'+h.row;}
function smgBld(h){return /Building|Rowhouse|Factory/i.test(clTer(smgK(h)));}
/* 置ける Location。c=MF、up=上へ(次の dr 1〜3) */
function smgT(h){var o=[],lv=h.lv||0,nm=function(q){return mnNm(smgK(q))+(q.lv?'('+MF_FL.nm(q.lv)+')':'');},env=wdE(),mud=env.ec==='mud',sn='';try{sn=ASLFULL_SNOW_MODE();}catch(e){}var bad=env.force==='heavy'?'Heavy Winds(A24.6)':mud?'泥(A24.6)':sn==='deep'?'深雪(A24.6)':'',e0=smgEl(h)+lv,bl=smgBld(h);
  var add=function(q,c,x){x=x||{};var t=clTer(smgK(q)),w='';if(/^Water|Marsh|Canal|River|Lake|Pond/.test(t)&&!brAt({bd:q.bd,col:q.col,row:q.row}))w='水・沼には置けない';if(bad&&!x.ib)w=bad;o.push({h:q,c:c,n:x.t||nm(q),up:x.up?1:0,ib:x.ib?1:0,no:x.no||w});};
  if(lv===-1)return [];
  add(h,1,{t:'自分の Location',ib:bl});
  if(bl&&!(lv%1)){var st=MF_FL.stair(h),m=MF_FL.max(h);if(st&&lv+1<=m)add(Object.assign({},h,{lv:lv+1}),2,{up:1,ib:1,t:'階段の上 '+MF_FL.nm(lv+1)});if(st&&lv>=1)add(Object.assign({},h,{lv:lv-1}),2,{ib:1,t:'階段の下 '+MF_FL.nm(lv-1)});
    if(lv>=1&&!(st&&lv===1)){var k=smgK(h),inn=advNb({bd:h.bd,col:h.col,row:h.row}).length>=6&&advNb({bd:h.bd,col:h.col,row:h.row}).every(function(n){return mnBldSide(k,mnK(n));});if(!inn)add(Object.assign({},h,{lv:0}),2,{t:'このヘクスの 1 階'});}}
  advNb({bd:h.bd,col:h.col,row:h.row}).forEach(function(n){var q={bd:String(n.bd!=null?n.bd:n.boardId),col:n.col,row:n.row,lv:0},no='',same=false;try{same=mnBldSide(smgK(h),smgK(q));}catch(e){}
    if(env.force==='mild'&&env.ang!=null){var a=hexC(h.bd,h.col,h.row),b=hexC(q.bd,q.col,q.row),g=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;if(Math.abs(((g-env.ang)%360+540)%360-180)>=119)no='風上の隣(A24.1)';}
    if(lv>=1){if(!same||MF_FL.max(q)<lv)return;q.lv=lv;if(rlAdj(h,q))add(q,2,{ib:1,no:no});return;}
    var d=smgEl(q)-e0;if(d>=2)return;if(d>0){if(!rlAdj(h,q))return;add(q,2,{up:1,no:no,ib:same});return;}if(d<0||rlAdj(h,q))add(q,2,{no:no,ib:same});});return o;}
function smgBar(M,rh,B){if(!rh||!rh.length)return '';var L=smgL(M);return L.length?B('💨 煙幕手榴弾','mfSmG(1)',0,'指数 '+L.map(smgE).join('・')+'。自分 1MF・隣 2MF(A24.1)'):'';}
window.mfSmG=function(v){var M=MF_MVA();if(!v){SMG=null;smgDraw();return;}var L=smgL(M);if(!L.length)return;var h=MF_FL.hOf(M.eh);SMG={U:L,u:0,h:h,T:smgT(h),t:null};smgDraw();};
window.mfSmGS=function(k,i){if(!SMG||SMG.d)return;SMG[k]=i;smgDraw();};
window.mfSmGD=function(k,v){var G=SMG;if(!G||G.t==null||G.done)return;v=ryRoll(v||0);if(k==='d'){if(G.d)return;if(!smgPay())return;G.d=v;G.ok=v+smgCx()<=smgE(G.U[G.u]);if(!G.ok||!G.T[G.t].up)smgDo();}else{if(!G.d||G.d2)return;G.d2=v;smgDo();}smgDraw();};
function smgCx(){return SMG&&SMG.U[SMG.u].cx?1:0;}
/* MF を払う(行軍の続きに足す)。試した分隊を覚える */
function smgPay(){var G=SMG,M=MF_MVA(),R=S_LOS.route,L=R&&R.hexes[R.hexes.length-1],c=G.T[G.t].c,t=losCurrentUnitMF()||0;if(!M||!L){SMG=null;return false;}if(M.enc&&R.hexes.length===1)c*=2;if(t&&MF_MVU()+c>t+1e-9){btToast('MF が足りません(+'+c+' MF、A24.1)');return false;}try{nmBkSnap('煙幕手榴弾');}catch(e){}
  var h=Object.assign({},L,{cost:c,moveCum:L.moveCum+c,cum:L.moveCum+c,climbing:false,bogRequired:false,wreckCnt:0,wreckAddCost:0,vcaChange:true,smkStep:true});['floorChange','pillStep','pillOut','entStep'].forEach(function(k){delete h[k];});R.hexes.push(h);R.totalCost=h.moveCum;S_LOS.routeError=null;M.smkL=R.hexes.length;
  var s=nmStOf(M.eh),k=String(rdTk());if(!s.smkT||s.smkT.t!==k)s.smkT={t:k,p:[]};s.smkT.p.push(G.U[G.u].lk.pid);return true;}
function smgDo(){var G=SMG,M=MF_MVA(),T=G.T[G.t],u=G.U[G.u],q=T.up&&G.d2>3?G.T[0]:T,A=ASLFULL_SMK_API,w='';G.done=1;
  if(G.ok&&q.no){w='上へは置けず、自分の Location には '+q.no;G.ok=0;}
  if(G.ok){var c={id:'m'+Date.now().toString(36)+Math.floor(Math.random()*99),k:'gren',bd:String(q.h.bd),col:q.h.col,row:q.h.row,hid:A.hid(q.h.bd,q.h.col,q.h.row),level:2,typ:'gren',wp:false,disp:false,own:u.nat,t:'',ph:'mph',inBld:!!q.ib,lv0:q.h.lv||0};A.list().push(c);MF_SM.sub(c);A.rebuild();if(S_LOS.pxA&&S_LOS.pxB)setTimeout(function(){try{LosRunPixel();}catch(e){}},0);}
  G.r=(G.ok?(q===T?T.n:'上へは置けず、自分の Location')+' に煙幕 +2':w||'置けない');G.end=G.d===6;
  try{logResult(function(){return {tabLbl:'煙幕手榴弾',text:u.lbl+' dr'+G.d+(smgCx()?'+1':'')+' / 指数 '+smgE(u)+(G.d2?'・次の dr '+G.d2:'')+' : '+G.r+(G.end?'。MPh 終わり':''),color:G.ok?'#5fd08a':'#8899aa',detail:null};});}catch(e){}
  try{MF_CON.act(M.eh,'煙幕手榴弾を使った');}catch(e){console.log('smgCon',e);}rdSave();Draw();}
window.mfSmGX=function(){var G=SMG;SMG=null;smgDraw();if(G&&G.end){btToast('原 dr 6: この部隊は今の Location で MPh を終えます(A24.1)');smgEnd(G);}};
/* 6 を出した分隊だけが止まる。ほかの部隊と一緒なら、その分隊を分けて残す */
function smgEnd(G){var M=MF_MVA(),u=G.U[G.u];if(!M)return;var it=(nmGeList(M.eh.grp).items||[]).filter(function(x){return x.kind==='mmc'||x.kind==='smc';});if(it.length<=1){M.smkL=0;mfMvEnd();return;}M.hold=u.lbl;btToast(u.lbl+' はここで終わりです。ほかの部隊が進むなら、「ここで止まる」のあと、部隊を分けて続けてください(A24.1)');}
function smgDraw(){var d=document.getElementById('mfSmG'),G=SMG;if(!G){if(d)d.remove();return;}if(!d){d=document.createElement('div');d.id='mfSmG';d.onclick=function(e){e.stopPropagation();};document.body.appendChild(d);}
  var u=G.U[G.u],e=smgE(u),dm=smgCx(),T=G.t==null?null:G.T[G.t],dd=function(k,ok){return '<div class="sxR">'+[1,2,3,4,5,6].map(function(i){return '<button'+(i<=ok?' style="border-color:#3ca878;color:#5fd08a"':'')+' onclick="event.stopPropagation();mfSmGD(\''+k+'\','+i+')">'+i+'</button>';}).join('')+'<button class="go" onclick="event.stopPropagation();mfSmGD(\''+k+'\')">🎲</button></div>';};
  var h='<div class="zh"><span>煙幕手榴弾(A24.1)</span>'+(G.d&&!G.done?'':sxB(G.done?'閉じる':'やめる','mfSmGX()'))+'</div>';
  if(!G.done){if(G.U.length>1)h+='<div class="sxR sxW"><span>分隊</span>'+G.U.map(function(x,i){return sxB(esc(x.lbl),'mfSmGS(\'u\','+i+')',G.u===i);}).join('')+'</div>';
    h+='<div class="sxR sxW"><span>置く所</span>'+G.T.map(function(q,i){return q.no?'<button style="opacity:.45" onclick="event.stopPropagation();btToast(\''+esc(q.n+': '+q.no)+'\')">'+esc(q.n)+'</button>':sxB(esc(q.n)+(q.up?' ⬆':'')+' <small>'+q.c+'MF</small>','mfSmGS(\'t\','+i+')',G.t===i);}).join('')+'</div>';
    if(T&&!G.d)h+=sxP(esc(u.lbl)+' の煙幕指数 <b>'+e+'</b>'+(dm?'、CX +1':'')+' → 原 dr <b style="color:#5fd08a">'+(e-dm)+' 以下</b>で置ける。6 なら MPh 終わり。'+(T.up?'上の Location へは、もう 1 回 dr を振って 1〜3 の時だけ。4〜6 なら自分の Location。':''))+dd('d',e-dm);
    else if(T)h+=sxP('dr '+G.d+' → 置ける。上の '+esc(T.n)+' へは 1〜3、4〜6 なら自分の Location')+dd('d2',3);else h+=sxP('置く所を選んでください。1 MPh に 1 回だけ。MF を使うので、相手は臨機射撃ができます。');}
  else h+=sxP('<b style="color:'+(G.ok?'#5fd08a':'#ff8a70')+'">'+esc(G.r)+'</b>')+sxP('dr '+G.d+(dm?'+1':'')+' / 指数 '+e+(G.d2?'・次の dr '+G.d2:''))+(G.ok?sxP('その Location から 2 レベル上までの妨害(A24.4)。この MPh の終わりに自動で取り除きます(A24.11)。'):'')+(G.end?sxP('<b style="color:#ffb347">原 dr 6: '+esc(u.lbl)+' の MPh は終わり</b>'):'');
  d.innerHTML=sxCss().replace(/#mfSx/g,'#mfSmG')+h;}
/* 判定のあとは、その前まで戻せない */
['mfMvUndo1','mfMvCancel','mfMvTest'].forEach(function(n){setTimeout(function(){var o=window[n];if(!o)return;window[n]=function(){var M=MF_MVA(),R=S_LOS.route;if(M&&M.smkL&&!M.test&&(n!=='mfMvUndo1'||R&&R.hexes.length<=M.smkL)){btToast('煙幕手榴弾の dr を振ったので、その前には戻せません。「ここで止まる」で終えてください');return;}return o.apply(this,arguments);};},150);});
/* 煙のある階 */
function smgLv(c){return c.typ==='gren'?Math.max(0,c.lv0||0):0;}
window.mfSmLv=function(id){var c=ASLFULL_SMK_API.list().filter(function(z){return z.id===id;})[0];if(!c)return;var o=MF_FL.opts({bd:String(c.bd),col:c.col,row:c.row}),i=o.indexOf(smgLv(c));c.lv0=o[(i+1)%o.length];ASLFULL_SMK_API.rebuild();rdSave();Draw();if(S_LOS.pxA&&S_LOS.pxB)setTimeout(function(){try{LosRunPixel();}catch(e){}},0);try{mfRmRe();}catch(e){}};
function smgRow(c){if(c.typ!=='gren'||MF_FL.max({bd:String(c.bd),col:c.col,row:c.row})<1)return '';return '<button class="rmB" style="width:auto" onclick="event.stopPropagation();mfSmLv(\''+c.id+'\')">'+MF_FL.nm(smgLv(c))+' ⇄</button>';}
window.MF_SMG={bar:smgBar,T:smgT,g:function(){return SMG;},lv:smgLv};
