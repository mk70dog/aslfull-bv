/* ---------- v615(sample-ui80): 残骸の記録(D10・B25.6・D2.31・D9.4) ----------
   S_LOS.wreckHexes は個数のまま。S_LOS.wkL[k]=[{v:車両,f:向き,b:{e,v} Bypass 中だった辺と CAFP,fi:1 炎上,o:動いた番に撃破}] に撃破した車両を覚える。
   人が「＋」で足した残骸は記録なし(個数だけ)。読む時は後ろから個数分だけ使う。 */
var WKE=null;
function wkN(k){return (S_LOS.wreckHexes||{})[k]||0;}
function wkRs(k){var n=wkN(k),L=(S_LOS.wkL||{})[k]||[];return n?L.slice(Math.max(0,L.length-n)):[];}
function wkB(k){return wkRs(k).filter(function(r){return r.b;});}
function wkH(k){var p=k.split(':');return {boardId:p[0],col:+p[1],row:+p[2]};}
function wkPut(k,L){if(!S_LOS.wkL)S_LOS.wkL={};if(L.length)S_LOS.wkL[k]=L;else delete S_LOS.wkL[k];}
function wkMid(k,b){var h=wkH(k);return bpAt(h,(b.e+bpRot(h.boardId))*60,LOS_GEO_HEX_H/2);}
function wkOp(k,b){var h=wkH(k);return bpNb(h,b.e+bpRot(h.boardId));}
function wkEn(k,b){return bpNm(wkH(k))+'-'+bpNm(wkOp(k,b));}
function wkFb(k){var w=(S_LOS.fireWk||{})[k],F=wkRs(k).filter(function(r){return r.fi;});if(w)w.bp=F.length&&F.length>=ASLFULL_FIRE_WK(k)&&F.every(function(r){return r.b;})?1:0;}
(function(){var o=window.MF_WKM;window.MF_WKM=function(V,k){var m0=JSON.stringify((S_LOS.wkMv||{})[k]||0),r=o.apply(this,arguments);try{var n=wkN(k),L=((S_LOS.wkL||{})[k]||[]),b=bpOf(V);L=n>1?L.slice(-(n-1)):[];var q={v:V.veh,f:V.facing};if(b)q.b={e:b.e,v:b.v};if(JSON.stringify((S_LOS.wkMv||{})[k]||0)!==m0)q.o=smOrd();wkPut(k,L.concat(q));}catch(e){console.log('rf wkM',e);}return r;};
  var f=window.MF_WKB;window.MF_WKB=function(k){var r=f.apply(this,arguments);try{var L=wkRs(k);if(L.length){L[L.length-1].fi=1;wkFb(k);}}catch(e){console.log('rf wkB',e);}return r;};
  /* 個数を減らす時: 記録のない物 → 中央の物 → Bypass の物 の順。選んで消すのは mfWkDel */
  var w=window.mfRmWreck;window.mfRmWreck=function(d){var h=RM_H();if(d<0&&h&&wkN(h)){var R=wkRs(h),i=null;if(R.length>=wkN(h)){for(var j=R.length-1;j>=0&&i==null;j--)if(!R[j].b)i=j;if(i==null)i=R.length-1;}wkDel(h,i);wkAft();return;}if(d>0&&h&&wkN(h)<3)wkPut(h,wkRs(h));var r=w.apply(this,arguments);return r;};
  var g=window.mfFrWk;window.mfFrWk=function(k,n,bp){var R=wkRs(k),N=wkN(k),un=N-R.length,c=R.filter(function(r){return r.fi;}).length,i;for(i=R.length-1;i>=0&&c>n;i--)if(R[i].fi){delete R[i].fi;c--;}for(i=R.length-1;i>=0&&c<n-un;i--)if(!R[i].fi){R[i].fi=1;c++;}var r=g.apply(this,arguments);if(bp==null&&c){wkFb(k);try{mfRmRe();}catch(e){}}return r;};
})();
function RM_H(){try{return MF_RMK();}catch(e){return null;}}
function wkAft(){rubLos();try{mfRmRe();}catch(e){}}
function wkDel(k,i){var R=wkRs(k),n=wkN(k),r=i==null?null:R[i],fw=(S_LOS.fireWk||{})[k],B=ASLFULL_FIRE_WK(k),c=R.filter(function(x){return x.fi;}).length;if(!n)return;if(r)R.splice(i,1);if(fw&&(r?r.fi:B>=n||false)&&!(--fw.n>0))delete S_LOS.fireWk[k];if(n>1)S_LOS.wreckHexes[k]=n-1;else delete S_LOS.wreckHexes[k];wkPut(k,n>1?R:[]);if((S_LOS.fireWk||{})[k])wkFb(k);}
window.mfWkDel=function(k,i){try{nmBkSnap('残骸を取り除く');}catch(e){}WKE=null;wkDel(k,i<0?null:i);wkAft();};
/* 位置を直す: e=辺 | -1 中央 */
window.mfWkEd=function(k,i){WKE=WKE&&WKE.k===k&&WKE.i===i?null:{k:k,i:i};try{mfRmRe();}catch(e){}};
window.mfWkSet=function(k,i,e){var R=wkRs(k),r=i<0?null:R[i];if(!r){r={v:null};R.push(r);}if(e<0)delete r.b;else r.b={e:e,v:e};wkPut(k,R);WKE=null;wkFb(k);wkAft();};
function wkNm(r){return r&&r.v&&(nmAfv(r.v)||{}).lbl||'残骸';}
function wkMenu(k){var n=wkN(k);if(!n)return '';var R=wkRs(k),h='',b=function(on,t,f){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();'+f+'">'+t+'</button>';},H=wkH(k),ob=bpObs(bpTer(H).name);
  for(var i=0;i<n;i++){var j=i<R.length?i:-1,r=j<0?null:R[j],on=WKE&&WKE.k===k&&WKE.i===j;if(j<0&&i>R.length)break;h+=rdRow('残骸 '+(r?esc(wkNm(r)):'(車両の記録なし'+(n-R.length>1?' '+(n-R.length)+'個':'')+')')+(r&&r.fi?' 炎上':'')+' '+(r&&r.b?esc(wkEn(k,r.b))+' の辺':'ヘクスの中'),(ob||r&&r.b?b(on,'位置','mfWkEd(\''+k+"',"+j+')'):'')+b(false,'消す','mfWkDel(\''+k+"',"+j+')'));
    if(on)h+=rdRow('辺',b(!(r&&r.b),'ヘクスの中','mfWkSet(\''+k+"',"+j+',-1)')+[0,1,2,3,4,5].map(function(e){var o=wkOp(k,{e:e});return o?b(r&&r.b&&r.b.e===e,esc(bpNm(o))+' 側','mfWkSet(\''+k+"',"+j+','+e+')'):'';}).join(''));}
  return h;}
/* 地図に描く位置 */
function wkDr(){var o=[];Object.keys(S_LOS.wreckHexes||{}).forEach(function(k){var B=wkB(k),n=wkN(k)-B.length;if(n>0)o.push({k:k,n:n,g:null});B.forEach(function(r){o.push({k:k,n:1,g:wkMid(k,r.b)});});});return o;}
/* 残骸が Bypass している辺(D2.31) */
function wkUsed(p){return Object.keys(S_LOS.wkL||{}).some(function(k){return wkB(k).some(function(r){var q=wkMid(k,r.b);return Math.hypot(q.x-p.x,q.y-p.y)<8;});});}
/* LOS 妨害(D9.4): ヘクスの中の残骸がなく Bypass の残骸だけなら、LOS がその辺に触れる時だけ。返す {p:CAFP の点}|true|false */
function wkHin(k,A,B){var hv=wdE().force==='heavy',E=wkB(k).filter(function(r){return !(r.fi&&!hv)&&!(r.o===smOrd()&&!acLate());}),h=wkH(k),t=false;if(acWk(k,1)>E.length)return true;E.forEach(function(r){if(t)return;var d=bpRot(h.boardId)*60+r.b.e*60;if(acSeg(A,B,bpAt(h,d-30,BPR),bpAt(h,d+30,BPR))<=1.5)t={p:bpPx(h,r.b)};});return t;}
/* 炎上する Bypass の残骸 → またいでいる相手のヘクスへも(B25.6) */
window.MF_WKOP=function(k){return wkB(k).filter(function(r){return r.fi;}).map(function(r){return wkOp(k,r.b);}).filter(Boolean);};
/* ---- 残骸を押しのける(D10.42): 全装軌の AFV、重さが残骸の 90% 以上。全 MP の半分を使い、動ける状態で MPh を終えたら取り除く ---- */
function pwL(M){var h=S_LOS.route&&S_LOS.route.hexes,L=h&&h[h.length-1];return L&&!M.test?String(L.boardId)+':'+L.col+':'+L.row:null;}
function pwBack(M){var P=M.psh;if(!P)return;M.extra=rdNum((M.extra||0)-P.c);var i=(M.exl||[]).indexOf(P.x);if(i>=0)M.exl.splice(i,1);delete M.psh;}
function pwBar(M,B){if(M.psh&&(rdLen()<M.psh.n))pwBack(M);var P=M.psh,k=pwL(M);if(P)return '<div class="mvH" style="color:#ffd24a">残骸を押しのける: '+esc(P.t)+'('+P.c+'MP)。動ける状態で移動を終えると取り除きます(D10.42)</div>'+(pwL(M)===P.k&&!M.atk?B('押しのけるのをやめる','mfPwNo()'):'');
  if(!k||!wkN(k)||M.chk||M.atk||M.stopped)return '';var v=nmAfv(M.eh.veh)||{};if(v.unarmored||MF_VTYP(M.eh.veh)!=='ft')return '';var c=Math.ceil((v.mp||0)/2-1e-9);if(!c||MF_MVU()+(M.extra||0)+c>(v.mp||0)+1e-9)return '';
  var w=ASLFULL_AFV_WT(M.eh.veh),R=wkRs(k),h='',un=wkN(k)>R.length,f=function(r,i){var z=r&&r.v?ASLFULL_AFV_WT(r.v):null;if(w!=null&&z!=null&&w<z*0.9-1e-9)return '<div class="mvH">'+esc(wkNm(r))+'の残骸は重すぎて押せません('+w+'t / '+z+'t、D10.42)</div>';return B('残骸を押しのける'+(R.length+(un?1:0)>1?': '+esc(wkNm(r)):'')+' '+c+'MP','mfPwGo('+i+')',0,w!=null&&z!=null?'重さ '+w+'t / '+z+'t':'重さが残骸の 90% 以上なら');};
  R.forEach(function(r,i){h+=f(r,i);});if(un)h+=f(null,-1);return h;}
window.mfPwGo=function(i){var M=MF_MVA(),k=M&&pwL(M);if(!k||M.psh||M.chk||M.atk)return;var v=nmAfv(M.eh.veh)||{},c=Math.ceil((v.mp||0)/2-1e-9),r=wkRs(k)[i],x={n:rdLen(),mp:c};if(MF_MVU()+(M.extra||0)+c>(v.mp||0)+1e-9){btToast('MP が足りません('+c+'MP 必要)');return;}M.extra=rdNum((M.extra||0)+c);(M.exl||(M.exl=[])).push(x);M.psh={k:k,r:r?JSON.stringify(r):null,c:c,n:rdLen(),x:x,t:bpNm(wkH(k))+' の'+(r&&r.v?wkNm(r)+'の残骸':'残骸')};try{saveState();}catch(e){}Draw();btToast(c+'MP 使いました。防御射撃があれば先に結果を入れてください');};
window.mfPwNo=function(){var M=MF_MVA();if(M&&M.psh){pwBack(M);Draw();}};
(function(){var oE=window.mfVEnd;window.mfVEnd=function(){var M=MF_MVA(),P=M&&!M.test&&M.psh,r=oE.apply(this,arguments);if(P&&MF_MVA()!==M){var st=nmStOf(M.eh),in_=rdAll().indexOf(M.eh)>=0,bad=!in_||st.bog||st.mired||st.imm||st.stun||st.shock||st.shk||st.aband;if(bad)btToast('動けない状態なので、残骸は残ります(D10.42)');else{var R=wkRs(P.k),i=null;if(P.r!=null){R.forEach(function(x,j){if(i==null&&JSON.stringify(x)===P.r)i=j;});}if(wkN(P.k)&&(P.r==null||i!=null)){wkDel(P.k,i);rubLos();btToast(P.t+'を取り除きました(D10.42)');}}}return r;};})();
window.MF_WKL={rs:wkRs,by:wkB,dr:wkDr,used:wkUsed,hin:wkHin,bar:pwBar,menu:wkMenu,del:wkDel,fg:function(k){var r=wkRs(k).filter(function(r){return r.fi&&r.b;})[0];return r?wkMid(k,r.b):null;}};
