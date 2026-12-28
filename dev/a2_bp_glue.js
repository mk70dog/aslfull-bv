/* ---------- v612(sample-ui77): 車両の Bypass(VBM、D2.3) ----------
   eh.st.bp={e:沿っている辺,v:CAFP の頂点}(どちらも車両のいるヘクスの盤の番号。辺 k は k*60 度、頂点 k は k*60+30 度)。向き(facing)は進む方向の頂点の番号のまま。
   経路のヘクスは bp・vbm:1、terrain は 'Open Ground'(障害物でない部分、D2.38)。砲塔 tca は 前=facing、後=+3、右=+1.5、左=+4.5 の 4 つだけ(D2.321)。
   辺と絵のすき間(D2.3)は宣言して MP を使った後にしか測れないので、M.vbq で止めて人が見る。ふさがっていたら MP を失い、停止 1MP。 */
var BPR=37.24,BPA=null,BPB=null,BPM={};
function bpM6(n){return ((n%6)+6)%6;}
function bpRot(b){return (losBoardRotById(b)||0)/60;} /* 90・270 度の盤では 1.5・4.5 */
function bpC(h){return hexC(String(h.boardId),h.col,h.row);}
function bpAt(h,deg,r){var c=bpC(h),a=deg*Math.PI/180;return {x:c.x+Math.sin(a)*r,y:c.y-Math.cos(a)*r};}
function bpNb(h,g){var p=bpAt(h,g*60,LOS_GEO_HEX_H),i=null;try{i=losHexIdentityAtGlobal(Math.round(p.x),Math.round(p.y));}catch(e){}return i?{boardId:String(i.boardId),col:i.col,row:i.row}:null;}
function bpOf(e){return e&&e.veh&&e.st&&e.st.bp||null;}
/* CAFP の点(車両のいるヘクスの少し内側。ヘクスの番号がずれないように) */
function bpPx(h,b){return bpAt(h,(b.v+bpRot(h.boardId))*60+30,BPR*0.94);}
function bpMid(e){var b=bpOf(e);return bpAt(e,(b.e+bpRot(e.boardId))*60,LOS_GEO_HEX_H/2);}
/* 正面のヘクス・後ろのヘクス・またいでいる相手のヘクス。lt=車両のヘクスが進む方向の左 */
function bpGeo(h,b,f){var r=bpRot(h.boardId),a=bpM6(f+r),lt=b.v!==b.e;return {a:a,lt:lt,C:bpNb(h,lt?a+1:a),D:bpNb(h,lt?a+3:a+4),O:bpNb(h,lt?a+2:a+5)};}
function bpTer(h){return losHexTerrainInfoGlobal({boardId:h.boardId,col:h.col,row:h.row,id:h.boardId+':'+h.col+':'+h.row})||{};}
function bpNm(h){return h?losHexNameFromColRow(h.col,h.row):'?';}
function bpObs(n){return /^Woods$|Building|Multiple/.test(n||'');}
function bpSt(T,O,ga,left,turn,cont){if(!T)return null;var r=bpRot(T.boardId);return {T:T,O:O,ga:ga,turn:turn,cont:cont,bp:{e:bpM6(Math.round((left?ga+2:ga+5)-r)),v:bpM6(Math.round((left?ga+1:ga+5)-r))},vca:bpM6(Math.round(ga-r))};}
/* 今の向きから Bypass できる辺(D2.33 と 2 番目の EX) */
function bpOpts(M){var R=S_LOS.route,h=R&&R.hexes,L=h&&h[h.length-1];if(!L)return [];var f=L.vca!=null?L.vca:M.eh.facing;if(f==null)return [];var o=[],a=bpM6(f+bpRot(L.boardId));
  if(!L.bp){var A=bpNb(L,a),B=bpNb(L,a+1);o=[bpSt(A,B,a,true,0,0),bpSt(B,A,a,false,0,0)];}
  else{var G=bpGeo(L,L.bp,f),H={boardId:String(L.boardId),col:L.col,row:L.row},r1=G.lt?G.O:H,l1=G.lt?H:G.O;o=[bpSt(l1,G.C,a-1,true,1,1),bpSt(G.C,l1,a-1,false,1,1),bpSt(G.C,r1,a+1,true,1,1),bpSt(r1,G.C,a+1,false,1,1)];}
  return o.filter(function(x){return x&&bpObs(bpTer(x.T).name);});}
/* 道路封鎖のヘクス辺に直接つながる辺か(D2.31) */
function bpRb(T,O,b){var r=bpRot(T.boardId);return [b.e,bpM6(b.e-1)].some(function(v){var X=bpNb(T,(v===b.e?b.e+1:b.e-1)+r);return X&&[[T,X],[O,X]].some(function(q){return q[0]&&ASLFULL_RB_CROSS(String(q[0].boardId),q[0].col,q[0].row,String(q[1].boardId),q[1].col,q[1].row);});})||!!(O&&ASLFULL_RB_CROSS(String(T.boardId),T.col,T.row,String(O.boardId),O.col,O.row));}
/* 同じ辺をまたいでいるほかの車両。J10 側・I10 側のどちらでも(D2.31 EX) */
function bpUsed(M,T,b){var p=bpAt(T,(b.e+bpRot(T.boardId))*60,LOS_GEO_HEX_H/2);return rdAll().some(function(e){if(!e||e===M.eh||!bpOf(e))return false;var q=bpMid(e);return Math.hypot(q.x-p.x,q.y-p.y)<8;});}
function bpWhy(M,x){var T=x.T,k=mnK(T),n=bpTer(T).name,G=null;if((S_LOS.rubHex||{})[k]||/Rubble/.test(n))return '瓦礫のヘクスでは Bypass できません(D2.31)';if((S_LOS.fireHexes||{})[k]>=2)return '火災(Blaze)のヘクスでは Bypass できません(D2.31)';
  try{G=gnOf(M.eh);}catch(e){}if(G||S_LOS.mfTowing)return '牽引中は Bypass できません(C10.1)';if(bpRb(T,x.O,x.bp))return '道路封鎖につながるヘクス辺では Bypass できません(D2.31)';if(bpUsed(M,T,x.bp))return 'その辺はほかの車両が Bypass 中です(D2.31)';return '';}
/* MP: 1 辺ごとに 障害物でない地形の COT(+登り・煙・壁)×2。VCA 変更は 1(D2.3・D2.33)。鉄条網は最初の辺だけ(B26.44) */
function bpCost(M,x){var h=S_LOS.route.hexes,L=h[h.length-1],v=nmAfv(M.eh.veh)||{},id=S_LOS.mfVehicleId||M.eh.veh,T=x.T,nw=!rdHere(L,T),el=losHexElevAt(T.boardId,T.col,T.row),wh=/^(ac|tr|ht|mc)$/.test(MF_VTYP(id)),t=[],c=1;
  try{var q=losVehicleMoveCostForInfo(Object.assign({},bpTer(T),{name:'Open Ground'}),wh,!!S_LOS.mfVehicleCE);if(q&&q.cost>0)c=q.cost;}catch(e){}t.push('開豁地 '+c);
  if(nw&&L.elev!=null&&el!=null&&el>L.elev){c+=4;t.push('登り 4');}
  if(nw&&typeof ASLFULL_SNOW_STEP==='function'){var s=ASLFULL_SNOW_STEP(true,wh,L.elev,el,null)||0;if(s){c+=s;t.push('雪 '+s);}}
  var sm=window.MF_SMKMF?MF_SMKMF(T.boardId,T.col,T.row)||0:0;if(sm){c+=sm;t.push('煙 '+sm);}
  if(nw&&!L.bp){var w=MF_VENT({last:L,bd:T.boardId,col:T.col,row:T.row,road:false,name:'Open Ground',id:id});if(w&&w.err)return {err:w.err};if(w&&w.add){c+=w.add;t.push((w.side==='Hedge'?'生垣 ':'壁 ')+w.add);}var bo=w&&w.out;}
  var r=c*2,W=null,wr=nw?(S_LOS.wreckHexes||{})[mnK(T)]||0:0;if(nw){W=MF_WRV(null,T.boardId,T.col,T.row,id);if(W&&W.err)return {err:W.err};if(W)r+=W.add;}r+=wr;
  return {c:r+x.turn,base:c,t:t.join('＋'),el:el,wire:W?W.add:0,wr:wr,bo:bo||'',nw:nw,climb:nw&&L.elev!=null&&el>L.elev};}
/* Armored Assault(D9.31): 離れた歩兵が一緒だった時の限度。歩兵の Bypass は 2 辺まで地形の MF、3 辺からは 2 倍(A4.31) */
function bpAa(M,x,C){if(!M.aa||!M.aa.length)return null;var h=S_LOS.route.hexes,out={},n=1,er='';for(var i=h.length-1;i>0&&h[i].vbm&&rdHere(h[i],x.T);i--)n++;
  M.aa.forEach(function(q){if(!q.off){er='Bypass の前に '+nmGrpLbl(q.g)+' を「ここで離れる」(歩兵の Bypass は地図では未対応)';return;}var b=C.climb?2:1,c=n===1?b:n===3?1:0,u=aaU(M,q);if(u+c>q.cap+1e-9)er=nmGrpLbl(q.g)+' の MF('+q.cap+')で行ける所を越えます(D9.31)';out[q.g]={c:c,ro:false,mn:0};});return er?{err:er}:{aa:out};}
/* 辺と絵のすき間を盤のデータで見る(ヘクスの大きさ 64.5 に対してカウンターの厚みは約 6)。データは絵と少し違うので目安だけ */
function bpGap(T,b){var deg=(b.e+bpRot(T.boardId))*60,a=deg*Math.PI/180,ux=Math.sin(a),uy=-Math.cos(a),c=bpC(T),m=99;for(var t=-0.92;t<=0.921;t+=0.04)for(var d=0;d<=16;d++){var i=losTerrainInfoAtGlobal(Math.round(c.x+ux*(LOS_GEO_HEX_H/2-d)-uy*t*BPR/2),Math.round(c.y+uy*(LOS_GEO_HEX_H/2-d)+ux*t*BPR/2));if(i&&bpObs(i.name)){if(d<m)m=d;break;}}return m;}
window.mfBpGo=function(i){var M=MF_MVA();if(!M||!M.veh||M.vbq)return;if(M.chk||M.atk){btToast('先に判定・攻撃の結果を入れてください');return;}if(M.stopped){btToast('停止中です。先に「発進 1MP」(D2.13)');return;}var x=bpOpts(M)[i];if(!x)return;var w=bpWhy(M,x);if(w){btToast(w);return;}var C=bpCost(M,x);if(C.err){btToast(C.err);return;}var A=bpAa(M,x,C);if(A&&A.err){btToast(A.err);return;}
  var tot=(nmAfv(M.eh.veh)||{}).mp||0,u=MF_MVU()+(M.extra||0);if(tot&&u+C.c>tot+1e-9){btToast('MP が足りません('+C.c+'MP 必要、残り '+rdNum(tot-u)+')');return;}
  M.vbq={x:x,C:C,aa:A&&A.aa,g:bpGap(x.T,x.bp)};Draw();btToast(C.c+'MP を使って '+bpNm(x.T)+' を迂回します。辺と絵の間を見てください(D2.3)');};
window.mfBpOk=function(ok){var M=MF_MVA(),q=M&&M.vbq;if(!q)return;var R=S_LOS.route,h=R.hexes,L=h[h.length-1],x=q.x,C=q.C;M.vbq=null;
  if(!ok){var tot=(nmAfv(M.eh.veh)||{}).mp||0,u=MF_MVU()+(M.extra||0),ad=Math.min(C.c+1,tot?Math.max(0,tot-u):99);M.extra=(M.extra||0)+ad;(M.exl||(M.exl=[])).push({n:h.length,mp:ad});M.stopped=true;try{saveState();}catch(e){}Draw();btToast('ふさがっていた: '+C.c+'MP と停止 1MP を使い、今の場所で止まりました(D2.3)');return;}
  L.cum=L.moveCum;var mc=L.moveCum+C.c;h.push({boardId:x.T.boardId,col:x.T.col,row:x.T.row,cost:C.c,moveCum:mc,cum:mc+1,terrain:'Open Ground',bpT:bpTer(x.T).name,onRoad:false,roadOk:false,elev:C.el,climbing:C.climb,bogRequired:!!C.wire,vwire:C.wire?1:0,bogOut:C.bo||undefined,ssrExtra:0,wreckCnt:C.wr,wreckAddCost:C.wr,vcaTurnHexspines:x.turn,vca:x.vca,bp:x.bp,vbm:1,aa:q.aa||undefined});R.totalCost=mc+1;S_LOS.routeError=null;
  try{saveState();}catch(e){}Draw();try{MF_MN.step(h.length-1);}catch(e){console.log('rf bpMn',e);}btToast(bpNm(x.T)+' を迂回中: 正面は '+bpNm(bpGeo(x.T,x.bp,x.vca).C)+'(D2.32)');};
window.mfBpNo=function(){var M=MF_MVA();if(M&&M.vbq){btToast('宣言した後は取り消せません(D2.3)。押し間違いなら「押し間違い」');}};
window.mfBpUn=function(){var M=MF_MVA();if(M)M.vbq=null;Draw();};
function bpBar(M,B){if(!M||!M.veh)return '';var h='',R=S_LOS.route,L=R&&R.hexes&&R.hexes[R.hexes.length-1];if(!L)return h;
  if(M.vbq){var q=M.vbq;return '<div class="mvH" style="color:#ffb060">'+esc(bpNm(q.x.T))+' の '+esc(bpNm(q.x.T)+'-'+bpNm(q.x.O))+' の辺: 絵との間にカウンターの厚みが入りますか(D2.3)<br>盤のデータの目安: '+(q.g<=2?'絵が辺に触れている':q.g<=6?'きわどい':'空いている')+'</div>'+B('✓ 空いている: 進む '+rdNum(q.C.c)+'MP','mfBpOk(1)',q.g>6)+B('✕ ふさがっている','mfBpOk(0)',q.g<=2,rdNum(q.C.c)+'MP と停止 1MP を使って止まる')+B('押し間違い','mfBpUn()');}
  if(L.bp){var G=bpGeo(L,L.bp,L.vca);h+='<div class="mvH" style="color:#ffd24a">Bypass 中(D2.3): '+esc(bpNm(L)+'-'+bpNm(G.O))+' の辺。向きを変えずに入れるのは '+esc(bpNm(G.C))+' だけ</div>';
    var v=nmAfv(M.eh.veh);if(v&&v.turretType&&v.turretType!=='NT'){var z=bpTc(M.eh),S=function(k,l){return '<button onclick="event.stopPropagation();mfVTur('+bpM6(M.eh.facing+k)+')" class="vSeg'+(z===k?' vOn':'')+'">'+l+'</button>';};h+='<div class="vRow"><span class="mvH">砲塔</span><div class="vSegs">'+S(4.5,'左')+S(0,'前')+S(1.5,'右')+S(3,'後')+'</div></div>';}}
  bpOpts(M).forEach(function(x,i){if(bpWhy(M,x))return;var C=bpCost(M,x);if(C.err)return;h+=B('↷ '+esc(bpNm(x.T))+' を迂回 '+rdNum(C.c)+'MP','mfBpGo('+i+')',0,esc(bpNm(x.T)+'-'+bpNm(x.O))+' の辺に沿って'+(x.turn?'(向き 1MP を含む)':''));});return h;}
/* 移動の同期: 経路の終わりが Bypass なら車両に印。砲塔は 4 つの向きか、普通の頂点へ */
function bpSync(M,L){var e=M.eh,st=nmStOf(e);if(L.bp)st.bp={e:L.bp.e,v:L.bp.v};else delete st.bp;if(e.tca!=null){var d=bpNorm(e.tca-(L.vca!=null?L.vca:e.facing),!!L.bp);e.tca=d?bpM6((L.vca!=null?L.vca:e.facing)+d):null;}}
function bpNorm(d,bp){d=bpM6(d);if(d>5.99)d=0;if(!bp)return d%1?(d<3?1:5):d;return d<0.6||d>5.4?0:Math.abs(d-3)<0.4?3:d<3?1.5:4.5;}
function bpTc(e){return e.tca==null?0:bpNorm(e.tca-e.facing,true);}
/* ---- 面(D2.32)。目標のヘクスの中心で見る(C.5B) ---- */
function bpReg(e,p){var b=bpOf(e),G=bpGeo(e,b,e.facing),deg=G.a*60+30,cone=function(H,dg){if(!H)return false;var c=bpC(H),dx=p.x-c.x,dy=p.y-c.y;if(Math.hypot(dx,dy)<6)return true;return Math.abs(((Math.atan2(dx,-dy)*180/Math.PI-dg)%360+540)%360-180)<=30.5;};
  if(cone(G.C,deg))return 0;if(cone(G.D,deg+180))return 3;var m=bpMid(e),a=deg*Math.PI/180;return (p.x-m.x)*Math.cos(a)+(p.y-m.y)*Math.sin(a)>0?1.5:4.5;}
function bpAsp(r,t){var d=bpNorm(r-t,true);return d===0?'front':d===3?'rear':'side';}
function bpFace(){if(!BPB||!bpOf(BPB))return null;var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);if(!a||!b||!rdHere(BPB,{boardId:b.bd,col:b.col,row:b.row}))return null;var v=nmAfv(BPB.veh)||{},p=BPA&&a.bd===b.bd&&a.col===b.col&&a.row===b.row?S_LOS.pxA:hexC(a.bd,a.col,a.row),r=bpReg(BPB,p);return {same:false,bp:1,unset:BPB.facing==null,hull:bpAsp(r,0),turret:bpAsp(r,bpTc(BPB)),tset:BPB.tca!=null,turreted:!!(v.afFront&&v.afFront.turret!=null)};}
/* ---- 射界(D2.321・D2.35)。k=回す面の数、x=側面へ・側面を越える +1、s=変えないが側面の射界で撃つ(Case A 1 つ分、捕捉があれば 0) ---- */
function bpCa(e,bg,hull){if(!bpOf(e)||!bg||e.facing==null)return null;var v=nmAfv(e.veh)||{},tur=!!(v.turretType&&v.turretType!=='NT'&&v.afFront&&v.afFront.turret!=null)&&!hull,r=bpReg(e,bg);if(!tur)return {k:r?9:0,f:e.facing,tur:false,no:!!r};
  var I=[0,1.5,3,4.5],n=Math.abs(I.indexOf(r)-I.indexOf(bpTc(e)));n=Math.min(n,4-n);var sd=r===1.5||r===4.5;return {k:n||(sd?1:0),f:bpM6(e.facing+r),tur:true,x:n&&(sd||n===2)?1:0,s:!n&&sd,bp:1};}
function bpNo(){var s=IJ.sh;if(!s||!/^(ma|vmg)$/.test(s.k)||!BPA||BPA.veh!==s.id)return false;var b=hexOfPx(S_LOS.pxB),v=nmAfv(BPA.veh)||{};if(!b)return false;var bw=s.k==='vmg'&&S.gun&&S.gun.fireGroupWeapons&&S.gun.fireGroupWeapons.bmg;var o=bpCa(BPA,S_LOS.pxB,!!bw||!!(S.gun.drm&&S.gun.drm.ca_vca));if(o&&o.no){btToast('Bypass 中は車体の向きを変えて撃てません。車体の武器は正面の射界だけ(D2.35)');return true;}return false;}
/* ---- LOS(D2.37): Bypass 中の車両は CAFP で測る ---- */
function bpHere(w){var h=hexOfPx(S_LOS['px'+w]);if(!h||h.lv)return null;var k={boardId:h.bd,col:h.col,row:h.row},A=rdAll().filter(function(e){return e&&rdHere(e,k)&&!e.off;}),V=A.filter(bpOf);return V.length?{k:mnK(k),h:k,V:V,o:A.some(function(e){return !bpOf(e)&&!e.rd;})}:null;}
function bpPick(w){var H=bpHere(w);if(!H)return null;var m=BPM[w],V=H.V[0];if(w==='A'&&IJ.open&&IJ.sh){if(/^(ma|vmg)$/.test(IJ.sh.k))return H.V.filter(function(e){return e.veh===IJ.sh.id;})[0]||null;if(!H.o)return V;}
  if(!H.o)return w==='B'&&IJ.open&&IJ.tv&&H.V.filter(function(e){return e.veh===IJ.tv;})[0]||V;if(m&&m.k===H.k&&m.t===rdTk()+rdPh())return m.v?V:null;if(w==='B'&&IJ.open&&IJ.gtt==='ve'){return H.V.filter(function(e){return !IJ.tv||e.veh===IJ.tv;})[0]||null;}return null;}
function bpAdj(){['A','B'].forEach(function(w){var H=bpHere(w),V=bpPick(w),o=w==='A'?BPA:BPB;if(H){var p=V?bpPx(V,bpOf(V)):bpC(H.h);S_LOS['px'+w]={x:Math.round(p.x),y:Math.round(p.y)};}if(w==='A')BPA=V;else BPB=V;});}
/* 自分のヘクスの中の障害物の絵が、CAFP までの間にあるか */
function bpOwn(R,ax,ay,bx,by){var f=function(V,x0,y0,x1,y1,all){if(!V)return null;var n=Math.ceil(Math.hypot(x1-x0,y1-y0)),run=0;for(var i=0;i<=n;i++){var x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n),h=losHexIdentityAtGlobal(x,y);if(!h)break;if(!rdHere(V,h)){if(!all&&i>4)break;continue;}var t=losTerrainInfoAtGlobal(x,y);if(t&&bpObs(t.name)){if(++run>=2)return {h:h,t:t.name,p:[x,y]};}else run=0;}return null;},
  same=BPA&&BPB&&rdHere(BPA,BPB),z=null,ia=losHexIdentityAtGlobal(Math.round(ax),Math.round(ay)),ib=losHexIdentityAtGlobal(Math.round(bx),Math.round(by));if(ia&&ib&&rdHere(ia,ib)&&!same)return;z=f(BPA,ax,ay,bx,by,same)||f(BPB,bx,by,ax,ay,same);
  if(z&&!R.blocked){R.blocked=true;R.blockingTerrain=losTerrainNameJP(z.t)+'(Bypass 中のヘクスの中、D2.37)';R.blockingHex=z.h.name;R.blockingReason='bypass';R.blockingPx=z.p;}}
/* 車両の妨害(D9.4): Bypass 中の AFV は、LOS がその辺に触れる時だけ */
function bpHin(k,A,B){if(acWk(k,1))return true;var V=rdAll().filter(function(e){return e&&e.veh&&mnK(e)===k&&acV(e);});if(!V.length||V.some(function(e){return !bpOf(e);}))return true;return V.some(function(e){var b=bpOf(e),r=bpRot(e.boardId),p=bpAt(e,(b.e+r)*60-30,BPR),q=bpAt(e,(b.e+r)*60+30,BPR);return acSeg(A,B,p,q)<=1.5;});}
function bpRow(){var h='';['A','B'].forEach(function(w){var H=bpHere(w);if(!H)return;var V=w==='A'?BPA:BPB,ma=w==='A'&&IJ.sh&&/^(ma|vmg)$/.test(IJ.sh.k);if(!H.o||ma){if(V)h+='<div class="rmNote">'+(w==='A'?'撃つ':'目標の')+esc((nmAfv(V.veh)||{}).lbl||'車両')+'は Bypass 中: LOS は CAFP で測っています(D2.37)'+(w==='B'?'。TEM なし(D2.38)':'')+'</div>';return;}
    h+=it((w==='A'?'撃つ':'目標の')+'位置','Bypass 中の車両は CAFP、ほかはヘクスの中心で LOS を測る(D2.37)',bt(!!V,'Bypass 中の車両',"mfBpAim('"+w+"',1)")+bt(!V,'ヘクスの中の部隊',"mfBpAim('"+w+"',0)"),'ij2W');});return h;}
window.mfBpAim=function(w,v){var H=bpHere(w);if(!H)return;BPM[w]={k:H.k,v:v,t:rdTk()+rdPh()};if(w==='B'&&!v&&IJ.gtt==='ve')IJ.gtt=null;IJ.dirty=true;LosRunPixel();setTimeout(function(){try{mfIjRe();}catch(e){}},500);};
window.mfIjRe=function(){if(IJ.open){IJ.dirty=true;draw();}};
(function(){var oL=window.LosRunPixel;window.LosRunPixel=LosRunPixel=function(){try{if(S_LOS.pxA&&S_LOS.pxB)bpAdj();}catch(e){console.log('rf bpAdj',e);}return oL.apply(this,arguments);};
  var oC=window.losCheckLOSGlobal;window.losCheckLOSGlobal=losCheckLOSGlobal=function(ax,ay,bx,by,o,g,opt){var R=oC.apply(this,arguments);try{if(R&&!R.error&&!opt&&(BPA||BPB)&&S_LOS.pxA&&S_LOS.pxB&&ax===S_LOS.pxA.x&&ay===S_LOS.pxA.y&&bx===S_LOS.pxB.x&&by===S_LOS.pxB.y)bpOwn(R,ax,ay,bx,by);}catch(e){console.log('rf bpOwn',e);}return R;};
  var oD=window.losComputeApplyData;window.losComputeApplyData=losComputeApplyData=function(){var d=oD.apply(this,arguments);try{if(d&&BPB&&bpOf(BPB)&&rdHere(BPB,hx(S_LOS.pxB))){d.tem=0;d.temId='open';}if(d&&BPA&&bpOf(BPA)&&rdHere(BPA,hx(S_LOS.pxA)))d.firerInWB=false;}catch(e){console.log('rf bpTem',e);}return d;};
  function hx(p){var h=hexOfPx(p)||{};return {boardId:h.bd,col:h.col,row:h.row};}
  /* 撃つ側・目標の選び方が変わって測る点が変わったら測り直す */
  ['mfIjSh','mfIjSet2'].forEach(function(n){var o=window[n];window[n]=function(k){if(k==='gtt'||k==='tv')delete BPM.B;var r=o.apply(this,arguments);try{if(IJ.open&&S_LOS.pxA&&S_LOS.pxB&&(bpPick('A')!==BPA||bpPick('B')!==BPB)){LosRunPixel();setTimeout(mfIjRe,500);}}catch(e){console.log('rf bpRe',e);}return r;};});
  var oB=window.ASLFULL_VMV_BLOCK;window.ASLFULL_VMV_BLOCK=function(){var M=MF_MVA();if(M&&M.vbq)return '先に、辺が空いているかを選んでください(D2.3)';return oB?oB.apply(this,arguments):null;};
  var gd=function(n,t){var o=window[n];window[n]=function(){var M=MF_MVA();if(M&&M.vbq){btToast('先に、辺が空いているかを選んでください(D2.3)');return;}return o.apply(this,arguments);};};['mfVEnd','mfVStop','mfVAtk','mfMvUndo1','mfVTur','mfVDir'].forEach(function(n){gd(n);});
  var oF=window.mfVFace;window.mfVFace=function(){var M=MF_MVA();if(M&&bpOf(M.eh)){btToast('Bypass 中は、迂回を続ける時だけ向きを変えられます(D2.33)');return;}return oF.apply(this,arguments);};
  var oT=window.mfVTur;window.mfVTur=function(d){var M=MF_MVA();if(M&&bpOf(M.eh))d=bpM6(M.eh.facing+bpNorm(d-M.eh.facing,true));return oT.call(this,d);};
  var oS=window.mfVMvStart;window.mfVMvStart=function(sd,eh){var b=bpOf(eh);b=b&&{e:b.e,v:b.v};if(b)eh.st.bp=null;var r=oS.apply(this,arguments),M=MF_MVA();if(b){eh.st.bp=b;if(M&&M.eh===eh){M.orig.st.bp=b;var h=S_LOS.route&&S_LOS.route.hexes[0];if(h){h.bp=b;h.terrain='Open Ground';h.vca=eh.facing;h.onRoad=false;}Draw();}}return r;};})();
window.MF_BP={sync:bpSync,mid:bpMid,of:bpOf,bar:bpBar,face:bpFace,ca:bpCa,no:bpNo,hin:bpHin,row:bpRow,opts:bpOpts,geo:bpGeo,px:bpPx,reg:bpReg,gap:bpGap,at:function(){return [BPA,BPB];},
  /* 経路: Bypass 中の車両が出られるのは正面のヘクスだけ(D2.33) */
  step:function(L,bd,c,r){var G=bpGeo(L,L.bp,L.vca);return G.C&&rdHere(G.C,{boardId:bd,col:c,row:r})?'':'Bypass 中に向きを変えずに入れるのは正面の '+bpNm(G.C)+' だけ(D2.33)。ほかは「迂回」か、いったん出てから';},
  rp:function(c){return c.bp?bpPx(c,c.bp):null;},aPx:function(h){return BPA&&rdHere(BPA,{boardId:h.bd,col:h.col,row:h.row})?S_LOS.pxA:null;}};
