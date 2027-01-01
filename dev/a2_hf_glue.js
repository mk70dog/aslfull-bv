/* ---------- v643(sample-ui108): 砲の攻撃で隠れた壕の守り(C3.4・C3.33・B27.3)・隠れた道路封鎖の守り(B29.3・A12.33)・オンラインの Wall Advantage・煙幕手榴弾の原 6 で分隊を分けて残す ----------
   作り方 dev/a2_build108.py。撃った側が送る x: {m:修正後の DR,n:TH#(g の時),t:使った TEM,g:1 命中の修正に入る(ITT),o:砲撃・OVR,i:間接射撃,a:[盤,列,行,階] 撃った所} */
function hfA(){try{var a=hexOfPx(S_LOS.pxA),f=window.MF_FL?MF_FL.cur('A')||0:0;return a?[String(a.bd!=null?a.bd:a.boardId),a.col,a.row,f]:undefined;}catch(e){return undefined;}}
/* 砲の結果を出した時(rfOrd)。壁の修正は目標の側が考えるので、歩兵の目標の値だけを持つ */
function hfGun(O,mode,ind,d,th,ci){if(!O||O.ch||O.ord!==mode||th&&th.dr===2)return {no:1};var t=d.tem||0;if(mode==='itt'){if(!th||th.dr==null||th.thNum==null)return {no:1};var x=(th.drm!=null?th.drm-gunTotalDRM():0)+shWith({hexCECrew:false,tgtCrewCE:false,vehTgt:false},gunTotalDRM);return d.ffmo?{no:1}:{ci:ci,x:{g:1,m:th.dr+x,n:th.thNum,t:t,a:hfA()}};}
  return d.ffmo?{no:1}:{ci:ci,x:{m:O.raw+O.drm('f'),t:t,i:ind?1:undefined,a:hfA()}};}
function hfX(ci,rc){var G=window.MF_ORG;return !G||G.no||G.ci!==ci||rc&&(rc.cl!=='f'||rc.v)?undefined:G.x;}
/* 壕: 砲撃・OVR は +4、ほかは +2(B27.3) */
function hfEnt(q,h,U){if(h.lv||!frHid('ent',h))return null;var I=U.filter(function(u){return enIn(enE(u.lk.g));});return I.length?{k:'ent',q:'ent:'+brKey(h),n:'壕',f:q.x&&q.x.o?4:2,I:I}:null;}
/* 道路封鎖: 石壁と同じ +2。LOS がその辺を越えること。間接射撃・OBA は越えなくても +1(B29.3・B29.5・B9.34)。壕の中・鉄条網の上・混乱した部隊だけでは主張できない(B9.32) */
var WLH=0;
function hfRbs(H){var k=mnK(H);return rbSides().filter(function(s){return (s.a===k||s.b===k)&&rbHid(s.a);});}
function hfRb(q,h,U){if(h.lv)return null;var H={boardId:h.bd,col:h.col,row:h.row},L=hfRbs(H);if(!L.length)return null;var I=U.filter(function(u){var e=enE(u.lk.g);return e&&!enIn(e)&&!wlNo(e).replace('HIP','');});if(!I.length)return null;var e=enE(I[0].lk.g);
  if(!q.x)return {k:'rb',q:'rb:'+L[0].a,n:'道路封鎖',f:null,I:I};
  if(q.x.o||q.x.i){var s0=L.filter(function(s){var o=wkH(s.a===mnK(H)?s.b:s.a);return wlMine(H,{boardId:o.bd!=null?String(o.bd):o.boardId,col:o.col,row:o.row},{rb:1});})[0];return s0?{k:'rb',q:'rb:'+s0.a,n:'道路封鎖',f:1,I:I}:null;}
  var a=q.x.a;if(!a)return {k:'rb',q:'rb:'+L[0].a,n:'道路封鎖',f:null,I:I};var A={bd:a[0],col:a[1],row:a[2],lv:a[3]||0},R=MF_FL.los(A,h);if(!R||R.error)return null;var pa=losColRowToGlobalCanon(A.bd,A.col,A.row),pb=losColRowToGlobalCanon(h.bd,h.col,h.row),x=wlX(H,e,null,pa,pb,R);if(!x||!x.rb||!(x.t>0)||!x.n)return null;
  var n=mnK(x.n),s=L.filter(function(z){return z.a===n||z.b===n;})[0];return s?{k:'rb',q:'rb:'+s.a,n:'道路封鎖',f:x.t,I:I}:null;}
function hfOut(q,o){if(!q.x||!(q.ci>=0)||o.f==null)return o;var t=q.x.t||0;o.d=t>0?Math.max(0,o.f-t):o.f;o.m=q.x.m+o.d;if(q.x.g){o.ms=o.m>q.x.n;o.r=o.ms?'-':null;o.same=!o.ms;}else{o.r=IFT[Math.max(0,Math.min(15,o.m))][q.ci];var k=iftKind(o.r);o.same=!!k&&k.t===q.t;}return o;}
function fuAll(q){var h={bd:String(q.h[0]),col:q.h[1],row:q.h[2],lv:q.h[3]||0},sd=nmSuSide(nmMyNatNow()),pk=q.rc&&q.rc.pk,g=q.rc&&q.rc.g,xg=q.rc&&q.rc.xg;if(q.rc&&q.rc.cl&&q.rc.cl!=='f'||!frPl())return null;
  var U=lkUnits(h,sd).filter(function(u){var k=String(u.lk.g).replace(/^相手/,'');return (!pk||pk.indexOf(k+'/'+u.lk.pid)>=0)&&(!g||k===g)&&(!xg||xg.indexOf(k)<0);}),L=[];if(!U.length)return null;
  ['hfEnt','hfRb'].forEach(function(n){var o=null;try{o=(n==='hfEnt'?hfEnt:hfRb)(q,h,U);}catch(e){console.log(n,e);}if(o){hfOut(q,o);if(o.d!==0&&!o.same)L.push(o);}});return {h:h,U:U,L:L};}
/* 1 つだけの時の形(前の版と同じ) */
function fuAt(q){var z=fuAll(q);return z&&z.L.length?Object.assign({h:z.h,U:z.U},z.L[0]):null;}
function hfT(o){return o.ms?'外れ':(iftKind(o.r)||{t:'効果なし'}).t;}
function fuCard(q){var z=null;try{z=fuAll(q);}catch(e){console.log('fu',e);}if(!z||!z.L.length)return '';var i="'"+q.id+"'",man=z.L.some(function(o){return o.d==null;});
  return '<div class="evC evP"><div class="evT">相手の射撃: '+esc(q.n)+' の自分の部隊に <b>'+esc(q.t)+'</b></div><div class="evX">'+z.L.map(function(o){return '隠れた'+o.n+(o.k==='ent'?'の中に ':'のうしろに ')+esc(o.I.map(function(u){return u.lbl;}).join('・'));}).join('。')+'。守りの修正を使うと、相手に見えます(A12.33)'+(man?'。この攻撃は出し直しが自動でできません。使う時は、撃った側の画面に TEM を入れて判定し直してください':'')+'</div><div class="onR">'+z.L.map(function(o){return o.d==null?'<button class="onB go" onclick="mfFuUse('+i+',1,\''+o.k+'\')">'+o.n+'を公開する</button>':'<button class="onB go" onclick="mfFuUse('+i+',0,\''+o.k+'\')">'+o.n+'の +'+o.f+' を使う: '+esc(q.t)+' → '+esc(hfT(o))+'</button>';}).join('')+'<button class="onB" onclick="mfOnPend('+i+')">使わずに判定</button><button class="onB" onclick="mfOnPend('+i+',1)">済ませた</button></div></div>';}
window.mfFuUse=function(id,only,kind){var q=MF_ON.pend(id),a=q&&fuAll(q),z=a&&a.L.filter(function(o){return !kind||o.k===kind;})[0];if(!z)return;frShow(z.q,'守りの修正を使った。A12.33');if(only){frPush();MF_ON.pendSet(function(L){return L;});return;}
  if(z.k==='rb')z.I.forEach(function(u){var e=enE(u.lk.g);if(e&&!(e.st&&e.st.wa)&&!wlNo(e)){e.st=e.st||{};e.st.wa={k:mnK(e),m:1,at:Date.now()};}}); /* 壁の TEM を使う = 主張する(B9.31) */
  var pk=function(U){return U.map(function(u){return String(u.lk.g).replace(/^相手/,'')+'/'+u.lk.pid;});},k=z.ms?null:iftKind(z.r),N=[],O=a.U.filter(function(u){return z.I.indexOf(u)<0;}),b=q.rc||{cl:'f'},to=hfT(z);
  if(k)N.push(Object.assign({},q,{id:q.id+'i',t:k.t,x:undefined,rc:Object.assign({},b,{pk:pk(z.I)})}));if(O.length)N.push(Object.assign({},q,{id:q.id+'o',rc:Object.assign({},b,{pk:pk(O)})}));
  MF_ON.pendSet(function(L){return L.filter(function(x){return x.id!==id;}).concat(N);});try{S.log.unshift({t:z.n+'の守り',x:esc(q.n+' +'+z.f+': '+q.t+' → '+to),c:'#5fd08a',ts:Date.now(),d:null});}catch(e){}frPush();btToast(z.n+'の +'+z.f+' を使った: '+(q.x.g?'命中 ':'修正後 ')+q.x.m+(z.d?sg(z.d):'')+'='+z.m+(q.x.g?' 対 TH# '+q.x.n:'')+' → '+to+'。'+z.n+'は相手に見えます(A12.33)');if(k)mfOnPend(q.id+'i');};
/* ---- オンラインの Wall Advantage(B9.32): 自分の部隊の分だけを自分の iPad が決める。同時に取った時は、手番の側がゆずる ---- */
function hfOnl(){try{return nmModeNow()==='online'&&MF_ON.play();}catch(e){return false;}}
function hfMe(e){return !hfOnl()||rdSd(e)===nmSuSide(nmMyNatNow());}
function hfWa(A){if(!hfOnl())return 0;var c=0;if(nmSuSide(nmMyNatNow())!==nmSuSide(smPhs(smOrd())))return 0;A.forEach(function(e){if(!hfMe(e)||!wlHas(e))return;var w=e.st.wa;if(Date.now()-(w.at||0)<20000&&wlFoe(e).length){delete e.st.wa;c=1;}});return c;}
/* ---- 原 dr 6 の分隊だけを、いまの Location に残す(A24.1) ---- */
function smgEnd(G){var M=MF_MVA(),u=G.U[G.u];if(!M)return;var eh=M.eh,slot=eh.grp,d=nmGeList(slot),nat=d.nat,I=d.items||[];if(I.filter(function(x){return x.kind==='mmc'||x.kind==='smc';}).length<=1){M.smkL=0;mfMvEnd();return;}
  var nk=nmGeFreeSlot();if(!nk){btToast('空いている編成がありません。「ここで止まる」で、全員を止めてください');return;}try{nmGrpTagFreeze(nat);var TM=nmGrpTagMap(),t0=TM.t[slot]||'A';TM.t[slot]=t0.replace(/\+$/,'')+'1';TM.t[nk]=t0.replace(/\+$/,'')+'2';}catch(e){}
  var y=nmGeMoveUnit(slot,u.lk.pid,nk,nat);if(!y){btToast(u.lbl+' を分けられません。「ここで止まる」で終えてください');return;}var st=JSON.parse(JSON.stringify(eh.st||{}));st.mv=1;var e3={boardId:eh.boardId,col:eh.col,row:eh.row,st:st,grp:nk};if(window.MF_FL)MF_FL.put(e3,MF_FL.of(eh));nmSideList(M.sd).push(e3);try{saveState();}catch(e){}Draw();btToast(nmGrpLbl(nk)+'('+y.label+')をここに残しました(原 dr 6、A24.1)。残りは進めます');}
window.MF_HF={all:fuAll,x:hfX,gun:hfGun};
