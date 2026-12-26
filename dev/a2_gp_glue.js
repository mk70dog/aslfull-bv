/* ---------- v598(sample-ui63): 人力移動(C10.3・C10.31)を地図で ----------
   歩兵の「移動」の小窓から。M.gp={g:砲の gid, o:取り消し用, n:進んだ数, lock:戻せない所, end:'fail'|'stop'|'', p:次のヘクスの判定待ち, go}。
   判定したら砲・押した部隊に st.ti(A4.8)、部隊に st.hz(Hazardous Movement、A4.62)。st.pw=つなぐのを待っている(C10.31、MPh の間だけ TI でないものとして扱う)。st.mfg=[使った MF, MF](C10.11 の半分の確認) */
function gpG(M){return M&&M.gp?gnGet(M.gp.g):null;}
function gpHx(e){return e.boardId+':'+e.col+':'+e.row;}
function gpHere(M){return nmSideList(M.sd).filter(function(e){return e&&e.gun&&!e.veh&&rdHere(e,M.eh);});}
function gpT(u){return /乗員|操作班/.test(u.lbl)?'crew':sqHs(u)?'hs':'sq';}
/* 押す部隊(C10.111): Good Order・PIN でない乗員・HS・分隊、いなければ SMC 5 人。返り {main,ex,why} */
function gpCrew(M){var g=M.eh.grp,I=rdItems(g),P=rdCarry(g),m=I.filter(function(u){return u.kind==='mmc';}),s=I.filter(function(u){return u.kind==='smc';}),bad=I.filter(function(u){return u.x.broken||u.x.pinned||u.x.berserk||u.x.disr;});
  if(window.MF_FL&&MF_FL.of(M.eh))return {why:'上の階からは押せない'};if(bad.length)return {why:'混乱・PIN・狂乱の部隊がいる。先に分ける(C10.111)'};if(!m.length&&s.length<5)return {why:'乗員・HS・分隊(か SMC 5 人)が必要(C10.111)'};
  if((m.length?m:s).some(function(u){return P[u.pid]>0;}))return {why:'SW などの PP を持ったままでは押せない(C10.3)。先に置く'};
  var o={crew:0,hs:1,sq:2},L=m.map(function(u){return {lbl:u.lbl,t:gpT(u)};}).sort(function(a,b){return o[a.t]-o[b.t];});if(!L.length)L=[{lbl:'SMC ×5',t:'crew'}];return {main:L[0],ex:L.slice(1),why:''};}
function gpGunWhy(G){var g=gnD(G),st=nmStOf(G);if(g.m==null||g.nm||g.mtrNoManhandle)return '押せない砲(M# なし)';if(G.tow)return '牽引中';if(!gnQsu(g)&&!st.lim)return '先に Limber する(C10.21)';if(st.ti)return 'TI(この番にもう動かしたか外した、C10.3)';if(st.fired)return 'この番に撃った';return '';}
/* ヘクス辺の壁・生垣: 'Wall'|'Hedge'|'' */
function gpSide(a,b,road){var t=MF_TOWSIDE(a,b,road);return !t?'':/生垣/.test(t)?'Hedge':'Wall';}
function gpBan(g,name,road){if(/Water|Marsh|Crag|Deep|Cliff|Bamboo|SwampS28/.test(name))return 'このヘクスへは砲を押して入れない(C2.7・C10.3)';if(/Graveyard/.test(name)&&!road)return '墓地へは道路のヘクス辺からだけ(B18.43)';if(/Building|Multiple|Rubble/.test(name)&&!(g.targetSize==='small'||/^(AT|INF)$/.test(g.gsType)&&g.targetSize!=='large'))return '建物・瓦礫へ押せるのは、小さい砲(M# が白い丸)か、大きくない AT・INF 砲だけ(B23.423・C2.7)';return '';}
function gpCap(M){var c=0;try{c=losCurrentUnitMF()||0;}catch(e){}return c<0.1?0:c;}
/* 経路の計算から呼ばれる(rtPushHex)。null=押していない */
window.MF_GPUSH=function(o){var M=null;try{M=MF_MVA();}catch(e){}if(!M||M.veh||M.test||!M.gp)return null;var Q=M.gp;if(Q.go!=null){var c=Q.go;Q.go=null;return {cost:c};}
  if(Q.end)return {err:Q.end==='fail'?'動かせなかったので、この MPh はもう動けない(C10.3)':'M# と同じ目だったので、この MPh はもう動けない(C10.3)'};if(Q.p)return {err:'先に判定する'};
  var G=gpG(M),g=G&&gnD(G),C=gpCrew(M);if(!G)return {err:'砲がない'};if(C.why)return {err:C.why};if(o.last.wire==='on'||o.last.wire==='under')return {err:'鉄条網の所では押せない(C10.3)'};if(o.last.ent==='under')return {err:'壕の中からは押せない。先に上へ出る'};
  var w=gpBan(g,o.name||'',o.road);if(w)return {err:w};var cost=o.cost*2,L=rdLen(),need=cost*(M.enc&&L<2?2:1),u=rdMvU(),cap=gpCap(M);if(u+need>cap+1e-6)return {err:'MF が足りない('+rdNum(u)+'+'+rdNum(need)+' > '+rdNum(cap)+')。押す時の MF は 2 倍で、Minimum Move も道路の +1MF も使えない(C10.3)'};
  var nx={boardId:o.bd,col:o.col,row:o.row},sd=ASLFULL_RB_CROSS(o.last.boardId,o.last.col,o.last.row,o.bd,o.col,o.row)?'Wall':gpSide(o.last,nx,o.road),tem=o.name==='ShellholeS35'?0:Math.max(0,losTemForTerrain(o.name)||0);
  Q.p={bd:o.bd,col:o.col,row:o.row,name:o.name,cost:cost,sd:sd,tem:tem,road:o.road||'',up:!!o.up,push:o.push,noT:false,low:!!nmStOf(G).low,mud:!!Q.mud};return {err:''};};
/* DRM(C10.3) */
function gpCalc(M){var Q=M.gp,p=Q.p,C=gpCrew(M),g=gnD(gpG(M)),L=[],s=0,A=function(t,v){if(v){L.push([t,v]);s+=v;}};
  A('押す MF('+rdNum(p.cost/2)+'×2)',p.cost);A(p.sd==='Wall'?'壁の TEM':'生垣の TEM',p.sd==='Wall'?2:p.sd?1:0);if(!p.noT)A('入るヘクスの TEM',p.tem);
  var dp=false;try{dp=ASLFULL_SNOW_MODE()==='deep';}catch(e){}var pv=p.road&&(p.road==='Paved Road'&&!dp||dp&&S_LOS.snowPlowed),bad=(dp||p.mud)&&!pv;A(dp?'深雪':'泥',bad?3:0);A('道路のヘクス辺',p.road&&!bad?-2:0);
  if(C.main){var pd=(C.main.t==='sq'?-1:0)+C.ex.reduce(function(a,x){return a+(x.t==='sq'?-2:-1);},0);A((C.main.t==='sq'?'分隊が押す':'')+(C.ex.length?(C.main.t==='sq'?'・':'')+'手伝い':'')+(pd<-4?'(最大 −4)':''),Math.max(-4,pd));}
  A('Low Ammo',p.low?-2:0);var lb=nmStOf(M.eh).lab;if(lb&&lb.g===Q.g&&lb.h===gpHx(M.eh))A('Labor',-lb.n);return {C:C,L:L,drm:s,m:g.m};}
/* まだ押せるか(C10.31): 隣のヘクスのどれかへ、もう一度判定できる MF が残っているか */
function gpNext(M){var G=gpG(M),g=G&&gnD(G),e=M.eh,left=gpCap(M)-rdMvU(),L=(S_LOS.route&&S_LOS.route.hexes)||[],l=L[L.length-1]||e,el=losHexElevAt(e.boardId,e.col,e.row);if(!G)return false;return losMoveNeighborsColRow(e.col,e.row).some(function(n){var p=losColRowToGlobalCanon(e.boardId,n.col,n.row),i=p&&losHexIdentityAtGlobal(Math.round(p.x),Math.round(p.y));if(!i)return false;var b={boardId:i.boardId,col:i.col,row:i.row},f=losHexTerrainInfoGlobal({boardId:b.boardId,col:b.col,row:b.row,id:b.boardId+':'+b.col+':'+b.row});if(!f)return false;var rd=losRoadHexsideType(e,b),c=rd?1:losMoveCostForInfo(f).cost;if(c==null||gpBan(g,f.name,rd))return false;var e2=losHexElevAt(b.boardId,b.col,b.row);if(el!=null&&e2!=null&&e2>el)c*=2;if(ASLFULL_SNOW_STEP)c+=ASLFULL_SNOW_STEP(false,false,el,e2,rd)||0;if(gpSide(l,b,rd))c+=1;return c*2<=left+1e-6;});}
function gpBar(M,rh,B){if(M.veh||M.test||M.atk||M.ld)return '';var h='',Q=M.gp,G=gpG(M),L=rh&&rh[rh.length-1];if(L&&L.wallX)h+='<div class="mvH">'+(L.wallX==='Wall'?'壁':'生垣')+'を越えた +1MF(B9.4)</div>';
  if(!Q){var H=gpHere(M);if(!H.length)return h;var C=gpCrew(M);H.forEach(function(x){var g=gnD(x),w=gpGunWhy(x)||C.why||(x.st&&x.st.mal?'':'');if(G===x)return;h+=w?'<div class="mvH">🛞 '+esc(gnNm(x))+' を押す: '+w+'</div>':B('🛞 '+esc(gnNm(x))+' を押す',"mfGpOn('"+gnId(x)+"')",0,'MF は 2 倍・1 ヘクスごとに判定(M'+g.m+'、C10.3)');});return h;}
  if(!G)return h;var T='<div class="mvH" style="color:#ffd24a">🛞 '+esc(gnNm(G))+' を押しています(M'+gnD(G).m+')</div>',p=Q.p;
  if(p){var K=gpCalc(M),n=K.m-K.drm;h+=T+'<div class="mvH"><b>'+esc(losHexNameFromColRow(p.col,p.row))+'</b> へ '+rdNum(p.cost)+'MF　M'+K.m+'・DRM <b style="color:#ffd24a">'+sg(K.drm)+'</b><br>'+K.L.map(function(q){return esc(q[0])+' '+sg(q[1]);}).join('・')+'</div><div class="mvH">原 DR <b style="color:#5fd08a">'+(n-1)+' 以下: 続けられる</b>・<b style="color:#ffd24a">'+n+': 入って止まる</b>・<b style="color:#ff8a70">'+(n+1)+' 以上: 動けない</b></div>';
    var tg=function(k,l,on){return '<button class="maB" style="'+(on?'background:#2d6cb5;border-color:#2d6cb5':'')+'" onclick="event.stopPropagation();mfGpTg(\''+k+'\')">'+l+'</button>';};h+='<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">'+tg('low','Low Ammo を置く −2',p.low)+tg('mud','泥 +3',p.mud)+(p.road&&p.tem?tg('noT','道路で入るので TEM なし',p.noT):'')+'</div>';
    h+=B('🎲 判定する','mfGpDr(0)',1)+'<div style="display:flex;flex-wrap:wrap;gap:3px;margin:4px 0">'+[2,3,4,5,6,7,8,9,10,11,12].map(function(v){return '<button class="maB" style="min-width:30px;color:'+(v<n?'#5fd08a':v===n?'#ffd24a':'#ff8a70')+'" onclick="event.stopPropagation();mfGpDr('+v+')">'+v+'</button>';}).join('')+'</div>'+B('✕ このヘクスはやめる','mfGpNo()');return h;}
  h+=T;if(Q.msg)h+='<div class="mvH" style="color:'+(Q.end==='fail'?'#ff8a70':Q.end?'#ffd24a':'#5fd08a')+'">'+Q.msg+'</div>';
  if(!Q.end)h+='<div class="mvH">次に押して入るヘクスをタップ。押すのは Hazardous Movement(−2、A4.62)</div>';
  if(Q.n&&Q.end!=='fail')h+='<div style="display:flex;gap:6px;align-items:center" class="mvH">砲の向き(CA) '+rdB('⟲','mfGpFc(-1)')+rdB('⟳','mfGpFc(1)')+'</div>';
  if(!Q.lock)h+=B('押すのをやめる','mfGpOff()');else if(!Q.end&&Q.n){var w=gpWaitWhy(M);h+=w?'<div class="mvH">車両につなぐ(C10.31): '+w+'</div>':B('🔗 車両につなぐのを待って止まる','mfGpWait()',0,'このあと車両の「移動」でつなぐ(C10.31)');}
  return h;}
function gpWaitWhy(M){var a=gpCap(M)+(M.um||0),u=rdMvU()+(M.um||0);if(u>a/2+1e-6)return 'MF を半分より多く使ったのでつなげない(C10.11)';if(!gpNext(M))return 'もう 1 ヘクス押す MF が残っていないのでつなげない';return '';}
window.MF_GP_CALC=function(){var M=MF_MVA();return M&&M.gp&&M.gp.p?gpCalc(M):null;};window.MF_GP_BAN=gpBan;
window.mfGpOn=function(id){var M=MF_MVA(),G=gnGet(id);if(!M||!G)return;var w=gpGunWhy(G)||gpCrew(M).why;if(w){btToast(w);return;}M.gp={g:id,n:0,lock:0,end:'',o:{b:G.boardId,c:G.col,r:G.row,f:G.facing,st:deepCopy(G.st||{})}};Draw();btToast('押して入るヘクスをタップしてください');};
window.mfGpOff=function(){var M=MF_MVA();if(M&&M.gp&&!M.gp.lock){M.gp=null;Draw();}};
window.mfGpNo=function(){var M=MF_MVA();if(M&&M.gp){M.gp.p=null;Draw();}};
window.mfGpTg=function(k){var M=MF_MVA(),p=M&&M.gp&&M.gp.p;if(!p)return;if(k==='low'&&nmStOf(gpG(M)).low){btToast('もう Low Ammo が置いてある');return;}p[k]=!p[k];if(k==='mud')M.gp.mud=p.mud;Draw();};
window.mfGpFc=function(d){var G=gpG(MF_MVA());if(!G)return;G.facing=(((G.facing||0)+d)%6+6)%6;rdSave();};
window.mfGpDr=function(v){var M=MF_MVA(),Q=M&&M.gp,p=Q&&Q.p;if(!p)return;if(!v)try{mfDie();}catch(e){}var K=gpCalc(M),G=gpG(M),dr=v||r2(),f=dr+K.drm,t=f<K.m?'ok':f===K.m?'stop':'fail',hx=losHexNameFromColRow(p.col,p.row);if(K.C.why){btToast(K.C.why);return;}
  try{nmBkSnap('砲を押す');}catch(e){}var gs=nmStOf(G),es=nmStOf(M.eh);if(p.low)gs.low=1;gs.ti=1;es.ti=1;es.noLv='TI(C10.3)';es.hz=1;es.mv=1;
  Q.msg='DR '+dr+sg(K.drm)+'='+f+' : '+{ok:hx+' に入った。続けて押せる',stop:hx+' に入った。M# と同じなので、この MPh はもう動けない',fail:'動かせない。部隊も砲もこの MPh はもう動けない'}[t];
  try{logResult(function(){return {tabLbl:'人力移動',text:K.C.main.lbl+' '+gnNm(G)+' → '+hx+' DR'+dr+sg(K.drm)+'='+f+' M#'+K.m+' → '+({ok:'入れる(続けられる)',stop:'入って止まる',fail:'動けない'}[t]),color:t==='fail'?'#cc3333':'#00aa55',detail:null};});}catch(e){}
  if(t==='fail'){var lb=es.lab,on=lb&&lb.g===Q.g&&lb.h===gpHx(M.eh);es.lab={g:Q.g,h:gpHx(M.eh),n:on?2:1};Q.msg+='。Labor −'+es.lab.n+' が付いた(次の判定に使う、B24.8)';Q.end='fail';Q.p=null;Q.lock=rdLen();rdSave();btToast('動かせない(DR '+f+' > M'+K.m+')');return;}
  delete es.lab;Q.go=p.cost;Q.p=null;var r0=losBoardRotById(G.boardId)||0,ok=p.push();Q.go=null;if(!ok){Q.msg='';Draw();btToast(S_LOS.routeError||'入れません');return;}
  G.facing=(((G.facing||0)+Math.round((r0-(losBoardRotById(p.bd)||0))/60))%6+6)%6;G.boardId=p.bd;G.col=p.col;G.row=p.row;delete G.conc;delete gs.conc;gs.mvd=1;Q.n++;if(t==='stop')Q.end='stop';var h=S_LOS.route.hexes;h[h.length-1].roadOk=false;h[h.length-1].gp=1;Q.lock=h.length;rdSave();btToast(t==='stop'?'入って止まった(M# と同じ)':'入った。続けて押せる');};
window.mfGpWait=function(){var M=MF_MVA(),Q=M&&M.gp;if(!Q||Q.p||Q.end||!Q.n)return;var w=gpWaitWhy(M);if(w){btToast(w);return;}var G=gpG(M),e=M.eh;mfMvEnd();if(MF_MVA())return;nmStOf(G).pw=1;nmStOf(e).pw=1;rdSave();btToast('車両の「移動」でこの砲をつなげます(C10.31)。つながずに MPh が終われば TI のまま');};
/* 経路の戻し: 判定した後は戻せない */
window.MF_GPLOCK=function(bd,c,r,dbl){var M=null;try{M=MF_MVA();}catch(e){}if(!M||!M.gp)return false;if(M.gp.p){btToast('先に判定するか「やめる」');return true;}if(!M.gp.lock)return false;var h=S_LOS.route.hexes,i=-1;h.forEach(function(x,k){if(x.boardId===bd&&x.col===c&&x.row===r)i=k;});if(i>=0||dbl&&i>=0){btToast('判定したので戻せません。「取り消す」なら全部戻ります');return true;}return false;};
/* 目標が押している部隊か(A4.62)。1=Location の全員、2=ほかの部隊もいる */
window.MF_HZ=function(H){if(!H&&!S_LOS.pxB)return 0;var h=H||hexOfPx(S_LOS.pxB);if(!h)return 0;var L=grpAt(h).filter(function(e){return e.grp&&!e.veh&&!e.rd;}),z=L.filter(function(e){return e.st&&e.st.hz&&rdItems(e.grp).some(function(u){return !u.x.pinned;});});return !z.length?0:rdPh()==='mph'||z.length===L.length?1:2;};
function gpEnd(){var M=MF_MVA();if(!M||M.veh||M.test)return null;var a=gpCap(M);if(M.enc&&rdLen()>1)a+=+S_LOS.route.hexes[1].cost||0;return {e:M.eh,u:rdMvU()+(M.um||0),a:a+(M.um||0)};}
function gnHalf(c){var q=c&&c.st&&c.st.mfg;return !!q&&q[0]>q[1]/2+1e-6;}
(function(){var oE=window.mfMvEnd;window.mfMvEnd=function(){var M=MF_MVA();if(M&&M.gp&&M.gp.p){btToast('先に判定するか「やめる」');return;}var z=gpEnd(),r=oE.apply(this,arguments);if(z&&z.u>0&&!MF_MVA()){nmStOf(z.e).mfg=[rdNum(z.u),rdNum(z.a)];try{saveState();}catch(e){}}return r;};
  var oS=window.mfMvStart;window.mfMvStart=function(sd,eh){if(eh&&!eh.veh&&eh.st&&eh.st.ti){btToast(eh.st.noLv||'TI: この Player Turn は動けません(A4.8)');return;}return oS.apply(this,arguments);};
  var oC=window.mfMvCancel;window.mfMvCancel=function(){var M=MF_MVA(),Q=M&&!M.test&&M.gp,G=gpG(M);if(Q&&G){G.boardId=Q.o.b;G.col=Q.o.c;G.row=Q.o.r;G.facing=Q.o.f;G.st=Q.o.st;}return oC.apply(this,arguments);};
  var oU=window.mfMvUndo1;window.mfMvUndo1=function(){var M=MF_MVA();if(M&&M.gp){if(M.gp.p){mfGpNo();return;}if(M.gp.lock){btToast('判定したので戻せません。「取り消す」なら全部戻ります');return;}M.gp=null;}return oU.apply(this,arguments);};
  var oT=window.mfMvTest;if(oT)window.mfMvTest=function(){var M=MF_MVA();if(M&&M.gp){btToast('砲を押している時は使えません');return;}return oT.apply(this,arguments);};
  /* B9.4: 壁・生垣のヘクス辺を越える歩兵は +1MF(道路の切れ目は除く。B27.54 塹壕どうしは除く) */
  var oF=window.ASLFULL_FORT_STEP;window.ASLFULL_FORT_STEP=function(last,bd,col,row,cost){var fx=oF.apply(this,arguments)||{cost:null};try{var n={boardId:bd,col:col,row:row};if(!fx.trenchLink&&!fx.rbCross){var s=gpSide(last,n,losRoadHexsideType(last,n));if(s){fx.cost=(fx.cost!=null?fx.cost:cost)+1;fx.wallX=s;}}}catch(e){console.log('rf gpWall',e);}return fx;};
  var oA=window.ASLFULL_FORT_AFTER;window.ASLFULL_FORT_AFTER=function(hex,fx){oA.apply(this,arguments);if(hex&&fx&&fx.wallX)hex.wallX=fx.wallX;};})();
