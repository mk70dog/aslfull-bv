/* ---------- v646(sample-ui111): 隠れた壕・道路封鎖の守りを、CH(C3.7・C3.71・C3.6)・軽対戦車兵器・FFMO 付きの攻撃・爆薬でも ----------
   作り方 dev/a2_build111.py。x に足す物: v=入っている FFMO(守りの TEM があれば付かない、A4.6)、d2=原 DR 2、s=追加の dr、l=軽対戦車兵器、
   c=CH(k=ふつうの命中の列、r=ふつうの命中の IFT の DR+修正)、z=この攻撃に守りは効かない(1=全員、2=部隊が 1 つの時) */
function hfFf(fn){return shWith({},fn)-shWith({ffmo:false},fn)||undefined;}
function hfGun(O,mode,ind,d,th,ci){if(!O||O.ord!==mode)return {no:1};var t=d.tem||0,b={hexCECrew:false,tgtCrewCE:false,vehTgt:false},no=Object.assign({ffmo:false},b);
  if(mode==='itt'){if(!th||th.dr==null||th.thNum==null)return {no:1};var x={g:1,m:th.dr+(th.drm!=null?th.drm-gunTotalDRM():0)+shWith(b,gunTotalDRM),n:th.thNum,t:t,v:hfFf(gunTotalDRM),a:hfA(),d2:th.dr===2?1:undefined,s:th.subDr||undefined};
    return O.ch?{ci:ci,cn:O.ciN,x:x,cx:Object.assign({},x,{c:1,k:O.ciN,r:O.raw+shWith(no,gunIFTdrm)})}:{ci:ci,x:x};}
  var f=function(fn){var v=shWith({},fn)-shWith({ffmo:false},fn);return v||undefined;},y={m:O.raw+(O.ch?O.drmN('f'):O.drm('f')),t:t,i:ind?1:undefined,v:f(function(){return O.ch?O.drmN('f'):O.drm('f');}),a:hfA()};
  return O.ch?{ci:ci,cn:O.ciN,x:y,cx:{z:1}}:{ci:ci,x:y};}
/* 軽対戦車兵器: 命中は歩兵の目標と同じに TEM が入る。CH は原 DR 2(C3.7) */
function hfLat(L,r,th,c,cn,ft){window.MF_ORG={no:1};if(th.dr==null||th.thNum==null||th.modDr==null)return;var v=lwDrm()-lwDrm({ffmo:false})||undefined,x={g:1,l:1,m:th.modDr,n:th.thNum,t:L.drm.tem||0,v:v,a:hfA(),d2:th.dr===2?1:undefined,s:th.subDr||undefined};
  window.MF_ORG=th.isCH?{ci:c,cn:cn,x:x,cx:Object.assign({},x,{c:1,k:cn,r:r.dr+ft})}:{ci:c,x:x};}
function hfX(ci,rc){var G=window.MF_ORG;if(!G||G.no||rc&&(rc.cl!=='f'||rc.v))return undefined;if(G.cx)return rc&&rc.hc===0?ci===G.cn?G.x:undefined:ci===G.ci?G.cx:undefined;return ci===G.ci?G.x:undefined;}
/* 守りを使った後: 'ch' CH のまま・'hit' ふつうの命中・'miss' 外れ・'' 追加の dr が要る */
function hfTh(x,m){var h=m<x.n/2;if(!x.d2)return m>x.n?'miss':!x.l&&h?'ch':'hit';if(x.l?m<x.n:h)return 'ch';if(x.s==null)return '';if(m>x.n)return x.s===1?'ch':x.s<=3?'hit':'miss';return x.s===1||!x.l&&x.s<=x.n/2?'ch':'hit';}
function hfOut(q,o){var x=q.x;if(!x||!(q.ci>=0)||o.f==null)return o;var t=x.t||0;o.d=t>0?Math.max(0,o.f-t):o.f;if(!o.d)return o;var v=x.v||0;o.m=x.m+o.d-v;o.fv=v?1:0;
  if(x.g){var k=hfTh(x,o.m);if(!k){o.d=null;return o;}o.ms=k==='miss';o.r=o.ms?'-':null;o.same=!o.ms&&(k==='ch'||!x.c);if(!o.ms&&x.c&&k==='hit'){o.nch=1;o.ci=x.k;o.r=x.k<0?'-':IFT[Math.max(0,Math.min(15,x.r))][x.k];}}
  else{o.r=IFT[Math.max(0,Math.min(15,o.m))][q.ci];var i=iftKind(o.r);o.same=!!i&&i.t===q.t;}return o;}
/* 爆薬・砲撃などの行: その部隊の DR と TEM。CH の時は正の TEM が逆になるので、守りを使う得はない */
function hfCv(O,d,t,U){return O.nc?undefined:O.ch?{z:U&&U.length>1?2:1}:{m:O.raw+d,t:t||0,o:O.ob?1:undefined};}
window.MF_HF={all:fuAll,x:hfX,gun:hfGun,th:hfTh,out:hfOut};
/* ---- 突撃工兵の分隊の煙幕指数(H1.22・A25.01、A25 の表): 8³-3-8 → 8⁵-3-8、6-2-8 → 6²-2-8。SSR で突撃工兵の分隊は、印刷の数 +2 ---- */
window.MF_SMX=function(nat,u){if(!u||u.hs)return 0;var s=+u.smk||0;try{if(MF_SSQ(nat,u.lbl,null).ae)s+=2;}catch(e){}return s;};
