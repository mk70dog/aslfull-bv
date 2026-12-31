/* ---------- v634(sample-ui99): 窪地の縁(Crest 状態、B20.9)と、Wall Advantage を主張できる時期(B9.322) ----------
   st.cr={k:ヘクス,s:Crest カウンターの真ん中の辺 0〜5}。IN と同じ Location だが 1 レベル高い(LOS は floor 1)。守られる辺は s−1・s・s+1 のうち窪地の辺でないもの。
   窪地の中(INTO)への LOS がある相手には守りがない(B20.92)。作り方 dev/a2_build99.py */
var CRB=0,CRDP={},CRS=null;function crKs(){var s=(S.scen&&S.scen.sel)||'';if(s!==CRS){CRS=s;CRDP={};}}
function crT(h){return {boardId:String(h.boardId!=null?h.boardId:h.bd),col:h.col,row:h.row};}
/* 窪地のヘクス: 絵が少しでもあればガリー(B19.1)。林との組み合わせも含む。橋のあるヘクスは br=1(Crest なし、B20.9) */
function crHx(h){crKs();var T=crT(h),k=mnK(T),z=CRDP[k];if(z)return z;var g=losColRowToGlobalCanon(T.boardId,T.col,T.row),n=0,b=0,m=0;if(!g||!LOS_BOARD_DATA[T.boardId])return {d:0,br:0};
  for(var x=-28;x<=28;x+=4)for(var y=-28;y<=28;y+=4){var X=Math.round(g.x+x),Y=Math.round(g.y+y),i=losHexIdentityAtGlobal(X,Y);if(!i||i.col!==T.col||i.row!==T.row||String(i.boardId)!==T.boardId)continue;m++;var t=(losTerrainInfoAtGlobal(X,Y)||{}).name||'';if(/Gully|Stream|Sunken/.test(t))n++;else if(/Bridge/.test(t))b++;}
  return CRDP[k]={d:n>=m*.12&&!/^Water|Canal/.test(clTer(k))?1:0,br:b>=m*.05?1:0};}
function crDep(h){if(!h)return false;var z;try{z=crHx(h);}catch(e){return false;}return !!z.d&&!z.br&&wlE(crT(h))<=0;}
/* 林などとガリーが重なるヘクス: 入る MF は足し算(林 2 + ガリー 2 = 4、B19.4)。MPh・APh・RtPh の歩兵 */
function crMix(h){try{var z=crHx(h);return !!z.d&&!z.br&&!/Gully|Stream|Sunken|Open Ground|Bridge|Road|^$/.test(clTer(mnK(crT(h))));}catch(e){return false;}}
(function(){var o=window.ASLFULL_ROUTE_MF;window.ASLFULL_ROUTE_MF=function(last,bd,c,r,info,mc){var x=o?o.apply(this,arguments):null;if(x&&(x.err||x.aslCanal||x.aslFactory))return x;var m=x||mc;if(!m||m.cost==null||!crMix({boardId:bd,col:c,row:r}))return x;return Object.assign({},m,{cost:m.cost+2,gulMix:1});};})();
/* 辺 k を窪地が横切るか(辺の上に窪地の絵がある) */
function crDs(h,k){crKs();var T=crT(h),id=mnK(T)+'/'+k;if(CRDP[id]!=null)return CRDP[id];var n=ibG(T,k),r=false;if(n&&crHx(n).d){var q=ibEs(T,k),c=0;for(var t=0.12;t<=0.881;t+=0.04){var i=null;try{i=losTerrainInfoAtGlobal(Math.round(q[0].x+(q[1].x-q[0].x)*t),Math.round(q[0].y+(q[1].y-q[0].y)*t));}catch(e){}if(i&&/Gully|Stream|Sunken/.test(i.name))c++;}r=c>=2;}return CRDP[id]=r;}
function crSides(h){var o=[];for(var k=0;k<6;k++)if(ibG(crT(h),k)&&!crDs(h,k))o.push(k);return o;}
function crFr(h,s){return [s-1,s,s+1].map(bpM6).filter(function(k){return !crDs(h,k);});}
function crOf(e){var c=e&&e.st&&e.st.cr;return e&&e._cr?e._cr.s:c&&c.k===mnK(e)&&crDep(e)?c.s:null;}
function crNm(h,s){var n=ibG(crT(h),s);return n?mnNm(mnK(n))+' 側':'盤外側';}
function crInf(e){return !!(e&&e.grp&&!e.veh&&!e.gun&&!e.rd);}
function crGo(e){return rdItems(e.grp).every(function(u){return !u.x.broken&&!u.x.berserk;})&&rdItems(e.grp).length>0;}
/* A→B の線が h の守られる辺を越えるか */
function crThru(h,s,A,B){var T=crT(h);return crFr(h,s).some(function(k){var q=ibEs(T,k);return ibX(A,B,q[0],q[1]);});}
function crAt(w){var h=hexOfPx(S_LOS['px'+w]);if(!h||h.lv||!crDep(h))return null;var L=shRaw(h,'f').concat(shRaw(h,'e')).filter(crInf);if(!L.length)return null;var c=L.filter(function(e){return crOf(e)!=null;});return c.length?{h:h,c:c,n:L.filter(function(e){return crOf(e)==null;})}:null;}
/* 撃つ側: 1=Crest の部隊が撃つ。両方いれば IJ.crA で選ぶ */
function crA(){var q=crAt('A');if(!q)return 0;return q.n.length&&IJ.crA==='in'?0:1;}
function crSkip(h,e){if(!crInf(e))return false;if(h.ab==='A'){var q=crAt('A');return !!(q&&q.n.length&&(crOf(e)!=null)!==(crA()===1));}if(h.ab==='B')return CRB===1&&crOf(e)==null&&!!crAt('B');return false;}
(function(){var L=window.losCheckLOSGlobal;window.losCheckLOSGlobal=losCheckLOSGlobal=function(ax,ay,bx,by,q,g,opt){var ab=false,fa=0,b=null;try{ab=!opt&&S_LOS.pxA&&S_LOS.pxB&&ax===S_LOS.pxA.x&&ay===S_LOS.pxA.y&&bx===S_LOS.pxB.x&&by===S_LOS.pxB.y;if(ab){fa=crA();b=crAt('B');}}catch(e){}
    if(!ab||!fa&&!b){if(ab)CRB=0;return L.apply(this,arguments);}var fl=function(k){return Math.max(0,MF_FL.cur(k));},go=function(y){var fA=fa?1:fl('A'),fB=y?1:fl('B');return fA||fB?L.call(this,ax,ay,bx,by,q,g,{floorA:fA,floorB:fB,soloFl:true}):L.call(this,ax,ay,bx,by,q,g);},R=go(0);CRB=0;
    try{if(b&&(!R||R.error||R.blocked||(R.hindranceDrm||0)>=6)){var R1=go(1);if(R1&&!R1.error&&!R1.blocked&&(R1.hindranceDrm||0)<6){CRB=1;R=R1;}}}catch(e){console.log('crLos',e);}return R;};
  var o=losComputeApplyData;window.losComputeApplyData=losComputeApplyData=function(){var d=o.apply(this,arguments);try{if(d&&CRB===1){var t=crTem();if(t>(d.tem||0)&&!crInd()){d.tem=t;d.temId='foxhole';}}}catch(e){console.log('crTem',e);}return d;};})();
function crInd(){return !!(IJ.open&&IJ.sh&&/^(gun|ma)$/.test(IJ.sh.k)&&(gunData()||{}).gsType==='MTR');}
/* 目標の Crest の部隊の守り: 全員が守られる辺から撃たれている時だけ +2 */
function crTem(){var b=crAt('B');if(!b||CRB!==1)return 0;return b.c.every(function(e){return crThru(b.h,crOf(e),S_LOS.pxA,S_LOS.pxB);})?2:0;}
/* 撃つ側が守られる辺の外を撃つ: 地域射撃(B20.94) */
function crHalf(){if(crA()!==1)return false;var q=crAt('A');return q.c.some(function(e){return !crThru(q.h,crOf(e),S_LOS.pxA,S_LOS.pxB);});}
function crFx(F){if(crHalf()){if(!F.aslMount){F.aslMount='crest';F.aslMountK=.5;}else F.aslMountK=(F.aslMountK!=null?F.aslMountK:ASLFULL_MOUNT_FACTOR(F))*.5;}}
function crNo(w){if(crA()!==1)return false;var m='';if(!w){var g=(getFireState().grps||[])[0];if(g&&(g.sw||[]).some(function(u){return /^(mmg|hmg|50|mtr)/i.test(u);}))m='Crest 状態の部隊が撃てる SW は、LMG・DC・軽対戦車兵器・FT だけです(B20.95)';}else if(IJ.sh&&IJ.sh.k==='gun')m='砲は Crest 状態から撃てません(B20.95)';if(m)btToast(m);return !!m;}
function crNote(){var h='',a=crAt('A'),b=crAt('B'),N=function(x){return '<div class="rmNote" style="color:#8fd0a8">'+x+'</div>';};if(a){if(a.n.length)h+=it('撃つ部隊','縁(Crest)と窪地の中では見える所が違う',bt(crA()===1,'縁の部隊',"mfCrA('cr')")+bt(crA()!==1,'中の部隊',"mfCrA('in')"));if(crA()===1)h+=N('窪地の縁(Crest)から撃つ'+(crHalf()?': 守られる辺の外なので FP ½(B20.94)':''));}
  if(b)h+=N(CRB===1?'縁(Crest)の部隊だけが目標: '+(crTem()?'守られる辺からなので壕と同じ +2(B20.91)':'守られる辺を通らないので守りなし(B20.92)')+(b.n.length?'。窪地の中の部隊には当たらない(B20.92)':''):'窪地の中まで見えるので、縁(Crest)の守りはない。中の部隊も同じ DR(B20.92)');return h;}
window.mfCrA=function(v){IJ.crA=v;IJ.dirty=true;IJ.prepKey=null;IJ.miss=null;try{LosRunPixel();}catch(e){}setTimeout(function(){IJ.dirty=true;mfIjDraw();},250);};
/* ---- 部隊のメニュー(配置と直し) ---- */
function crRow(g,e){if(!crInf(e)||!crDep(e)||wlLv(e))return '';var s=crOf(e),b=function(on,l,v){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfCrSt(\''+g+"',"+v+')">'+l+'</button>';};return rdRow('<span style="display:block;min-width:0">窪地の縁(Crest、B20.9)<br><small style="color:#8899aa">'+(s==null?'縁に上がると、選んだ辺とその両隣が守られる':'守られる辺: '+esc(crFr(e,s).map(function(k){return crNm(e,k);}).join('・')))+'</small></span>',b(s==null,'中',-1)+crSides(e).map(function(k){return b(s===k,esc(crNm(e,k)),k);}).join(''));}
window.mfCrSt=function(g,s){var e=enE(g);if(!e)return;try{if(window.nmOppLockSd&&nmOppLockSd()===rdSd(e)){nmOppLockMsg();return;}}catch(x){}var st=nmStOf(e);e.st=e.st||st;if(s<0)delete e.st.cr;else{if(!crGo(e)){btToast('Crest 状態になれるのは統制の部隊だけです(B20.91)');return;}e.st.cr={k:mnK(e),s:s};}WLS='';rdSave();try{mfRmRe();}catch(x){}Draw();};
/* ---- 移動(B20.91・B20.93) ---- */
function crMv(M,rh){var a=rh[0],L=rh[rh.length-1],o=M.orig&&M.orig.st&&M.orig.st.cr;if(!a.cr0k){a.cr0k=1;if(o&&!R0off()&&o.k===mnK(a)&&crDep(a)){a.cr=o.s;crUp(a,1);}}var e=M.eh;e.st=e.st||{};if(L.cr!=null)e.st.cr={k:mnK(L),s:L.cr};else delete e.st.cr;}
function R0off(){return !!(S_LOS.route&&S_LOS.route.offEntry);}
function crUp(h,v){if(h.elev!=null&&!!h.crE!==!!v){h.elev+=v?1:-1;h.crE=v?1:0;}}
/* 前のヘクスから入った辺 */
function crIn(rh){var L=rh[rh.length-1],P=rh[rh.length-2];if(!P||L.crS||mnK(P)===mnK(L))return null;for(var k=0;k<6;k++){var n=ibG(crT(L),k);if(n&&mnK(n)===mnK(P))return crDs(L,k)||crDep(P)&&P.cr==null?null:k;}return null;}
function crCot(L){var c=2;try{var r=losMoveCostForInfo(losHexTerrainInfoGlobal({boardId:L.boardId,col:L.col,row:L.row,id:L.boardId+':'+L.col+':'+L.row}));if(r&&r.cost!=null)c=r.cost;}catch(e){}return c+(crMix(L)?2:0);}
function crBar(M,rh,B){var L=rh&&rh[rh.length-1];if(!L||M.veh||M.atk||M.gp||L.floor||!crDep(L))return '';if(L.cr!=null)return '<div class="mvH" style="color:#8fd0a8">窪地の縁(Crest)。守られる辺へは +1 MF で出られる(B20.93)</div>'+B('⬇ 縁から中へ','mfCrMv(-1)',0,'+'+crCot(L)+' MF(B20.93)');if(!crGo(M.eh))return '';var h='',i=crIn(rh);
  if(i!=null)h+=B('⬆ 縁(Crest)で入る','mfCrMv('+i+',1)',0,'MF −1(B20.91)。臨機射撃の前に');return h+'<div class="mvH">縁(Crest)に上がる +2 MF(B20.91)。真ん中の辺:</div><div style="display:flex;gap:3px;flex-wrap:wrap">'+crSides(L).map(function(k){return '<button class="mvB" style="flex:1 1 44%;min-width:0;padding:6px 0" onclick="event.stopPropagation();mfCrMv('+k+')">'+esc(crNm(L,k).replace(' 側',''))+'</button>';}).join('')+'</div>';}
window.mfCrMv=function(s,en){var M=MF_MVA(),R=S_LOS.route,L=R&&R.hexes[R.hexes.length-1];if(!M||!L||M.atk)return;if(en){if(L.crS)return;L.cost-=1;L.moveCum-=1;L.cum-=1;R.totalCost-=1;L.cr=s;L.crS=1;crUp(L,1);S_LOS.routeError=null;Draw();return;}
  var c=s<0?crCot(L):2;if(M.enc&&R.hexes.length===1)c*=2;var t=losCurrentUnitMF()||0;if(t&&MF_MVU()+c>t+1e-9){btToast('MF が足りません(+'+c+' MF、B20.9)');return;}
  var e0=L.elev-(L.crE?1:0),h={boardId:L.boardId,col:L.col,row:L.row,cost:c,moveCum:L.moveCum+c,cum:L.moveCum+c,terrain:L.terrain,onRoad:false,roadOk:false,elev:e0,climbing:false,bogRequired:false,wreckCnt:0,wreckAddCost:0,vcaChange:true,entStep:true,crS:1};if(s>=0){h.cr=s;crUp(h,1);}R.hexes.push(h);R.totalCost=h.moveCum;S_LOS.routeError=null;Draw();};
/* 縁から出られる辺か(経路の計算から)。'' なら可 */
window.MF_CRX=function(last,b,c,r){if(last.cr==null)return '';var T=crT(last);for(var k=0;k<6;k++){var n=ibG(T,k);if(n&&String(n.boardId)===String(b)&&n.col===c&&n.row===r)return crFr(T,last.cr).indexOf(k)>=0&&!crHx(n).d?'':'縁(Crest)から出られるのは、同じ側の窪地でないヘクスだけです。先に「縁から中へ」(B20.93)';}return '';};
/* ---- 突撃 ---- */
function crAdvB(M){if(!M||!M.eh||!crInf(M.eh)||!crDep(M.eh)||wlLv(M.eh))return '';var s=crOf(M.eh);return '<div class="rtRow" style="margin-top:6px;flex-wrap:wrap"><span style="font-size:12px;color:#8fd0a8">'+(s==null?'縁(Crest)に上がるだけの突撃(B20.91):':'守られる側へは普通の突撃。ほかのヘクスへは、中へ下りる MF も足して A4.72 の CX を見る(B20.93 例)。中へ下りるだけ:')+'</span>'+(s==null?crSides(M.eh).map(function(k){return '<button class="umB" onclick="event.stopPropagation();mfCrAdv('+k+')">'+esc(crNm(M.eh,k))+'</button>';}).join(''):'<button class="umB" onclick="event.stopPropagation();mfCrAdv(-1)">⬇ 中へ</button>')+'</div>';}
window.mfCrAdv=function(s){var M=MF_ADV;if(!M||!M.eh)return;try{nmBkSnap('Crest');}catch(e){}M.eh.st=M.eh.st||{};if(s<0)delete M.eh.st.cr;else M.eh.st.cr={k:mnK(M.eh),s:s};MF_ADV=null;advBar();WLS='';rdSave();rtDraw();Draw();btToast(s<0?'縁から窪地の中へ下りた':'縁(Crest)に上がった: '+crNm(M.eh,s)+'(B20.91)');};
/* ---- 混乱した部隊は RtPh に縁を離れる(B20.96)。ヘクスを出たら消える ---- */
var CRP='';function crTick(){var p=rdPh(),q=CRP;CRP=p;var M=null,n=[];try{M=MF_MVA();}catch(e){}rdAll().forEach(function(e){if(!e||!e.st||!e.st.cr||M&&M.eh===e)return;if(crOf(e)==null){delete e.st.cr;return;}if(q==='rtph'&&p!=='rtph'&&crInf(e)&&rdItems(e.grp).some(function(u){return u.x.broken;})){delete e.st.cr;n.push(mnNm(mnK(e)));}});if(n.length)setTimeout(function(){btToast('混乱した部隊が縁(Crest)から窪地の中へ: '+n.join('・')+'(B20.96)');},900);}
/* ---- 白兵戦(B20.94): 縁の部隊への攻撃 −2、縁の部隊の攻撃 +2 ---- */
function crCc(x){try{if(!x||!x.lk||!CCG||CCG.crx)return false;return crOf(enE(x.lk.g))!=null;}catch(e){return false;}}
(function(){var d=prdDel,a=prdAtk;prdDel=function(x){return d(x)+(crCc(x)?-2:0);};prdAtk=function(A){return a(A)+(A.some(crCc)?2:0);};})();
function crCcNote(){var G=CCG;if(!G||!G.lk||!crDep(G.lk.h))return '';var x=G.crx;G.crx=0;var on=(G.A||[]).concat(G.D||[]).some(crCc);G.crx=x;return on?it('窪地の縁(Crest)','縁の部隊への攻撃 −2、縁の部隊の攻撃 +2。守られる辺から入って来たばかりの敵とは修正なし。Melee が続くなら縁を離れる(B20.94)',bt(!x,'−2 / +2',"mfCrCc(0)")+bt(!!x,'修正なし',"mfCrCc(1)"),'ij2W'):'';}
window.mfCrCc=function(v){CCG.crx=v;ccResetAtk();ryDraw();};
function crMel(){var G=CCG;if(!G)return;G.A.concat(G.D).forEach(function(x){try{var e=x.lk&&enE(x.lk.g);if(e&&e.st&&e.st.cr)delete e.st.cr;}catch(z){}});rdSave();}
/* ---- 地図の印: 守られる辺 ---- */
(function(){var o=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=o.apply(this,arguments),see={};try{rdAll().forEach(function(e){if(!crInf(e))return;var s=crOf(e);if(s==null||see[mnK(e)+s])return;see[mnK(e)+s]=1;var T=crT(e);try{if(!bpC(T)||!bpC(T).x&&bpC(T).x!==0)return;}catch(z){return;}crFr(T,s).forEach(function(k){var _q=ibEs(T,k);if(!_q||!bpC(T))return;var q=_q.map(function(z){var c=bpC(T);return losCanonicalToDisplay(c.x+(z.x-c.x)*.86,c.y+(z.y-c.y)*.86,dl);});if(!q[0]||!q[1])return;var l=function(c,w){return '<line x1="'+q[0].x+'" y1="'+q[0].y+'" x2="'+q[1].x+'" y2="'+q[1].y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';};h+='<g class="crB" pointer-events="none">'+l('#0008',9)+l('#6fe0a0',5)+'</g>';});});}catch(x){console.log('crSVG',x);}return h;};
  var D0=window.Draw;window.Draw=Draw=function(){try{crTick();}catch(e){console.log('crTick',e);}return D0.apply(this,arguments);};})();
/* ---- Wall Advantage を主張できる時期(B9.322) ---- */
var WAF={};
function waNow(e){return rdTk()+rdPh();}
/* 分け合う辺の敵が全部失った時は、その場で主張できる */
function waTick(A){A.forEach(function(e){var id=mnK(e)+(e.grp||e.vid||''),n=wlHas(e)?0:wlFoe(e).length,q=WAF[id];if(q&&q.n>0&&!n&&!wlHas(e))q.ev=waNow(e);WAF[id]={n:n,ev:q&&q.ev||''};});}
function waOk(e){var p=rdPh(),own=false;try{own=nmSuSide(smPhs(smOrd()))===rdSd(e);}catch(x){}if(!p||p==='rph')return 'RPh の終わり(と配置の時)';if(own&&/^(mph|aph)$/.test(p))return '自分の '+p.replace('mph','MPh').replace('aph','APh');var q=WAF[mnK(e)+(e.grp||e.vid||'')];if(q&&q.ev===waNow(e))return '分け合う辺の敵が全部失った';return '';}
window.MF_CR={hx:crHx,mv:function(M,rh){if(crInf(M.eh))crMv(M,rh);},of:crOf,dep:crDep,ds:crDs,sides:crSides,fr:crFr,b:function(){return CRB;},tem:crTem,half:crHalf,a:crA};
