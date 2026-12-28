/* ---------- v614(sample-ui79): 歩兵の Bypass(A4.3〜A4.34) ----------
   経路のヘクスは ib={es:[沿った辺],d:1 右回り|-1 左回り,v:今いる頂点,f:始めの頂点,b:2 辺までの MF}、terrain は 'Open Ground'。
   部隊の st.ib={es,v,f,d,t:ターン} は移動フェイズの間だけ有効(終わったら障害物の中、A4.32・A4.33)。 */
var IBS=null,IBP=null;
function ibOf(e){var b=e&&!e.veh&&!e.gun&&e.grp&&!e.rd&&e.st&&e.st.ib;return b&&rdPh()==='mph'&&b.t===rdTk()?b:null;}
function ibG(T,k){return bpNb(T,k+bpRot(T.boardId));}
function ibV(T,v){return bpAt(T,(v+bpRot(T.boardId))*60+30,BPR);}
function ibVs(b){var o=[b.f];b.es.forEach(function(e){o.push(b.d>0?e:bpM6(e-1));});return o;}
function ibVn(T,v){return bpNm(T)+'-'+bpNm(ibG(T,v))+'-'+bpNm(ibG(T,v+1));}
function ibEdge(T,O){for(var k=0;k<6;k++){var n=ibG(T,k);if(n&&rdHere(n,O))return k;}return null;}
function ibExits(L){var b=L.ib,l=b.es[b.es.length-1];return [ibG(L,l),ibG(L,l+b.d)].filter(Boolean);}
function ibWhyM(M,L){if(L.floor)return '上の階からは Bypass できません';if(L.wire==='on')return '鉄条網の上からは Bypass できません(B26.4)';if(M.gp)return '砲を押している時は手で';if(rdItems(M.eh.grp).some(function(u){return u.x.broken;}))return '混乱した部隊は Bypass できません(A4.3)';return '';}
function ibFoe(M,T){return rdAll().some(function(e){if(!e||rdSd(e)===M.sd||!rdHere(e,T)||e.off)return false;if(e.veh){var v=nmAfv(e.veh)||{};return !e.conc&&!nmStOf(e).aband&&!!(v.ma||v.mg&&(v.mg.cmg||v.mg.bmg||v.mg.aamg));}if(!e.grp||e.rd)return false;return rdItems(e.grp).some(function(u){return (u.kind==='mmc'||u.kind==='smc')&&!u.x.conc&&!u.x.disr;});});}
function ibWhyT(M,T){var k=mnK(T),n=bpTer(T).name;if(!bpObs(n))return 'x';if((S_LOS.rubHex||{})[k]||/Rubble/.test(n))return '瓦礫のヘクスは迂回できません(A4.3)';if((S_LOS.fireHexes||{})[k]>=2)return '火災(Blaze)の障害物は迂回できません(A4.3)';if(wrAt(k))return '鉄条網のヘクスは迂回できません(B26.44)';if(ibFoe(M,T))return '武装した既知の敵がいる障害物は迂回できません(A4.3)';return '';}
/* 沿えない辺: 鉄条網の Location の辺・道路封鎖の辺 */
function ibWhyE(T,e){var X=ibG(T,e);if(!X)return 'x';if(wrAt(mnK(X)))return 'w';if(ibRb(T,X))return 'r';return '';}
function ibRb(a,b){return !!ASLFULL_RB_CROSS(String(a.boardId),a.col,a.row,String(b.boardId),b.col,b.row);}
/* 頂点につながる道路封鎖の辺を越える: +1MF(B29.4) */
function ibRbV(T,v){var a=ibG(T,v),b=ibG(T,v+1);return !!(a&&b&&ibRb(a,b));}
/* 進み方の候補。O から入る(両端の頂点のどちらか)、Bypass 中の頂点から次の障害物、同じ障害物の続き */
function ibOpts(M,T){var h=S_LOS.route.hexes,L=h[h.length-1],o=[],same=rdHere(L,T),st=[];
  if(same){if(!L.ib)return [];var l=L.ib.es[L.ib.es.length-1];st=[{d:L.ib.d,e:bpM6(l+L.ib.d)}];}
  else{var e0=ibEdge(T,L);if(e0==null)return [];if(!L.ib)st=[{d:1,e:bpM6(e0+1)},{d:-1,e:bpM6(e0-1)}];
    else{if(!ibExits(L).some(function(x){return rdHere(x,T);}))return [];var p=ibV(L,L.ib.v);[1,-1].forEach(function(d){[e0,bpM6(e0+d)].forEach(function(f){var q=ibV(T,d>0?f-1:f);if(Math.hypot(q.x-p.x,q.y-p.y)<4)st.push({d:d,e:f});});});}}
  st.forEach(function(s){var es=[],mx=same?5-L.ib.es.length:4,tc=0;for(var i=0;i<mx;i++){var e=bpM6(s.e+s.d*i);if(ibWhyE(T,e))break;es=es.concat(e);if(bpGap(T,{e:e})<=1)tc=1;var b={es:(same?L.ib.es:[]).concat(es),d:s.d,f:same?L.ib.f:bpM6(s.d>0?s.e-1:s.e)};b.v=bpM6(s.d>0?e:e-1);var c=ibCost(M,L,T,b,same);if(c==null)break;o.push({T:T,b:b,c:c.c,up:c.up,el:c.el,fx:c.fx,add:es,tc:tc,same:same});}});
  return o;}
/* MF: 障害物でない地形の MF(登りは 2 倍、煙・雪を足す)。3 辺からは 2 倍(A4.31)。壁・生垣・道路封鎖・たこつぼを出る分は別に足す */
function ibCost(M,L,T,b,same){var vs=ibVs(b),rb=0,n=b.es.length;
  if(same){var o=L.ib,t=o.b,c=(n>2?2*t:t)-(o.es.length>2?2*t:t);b.b=t;ibVs(b).slice(o.es.length+1).forEach(function(v){if(ibRbV(T,v))c++;});return {c:c,el:L.elev,up:false,fx:null};}
  var el=losHexElevAt(T.boardId,T.col,T.row),up=L.elev!=null&&el!=null&&el>L.elev,m=losMoveCostForInfo(Object.assign({},bpTer(T),{name:'Open Ground'})),t=m&&m.cost>0?m.cost:1;if(up)t*=2;try{t+=ASLFULL_SNOW_STEP(false,false,L.elev,el,null)||0;}catch(e){}if(window.MF_SMKMF)t+=MF_SMKMF(T.boardId,T.col,T.row)||0;b.b=t;
  vs.forEach(function(v){if(ibRbV(T,v))rb++;});var tot=(n>2?2*t:t)+rb,fx=null;try{fx=ASLFULL_FORT_STEP(L,T.boardId,T.col,T.row,tot,up);if(fx&&fx.cost!=null)tot=fx.cost;}catch(e){}return {c:tot,el:el,up:up,fx:fx};}
function ibTs(M){var h=S_LOS.route.hexes,L=h[h.length-1],o=[],me={boardId:String(L.boardId),col:L.col,row:L.row};(L.ib?[me].concat(ibExits(L)):[0,1,2,3,4,5].map(function(k){return ibG(me,k);})).forEach(function(T){if(T&&!ibWhyT(M,T)&&ibOpts(M,T).length)o.push(T);});return o;}
window.mfIbOpen=function(i){var M=MF_MVA();if(!M||M.veh)return;var L=ibTs(M);IBS=i==null||i<0?(IBS?null:{n:rdLen(),T:L.length===1?L[0]:null}):{n:rdLen(),T:L[i]};Draw();};
window.mfIbMore=function(){if(IBS)IBS.m=!IBS.m;Draw();};
window.mfIbGo=function(i,ok){var M=MF_MVA();if(!M||M.veh||M.atk||!IBS||!IBS.T)return;var h=S_LOS.route.hexes,L=h[h.length-1],w=ibWhyM(M,L)||ibWhyT(M,IBS.T);if(w){btToast(w);return;}var x=ibOpts(M,IBS.T)[i];if(!x)return;
  if(x.tc&&!ok){IBS.q=i;Draw();return;}var cap=losCurrentUnitMF()||0,u=MF_MVU();if(cap&&u+x.c>cap+2+1e-9){btToast('MF が足りません('+x.c+'MF 必要)');return;}
  L.cum=L.moveCum;var mc=rdNum(L.moveCum+x.c),T=x.T;h.push({boardId:T.boardId,col:T.col,row:T.row,cost:x.c,moveCum:mc,cum:mc,terrain:'Open Ground',bpT:bpTer(T).name,onRoad:false,roadOk:false,elev:x.el,climbing:x.up,ib:{es:x.b.es,d:x.b.d,v:x.b.v,f:x.b.f,b:x.b.b}});S_LOS.route.totalCost=mc;S_LOS.routeError=null;if(x.fx)try{ASLFULL_FORT_AFTER(h[h.length-1],x.fx);}catch(e){}
  IBS=null;IBP=null;try{saveState();}catch(e){}Draw();if(!x.same)try{MF_MN.step(h.length-1);}catch(e){console.log('rf ibMn',e);}btToast(bpNm(T)+' を迂回中。出られるのは '+ibExits(h[h.length-1]).map(bpNm).join('・'));};
/* Bypass 中の障害物に入る: その障害物の MF 全部(A4.3) */
window.mfIbIn=function(){var M=MF_MVA(),h=S_LOS.route&&S_LOS.route.hexes,L=h&&h[h.length-1];if(!M||!L||!L.ib||M.atk)return;var T={boardId:String(L.boardId),col:L.col,row:L.row},inf=bpTer(T),m=losMoveCostForInfo(inf),c=m&&m.cost>0?m.cost:2;try{var y=ASLFULL_ROUTE_MF(L,T.boardId,T.col,T.row,inf,{cost:c});if(y&&y.cost)c=y.cost;}catch(e){}var cap=losCurrentUnitMF()||0;if(cap&&MF_MVU()+c>cap+2+1e-9){btToast('MF が足りません('+c+'MF 必要)');return;}
  L.cum=L.moveCum;var mc=rdNum(L.moveCum+c);h.push({boardId:T.boardId,col:T.col,row:T.row,cost:c,moveCum:mc,cum:mc,terrain:inf.name,onRoad:false,roadOk:false,elev:L.elev,ibIn:1});S_LOS.route.totalCost=mc;IBS=null;try{saveState();}catch(e){}Draw();btToast(bpNm(T)+' の'+(/Woods/.test(inf.name)?'林':'建物')+'に入りました('+c+'MF、A4.3)');};
function ibBar(M,rh,B){if(!M||M.veh||M.atk||M.ld||!rh||!rh.length)return '';var L=rh[rh.length-1],h='';if(IBS&&IBS.n!==rh.length)IBS=null;if(L.ib)h+='<div class="mvH" style="color:#ffd24a">Bypass 中(A4.3): '+esc(bpNm(L))+'。出られるのは '+esc(ibExits(L).map(bpNm).join('・'))+'<br>ここでは移動を終えられません(A4.32)</div>'+B('🏠 '+esc(bpNm(L))+' の'+(/Woods/.test(L.bpT||'')?'林':'建物')+'に入る','mfIbIn()',0,'障害物の MF 全部(A4.3)');
  if(ibWhyM(M,L))return h;var Ts=ibTs(M);if(!Ts.length)return h;if(!IBS)return h+B('↷ '+(L.ib?'続けて迂回する':'迂回(Bypass)'),'mfIbOpen()',0,'建物・林の外側をまわる');
  h+='<div class="mvH" style="color:#ffd24a">どのヘクスを迂回しますか(A4.3)</div><div class="vRow"><div class="vSegs" style="flex-wrap:wrap">'+Ts.map(function(T,i){return '<button onclick="event.stopPropagation();mfIbOpen('+i+')" class="vSeg'+(IBS.T&&rdHere(IBS.T,T)?' vOn':'')+'">'+esc(bpNm(T))+'</button>';}).join('')+'</div></div>';
  if(IBS.T){var O=ibOpts(M,IBS.T),lg=0;if(IBS.q!=null&&O[IBS.q]){var q=O[IBS.q];return h+'<div class="mvH" style="color:#ffb060">'+esc(ibEn(q))+': 盤のデータでは絵が辺に触れています。触れているか迷う時は通れません(A4.31)</div>'+B('触れていない: 進む '+q.c+'MF','mfIbGo('+IBS.q+',1)')+B('触れている: やめる','mfIbOpen()',1);}
    O.forEach(function(x,i){var far=x.b.es.length>2;if(far&&!IBS.m){lg=1;return;}h+=B((x.b.d>0?'↻ ':'↺ ')+esc(ibEn(x))+' '+rdNum(x.c)+'MF',"mfIbGo("+i+")",0,'出口 '+esc(ibExits(Object.assign({ib:x.b},x.T)).map(bpNm).join('・'))+(far?'・3 辺からは 2 倍':'')+(x.tc?'・辺を確かめる':''));});if(lg)h+=B('3 辺より先も見る','mfIbMore()');}
  return h+B('やめる','mfIbOpen()');}
function ibEn(x){return x.add.map(function(e){return bpNm(x.T)+'-'+bpNm(ibG(x.T,e));}).join('・');}
/* 経路: 出られるのは今の頂点の 2 ヘクスだけ */
function ibStep(L,bd,c,r){return ibExits(L).some(function(x){return rdHere(x,{boardId:bd,col:c,row:r});})?'':'Bypass 中に出られるのは '+ibExits(L).map(bpNm).join('・')+' だけ(A4.3)';}
function ibSync(M,L){var st=nmStOf(M.eh);if(L.ib)st.ib={es:L.ib.es.slice(),v:L.ib.v,f:L.ib.f,d:L.ib.d,t:rdTk()};else delete st.ib;}
function ibPts(c){return ibVs(c.ib).map(function(v){return ibV(c,v);});}
/* ---- 撃たれる時(A4.34): 沿った辺の頂点のどれか、または沿った辺を越えてヘクスの中心 ---- */
function ibPick(e){var b=ibOf(e),vs=ibVs(b),k=mnK(e)+b.es.join('')+b.f;if(IBP&&IBP.k===k)return IBP;var A=S_LOS.pxA,d=1e9,j=0;vs.forEach(function(v,i){var p=ibV(e,v),q=Math.hypot(p.x-A.x,p.y-A.y);if(q<d-0.5){d=q;j=i;}});return {k:k,i:j,au:1};}
function ibPx(e){var P=ibPick(e),b=ibOf(e);return P.i==='c'?bpC(e):bpAt(e,(ibVs(b)[P.i]+bpRot(e.boardId))*60+30,BPR*0.94);}
function ibX(p,q,a,b){var c=function(o,s,t){return (s.x-o.x)*(t.y-o.y)-(s.y-o.y)*(t.x-o.x);};return c(p,q,a)*c(p,q,b)<=0&&c(a,b,p)*c(a,b,q)<=0;}
function ibEs(e,k){return [ibV(e,k-1),ibV(e,k)];}
/* 中心を狙う時、沿った辺を越えているか */
function ibCross(e,A,B){return ibOf(e).es.some(function(k){var s=ibEs(e,k);return ibX(A,B,s[0],s[1]);});}
/* 壁・生垣の TEM(B9.3・B9.33・B9.42): 頂点を狙う時は、LOS が (1)その辺に沿う (2)目標のヘクスと辺を挟んだ反対のヘクスから頂点に入る 時だけ。ほかの辺は LOS が越えた時だけ */
function ibWk(a,b){try{return gpSide({boardId:String(a.boardId),col:a.col,row:a.row},{boardId:String(b.boardId),col:b.col,row:b.row},null);}catch(x){return '';}}
function ibWall(e,A,B){var P=ibPick(e),vs=ibVs(ibOf(e)),v=P.i==='c'?null:vs[P.i],w='',H={boardId:String(e.boardId),col:e.col,row:e.row},up=function(x){if(x&&w!=='Wall')w=x;},k,n,s;
  for(k=0;k<6;k++){if(v!=null&&(k===v||k===bpM6(v+1)))continue;n=ibG(e,k);if(!n)continue;s=ibEs(e,k);if(ibX(A,B,s[0],s[1])||v==null&&acSeg(A,B,s[0],s[1])<=2.5)up(ibWk(n,H));}
  if(v!=null){var p=ibV(e,v),c=bpC(e),n1=ibG(e,v),n2=ibG(e,v+1),th=Math.atan2(A.y-p.y,A.x-p.x)*180/Math.PI,o=Math.atan2(c.y-p.y,c.x-p.x)*180/Math.PI,df=function(x){return Math.abs(((th-x)%360+540)%360-180);},sg=function(q){var z=bpAt(e,(q+bpRot(e.boardId))*60,LOS_GEO_HEX_H);return Math.atan2(z.y-p.y,z.x-p.x)*180/Math.PI;};
    [[n1,v],[n2,v+1]].forEach(function(x){if(x[0]&&df(sg(x[1]))<=61)up(ibWk(x[0],H));});if(n1&&n2&&df(o+180)<=1)up(ibWk(n1,n2));}
  if(!w)return null;var R=S_LOS.result||{},ex=(R.elevA||0)-(R.groundB!=null?R.groundB:R.elevB||0)-(R.range||0),t=(w==='Wall'?2:1)-Math.max(0,Math.floor(ex));return {w:w,t:Math.max(0,t)};}
/* 目標(撃つ側)のヘクスの壁・生垣は LOS を止めない(A4.34) */
function ibWB(R){if(!R.blocked||!/^(Wall|Hedge)$/.test(R.blockingTerrain||'')||!R.blockingPx)return;var q=R.blockingPx,p={x:q.x!=null?q.x:q[0],y:q.y!=null?q.y:q[1]};if([BPA,BPB].some(function(V){return V&&[0,1,2,3,4,5].some(function(k){var s=ibEs(V,k);return acSeg(p,p,s[0],s[1])<=9;});})){R.blocked=false;R.blockingTerrain=R.blockingHex=R.blockingReason=R.blockingPx=null;}}
window.mfIbAim=function(i){if(!BPB||!ibOf(BPB))return;IBP={k:ibPick(BPB).k,i:i};IJ.dirty=true;LosRunPixel();setTimeout(mfIjRe,500);};
function ibRow(e){var P=ibPick(e),vs=ibVs(ibOf(e));return it('狙う点(A4.34)','Bypass 中の部隊は、通った辺の頂点か、その辺を越えてヘクスの中心を狙う。LOS の確認は 1 回だけ',vs.map(function(v,i){return bt(P.i===i,esc(ibVn(e,v)),'mfIbAim('+i+')');}).join('')+bt(P.i==='c','中心',"mfIbAim('c')"),'ij2W')+'<div class="rmNote">Bypass 中: 建物・林の TEM なし(B23.31)、壁・生垣は LOS が越えた時だけ自動で入る(隣で Wall Advantage を持つ射手には付かない、B9.32)</div>';}
/* 既定の FFNAM・FFMO */
function ibTgt(){if(!BPB||!ibOf(BPB)||rdPh()!=='mph')return null;var R=S_LOS.result||{},M=null;try{M=MF_MVA();}catch(e){}return {am:!!(M&&M.eh===BPB&&M.on&&M.on.asl),og:!(R.hindranceDrm>0)};}
(function(){var oE=window.mfMvEnd;window.mfMvEnd=function(){var M=MF_MVA(),h=S_LOS.route&&S_LOS.route.hexes,L=h&&h[h.length-1];if(M&&!M.veh&&!M.test&&L&&L.ib){var I=rdItems(M.eh.grp),bad=I.filter(function(u){return u.x.broken||u.x.pinned;}).length;if(I.length&&bad<I.length){btToast('Bypass のまま移動を終えられません。障害物に入るか、外へ出てください(A4.32)');return;}
    var T=L,c=rdAll().some(function(e){return e&&e.grp&&!e.veh&&rdSd(e)!==M.sd&&rdHere(e,T)&&rdItems(e.grp).some(function(u){return u.x.conc;});}),r=oE.apply(this,arguments);if(c)btToast('このヘクスの敵の隠蔽は、移動フェイズの終わりに失われます(A4.33・A12.151)');return r;}return oE.apply(this,arguments);};})();
window.MF_IB={of:ibOf,bar:ibBar,step:ibStep,sync:ibSync,pts:ibPts,px:ibPx,row:ibRow,tgt:ibTgt,cross:ibCross,wall:ibWall,pick:ibPick,opts:ibOpts,ts:ibTs,vn:ibVn};
/* 指で動かした地図の位置を覚える。描き直しのたびに前の位置へ戻っていた */
document.addEventListener('scroll',function(e){var t=e.target;if(t&&t.id==='losScrollWrap'&&t===document.getElementById('losScrollWrap')&&t.clientHeight){S_LOS.scrollLeft=t.scrollLeft;S_LOS.scrollTop=t.scrollTop;}},true);
/* 画面を組み立てる途中は地図の高さが 0 で、位置が戻らなかった。描き終えてからもう一度戻す */
(function(){function wr(){var o=window.Draw;window.Draw=function(){var r=o.apply(this,arguments);try{losRestoreMapScroll();}catch(e){}return r;};}if(document.readyState==='complete')wr();else window.addEventListener('load',wr);})();
