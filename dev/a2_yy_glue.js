/* ---------- v638(sample-ui103): 橋(B6)・水の辺の Bypass(A4.3)・墓地の道路(B18.41)・長屋の穴(Breach、B23.711)・BV10 のボート(SSR5) ----------
   橋の下 = MF_FL の階 −1(トーチカの中と同じ仕組み。橋のヘクスにトーチカは置けないので重ならない)。移動の経路では brU=1。
   S_LOS.brX[k]=1 壊れた橋(盤の画素を直す brSync)、S_LOS.brc['小さい k|大きい k|階']=1 長屋の穴、S_LOS.brOL[k]=[{t,id,d}] 一車線の橋を渡った向き。作り方 dev/a2_build103.py */
var BRL=null,BRA={},BRS='';
function brKey(h){return String(h.boardId!=null?h.boardId:h.bd)+':'+h.col+':'+h.row;}
function brSig(){return ((S.scen&&S.scen.sel)||'')+'|'+(window.SSTV||'')+'|'+(S_LOS.boards||[]).map(function(b){var i=String(b.id!=null?b.id:b.boardId!=null?b.boardId:b);return i+(LOS_BOARD_DATA[i]?1:0);}).join()+'|'+Object.keys(LOS_BOARD_DATA).length;}
/* 橋のヘクスの表。px: [画素, 橋の下の地形]。w: 下の地形(30 ガリー・32 小川・8 水) */
function brAll(){var s=brSig();if(BRL&&BRL.s===s)return BRL.m;var m={};Object.keys(LOS_BOARD_DATA).forEach(function(b){var d=LOS_BOARD_DATA[b],G=d&&d.gridH,n={};if(!d||!d.terrain||!losColRowToGlobalCanon(b,1,1))return;for(var i=d.terrain.indexOf(82);i>=0;i=d.terrain.indexOf(82,i+1)){var x=Math.floor(i/G),q=losPixelToHexColRow(x,i-x*G);if(q){var k=q.col+':'+q.row;n[k]=(n[k]||0)+1;}}
  Object.keys(n).forEach(function(z){if(n[z]<60)return;var k=b+':'+z,o=(S_LOS.brX||{})[k]&&BRA[k];if(!o&&!/Bridge/.test(clTer(k)))return;var p=z.split(':'),T={boardId:b,col:+p[0],row:+p[1]};m[k]=brOne0(d,T,k);});});
  Object.keys(BRA).forEach(function(k){if(!m[k]&&losColRowToGlobalCanon(k.split(':')[0],1,1))m[k]=BRA[k].b;});BRL={s:s,m:m};return m;}
function brOne0(d,T,k){var c=losHexCenterPx(T.col,T.row),G=d.gridH,ct={},B=[],br=[];for(var x=Math.max(0,Math.floor(c.x-44));x<=Math.min(d.gridW-1,c.x+44);x++)for(var y=Math.max(0,Math.floor(c.y-40));y<=Math.min(G-1,c.y+40);y++){var q=losPixelToHexColRow(x,y);if(!q||q.col!==T.col||q.row!==T.row)continue;var i=x*G+y,t=d.terrain[i];ct[t]=(ct[t]||0)+1;if(t===82||t===65||t===66)B.push(i);if(t===82)br.push(i);}
  var w=[8,30,32].sort(function(a,b){return (ct[b]||0)-(ct[a]||0);})[0],px=[];if(!ct[w])w=0;
  if(w===8&&ct[8]>B.length*.8)px=B.map(function(i){return [i,1];});
  else if(w){var on={};B.forEach(function(i){on[i]=1;});try{px=window.MF_NOBR(T.boardId,{x:c.x,y:c.y},w,1).filter(function(z){return on[z[0]];});}catch(e){console.log('brPx',e);}}
  var sd=[];for(var s=0;s<6;s++){var n=ibG(T,s);sd.push(!!(n&&losRoadHexsideType(T,n)));}
  return {k:k,T:T,w:w,px:px,br:br,sd:sd,c:losColRowToGlobalCanon(T.boardId,T.col,T.row)};}
/* 残っている橋。壊れた橋は null */
function brAt(h){if(!h)return null;var k=brKey(h);return (S_LOS.brX||{})[k]?null:brAll()[k]||null;}
/* 橋の下に入れるヘクス(下が窪地・小川) */
function brUn(h){var b=brAt(h);return !!(b&&b.w&&b.w!==8);}
function brSide(b,h){var k=brKey(h);for(var s=0;s<6;s++){var n=ibG(b.T,s);if(n&&brKey(n)===k)return s;}return -1;}
function brRd(a,T){var A=brAt(a),B=brAt(T),s;if(B){s=brSide(B,a);return s>=0&&B.sd[s];}s=A?brSide(A,T):-1;return s>=0&&A.sd[s];}
function brCot(b){var c=null;try{c=losMoveCostForInfo({name:b.w===32?'Shallow Stream':'Gully'}).cost;}catch(e){}return c==null?(b.w===32?3:2):c;}
function brNm(h){return mnNm(brKey(h));}
/* 1 歩(B6.4)。null=ふつう(道路の辺)・{err}・{un:1,cost}=橋の下へ・{off:1}=道路を使わない */
function brStep(a,T,veh,want){var X=S_LOS.brX||{};if(X[brKey(T)]||X[brKey(a)])return {off:1};var B=brAt(T),A=brAt(a),ua=!!a.brU&&A;if(!A&&!B)return null;var rd=brRd(a,T);
  if(B){if(!ua&&rd&&want!==-1)return veh?brLane(B,a):null;if(A&&!ua&&!rd)return {err:'橋の上から出入りできるのは、道路のヘクス辺だけです(B6.4)'};if(!B.w||B.w===8)return {err:'橋へは道路のヘクス辺からだけ入れます(B6.4)'};if(veh)return {err:'橋の上へは道路のヘクス辺からだけ入れます(B6.4)。車両が橋の下へ入る時は手で'};if(want===0)return {err:'橋の上へは道路のヘクス辺からだけ入れます(B6.4)'};return {un:1,cost:brCot(B)};}
  if(ua)return {off:1};return rd?null:{err:'橋の上から出られるのは、道路のヘクス辺だけです(B6.4)'};}
/* 突撃・潰走・CC からの離脱: 着く階 */
function brNlv(a,n,la){la=la||0;if((S_LOS.brX||{})[brKey(n)])return la===-1?0:la;var B=brAt(n),ua=la===-1&&brUn(a);if(la>0||la===-1&&!ua)return la;if(!B)return ua?0:la;return (ua||!brRd(a,n))&&brUn(n)?-1:0;}
/* ---- 一車線の橋(B6.431)と、橋の上の向きの変更(B6.43) ---- */
function brOne(k){return btScId()==='BV135'&&/^23:/.test(k);}
function brTk(){try{return String(rdTk());}catch(e){return '';}}
function brLane(B,a){if(!brOne(B.k))return null;var M=MF_MVA(),v=M&&nmAfv(M.eh.veh)||{},id=M&&rdId(M.eh);if(MF_VTYP(M&&M.eh.veh||S_LOS.mfVehicleId)==='mc'||v.targetSize==='vsmall')return null;
  if((S_LOS.wreckHexes||{})[B.k]||rdAll().some(function(e){return e&&e.veh&&!e.off&&rdId(e)!==id&&mnK(e)===B.k&&MF_VTYP(e.veh)!=='mc';}))return {err:'一車線の橋は、車両か残骸があると車両は入れません(B6.431)'};
  var L=((S_LOS.brOL||{})[B.k]||[]).filter(function(q){return q.t===brTk()&&q.id!==id;}),d={};L.forEach(function(q){d[q.d]=1;});return Object.keys(d).length>1?{err:'一車線の橋: この Player Turn に両方の向きで渡ったので、もう車両は入れません(B6.431)'}:null;}
function brLaneRec(M,rh){var id=rdId(M.eh),O=S_LOS.brOL||{},ch=0;Object.keys(O).forEach(function(k){var L=O[k].filter(function(q){return q.t===brTk()&&!(q.id===id);});if(L.length!==O[k].length)ch=1;if(L.length)O[k]=L;else delete O[k];});
  rh.forEach(function(h,i){var P=rh[i-1];if(!P||mnK(P)===mnK(h)||!brOne(mnK(h)))return;var B=brAt(h);if(!B)return;(O[B.k]=O[B.k]||[]).push({t:brTk(),id:id,d:brSide(B,P)});ch=1;});if(ch)S_LOS.brOL=O;}
/* 橋の上で、道路でない辺をまたぐ向きの変更は MP が 2 倍。返す: 足す MP、一車線の橋では不可なら −1 */
function brTurn(L,a,b){var B=L&&!L.brU&&brAt(L);if(!B||a==null||b==null)return 0;var d=((b-a)%6+6)%6,n=0,i;if(d<=3)for(i=1;i<=d;i++){if(!B.sd[(a+i)%6])n++;}else for(i=0;i<6-d;i++){if(!B.sd[((a-i)%6+6)%6])n++;}return n&&brOne(B.k)?-1:n;}
/* ---- LOS(B6.2) ---- */
function brSegs(b,p,q){var o=[];for(var s=0;s<6;s++){var e=ibEs(b.T,s),x=q.x-p.x,y=q.y-p.y,u=e[1].x-e[0].x,v=e[1].y-e[0].y,D=x*v-y*u;if(Math.abs(D)<1e-6)continue;var t=((e[0].x-p.x)*v-(e[0].y-p.y)*u)/D,w=((e[0].x-p.x)*y-(e[0].y-p.y)*x)/D;if(t>=-1e-6&&t<=1+1e-6&&w>=-.03&&w<=1.03)o.push(s);}return o;}
function brPxSet(b,un,B){var d=LOS_BOARD_DATA[b.T.boardId];if(!d)return;if(un)b.px.forEach(function(z){var i=z[0];B.push([d,i,d.terrain[i],d.elevation[i]]);if(z[1]){d.terrain[i]=b.w;d.elevation[i]=-1;}else d.terrain[i]=0;});
  else b.br.forEach(function(i){B.push([d,i,82,d.elevation[i]]);d.terrain[i]=65;});}
(function(){var L=window.losCheckLOSGlobal;window.losCheckLOSGlobal=losCheckLOSGlobal=function(ax,ay,bx,by,q,g,opt){var A0=arguments,self=this,B=[],a2=null;try{brSync();var M=brAll(),ks=Object.keys(M);if(ks.length){var p={x:ax,y:ay},r={x:bx,y:by},ab=!opt&&S_LOS.pxA&&S_LOS.pxB&&ax===S_LOS.pxA.x&&ay===S_LOS.pxA.y&&bx===S_LOS.pxB.x&&by===S_LOS.pxB.y,fa=ab?MF_FL.cur('A'):opt&&opt.floorA||0,fb=ab?MF_FL.cur('B'):opt&&opt.floorB||0,len=Math.hypot(bx-ax,by-ay),ia=null,ib=null,ea=null,eb=null;
    ks.forEach(function(k){if((S_LOS.brX||{})[k])return;var b=M[k],c=b.c;if(!c)return;var t=len?Math.max(0,Math.min(1,((c.x-ax)*(bx-ax)+(c.y-ay)*(by-ay))/(len*len))):0;if(Math.hypot(ax+(bx-ax)*t-c.x,ay+(by-ay)*t-c.y)>LOS_GEO_HEX_H*.62)return;
      if(!ia){ia=losHexIdentityAtGlobal(Math.round(ax),Math.round(ay));ib=losHexIdentityAtGlobal(Math.round(bx),Math.round(by));if(ia)ea=(losHexElevAt(ia.boardId,ia.col,ia.row)||0)+(fa===-1?(brUn(ia)?-1:0):fa);if(ib)eb=(losHexElevAt(ib.boardId,ib.col,ib.row)||0)+(fb===-1?(brUn(ib)?-1:0):fb);}
      var isA=ia&&brKey(ia)===k,isB=ib&&brKey(ib)===k;if(isA&&fa===-1||isB&&fb===-1){brPxSet(b,1,B);if(opt){a2=a2||Object.assign({},opt);if(isA&&fa===-1)a2.floorA=0;if(isB&&fb===-1)a2.floorB=0;}return;}if(isA||isB)return;
      if(ea!=null&&eb!=null&&ea<0&&eb<0){brPxSet(b,1,B);return;}var s=brSegs(b,p,r);if(s.length>=2&&s.every(function(x){return b.sd[x];}))brPxSet(b,0,B);});}}catch(e){console.log('brLos',e);}
    try{return a2?L.call(self,ax,ay,bx,by,q,g,a2):L.apply(self,A0);}finally{for(var i=B.length-1;i>=0;i--){B[i][0].terrain[B[i][1]]=B[i][2];B[i][0].elevation[B[i][1]]=B[i][3];}}};
  var o=losComputeApplyData;window.losComputeApplyData=losComputeApplyData=function(){var d=o.apply(this,arguments);try{if(d&&d.range>0){var b=hexOfPx(S_LOS.pxB),t=b&&!b.lv&&brAt(b)?(crInd()?1:brTm(S_LOS.pxA,b)):b&&b.lv===-1&&brUn(b)&&crInd()?1:0;if(t>(d.tem||0)){d.tem=t;d.temId='misc1';}}}catch(e){console.log('brTem',e);}return d;};})();
/* 橋の上の目標: 道路の辺だけを通らない直接射撃は +1(B6.31) */
function brTm(p,h){var b=brAt(h);if(!b||!p)return 0;var s=brSegs(b,p,b.c);return s.length&&s.every(function(x){return b.sd[x];})?0:1;}
function brTmH(a,h){return h&&!h.lv&&brAt(h)?brTm(losColRowToGlobalCanon(a.bd!=null?a.bd:a.boardId,a.col,a.row),h):0;}
/* ---- 墓地の道路(B18.4・B18.41) ---- */
function brGv(a,T){var n=[a,T].some(function(h){return clTer(brKey(h))==='Graveyard';});if(!n)return 0;var p=losColRowToGlobalCanonPrecise(a.boardId,a.col,a.row),q=losColRowToGlobalCanonPrecise(T.boardId,T.col,T.row);if(!p||!q)return 0;for(var x=-6;x<=6;x++)for(var y=-6;y<=6;y++){if(x*x+y*y>36)continue;var t=losTerrainInfoAtGlobal(Math.round((p.x+q.x)/2+x),Math.round((p.y+q.y)/2+y));if(t&&t.name==='Path')return 1;}return 0;}
/* ---- 壊れた橋(B6.33・B6.331) ---- */
function brSync(){var X=S_LOS.brX||{},c='';try{c=MF_SSRT.cur();}catch(e){}var s=Object.keys(X).sort().join()+'|'+c+'|'+Object.keys(LOS_BOARD_DATA).length;if(s===BRS)return;BRS=s;var ch=0,F=(window.MF_SSRT||{}).fix;
  Object.keys(BRA).forEach(function(k){var q=BRA[k],d=LOS_BOARD_DATA[q.b.T.boardId];if(X[k]&&q.c===c)return;if(d)q.o.forEach(function(z){if(d.terrain[z[0]]===z[3]){d.terrain[z[0]]=z[1];d.elevation[z[0]]=z[2];}});if(q.f)LOS_HEX_TERRAIN_FIX[k]=q.f;delete BRA[k];ch=1;});
  if(ch)BRL=null;Object.keys(X).forEach(function(k){if(BRA[k])return;var b=brAll()[k];if(!b)return;var d=LOS_BOARD_DATA[b.T.boardId],o=[],n=b.w===8?8:losTerrainCodeByName('Stone Rubble');b.px.forEach(function(z){var i=z[0],t=z[1]?n:0;o.push([i,d.terrain[i],d.elevation[i],t]);d.terrain[i]=t;if(z[1])d.elevation[i]=-1;});BRA[k]={b:b,o:o,c:c,f:LOS_HEX_TERRAIN_FIX[k]};delete LOS_HEX_TERRAIN_FIX[k];ch=1;});
  if(ch){try{BTG=null;}catch(e){}try{LOS_SIG_TERRAIN_CACHE={};}catch(e){}CRS=null;WLS='';BRS=s;}}
(function(){var o=window.Draw;window.Draw=function(){try{brSync();brBoatTick();}catch(e){console.log('brDraw',e);}return o.apply(this,arguments);};try{Draw=window.Draw;}catch(e){}})();
var BRV=null;
/* 橋の上と下の物: 全部除去 */
function brVic(){var k=BRV;return k?rubVic(k,-1,1).map(function(x){x.die=true;return x;}):[];}
window.mfBrKill=function(k,v){try{nmBkSnap('橋');}catch(e){}if(!S_LOS.brX)S_LOS.brX={};if(v)S_LOS.brX[k]=1;else delete S_LOS.brX[k];BRV=k;brSync();if(v){['setDc','setDcM','wreckHexes','rbHexes','residFP'].forEach(function(x){if(S_LOS[x])delete S_LOS[x][k];});if(DCG&&DCG.sq&&DCG.sq.k===k)DCG.sqD=mnNm(k)+': 橋が壊れた';mfRubEl('br');}rubLos();try{mfRmRe();}catch(e){}
  btToast(mnNm(k)+(v?' の橋が壊れた。上と下の物は全部除去'+(brAll()[k]&&brAll()[k].w!==8?'、下のレベルに瓦礫':''):' の橋を元に戻した')+'(B6.33)');try{ryDraw();}catch(e){}try{IJ.dirty=true;mfIjDraw();}catch(e){}};
/* 攻撃の結果の行: 同じ原 DR に、橋の TEM(石 +3、間接射撃 +1)を足して最終 KIA なら壊れる(B6.33) */
function brRow(h,raw,ci,ind,src){var k=brKey(h);if((S_LOS.brX||{})[k])return '<div class="rmNote">'+esc(mnNm(k))+' の橋は壊れた。</div>';var b=brAt(h);if(!b||raw==null||ci==null)return '';var f=raw+3+(ind?1:0),r=cvLook(f,ci),x=/KIA/.test(r||'');return okBox(!x,'石橋: '+(x?'壊れる':'壊れない'),src+' 原 DR '+raw+' +3(石橋)'+(ind?' +1(間接射撃)':'')+' = '+f+' → '+esc(r||'効果なし')+'。最終 KIA だけで壊れる(B6.33)')+(x?it('橋の上と下の物は全部除去','下のレベルに瓦礫(深い水なら橋がなくなるだけ、B6.331)',obBtn("mfBrKill('"+k+"',1)",'橋を壊す')):'');}
function brGun(){var g=S.gun,gd=gunData(),ir=g.ift_result,th=g.th_result,B=hexOfPx(S_LOS.pxB);if(!gd||!ir||ir.type||ir.ci==null||!th||!th.hit||!B||!brAll()[brKey(B)]||g.ammoType!=='HE'||(g.tgtType||gd.thType)==='ve')return '';return brRow(B,ir.dr,ir.ci,gd.gsType==='MTR','HE');}
function brDc(R){var D=DCG;if(!D||!D.th||!D.dr||!R||R.dud)return '';return brRow(D.th,D.dr,iftR(R.fp,7).ci,0,'DC');}
function brOb(k,q){var p=k.split(':'),h={bd:p[0],col:+p[1],row:+p[2]};return brAt(h)?brRow(h,q.orig,q.ci,1,'OBA'):'';}
/* Set DC(A23.71) */
function brSd(k,r){var p=k.split(':'),b=brAt({bd:p[0],col:+p[1],row:+p[2]}),m=/(\d+)KIA/.exec(r||'');if((S_LOS.brX||{})[k])return '<div class="rmNote">橋は壊れた。</div>';if(!b)return '';if(!m)return okBox(true,'橋は壊れない','Final KIA でない時は、橋の上と下の部隊にも効果はない(A23.71)');
  var A=[k],i;for(i=0;i<A.length;i++){var t=brAll()[A[i]];[0,1,2,3,4,5].forEach(function(s){var n=t.sd[s]&&ibG(t.T,s);if(n&&brAt(n)&&A.indexOf(brKey(n))<0)A.push(brKey(n));});}
  return okBox(false,'橋は壊れる: '+m[0],'Final KIA(A23.71)。'+(A.length>1?'続いている橋は、近い順に '+m[1]+' 区画まで':'橋の上と下の物は全部除去'))+it('壊す区画','下のレベルに瓦礫(深い水なら橋がなくなるだけ、B6.331)',A.slice(0,Math.max(1,+m[1])).map(function(q){return obBtn("mfBrKill('"+q+"',1)",esc(mnNm(q)));}).join(''));}
function brMenu(k){var b=brAll()[k];if(!b)return '';var x=!!(S_LOS.brX||{})[k],p=k.split(':'),h='<div class="rmNote">石橋(B6)'+(brOne(k)?'・一車線(SSR、B6.431)':'・2 車線')+'。上へ出入りできるのは道路の辺だけ(B6.4)。上と下は別の Location で、互いに見えない(B6.2)。</div>',B2=function(on,l,v){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfBrKill(\''+k+"',"+v+')">'+l+'</button>';};h+=rdRow('橋',B2(!x,'ある',0)+B2(x,'壊れた',1));
  if(x){BRV=k;if(brVic().length)h+=rdRow('壊れた橋にいた物',rdB('全部除去',"mfRubEl('br')"));}return h;}
/* ---- 部隊のメニュー・移動の小窓 ---- */
function brURow(g,e){if(!e.grp||e.veh||e.gun||!brUn(e))return '';var u=MF_FL.of(e)===-1,b=function(on,l,v){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfBrU(\''+g+"',"+v+')">'+l+'</button>';};return rdRow('<span>橋(B6.1)</span>',b(!u,'上',0)+b(u,'下',1));}
window.mfBrU=function(g,v){var e=enE(g);if(!e)return;try{if(window.nmOppLockSd&&nmOppLockSd()===rdSd(e)){nmOppLockMsg();return;}}catch(x){}try{nmBkSnap('橋の上・下');}catch(x){}MF_FL.put(e,v?-1:0);WLS='';rdSave();try{mfRmRe();}catch(x){}Draw();};
function brBar(M,rh,B){var L=rh&&rh[rh.length-1],P=rh&&rh[rh.length-2];if(!L||M.veh||M.atk||M.gp)return '';if(L.brU)return '<div class="mvH" style="color:#8fd0a8">橋の下(上の部隊とは別の Location、B6.1)</div>';if(!P||!brUn(L)||L.brS||mnK(P)===mnK(L)||brAt(P))return '';return B('⬇ 上でなく橋の下へ','mfBrDn()',0,'入る MF は '+(brCot(brAt(L))*(M.enc?2:1))+'。臨機射撃の前に(B6.4)');}
window.mfBrDn=function(){var M=MF_MVA(),R=S_LOS.route,L=R&&R.hexes[R.hexes.length-1];if(!M||!L||M.atk||L.brU)return;var b=brAt(L);if(!b)return;var c=brCot(b)*(M.enc&&R.hexes.length===2?2:1),d=c-L.cost,t=losCurrentUnitMF()||0;if(t&&MF_MVU()+d>t+1e-9){btToast('MF が足りません(B6.4)');return;}L.cost+=d;L.moveCum+=d;L.cum+=d;R.totalCost+=d;L.brU=1;L.elev=-1;L.onRoad=false;L.roadOk=false;S_LOS.routeError=null;Draw();};
/* ---- 水の障害の辺は Bypass できない(A4.3、24L9-M9) ---- */
function brWatF(T,e){var q=ibEs(T,e),n=0,m=0;for(var t=.15;t<=.851;t+=.05){m++;var i=null;try{i=losTerrainInfoAtGlobal(Math.round(q[0].x+(q[1].x-q[0].x)*t),Math.round(q[0].y+(q[1].y-q[0].y)*t));}catch(x){}if(i&&/^Water|Canal|River/.test(i.name))n++;}return n/m;}
function brWat(T,e){return brWatF(T,e)>=.5;}
/* ---- BV10 SSR5: 運河のボート ---- */
function brCan(h){return btScId()==='BV10'&&!!h&&!brAt(h)&&clTer(brKey(h))==='Water';}
function brBoat(e){return !!(e&&e.grp&&!e.veh&&!e.gun&&!e.rd&&brCan(e));}
window.MF_BOAT=function(){var M=MF_MVA();if(!M||M.veh)return M&&M.veh?'車両は運河に入れません(BV10 SSR5)':'';if(M.gp)return '砲は運河を渡れません(BV10 SSR5)';if(M.sd&&nmSuSide('GER')!==M.sd)return '運河をボートで渡れるのは独軍だけです(BV10 SSR5)';if(M.test||!M.eh||!M.eh.grp)return '';var P={},U=[];try{U=avU(M.eh);}catch(e){}
  var bad=U.filter(function(u){return (u.pp||0)>(u.kind==='smc'?(u.wnd?0:1):3)-(u.cx?1:0);});return bad.length?'運ぶ物が IPC を超えています: '+bad.map(function(u){return u.lbl;}).join('・')+'(BV10 SSR5。SMC は手伝えない)':'';};
function brHz(e){return !!(e&&(e.st&&e.st.hz||brBoat(e)));}
/* 運河で混乱したら除去 */
function brBoatTick(){if(btScId()!=='BV10')return;rdAll().forEach(function(e){if(!brBoat(e))return;var sd=rdSd(e);if(rubOp(sd))return;var U=lkUnits({bd:String(e.boardId),col:e.col,row:e.row,lv:0},sd,0,1).filter(function(u){return u.lk.g===e.grp&&(u.brk||u.x&&u.x.broken);});if(!U.length)return;U.forEach(function(u){rdOwn(e.grp,u.lk.pid).reverse().forEach(function(c){rdDrop(e.grp,c.c);});u.gone=true;});lkSync({lk:1,_bk:1},U);rdSave();btToast('運河で混乱したので除去: '+U.map(function(u){return u.lbl;}).join('・')+'(BV10 SSR5)');});}
/* 撃てない理由(橋の上と下・運河の上) */
function brNo(){var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB),m='';if(a&&b&&brKey(a)===brKey(b)&&brAt(a)&&(a.lv||0)!==(b.lv||0))m='橋の上と下は互いに見えません(B6.2)';else if(a&&brCan(a)&&!(IJ.sh&&/^oba/.test(IJ.sh.k||'')))m='運河のボートからは撃てません(BV10 SSR5)';if(m)btToast(m);return !!m;}
function brNote(){var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB),N=function(x){return '<div class="rmNote" style="color:#8fd0a8">'+x+'</div>';},o='';if(!b||!a||brKey(a)===brKey(b))return '';if(!b.lv&&brAt(b)){var t=crInd()?1:brTm(S_LOS.pxA,b);o+=N(t?'橋の上の目標: '+(crInd()?'間接射撃なので +1(B6.32)':'道路の辺だけを通らないので +1(B6.31)')+'。FFMO なし':'橋の上の目標: 道路に沿って撃つので開豁地と同じ(B6.3)');}else if(b.lv===-1&&brUn(b))o+=N('橋の下の目標(上の部隊には当たらない、B6.1)');if(brCan(b))o+=N('運河のボート: いつも危険移動 −2(BV10 SSR5)');return o;}
/* ---- 長屋の穴(Breach、B23.711) ---- */
function brcK(a,b,lv){var x=[brKey(a),brKey(b)].sort();return x[0]+'|'+x[1]+'|'+(lv||0);}
function brcAt(a,b,lv){return !!(S_LOS.brc||{})[brcK(a,b,lv)];}
window.MF_BRC=function(x,y,fa,fb){if(fa!==fb)return false;return Object.keys(S_LOS.brc||{}).some(function(k){var p=k.split('|');if(+p[2]!==fa)return false;var a=p[0].split(':'),b=p[1].split(':'),q=losColRowToGlobalCanon(a[0],+a[1],+a[2]),r=losColRowToGlobalCanon(b[0],+b[1],+b[2]);return !!(q&&r&&Math.hypot((q.x+r.x)/2-x,(q.y+r.y)/2-y)<LOS_GEO_HEX_H*.36);});};
function brcNb(F){if(!F||F.lv===-1)return [];var T={boardId:String(F.bd),col:F.col,row:F.row},o=[];for(var s=0;s<6;s++){var n=ibG(T,s);if(n&&MF_SSBAR(T,n)&&!brcAt(T,n,F.lv||0)&&MF_FL.max({bd:String(n.boardId),col:n.col,row:n.row})>=(F.lv||0))o.push(n);}return o;}
function brcRow(){var D=DCG;if(!D||D.way!=='place'||D.tgt!=='inf'||!D.from)return '';var L=brcNb(D.from);if(!L.length&&!D.brc)return '';return it('長屋の仕切りを破る(Breach)','1 MF で置き、AFPh に爆発(B23.711)',bt(!D.brc,'しない','mfBrc(null)')+L.map(function(n){var k=brKey(n);return bt(D.brc===k,esc(mnNm(k))+' 側',"mfBrc('"+k+"')");}).join(''),'ij2W');}
window.mfBrc=function(k){DCG.brc=k;DCG.dr=0;DCG.brcD=0;if(k)DCG.th=null;ryDraw();};
function brcHTML(){var D=DCG,p=D.brc.split(':'),n={boardId:p[0],bd:p[0],col:+p[1],row:+p[2]},F=D.from,lv=F.lv||0,X=dcX(),t=cvTem(F),drm=(D.cx?1:0)+dcAdd(),h=hd2('<b class="mgNo">②</b> 長屋の仕切り: '+esc(mnNm(dcHk(F)))+' ⇔ '+esc(mnNm(D.brc))+(lv?'('+MF_FL.nm(lv)+')':''),'PIN でない Good Order の歩兵が、自分の Location の仕切りに置く(B23.711)');
  h+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">30 FP　TEM '+sg(t)+'　DRM '+sg(drm)+'　X# <b style="color:#ffd24a">'+X+'</b></span><span class="rmSub">NMC かそれより強い結果で穴があく</span></span></div>';
  if(!D.dr)return h+it('<b class="mgNo">③</b> 爆発の DR','灰=不発',[2,3,4,5,6,7,8,9,10,11,12].map(function(v){return bt(false,String(v),"mfDcDr('dr',"+v+")",'min-width:30px;'+(v>=X?'color:#8899aa':''));}).join('')+bt(false,'🎲',"mfDcDr('dr',0)"),'ij2W');
  if(D.dr>=X)return h+okBox(false,'不発','原 DR '+D.dr+' ≥ X# '+X+'。効果なし・DC は取り除く(A23.4)');
  var f=D.dr+t+drm,r=cvLook(f,iftR(30,7).ci),ok=/MC|K/.test(r||'');h+=okBox(ok,ok?'穴があく: '+esc(r):'穴はあかない: '+esc(r||'効果なし'),'DR '+D.dr+sg(t+drm)+' = '+f+'(30 FP の列)');
  if(ok)h+=D.brcD||brcAt(F,n,lv)?'<div class="rmNote" style="color:#8fd0a8">穴のカウンターを置いた。この階どうしは、ふつうの建物の中と同じに見えて、動ける。</div>':it('穴のカウンター','同じ階どうしの LOS と移動がふつうの建物と同じになる',obBtn('mfBrcDo()','穴をあける'));
  var H={bd:p[0],col:+p[1],row:+p[2],lv:lv},t2=cvTem(H),o='',c1=iftR(12,7).ci,c2=iftR(6,7).ci;['f','e'].forEach(function(sd){var a=cvHex(H,sd,{raw:D.dr,ci:c1,tem:t2,nt:t2,nc:1,drm:drm,foot:1,key:D,noV:1,uf:function(u){return !u.conc;}}),b=cvHex(H,sd,{raw:D.dr,ci:c2,tem:t2,nt:t2,nc:1,drm:drm,foot:1,key:D,noV:1,uf:function(u){return !!u.conc;}});if(a||b)o+='<div class="ij2Hd"><b>'+esc(mnNm(D.brc))+' の部隊</b><small>同じ DR、地域射撃 12 FP(隠蔽 6 FP)、TEM '+sg(t2)+'</small></div>'+a+b;});
  return h+(o||'<div class="rmNote">'+esc(mnNm(D.brc))+' のこの階に部隊はいない。</div>')+it('','',bt(false,'やり直し','DCG.dr=0;ryDraw()'));}
window.mfBrcDo=function(){var D=DCG,p=D.brc.split(':');try{nmBkSnap('長屋の穴');}catch(e){}(S_LOS.brc=S_LOS.brc||{})[brcK(D.from,{bd:p[0],col:+p[1],row:+p[2]},D.from.lv||0)]=1;D.brcD=1;rubLos();ryDraw();};
function brcMenu(k){var L=Object.keys(S_LOS.brc||{}).filter(function(q){var p=q.split('|');return p[0]===k||p[1]===k;}),p=k.split(':'),T={boardId:p[0],col:+p[1],row:+p[2]},o='';for(var s=0;s<6;s++){var n=null,bar=false;try{n=ibG(T,s);bar=!!n&&MF_SSBAR(T,n);}catch(e){}if(!bar)continue;var mx=Math.min(MF_FL.max({bd:p[0],col:T.col,row:T.row}),MF_FL.max({bd:String(n.boardId),col:n.col,row:n.row}));for(var l=0;l<=mx;l++){var q=brcK(T,n,l),on=L.indexOf(q)>=0;o+='<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfBrcM(\''+q+'\')">'+esc(mnNm(brKey(n)))+' '+MF_FL.nm(l)+'</button>';}}return o?rdRow('長屋の仕切りの穴(Breach)',o):'';}
window.mfBrcM=function(q){var B=S_LOS.brc=S_LOS.brc||{};if(B[q])delete B[q];else B[q]=1;rubLos();try{mfRmRe();}catch(e){}};
function brSvg(lab){return Object.keys(S_LOS.brX||{}).map(function(k){return lab(k,-18,'橋 ✕','#ff8a70');}).join('')+Object.keys(S_LOS.brc||{}).map(function(q){var p=q.split('|');return lab(p[0],-32,'穴→'+mnNm(p[1])+(+p[2]?' '+(+p[2]+1)+'階':''),'#ffd24a');}).join('');}
window.MF_BR={un:brUn,at:brAt,step:brStep,nlv:brNlv,turn:brTurn,gv:brGv,wat:brWat,watf:brWatF,tm:brTmH,lane:brLaneRec,svg:brSvg,brc:brcAt,sync:brSync,all:brAll};
