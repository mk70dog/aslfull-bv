/* ---------- v618(sample-ui83): 1 回の IFT 攻撃を、同じヘクスの歩兵と Bypass 中の車両の両方に(A7.308・A7.4・D2.37・D2.38・D.8B) ----------
   画面の DRM は「狙う点」(A→B)の値。狙う点と違う所にいる目標は、その点への LOS・LOS 妨害・TEM で計算し直す。LOS が通らない目標には当たらない。
   xbAt(T,k,z): k='f' z=歩兵のユニット / k='v' z=車両。狙う点と同じなら null、{no:理由} か {tem,temId,dh} を返す */
function xbHas(T){return !!T&&!T.h.lv&&rdAll().some(function(e){return e&&blOn(e)&&!e.off&&rdHere(e,{boardId:T.h.bd,col:T.h.col,row:T.h.row});});}
function xbEnt(k,z){if(k==='v')return z&&bpOf(z)?z:null;var g=z&&z.lk&&z.lk.g,e=g&&rdAll().filter(function(x){return x&&x.grp===g;})[0];return e&&!e.rd&&ibOf(e)?e:null;}
function xbAt(T,k,z){if(!xbHas(T))return null;var w=xbEnt(k,z),aim=BPB&&rdHere(BPB,{boardId:T.h.bd,col:T.h.col,row:T.h.row})?BPB:null,ride=k==='f'&&z&&z.lk&&aaRide(z.lk.g);if(w===aim)return null;var a=hexOfPx(S_LOS.pxA);if(!a)return null;
  var A={bd:a.bd,col:a.col,row:a.row,lv:window.MF_FL?MF_FL.cur('A'):0},B={bd:String(T.h.bd),col:T.h.col,row:T.h.row,lv:0},R=null;try{R=bL(A,B,BPA,w);if(!R){var p=losColRowToGlobalCanon(A.bd,A.col,A.row),q=losColRowToGlobalCanon(B.bd,B.col,B.row);R=losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason,{floorA:A.lv,floorB:0,roofA:A.lv%1!==0,roofB:false,soloFl:true});}}catch(e){console.log('rf xb',e);}
  if(!R||R.error)return null;var S0=S_LOS.result||{};if(R.blocked||(R.hindranceDrm||0)>=6)return {no:(w?'通った辺の点':'ヘクスの中心')+'への LOS が通らない'+(w?'(D2.37)':'(A6.1)')};
  var t=w&&bpOf(w)?0:+R.temB||0,id=LOS_TEM_ID_BY_VALUE[t]||'open';if(k==='f'&&!t&&(ride||acCov(T.h,T.sd))){t=1;id='afv_cover';}
  return {tem:t,temId:id,dh:(R.hindranceDrm||0)-(S0.hindranceDrm||0),w:w?1:0};}
/* 射撃の状態 F を、その目標の値に。tk='f' 徒歩 | 'v' 車両 | 'p' 乗っている部隊・乗員(付随) */
function xbF(x,F,tk){if(!x)return F;return Object.assign({},F,{tem:x.tem,temId:x.temId,hinder:(F.hinder||0)+x.dh});}
function xbV(T,id){return lkVehs(T.h,T.sd).filter(function(V){return V.vid===id;})[0]||null;}
function xbT(x){return x&&!x.no?(x.w?'(Bypass の辺':'(ヘクスの中')+': TEM '+sg(x.tem)+(x.dh?'・妨害 '+sg(x.dh):'')+')':'';}
/* 狙う点と歩兵の場所が違うので、目標ごとの表が要る */
function xbMix(T,L){return xbHas(T)&&L.some(function(x){return x.cl==='f'&&x.U.some(function(u){return xbEnt('f',u)!==(BPB||null);});});}
/* 狙う点の選択は、撃つヘクス・ターン・フェイズごと */
function xbTk(w){var a=w==='B'&&S_LOS.pxA&&hexOfPx(S_LOS.pxA);return rdTk()+rdPh()+(a?'|'+a.bd+':'+a.col+':'+a.row:'');}
/* 選んでいない時: ヘクスの中心への LOS が通らず、Bypass 中の車両へは通るなら、その車両を狙う */
function xbAuto(H){var a=hexOfPx(S_LOS.pxA);if(!a||!H.V.some(bpOf))return null;var h={boardId:a.bd,col:a.col,row:a.row};if(rdHere(H.h,h))return null;try{var A={bd:a.bd,col:a.col,row:a.row,lv:window.MF_FL?MF_FL.cur('A'):0},B={bd:String(H.h.boardId),col:H.h.col,row:H.h.row,lv:0},p=losColRowToGlobalCanon(A.bd,A.col,A.row),q=losColRowToGlobalCanon(B.bd,B.col,B.row),R=bL(A,B,BPA,null)||losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason,{floorA:A.lv,floorB:0,roofA:A.lv%1!==0,roofB:false,soloFl:true});if(!R||R.error||!R.blocked)return null;return H.V.filter(function(V){if(!bpOf(V))return false;var r=bL(A,B,BPA,V);return r&&!r.error&&!r.blocked;})[0]||null;}catch(e){console.log('rf xbAuto',e);return null;}}
window.MF_XB={at:xbAt,has:xbHas};
