/* ---------- v630(sample-ui95): 蛸壺・塹壕(B27)を新しい画面で ----------
   ヘクスの物は S_LOS.entHexes('fox'・'trn')と entCap(蛸壺の 1S〜3S)。部隊が上にいる時だけ st.abvEnt=1(なければ中)。
   中は TEM +2(OBA は +4、B27.3)。出入りは各 +1 MF(B27.4)、つながった塹壕どうしは 1 MF(B27.54)。作り方 dev/a2_build95.py */
function enAt(h){try{return h&&!(h.lv||h.floor)?ASLFULL_ENT_AT(h.bd!=null?h.bd:h.boardId,h.col,h.row):null;}catch(e){return null;}}
function enCap(k){return (S_LOS.entHexes||{})[k]==='trn'?3:(S_LOS.entCap||{})[k]||3;}
function enNm(k){return (S_LOS.entHexes||{})[k]==='trn'?'塹壕':'蛸壺 '+enCap(k)+'S';}
function enIn(e){return !!(e&&e.grp&&!e.veh&&!e.rd&&!(window.MF_FL&&MF_FL.of(e))&&enAt(e)&&!nmStOf(e).abvEnt);}
function enE(g){return rdAll().filter(function(e){return e&&e.grp===g&&!e.veh;})[0]||null;}
/* 中に入れるか(分隊の数と SMC 4 人まで、B27.12・B27.51)。U=入る部隊、g=自分のグループ */
function enFit(h,sd,U,g){var k=mnK({boardId:h.bd,col:h.col,row:h.row}),A=osFoot({bd:String(h.bd),col:h.col,row:h.row,lv:0},sd,g).filter(function(u){return enIn(enE(u.lk.g));}).concat(U||[]),m=A.filter(function(u){return u.kind!=='smc';});return osFru(m)<=enCap(k)&&A.length-m.length<=4;}
/* 目標の徒歩の部隊: 'u'=全部が中、'o'=全部が上、'm'=両方、''=壕なし・部隊なし */
function enSt(h,sd,only){if(!enAt(h))return '';var L=osFoot({bd:String(h.bd),col:h.col,row:h.row,lv:0},sd);if(only&&only.grp)L=L.filter(function(u){return u.lk.g===only.grp;});if(!L.length)return '';var n=L.filter(function(u){return enIn(enE(u.lk.g));}).length;return n===L.length?'u':n?'m':'o';}
function enMvE(T){var M=null;try{M=MF_MVA();}catch(e){}return M&&rfMovI(T)?M.eh:null;}
/* 射撃の目標に壕の TEM を入れるか(混ざる時は上の TEM を入れ、目標ごとに分ける) */
function enBase(){try{var T=rfB();if(!T||T.h.lv)return !T;var s=enSt(T.h,T.sd,enMvE(T));return s===''||s==='u';}catch(e){return true;}}
function enMix(T){return !!T&&!T.h.lv&&!enMvE(T)&&enSt(T.h,T.sd)==='m';}
function enCut(U){var i=[],o=[];U.forEach(function(u){(enIn(enE(u.lk.g))?i:o).push(u);});return {i:i,o:o};}
function enXx(u,F){var t=F.tem||0;return u&&t<2?{tem:2,temId:'foxhole',dh:0,en:1}:{tem:t,temId:F.temId||'open',dh:0,en:u?1:2};}
function enGs(U){var o=[];U.forEach(function(u){if(o.indexOf(u.lk.g)<0)o.push(u.lk.g);});return o;}
window.MF_ENT={at:enAt,isIn:enIn,fit:enFit,st:enSt,base:enBase,cap:enCap,
  ob:function(h,sd,O){return O.ob&&O.nt!=null&&O.foot&&!h.lv&&enSt(h,sd,O.only)==='o'?O.nt:O.tem||0;},
  dc:function(h,sd){return !h.lv&&enSt(h,sd)==='u'?2:0;},wp:function(h){var a=['f','e'].map(function(s){return enSt(h,s);}).filter(Boolean);return a.length&&a.every(function(x){return x==='o';});}};
/* OBA などで中と上が混ざる時: 2 行に分ける */
function enOb(h,sd,O,foot,rev,dm,ci,sm,base){if(!O.ob||O.nt==null||h.lv||enSt(h,sd,O.only)!=='m')return null;var c=enCut(foot),h2='';[[c.i,O.tem||0,'壕の中',c.o],[c.o,O.nt,'壕の上',c.i]].forEach(function(z){if(!z[0].length)return;var d=rev(z[1])+dm,r=cvLook(O.raw+d,ci);h2+=it('徒歩・'+z[2]+': '+cvRes(r),cvNm(z[0])+'　'+sm(d),cvBtn(r,ci,cvRc(h,sd,Object.assign({},base,{cl:'f',v:null,xg:enGs(z[3])}))),'ij2W');});return h2;}
/* ---- 置く(ヘクスのメニュー)・中と上(部隊のメニュー) ---- */
var EN_BAD=/Building|Multiple|Rowhouse|Rubble|Marsh|Water|Crag|Stream|Paved|Bridge|Runway|Elevated|Sunken|Canal/;
function enMenu(k){var t=(S_LOS.entHexes||{})[k],c=t==='fox'?enCap(k):0,tr=clTer(k)||'',b=function(on,l,v){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfEnSet(\''+k+"','"+v+"')\">"+l+'</button>';};return rdRow('蛸壺・塹壕',b(!t,'なし','')+[1,2,3].map(function(n){return b(c===n,'蛸壺 '+n+'S','f'+n);}).join('')+b(t==='trn','塹壕','t'))+(EN_BAD.test(tr)?'<div class="rmNote" style="color:#ff9a3d">この地形には蛸壺を置けない(B27.1)</div>':'')+(t?'<div class="rmNote">中にいる部隊は TEM +2、OBA には +4(ほかの正の TEM とは重ねない、B27.3)。出入りは +1 MF ずつ。同じヘクスにいる部隊は「中」から始まる(部隊のメニューで変える)。相手の iPad には送らない。</div>':'');}
window.mfEnSet=function(k,v){var E=S_LOS.entHexes||(S_LOS.entHexes={}),C=S_LOS.entCap||(S_LOS.entCap={});if(!v){delete E[k];delete C[k];}else if(v==='t'){E[k]='trn';delete C[k];}else{E[k]='fox';C[k]=+v.slice(1);}if(v)rdAll().forEach(function(e){if(mnK(e)===k&&enIn(e)&&!enFit({bd:String(e.boardId),col:e.col,row:e.row},rdSd(e),[],null))nmStOf(e).abvEnt=1;});rdSave();try{mfRmRe();}catch(e){}Draw();};
function enRow(g,k){var e=enE(g);if(!e||!(S_LOS.entHexes||{})[k])return '';var i=enIn(e);return rdRow(esc(enNm(k))+'(B27)',[['in','中'],['up','上']].map(function(z){return '<button class="umB'+((i?'in':'up')===z[0]?' umOn':'')+'" onclick="event.stopPropagation();mfEnSt(\''+g+"','"+z[0]+"')\">"+z[1]+'</button>';}).join(''));}
window.mfEnSt=function(g,v){var e=enE(g);if(!e)return;if(v==='in'){var h={bd:String(e.boardId),col:e.col,row:e.row};if(!enIn(e)&&!enFit(h,rdSd(e),avU(e),g)){btToast(enNm(mnK(e))+' に入りきりません(分隊 '+enCap(mnK(e))+' 個と SMC 4 人まで、B27.12)');return;}delete nmStOf(e).abvEnt;}else nmStOf(e).abvEnt=1;rdSave();try{mfRmRe();}catch(x){}};
/* ---- 移動: 出発は中か上か、着いたら上。「中へ入る」で +1 MF(B27.4) ---- */
var EN_POS={};
function enTick(){var ol=null,M=null,R=S_LOS.route,ph=rdPh();try{ol=window.nmOppLockSd&&nmOppLockSd();}catch(x){}try{M=MF_MVA();}catch(x){}
  rdAll().forEach(function(e){if(!e||!e.grp||e.veh)return;var k=mnK(e)+'|'+(window.MF_FL?MF_FL.of(e):0),o=EN_POS[e.grp];EN_POS[e.grp]=k;if(ol&&rdSd(e)===ol||M&&M.eh===e)return;if(!enAt(e)){if(e.st&&e.st.abvEnt)delete e.st.abvEnt;return;}if(o!==k&&!nmStOf(e).abvEnt&&!enFit({bd:String(e.boardId),col:e.col,row:e.row},rdSd(e),[],null))nmStOf(e).abvEnt=1;if(o&&o!==k&&/^(rtph|ccph)$/.test(ph)&&!nmStOf(e).abvEnt){nmStOf(e).abvEnt=1;var kk=mnK(e);setTimeout(function(){btToast(mnNm(kk)+': '+enNm(kk)+'の上に着いた。+1 MF で中へ入ったなら、部隊のメニューで「中」に(B27.41)');},2000);}});
  if(!M||M.veh||!R||!R.hexes||!R.hexes.length)return;var a=R.hexes[0],L=R.hexes[R.hexes.length-1],st=nmStOf(M.eh);if(!a.echk){a.echk=1;if(enAt(a)&&!a.ent)a.ent=M.orig&&M.orig.st&&M.orig.st.abvEnt?'above':'under';}if(R.offEntry&&R.hexes.length===1&&a.ent==='under')a.ent='above';if(enAt(L)&&L.ent!=='under')st.abvEnt=1;else delete st.abvEnt;}
(function(){var od=window.Draw;window.Draw=function(){try{enTick();}catch(e){console.log('enTick',e);}return od.apply(this,arguments);};})();
function enBar(M,rh,B){var L=rh&&rh[rh.length-1];if(!L||!enAt(L)||M.atk)return '';var k=mnK(L);if(L.ent==='under')return '<div class="mvH" style="color:#7ab8ff">'+esc(enNm(k))+'の中(出る時 +1 MF、B27.4)</div>';if(M.gp)return '';return B('⬇ '+esc(enNm(k))+'の中へ入る','mfEnUnder()',0,'+1 MF(B27.4)。先にこのヘクスの臨機射撃');}
window.mfEnUnder=function(){var M=MF_MVA(),R=S_LOS.route,L=R&&R.hexes[R.hexes.length-1];if(!M||!L)return;if(L.wire==='on'){btToast('鉄条網の上にいるので入れません(B26.4)');return;}if(!enFit({bd:String(L.boardId),col:L.col,row:L.row},M.sd,avU(M.eh),M.eh.grp)){btToast(enNm(mnK(L))+' に入りきりません(分隊 '+enCap(mnK(L))+' 個と SMC 4 人まで、B27.12)');return;}var t=losCurrentUnitMF()||0;if(t&&MF_MVU()+1>t+1e-9){btToast('MF が足りないので中へ入れません(+1 MF、B27.4)');return;}ASLFULL_ENT_UNDER();};
/* ---- 突撃: 壕から出る・壕へ入る(A4.7)。CX の判定はヘクスの MF(COT)だけで、出入りの +1 は入れない(B27.4) ---- */
function enAdvIn(M,n){return !!(enAt(n)&&M.enIn!==false&&enFit(n,M.sd,M.avU||[],M.eh&&M.eh.grp));}
function enAdvBar(M){var a=M.eh&&enIn(M.eh),L=M.nb.filter(function(n){return enAt(n);});if(!a&&!L.length)return '';var b=function(on,t,v){return '<button class="umB"'+(on?' style="border-color:#ffcc44;color:#ffd24a"':'')+' onclick="event.stopPropagation();mfEnAdv('+v+')">'+t+'</button>';};return (L.length?'<div class="rtRow" style="margin-top:6px"><span style="font-size:12px;color:#8899aa">'+L.map(function(n){return esc(rtNm(n));}).join('・')+' の壕</span>'+b(M.enIn!==false,'中へ入る',true)+b(M.enIn===false,'上に残る',false)+'</div>':'')+'<div style="font-size:12px;color:#8899aa">'+(a?'壕の中から出る。':'')+'壕の出入りの +1 MF は CX の判定に入れない(ヘクスの MF だけ、A4.72・B27.4)</div>';}
window.mfEnAdv=function(v){var M=MF_ADV||MF_WD;if(!M)return;M.enIn=v;if(M===MF_ADV)advBar();else wdBar();};
function enLand(M,n,e){if(!e||!enAt(n)){if(e&&e.st)delete e.st.abvEnt;return '';}var i=M._enI;if(i)delete nmStOf(e).abvEnt;else nmStOf(e).abvEnt=1;EN_POS[e.grp]=mnK(e)+'|'+(window.MF_FL?MF_FL.of(e):0);return enNm(mnK(e))+(i?'の中':'の上');}
/* ---- 軽対戦車兵器で歩兵に命中: 結果を部隊へ。CH は無作為の部隊だけ(C3.74) ---- */
function osTh(){return IJ.sh&&IJ.sh.k==='latw'?S.latw.th_result:S.gun.th_result;}
function rfLat(){var L=S.latw,r=L.ift_result,th=L.th_result,w=latwData(),T=rfB();if(!r||!th||!th.hit||!w||r.type!=='IFT'||L.tgtType!=='infantry'||!T)return '';var U=osFoot(T.h,T.sd),mv=enMvE(T),ft=-(L.drm.ftTargetCarrier||0);if(mv)U=U.filter(function(u){return u.lk.g===mv.grp;});if(!U.length)return '';var hd='<div class="ij2Hd"><b>目標ごとの結果</b><small>歩兵(ITT)。車両の乗員・乗客への付随攻撃は手で(D.8)</small></div>',c=iftR(r.fp,7).ci,cn=iftR(w.infantryBuilding,7).ci,rc=mv?{cl:'f',v:null,g:mv.grp}:{cl:'f',v:null};
  if(th.isCH&&U.length>1)return hd+osCh(T,U,{ciN:cn,drm:function(){return r.chTemDrm||0;},drmN:function(){return ft;}},c,r.dr,'');
  var m=r.dr+(r.chTemDrm||0),x=IFT[Math.max(0,Math.min(15,m))][c],k=iftKind(x);return hd+it((th.isCH?'CH':'徒歩')+': <b style="color:#ffd24a">'+(k?k.t:'効果なし')+'</b>',U.map(function(u){return esc(u.lbl);}).join('・')+'　DR '+r.dr+(r.chTemDrm?sg(r.chTemDrm):'')+'='+m,rfBtn(x,c,rc),'ij2W');}
