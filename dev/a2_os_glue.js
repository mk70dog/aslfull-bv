/* ---------- v628(sample-ui93): スタック超過(A5.1〜A5.5・D2.14)と、CH を受ける部隊の無作為(C3.74) ----------
   人員: 分隊 3 個(HS・乗員 ½、砲を動かす乗員/HS は 1、SMC 5 人で ½)まで。車両: 1 台まで(A5.2)。乗車中・捕虜は数えない。
   攻撃 +1(人員と車両の超過の合計、A5.12)、人員への攻撃 −1(人員の超過、A5.131。MPh は動いている部隊だけ、A5.13)。作り方 dev/a2_build93.py */
function osHalf(x){var l=String(x.lbl||x.label||''),D=null;try{D=((UNITS[x.nat]||{}).mmc||[]).filter(function(u){return u.lbl===l;})[0];}catch(e){}return !!(D&&D.hs)||/\(HS\)|Crew|crew|乗員/.test(l);}
function osFru(U,guns){var sq=0,hf=0,sm=0;U.forEach(function(x){if(x.kind==='smc')sm++;else if(x.kind==='mmc'){if(osHalf(x))hf++;else sq++;}});var g=Math.min(hf,guns||0);return sq+g+(hf-g)*0.5+(sm>=5?Math.floor(sm/5)*0.5:0);}
function osFoot(h,sd,xg){return lkUnits(h,sd).filter(function(u){return u.lk.g!==xg&&rfCl(u.lk.g)==='f';});}
function osGuns(h,sd){if(h.lv)return 0;try{return nmAllAt({boardId:h.bd,col:h.col,row:h.row},sd).filter(function(e){return e.gun&&!e.off;}).length;}catch(e){return 0;}}
function osP(h,sd,U,xg){if(!h||!sd)return 0;return Math.max(0,Math.ceil(osFru(osFoot(h,sd,xg).concat(U||[]),osGuns(h,sd))-3));}
function osV(h,sd){return h&&sd?Math.max(0,lkVehs(h,sd).filter(function(e){return !(e.st&&e.st.wk);}).length-1):0;}
function osT(h,sd){var n=osP(h,sd);if(!n)return 0;if(S.turn&&S.turn.phase==='mph'){var m=false;try{m=lkGrps(h,sd).some(function(e){return !e.rd&&wlMov(e);});}catch(e){}if(!m)return 0;}return n;}
/* 射撃パネル: 撃つ側(a)・目標(t) */
window.MF_OSX=function(w){try{if(!IJ.open)return 0;if(w==='t'){var T=rfB();return T&&!IJ.terrOnly?osT(T.h,T.sd):0;}var a=hexOfPx(S_LOS.pxA),st=a&&grpStack(a);return st?osP(a,nmSuSide(st.nat))+osV(a,nmSuSide(st.nat)):0;}catch(e){console.log('MF_OSX',e);return 0;}};
window.MF_OSD=function(d){d.osA=MF_OSX('a');d.osT=MF_OSX('t');};
window.MF_OSG=function(d,p){return window.MF_IJ&&MF_IJ.open?(d.osA||0)-(p?d.osT||0:0):0;};
window.MF_OSROW=function(d,p){var a=d.osA||0,t=p?d.osT||0:0;return a||t?'<div class="rmNote" style="color:#ffcc66">スタック超過: '+(a?'撃つ側 +'+a+'(A5.12)':'')+(a&&t?'・':'')+(t?'目標の人員 −'+t+'(A5.131)':'')+' を入れました</div>':'';};
window.MF_OSR=function(rs){return rs.osM!=null?rs.osM:Math.min(3,MF_OSX('t'));};
/* 白兵戦: A の側・D の側 */
function osCc(L){var u=L&&L.filter(function(x){return x.lk;})[0];return u?{a:osP(u.lk.h,u.lk.sd)+osV(u.lk.h,u.lk.sd),d:L.every(function(x){return x.rd;})?0:osP(u.lk.h,u.lk.sd)}:{a:0,d:0};}
function osCcK(s,k){return {a:osCc(k.a.map(ccU).filter(Boolean)).a,d:osCc(k.t.map(ccU).filter(Boolean)).d};}
/* 移動: 入る Location の超過 1 につき +1MF/MP(A5.11)。M の部隊も数える */
function osMvU(M){return M&&M.eh&&M.eh.grp&&!M.veh?(nmGeList(M.eh.grp).items||[]).filter(function(x){return x.kind==='mmc'||x.kind==='smc';}):[];}
window.MF_OVF=function(bd,col,row,lv,veh){try{var M=MF_MVA();if(!M||!M.eh)return 0;var h={bd:String(bd),col:col,row:row,lv:lv||0},sd=M.sd||(nmSideList('f').indexOf(M.eh)>=0?'f':'e');return veh?osP(h,sd):osP(h,sd,osMvU(M),M.eh.grp);}catch(e){console.log('MF_OVF',e);return 0;}};
/* 車両のいるヘクス: 車両 1 台ごとに MP(D2.14、国籍を問わない) */
window.MF_VIN=function(bd,col,row){try{var M=MF_MVA();if(!M||!M.eh)return 0;return rdAll().filter(function(e){return e.veh&&e!==M.eh&&!e.hip&&!e.off&&!(e.st&&e.st.wk)&&String(e.boardId)===String(bd)&&e.col===col&&e.row===row&&!/motorcycle|オートバイ/i.test((rdV(e)||{}).type||'');}).length;}catch(e){return 0;}};
/* 潰走 */
window.MF_OVRT=function(n,lv){try{var k=RT&&RT.on&&RT.lk;if(!k||!k.B||!k.B.length)return 0;var U=k.B.filter(function(u){return !u.gone;}),h={bd:String(n.bd),col:n.col,row:n.row,lv:lv||0};if(rtKey(h)===rtKey(RT.h0))return 0;return osP(h,k.sd,U);}catch(e){return 0;}};
(function(){var oF=window.ASLFULL_FORT_STEP;window.ASLFULL_FORT_STEP=function(last,bd,col,row,cost){var fx=oF.apply(this,arguments)||{cost:null};try{if(!fx.driftCross){var n=MF_OVF(bd,col,row,last&&last.floor||0,false);if(n){fx.cost=(fx.cost!=null?fx.cost:cost)+n;fx.ovF=n;}}}catch(e){}return fx;};
  var oA=window.ASLFULL_FORT_AFTER;window.ASLFULL_FORT_AFTER=function(hex,fx){oA.apply(this,arguments);if(hex&&fx&&fx.ovF){hex.ovF=fx.ovF;setTimeout(function(){btToast('スタック超過の Location に入るので +'+fx.ovF+' MF(A5.11)');},0);}};})();
/* ---- CH: 同じ Location の部隊から無作為に 1 つ(同じ目なら全部)。ほかはふつうの命中(C3.74) ---- */
function osK(u){return String(u.lk.g).replace(/^相手/,'')+'/'+u.lk.pid;}
window.mfOsCh=function(k){var th=S.gun.th_result,T=rfB();if(!th||!T)return;var U=osFoot(T.h,T.sd),M=IJ.chS&&IJ.chS.th===th?IJ.chS:null;if(!k||!M){M=IJ.chS={th:th,z:{},on:{}};if(!k)U.forEach(function(u){M.z[osK(u)]=mfDie();});var mx=Math.max.apply(null,U.map(function(u){return M.z[osK(u)]||0;}));if(!k)U.forEach(function(u){if(M.z[osK(u)]===mx)M.on[osK(u)]=1;});}if(k){M.z={};M.on[k]=!M.on[k];}mfIjDraw();};
function osCh(T,U,O,ci,raw,ht){var th=S.gun.th_result,M=IJ.chS&&IJ.chS.th===th?IJ.chS:null,any=M&&U.some(function(u){return M.on[osK(u)];}),h=it('CH を受ける部隊(C3.74)','無作為: 部隊ごとに dr、一番大きい目(同じなら全部)。ほかはふつうの命中',bt(false,'🎲 '+(any?'振り直す':'振る'),'mfOsCh()')+U.map(function(u){var k=osK(u);return bt(!!(M&&M.on[k]),esc(u.lbl)+(M&&M.z[k]?' '+M.z[k]:''),"mfOsCh('"+k+"')");}).join(''),'ij2W'+(any?'':' mcNeed'));if(!any)return h;
  [[U.filter(function(u){return M.on[osK(u)];}),1],[U.filter(function(u){return !M.on[osK(u)];}),0]].forEach(function(z){if(!z[0].length)return;var d=(z[1]?O.drm:O.drmN)('f',null,undefined),c=z[1]?ci:O.ciN,m=raw+d,r=c<0?'-':IFT[Math.max(0,Math.min(15,m))][c],k=iftKind(r);h+=it((z[1]?'CH':'ふつうの命中')+': <b style="color:#ffd24a">'+(k?k.t:'効果なし')+'</b>',z[0].map(function(u){return esc(u.lbl);}).join('・')+'　DR '+raw+(d?sg(d):'')+'='+m+(ht?'　'+esc(ht):''),rfBtn(r,c,{cl:'f',v:null,pk:z[0].map(osK)}),'ij2W');});return h;}
function osCiN(gd,g){var a=(gd.ammo||[]).filter(function(x){return x.type===g.ammoType;})[0]||gd.ammo[0],ar=(g.tgtType||gd.thType)==='area',f=/^(AP|APCR|APDS)$/.test(a.type)&&!ar?apVsInfFP(a.type,gd):a.type==='HEAT'?(ar?Math.ceil(gunHeatFp(gd)/2):gunHeatFp(gd)):ar?a.attFp||0:a.ittFp||0;return iftR(f,7).ci;}
window.MF_OSTT={fru:osFru,p:osP,v:osV,t:osT,ci:osCiN};
