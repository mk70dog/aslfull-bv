/* ---------- v620(sample-ui85): 壁・生垣の TEM(B9.3)、Wall Advantage(B9.32)、Hull Down(D4.2・D4.21・B9.36) ----------
   st.wa={k:ヘクス,m:1 自分で主張 / 0 必須(B9.323)}。wlSd(h)=ヘクスの壁・生垣の辺。wlTm=その目標への TEM(壁 2・生垣 1、B9.33 で減る)。
   HD は車両が石壁の TEM を受ける時(武器の直接射撃だけ)。車体命中(赤 ≥ 白)は外れ、CH は砲塔(C3.9)。 */
var WLN={},WLQ=null,WLS='';
function wlNm(a,b){var ka=mnK(a),kb=mnK(b),key=ka<kb?ka+'|'+kb:kb+'|'+ka;if(WLN[key])return WLN[key];var p=losColRowToGlobalCanon(a.boardId,a.col,a.row),q=losColRowToGlobalCanon(b.boardId,b.col,b.row);if(!p||!q)return {n:'',f:0};
  var mx=(p.x+q.x)/2,my=(p.y+q.y)/2,dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,c={Wall:0,Hedge:0},N=0,any=0;for(var t=-0.22;t<=0.221;t+=0.055){N++;for(var o=-5;o<=5;o++){var i=null;try{i=losTerrainInfoAtGlobal(Math.round(mx-uy*L*t+ux*o),Math.round(my+ux*L*t+uy*o));}catch(e){}if(i){any=1;if(/^(Wall|Hedge)$/.test(i.name)){c[i.name]++;break;}}}}
  var n=c.Wall>=c.Hedge?'Wall':'Hedge',f=c[n]/N,r=f>=0.25?{n:n,f:f}:{n:'',f:0};if(any)WLN[key]=r;return r;}
function wlE(h){var v=null;try{v=losHexElevAt(String(h.boardId),h.col,h.row);}catch(e){}return v==null?0:v;}
/* h の辺の壁・生垣。高さの違う 2 ヘクスの間なら低い方のヘクスだけのもの(B9.35) */
function wlSd(h){var o=[],T={boardId:String(h.boardId),col:h.col,row:h.row};for(var k=0;k<6;k++){var n=ibG(T,k);if(!n)continue;var w=wlNm(T,n);if(!w.n)continue;var a=wlE(T),b=wlE(n);if(a>b)continue;o.push({k:k,n:n,w:w.n,f:w.f,df:a<b});}return o;}
function wlLv(e){return e.veh||!window.MF_FL?0:MF_FL.of(e);}
function wlT0(e){if(bpOf(e)||ibOf(e))return 0;return Math.max(0,cvTem({bd:String(e.boardId),col:e.col,row:e.row}));}
/* 主張できる辺。Bypass 中は沿った辺と、その両隣(B9.32) */
function wlEs(e){var L=wlSd(e),b=bpOf(e),es=b?[b.e]:ibOf(e)?ibOf(e).es:null;if(es){var ok={};es.forEach(function(k){ok[k]=ok[bpM6(k+1)]=ok[bpM6(k+5)]=1;});L=L.filter(function(s){return ok[s.k];});}return L;}
/* B9.32 の条件。'' なら主張できる */
function wlNo(e){if(e.off||e.rd||e.gun&&!e.veh)return '壁を主張できない';if(wlLv(e)!==0)return '地上の階だけ(B9.32)';var h={boardId:e.boardId,col:e.col,row:e.row},sd=rdSd(e);if(!wlEs(e).length)return '壁・生垣の辺がない';
  if(e.veh){var v=rdV(e),st=nmStOf(e);if(st.aband||!rdHasCrew(e))return '放棄・乗員なし';if(!(v.ma||v.mg&&(v.mg.cmg||v.mg.bmg||v.mg.aamg||v.mg.rmg)||v.gun||!v.unarmored))return '武器がない';if(wlT0(e)>=1)return '車両は、ヘクスの中の TEM を受けられるなら主張できない(B9.32)';}
  else{var I=rdItems(e.grp);if(!I.length)return '部隊がいない';if(I.every(function(u){return u.x.broken||u.x.unarmed;}))return '混乱・非武装(B9.32)';if(I.every(function(u){return u.x.hip;}))return 'HIP';var en=null,wr=null;try{en=ASLFULL_ENT_AT(e.boardId,e.col,e.row);}catch(z){}if(en&&!nmStOf(e).abvEnt)return 'たこつぼ・塹壕の中(B9.32)';if(nmStOf(e).wire)return '鉄条網の上(B9.32)';}
  if(rdAll().some(function(o){return o&&o!==e&&!o.off&&!o.gun&&(o.grp||o.veh)&&rdSd(o)!==sd&&rdHere(o,h)&&!(o.grp&&rdItems(o.grp).every(function(u){return u.x.hip;}))&&!(o.veh&&nmStOf(o).aband);}))return '同じ Location に敵がいる(B9.32)';return '';}
function wlHas(e){var s=nmStOf(e).wa;return !!(s&&s.k===mnK(e));}
/* 辺を分け合うヘクスで、敵がもう持っているか(B9.321) */
function wlFoe(e){var sd=rdSd(e),L=wlEs(e);return rdAll().filter(function(o){return o&&(o.grp||o.veh)&&!o.off&&rdSd(o)!==sd&&wlHas(o)&&L.some(function(s){return !s.df&&rdHere(o,s.n)&&wlEs(o).some(function(q){return rdHere(e,q.n);});});});}
function wlOn(){try{return nmModeNow()==='judge';}catch(e){return true;}}
/* 必須の主張(B9.323)と、条件をなくした時の取り消し(B9.322) */
function wlSync(){if(!wlOn()||!S_LOS.boards||!S_LOS.boards.length)return;var A=rdAll().filter(function(e){return e&&(e.grp||e.veh);}),sig=A.map(function(e){return mnK(e)+(e.grp||e.vid||e.veh)+(e.rd?1:0)+wlLv(e)+(e.st&&e.st.wa?e.st.wa.k+e.st.wa.m:'')+(e.st&&(e.st.aband||e.st.wire)?1:0)+(bpOf(e)?'b':'')+(e.grp?rdItems(e.grp).map(function(u){return u.x.broken?1:0;}).join(''):'');}).join();if(sig===WLS)return;var ch=0,NO=A.map(wlNo);
  A.forEach(function(e,i){if(e.st&&e.st.wa&&(!wlHas(e)||NO[i])){delete e.st.wa;ch=1;}});
  var ph=nmSuSide(smPhs(smOrd())),O=A.map(function(e,i){return i;}).filter(function(i){return !NO[i]&&!wlHas(A[i])&&wlT0(A[i])<1;}).sort(function(a,b){return (rdSd(A[a])===ph?1:0)-(rdSd(A[b])===ph?1:0);});
  O.forEach(function(i){var e=A[i];if(!wlFoe(e).length){nmStOf(e);e.st=e.st||{};e.st.wa={k:mnK(e),m:0};ch=1;}});
  if(ch)rdSave();WLS=ch?'':sig;}
/* 辺を越える所に壁の絵があるか(なければ道路・切れ目) */
function wlGap(A,B,s,nm){var d=(B.x-A.x)*(s[1].y-s[0].y)-(B.y-A.y)*(s[1].x-s[0].x);if(!d)return false;var t=((s[0].x-A.x)*(s[1].y-s[0].y)-(s[0].y-A.y)*(s[1].x-s[0].x))/d,x=A.x+(B.x-A.x)*t,y=A.y+(B.y-A.y)*t,L=Math.hypot(B.x-A.x,B.y-A.y)||1,ux=(B.x-A.x)/L,uy=(B.y-A.y)/L;for(var o=-9;o<=9;o++)for(var w=-2;w<=2;w++){var i=null;try{i=losTerrainInfoAtGlobal(Math.round(x+ux*o-uy*w),Math.round(y+uy*o+ux*w));}catch(e){}if(i&&/^(Wall|Hedge)$/.test(i.name))return false;}return true;}
/* 目標のヘクス h(部隊・車両 e、v=狙う頂点)へ、A→B の線が越える壁・生垣。{w,t 減らした後,raw,k,n,gap} */
function wlX(h,e,v,A,B,R){var H={boardId:String(h.boardId),col:h.col,row:h.row},L=wlSd(H),best=null,ev=(R.elevA!=null?R.elevA:0)-(R.groundB!=null?R.groundB:R.elevB||0),rg=R.range||0,put=function(w,k,n,g){var raw=w==='Wall'?2:1;if(!best||raw>best.raw)best={w:w,raw:raw,k:k,n:n,gap:g};};
  L.forEach(function(s){var q=ibEs(H,s.k);if(v!=null&&(s.k===v||s.k===bpM6(v+1)))return;if(ibX(A,B,q[0],q[1])||v==null&&acSeg(A,B,q[0],q[1])<=2.5)put(s.w,s.k,s.n,ibX(A,B,q[0],q[1])&&wlGap(A,B,q,s.w));});
  if(v!=null){var p=ibV(H,v),c=bpC(H),n1=ibG(H,v),n2=ibG(H,v+1),th=Math.atan2(A.y-p.y,A.x-p.x)*180/Math.PI,df=function(x){return Math.abs(((th-x)%360+540)%360-180);},an=function(z){return Math.atan2(z.y-p.y,z.x-p.x)*180/Math.PI;};
    [[n1,v,ibV(H,v-1)],[n2,bpM6(v+1),ibV(H,v+1)]].forEach(function(x){var s=L.filter(function(q){return q.k===x[1];})[0];if(s&&x[0]&&df(an(x[2]))<=61)put(s.w,s.k,s.n,false);});if(n1&&n2&&df(an(c)+180)<=1){var w=wlNm(n1,n2).n;if(w)put(w,null,null,false);}}
  else if(!best){var m=(R.halfLevelNotes||[]).map(function(x){return /目標の TEM: (生垣|石壁)/.exec(x);}).filter(Boolean)[0];if(m)put(m[1]==='石壁'?'Wall':'Hedge',null,null,false);}
  if(!best)return null;best.t=Math.max(0,best.raw-Math.max(0,Math.floor(ev-rg)));return best;}
/* 撃つ部隊: A の側で、目標と分け合う辺の Wall Advantage を全員が持つか(1 人でも持たなければ TEM は付く、A.5) */
function wlFw(P,h,sh){if(!P)return false;var L=rdAll().filter(function(e){return e&&(e.grp||e.veh)&&!e.off&&!e.rd&&rdHere(e,P)&&(sh?e===sh:!e.veh);});if(!L.length&&!sh)L=rdAll().filter(function(e){return e&&e.veh&&rdHere(e,P);});return L.length>0&&L.every(wlHas);}
function wlMov(e){var M=null;try{M=MF_MVA();}catch(x){}return !!(e&&M&&!M.test&&rdPh()==='mph'&&(M.eh===e||e.grp&&aaRide(e.grp)));}
/* 答え: {t,id,w,hd(石壁で HD の資格),wa,fw,x,T0} */
function wlTm(h,e,v,A,B,R,T0,sh){if(!(R.range>0)||e&&wlLv(e)!==0)return null;var x=wlX(h,e,v,A,B,R),wa=!!(e&&wlHas(e)),fw=!!(x&&x.k!=null&&R.range===1&&wlFw(x.n,h,sh)),t=x&&!(x.gap&&wlMov(e))&&(wa||!fw)?x.t:0,F=(S_LOS.fg||[]);
  if(!sh&&F.length&&v==null)F.forEach(function(q){if(q.x==null)return;var g=Math.max(1,Math.round(q.los&&q.los.range||R.range)),y=wlX(h,e,v,{x:q.x,y:q.y},B,{elevA:R.elevA,elevB:R.elevB,groundB:R.groundB,range:g});if(y&&!(y.gap&&wlMov(e))&&(wa||!(y.k!=null&&g===1&&wlFw(y.n,h,null)))&&y.t>t){t=y.t;x=y;fw=false;}});
  if(!x&&!wa)return null;var use=wa?t:Math.max(T0,t),by=t>0&&(wa||t>=T0);return {t:use,id:by?(x.w==='Wall'?'wall':'hedge'):use>0?null:'open',by:by,wt:t,w:x?x.w:'',wa:wa,fw:fw,x:x,T0:T0,hd:!!(x&&x.w==='Wall'&&t>0)};}
/* いまの A→B の目標 */
function wlTg(){var T=rfB();if(!T)return null;var fl=window.MF_FL?MF_FL.cur('B')||0:0,ve=IJ.open&&IJ.tv&&(IJ.sh&&/^(gun|ma|vmg|latw)$/.test(IJ.sh.k)),H={boardId:String(T.h.bd),col:T.h.col,row:T.h.row},e=BPB&&rdHere(BPB,H)?BPB:null;if(!e){var V=rdAll().filter(function(x){return x&&x.veh&&rdSd(x)===T.sd&&rdHere(x,H);}),gs=lkGrps({bd:T.h.bd,col:T.h.col,row:T.h.row,lv:fl},T.sd).filter(function(x){return !x.rd;}),mv=gs.filter(wlMov);e=ve&&V.filter(function(x){return x.veh===IJ.tv;})[0]||mv[0]||gs.filter(wlHas)[0]||gs[0]||V[0]||null;}
  return {T:T,H:H,e:e,fl:fl};}
function wlCur(T0){var g=wlTg(),R=S_LOS.result;if(!g||!R||R.error||g.fl||g.e&&ibOf(g.e))return null;var sh=null;if(IJ.open&&IJ.sh&&/^(gun|ma|vmg)$/.test(IJ.sh.k)&&IJ.sh.k!=='gun')sh=shEh(IJ.sh);var q=wlTm(g.H,g.e,g.e&&bpOf(g.e)?bpOf(g.e).v:null,S_LOS.pxA,S_LOS.pxB,R,T0,sh);if(q){q.e=g.e;q.H=g.H;}return q;}
(function(){var o=losComputeApplyData;window.losComputeApplyData=losComputeApplyData=function(){var d=o.apply(this,arguments);WLQ=null;try{if(d){var T0=d.temId==='afv_cover'?0:d.tem||0,q=wlCur(T0);if(q){WLQ=q;var b=d.temId==='afv_cover'?1:0;if(q.by){d.tem=q.t;d.temId=q.id;}else if(q.wa){d.tem=b;d.temId=b?'afv_cover':'open';}}}}catch(e){console.log('rf wall',e);}return d;};})();
/* HD(D4.2): 車両を直接射撃の武器で撃つ時。IJ.hdo: 'hd' | 'tem'(ヘクスの中の TEM を選ぶ、B9.36) */
function wlHdK(){return abKey()+'|'+(IJ.tv||'');}
function wlHd(){var q=WLQ;if(!q||!q.hd||!q.e||!q.e.veh)return null;var c=IJ.hdo&&IJ.hdo.k===wlHdK()?IJ.hdo.v:'hd',ok=!q.wa&&q.T0>=1;return {on:c==='hd'||!ok&&c!=='no',ch:ok,dm:q.wt===1?1:0,q:q};}
function wlVe(L){var X=IJ.gx||{};HDQ=null;if(X.tem)return;var h=wlHd(),d=L?S.latw.drm:S.gun.drm;if(!h)return;if(!L){var gd=gunData();if(gd&&gd.gsType==='MTR')return;}if(h.on){d.tem=0;d.temId='open';d.elev='same';if(L)S.latw.elev='same';HDQ={dm:h.dm};}else{d.tem=h.q.T0;d.temId=LOS_TEM_ID_BY_VALUE[h.q.T0]||'open';}}
var HDQ=null;
window.mfHdSet=function(v){IJ.hdo={k:wlHdK(),v:v};IJ.dirty=true;draw();};
/* 迫撃砲・OBA(B9.34): 壁 +1・生垣 0。越えなくても付く。空中炸裂とは合わせる */
function wlInd(h,t){var w=0;try{w=wlSd(h).some(function(s){return s.w==='Wall';})?1:0;}catch(e){}if(!w)return t;return t<0?t+w:Math.max(t,w);}
window.MF_WAI=function(h,t){if(!h||h.bd==null)return t;return wlInd({boardId:String(h.bd),col:h.c,row:h.r},t);};
function wlMtr(){var gd=gunData(),d=S.gun.drm,q=WLQ;if(!gd||gd.gsType!=='MTR'||IJ.gx&&IJ.gx.tem)return;var T=rfB();if(!T)return;if(q&&q.by){d.tem=q.T0;d.temId=LOS_TEM_ID_BY_VALUE[q.T0]||'open';}var t=wlInd({boardId:String(T.h.bd),col:T.h.col,row:T.h.row},d.tem||0);if(t>(d.tem||0)&&!d.tgtInWoods){d.tem=t;d.temId='wall';}}
function wlFf(d){if(d&&/^(wall|hedge)$/.test(d.temId||'')&&d.tem>0)d.ffmo=false;}
/* 基本の計算から: 命中の時の HD。撃った時の値は th_result.hdq に残る */
window.MF_HDH=function(k){return HDQ&&(k==='latw'?S.latw.tgtType==='vehicle':S.gun.tgtType==='ve')?HDQ:null;};
window.MF_HDL=function(o){var r=o.th_result,q=r&&r.hdq;return q&&r.isCH?true:o.rd-(q?q.dm:0)<o.wd;};
/* 歩兵・地域の目標で同じヘクスの車両(rfOrd) */
function wlHv(V,ind,g){if(ind||!V)return null;var R=S_LOS.result,T=rfB();if(!R||!T||rfAfv(rdV(V))&&0)return null;var q=wlTm({boardId:String(T.h.bd),col:T.h.col,row:T.h.row},V,bpOf(V)?bpOf(V).v:null,S_LOS.pxA,bpOf(V)&&V!==BPB?bpPx(V,bpOf(V)):S_LOS.pxB,R,wlT0(V),null);if(!q||!q.hd)return null;return {miss:!(g.th_result&&g.th_result.dr===2)&&g.rd-(q.wt===1?1:0)>=g.wd};}
/* 撃つ車両が目標に対して HD なら、車体の機銃(BMG)は使えない(D4.223) */
function wlBmg(sh){try{var V=shEh(sh),R=S_LOS.result,b=hexOfPx(S_LOS.pxB);if(!V||!R||!b||!(R.range>0))return false;var T=rfB(),R2={range:R.range,elevA:R.elevB,elevB:R.elevA,groundB:R.groundA,halfLevelNotes:[]},q=wlTm({boardId:String(V.boardId),col:V.col,row:V.row},V,bpOf(V)?bpOf(V).v:null,S_LOS.pxB,S_LOS.pxA,R2,wlT0(V),{});if(!q||!q.x)return false;var fw=q.x.k!=null&&R.range===1&&wlFw(q.x.n,null,null);return q.x.w==='Wall'&&q.x.t>0&&(q.wa||!fw&&wlT0(V)<1);}catch(e){return false;}}
/* 撃つ画面の行 */
function wlRow(ve){var q=WLQ;if(!q||!q.x&&!q.wa)return '';var x=q.x,L='',nm=x?(x.w==='Wall'?'石壁':'生垣'):'',s=[];
  if(x)s.push(nm+' +'+x.raw+(x.t<x.raw?'→+'+x.t+'(高い所から、B9.33)':''));if(x&&x.gap)s.push(wlMov(q.e)?'道路・切れ目を通り、目標は移動中なので付かない(B9.3)':'道路・切れ目を通るが、目標は動いていないので付く(B9.3)');if(q.wa)s.push('目標は Wall Advantage: ヘクスの中の TEM は受けない(B9.31)');else if(q.fw)s.push('撃つ側が Wall Advantage なので付かない(B9.31)');
  var h=ve&&wlHd(),t=h?(h.on?'HD: 車体命中は外れ':'ヘクスの中の TEM '+sg(q.T0)):q.by?nm+'の TEM '+sg(q.t):'壁・生垣の TEM なし';if(h&&h.on)s.push('TEM は入れない。車体命中(赤 ≥ 白)は外れ(D4.2・B9.36)'+(h.dm?'。赤の目 −1(B9.33)':''));
  return it('壁・生垣(B9.3): '+t,s.join('。'),h&&h.ch?bt(h.on,'HD',"mfHdSet('hd')")+bt(!h.on,'TEM '+sg(q.T0),"mfHdSet('tem')"):'',h&&h.ch?'ij2W':'');}
/* マップの下の帯の「地形」 */
function wlBar(r){var t=r.temB;try{if(r&&!r.error&&!r.blocked){var q=wlCur(+r.temB||0);if(q&&q.by)return q.t+(q.w==='Wall'?'(石壁)':'(生垣)');if(q&&q.wa)return '0(WA)';}}catch(e){}return t==null?'—':t;}
/* 同時の攻撃(xbAt) */
function wlXb(T,k,z,w,R,t){try{var e=k==='v'?z:z&&z.lk?rdAll().filter(function(q){return q&&q.grp===z.lk.g;})[0]:null,v=w&&bpOf(w)?bpOf(w).v:null;if(w&&ibOf(w))return null;var q=wlTm({boardId:String(T.h.bd),col:T.h.col,row:T.h.row},e||w,v,R.pA||S_LOS.pxA,R.pB||bpC({boardId:T.h.bd,col:T.h.col,row:T.h.row}),R,t,null);return q&&(q.by||q.wa)?{t:q.by?q.t:0,id:q.by?q.id:'open'}:null;}catch(x){return null;}}
/* ユニットメニューの行 */
function wlMenu(sd,e){if(!e||!(e.grp||e.veh)||!wlSd(e).length||wlLv(e)!==0)return '';var has=wlHas(e),no=wlNo(e),F=has||no?[]:wlFoe(e),st=nmStOf(e),t0=wlT0(e),id=e.veh?'v:'+rdId(e):'g:'+e.grp,b='',s='';
  if(has){if(t0>=1)b=rdB('やめる',"mfWaSet('"+id+"',0)");s=st.wa.m?'主張している':'持っている(ほかに TEM がないので必須、B9.323)';}
  else if(no)s=no;else if(F.length)s='敵がもう持っている(B9.321): '+F.map(function(o){return mnNm(mnK(o));}).join('・');else b=rdB('主張する',"mfWaSet('"+id+"',1)"),s='主張すると、ヘクスの中の TEM はなくなる(B9.31)';
  return rdRow('Wall Advantage'+(has?' ✓':'')+'<br><span style="font-size:10.5px;color:#8fa6b8">'+s+'</span>',b);}
window.mfWaSet=function(id,on){var e=rdAll().filter(function(x){return x&&(id.charAt(0)==='v'?x.vid===id.slice(2):x.grp===id.slice(2));})[0];if(!e)return;var st=nmStOf(e),pin=e.grp&&rdItems(e.grp).some(function(u){return u.x.pinned;});if(pin||st.ti||e.veh&&(st.imm||st.bog||st.mired)){btToast('PIN・TI・走行不能の部隊は、自分から主張もやめることもできない(B9.322)');return;}
  if(on&&(wlNo(e)||wlFoe(e).length))return;if(!on&&wlT0(e)<1)return;try{nmBkSnap('Wall Advantage');}catch(z){}e.st=e.st||{};if(on)e.st.wa={k:mnK(e),m:1};else delete e.st.wa;WLS='';rdSave();try{mfRmRe();}catch(z){}Draw();btToast(on?'Wall Advantage を主張した(配置中・RPh の終わり・自分の MPh/APh・HIP を失う時・敵が全部失った時、B9.322)':'Wall Advantage をやめた');};
/* マップの印 */
(function(){var o=window.mfResSVG;window.mfResSVG=function(dl){var h=o?o(dl):'',seen={},rot=-(S_LOS.viewRot||0);try{rdAll().forEach(function(e){if(!e||!(e.grp||e.veh)||!wlHas(e))return;var k=mnK(e)+rdSd(e);if(seen[k])return;seen[k]=1;var g=losColRowToGlobalCanon(e.boardId,e.col,e.row);if(!g)return;var d=losCanonicalToDisplay(g.x,g.y,dl);h+='<g transform="rotate('+rot+' '+d.x+' '+d.y+')" pointer-events="none"><rect x="'+(d.x-34)+'" y="'+(d.y+18)+'" width="26" height="15" rx="4" fill="#0b1018" stroke="#d8c08a" stroke-width="1.4"/><text x="'+(d.x-21)+'" y="'+(d.y+29.5)+'" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffe2a0" font-family="AppFont,sans-serif">WA</text></g>';});}catch(x){}return h;};
  var D0=window.Draw;window.Draw=Draw=function(){try{wlSync();}catch(e){console.log('wlSync',e);}return D0.apply(this,arguments);};})();
window.MF_WL={foe:wlFoe,menu:wlMenu,sd:wlSd,has:wlHas,no:wlNo,tm:wlTm,q:function(){return WLQ;},hd:wlHd,sync:function(){WLS='';wlSync();},bmg:wlBmg};
