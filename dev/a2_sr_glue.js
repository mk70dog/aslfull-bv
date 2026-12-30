/* ---------- v623 sample-ui88: SSR の地形・建物の読み替え ----------
   盤のデータ(LOS_BOARD_DATA の terrain・elevation)を、シナリオを選んだ時に SSR どおりに書き換える(元の値は P に取っておき、シナリオを変えると戻す)。
   LOS・TEM・移動・階・勝利条件の建物は全部このデータを読むので、つながる。瓦礫のヘクスは ASLFULL_RUB_HEXES・losHexOverrideAt に足す。
   コード: 40/41/42 石造(1・1½・2½)、50/51/52 木造、60 林、72 石壁、73 生垣、75 断崖、82 石橋、90 石造の瓦礫、95 木造の瓦礫、8 水、30 ガリー、43=3½ レベル(B23.24、ここで足す)。
   作り方 dev/a2_build88.py */
(function(){
if(typeof LOS_BOARD_DATA==='undefined')return;
var P={},cur='',MK=[],RB={},RL=[];
var HT=64.5,WT=56.25;
if(!LOS_TERRAIN_TABLE[43])LOS_TERRAIN_TABLE[43]={name:LOS_TERRAIN_TABLE[41].name,obs:true,hin:false,inh:false,spl:0,h:3,lvl:3};
/* 反映した SSR の番号(SSR の小窓の印) */
var DONE={BV3:[5],BV4:[2],BV9:[1,3],BV10:[2],BV124:[2],BV126:[2],BV127:[2],BV128:[4],BV129:[2],BV130:[1],BV134:[2],BV135:[2,3],BV136:[2]};
var ST={50:40,51:41,52:42,203:41},WD={40:50,41:51,42:52,206:51,43:52};
function D(b){return LOS_BOARD_DATA[b];}
function cr(n){return losHexNameToColRow(n);}
function each(b,f){var d=D(b),t=d.terrain,e=d.elevation;for(var i=0,n=t.length;i<n;i++)f(t[i],e[i],i,t,e);}
function map(b,m){each(b,function(c,z,i,t){if(m[c]!=null)t[i]=m[c];});}
/* ヘクスの画素 */
function hex(b,c,r,f){var d=D(b),p=losHexCenterPx(c,r),x,y;for(x=Math.max(0,Math.floor(p.x-WT*2/3));x<=Math.min(d.gridW-1,Math.ceil(p.x+WT*2/3));x++)for(y=Math.max(0,Math.floor(p.y-HT/2));y<=Math.min(d.gridH-1,Math.ceil(p.y+HT/2));y++){var q=losPixelToHexColRow(x,y);if(q.col===c&&q.row===r)f(x*d.gridH+y,d,x,y);}}
function hexes(b,f){for(var c=0;c<33;c++)for(var r=0;r<11;r++){var p=losHexCenterPx(c,r);if(p.y<=D(b).gridH)f(c,r);}}
function H(b,c,r){return {boardId:b,col:c,row:r,id:b+':'+c+':'+r};}
function ti(b,c,r){var t=null;try{t=losHexTerrainInfoGlobal(H(b,c,r));}catch(e){}return t?t.name:'';}
/* 建物の集まり(元の盤で) */
function blds(b){var seen={},o=[];hexes(b,function(c,r){var k=b+':'+c+':'+r;if(seen[k])return;var s=null;try{s=ASLFULL_BLDG_SET(H(b,c,r));}catch(e){}if(!s)return;var ks=Array.isArray(s)?s:s.keys?(Array.isArray(s.keys)?s.keys:Object.keys(s.keys)):Object.keys(s);ks.forEach(function(q){seen[q]=1;});o.push(ks);});return row(b,o);}
/* 長屋(B23.71): 黒い仕切り(77)でつながるヘクスは 1 つの建物 */
function row(b,o){var d=D(b),t=d.terrain,G=d.gridH,of={};o.forEach(function(k,i){k.forEach(function(q){of[q]=i;});});var up=o.map(function(_,i){return i;}),F=function(i){while(up[i]!==i)i=up[i];return i;};
  for(var i=0;i<t.length;i++){if(t[i]!==77)continue;var x=Math.floor(i/G),y=i%G,g=null;for(var a=0;a<8;a++){var u=Math.round(x+Math.cos(a*Math.PI/4)*9),v=Math.round(y+Math.sin(a*Math.PI/4)*9);if(u<0||v<0||u>=d.gridW||v>=G)continue;var c=t[u*G+v];if(!(c>=40&&c<=43||c>=50&&c<=52||c===203||c===206))continue;var h=losPixelToHexColRow(u,v),q=of[b+':'+h.col+':'+h.row];if(q==null)continue;if(g==null)g=F(q);else if(F(q)!==g){up[F(q)]=g;}}}
  var R={};o.forEach(function(k,i){var f=F(i);R[f]=(R[f]||[]).concat(k);});return Object.keys(R).map(function(f){return R[f];});}
function bnm(ks){var w=0,s=0;ks.forEach(function(k){var p=k.split(':');hex(p[0],+p[1],+p[2],function(i,d){var c=d.terrain[i];if(c===50||c===51||c===52||c===203)w++;else if(c>=40&&c<=43||c===206)s++;});});return w>s?'w':'s';}
function inHex(ks,f){ks.forEach(function(k){var p=k.split(':');hex(p[0],+p[1],+p[2],f);});}
function mk(b,c,r,t,x){MK.push({b:b,c:c,r:r,t:t,x:x});}
function rub(b,c,r,m){var k=b+':'+c+':'+r;if(RB[k])return;RB[k]=m==='w'?'Wooden Rubble':'Stone Rubble';RL.push({bd:b,hex:(LOS_COL_LIST[c]||'')+(r+(c%2===0?1:0)),col:c,row:r,to:RB[k]});mk(b,c,r,m==='w'?'rw':'rs',m==='w'?'木造瓦礫':'石造瓦礫');}
function rubB(ks){inHex(ks,function(i,d){var c=d.terrain[i];if(c>=50&&c<=52||c===203)d.terrain[i]=95;else if(c>=40&&c<=43||c===206)d.terrain[i]=90;});ks.forEach(function(k){var p=k.split(':');rub(p[0],+p[1],+p[2],'w');});}
/* 二階家にする(1½ レベル、B23.22) */
function two(ks){inHex(ks,function(i,d){var c=d.terrain[i];if(c===40||c===42)d.terrain[i]=41;else if(c===50||c===52||c===203)d.terrain[i]=51;});}
/* 丘 1 つ(ヘクスから続く標高 1 以上)の画素 */
function hill(b,n){var d=D(b),p=n?losHexCenterPx(cr(n).col,cr(n).row):null,G=d.gridH,e=d.elevation;if(!p){var a=[];for(var i=0;i<e.length;i++)if(e[i]>=1)a.push(i);return a;}
  var s=Math.round(p.x)*G+Math.round(p.y),S={},q=[s],o=[];S[s]=1;while(q.length){var z=q.pop();if(e[z]<1)continue;o.push(z);var y=z%G;[z-G,z+G,y?z-1:-1,y<G-1?z+1:-1].forEach(function(w){if(w>=0&&w<e.length&&!S[w]&&e[w]>=1){S[w]=1;q.push(w);}});}return o;}
/* 丘 → レベル 0。wood=輪郭どおりの林(ほかの地形はそのまま) */
function flat(b,n,wood){var d=D(b),t=d.terrain;hill(b,n).forEach(function(i){d.elevation[i]=0;if(t[i]===75)t[i]=0;if(wood&&(t[i]===0||t[i]===15))t[i]=60;});var x0=n&&!wood?hillHex(b,n):null;if(x0)x0.forEach(function(h){mk(b,h[0],h[1],'l0','Lv0');});}
function hillHex(b,n){var o=[],d=D(b),e=P[b].e,G=d.gridH,S={};var Q=d.elevation;d.elevation=e;var L=hill(b,n);d.elevation=Q;L.forEach(function(i){S[i]=1;});hexes(b,function(c,r){var p=losHexCenterPx(c,r);if(S[Math.round(p.x)*G+Math.min(G-1,Math.round(p.y))])o.push([c,r]);});return o;}
function wasHill(b){var o={};hexes(b,function(c,r){o[c+':'+r]=ti(b,c,r);});return o;}
function woodMk(b,w0,hh){var hs={};(hh||[]).forEach(function(h){hs[h[0]+':'+h[1]]=1;});hexes(b,function(c,r){if((w0[c+':'+r]!=='Woods'||hs[c+':'+r])&&ti(b,c,r)==='Woods')mk(b,c,r,'wd','林');});}
/* 橋をなくす: 橋と道路の画素のうち、水(ガリー)の帯の中に入る所を元の水に */
function noBridge(b,n,w){var d=D(b),p=n.x!=null?n:losHexCenterPx(cr(n).col,cr(n).row),R=60,HX={},A=[],B=[],x,y,G=d.gridH;for(x=Math.max(0,Math.floor(p.x-R));x<=Math.min(d.gridW-1,p.x+R);x++)for(y=Math.max(0,Math.floor(p.y-R));y<=Math.min(G-1,p.y+R);y++){var c=d.terrain[x*G+y];if(c===w)A.push([x,y]);else if(c===82||c===66||c===65){B.push([x,y,c]);if(c===82){var q0=losPixelToHexColRow(x,y),k0=q0.col+':'+q0.row;HX[k0]=(HX[k0]||0)+1;}}}
  var L=[],near=function(q){return Math.hypot(q[0]-p.x,q[1]-p.y);};
  /* 近い水の画素が、反対向きの 2 方向にある画素は帯の中 */
  var W={};A.forEach(function(a){W[a[0]+','+a[1]]=1;});
  function ray(q,dx,dy){for(var s=1;s<=46;s++){if(W[Math.round(q[0]+dx*s)+','+Math.round(q[1]+dy*s)])return s;}return 0;}
  B.forEach(function(q){var i=q[0]*G+q[1],in0=false;for(var a=0;a<12&&!in0;a++){var u=Math.cos(a*Math.PI/12),v=Math.sin(a*Math.PI/12),m=ray(q,u,v);if(!m)continue;var o=ray(q,-u,-v);if(o&&m+o<=52)in0=true;}if(in0)L.push([i,1]);else if(q[2]===82)L.push([i,0]);});
  L.forEach(function(z){d.terrain[z[0]]=z[1]?w:0;d.elevation[z[0]]=z[1]?-1:0;});Object.keys(HX).forEach(function(k){if(HX[k]>=100)mk(b,+k.split(':')[0],+k.split(':')[1],'nb','橋なし');});}
/* 橋を足す: a から b のヘクスの列(縦) */
function addBridge(b,ns,hw,y0,y1){var d=D(b),x=Math.round(losHexCenterPx(cr(ns[0]).col,cr(ns[0]).row).x);for(var i=x-hw;i<=x+hw;i++)for(var y=y0;y<=y1;y++){var k=i*d.gridH+y;d.terrain[k]=(i<x-hw+4||i>x+hw-4)?82:d.terrain[k]===65?65:65;d.elevation[k]=0;}ns.forEach(function(n){hex(b,cr(n).col,cr(n).row,function(i,d,px){if(Math.abs(px-x)<=1)d.terrain[i]=82;});mk(b,cr(n).col,cr(n).row,'br','石橋(2 車線)');});}
function clr(b,n,from,x){var h=cr(n);hex(b,h.col,h.row,function(i,d){if(from[d.terrain[i]])d.terrain[i]=0;});if(x)mk(b,h.col,h.row,'og','開豁地');}
/* 運河より北か(盤 23)。その列の水の高さと、集まりの真ん中を比べる */
function north(ks){var s=0,n=0,d=D('23');ks.forEach(function(k){var p=k.split(':'),q=losHexCenterPx(+p[1],+p[2]);s+=q.y;n++;});var x=Math.round(losHexCenterPx(+ks[0].split(':')[1],0).x),y=s/n,a=0,m=0;for(var j=0;j<d.gridH;j++){var c=d.terrain[Math.min(d.gridW-1,x)*d.gridH+j];if(c===8||c===82){a+=j;m++;}}return m?y<a/m:null;}
var R={
 BV3:function(){map('8',ST);['20','23'].forEach(function(b){blds(b).forEach(function(k){if(k.length===2&&bnm(k)==='w')rubB(k);});});},
 BV4:function(){['1','20'].forEach(function(b){blds(b).forEach(function(k){if(k.length===1&&bnm(k)==='w')rubB(k);});});},
 BV9:function(){var h=cr('H3');hex('20',h.col,h.row,function(i,d){var c=d.terrain[i];if(c>=40&&c<=42)d.terrain[i]=43;});mk('20',h.col,h.row,'l3','Level 3 あり');addBridge('8',['Y2','Y3','Y4'],15,36,266);},
 BV10:function(){var h=cr('H3'),k0='20:'+h.col+':'+h.row;['20','23'].forEach(function(b){blds(b).forEach(function(k){if(k.indexOf(k0)<0&&(k.length>1||k.some(function(q){var a=q.split(':');return ASLFULL_UPPER_MAXFLOOR(H(a[0],+a[1],+a[2]))>1;})))two(k);});});['H4','P7','X3'].forEach(function(n){noBridge('23',n,8);});BR20.forEach(function(n){noBridge('20',n,30);});},
 BV124:function(){['3','4'].forEach(function(b){hexes(b,function(c,r){if(/Shellhole/.test(ti(b,c,r))&&!(losHexElevAt(b,c,r)>=1))mk(b,c,r,'og','砲弾孔なし');});});var w=wasHill('3');flat('3',null,true);woodMk('3',w,hillHex('3',null));['3','4'].forEach(function(b){map(b,{15:0});});},
 BV126:function(){blds('1').forEach(function(k){if(k.length>1)two(k);});},
 BV127:function(){['2','3','4'].forEach(function(b){map(b,WD);});var d=D('2'),G=d.gridH,e=d.elevation,t=d.terrain,L=[];for(var i=0;i<t.length;i++)if(t[i]===75){var hi=0,lo=9;for(var a=-9;a<=9;a+=3)for(var c=-9;c<=9;c+=3){var j=i+a*G+c;if(j<0||j>=e.length||t[j]===75)continue;hi=Math.max(hi,e[j]);lo=Math.min(lo,e[j]);}if(hi===3&&lo===2)L.push(i);}hexes('2',function(c,r){if(losHexElevAt('2',c,r)===3)mk('2',c,r,'l0','Lv2');});L.forEach(function(i){t[i]=0;});for(i=0;i<e.length;i++)if(e[i]===3)e[i]=2;},
 BV129:function(){['4','5'].forEach(function(b){hexes(b,function(c,r){var n=0,g=0;hex(b,c,r,function(i,d){n++;if(d.terrain[i]===24)g++;});if(g/n>.3)mk(b,c,r,'og','開豁地');});map(b,{24:0});});},
 BV130:function(){['3','4','5'].forEach(function(b){map(b,{40:50,41:50,42:50,51:50,52:50,203:50,206:50});});},
 BV134:function(){['W9','X8','Z8'].forEach(function(n){clr('5',n,{60:1},1);});var k=null;blds('4').forEach(function(q){if(q.indexOf('4:'+cr('P6').col+':'+cr('P6').row)>=0)k=q;});if(k){inHex(k,function(i,d){if(ST[d.terrain[i]])d.terrain[i]=ST[d.terrain[i]];});k.forEach(function(q){var p=q.split(':');mk('4',+p[1],+p[2],'st','石造');});}},
 BV135:function(){['20','21','23'].forEach(function(b){blds(b).forEach(function(k){if(k.length>1&&(b!=='23'||north(k)))two(k);});var W=[];hexes(b,function(c,r){if(ti(b,c,r)==='Woods')W.push([c,r]);});W.forEach(function(h){rub(b,h[0],h[1],'s');});map(b,{60:90,73:72});});},
 BV136:function(){var w=wasHill('3');flat('3','E4',true);flat('3','I7',false);woodMk('3',w,hillHex('3','E4'));}
};
var NB={BV3:['8','20','23'],BV4:['1','20'],BV9:['8','20'],BV10:['20','23'],BV124:['3','4'],BV126:['1'],BV127:['2','3','4'],BV129:['4','5'],BV130:['3','4','5'],BV134:['4','5'],BV135:['20','21','23'],BV136:['3']};
var BR20=[{x:898,y:350},{x:1100,y:531}]; /* 盤 20 のガリーの橋 */
function apply(){var id='';try{id=S.scen&&S.scen.sel||'';}catch(e){}var need=!MF_SSRT.off&&NB[id]||[],ok=need.length&&need.every(function(b){return !!D(b);}),sig=ok?id:'';if(sig===cur)return;
  Object.keys(P).forEach(function(b){if(D(b)){D(b).terrain.set(P[b].t);D(b).elevation.set(P[b].e);}});MK=[];RB={};RL=[];cur='';window.SSTV='base';
  if(ok){need.forEach(function(b){if(!P[b])P[b]={t:D(b).terrain.slice(),e:D(b).elevation.slice()};});try{R[id]();}catch(e){MF_SSRT.err=String(e&&e.stack||e);try{nmDbg('SSR の地形でエラー: '+(e.message||e));}catch(x){}}}
  cur=sig;window.SSTV=sig||'base';try{BTG=null;}catch(e){}try{LOS_SIG_TERRAIN_CACHE={};}catch(e){}}
window.MF_SSRT={apply:apply,blds:blds,done:function(i){var id='';try{id=S.scen.sel;}catch(e){}return cur===id&&(DONE[id]||[]).indexOf(i)>=0||id==='BV128'&&i===4;},mk:function(){return MK;},rub:function(){return RL;},fix:{},err:'',cur:function(){return cur;}};
/* 橋のヘクスで、中心の点だけ水・ガリーの画素になっている所(23BB5 など)は橋にする。どのシナリオでも、盤を読んだ時に 1 回 */
var FX={};function fixBr(b){if(FX[b]||!D(b))return;FX[b]=1;var o=[];hexes(b,function(c,r){var p=losHexCenterPx(c,r),d=D(b),x=Math.min(d.gridW-1,Math.round(p.x)),y=Math.min(d.gridH-1,Math.round(p.y)),i=x*d.gridH+y;if([8,30,32].indexOf(d.terrain[i])<0)return;var n=0,rd=0;hex(b,c,r,function(j,q,u,v){var z=q.terrain[j];if(z===82&&Math.hypot(u-x,v-y)<26)n++;if((z===65||z===66)&&Math.hypot(u-x,v-y)<9)rd++;});if(n<100||rd<40)return;for(var u=-3;u<=3;u++)for(var v=-3;v<=3;v++){var j=(x+u)*d.gridH+y+v;if(d.terrain[j]===d.terrain[i]&&(u||v)||!u&&!v){d.elevation[j]=0;}}d.terrain[i]=82;o.push(LOS_COL_LIST[c]+(r+(c%2?0:1)));});MF_SSRT.fix[b]=o;}
var oL=window.losLoadBoard;window.losLoadBoard=function(b){return oL.apply(this,arguments).then(function(d){try{fixBr(String(b));}catch(e){}apply();return d;});};
var oD=window.Draw;window.Draw=function(){try{apply();}catch(e){}return oD.apply(this,arguments);};
var oR=window.ASLFULL_RUB_HEXES;window.ASLFULL_RUB_HEXES=function(){var a=oR?oR():[];return RL.length?a.concat(RL):a;};
var oO=window.losHexOverrideAt;window.losHexOverrideAt=function(b,c,r){return oO.apply(this,arguments)||RB[b+':'+c+':'+r]||null;};try{losHexOverrideAt=window.losHexOverrideAt;}catch(e){}
/* 地図の印: 盤の絵とちがう所 */
var CL={rw:['#8a5a2a',.55,'#ffd9a8'],rs:['#6d7480',.6,'#f0f3f7'],wd:['#1f4d1c',.55,'#c9f5b8'],og:['#a9b75f',.8,'#26300a'],l0:['#a9b75f',.55,'#26300a'],l3:['#000000',0,'#ffe08a'],st:['#000000',0,'#dfe6ee'],br:['#8d8f94',.0,'#ffffff'],nb:['#5aa7d6',.55,'#062a40']};
(function(){var o=window.mfResSVG;window.mfResSVG=function(dl){var h='',rot=-(S_LOS.viewRot||0);try{MK.forEach(function(m){if(!S_LOS.boards.some(function(b){return String(b.id)===m.b;}))return;var g=losColRowToGlobalCanon(m.b,m.c,m.r),a=CL[m.t];if(!g)return;var d=losCanonicalToDisplay(g.x,g.y,dl),br=losBoardRotById(m.b);
  h+='<g class="mfSsrT" pointer-events="none">'+(m.t==='br'?brSvg(m,dl):'')+(a[1]?'<polygon points="'+losHexPolygonPoints(d.x,d.y,(br+(S_LOS.viewRot||0))%360)+'" fill="'+a[0]+'" fill-opacity="'+a[1]+'"/>':'')+'<text transform="rotate('+rot+' '+d.x+' '+d.y+')" x="'+d.x+'" y="'+(d.y+24)+'" text-anchor="middle" font-size="'+(m.x.length>5?9:11)+'" font-weight="900" fill="'+a[2]+'" stroke="#000" stroke-opacity="'+(a[2].charAt(1)<'5'?0:.7)+'" stroke-width="2.4" paint-order="stroke">'+m.x+'</text></g>';});}catch(e){MF_SSRT.err=String(e&&e.stack||e);}return h+(o?o(dl):'');};})();
function brSvg(m,dl){var q=losHexCenterPx(m.c,m.r),o=losHexCenterPx(m.c,m.r+1),g=losColRowToGlobalCanon(m.b,m.c,m.r),n=losColRowToGlobalCanon(m.b,m.c,m.r+1),A=losCanonicalToDisplay(g.x,g.y,dl),B=losCanonicalToDisplay(n.x,n.y,dl),ux=(B.x-A.x)/2,uy=(B.y-A.y)/2,L=Math.hypot(ux,uy)||1,x1=A.x-ux*1.02,y1=A.y-uy*1.02,x2=A.x+ux*1.02,y2=A.y+uy*1.02,s=L/(HT/2);return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#55585e" stroke-width="'+30*s+'"/><line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#cdb98a" stroke-width="'+22*s+'"/>';}
})();
