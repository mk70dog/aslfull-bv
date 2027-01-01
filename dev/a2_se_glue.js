/* ---------- v645(sample-ui110): 下水道の移動(B8.1〜B8.5)を地図で ----------
   下水道の中の部隊は、地図のカウンターの一覧から外して S_LOS.swr に入れる(ほかの LOS・射撃・潰走・突撃から見えない、B8.2)。
   S_LOS.swr[id]={sc,nat,v:版,b,c,r,E:[カウンター],nw:入った直後,o:最後に動いた Player Turn,go:{dr,lost}=行き先待ち,lost,dr,drm:[[値,文]],adj:後から足す修正,enc:包囲された所から入った,blk:上が瓦礫・Blaze,out:射撃のため地図に出している,x:終わった}
   発見された部隊への射撃の間だけ、階 −1(st.sw=id)で地図に出す。作り方 dev/a2_build110.py */
var SWO=0,SWD={},SWNT='',SWQ=0;
var SWC={BV2:{n:'SOV'},BV3:{n:'SOV',m:/\[P\]/,g:/国内軍/,t:'国内軍'},BV4:{n:'SOV'},BV135:{n:'GER',m:/^2-3-7/,t:'ヒトラー・ユーゲント'}};
function swCf(){var s=btScId(),c=SWC[s];if(c)return c;var B=(curScen()||{}).bal||{};for(var n in B)if(/下水道移動を認める/.test(B[n]))return {n:n,bal:1};return null;}
function swR(){return S_LOS.swr||(S_LOS.swr={});}
function swL(){var s=btScId();return Object.keys(S_LOS.swr||{}).map(function(i){return S_LOS.swr[i];}).filter(function(q){return q&&!q.x&&q.sc===s;});}
function swMy(n){return !syOnl()||nmSuSide(n)===nmSuSide(nmMyNatNow());}
function swOp(n){return !syOnl()||!swMy(n);}
function swFoe(n){return Object.keys((curScen()||{}).f||{}).filter(function(k){return nmSuSide(k)!==nmSuSide(n);})[0];}
function swHk(q){return q.b+':'+q.c+':'+q.r;}
function swHx(q){return {boardId:q.b,bd:q.b,col:q.c,row:q.r,lv:0};}
function swTurn(n){return nmSuSide(smPhs(smOrd()))===nmSuSide(n);}
/* 地図に出している下水道の部隊がいるヘクスか */
window.MF_SWAT=function(h){if(!h)return false;var b=String(h.boardId!=null?h.boardId:h.bd);return swL().some(function(q){return q.out&&q.b===b&&q.c===h.col&&q.r===h.row;});};
window.MF_SWU=function(e){return !!(e&&e.st&&e.st.sw);};
/* 上の Manhole が使えるか(瓦礫・Blaze なら、ない物と同じ。下水道の Location は残る、B8.5) */
function swBlk(k){var r=rubAt(k);return r&&!r.lv||/Rubble/.test(clTer(k))?'瓦礫':(S_LOS.fireHexes||{})[k]===2?'Blaze':'';}
function swSave(q){if(q)q.v=(q.v||0)+1;try{saveState();}catch(e){}swDraw();Draw();try{if(syOnl()){nmAsKick();MF_ON.push();}}catch(e){}}
function swLog(t,c){try{logResult(function(){return {tabLbl:'下水道',text:t,color:c||'#9ad08a',detail:null};});}catch(e){}}
/* 2 台の記録を合わせる: 版の新しい方 */
window.MF_SWMG=function(a,b){var o={};[a||{},b||{}].forEach(function(z){Object.keys(z).forEach(function(i){if(!o[i]||(z[i].v||0)>(o[i].v||0))o[i]=z[i];});});S_LOS.swr=o;};
/* ---- だれが入れるか(B8.4) ---- */
function swItems(E){return E.reduce(function(a,e){return a.concat(rdItems(e.grp));},[]);}
function swCap(e,nat){var c=swCf();if(!c||nmSuSide(c.n)!==nmSuSide(nat))return false;if(!c.m)return true;var U=rdItems(e.grp).filter(function(u){return !u.x.dmy;}),M=U.filter(function(u){return u.kind==='mmc';});if(M.length)return M.every(function(u){return c.m.test(u.lbl);});if(!c.g)return false;try{var G=znGrpOf(e,nat);return G.some(function(q){return c.g.test(q.t||'');});}catch(x){return false;}}
function swSz(E){var n=0,s=0;swItems(E).forEach(function(u){if(u.kind==='smc')s++;else if(u.kind==='mmc'&&!u.x.dmy)n+=osHalf(u)?0.5:1;});return {n:n,s:s};}
function swPP(e){return avU(e).filter(function(u){return (u.pp||0)>(u.kind==='smc'?(u.wnd?0:1):3)-(u.cx?1:0);}).map(function(u){return u.lbl;});}
function swBad(e){var w=[];if(e.rd)return '乗車中';if((e.st||{}).mv)return 'もう動いた';rdItems(e.grp).forEach(function(u){if(u.x.broken)w.push(u.lbl+' 混乱');else if(u.x.berserk)w.push(u.lbl+' 狂乱');else if(u.kind==='una')w.push(u.lbl+' 非武装');else if(u.x.pinned)w.push(u.lbl+' PIN');});if(w.length)return w.join('・');var p=swPP(e);return p.length?p.join('・')+' の荷物が IPC を超えています':'';}
function swHere(h,sd){return (nmSideList(sd)||[]).filter(function(e){return e&&e.grp&&!e.veh&&!e.gun&&!e.off&&!e.wiped&&String(e.boardId)===String(h.boardId)&&e.col===h.col&&e.row===h.row&&!MF_FL.of(e);});}
/* 部隊のメニューの行。null なら出さない */
window.MF_SWROW=function(e,sd){var c=swCf();if(!c||!e||!e.grp||e.veh||e.gun||MF_FL.of(e))return null;var n=nmGeList(e.grp).nat;if(!mhAt(e.boardId,e.col,e.row))return null;if(c.bal&&!swCap(e,n))return null;var w=rdPh()!=='mph'||!swTurn(n)?'自分の MPh の最初だけ(B8.4)':swBlk(mnK(e))?'Manhole が'+swBlk(mnK(e))+'で塞がれている(B8.5)':swBad(e);return ['route','下水道へ(B8.4)',w||(c.bal?'バランスでソ連軍に認めた時だけ。':'')+'全部の MF を使い、3 ヘクス以内の Manhole の下へ',w?null:'sewer'];};
window.MF_SWGO=function(h,sd,e){btEnsureGraph().then(function(){SWD={h:{boardId:String(e.boardId),col:e.col,row:e.row},sd:sd,g:{},tc:{}};SWD.g[e.grp]=1;SWO='in';swDraw();});};
/* ---- 行き先(B8.41・B8.4・B8.44): 3 ヘクス以内、水域の下は通れない、敵のいる下水道には入れない、3 個分隊+SMC 4 人まで ---- */
function swWet(i){var N=BTG.nodes[i],h={boardId:String(N.b),bd:String(N.b),col:N.c,row:N.r},b=brAt(h);return /Water|Canal|River|Lake/i.test(clTer(h.boardId+':'+h.col+':'+h.row))||!!(b&&b.w===8);}
function swDest(q){var s=btNodeOf(q.b,q.c,q.r),nb=spNb(),D={},Q=[s],o=[],z=q.sz||{n:0,s:0};if(s==null)return o;D[s]=0;while(Q.length){var i=Q.shift();if(D[i]>=3)continue;nb[i].forEach(function(j){if(D[j]==null&&!swWet(j)){D[j]=D[i]+1;Q.push(j);}});}
  Object.keys(D).forEach(function(i){i=+i;var N=BTG.nodes[i];if(i===s&&!q.nw||!mhAt(N.b,N.c,N.r))return;var L=swL().filter(function(p){return p!==q&&!p.nw0&&btNodeOf(p.b,p.c,p.r)===i;});if(L.some(function(p){return nmSuSide(p.nat)!==nmSuSide(q.nat);}))return;var y=L.reduce(function(a,p){var k=p.sz||{n:0,s:0};return {n:a.n+k.n,s:a.s+k.s};},z);if(y.n>3||y.s>4)return;o.push(i);});return o.sort(function(a,b){return D[a]-D[b];});}
/* ---- 出る dr の修正(Sewer Emergence Chart) ---- */
function swDrm(q){var L=[],h=swHx(q),k=swHk(q),sd=nmSuSide(q.nat),od=sd==='f'?'e':'f',me=swHere(h,sd).length||(nmSideList(sd)||[]).some(function(e){return e&&(e.veh||e.grp)&&!e.off&&!(e.st||{}).wk&&!(e.st||{}).sw&&String(e.boardId)===q.b&&e.col===q.c&&e.row===q.r&&!MF_FL.of(e);}),fo=(nmSideList(od)||[]).filter(function(e){return e&&!e.off&&!e.wiped&&!e.hip&&(e.grp||e.veh)&&!(e.st||{}).wk&&!(e.st||{}).aband&&!(e.st||{}).sw;}),T=clTer(k);
  if(me)L.push([-1,'Manhole に味方の部隊']);var hr=fo.filter(function(e){return String(e.boardId)===q.b&&e.col===q.c&&e.row===q.r;}),hg=hr.filter(function(e){return !MF_FL.of(e);});
  if(/Building|Rowhouse|Factory|Multiple/i.test(T)){if(!hg.length)L.push([-1,'Manhole は敵のいない建物']);}else{var see=fo.filter(function(e){var a=MF_FL.hOf(e);if(String(e.boardId)===q.b&&e.col===q.c&&e.row===q.r)return true;var l=MF_FL.los(a,{bd:q.b,col:q.c,row:q.r,lv:0});return !(l&&(l.blocked||(l.hindranceDrm||0)>=2));});if(!see.length)L.push([-1,fo.length?'Manhole は敵の LOS 外(妨害 +2 以上を含む)':'Manhole を見ている敵がいない']);}
  if(q.lost)L.push([1,'Lost 中']);
  var n=0;hg.forEach(function(e){if(e.grp&&!e.veh&&!e.gun)rdItems(e.grp).forEach(function(u){if(u.kind==='mmc'&&!u.x.broken&&!u.x.berserk&&!u.x.conc&&!u.x.dmy)n++;});});if(n)L.push([n,'Manhole の統制の敵 MMC '+n+' 個']);
  var nb=spNb()[btNodeOf(q.b,q.c,q.r)]||[];if(swL().some(function(p){return nmSuSide(p.nat)!==sd&&nb.indexOf(btNodeOf(p.b,p.c,p.r))>=0;}))L.push([1,'隣の下水道に敵']);return L;}
function swFin(q){return q.dr+(q.drm||[]).reduce(function(a,d){return a+d[0];},0)+(q.adj||0);}
function swEm(q){if(q.blk)return 'blk';if(!q.dr)return '';var f=swFin(q);return f<=4?'ok':f<=6?'no':'dis';}
var SWE={ok:['APh に Manhole へ出られます','#40c080'],no:['このゲームターンは出られません','#ffd060'],dis:['発見されました。このゲームターンは出られません','#ff8a70'],blk:['上の Manhole が塞がれているので、出る dr はありません(B8.5)','#ffd060']};
/* ---- 出し入れ ---- */
function swIn(q,see){if(q.out)return;q.out=1;q.ot=Date.now();q.E.forEach(function(e){e.boardId=q.b;e.col=q.c;e.row=q.r;e.st=e.st||{};e.st.sw=q.id;delete e.hip;MF_FL.put(e,-1);nmSideList(nmSuSide(q.nat)).push(e);if(see){rdItems(e.grp).forEach(function(u){u.x.conc=false;});nmStSave(e.grp);}});q.E=[];}
/* 地図から戻す。混乱・狂乱は除去(B8.45) */
function swBack(q){var sd=nmSuSide(q.nat),L=nmSideList(sd).filter(function(e){return e&&e.st&&e.st.sw===q.id;}),K=[];
  L.forEach(function(e){if(!rdItems(e.grp).some(function(u){return u.x.broken||u.x.berserk;}))return;var U=lkUnits(MF_FL.hOf(e),sd,0,1).filter(function(u){return u.lk.g===e.grp&&(u.brk||u.bsk||u.x&&u.x.broken);});U.forEach(function(u){rdOwn(e.grp,u.lk.pid).reverse().forEach(function(c){rdDrop(e.grp,c.c);});u.gone=true;K.push(u.lbl);});lkSync({lk:1,_bk:1},U);});
  L=nmSideList(sd).filter(function(e){return e&&e.st&&e.st.sw===q.id;});q.E=[];L.forEach(function(e){var A=nmSideList(sd),i=A.indexOf(e);if(i>=0)A.splice(i,1);if(!rdItems(e.grp).length)return;rdItems(e.grp).forEach(function(u){u.x.conc=true;});nmStSave(e.grp);MF_FL.put(e,0);delete e.st.sw;q.E.push(e);});delete q.out;delete q.keep;q.sz=swSz(q.E);if(!q.E.length)q.x=1;
  if(K.length){btToast('下水道で混乱・狂乱したので除去: '+K.join('・')+'(B8.45)');swLog('下水道で混乱・狂乱して除去: '+K.join('・')+'(B8.45)','#ff8a70');}swSave(q);}
function swKill(q,t){swIn(q);var sd=nmSuSide(q.nat);nmSideList(sd).filter(function(e){return e.st&&e.st.sw===q.id;}).forEach(function(e){var U=lkUnits(MF_FL.hOf(e),sd,0,1).filter(function(u){return u.lk.g===e.grp;});U.forEach(function(u){rdOwn(e.grp,u.lk.pid).reverse().forEach(function(c){rdDrop(e.grp,c.c);});u.gone=true;});lkSync({lk:1,_bk:1},U);});var A=nmSideList(sd);for(var i=A.length-1;i>=0;i--)if(A[i].st&&A[i].st.sw===q.id)A.splice(i,1);q.E=[];q.x=1;delete q.out;btToast(t);swLog(t,'#ff8a70');swSave(q);}
function swPlace(q,i){var N=BTG.nodes[i],f=mnNm(swHk(q));q.b=String(N.b);q.c=N.c;q.r=N.r;q.lost=q.go.lost;q.o=smOrd();delete q.go;delete q.nw;q.adj=0;q.dr=0;q.drm=[];q.blk=swBlk(swHk(q));swLog('下水道: '+f+' → '+mnNm(swHk(q))+(q.lost?'(Lost、相手が決めた)':''));}
/* ---- 操作 ---- */
window.mfSw=function(a,x,y){var q=swR()[x];
  if(a==='open'){SWO='list';btEnsureGraph().then(swDraw);return;}if(a==='close'){SWO=0;swDraw();Draw();return;}
  if(a==='g'){if(SWD.g[x])delete SWD.g[x];else SWD.g[x]=1;swDraw();return;}if(a==='d'){SWD.d=SWD.d===x?0:x;swDraw();return;}
  if(a==='tc'){var e=enE(x),L=rdItems(x).filter(function(u){return u.pid===y;})[0];if(!e||!L)return;var d1=ryRoll(),d2=ryRoll(),m=mgMor(mgU(x,y)),ok=d1+d2+4<=m;nmStOf(e).sw4=(nmStOf(e).sw4&&nmStOf(e).sw4.o===smOrd()?nmStOf(e).sw4:{o:smOrd(),p:{}});nmStOf(e).sw4.p[y]=ok?1:-1;var t=L.lbl+' の 4TC: DR '+(d1+d2)+' + 4 = '+(d1+d2+4)+' '+(ok?'≤':'>')+' '+m+' → '+(ok?'合格':'不合格');btToast(t);swLog(t+'(B8.4)');swSave();return;}
  if(a==='decl'){var E=swHere(SWD.h,SWD.sd).filter(function(e){return SWD.g[e.grp];}),w=swInNo(E);if(w){btToast(w);return;}try{nmBkSnap('下水道へ');}catch(z){}var nat=nmGeList(E[0].grp).nat,id='w'+Date.now().toString(36)+Math.floor(Math.random()*1e3),enc=!!(window.MF_ENC&&MF_ENC.at({bd:SWD.h.boardId,col:SWD.h.col,row:SWD.h.row,lv:0},nat)),A=nmSideList(SWD.sd);
    q=swR()[id]={id:id,sc:btScId(),nat:nat,v:0,b:SWD.h.boardId,c:SWD.h.col,r:SWD.h.row,E:[],nw:1,nw0:1,enc:enc};E.forEach(function(e){A.splice(A.indexOf(e),1);var s=e.st||{};e.st={};if(s.fl)e.st.fl=s.fl;delete e.hip;rdItems(e.grp).forEach(function(u){u.x.conc=true;});nmStSave(e.grp);q.E.push(e);});q.sz=swSz(q.E);a='dr';x=id;swLog('下水道移動: '+mnNm(swHk(q))+' から '+E.length+' 組(B8.41)');}
  if(!q)return;
  if(a==='dr'){var r=ryRoll(SWD.d||0),f=r+(q.lost?1:0);SWD.d=0;delete q.nw0;q.go={dr:r,lost:f>=6?1:0,was:q.lost?1:0};q.adj=0;swLog('下水道移動の dr '+r+(q.lost?' + 1':'')+' → '+(f>=6?'Lost(相手が動かす)':'自分で動かす')+'(B8.41)');
    if(!swDest(q).length){if(q.nw){/* 入った所の下には必ずいられる */}swKill(q,'動ける下水道がないので除去(B8.41)');return;}SWO='go';SWD.id=x;swSave(q);return;}
  if(a==='to'){if(!q.go||swDest(q).indexOf(y)<0)return;if(q.go.lost?!swOp(q.nat):!swMy(q.nat)){btToast(q.go.lost?'Lost なので、相手が行き先を決めます':'この部隊の側が決めます');return;}swPlace(q,y);SWO='list';if(!q.blk)btToast(mnNm(swHk(q))+' の下へ。続けて、出る dr を振ってください(B8.42)');swSave(q);return;}
  if(a==='em'){if(q.dr||q.blk)return;q.drm=swDrm(q);q.dr=ryRoll(SWD.d||0);SWD.d=0;swLog('出る dr '+q.dr+' → '+swFin(q)+': '+SWE[swEm(q)][0]+'(B8.42)');swSave(q);return;}
  if(a==='adj'){q.adj=Math.max(0,(q.adj||0)+y);swSave(q);return;}
  if(a==='kill'){swKill(q,'下水道で動けなかったので除去(B8.41)');return;}
  if(a==='out'){swEmerge(q,y);return;}
  if(a==='fire'){swFire(q,y);return;}};
function mgU(g,pid){var e=enE(g);return lkUnits(MF_FL.hOf(e),rdSd(e)).filter(function(u){return u.lk.g===g&&u.lk.pid===pid;})[0];}
function swInNo(E){if(!E.length)return '入る部隊を選んでください';var z=swSz(E),b=E.map(swBad).filter(Boolean)[0];if(b)return b;if(z.n>3||z.s>4)return '下水道は 3 個分隊と SMC 4 人までです(A5.6)';var n=nmGeList(E[0].grp).nat;if(!E.every(function(e){return swCap(e,n);})&&!E.some(function(e){var s=(e.st||{}).sw4;return s&&s.o===smOrd()&&rdItems(e.grp).some(function(u){return s.p[u.pid]===1;});}))return 'SSR で認められていない部隊は、一緒に入る指揮官が 4TC に合格した時だけです(B8.4)';return '';}
/* Manhole へ出る(APh、B8.41・B8.42) */
function swEmerge(q,see){if(swEm(q)!=='ok'||rdPh()!=='aph'||!swTurn(q.nat)||q.o!==smOrd())return;var sd=nmSuSide(q.nat),od=lkOpp(sd),n={bd:q.b,col:q.c,row:q.r,lv:0},foe=lkGrps(n,od).filter(function(e){return !e.hip;}),fv=lkVehs(n,od);if(foe.length&&ASLFULL_FORT_IS(q.b,q.c,q.r)){btToast('敵のいる要塞化建物へは出られません(B23.922)');return;}
  try{nmBkSnap('下水道から出る');}catch(e){}q.E.forEach(function(e){e.boardId=q.b;e.col=q.c;e.row=q.r;e.st={};MF_FL.put(e,0);if(enAt(n))e.st.abvEnt=1;nmSideList(sd).push(e);rdItems(e.grp).forEach(function(u){if(see)u.x.conc=!!u.x.dmy;if(q.enc){u.x.cx=true;u.x.pinned=true;}});nmStSave(e.grp);});var c=!see;q.E=[];q.x=1;SWO=0;swLog(mnNm(swHk(q))+' で下水道から出た'+(c?'(隠蔽のまま)':'')+(q.enc?'。包囲された所から入ったので PIN と CX':'')+'(B8.41)');swSave(q);nmSideList(sd).slice(-1).forEach(function(e){wrLand(e);});
  if(foe.length||fv.length){btToast('敵のヘクスに出ました: 白兵戦'+(c?'(不意打ちの判定あり、A11.4)':''));setTimeout(function(){lkCC(n,sd,foe.length?'inf':'veh');if(CCG&&CCG.kind==='inf'&&(c||lkCover(n)||CCG.D.some(function(x){return x.conc;})))mfCcAmb('on',true);},300);}else btToast(mnNm(swHk(q))+' に出ました'+(q.enc?'(PIN・CX、B8.41)':''));}
/* 発見された部隊と、真上の部隊の射撃(B8.3・B8.42・B8.43) */
function swFk(q){return swEm(q)==='dis'&&q.o===smOrd()&&!q.go;}
function swUp(q){var sd=nmSuSide(q.nat);return swHere(swHx(q),sd==='f'?'e':'f').filter(function(e){return !e.hip&&rdItems(e.grp).some(function(u){return !u.x.broken&&!u.x.dmy;});});}
function swFire(q,up){var P=rdPh(),U=swUp(q);if(!swFk(q)||!U.length)return;if(!q.out)swIn(q,up?0:1);var e=up?nmSideList(nmSuSide(q.nat)).filter(function(x){return x.st&&x.st.sw===q.id;})[0]:U[0];SWO=0;swDraw();try{IJ.sA=null;}catch(z){}MF_FL.same(e,up?0:-1);try{LosRunPixel();}catch(z){}try{saveState();Draw();}catch(z){}q.ot=Date.now();mfIjOpen();}
/* ---- 画面 ---- */
function swNm(q){return swMy(q.nat)?q.E.map(function(e){return nmGrpLbl(e.grp);}).join('・')||'部隊':'Sewer ?';}
function swDice(){return '<div class="sxR"><span>dr</span>'+[1,2,3,4,5,6].map(function(i){return '<button class="'+(SWD.d===i?'on':'')+'" onclick="event.stopPropagation();mfSw(\'d\','+i+')">'+i+'</button>';}).join('')+'</div>';}
function swB(t,a,x,y,on,go){return sxB(t,'mfSw(\''+a+'\',\''+x+'\''+(y==null?'':','+y)+')',on,go);}
function swCard(q){var P=rdPh(),my=swMy(q.nat),tn=swTurn(q.nat),em=swEm(q),mv=q.o===smOrd(),h='<div style="margin-top:8px;padding:8px 10px;border:1px solid #39414f;border-radius:10px"><div style="font-weight:700;color:#9ad08a">'+esc(mnNm(swHk(q)))+' の下: '+esc(swNm(q))+(q.lost?' <span style="color:#ff8a70">Lost ?</span>':'')+'</div>';
  if(q.go)h+=sxP(q.go.lost?'dr '+q.go.dr+(q.go.was?' + 1':'')+' → <b style="color:#ff8a70">Lost</b>。相手が行き先を決めます。':'行き先を決めてください。')+((q.go.lost?swOp(q.nat):my)?'<div class="sxR sxW">'+swB('行き先を選ぶ','pick',q.id,null,0,1)+'</div>':'');
  else if(tn&&P==='mph'&&!mv)h+=sxP('この MPh に必ず動きます(別の下水道のヘクスへ、3 ヘクスまで)。動けなければ除去(B8.41)。')+(my?swDice()+'<div class="sxR sxW">'+swB('🎲 下水道移動の dr','dr',q.id,null,0,1)+'</div>':'');
  else if(tn&&!mv&&P!=='rph'&&P!=='pfph')h+=sxP('<b style="color:#ff8a70">この MPh に動いていません。</b>動けない時は除去です(B8.41)。')+(my?'<div class="sxR sxW">'+swB('いま動かす(直し)','dr',q.id)+swB('除去する','kill',q.id)+'</div>':'');
  else if(mv){if(!q.dr&&!q.blk){h+=sxP('MPh の終わりに出る dr を振ります(B8.42)。修正: '+(swDrm(q).map(function(d){return esc(d[1])+' <b>'+sg(d[0])+'</b>';}).join('、')||'なし'));if(my)h+=swDice()+'<div class="sxR sxW">'+swB('🎲 出る dr','em',q.id,null,0,1)+'</div>';}
    else{h+=sxP((q.dr?'出る dr '+q.dr+(q.drm||[]).map(function(d){return '、'+esc(d[1])+' '+sg(d[0]);}).join('')+(q.adj?'、後から見せた敵 +'+q.adj:'')+' = <b>'+swFin(q)+'</b><br>':'')+'<b style="color:'+SWE[em][1]+'">'+SWE[em][0]+'</b>');
      if(q.dr&&!q.out&&/^(mph|dfph)$/.test(P))h+='<div class="sxR"><span>隠れていた敵の MMC(Manhole)・隣の下水道の敵を見せる: 1 個 +1</span>'+swB('−','adj',q.id,-1)+'<b>'+(q.adj||0)+'</b>'+swB('+','adj',q.id,1)+'</div>';
      if(em==='ok'&&P==='aph'&&tn&&my)h+='<div class="sxR sxW">'+swB('隠蔽のまま出る','out',q.id,0,0,1)+swB('見せて出る','out',q.id,1)+'</div>'+sxP('出なくても構いません。');
      if(em==='dis'){var U=swUp(q);if(!U.length)h+=sxP('真上の Manhole に敵の歩兵がいないので、撃たれません。');else if(/^(mph|dfph)$/.test(P))h+=sxP('真上の歩兵だけが撃てます: PBF、危険移動 −2、TEM なし、隠蔽の利益なし(B8.3・B8.42)。混乱したら除去(B8.45)。')+(swOp(q.nat)&&(!syOnl()||q.out)?'<div class="sxR sxW">'+swB('⚡ Manhole から撃つ','fire',q.id,0,0,1)+'</div>':'');else if(P==='afph'&&tn)h+=sxP('発見された部隊は、AFPh に真上の Manhole の敵を撃てます(B8.43)。')+(my?'<div class="sxR sxW">'+swB('⚡ 下水道から撃つ','fire',q.id,1,0,1)+'</div>':'');}}}
  else h+=sxP('下水道の中。次の自分の MPh に動きます。上の部隊からは見えず、撃たれません(B8.2)。');return h+'</div>';}
function swHtml(){var h='';if(SWO==='in'){var E=swHere(SWD.h,SWD.sd),n=E.length&&nmGeList(E[0].grp).nat,c=swCf();h=sxP(esc(mnNm(SWD.h.boardId+':'+SWD.h.col+':'+SWD.h.row))+' の Manhole から入ります。一緒に入る部隊は 1 つのスタックになり、全部の MF を使います(B8.4・B8.41)。');
    E.forEach(function(e){var b=swBad(e),cp=swCap(e,n),s4=(e.st||{}).sw4;h+='<div class="sxR sxW"><span>'+esc(nmGrpLbl(e.grp))+': '+esc(rdItems(e.grp).map(function(u){return u.lbl;}).join('・'))+(b?' <b style="color:#ff8a70">'+esc(b)+'</b>':cp?'':' <b style="color:#ffd060">SSR で認められていない</b>')+'</span>'+(b?'':swB(SWD.g[e.grp]?'✓ 入る':'入れる','g',e.grp,null,SWD.g[e.grp]))+(b||cp&&E.every(function(x){return swCap(x,n);})?'':rdItems(e.grp).filter(function(u){return u.kind==='smc'&&!u.x.hero&&!u.x.dmy&&u.lbl!=='1-4-9';}).map(function(u){var r=s4&&s4.o===smOrd()&&s4.p[u.pid];return r?'<span style="flex:0 0 auto">4TC '+(r>0?'合格':'不合格')+'</span>':swB('🎲 '+u.lbl+' の 4TC','tc',e.grp,u.pid);}).join(''))+'</div>';});
    var A=E.filter(function(e){return SWD.g[e.grp];}),w=swInNo(A),z=swSz(A);h+=sxP('選んだ部隊: '+z.n+' 個分隊相当・SMC '+z.s+' 人(3 個分隊と SMC 4 人まで)')+(w?sxP('<b style="color:#ff8a70">'+esc(w)+'</b>'):'')+swDice()+'<div class="sxR sxW">'+(w?'':swB('🎲 下水道移動を宣言して dr','decl','',null,0,1))+'</div>'+sxP('dr 5 以下なら自分で動かし、6 なら Lost で相手が行き先を決めます。宣言すると取り消せません。');}
  else{var L=swL();h=L.map(swCard).join('')||sxP('下水道に部隊はいません。');}return h;}
function swDraw(){var d=document.getElementById('mfSx'),q=SWD.id&&swR()[SWD.id];if(SWO==='go'&&(!q||q.x||!q.go))SWO='list';swBar();if(!SWO||SWO==='go'){if(d&&d.dataset.sw)d.remove();swChip();return;}if(SXO)return;if(!d){d=document.createElement('div');d.id='mfSx';d.onclick=function(e){e.stopPropagation();};document.body.appendChild(d);}d.dataset.sw=1;
  var b='';try{b=btGraphReady()?swHtml():sxP('地図を読んでいます…');}catch(e){console.log('sw',e);}d.innerHTML=sxCss()+'<div class="zh"><span>下水道(B8)</span><button onclick="event.stopPropagation();mfSw(\'close\')">閉じる</button></div>'+b;swChip();}
/* 下水道の部隊の札。カウンターの上に描く(階の札と同じ所から呼ぶ) */
window.MF_SWSVG=function(dl){var h='';try{var T={};swL().forEach(function(p){if(p.nw&&!p.go)return;var k=swHk(p);(T[k]=T[k]||[]).push(p);});Object.keys(T).forEach(function(k){var p=T[k][0],g=losColRowToGlobalCanon(p.b,p.c,p.r),c=g&&losCanonicalToDisplay(g.x,g.y,dl);if(!c)return;var lo=T[k].some(function(z){return z.lost;}),t=(lo?'Lost ?':'下水道 ?')+(T[k].length>1?' '+T[k].length:'');
      h+='<g class="swT" pointer-events="none" transform="rotate('+(-S_LOS.viewRot)+' '+c.x+' '+c.y+')"><rect x="'+(c.x-31)+'" y="'+(c.y+19)+'" width="62" height="17" rx="5" fill="#14171d" stroke="'+(lo?'#ff8a70':'#9ad08a')+'" stroke-width="2"/><text x="'+c.x+'" y="'+(c.y+32)+'" text-anchor="middle" font-size="12" font-weight="900" fill="'+(lo?'#ff8a70':'#9ad08a')+'">'+t+'</text></g>';});}catch(e){console.log('swTag',e);}return h;};
/* 行き先を地図で選ぶ */
function swBar(){var b=document.getElementById('mfSwB'),q=SWD.id&&swR()[SWD.id];if(SWO!=='go'||!q||!q.go||!btGraphReady()){if(b)b.remove();return;}if(!b){b=document.createElement('div');b.id='mfSwB';b.onclick=function(e){e.stopPropagation();};document.body.appendChild(b);}
  b.style.cssText='position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:9500;width:min(560px,94vw);background:#1c1f27;border:1px solid '+(q.go.lost?'#ff8a70':'#9ad08a')+';border-radius:12px;padding:10px 12px;color:#e8eef4;font:400 13px AppFont,AppJP,monospace;box-shadow:0 6px 24px #000a';var D=swDest(q);
  b.innerHTML='<div style="display:flex;gap:8px;align-items:center"><b style="flex:1;color:'+(q.go.lost?'#ff8a70':'#9ad08a')+'">'+(q.go.lost?'Lost: 相手が行き先をタップ':'下水道の行き先をタップ')+'</b><button style="font:700 14px AppFont,AppJP,monospace;color:#e8eef4;background:#262d38;border:1px solid #39414f;border-radius:8px;padding:8px 12px" onclick="event.stopPropagation();mfSw(\'open\')">あとで</button></div><div style="color:#9fb2c8;margin:5px 0 6px">dr '+q.go.dr+(q.go.was?' + 1':'')+'。3 ヘクス以内の Manhole の下、水域の下は通れない(B8.4)</div><div style="display:flex;gap:6px;flex-wrap:wrap">'+D.map(function(i){return '<button style="font:700 14px AppFont,AppJP,monospace;color:#e8eef4;background:#262d38;border:1px solid #39414f;border-radius:8px;padding:8px 12px" onclick="event.stopPropagation();mfSw(\'to\',\''+q.id+'\','+i+')">'+esc(znNm(i))+'</button>';}).join('')+'</div>';}
/* 下水道の中に TEM はない(B8.3)。建物の下でも 0 */
(function(){var o=window.losComputeApplyData;window.losComputeApplyData=losComputeApplyData=function(){var d=o.apply(this,arguments);try{var b=hexOfPx(S_LOS.pxB);if(d&&b&&b.lv===-1&&MF_SWAT(b)){d.tem=0;d.temId='open';}}catch(e){console.log('swTem',e);}return d;};})();
(function(){var C0=window.LosMapClick;window.LosMapClick=function(ev){var q=SWO==='go'&&SWD.id&&swR()[SWD.id];if(q&&q.go){var H=null;try{H=losHexAtClient(ev.clientX,ev.clientY);}catch(e){}if(H){var i=btNodeOf(H.boardId,H.col,H.row);if(swDest(q).indexOf(i)>=0)mfSw('to',q.id,i);else btToast('光っているヘクスから選んでください');}return;}return C0.apply(this,arguments);};
  var A0=window.mfSw;window.mfSw=function(a,x,y){if(a==='pick'){SWO='go';SWD.id=x;swDraw();Draw();return;}return A0.apply(this,arguments);};
  var W0=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=W0.apply(this,arguments);try{var q=SWO==='go'&&SWD.id&&swR()[SWD.id];if(q&&q.go&&btGraphReady())swDest(q).forEach(function(i){var N=BTG.nodes[i],g=losColRowToGlobalCanon(N.b,N.c,N.r),c=g&&losCanonicalToDisplay(g.x,g.y,dl);if(c)h+='<circle cx="'+c.x+'" cy="'+c.y+'" r="25" fill="#9ad08a44" stroke="'+(q.go.lost?'#ff8a70':'#9ad08a')+'" stroke-width="4" pointer-events="none"/>';});}catch(e){console.log('swSvg',e);}return h;};
  var D0=window.Draw;window.Draw=Draw=function(){var x=D0.apply(this,arguments);try{swTick();}catch(e){console.log('swTick',e);}return x;};})();
function swDue(q){var P=rdPh(),tn=swTurn(q.nat),mv=q.o===smOrd();if(q.go)return q.go.lost?swOp(q.nat):swMy(q.nat);if(tn&&P==='mph'&&swMy(q.nat))return !mv||!q.dr&&!q.blk;if(tn&&/^(dfph|afph|rtph|aph|ccph)$/.test(P)&&swMy(q.nat)&&(!mv||!q.dr&&!q.blk))return true;if(swFk(q)&&swUp(q).length)return /^(mph|dfph)$/.test(P)?swOp(q.nat):P==='afph'&&swMy(q.nat);return P==='aph'&&tn&&mv&&swEm(q)==='ok'&&swMy(q.nat);}
function swChip(){var L=swL(),c=document.getElementById('mfSwC'),map=document.querySelector('[onclick*="LosMapClick"]');if(!L.length||!map||SWO||RY.open||IJ.open){if(c)c.remove();return;}if(!c){c=document.createElement('button');c.id='mfSwC';c.onclick=function(e){e.stopPropagation();mfSw('open');};document.body.appendChild(c);}var due=L.some(swDue),n=92+(document.getElementById('mfSxC')?46:0)+(document.getElementById('mfRlC')?46:0);
  c.style.cssText='position:fixed;left:12px;top:'+n+'px;z-index:60;font:700 13px AppFont,AppJP,monospace;padding:8px 12px;border-radius:10px;border:1px solid '+(due?'#ffb347':'#39414f')+';background:'+(due?'#3a2a10':'#1c1f27ee')+';color:'+(due?'#ffd060':'#b8c4d2')+';box-shadow:0 3px 10px #0008';var t=(due?'● ':'')+'下水道 '+L.length;if(c.textContent!==t)c.textContent=t;}
/* 射撃の画面が閉じてから戻す。結果の士気チェックへ移る間があるので、2 回続けて閉じているのを待つ */
function swPoll(id){if(SWQ===id)return;SWQ=id;var n=0,f=function(){var q=swR()[id];if(!q||!q.out||q.keep){SWQ=0;return;}n=IJ.open||RY.open?0:n+1;if(n<3){setTimeout(f,600);return;}SWQ=0;swBack(q);};setTimeout(f,600);}
/* フェイズごとの知らせと、射撃が終わった部隊を下水道へ戻す */
function swTick(){if(!swCf()&&!Object.keys(S_LOS.swr||{}).length){swChip();return;}var P=rdPh(),L=swL();L.forEach(function(q){if(!swMy(q.nat))return;if(syOnl()){if(swFk(q)&&swUp(q).length&&/^(mph|dfph)$/.test(P)){if(!q.out){swIn(q,1);q.keep=1;setTimeout(function(){swSave(swR()[q.id]);},0);}return;}if(q.out&&q.keep){setTimeout(function(){var z=swR()[q.id];if(z&&z.out)swBack(z);},0);return;}}
    if(q.out)swPoll(q.id);});
  var D=btGraphReady()?L.filter(swDue):[],k=rdTk()+P+D.length;if(D.length&&SWNT!==k){SWNT=k;if(P!=='mph'||D.some(function(q){return q.o!==smOrd()&&!q.go;}))setTimeout(function(){btToast('下水道の部隊: '+(P==='mph'?'この MPh に必ず動かしてください':P==='aph'?'Manhole へ出られます':/^(dfph|afph)$/.test(P)?'発見された部隊の射撃があります':'まだ済んでいない事があります')+'(左上の札)');},900);}swChip();}
/* 相手の操作でフェイズが変わった時は描き直しが来ないことがあるので、地図に出している間だけ見張る */
setInterval(function(){try{if(syOnl()&&swL().some(function(q){return q.out&&q.keep&&swMy(q.nat);}))swTick();}catch(e){}},1500);
window.MF_SW={l:swL,dest:swDest,drm:swDrm,em:swEm,cap:swCap,no:swInNo,back:swBack,blk:swBlk,draw:swDraw,due:swDue,cf:swCf};
