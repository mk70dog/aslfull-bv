/* ---------- v617(sample-ui82): 歩兵を連れた車両の Bypass(D9.31・D2.3・A4.3) ----------
   車両が 1 辺進むたびに、一緒の歩兵も同じ辺を Bypass する。経路のヘクスに aib={es,d,v,f,b}(歩兵の ib と同じ形)を残し、aaTick が部隊の st.ib に写す。
   歩兵の MF: 1〜2 辺で 1 回分、3 辺目で 2 倍(A4.31)。建物・林に入って離れる時は q.in=1 と q.ex {t:'in'}。 */
/* 今のヘクス T の中で続けて Bypass している歩兵の記録 */
function abPrev(T){var h=S_LOS.route&&S_LOS.route.hexes||[];for(var i=h.length-1;i>0&&rdHere(h[i],T);i--)if(h[i].aib)return h[i].aib;return null;}
function abNow(){var h=S_LOS.route&&S_LOS.route.hexes,L=h&&h[h.length-1];return L&&(L.bp?abPrev(L):null);}
/* 車両の 1 辺を歩兵の Bypass に直す。後進では車体の後ろ側へ進む */
function abIb(M,x,p){var e=x.bp.e,v=x.rv||M.rv?(x.bp.v===e?bpM6(e-1):e):x.bp.v,d=v===e?1:-1;if(p&&p.d===d&&p.v===(d>0?bpM6(e-1):e)&&p.es.length<5)return {es:p.es.concat(e),d:d,v:v,f:p.f};return {es:[e],d:d,v:v,f:d>0?bpM6(e-1):e,nw:1};}
/* 車両が Bypass する前に、歩兵が入れるか・MF を数える(mfBpGo から)。{err} か {aa,aib} */
function abStep(M,x,C){if(!M.aa||!M.aa.length)return null;var h=S_LOS.route.hexes,L=h[h.length-1],T=x.T,p=rdHere(L,T)?abPrev(T):null,b=abIb(M,x,p),same=!!p&&!b.nw,out={},er='',on=M.aa.some(function(q){return !q.off;}),S0=S_LOS.mfEntityType,c=null;
  try{S_LOS.mfEntityType='infantry';var K=ibCost(M,Object.assign({},L,{ib:same?p:null}),T,b,same);c=K&&K.c;}catch(e){console.log('rf abCost',e);}finally{S_LOS.mfEntityType=S0;}
  if(c==null)return {err:'一緒の歩兵が通れない辺です。AFV は一緒だった時に行ける所まで(D9.31)'};
  var w=on&&ibWhyT(M,T);if(w)return {err:'一緒の歩兵: '+(w==='x'?'迂回する障害物がない':w)+'。車両だけで進むなら、先に「ここで離れる」'};w=ibWhyE(T,x.bp.e);if(w)return {err:'一緒の歩兵: '+(w==='w'?'鉄条網のヘクスにつながる辺(B26.44)':w==='r'?'道路封鎖の辺(B29.4)':'通れない辺')};
  M.aa.forEach(function(q){if(er)return;var nm=nmGrpLbl(q.g),u=aaU(M,q),bad=aaBad(q.g),all=rdItems(q.g).length;if(!q.off){if(!all||!aaE(q.g)||bad.length===all)q.off=h.length;else if(bad.length){er=nm+' に混乱・PIN のユニットがいます。先に「✂ 残す」で分けてください';return;}
      if(!q.off&&aaWr(M,q)){er=nm+' は鉄条網の上。先に出る dr(B26.4)';return;}
      if(!q.off&&q.am&&u>0&&!rdHere(L,T)){er=nm+' は Assault Movement なので 1 ヘクスだけ(A4.61)。車両もここまで(D9.31)';return;}}
    if(h.length<2)try{var en=window.MF_ENC&&MF_ENC.at({bd:String(L.boardId),col:L.col,row:L.row,lv:0},nmGeList(q.g).nat);if(en)c*=2;}catch(z){}
    if(u+c>q.cap+1e-9){er=nm+' の MF が足りません('+rdNum(u+c)+'/'+q.cap+'MF)。'+(q.off?'離れた後も、':'')+'AFV は一緒だった時に行ける所まで(D9.31)';return;}
    if(q.am&&!q.off&&u+c>=q.cap-1e-9){er=nm+' は Assault Movement では全部の MF を使えません(A4.61)';return;}
    out[q.g]={c:c,ro:false,mn:0};});
  delete b.nw;return er?{err:er}:{aa:out,aib:b};}
/* 部隊の st.ib(aaTick から)。q.in=建物・林に入って離れた */
function abTick(q,e,h){if(!q.off)q.in=0;var i=(q.off||h.length)-1,c=h[i],b=null;if(c&&c.bp&&!q.in)for(;i>0&&rdHere(h[i],c)&&!b;i--)b=h[i].aib||null;var st=nmStOf(e);if(b)st.ib={es:b.es.slice(),v:b.v,f:b.f,d:b.d,b:b.b,t:rdTk()};else if(!(q.off&&st.ib&&!q.in&&!c))delete st.ib;}
function abInC(M){var h=S_LOS.route&&S_LOS.route.hexes,L=h&&h[h.length-1];if(!L)return 2;var T={boardId:String(L.boardId),col:L.col,row:L.row},S0=S_LOS.mfEntityType,c=2;try{S_LOS.mfEntityType='infantry';var i=bpTer(T),m=losMoveCostForInfo(i);c=m&&m.cost>0?m.cost:2;var y=ASLFULL_ROUTE_MF(L,T.boardId,T.col,T.row,i,{cost:c});if(y&&y.cost)c=y.cost;}catch(e){}finally{S_LOS.mfEntityType=S0;}return c;}
function abObN(L){return /Woods/.test(bpTer(L).name)?'林':'建物';}
window.mfAbIn=function(i){var M=aaM(),q=M&&M.aa[i],b=abNow();if(!q||!b)return;var h=S_LOS.route.hexes,L=h[h.length-1];if(q.in&&q.off===h.length){for(var j=q.ex.length-1;j>=0;j--)if(q.ex[j].t==='in'){q.ex.splice(j,1);break;}q.in=0;q.off=0;aaTick();try{saveState();}catch(e){}Draw();return;}
  if(q.off||M.chk||M.atk)return;var c=abInC(M);if(q.am){btToast('Assault Movement 中は、ほかの Location へは入れません(A4.61)');return;}if(aaU(M,q)+c>q.cap+1e-9){btToast(nmGrpLbl(q.g)+' の MF が足りません('+c+'MF 必要)');return;}
  if(aaFoe(M,L)){btToast('敵のいるヘクスに歩兵は入れません(A4.14)');return;}q.ex.push({n:h.length,mf:c,t:'in'});q.in=1;q.off=h.length;aaTick();try{saveState();}catch(e){}Draw();btToast(nmGrpLbl(q.g)+' は '+bpNm(L)+' の'+abObN(L)+'に入りました('+c+'MF、A4.3)。車両とは離れます');};
function abBar(M,q,i,B){var b=abNow();if(!b||!q)return '';var h=S_LOS.route.hexes,L=h[h.length-1];if(q.off)return q.in&&q.off===h.length&&!M.aaLk?B('↩ '+abObN(L)+'に入るのをやめる','mfAbIn('+i+')'):'';
  return '<div class="mvH" style="color:#ffd24a">一緒に Bypass 中。歩兵はここでは終えられません(A4.32)</div>'+(q.am?'':B('🏠 '+esc(nmGrpLbl(q.g))+' は '+esc(bpNm(L))+' の'+abObN(L)+'に入る','mfAbIn('+i+')',0,abInC(M)+'MF。車両とは離れる(A4.3)'));}
(function(){
  /* 歩兵は Bypass のまま MPh を終えられない(A4.32)。車両だけなら終えられる(D2.34) */
  var oE=window.mfVEnd;window.mfVEnd=function(){var M=aaM();if(M&&!M.chk&&abNow()){var w=M.aa.filter(function(q){var n=rdItems(q.g).length;return !q.off&&n&&aaBad(q.g).length<n;})[0];if(w){btToast(nmGrpLbl(w.g)+' は Bypass のまま終えられません。'+(aaBad(w.g).length?'混乱・PIN のユニットを「✂ 残す」で分けてから、':'')+'障害物に入れるか「ここで離れる」を選び、車両の後で続けて動かしてください(A4.32)');return;}}return oE.apply(this,arguments);};
  var oO=window.mfAaOff;window.mfAaOff=function(i){var r=oO.apply(this,arguments),M=aaM(),q=M&&M.aa[i];if(q&&q.off&&abNow())btToast(nmGrpLbl(q.g)+' は Bypass 中のまま離れました。車両の移動が終わったら、この MPh のうちに続けて動かしてください(A4.32)');return r;};
  /* 離れた歩兵の続きの移動は、Bypass 中の頂点から */
  var oS=window.mfMvStart;window.mfMvStart=function(sd,eh){var b=ibOf(eh)?deepCopy(eh.st.ib):null,r=oS.apply(this,arguments),M=MF_MVA();if(b&&M&&M.eh===eh&&!M.veh){M.ib0=b;eh.st.ib=deepCopy(b);if(M.orig&&M.orig.st)M.orig.st.ib=deepCopy(b);Draw();}return r;};
})();
/* 目標が Bypass 中の車両と、一緒の歩兵: 車両を撃つ時は CAFP、歩兵を撃つ時は通った辺の頂点 */
function abPick(H){var I=H.V.filter(ibOf),W=H.V.filter(bpOf);if(!I.length||!W.length)return null;if(IJ.open&&IJ.gtt==='ve')return W.filter(function(e){return !IJ.tv||e.veh===IJ.tv;})[0]||W[0];return I[0];}
/* 経路の始めのヘクスに頂点を写す(ibSync の前) */
function ab0(M,L){var b=M.ib0;if(!b||L.ib||rdLen()!==1||!rdHere(L,{boardId:String(M.orig.b),col:M.orig.c,row:M.orig.r}))return;L.ib={es:b.es,d:b.d,v:b.v,f:b.f,b:b.b||1};L.bpT=bpTer(L).name;L.terrain='Open Ground';L.roadOk=false;L.onRoad=false;}
/* 目標の種類(車両・歩兵)を変えたら、狙う点を選び直して LOS を測り直す */
var ABT=0;function abRe(){var H=bpHere('B');if(!H||!abPick(H)||bpPick('B')===BPB||ABT)return;ABT=setTimeout(function(){ABT=0;if(!IJ.open)return;IJ.dirty=true;LosRunPixel();setTimeout(mfIjRe,300);},0);}
window.MF_AB={step:abStep,now:abNow,prev:abPrev};
