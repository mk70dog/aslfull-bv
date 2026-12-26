/* ---------- v610(sample-ui75): AFV・残骸の LOS 妨害 +1(D9.4)と、同じ Location の歩兵への TEM +1(D9.3) ----------
   数える物: 残骸(炎上中は除く。Heavy Winds の時の妨害だけは入る、D10.3)と、装甲のある車両。Motion と、この MPh に動いた物は AFPh の後(RtPh)から(Case J)。
   S_LOS.wkMv[k]={o:プレイヤーターン,n:数} は、動いた番に撃破された残骸。 */
function acLate(){return /^(rtph|aph|ccph)$/.test(rdPh());}
window.MF_WKM=function(V,k){try{var st=nmStOf(V),M=rfLive(V);if(!(st.mv||rfMot(V)||M&&rdLen()>1))return;if(!S_LOS.wkMv)S_LOS.wkMv={};var w=S_LOS.wkMv[k],o=smOrd();S_LOS.wkMv[k]={o:o,n:(w&&w.o===o?w.n:0)+1};}catch(e){}};
function acWk(k,hin){var n=(S_LOS.wreckHexes||{})[k]||0,m=(S_LOS.wkMv||{})[k];if(!n)return 0;if(!(hin&&wdE().force==='heavy'))n-=ASLFULL_FIRE_WK(k);if(m&&m.o===smOrd()&&!acLate())n-=m.n;return Math.max(0,n);}
function acV(V){var v=rdV(V),st=nmStOf(V),M=null;if(!v.lbl&&!v.id||v.unarmored||V.off)return false;try{if(ASLFULL_IS_MOTO(V.veh)||ASLFULL_IS_CUPOLA(V.veh))return false;}catch(e){}try{M=rfLive(V);}catch(e){}if(rfMot(V))return false;return acLate()||!(st.mv||M&&(rdLen()>1||M.orig.st.mv));}
/* 妨害になるヘクス {k:札} */
function acSet(){var o={};Object.keys(S_LOS.wreckHexes||{}).forEach(function(k){if(acWk(k,1))o[k]='残骸';});rdAll().forEach(function(e){if(!e||!e.veh||!acV(e))return;var k=mnK(e);if(!o[k])o[k]=(rdV(e).lbl||'AFV')+(e.conc?'(隠蔽: ダミーでないことを見せる)':'');});return o;}
function acSeg(p,q,a,b){var d=function(x,y,u,v){var l=(v.x-u.x)*(v.x-u.x)+(v.y-u.y)*(v.y-u.y),t=l?Math.max(0,Math.min(1,((x-u.x)*(v.x-u.x)+(y-u.y)*(v.y-u.y))/l)):0;return Math.hypot(x-u.x-t*(v.x-u.x),y-u.y-t*(v.y-u.y));},c=function(u,v,w){return (v.x-u.x)*(w.y-u.y)-(v.y-u.y)*(w.x-u.x);};if(c(p,q,a)*c(p,q,b)<0&&c(a,b,p)*c(a,b,q)<0)return 0;return Math.min(d(p.x,p.y,a,b),d(q.x,q.y,a,b),d(a.x,a.y,p,q),d(b.x,b.y,p,q));}
function acPoly(b,c,r){var o=losColRowToGlobalCanonPrecise(b,c,r),n=null,L=losMoveNeighborsColRow(c,r)||[];for(var i=0;i<L.length&&!n;i++)if(L[i])n=losColRowToGlobalCanonPrecise(b,L[i].col,L[i].row);if(!o||!n)return null;var a=Math.atan2(n.y-o.y,n.x-o.x),R=Math.hypot(n.x-o.x,n.y-o.y)/Math.sqrt(3);return {o:o,R:R,V:[0,1,2,3,4,5].map(function(i){var t=a+Math.PI/6+i*Math.PI/3;return {x:o.x+R*Math.cos(t),y:o.y+R*Math.sin(t)};})};}
/* 同じ高さの LOS だけ。通る・辺に沿うヘクス(B.6)で、その車両・残骸が両端から見える時。同じ距離のヘクスは一番大きい妨害だけ(A6.7) */
var ACB=0;
function acHin(R,ax,ay,bx,by,opt){if(R.elevA!==R.elevB)return;var S0=acSet(),K=Object.keys(S0);if(!K.length)return;var A={x:ax,y:ay},B={x:bx,y:by},ia=losHexIdentityAtGlobal(Math.round(ax),Math.round(ay)),pt=!!(opt&&opt.toPoint),T={},best={},lv=+(R.floorA||0),ad=0;if(!ia)return;
  (R.hindranceHexes||[]).forEach(function(h){if(h[3]||!h[2])return;var i=losHexIdentityAtGlobal(h[2][0],h[2][1]),d=i&&losHexRangeGlobalIds(ia,i);if(d!=null)T[d]=h[1];});
  K.forEach(function(k){var p=k.split(':'),P=acPoly(p[0],+p[1],+p[2]);if(!P)return;var o=P.o,da=Math.hypot(o.x-ax,o.y-ay),db=Math.hypot(o.x-bx,o.y-by);if(da<4||!pt&&db<4||acSeg(A,B,o,o)>P.R+2)return;var m=99;for(var i=0;i<6;i++)m=Math.min(m,acSeg(A,B,P.V[i],P.V[(i+1)%6]));if(m>1.5&&acSeg(A,B,o,o)>P.R*0.86)return;
    if(pt){var e=99;for(i=0;i<6;i++)e=Math.min(e,acSeg(B,B,P.V[i],P.V[(i+1)%6]));if(e<=1.5||db<P.R*0.86)return;}
    if(losElevAtGlobal(Math.round(o.x),Math.round(o.y))!==R.elevA)return;var ix=losHexIdentityAtGlobal(Math.round(o.x),Math.round(o.y)),d=ix&&losHexRangeGlobalIds(ia,ix);if(d==null)return;
    var ok=true;ACB=1;try{[[A,lv],[B,+(R.floorB||0)]].forEach(function(q){if(!ok)return;var L=losCheckLOSGlobal(q[0].x,q[0].y,o.x,o.y,S_LOS.orchardSeason,S_LOS.grainSeason,{floorA:q[1],floorB:0,soloFl:true});if(!L||L.error||L.blocked)ok=false;});}finally{ACB=0;}if(!ok)return;
    var tn=(losHexTerrainInfoGlobal(ix)||{}).name,v=1+(T[d]&&T[d]===tn?1:0);if(!best[d]||v>best[d].v)best[d]={v:v,n:ix.name,t:S0[k],o:o};});
  Object.keys(best).forEach(function(d){var b=best[d],q=b.v-(T[d]?1:0);if(q<=0)return;ad+=q;R.hindranceHexes.push([b.n,b.t+' +1(D9.4)',[Math.round(b.o.x),Math.round(b.o.y)]]);});
  if(!ad)return;R.acHin=ad;R.hindranceDrm+=ad;if(R.hindranceDrm>=6&&!R.blocked){R.blocked=true;R.blockingTerrain=R.blockingTerrain||'妨害DRM累積+6以上';R.blockingReason=R.blockingReason||'hindrance_cap';}}
(function(){var o=window.losCheckLOSGlobal;window.losCheckLOSGlobal=function(ax,ay,bx,by,q,g,opt){var R=o.apply(this,arguments);if(ACB||!R||R.error||R.blocked||!R.hindranceHexes)return R;try{acHin(R,ax,ay,bx,by,opt);}catch(e){console.log('rf acHin',e);}return R;};try{losCheckLOSGlobal=window.losCheckLOSGlobal;}catch(e){}})();
/* D9.3: 残骸・味方の AFV・放棄された敵の AFV と同じ Location の歩兵は +1(ほかに正の TEM がない時だけ) */
function acCov(h,sd){if(!h||h.lv)return false;var k=dcHk(h);if(acWk(k))return true;return rdAll().some(function(e){return e&&e.veh&&mnK(e)===k&&acV(e)&&(rdSd(e)===sd||nmStOf(e).aband);});}
window.MF_ACV=function(){var T=rfB();return !!(T&&lkGrps(T.h,T.sd).some(function(e){return !e.rd;})&&acCov(T.h,T.sd));};
window.MF_AC={set:acSet,cov:acCov,wk:acWk};
