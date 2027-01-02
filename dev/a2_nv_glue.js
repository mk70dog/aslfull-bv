/* ---------- v650(sample-ui115): 夜戦(E1)その 2 — 夜の移動(隠蔽地形 +1 MF・迷う・Jitter Fire)、ソ連軍の移動の自由、独軍の Cloaking ----------
   S_LOS.nt に足す: atk=攻撃側が攻撃を済ませた, at:{ヘクス:1} 攻撃された所(守る側の端末が読んで消す), ld=指揮官の dr を振った Player Turn, jf={k,sd,cl,h,ok} 守る側の Jitter Fire。
   部隊の st: fm=移動の自由(E1.21), clk=Cloaking(E1.4), ntm={t,r,w,res:'ok'|'st'|'fr',sr,sw,n,jc} この MPh の Movement DR。作り方 dev/a2_build115.py */
var NVA={ASLH:{a:'GER',d:'SOV',cl:{GER:'S',SOV:'L'},ck:10,bal:2,dm:13}},NVS='',NVX={};
function nvC(){return ntOn()?NVA[btScId()]||null:null;}
function nvNat(e){try{return e.grp&&!e.veh&&!e.gun?nmGeList(e.grp).nat||(rdItems(e.grp)[0]||{}).nat:null;}catch(x){return null;}}
function nvH(e){return MF_FL.hOf(e);}
function nvK(h){return ntK(h)+(h.lv?':'+h.lv:'');}
function nvMine(sd){return !syOnl()||sd===nmSuSide(nmMyNatNow());}
function nvGo(x){return !x.broken&&!x.dmy&&!x.berserk&&!x.gone;}
function nvNm(e){return nmGrpLbl(e.grp)+'('+mnNm(ntK(nvH(e)))+')';}
/* Lax / Normal / Stealthy(E1.6〜E1.63、ASLH SSR) */
function nvCls(e){var c=nvC(),I=rdItems(e.grp).map(function(u){return {k:u.kind,x:u.x};}).filter(function(u){return !u.x.dmy;}),n=c&&c.cl[nvNat(e)]||'N';if(!I.length)return 'N';if(I.some(function(u){return u.x.broken||u.x.berserk;}))return 'L';if(n!=='L')return n;var h=nvH(e),L=nmSideList(rdSd(e))||[];return I.some(function(u){return u.k==='mmc';})&&L.some(function(q){return q&&q.grp&&!q.veh&&!q.gun&&!q.off&&nvK(nvH(q))===nvK(h)&&rdItems(q.grp).some(function(u){return u.kind==='smc'&&nvGo(u.x);});})?'N':'L';}
var NVN={L:'Lax',N:'Normal',S:'Stealthy'};
/* ---- Cloaking(E1.4) ---- */
function nvCk(e){return !!(ntOn()&&e&&e.st&&e.st.clk&&e.grp&&!e.veh&&rdItems(e.grp).some(function(u){return u.x.conc||u.x.msk;}));}
function nvCkL(){var c=nvC();return !c?[]:(nmSideList(nmSuSide(c.a))||[]).filter(function(e){return e&&e.grp&&!e.veh&&!e.gun&&rdItems(e.grp).length;});}
/* 始める前か: まだだれも動いていない T1 の最初の側 */
function nvPre(){var c=nvC();return !!c&&(+S.turn.cur||1)===1&&nmSuSide(smPhs(smOrd()))===nmSuSide(c.a)&&nvMine(nmSuSide(c.a))&&nvCkL().every(function(e){return !(e.st||{}).mv&&!(e.st||{}).fired;});}
/* 迷っている時は指揮官の +2 なし(E1.53) */
function nvSt(M){var s=M&&M.eh&&M.eh.st&&M.eh.st.ntm;return s&&s.t===smOrd()?s:null;}
function nvBase(M){var b=0;try{var g=losPrimaryFireGroup(),i=losExtractMFInputsFromSaved(g);b=losComputeEffMFFromInputs(i.troopClass,i.carrier==='mmc'?false:i.leader,i.carrier,i.pp,false,i.smcWounded);}catch(e){console.log('nvBase',e);}return b;}
(function(){var o=window.losCurrentUnitMF;window.losCurrentUnitMF=losCurrentUnitMF=function(){var v=o.apply(this,arguments);try{var M=MF_MVA();if(M&&!M.veh&&M.eh&&ntOn()&&S_LOS.mfEntityType!=='vehicle'){if(nvCk(M.eh))return 6;var s=nvSt(M);if(s&&s.res==='st')return Math.min(v,nvBase(M)||v);}}catch(e){console.log('nvMf',e);}return v;};
  var a=window.MF_NTAV;window.MF_NTAV=function(R,eh){return eh&&nvCk(eh)?R.map(function(r){return Object.assign({},r,{mf:6});}):R;};})();
/* 急速歩の +2 を足せるか(Cloaking は増やせない E1.42、迷うと使えない E1.53) */
window.MF_NTDT=function(){try{var M=MF_MVA();if(!ntOn()||!M||M.veh||!M.eh)return 2;var s=nvSt(M);return nvCk(M.eh)||s&&s.res==='st'?0:2;}catch(e){return 2;}};
/* ---- 隠蔽地形の Location に入る: +1 MF(E1.51) ---- */
window.MF_NTMF=function(t,rd,eh){try{if(!ntOn()||rd)return 0;if(!eh){var M=MF_MVA();eh=M&&!M.veh&&M.eh;}if(eh&&nvCk(eh))return 0;return MF_CON.conT({bd:String(t.boardId!=null?t.boardId:t.bd),col:t.col,row:t.row})?1:0;}catch(e){console.log('nvMF',e);return 0;}};
/* ---- Movement DR がいらない所(E1.531) ---- */
function nvRd(h){if(h.lv)return '';var t=null;try{t=losHexTerrainInfoGlobal({boardId:h.bd,col:h.col,row:h.row,id:mnK(h)});}catch(e){}var n=(t&&t.name)||'',T=clTer(mnK(h))||'';if(/Gully|Stream|River|Canal/.test(n+T))return 'ガリー・小川';if(/Road|Path|Runway/.test(n))return '道路';var a={boardId:h.bd,col:h.col,row:h.row};return advNb(h).some(function(q){try{return !!losRoadHexsideType(a,{boardId:q.bd,col:q.col,row:q.row});}catch(e){return false;}})?'道路':'';}
function nvEx(h,sd){var k=nvK(h)+'|'+JSON.stringify([ntS().st,ntS().nvr])+nvPos();if(NVX.k===k)return NVX.v;var v='';if(ntLit(h))v='照明された所にいる';if(!v&&!h.lv){var r=nvRd(h);if(r)v=r+'の上にいる';else advNb(h).some(function(q){if(ntLit(q)){v='照明された所の隣にいる';return true;}var z=nvRd(q);if(z)v=z+'の隣にいる';return !!z;});}if(!v&&ntSee(h,sd).length)v='既知の敵が見える';NVX={k:k,v:v};return v;}
function nvPos(){return ['f','e'].map(function(s){return (nmSideList(s)||[]).map(function(e){return !e?'':[e.boardId,e.col,e.row,e.hip?1:0,e.st&&e.st.fl||0,e.grp?rdItems(e.grp).map(function(u){return (u.x.conc||u.x.msk||u.x.dmy?1:0)+(u.x.broken?2:0);}).join(''):''].join();}).join(';');}).join('|');}
function nvLast(){var H=S_LOS.route&&S_LOS.route.hexes;return H&&H.length?H[H.length-1]:null;}
function nvAt(M){var L=nvLast();return L?{bd:String(L.boardId),col:L.col,row:L.row,lv:+L.floor||0}:nvH(M.eh);}
function nvOnM(){var M=null;try{M=MF_MVA();}catch(e){}return M&&!M.veh&&!M.test&&!M.ld&&M.eh&&ntOn()&&S_LOS.routeMode&&rdPh()==='mph'&&!rdItems(M.eh.grp).some(function(u){return u.x.berserk;})?M:null;}
/* 迷う方向の隣のヘクス */
function nvTo(h,d){var p=ntMove(ntC(h),d,1),b=null,m=LOS_GEO_HEX_H*.45;advNb(h).forEach(function(q){var c=ntC(q),l=c&&Math.hypot(c.x-p.x,c.y-p.y);if(c&&l<m){m=l;b=q;}});return b;}
/* 迷って進めない訳。mf=1 は MF 切れ */
function nvNo(M){var h=nvAt(M),s=nvSt(M),n=nvTo(h,s.sr);if(!n)return {w:'盤の外へ出る'};if(ntLit(n))return {n:n,w:'照明された所に入る'};var a=ntC(h),b=ntC(n);if(ntSee(h,M.sd).some(function(z){var c=ntC(z.h);return ntDist(b,c)<ntDist(a,c);}))return {n:n,w:'既知の敵に近づく'};
  if(h.lv){n.lv=h.lv;}var c=null;try{c=avCost(h,n,M.eh,M.sd,nvNat(M.eh)||'',[]);}catch(e){console.log('nvNo',e);}if(c&&c.err)return {n:n,w:'入れない('+c.err+')'};var u=MF_MVU(),cap=losCurrentUnitMF()||0;if(c&&c.c!=null&&u+c.c>cap+1e-9)return {n:n,w:'MF が足りない('+c.c+' 必要・残り '+rdNum(cap-u)+')',mf:1};return {n:n,c:c&&c.c};}
function nvKeep(M){nmStOf(M.eh);if(M.orig&&M.orig.st)M.orig.st.ntm=deepCopy(M.eh.st.ntm);}
function nvTi(M,w){var e=M.eh,s=nmStOf(e);s.ti=1;s.noLv='迷って TI: この Player Turn は動けません(E1.53)';ntLog(nvNm(e)+': '+w+' ので動けず TI(E1.53)');NVS=1;mfMvEnd();NVS='';s.mv=1;rdSave();btToast('迷ったが'+w+'ので、ここで TI(E1.53)');}
function nvGoStep(M){var q=nvNo(M);if(!q.n||q.w)return;var g=ntC(q.n),L=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,L),el=document.querySelector('[onclick*="LosMapClick"]');if(!el)return;var r=el.getBoundingClientRect(),n=rdLen();S_LOS._routeLastTapKey=null;NVS=1;try{LosMapClick({currentTarget:el,clientX:r.left+d.x/L.totalW*r.width,clientY:r.top+d.y/L.totalH*r.height,preventDefault:function(){},stopPropagation:function(){}});}finally{NVS='';}
  M=nvOnM();if(!M)return;if(rdLen()<=n&&!M.atk&&!M.mn){nvTi(M,(S_LOS.routeError||'入れない')+' ');return;}nvAft(M);}
/* 1 歩のあと: 友軍に出会った(E1.532)・次へ進めない */
function nvAft(M){var s=nvSt(M);if(!s||s.res!=='st')return;var h=nvAt(M),k=nvK(h);if((nmSideList(M.sd)||[]).some(function(e){return e&&e!==M.eh&&!e.off&&(e.grp&&!e.veh&&!e.gun?nvK(nvH(e))===k&&rdItems(e.grp).some(function(u){return nvGo(u.x);}):false);})){s.res='fr';nvKeep(M);rdSave();btToast('友軍に出会ったので、残りの MF は自由に使えます(E1.532)');Draw();return;}Draw();}
/* ---- DR ---- */
window.mfNv=function(a,x,y){var c=nvC(),n=c&&ntS(),M=nvOnM();
  if(a==='mv'){if(!M||nvSt(M)||nvEx(nvAt(M),M.sd))return;var r=x||ryRoll(0),w=y||ryRoll(0),k=nvCls(M.eh),st=r===6&&(k==='L'||w>=(k==='N'?3:5));nmStOf(M.eh).ntm={t:smOrd(),r:r,w:w,res:st?'sd':'ok',n:rdLen(),k:k};nvKeep(M);ntLog(nvNm(M.eh)+' Movement DR '+r+'・'+w+'('+NVN[k]+'): '+(st?'迷う':'ふつうに動ける')+'(E1.53)');rdSave();Draw();btToast(st?'赤 6: 迷います。Straying DR を振ってください':'ふつうに動けます');return;}
  if(a==='st'){var s=M&&nvSt(M);if(!s||s.res!=='sd')return;var r=x||ryRoll(0),w=y||ryRoll(0);s.sr=r;s.sw=w;s.res='st';nvKeep(M);ntLog(nvNm(M.eh)+' Straying DR '+r+'・'+w+': 方向 '+r+'(E1.53)');if(r===w&&n.ga&&nvJit(M,r+w))return;nvBegin(M);return;}
  if(a==='go'){var s=M&&nvSt(M);if(s&&s.res==='st'&&!s.jc&&!M.atk)nvGoStep(M);return;}
  if(a==='jc'){var s=M&&nvSt(M);if(!s||!s.jc)return;nvJf(M,s.jc[x],s.sr+s.sw);delete s.jc;nvKeep(M);nvBegin(M);return;}
  if(a==='fm'){var e=rdAll().filter(function(q){return q&&q.grp===x;})[0];if(!e)return;var z=nmStOf(e);if(z.fm)delete z.fm;else z.fm=1;rdSave();ntDraw();Draw();return;}
  if(a==='atk'){n.atk=n.atk?0:1;ntSave();return;}
  if(a==='ld'){var L=nvLd();if(!L||L.w)return;var d=x||ryRoll(0);n.ld=smOrd();var ok=d<L.elr,t=[];if(ok)nvWith(L.e).forEach(function(e){nmStOf(e).fm=1;t.push(nvNm(e));});n.lt=L.lbl+' dr '+d+(ok?' < ':' ≥ ')+'ELR '+L.elr+': '+(ok?'動ける('+t.join('・')+')':'まだ動けない');ntLog('移動の自由 '+n.lt+'(E1.21)');ntSave();rdSave();return;}
  if(a==='ck'){if(!nvPre())return;try{nmBkSnap('Cloaking にする前');}catch(e){}nvCkL().forEach(function(e){rdItems(e.grp).forEach(function(u){u.x.conc=true;});try{nmGeSync(e.grp);}catch(z){}nmStOf(e).clk=1;});rdSave();ntSave();btToast('独軍の歩兵 '+nvCkL().length+' スタックを Cloaking にしました(E1.41)');return;}
  if(a==='ck1'){var e=rdAll().filter(function(q){return q&&q.grp===x;})[0];if(!e)return;var z=nmStOf(e);if(z.clk)delete z.clk;else{z.clk=1;rdItems(e.grp).forEach(function(u){u.x.conc=true;});try{nmGeSync(e.grp);}catch(q){}}rdSave();ntSave();return;}
  if(a==='dm'){if(!nvPre())return;nvDm(c.a);}};
function nvDm(nat){if(syOnl()&&window.mfDmy){mfNt('close');mfDmy();return;}var k=nmGeFreeSlot();if(!k){btToast('編成の空きがありません');return;}var g=nmGeSaved(k,nat);if(!g)return;g.pickerNat=nat;g.pickerItems=[{kind:'dmy',label:'ダミー',nat:nat,pid:1,conc:true,dmy:1}];g.sw=[];g.swOwner={};g.latw=[];mfNt('close');try{nmSuOpen(nat);nmSuPlace(k);btToast('置いたら、夜戦の札で Cloaking にしてください');}catch(e){console.log('nvDm',e);}}
/* 迷う動きの始まり。1 ヘクスも動けなければ TI */
function nvBegin(M){var s=nvSt(M);if(s.jc){rdSave();Draw();return;}var q=nvNo(M);if(q.w){nvTi(M,q.w);return;}rdSave();Draw();btToast('方向 '+s.sr+' へ迷います: 次は '+mnNm(ntK(q.n)));}
/* ---- Jitter Fire(E1.55) ---- */
function nvJit(M,d){var k=nvCls(M.eh),ck=nvCk(M.eh);if(d>=8){if(d===8&&(ck||k!=='L')||d===10&&(ck||k==='S'))return false;var z=nvFire(M.eh,'準備',d,M.sd);NVS=1;nmStOf(M.eh).ntm.res='x';nvKeep(M);mfMvEnd();NVS='';nmStOf(M.eh).mv=1;rdSave();btToast('Jitter Fire: 動いている部隊が撃った。移動はここで終わり(E1.55)'+(z?'。'+z:''));return true;}
  var h=ntC(nvAt(M)),o={},m=1e9;(nmSideList(lkOpp(M.sd))||[]).forEach(function(e){if(!e||e.off||e.hip||e.rd||e.wiped||!e.grp||e.veh||e.gun)return;if(!rdItems(e.grp).some(function(u){return u.x.msk||nvGo(u.x);}))return;var q=nvH(e),l=ntDist(h,ntC(q));if(l<m){m=l;o={};}if(l===m)o[nvK(q)]=1;});var K=Object.keys(o);if(!K.length)return false;if(K.length===1){nvJf(M,K[0],d);return false;}var s=nvSt(M);s.jc=K;nvKeep(M);return false;}
function nvJf(M,k,d){ntS().jf={k:k,sd:lkOpp(M.sd),d:d,h:nvK(nvAt(M)),id:smOrd()+'-'+Date.now()};ntLog('Jitter Fire '+d+': いちばん近い '+mnNm(k.split(':').slice(0,3).join(':'))+' の部隊を調べる(E1.55)');ntSave();nvJfDo();}
/* 守る側(オンラインでは持ち主の端末)で結果を付ける */
function nvJfDo(){var j=ntS().jf;if(!j||j.ok||!nvMine(j.sd))return;j.ok=1;var m=j.h.split(':'),mc=ntC({bd:m[0],col:+m[1],row:+m[2]}),T=[];(nmSideList(j.sd)||[]).slice().forEach(function(e){if(!e||e.off||e.hip||!e.grp||e.veh||e.gun||nvK(nvH(e))!==j.k)return;var I=rdItems(e.grp);if(I.every(function(u){return u.x.dmy;}))return;var k=nvCls(e),st=nmStOf(e);if(j.d===4&&k==='S'||j.d===6&&k!=='L')return;if(st.fired==='防御')return;if(!I.some(function(u){return nvGo(u.x)&&(u.kind==='mmc'||(nmGeCarHTML?nvMg(e):0));}))return;if(st.fired==='臨機'){var c=ntC(nvH(e));if(ntSee(nvH(e),j.sd).some(function(z){return z.r<ntDist(c,mc);}))return;}T.push(nvNm(e)+(nvFire(e,st.fired==='臨機'?'防御':'臨機',j.d,j.sd)||''));});
  ntLog('Jitter Fire: '+(T.length?T.join('・')+' が撃った':'撃てる部隊なし')+'(E1.551)');ntSave();rdSave();setTimeout(function(){btToast(T.length?'Jitter Fire: '+T.join('・')+'(E1.55)':'Jitter Fire: 撃てる部隊なし(E1.551)');},700);}
function nvMg(e){try{return ((nmGeSaved(e.grp)||{}).sw||[]).some(function(s){return /mg/i.test(s);});}catch(x){return false;}}
/* 撃った印・Gunflash・隠蔽を失う・故障と狙撃兵のための DR(E1.552) */
function nvFire(e,mk,d,sd){nmStOf(e).fired=mk;ntS().gf[ntK(nvH(e))]=smOrd();var r=ryRoll(0),w=ryRoll(0),t=' IFT DR '+(r+w)+'(赤 '+r+')';try{MF_CON.off(e);}catch(x){console.log('nvFire',x);}if(r+w>=12&&nvMg(e))t+=': MG は故障(手で)';var sn=null;try{var z=S.sniper.san,a=nmNatAxis(nvNat(e));sn=a?z.allied:z.axis;}catch(x){}if(sn!=null&&r+w===sn)t+=': 敵の SAN '+sn+' → 狙撃兵の判定へ';if(nvMg(e))t+='。MG の ROF 以下なら MG はもう一度撃てる';ntLog(nvNm(e)+' Jitter Fire'+t);return t;}
/* ---- 移動の自由(E1.21) ---- */
function nvDef(e){var c=nvC();return !!(c&&e&&e.grp&&!e.veh&&!e.gun&&nvNat(e)===c.d);}
function nvNoGo(e){if(!nvDef(e)||nmStOf(e).fm)return '';if(!e.off&&ntSee(nvH(e),rdSd(e)).length){nmStOf(e).fm=1;return '';}return 'No Move: まだ動けません。敵に攻撃されるか、既知の敵を見るか、指揮官の dr(左上の夜戦の札)が必要です(E1.21)';}
function nvWith(e){var k=nvK(nvH(e));return (nmSideList(rdSd(e))||[]).filter(function(q){return q&&q.grp&&!q.veh&&!q.gun&&!q.off&&nvK(nvH(q))===k;});}
function nvLd(){var c=nvC();if(!c)return null;var b=null,n=ntS();(nmSideList(nmSuSide(c.d))||[]).forEach(function(e){if(!e||!e.grp||e.off||e.veh||e.gun)return;rdItems(e.grp).forEach(function(u){var m=/^(\d+)-(\d+|\+\d+)$/.exec(u.lbl||u.x.label||'');if(u.kind!=='smc'||!m||u.x.dmy)return;var v=(m[2][0]==='+'?-m[2].slice(1):+m[2])*100+ +m[1];if(!b||v>b.v)b={v:v,e:e,x:u.x,lbl:u.lbl||u.x.label};});});if(!b)return null;b.elr=((curScen().f||{})[c.d]||{}).elr||3;
  b.w=!n.atk?'独軍が攻撃を済ませてから':nmStOf(b.e).fm?'もう動ける':!nvGo(b.x)?'いちばん良い指揮官が Good Order でない':rdPh()!=='mph'||nmSuSide(smPhs(smOrd()))!==rdSd(b.e)?'自分の MPh に 1 回':n.ld===smOrd()?'この MPh はもう振った':'';return b;}
function nvTick(){var c=nvC();if(!c)return;var n=ntS(),D=nmSuSide(c.d);if(n.jf&&!n.jf.ok)setTimeout(nvJfDo,0);if(!nvMine(D))return;var s=nvPos()+JSON.stringify([n.st,n.nvr,n.at||0])+smOrd();if(NVX.s===s||!btGraphReady())return;NVX.s=s;var t=[],ch=0;(nmSideList(D)||[]).forEach(function(e){if(!nvDef(e)||e.off||nmStOf(e).fm)return;var h=nvH(e),a=n.at&&n.at[nvK(h)];if(a||ntSee(h,D).length){e.st.fm=1;ch=1;if(!e.hip||!syOnl())t.push(nvNm(e)+(a?' 攻撃された':' 敵を見た'));}});
  if(n.at&&Object.keys(n.at).length){n.at={};ch=1;}if(ch){if(t.length)ntLog('移動の自由: '+t.join('・')+'(E1.21)');setTimeout(function(){rdSave();try{if(syOnl()){nmAsKick();MF_ON.push();}}catch(e){}Draw();if(t.length)btToast('動けるようになった: '+t.join('・')+'(E1.21)');},0);}}
/* 射撃のあと(MF_NTS から) */
window.MF_NTA=function(a,b){try{var c=nvC();if(!c)return;var n=ntS(),A=nmSuSide(c.a),D=nmSuSide(c.d);if(lkUnits(a,A).length&&rdSd&&(nmSideList(D)||[]).length){var h={bd:b.bd,col:b.col,row:b.row,lv:b.lv||0};if(lkUnits(h,D).length){n.atk=1;n.at=n.at||{};n.at[nvK(h)]=1;}}}catch(e){console.log('nvA',e);}};
/* ---- 移動パネル ---- */
function nvBar(M,rh,B){var c=nvC();if(!c||M.veh||M.ld)return '';var h='',ck=nvCk(M.eh),s=nvSt(M),on=nvOnM();if(ck)h+='<div class="mvH" style="color:#ffe08a">Cloaking: 中身にかかわらず 6 MF。コストは昼と同じ(E1.42)</div>';else h+='<div class="mvH">夜: 隠蔽地形に入るたび +1 MF(道路で入る時は除く、E1.51)</div>';if(!on)return h;
  if(M.atk)return h;if(!s){var w=nvEx(nvAt(M),M.sd);return h+(w?'<div class="mvH">'+esc(w)+'ので Movement DR はまだいらない(E1.531)</div>':'<div class="mvH" style="color:#ffb347">次のヘクスへ動く前に Movement DR('+NVN[nvCls(M.eh)]+': 赤 6'+{L:'',N:'・白 3 以上',S:'・白 5 以上'}[nvCls(M.eh)]+'で迷う、E1.53)</div>'+B('🎲 Movement DR','mfNv(\'mv\')',1));}
  if(s.res==='ok')return h+'<div class="mvH">Movement DR '+s.r+'・'+s.w+': ふつうに動ける</div>';if(s.res==='fr')return h+'<div class="mvH">友軍に出会った: 自由に動ける(E1.532)</div>';
  if(s.res==='sd')return h+'<div class="mvH" style="color:#ff8a65">Movement DR 6・'+s.w+': 迷う(E1.53)</div>'+B('🎲 Straying DR','mfNv(\'st\')',1);
  if(s.jc)return h+'<div class="mvH" style="color:#ff8a65">Jitter Fire: 同じ近さ。撃つ敵のヘクスを選ぶ(攻撃側が選ぶ、E1.551)</div>'+s.jc.map(function(k,i){return B(esc(mnNm(k.split(':').slice(0,3).join(':'))),'mfNv(\'jc\','+i+')');}).join('');
  if(s.res==='st'){var q=nvNo(M);return h+'<div class="mvH" style="color:#ff8a65">迷っている: 方向 '+s.sr+'。MF がなくなるまで進む(E1.53)</div>'+(q.w?'<div class="mvH">'+esc(q.w)+(q.mf?': ここまで':': ここで止まると TI')+'</div>':B('→ '+esc(mnNm(ntK(q.n)))+' へ','mfNv(\'go\')',1,'迷う方向の次のヘクス'));}return h;}
window.MF_NTBAR=function(M,rh,B){try{return nvBar(M,rh,B);}catch(e){console.log('nvBar',e);return '';}};
(function(){
  var C0=window.LosMapClick;window.LosMapClick=LosMapClick=function(ev){var M=!NVS&&!window.MF_PROBE&&nvC()&&nvOnM();if(M&&!M.atk&&S_LOS.route){var H=null;try{H=losHexAtClient(ev.clientX,ev.clientY);}catch(e){}if(H){var h=nvAt(M),K={boardId:String(H.boardId),col:H.col,row:H.row},s=nvSt(M);if(ntK(K)!==ntK(h)&&!(S_LOS.route.hexes||[]).some(function(q){return ntK(q)===ntK(K);})){if(s&&/^(sd|st)$/.test(s.res)){btToast(s.res==='sd'?'先に Straying DR を振ってください(E1.53)':'迷っています。「→」のボタンで進みます(E1.53)');return;}
      if(!s){if(!nvEx(h,M.sd)){btToast('先に Movement DR を振ってください(E1.53)');return;}if(!advNb(h).some(function(q){return ntK(q)===ntK(K);})){btToast('夜は 1 ヘクスずつ進めてください(途中で Movement DR がいることがある、E1.531)');return;}}}
      else if(s&&/^(sd|st)$/.test(s.res)){btToast('迷っているので戻れません(E1.53)');return;}}}
    return C0.apply(this,arguments);};
  var U0=window.mfMvUndo1;window.mfMvUndo1=function(){var M=nvC()&&nvOnM(),s=M&&nvSt(M);if(s&&(/^(sd|st)$/.test(s.res)||rdLen()<=s.n)){btToast(/^(sd|st)$/.test(s.res)?'迷っているので戻れません(E1.53)':'Movement DR を振った所より前へは戻れません');return;}return U0.apply(this,arguments);};
  var X0=window.mfMvCancel;window.mfMvCancel=function(){var M=nvC()&&nvOnM(),s=M&&nvSt(M);if(s&&/^(sd|st)$/.test(s.res)){btToast('迷っているので取り消せません(E1.53)');return;}return X0.apply(this,arguments);};
  var E0=window.mfMvEnd;window.mfMvEnd=function(){var M=!NVS&&nvC()&&nvOnM(),s=M&&nvSt(M);if(s&&s.res==='sd'){btToast('先に Straying DR を振ってください(E1.53)');return;}if(s&&s.res==='st'&&!M.atk){if(s.jc){btToast('Jitter Fire の敵を選んでください');return;}var q=nvNo(M);if(!q.w){btToast('迷っている間は、MF がなくなるまで進みます(E1.53)');return;}if(!q.mf){nvTi(M,q.w);return;}}return E0.apply(this,arguments);};
  ['mfIbGo','mfIbOpen','ASLFULL_ROUTE_STAIR'].forEach(function(k){var o=window[k];if(!o)return;window[k]=function(){var M=nvC()&&nvOnM(),s=M&&nvSt(M);if(s&&/^(sd|st)$/.test(s.res)){btToast('迷っている間は、迷う方向へ進むだけです(E1.53)');return;}if(M&&!s&&k!=='ASLFULL_ROUTE_STAIR'&&!nvEx(nvAt(M),M.sd)){btToast('先に Movement DR を振ってください(E1.53)');return;}return o.apply(this,arguments);};});
  var S0=window.mfMvStart;window.mfMvStart=function(sd,eh){if(eh&&!eh.veh){var w='';try{w=nvNoGo(eh);}catch(e){console.log('nvNoGo',e);}if(w){btToast(w);return;}}return S0.apply(this,arguments);};
  var W0=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=W0.apply(this,arguments);try{var c=nvC();if(!c)return h;var v=-(S_LOS.viewRot||0),o={},tg=function(L,f,t,bg,col,up){L.forEach(function(e){if(!e||e.off||!e.grp||e.veh||e.gun||!f(e))return;var k=ntK(nvH(e))+t;if(o[k])return;o[k]=1;var g=ntC(nvH(e));if(!g)return;var p=losCanonicalToDisplay(g.x,g.y,dl),w=t.length*6.6+8;h+='<g class="nvT" pointer-events="none" transform="rotate('+v+' '+p.x+' '+p.y+')"><rect x="'+(p.x-w/2)+'" y="'+(p.y+(up?-37:24))+'" width="'+w+'" height="14" rx="4" fill="'+bg+'" stroke="#fff" stroke-width="1.5"/><text x="'+p.x+'" y="'+(p.y+(up?-26:35))+'" text-anchor="middle" font-size="10.5" font-weight="900" fill="'+col+'">'+t+'</text></g>';});};
    var D=nmSuSide(c.d);if(nvMine(D))tg(nmSideList(D)||[],function(e){return !(e.st||{}).fm&&!rdItems(e.grp).every(function(u){return u.x.broken;});},'No Move','#7a1f1f','#fff');tg(nmSideList(nmSuSide(c.a))||[],nvCk,'Cloak','#1f3a5a','#cfe6ff',1);}catch(e){console.log('nvSvg',e);}return h;};
  var D0=window.Draw;window.Draw=Draw=function(){var x=D0.apply(this,arguments);try{nvTick();}catch(e){console.log('nvTick',e);}return x;};
})();
/* ---- 夜戦の札の中 ---- */
function nvB(t,a,x,go,y){return sxB(t,'mfNv(\''+a+'\''+(x==null?'':','+(typeof x==='string'?'\''+x+'\'':x))+(y==null?'':','+y)+')',0,go);}
function nvHtml(){var c=nvC(),h='',n=c&&ntS(),T=function(t){return '<div style="font-weight:700;color:#ffe08a;margin-top:8px">'+t+'</div>';};if(!c)return '';
  if(nvMine(nmSuSide(c.d))){var L=nvLd(),A=(nmSideList(nmSuSide(c.d))||[]).filter(function(e){return nvDef(e)&&!e.off;}),N=A.filter(function(e){return !nmStOf(e).fm;});h+=T('ソ連軍の移動の自由(E1.21)')+sxP('攻撃された(OBA・狙撃兵は除く)か、既知の敵を見た部隊だけが動け、突撃できます。自動で調べます。動けない: '+N.length+' / '+A.length);
    h+='<div class="sxR"><span>独軍が攻撃を済ませた(白兵戦は手で)</span>'+nvB(n.atk?'✓ 済み':'まだ','atk')+'</div>';if(L)h+='<div class="sxR"><span>'+esc(L.lbl)+' の dr < ELR '+L.elr+(L.w?' <small style="color:#8899aa">'+esc(L.w)+'</small>':'')+'</span>'+(L.w?'':nvB('🎲 dr','ld',null,1))+'</div>'+(L.w?'':'<div class="sxR sxW">'+[1,2,3,4,5,6].map(function(v){return nvB(String(v),'ld',v);}).join('')+'</div>');if(n.lt)h+=sxP(esc(n.lt));
    if(N.length)h+='<div class="sxR sxW"><span>手で動けるようにする</span>'+N.slice(0,13).map(function(e){return nvB(esc(nvNm(e)),'fm',e.grp);}).join('')+'</div>';}
  if(nvMine(nmSuSide(c.a))){var K=nvCkL(),Q=K.filter(nvCk);h+=T('独軍の Cloaking(E1.4)')+sxP('いま '+Q.length+' 個(始めは '+c.ck+' 個まで、バランスを使うと '+(c.ck+c.bal)+' 個まで。ダミーを含む)。6 MF で、隠蔽地形の +1 はなし。隠蔽を失うとなくなり、戻りません。'+(Q.length>c.ck+c.bal?'<b style="color:#ff8a70">多すぎます。</b>':''));if(nvPre())h+='<div class="sxR sxW">'+nvB('独軍の歩兵を全部 Cloaking にする','ck',null,1)+nvB('ダミーを作る','dm')+'</div>';if(K.length)h+='<div class="sxR sxW"><span>手で直す</span>'+K.map(function(e){return nvB((nvCk(e)?'✓ ':'')+esc(nvNm(e)),'ck1',e.grp);}).join('')+'</div>';}
  return h;}
window.MF_NV={cls:nvCls,ck:nvCk,ex:nvEx,no:nvNo,to:nvTo,st:nvSt,at:nvAt,go:nvNoGo,ld:nvLd,c:nvC,due:function(){return nvPre()&&nvCkL().length&&nvCkL().some(function(e){return !nvCk(e);});}};
