/* ---------- v649(sample-ui114): 夜戦(E1)を地図で — 見える距離(NVR)・照明・Gunflash・夜の射撃・潰走・回復・隠蔽 ----------
   S_LOS.nt={sc,nvr,f:最初の照明弾を撃ったか,fo:撃った Player Turn,ga:敵への攻撃で Gunflash が置かれたか,wc:NVR の DR を振った Player Turn,wt:結果の文,st:[{x,y,o}] 照明弾(盤外もあるので座標),gf:{ヘクス:Player Turn},u:{ヘクス:Player Turn+フェイズ} 照明弾を試した}。
   古い画面の夜戦パネル(S.aslNight)へは NVR だけ写す。作り方 dev/a2_build114.py */
var NTO=0,NTQ=null,NTC={k:'',m:{}},NTR=null,NTN='';
function ntOn(){try{return window.ASLFULL_NIGHT_NVR()!=null;}catch(e){return false;}}
function ntS(){var s=btScId(),n=S_LOS.nt;if(!n||n.sc!==s)n=S_LOS.nt={sc:s,nvr:6,st:[],gf:{},u:{}};return n;}
function ntSave(){try{saveState();}catch(e){}ntDraw();Draw();try{if(syOnl()){nmAsKick();MF_ON.push();}}catch(e){}}
function ntLog(t){try{logResult(function(){return {tabLbl:'夜戦',text:t,color:'#ffe08a',detail:null};});}catch(e){}}
function ntC(h){return losColRowToGlobalCanon(String(h.boardId!=null?h.boardId:h.bd),h.col,h.row);}
function ntK(h){return String(h.boardId!=null?h.boardId:h.bd)+':'+h.col+':'+h.row;}
/* 隣のヘクスの向き(盤の回転で 30° ずれる)。0〜60 度 */
function ntB0(){if(NTC.b0!=null&&NTC.bk===btScId())return NTC.b0;var b=(S_LOS.boards||[])[0],c=b&&losColRowToGlobalCanon(b.id,5,5),n=losMoveNeighborsColRow(5,5)[0],d=n&&losColRowToGlobalCanon(b.id,n.col,n.row);if(!c||!d)return 30;NTC.bk=btScId();return NTC.b0=((Math.atan2(d.y-c.y,d.x-c.x)*180/Math.PI)%60+60)%60;}
/* 2 点の間のヘクス数(盤外もよい) */
function ntDist(p,q){var dx=q.x-p.x,dy=q.y-p.y,b=ntB0()+30,m=0;for(var k=0;k<6;k++){var a=(b+60*k)*Math.PI/180;m=Math.max(m,dx*Math.cos(a)+dy*Math.sin(a));}return Math.round(m/(LOS_GEO_HEX_H*Math.cos(Math.PI/6)));}
function ntAng(d){var a=wdAll().dirFromDr(d),b=ntB0();return a==null?null:b+60*Math.round((a-b)/60);}
function ntMove(p,d,n){var a=ntAng(d)*Math.PI/180;return {x:p.x+Math.cos(a)*LOS_GEO_HEX_H*n,y:p.y+Math.sin(a)*LOS_GEO_HEX_H*n};}
function ntPx(p){var i=losHexIdentityAtGlobal(Math.round(p.x),Math.round(p.y));return i?String(i.boardId)+losHexNameFromColRow(i.col,i.row):'盤外';}
/* ---- 照明(E1.923・E1.94) ---- */
function ntLit(h){if(!ntOn()||!h)return false;if(h.lv===-1)return false;var n=ntS(),s=JSON.stringify([n.st,S_LOS.fireHexes||0,S_LOS.fireUp||0]);if(NTC.k!==s){NTC.k=s;NTC.m={};}var k=ntK(h);if(k in NTC.m)return NTC.m[k];var c=ntC(h),o=false;if(!c)return false;
  o=n.st.some(function(p){return ntDist(p,c)<=3;})&&!ntInt(h);
  if(!o){var L={};Object.keys(S_LOS.fireHexes||{}).forEach(function(q){if(S_LOS.fireHexes[q])L[q]=1;});Object.keys(S_LOS.fireUp||{}).forEach(function(q){L[q.split(':').slice(0,3).join(':')]=1;});o=Object.keys(L).some(function(q){var mx=rubMax(q),b=0,f=0;for(var i=0;i<=mx;i++){var z=ASLFULL_FIRE_ST(q,i);if(z===2)b++;else if(z===1)f=1;}if(q===k)return !!(b||f);if(!b)return false;var p=q.split(':'),g=losColRowToGlobalCanon(p[0],+p[1],+p[2]);if(!g||ntDist(g,c)>2*b)return false;var r=NTR(g.x,g.y,c.x,c.y,S_LOS.orchardSeason,S_LOS.grainSeason);return !(r&&r.blocked);});}
  return NTC.m[k]=o;}
/* 建物の中だけのヘクス(Interior Building Hex): 照明弾の光が届かず、撃てない */
function ntInt(h){var k=ntK(h);if(!/Building|Rowhouse|Multiple/i.test(clTer(k)))return false;var p=k.split(':'),L=losMoveNeighborsColRow(+p[1],+p[2]);return L.every(function(n){if(!n)return false;try{return mnBldSide(k,p[0]+':'+n.col+':'+n.row);}catch(e){return false;}});}
/* ---- Gunflash(E1.8〜E1.82): 撃った所と、Melee のヘクス ---- */
function ntMel(h){try{var H={bd:String(h.boardId!=null?h.boardId:h.bd),col:h.col,row:h.row,lv:h.lv||0},f=function(s){return lkUnits(H,s).some(function(u){return !u.conc;});};return f('f')&&f('e');}catch(e){return false;}}
function ntGf(h){return !!ntS().gf[ntK(h)]||ntMel(h);}
/* ---- 見えるか(E1.1・E1.101)。見えなければ理由 ---- */
function ntNo(a,b,r){if(r==null||r<=0)return '';var n=ntS().nvr;if(ntLit(b)||ntGf(b))return '';if(ntLit(a))return '夜: 照明の中からは、照明された所と Gunflash だけ見える(E1.101)';return r<=n?'':'夜: NVR '+n+' の外(E1.101)';}
(function(){var L=window.losCheckLOSGlobal;NTR=L;window.losCheckLOSGlobal=losCheckLOSGlobal=function(ax,ay,bx,by,q,g,opt){var R=L.apply(this,arguments);try{if(R&&!R.error&&!R.blocked&&R.range>0&&ntOn()){var A=losHexIdentityAtGlobal(Math.round(ax),Math.round(ay)),B=losHexIdentityAtGlobal(Math.round(bx),Math.round(by)),w=A&&B&&ntNo(A,B,R.range);if(w)R=Object.assign({},R,{blocked:true,blockingTerrain:w,blockingReason:'night',blockingHex:null,blockingPx:null});}}catch(e){console.log('ntLos',e);}return R;};})();
/* ---- 夜の LV +1 が付かない時(E1.7): 目標のヘクスに、射手より 1 レベル以上高い地形 ---- */
var NTT={};
function ntTop(h){var k=ntK(h)+(window.RUBV||'');if(k in NTT)return NTT[k];var c=ntC(h),e=losHexElevAt(String(h.boardId!=null?h.boardId:h.bd),h.col,h.row)||0,m=0;for(var x=-28;x<=28;x+=7)for(var y=-28;y<=28;y+=7){var X=Math.round(c.x+x),Y=Math.round(c.y+y),i=losHexIdentityAtGlobal(X,Y);if(!i||ntK(i)!==ntK(h))continue;var t=losTerrainInfoAtGlobal(X,Y);if(t&&!/Gully|Stream/.test(t.name||''))m=Math.max(m,(+t.h||0)+(t.half?.5:0));}return NTT[k]=e+m;}
function ntLvNo(){if(!S_LOS.pxA||!S_LOS.pxB)return '';var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);if(!a||!b||a.lv===-1)return '';var A={boardId:a.bd,col:a.col,row:a.row},e=(losHexElevAt(A.boardId,A.col,A.row)||0)+Math.floor(a.lv||0);return ntTop({boardId:b.bd,col:b.col,row:b.row})-e>=1?'目標のヘクスに、射手より 1 レベル以上高い地形がある':'';}
(function(){var o=window.aslLvHind;window.aslLvHind=aslLvHind=function(r){var v=o.apply(this,arguments)||0;try{if(v>0&&ntOn()&&ASLFULL_NIGHT_LV_ON()&&ntLvNo())v-=1;}catch(e){}return v;};})();
function ntNote(){if(!ntOn())return '';var b=hexOfPx(S_LOS.pxB),r=(S_LOS.result||{}).range,n=ntS().nvr,w='';if(!b)return '';try{w=ntLvNo();}catch(e){}return '<div class="rmNote" style="color:#ffe08a">夜(NVR '+n+'): '+(r>0?w?'LV +1 なし('+w+'、E1.7)':'LV +1(E1.7)、FFMO は消えない':'同じヘクスは LV なし')+(ntHid(b,r)?'。NVR の外の Gunflash を撃つので、目標は隠蔽と同じ(½、E1.81)':'')+'。撃つと Gunflash が置かれる(E1.8)</div>';}
function ntHid(b,r){return ntOn()&&r>ntS().nvr&&!ntLit(b);}
window.MF_NTC=function(v,b){try{return ntHid(b,(S_LOS.result||{}).range)?2:v;}catch(e){return v;}};
window.MF_NTFG=ntOn;window.MF_NTL=ntLit;window.MF_NTON=ntOn;
/* 隠蔽: 夜は、照明されていなければ移動・突撃で失わない(E1.31) */
window.MF_NTD=function(h){return ntOn()&&!ntLit(h);};
/* 撃った: 射手のヘクスに Gunflash。敵の部隊への攻撃なら、照明弾・Jitter Fire の条件(E1.91・E1.55)も満たす */
window.MF_NTS=function(){try{if(!ntOn())return;var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);if(!a||f9(a))return;var n=ntS(),k=ntK(a),foe=b&&!IJ.terrOnly&&['f','e'].some(function(s){return lkUnits(a,s).length&&lkUnits(b,lkOpp(s)).length;});if(n.gf[k]===smOrd()&&(n.ga||!foe))return;n.gf[k]=smOrd();if(foe)n.ga=1;try{if(syOnl())MF_ON.push();}catch(e){}}catch(e){console.log('ntGf',e);}};
function f9(a){return a.lv===-1&&MF_SWAT(a);}
/* ---- NVR の変化(E1.12・E1.15): Wind Change DR と同じ DR ---- */
function ntFirst(){return (+S.turn.cur||1)===1&&!(+S.turn.half);}
function ntWc(r,w){var n=ntS(),d=r!==6?0:w<=3?-1:w>=5?1:n.f?0:1,o=n.nvr;n.nvr=Math.max(2,Math.min(9,o+d));n.wc=smOrd();n.wt='DR '+r+'+'+w+': '+(r!==6?'赤が 6 でないので変わらない':d?'NVR '+o+' → '+n.nvr:'NVR は変わらない(白 4、照明弾の後)');ntLog('NVR Change '+n.wt+'(E1.12)');try{mfWndC(r+w);}catch(e){}if(r+w===2||r+w===12){NTO=0;RY.open=true;RY.mode='wx';RY.miss=null;ryDraw();}ntSave();}
/* ---- 照明弾(E1.91・E1.92) ---- */
function ntSd(){var p=rdPh(),me=nmSuSide(smPhs(smOrd()));return p==='pfph'?me:/^(mph|dfph)$/.test(p)?lkOpp(me):null;}
function ntSee(h,sd){var o=[];(nmSideList(lkOpp(sd))||[]).forEach(function(e){if(!e||e.off||e.hip||e.wiped||!e.grp)return;if(!rdItems(e.grp).some(function(u){return !u.x.conc&&!u.x.msk&&!u.x.dmy;}))return;var q=MF_FL.hOf(e),l=MF_FL.los(h,q);if(l&&!l.blocked&&(l.hindranceDrm||0)<6)o.push({h:q,r:l.range});});return o;}
function ntUs(){var sd=ntSd(),n=ntS(),o=[],u=smOrd()+rdPh();if(!sd||syOnl()&&sd!==nmSuSide(nmMyNatNow()))return o;(nmSideList(sd)||[]).forEach(function(e){if(!e||!e.grp||e.veh||e.gun||e.off||e.rd||e.wiped||(e.st||{}).ti)return;var h=MF_FL.hOf(e);if(h.lv===-1)return;rdItems(e.grp).forEach(function(q){var x=q.x;if(x.broken||x.pinned||x.berserk||x.dmy||x.hero||q.kind!=='smc'&&q.kind!=='mmc'||q.lbl==='1-4-9')return;var w=n.u[ntK(h)]===u?'このヘクスは、このフェイズにもう試した':ntInt(h)?'建物の内側のヘクスからは撃てない':'';if(!w&&!n.f&&!n.ga&&!ntSee(h,sd).length)w='最初の 1 発は、敵が見えるか、敵への攻撃で Gunflash が置かれた後(E1.91)';if(!w&&q.kind==='mmc'&&n.f&&n.fo!==smOrd()&&ntBeg(sd))w='指揮官以外は、フェイズの始めだけ(E1.921)';o.push({e:e,h:h,sd:sd,pid:q.pid,kind:q.kind,lbl:q.lbl,w:w});});});return o;}
/* もう動いた・撃ったか */
function ntBeg(sd){var p=rdPh(),me=nmSuSide(smPhs(smOrd()));if(p==='dfph')return true;return (nmSideList(me)||[]).some(function(e){var s=e&&e.st||{};return p==='pfph'?s.fired==='準備':s.mv;})||p==='mph'&&!!MF_MVA();}
/* 置き始めのヘクスがよいか(E1.922) */
function ntTapNo(H){var Q=NTQ,c=ntC(Q.h),t=ntC(H),d=ntDist(c,t);if(Q.m===3)return d===3?'':'ちょうど 3 ヘクス先を選んでください(いま '+d+')';if(d>6)return '6 ヘクスまでです(E1.922)';return Q.T.some(function(z){if(ntK(z)===ntK(H))return true;var g=ntC(z),L=Math.hypot(g.x-c.x,g.y-c.y);for(var s=0;s<=L;s+=4){var i=losHexIdentityAtGlobal(Math.round(c.x+(g.x-c.x)*s/L),Math.round(c.y+(g.y-c.y)*s/L));if(i&&ntK(i)===ntK(H))return true;}return false;})&&d>0?'':'目標(Gunflash か、見えている敵)のヘクスか、そこへの LOS の上を選んでください';}
function ntTg(){var Q=NTQ,o=ntSee(Q.h,Q.sd).filter(function(z){return z.r<9;}).map(function(z){return {boardId:z.h.bd,col:z.h.col,row:z.h.row};});Object.keys(ntS().gf).forEach(function(k){var p=k.split(':'),H={bd:p[0],col:+p[1],row:+p[2],lv:0},l=MF_FL.los(Q.h,H);if(k!==ntK(Q.h)&&l&&!l.blocked)o.push({boardId:p[0],col:+p[1],row:+p[2]});});return o;}
window.mfNt=function(a,x,y){var n=ntS(),Q=NTQ;
  if(a==='open'){NTO='p';ntDraw();return;}if(a==='close'){NTO=0;NTQ=null;ntDraw();Draw();return;}
  if(a==='wc'){ntWc(x||ryRoll(0),y||ryRoll(0));return;}
  if(a==='adj'){n.nvr=Math.max(2,Math.min(9,n.nvr+x));ntSave();return;}
  if(a==='gf'){NTO=NTO==='gf'?'p':'gf';ntDraw();btToast(NTO==='gf'?'Gunflash を置く・外すヘクスをタップ。終わったら「夜戦」の札':'');return;}
  if(a==='u'){var L=ntUs()[x];if(!L||L.w)return;NTQ={g:L.e.grp,pid:L.pid,lbl:L.lbl,kind:L.kind,h:L.h,sd:L.sd,at:smOrd()+rdPh()};ntDraw();return;}
  if(!Q)return;if(a==='no'){NTQ=null;NTO='p';ntDraw();Draw();return;}
  if(a==='use'){var d=x||ryRoll(0),c=Q.kind==='smc'?4:2;Q.u=d;n.u[ntK(Q.h)]=Q.at;Q.ok=d<=c;ntLog('照明弾: '+Q.lbl+'('+mnNm(ntK(Q.h))+') Usage dr '+d+(Q.ok?' ≤ ':' > ')+c+(Q.ok?'':' 撃てない')+'(E1.921)');if(Q.ok)Q.T=ntTg();ntSave();return;}
  if(a==='m'){if(!Q.ok||Q.c0)return;Q.m=x;if(x===1){Q.c0=ntC(Q.h);ntDraw();return;}NTO='tap';ntDraw();Draw();btToast(x===2?'目標のヘクスか、そこへの LOS の上(6 ヘクスまで)をタップ':'ちょうど 3 ヘクス先をタップ');return;}
  if(a==='pl'){if(!Q.c0)return;var r=x||ryRoll(0),w=y||ryRoll(0),e=Q.m===1?1:Q.m===2?Math.ceil(w/2):w,p=ntMove(Q.c0,r,e);n.st.push({x:Math.round(p.x),y:Math.round(p.y),o:smOrd()});if(!n.f){n.f=1;n.fo=smOrd();}Q.r=r;Q.w=w;Q.ex=e;Q.at2=ntPx(p);ntLog('照明弾: 方向 '+r+'・'+e+' ヘクス → '+Q.at2+'。3 ヘクス以内を照明(E1.922・E1.923)');ntSave();return;}};
/* ---- 画面 ---- */
function ntB(t,a,x,y,go){return sxB(t,'mfNt(\''+a+'\''+(x==null?'':','+x)+(y==null?'':','+y)+')',0,go);}
function ntHtml(){var n=ntS(),P=rdPh(),h='',Q=NTQ,sd=ntSd();
  h+='<div class="sxR"><span>Base NVR <b style="font-size:20px;color:#ffe08a">'+n.nvr+'</b> ヘクス(最小 2・最大 9、E1.15)</span>'+ntB('−','adj',-1)+ntB('+','adj',1)+'</div>';
  if(P==='rph'&&!ntFirst())h+=n.wc===smOrd()?sxP(esc(n.wt||'')):sxP('RPh の始め: 風と NVR の DR を 1 回で振ります(E1.12・B25.65)。')+'<div class="sxR sxW">'+ntB('🎲 風・NVR の DR','wc',null,null,1)+'</div>'+'<div class="sxR sxW"><span>出目を入れる(赤 6 の時だけ変わる)</span>'+[1,2,3,4,5,6].map(function(w){return ntB('6・'+w,'wc',6,w);}).join('')+'</div>';
  h+='<div style="font-weight:700;color:#ffe08a;margin-top:8px">照明弾(Starshell)</div>';
  if(Q){h+=sxP(esc(Q.lbl)+' @'+esc(mnNm(ntK(Q.h))));
    if(Q.u==null)h+=sxP('Usage dr: '+(Q.kind==='smc'?'指揮官は 4':'分隊・HS は 2')+' 以下で撃てます(E1.921)。')+'<div class="sxR sxW">'+ntB('🎲 Usage dr','use',null,null,1)+[1,2,3,4,5,6].map(function(v){return ntB(String(v),'use',v);}).join('')+ntB('やめる','no')+'</div>';
    else if(!Q.ok)h+=sxP('<b style="color:#ff8a70">dr '+Q.u+': 撃てない。</b>このフェイズ、このヘクスからはもう試せません。')+'<div class="sxR sxW">'+ntB('閉じる','no')+'</div>';
    else if(Q.at2)h+=sxP('<b style="color:#6fe08a">'+esc(Q.at2)+' に落ちた</b>(方向 '+Q.r+'・'+Q.ex+' ヘクス)。3 ヘクス以内を照明。この Player Turn の CCPh の終わりまで(E1.923)。')+'<div class="sxR sxW">'+ntB('続ける','no')+'</div>';
    else if(!Q.c0)h+=sxP('dr '+Q.u+': 撃てる。置き始めを選びます(E1.922)。')+'<div class="sxR sxW">'+ntB('自分のヘクス(1 ヘクスずれる)','m',1)+(Q.T&&Q.T.length?ntB('目標・LOS の上(白 dr の半分ずれる)','m',2):'')+ntB('ちょうど 3 ヘクス先(白 dr ずれる)','m',3)+'</div>';
    else h+=sxP('置き始め: '+esc(ntPx(Q.c0))+'。赤 = 方向、白 = ずれるヘクス数'+(Q.m===1?'(1 に固定)':Q.m===2?'の半分(切り上げ)':'')+'。')+'<div class="sxR sxW">'+ntB('🎲 落ちる所の DR','pl',null,null,1)+'</div>';}
  else if(!sd)h+=sxP('撃てるのは、手番の側の PFPh と、相手の MPh・DFPh だけです(E1.92)。');
  else{var L=ntUs();h+=L.length?L.map(function(u,i){return '<div class="sxR"><span>'+esc(mnNm(ntK(u.h)))+' '+esc(u.lbl.replace(/\[.*$/,''))+(u.w?' <small style="color:#8899aa">'+esc(u.w)+'</small>':'')+'</span>'+(u.w?'':ntB('撃つ','u',i))+'</div>';}).join(''):sxP('撃てる部隊はいません。');}
  h+='<div style="font-weight:700;color:#ffe08a;margin-top:8px">Gunflash</div>'+sxP('撃った部隊のヘクスに自動で置き、AFPh の終わりに外します。爆薬・地雷で付いた分は手で(E1.83〜E1.85)。いま: '+(Object.keys(n.gf).map(mnNm).join('・')||'なし'))+'<div class="sxR sxW">'+ntB('地図で置く・外す','gf')+'</div>';
  return h+sxP('<small style="color:#8899aa">夜: NVR の外は照明か Gunflash だけ見える。LV +1。複数ヘクスの射撃グループは不可(E1.75)。潰走は匍匐だけで、降伏・除去なし(E1.54)。DM は、回復の原 DR が混乱士気以下になるまで残る。</small>');}
function ntDraw(){var d=document.getElementById('mfSx');if(NTO!=='p'||!ntOn()){if(d&&d.dataset.nt)d.remove();ntChip();return;}if(SXO||SWO)return;if(!d){d=document.createElement('div');d.id='mfSx';d.onclick=function(e){e.stopPropagation();};document.body.appendChild(d);}d.dataset.nt=1;var b='';try{b=ntHtml();}catch(e){console.log('nt',e);}d.innerHTML=sxCss()+'<div class="zh"><span>夜戦(E1)</span><button onclick="event.stopPropagation();mfNt(\'close\')">閉じる</button></div>'+b;ntChip();}
function ntDue(){var n=ntS();return rdPh()==='rph'&&!ntFirst()&&n.wc!==smOrd()&&(!syOnl()||nmSuSide(nmMyNatNow())===nmSuSide(smPhs(smOrd())));}
function ntChip(){var c=document.getElementById('mfNtC'),map=document.querySelector('[onclick*="LosMapClick"]'),j=false;try{j=nmModeNow()==='judge'||nmModeNow()==='online';}catch(e){}if(!ntOn()||!map||!j||NTO==='p'||SXO||SWO||RY.open||IJ.open){if(c)c.remove();return;}if(!c){c=document.createElement('button');c.id='mfNtC';c.onclick=function(e){e.stopPropagation();mfNt(NTO==='tap'?'no':'open');};document.body.appendChild(c);}var due=ntDue(),t=92;['mfSxC','mfRlC','mfSwC'].forEach(function(i){if(document.getElementById(i))t+=46;});
  c.style.cssText='position:fixed;left:12px;top:'+t+'px;z-index:60;font:700 13px AppFont,AppJP,monospace;padding:8px 12px;border-radius:10px;border:1px solid '+(due?'#ffb347':'#39414f')+';background:'+(due?'#3a2a10':'#1c1f27ee')+';color:'+(due?'#ffd060':'#ffe08a')+';box-shadow:0 3px 10px #0008';var x=NTO==='tap'?'照明弾: やめる':(due?'● ':'')+'夜 NVR '+ntS().nvr;if(c.textContent!==x)c.textContent=x;}
(function(){var C0=window.LosMapClick;window.LosMapClick=function(ev){if(NTO==='tap'||NTO==='gf'){var H=null;try{H=losHexAtClient(ev.clientX,ev.clientY);}catch(e){}if(!H)return;H={boardId:String(H.boardId),col:H.col,row:H.row};if(NTO==='gf'){var n=ntS(),k=ntK(H);if(n.gf[k])delete n.gf[k];else n.gf[k]=smOrd();ntSave();return;}var w=ntTapNo(H);if(w){btToast(w);return;}NTQ.c0=ntC(H);NTO='p';ntDraw();Draw();return;}return C0.apply(this,arguments);};
  var W0=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=W0.apply(this,arguments);try{if(!ntOn())return h;var n=ntS(),H=LOS_GEO_HEX_H,b=ntB0(),v=-(S_LOS.viewRot||0),tx=function(c,t,f,s,w){return '<g class="ntT" pointer-events="none" transform="rotate('+v+' '+c.x+' '+c.y+')"><rect x="'+(c.x-w/2)+'" y="'+(c.y-33)+'" width="'+w+'" height="17" rx="5" fill="'+f+'" stroke="'+s+'" stroke-width="2"/><text x="'+c.x+'" y="'+(c.y-20)+'" text-anchor="middle" font-size="12" font-weight="900" fill="#111">'+t+'</text></g>';};
    n.st.forEach(function(p){var R=H*3.5/Math.cos(Math.PI/6),q=[];for(var k=0;k<6;k++){var a=(b+60*k)*Math.PI/180,c=losCanonicalToDisplay(p.x+Math.cos(a)*R,p.y+Math.sin(a)*R,dl);q.push(c.x+','+c.y);}h+='<polygon class="ntS" points="'+q.join(' ')+'" fill="#fff09a33" stroke="#ffdc50" stroke-width="5" stroke-dasharray="14 8" pointer-events="none"/>'+tx(losCanonicalToDisplay(p.x,p.y,dl),'★照明','#fff6b0','#ffdc50',50);});
    Object.keys(n.gf).forEach(function(k){var p=k.split(':'),g=losColRowToGlobalCanon(p[0],+p[1],+p[2]);if(g)h+=tx(losCanonicalToDisplay(g.x,g.y,dl),'Gunflash','#ff8a00','#fff',62);});
    if(NTO==='tap'&&NTQ){var c=ntC(NTQ.h);(S_LOS.boards||[]).forEach(function(B){for(var C=0;C<34;C++)for(var r=0;r<12;r++){var g=null;try{g=losColRowToGlobalCanon(B.id,C,r);}catch(e){}if(!g||ntDist(c,g)>6)continue;var i=losHexIdentityAtGlobal(Math.round(g.x),Math.round(g.y));if(!i||String(i.boardId)!==String(B.id)||i.col!==C||i.row!==r||ntTapNo({boardId:String(B.id),col:C,row:r}))continue;var z=losCanonicalToDisplay(g.x,g.y,dl);h+='<circle cx="'+z.x+'" cy="'+z.y+'" r="24" fill="#ffdc5033" stroke="#ffdc50" stroke-width="4" pointer-events="none"/>';}});}}catch(e){console.log('ntSvg',e);}return h;};
  var D0=window.Draw;window.Draw=Draw=function(){var x=D0.apply(this,arguments);try{ntTick();}catch(e){console.log('ntTick',e);}return x;};})();
/* 古くなった照明弾(CCPh の終わり)と Gunflash(AFPh の終わり)を外す。古い画面へ NVR を写す */
function ntTick(){if(!ntOn()){ntChip();return;}var n=ntS(),o=smOrd(),P=rdPh(),c=0;if(n.st.some(function(p){return p.o!==o;})){n.st=n.st.filter(function(p){return p.o===o;});c=1;}Object.keys(n.gf).forEach(function(k){if(n.gf[k]!==o||/^(rtph|aph|ccph)$/.test(P)){delete n.gf[k];c=1;}});Object.keys(n.u).forEach(function(k){if(n.u[k]!==o+P)delete n.u[k];});if(NTQ&&NTQ.at!==o+P){NTQ=null;if(NTO==='tap')NTO=0;}
  try{var s=ASLFULL_NIGHT_ST();s.nvr=n.nvr;s.star=!!n.f;}catch(e){}if(c)setTimeout(function(){rdSave();Draw();},0);if(ntDue()&&NTN!==o){NTN=o;setTimeout(function(){btToast('夜戦: 風と NVR の DR を振ってください(左上の札、E1.12)');},900);}ntDraw();}
window.MF_NT={s:ntS,lit:ntLit,gf:ntGf,no:ntNo,lv:ntLvNo,top:ntTop,us:ntUs,dist:ntDist,px:ntPx,q:function(){return NTQ;},mv:ntMove,c:ntC};
