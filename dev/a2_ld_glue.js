/* ---------- v640(sample-ui105): 車両が橋の下に入る・残留火力の橋の上と下(A8.21)・隠れた鉄条網と道路封鎖(A12.33)・HIP の砲の向き(A12.32)・進入ヘクスが塞がれていた記録(A2.5) ----------
   車両の橋の下も MF_FL の階 −1(橋のヘクスだけ)。S_LOS.fZb['国|進入ターン|ターン']=[塞がれた数,全部]。作り方 dev/a2_build105.py */
function brDepN(h){var b=brAt(h);return b&&b.w===32?'Shallow Stream':'Gully';}
/* 車両の 1 歩: 橋の上へは道路の辺だけ。道路でない辺・窪地の中からは橋の下へ(ガリー・小川の MP) */
function brVStep(a,T){var q=brStep(a,T,false,null);if(!q)return brAt(T)&&brRd(a,T)?brLane(brAt(T),a):null;if(q.un)return {un:1,nm:brDepN(T)};return q;}
function brVSync(M,rh){var a=rh[0],L=rh[rh.length-1];if(!a||!L)return;if(!a.bvk){a.bvk=1;if(M.fS===-1&&String(a.boardId)===String(M.orig.b)&&a.col===M.orig.c&&a.row===M.orig.r&&brUn(a)){a.brU=1;a.elev=-1;a.terrain=brDepN(a);}}MF_FL.put(M.eh,L.brU?-1:0);}
(function(){var o=window.mfVCancel;if(!o)return;window.mfVCancel=function(){var M=MF_MVA(),e=M&&M.eh,f=M&&M.fS||0,r=o.apply(this,arguments);if(e&&M.veh)try{MF_FL.put(e,f);saveState();Draw();}catch(x){}return r;};})();
function brVRows(k){if(!brUn({boardId:k.split(':')[0],col:+k.split(':')[1],row:+k.split(':')[2]}))return '';return rdAll().map(function(e,i){if(!e||!e.veh||e.off||mnK(e)!==k)return '';var u=MF_FL.of(e)===-1,b=function(on,l,v){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfBrV('+i+','+v+')">'+l+'</button>';};return rdRow(esc((rdV(e)||{}).lbl||'車両')+' は橋の',b(!u,'上',0)+b(u,'下',1));}).join('');}
window.mfBrV=function(i,v){var e=rdAll()[i];if(!e)return;try{if(window.nmOppLockSd&&nmOppLockSd()===rdSd(e)){nmOppLockMsg();return;}}catch(x){}try{nmBkSnap('車両の橋の上・下');}catch(x){}MF_FL.put(e,v?-1:0);rdSave();try{mfRmRe();}catch(x){}};
/* 残留火力: 橋の下の札 */
function brResRow(k){var p=k.split(':'),h={boardId:p[0],col:+p[1],row:+p[2]};if(!brUn(h))return '';var v=(S_LOS.residFP||{})[k+':-1']||0;return rdRow('残留火力(橋の下、A8.21)',[0,1,2,4,6,8,12].map(function(n){return '<button class="umB'+(v===n?' umOn':'')+'" onclick="event.stopPropagation();mfBrRes(\''+k+"',"+n+')">'+(n||'なし')+'</button>';}).join(''));}
window.mfBrRes=function(k,n){var R=S_LOS.residFP||(S_LOS.residFP={});if(n)R[k+':-1']=n;else delete R[k+':-1'];rdSave();try{mfRmRe();}catch(e){}};
/* 隠れた鉄条網は、持ち主の部隊には無いのと同じ(出入りに MF を払わない、A12.33) */
function wrAtV(h){return wrAt(mnK(h))&&!frHid('wire',h);}
/* 道路封鎖: 隠れている物は相手へ送らない。相手の地図で、こちらの物を消さない */
function rbHid(k){var p=k.split(':');return frHid('rb',{bd:p[0],col:+p[1],row:+p[2]});}
function rbHidX(a,bd,c,r){return rbSides().some(function(s){return rbHid(s.a)&&s.b&&(s.a===mnK(a)&&s.b===bd+':'+c+':'+r||s.b===mnK(a)&&s.a===bd+':'+c+':'+r);});}
function rbMask(o){if(!o.rbHexes)return o;var n={};Object.keys(o.rbHexes).forEach(function(k){if(!rbHid(k))n[k]=o.rbHexes[k];});o.rbHexes=n;return o;}
function rbOwn(){if(!frOn())return null;var o={},op=S_LOS.fOp||{};Object.keys(S_LOS.rbHexes||{}).forEach(function(k){if(!op['rb:'+k])o[k]=S_LOS.rbHexes[k];});return o;}
/* ---- 進入のヘクスが塞がれていた記録(自分の MPh の間、いまの様子を残す) ---- */
var ZBS='';
function znBSet(q,n){var B=[],cp=znLandC(),L={};BTG.nodes.forEach(function(N,j){if(q.z.f(j)&&znEdge(j))B.push(j);});if(!n||!B.length)return B;B.forEach(function(j){L[cp[j]]=1;});var o=[];BTG.nodes.forEach(function(N,i){if(L[cp[i]]&&znEdge(i)&&B.some(function(j){return cp[i]===cp[j]&&btDist(i,j)<=4*n;}))o.push(i);});return o;}
function znRec(){if(!S.turn||S.turn.phase!=='mph'||!curScen()||!btGraphReady())return;var c=curScen(),cur=+S.turn.cur||1,ats=null;try{var _n=smPhs(smOrd());ats=_n?nmSuSide(_n):null;}catch(e){}var s=btScId()+'|'+cur+'|'+S.turn.half+'|'+rdAll().map(function(e){return mnK(e)+(e.hip?'h':'');}).join()+JSON.stringify(S_LOS.fireHexes||0);if(s===ZBS)return;ZBS=s;
  Object.keys(c.f).forEach(function(n){var sd=nmSuSide(n);if(ats&&sd!==ats)return;var dn={};znObs(n).forEach(function(q){if(!q.en||!q.z||q.T>cur||cur-q.T>3||q.T<1)return;var B=znBSet(q,cur-q.T);if(!B.length)return;var id=n+'|'+q.T+'|'+B.slice(0,3).join('.')+'|'+cur;if(dn[id])return;dn[id]=1;(S_LOS.fZb=S_LOS.fZb||{})[btScId()+'|'+id]=[znBlkS(sd,B),B.length];});});}
function znBlkS(sd,B){return znBlk({veh:null,_sd:sd},B);}
/* 前のターンの記録: [塞がれた数, 全部] か null */
function znBGet(nat,q,cur){var n=cur-1-q.T;if(n<0)return null;var B=znBSet(q,n);return (S_LOS.fZb||{})[[btScId(),nat,q.T,B.slice(0,3).join('.'),cur-1].join('|')]||null;}
setInterval(function(){try{znRec();}catch(e){console.log('znRec',e);}},1200);
window.MF_LD=function(h){var k=brKey(h);return brVRows(k)+brResRow(k);};
Object.assign(window.MF_BR,{vstep:brVStep,vsync:brVSync});Object.assign(window.MF_FRT,{rbh:rbHidX});window.MF_ZNT.bget=znBGet;
