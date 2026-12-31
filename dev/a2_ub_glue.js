/* ---------- v637(sample-ui102): 車両の細かいルール — 底への命中(D4.3)・赤い CS#(D5.7)・林+ガリーの MP(B19.4)・BV130 の Motion(SSR4) ----------
   作り方 dev/a2_build102.py */
var UBC=null;
/* 赤い CS#: カウンターの裏の色はデータにないので、車種ごとに覚える(この端末) */
function rcAll(){if(!UBC)try{UBC=JSON.parse(localStorage.getItem('aslfull_rcs')||'{}')||{};}catch(e){UBC={};}return UBC;}
function rcs(id){if(id&&typeof id==='object')id=id.veh;return !!(id&&rcAll()[id]);}
window.mfRcs=function(id,v){var a=rcAll();if(v)a[id]=1;else delete a[id];try{localStorage.setItem('aslfull_rcs',JSON.stringify(a));}catch(e){}try{mfRmRe();}catch(e){}Draw();btToast((nmAfv(id)||{}).lbl+': CS# は'+(v?'赤。撃破した時、炎上を見る DR に −1(D5.7)':'黒'));};
function rcRow(e){if(!e||!e.veh||nmStOf(e).wk)return '';var v=rdV(e);if(!v||v.unarmored||!v.afFront)return '';var r=rcs(e),b=function(on,l,x){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfRcs(\''+e.veh+"',"+x+')">'+l+'</button>';};return rdRow('<span style="display:block;min-width:0">CS# の色(D5.7)<br><small style="color:#8899aa">カウンターの裏を見る。同じ車種の全部に</small></span>',b(!r,'黒',0)+b(r,'<span style="color:#ff7a70">赤</span>',1));}
/* 炎上だけ −1。元の結果が撃破の時に見直す */
function rcTg(){if(RCV)return RCV;return !IJ.open?null:isLw()?S.latw.tgtVehId:S.gun.tgtVehId;}
var RCV=null;
(function(){var o=window.judgeAFVEffects;window.judgeAFVEffects=function(loc,am,dr,tk){var r=o.apply(this,arguments);try{if(r&&r.result==='KIA'&&!r.burn&&rcs(rcTg())&&(am==='FT'?dr-1<tk:(dr-1)*2<=tk))r=Object.assign({},r,{burn:true,note:'CS# が赤いので、炎上を見る DR は −1(D5.7)。炎上残骸(Burning Wreck)。乗員は脱出できない(C7.6)'});}catch(e){console.log('rcs',e);}return r;};})();
/* IFT で撃破した時(OBA・ATT): 1 小さい DR で炎上になるか */
function rcIft(V,K,m,ci){if(K!=='ELIM'||!rcs(V))return K;try{return ASLFULL_OBA_AFVEFF(cvLook(m-1,ci),m-1,ci,2,1).k==='BURN'?'BURN':K;}catch(e){return K;}}
/* ---- 底への命中(D4.3) ---- */
function ubStep(){var M=null;try{M=MF_MVA();}catch(e){}if(!M||!M.veh||M.test||M.chk||rdPh()!=='mph')return null;var v=rdV(M.eh),R=(S_LOS.route&&S_LOS.route.hexes)||[],n=R.length;if(!v||v.unarmored||!v.afFront||n<2)return null;var L=R[n-1],P=R[n-2];if(mnK(L)===mnK(P))return null;var A=crT(P),B=crT(L),d=crHx(A),why='';
  if(d.d&&!d.br&&wlE(A)<wlE(B))why='ガリー・小川から出た';
  else{var w=null;try{w=wlW(A,B);}catch(e){}if(w&&/Wall|Bocage/.test(w.n||'')&&!w.rb){var rd=null;try{rd=losRoadHexsideType(A,B);}catch(e){}if(!rd)why='壁を越えた';}}
  if(!why)return null;var k=null;for(var i=0;i<6;i++){var g=ibG(B,i);if(g&&mnK(g)===mnK(A))k=i;}if(k==null)return null;return {M:M,L:L,P:P,B:B,k:k,why:why,rv:!!(M.rv||nmStOf(M.eh).rv),n:n};}
window.MF_UB={ift:rcIft,bmg:function(sh){return wlBmg(sh);},step:ubStep,now:function(){return ubNow();}};
function ubNow(){if(!IJ.open||!IJ.sh||!/^(gun|ma|latw)$/.test(IJ.sh.k))return null;var lw=isLw(),G=lw?S.latw:S.gun;if(lw?G.tgtType!=='vehicle':G.tgtType!=='ve')return null;var s=ubStep();if(!s||G.tgtVehId!==s.M.eh.veh)return null;var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);if(!a||!b||mnK(b)!==mnK(s.B))return null;var no='',rg=S_LOS.result&&S_LOS.result.range,ha={boardId:a.bd,col:a.col,row:a.row},same=mnK(ha)===mnK(s.B);
  if(!same&&!(rg<=6))no='6 ヘクスより遠い';else if(wlE(ha)+(+a.lv||0)>wlE(s.B))no='撃つ側が高い';else if(!same&&(G.tgtVehFacing||'front')!==(s.rv?'rear':'front'))no='車両の'+(s.rv?'後ろの':'')+' VCA の外';
  var q=ibEs(s.B,s.k),c=bpC(s.B),vs=q.map(function(z){var x=z.x+(c.x-z.x)*.06,y=z.y+(c.y-z.y)*.06,r=null;try{r=losCheckLOSGlobal(S_LOS.pxA.x,S_LOS.pxA.y,Math.round(x),Math.round(y),S_LOS.orchardSeason,S_LOS.grainSeason,{floorA:+a.lv||0,soloFl:true});}catch(e){}return {x:z.x,y:z.y,ok:!!(r&&!r.error&&!r.blocked)||same};});
  var key=mnK(ha)+'>'+mnK(s.B)+':'+s.n;if(!IJ.ub||IJ.ub.key!==key)IJ.ub={key:key,on:0,v:0};return {s:s,no:no,vs:vs,u:IJ.ub};}
function ubHit(){var q=null;try{q=ubNow();}catch(e){return null;}return q&&!q.no&&q.u.on&&q.vs[q.u.v].ok?q:null;}
function ubNo(){var q=null;try{q=ubNow();}catch(e){}if(q&&!q.no&&q.u.on&&!q.vs[q.u.v].ok){btToast('その頂点への LOS がないので、底への射撃は外れとみなします(D4.3・A6.11)。撃った印は付けてください');return true;}return false;}
function ubVn(s,z){var N=ibG(s.B,bpM6(s.k+1)),O=ibG(s.B,bpM6(s.k+5)),d=function(h){if(!h)return 1e9;var c=bpC(h);return c?Math.hypot(c.x-z.x,c.y-z.y):1e9;},h=d(N)<d(O)?N:O;return h?mnNm(mnK(h))+' 側':'盤外側';}
function ubRow(){var q=null,G=isLw()?S.latw:S.gun;try{q=ubNow();}catch(e){console.log('ubNow',e);return '';}if(!q)return '';if(q.no)return '<div class="rmNote">底への命中(D4.3)はできない: '+q.no+'</div>';var u=q.u;
  return it('底への命中(D4.3)',q.s.why+'ので狙える。砲塔に当たると、代わりに底(上面の AF)に当たる',bt(!u.on,'狙わない','mfUb(0)')+bt(!!u.on,'狙う','mfUb(1)'),'ij2W')+(u.on?it('LOS を引く頂点','動く側が選ぶ',q.vs.map(function(z,i){return bt(u.v===i,ubVn(q.s,z)+(z.ok?'':' LOS なし'),'mfUb('+(2+i)+')');}).join(''),'ij2W')+(q.vs[u.v].ok&&G.th_result&&G.th_result.hit&&G.rd<G.wd?'<div class="rmNote" style="color:#8fd0a8">砲塔への命中 → 底に命中。いちばん弱い AF の上面の値 '+afvGetAF(rdV(q.s.M.eh),'front','turret')+' を使う(C7.12)</div>':q.vs[u.v].ok?'':'<div class="rmNote" style="color:#ffcc66">この頂点への LOS がないので、撃っても外れです(A6.11)</div>'):'');}
window.mfUb=function(k){var q=ubNow();if(!q)return;if(k<2)q.u.on=k;else q.u.v=k-2;IJ.dirty=true;Draw();try{mfIjDraw();}catch(e){}};
(function(){var o=window.afvGetAF;window.afvGetAF=function(v,f,loc){if(loc==='turret'&&v&&!UBR){UBR=1;try{var q=ubHit();if(q&&q.s.M.eh.veh===v.id){var w=99;['front','side'].forEach(function(z){['hull','turret'].forEach(function(l){var x=o(v,z,l);if(typeof x==='number'&&x<w)w=x;});});UBR=0;var a=ASL_AERIAL_AF[w];return a==null?w:a;}}catch(e){console.log('ubAf',e);}UBR=0;}return o.apply(this,arguments);};})();
var UBR=0;
/* 車両の、林などとガリーが重なるヘクス: MP は足し算(B19.4・A2.4) */
window.MF_MIXV=function(bd,c,r,mc){try{if(!mc||mc.cost==null||mc.gulMix||!crMix({boardId:bd,col:c,row:r}))return mc;var g=losVehicleMoveCostForInfo({name:'Gully'},losIsWheeledVehicle(S_LOS.mfVehicleId),!!S_LOS.mfVehicleCE);if(!g||g.cost==null)return mc;return Object.assign({},mc,{cost:mc.cost+g.cost,gulMix:1});}catch(e){console.log('mixv',e);return mc;}};
/* BV130 SSR4: 独軍の車両は T1 に Motion Status Attempt もできない */
['VehMsaRoll','VehMsaApply','VehMsaDrDie'].forEach(function(n){var o=window[n];if(typeof o!=='function')return;window[n]=function(){if(znId()==='BV130'&&sxN()===1&&(gunData()||{}).nat==='GER'){btToast('独軍の車両は T1 に Motion Status Attempt もできません(SSR4)');return;}return o.apply(this,arguments);};});
