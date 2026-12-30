/* ---------- v626(sample-ui91): 斜面の壁(B9.6)、道路封鎖の TEM・Wall Advantage・LOS(B29.2・B29.3)、残留火力と壁(A8.26・B9.31)、砲・車載機銃の残留火力(A8.2) ----------
   斜面の壁: 高さの違う 2 ヘクスの間で、壁の絵と高い側の地形の間に低い側の地形が見えない壁。高い側だけのもの(B9.62)。見えれば低い側だけのもの(B9.35)。
   判定は盤のデータ: 壁の画素から高い側へ向かって、最初に高い側の高さになるまでの画素数。0 以下なら斜面の壁(実例 8M4-M5・8X3-X4 は −13・−3、低い側の 2U1 は +3)。作り方 dev/a2_build91.py */
var HSN={};
function wlHill(lo,hi){var k=mnK(lo)+'|'+mnK(hi)+'|'+(window.SSTV||'');if(HSN[k]!=null)return HSN[k];var p=losColRowToGlobalCanon(lo.boardId,lo.col,lo.row),q=losColRowToGlobalCanon(hi.boardId,hi.col,hi.row);if(!p||!q)return false;
  var L=Math.hypot(q.x-p.x,q.y-p.y)||1,ux=(q.x-p.x)/L,uy=(q.y-p.y)/L,mx=(p.x+q.x)/2,my=(p.y+q.y)/2,hb=wlE(hi),G=[];
  for(var t=-0.24;t<=0.241;t+=0.03){var w=null,e=null,o,i,v,x=mx-uy*L*t,y=my+ux*L*t;for(o=-9;o<=9;o++){i=losTerrainInfoAtGlobal(Math.round(x+ux*o),Math.round(y+uy*o));if(i&&/^(Wall|Hedge)$/.test(i.name))w=o;}
    for(o=-22;o<=22;o++){v=losElevAtGlobal(Math.round(x+ux*o),Math.round(y+uy*o));if(v!=null&&v>=hb){e=o;break;}}if(w!=null)G.push(e==null?99:e-w);}
  if(!G.length)return false;G.sort(function(a,b){return a-b;});return HSN[k]=G[G.length>>1]<=0;}
/* 2 つのヘクスの間の道路封鎖 */
function wlRb(a,b){var x=mnK(a),y=mnK(b);return rbSides().some(function(r){return r.a===x&&r.b===y||r.a===y&&r.b===x;});}
/* a と n の間の壁・生垣・道路封鎖(道路封鎖は石壁と同じ、B29.3) */
function wlW(a,n){return wlRb(a,n)?{n:'Wall',f:1,rb:1}:wlNm(a,n);}
/* T がこの辺を使えるか: 同じ高さ、または低い側(B9.35)、斜面の壁・道路封鎖は高い側(B9.62・B29.4) */
function wlMine(T,n,w){var a=wlE(T),b=wlE(n);if(a===b)return true;var up=!!w.rb||(a<b?wlHill(T,n):wlHill(n,T));return up?a>b:a<b;}
/* 残留火力: 目標のヘクスの辺の壁。目標が使わなくても、撃つ部隊の 1 つにでも使えたなら入る(B9.31) */
window.MF_RWT=function(X,ve){var q=WLQ,o=X.temId==='hedge'?1:X.temId==='wall'?2:0;if(!IJ.open||IJ.temMan!=null||IJ.gx&&IJ.gx.tem||!q)return o;return ve&&q.w==='Wall'?0:q.wt||0;};
function wrOut(ve){var d=S.gun.drm,g=gunData()||{};return gunHindTotal()+(d.cx?1:0)+(d.firerStunPlus1?1:0)+MF_RWT(d,ve);}
/* 砲・主砲・車載機銃の残留火力(A8.2・A8.23・A8.25) */
window.MF_RGN=function(){var s=IJ.sh;if(!s||!/^(gun|ma|vmg)$/.test(s.k)||phNow()!=='dff')return '';var g=S.gun,gd=gunData(),b=hexOfPx(S_LOS.pxB),n=0,t='';if(!gd||!b)return '';if(IJ.bf)return g.fireGroupResult||g.ift_result?'<div class="rmNote">Bounding First Fire は残留火力を残さない(A8.2 は防御側の射撃だけ)</div>':'';
  if(s.k==='vmg'){var f=g.fireGroupResult;if(!f)return '';if(f.malfKeys&&f.malfKeys.length)return '<div class="rmNote">故障したので残留火力なし(A8.221)</div>';var m=wrOut(false)+gunFgCaDrm(gd,g.drm);n=vmRes(f.fp,m);t='FP '+f.fp+' の半分(A8.2)'+(m?'・外の修正 +'+m+' で列を下げた(A8.26)':'');
    var w=VMA[s.id],ks=Object.keys(g.fireGroupWeapons).filter(function(k){return g.fireGroupWeapons[k]&&((nmAfv(s.id)||{}).mg||{})[k];});if(w&&ks.length===1&&ks[0]===w[0]&&g.ift_rd<=w[1])t='赤 '+g.ift_rd+' ≤ ROF '+w[1]+': 続けて撃つなら残さない(A8.23)。'+t;}
  else{var q=gunResidualFP();if(!q)return '';n=q.fp;t='攻撃の列の半分(A8.2)'+(q.airBurst?'・空中炸裂で 1 列上げた':'')+(q.plusDRM?'・外の修正 +'+q.plusDRM+' で列を下げた(A8.26)':'');}
  return it('残留火力 '+(n?n+'FP':'なし'),t,n?bt(false,'✸ 地図に置く',"mfResPut('"+b.bd+"',"+b.col+","+b.row+","+n+","+(b.lv||0)+")"):'','ij2W');};
window.MF_RGW=function(gd,d){if(gd.gsType==='MTR'){if(!IJ.open)return 0;var b=hexOfPx(S_LOS.pxB);return b?wlInd({boardId:String(b.bd),col:b.col,row:b.row},0):0;}return MF_RWT(d,S.gun.tgtType==='ve');};
/* 道路封鎖は半レベルの障害物(B29.2)。辺と、頂点の先の林・建物の中心までの延長。自分のヘクスの辺・頂点は遮らない(B9.2) */
function wrSeg(){var R=[];rbSides().forEach(function(r){if(!r.b)return;var f=function(k){var p=k.split(':');return {boardId:p[0],col:+p[1],row:+p[2]};},a=f(r.a),b=f(r.b),k=-1;for(var i=0;i<6;i++){var n=ibG(a,i);if(n&&mnK(n)===r.b)k=i;}if(k<0)return;var lv=Math.max(wlE(a),wlE(b)),e=ibEs(a,k);R.push({p:e[0],q:e[1],h:[r.a,r.b],lv:lv,v:e,nm:mnNm(r.a)+'–'+mnNm(r.b)});
    [[k,k+1],[k+5,k+5]].forEach(function(z){var v=ibV(a,bpM6(z[0])),t=ibG(a,bpM6(z[1]));if(!t)return;var nm='';try{nm=(losHexTerrainInfoGlobal({boardId:t.boardId,col:t.col,row:t.row,id:mnK(t)})||{}).name||'';}catch(x){}if(/Woods|Building/.test(nm))R.push({p:v,q:bpC(t),h:[mnK(t)],lv:lv,v:[v],nm:mnNm(r.a)+'–'+mnNm(r.b)+' の延長',ext:1});});});return R;}
(function(){var o=window.losCheckLOSGlobal;window.losCheckLOSGlobal=losCheckLOSGlobal=function(ax,ay,bx,by){var r=o.apply(this,arguments);try{if(!r||r.error||r.blocked||!Object.keys(S_LOS.rbHexes||{}).length)return r;var ea=r.elevA,eb=r.elevB;if(ea==null||ea!==eb)return r;var A={x:ax,y:ay},B={x:bx,y:by},ha=hexOfPx(A),hb=hexOfPx(B);if(!ha||!hb)return r;var KA=mnK({boardId:String(ha.bd),col:ha.col,row:ha.row}),KB=mnK({boardId:String(hb.bd),col:hb.col,row:hb.row}),cv=[];[ha,hb].forEach(function(h){for(var v=0;v<6;v++)cv.push(ibV({boardId:String(h.bd),col:h.col,row:h.row},v));});
  wrSeg().some(function(s){if(s.lv<ea||s.h.indexOf(KA)>=0||s.h.indexOf(KB)>=0||!ibX(A,B,s.p,s.q))return false;var near=s.v.some(function(p){return cv.some(function(c){return Math.hypot(c.x-p.x,c.y-p.y)<4;})&&acSeg(A,B,p,p)<=3;});if(near)return false;r.blocked=true;r.blockingTerrain='道路封鎖(B29.2)';r.blockingHex=s.nm;r.blockingReason='obstacle';r.blockingPx=[Math.round((s.p.x+s.q.x)/2),Math.round((s.p.y+s.q.y)/2)];return true;});}catch(e){console.log('rb los',e);}return r;};})();
window.MF_WAT={hill:wlHill,seg:wrSeg,rb:wlRb};
