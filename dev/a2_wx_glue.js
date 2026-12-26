/* ---------- v603(sample-ui68): 鉄条網の上の攻撃 +1(B26.31、砲・LATW は To Hit +1)と、TB を使って入った歩兵への臨機射撃 −1(B13.4212) ---------- */
function wxOn(e){return !!(e&&e.grp&&!e.veh&&!e.rd&&e.st&&e.st.wire==='on');}
/* A のヘクスの撃つ部隊が鉄条網の上か(射撃グループに 1 つでもあれば +1) */
function wxSh(sa){var h=S_LOS.pxA&&hexOfPx(S_LOS.pxA);if(!h)return false;return grpAt(h).some(function(e){return wxOn(e)&&(!sa||!sa.grps||sa.grps.indexOf(e.grp)>=0);});}
function wxTbE(e){if(!e||!e.grp||e.veh||e.rd)return false;var M=null;try{M=MF_MVA();}catch(x){}if(M&&!M.test&&M.eh===e&&S_LOS.route&&S_LOS.route.hexes.length){return !!S_LOS.route.hexes[S_LOS.route.hexes.length-1].tb;}return !!(e.st&&e.st.tbf===mnK(e)+'|'+rdTk());}
function wxTg(){if(phNow()!=='dff')return false;var h=S_LOS.pxB&&hexOfPx(S_LOS.pxB);return !!h&&grpAt(h).some(wxTbE);}
function wxIJ(){var k=abKey();if(IJ.wxk!==k){IJ.wxk=k;IJ.wxw=null;IJ.wxt=null;}return IJ;}
function wxWr(sa){var J=wxIJ();return J.wxw!=null?J.wxw:wxSh(sa);}
function wxTb(){var J=wxIJ();return phNow()==='dff'&&(J.wxt!=null?J.wxt:wxTg());}
window.mfWx=function(k,v){wxIJ()[k]=v;IJ.dirty=true;IJ.miss=null;draw();};
/* 射撃の画面の行。o={sa,tb:移動目標の行を出す,w:今の値,t:今の値} */
function wxRow(o){var s='';var h=S_LOS.pxA&&hexOfPx(S_LOS.pxA),any=h&&(grpAt(h).some(wxOn)||(S_LOS.wireHexes||{})[mnK(h)]);
  if(any||o.w)s+=it('鉄条網の上から撃つ','攻撃 +1、砲・軽対戦車兵器は To Hit +1(B26.31)',bt(!o.w,'いいえ',"mfWx('wxw',false)")+bt(!!o.w,'上 +1',"mfWx('wxw',true)"));
  if(o.tb&&phNow()==='dff'&&(o.t||Object.keys(S_LOS.tbHexes||{}).length||wxTg()))s+=it('TB で入った目標','安く入った・地雷を避けた時。臨機射撃だけ(B13.4212)',bt(!o.t,'いいえ',"mfWx('wxt',false)")+bt(!!o.t,'TB −1',"mfWx('wxt',true)"));return s;}
(function(){setTimeout(function(){var o=window.mfUj;window.mfUj=function(a,k){if(a==='dc'){var q=(window.MF_RM.u||[])[k];if(q&&wxOn(q.eh)){btToast('鉄条網の上の歩兵は DC を置けない・投げられない・仕掛けられない(B26.45)');return;}}return o.apply(this,arguments);};},0);})();
