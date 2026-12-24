/* ---------- v577(sample-ui42): K/KIA を目標の部隊へ(A7.301・7.302・A.9・A9.74)・Heat of Battle(A15)・クラス低下(A19.13、指揮官も・下線は ELR 5・壊乱 A19.12)・落ちた SW(A4.431・4.44・A10.4) ---------- */
var mgMor0=mgMor;mgMor=function(x){var m=mgMor0(x);return m!=null&&x.fan?Math.min(10,m+1):m;}; /* A10.8 Fanatic: 士気 +1(上限 10、A.18) */
var ryBm0=ryBm;ryBm=function(x){var m=ryBm0(x);return m!=null&&x.fan?Math.min(10,m+1):m;};
var ryOpts0=ryOpts;ryOpts=function(x){var o=ryOpts0(x);if(x.dis&&o.self){o.self=false;o.slot=false;if(!o.ldrs.length)o.why='壊乱(Disrupted)のユニットは自己回復できない(A19.12)';}return o;};
MG_ST.kia=['KIA: 除去(A7.301)','#aa0000'];MG_ST.kbrk=['KIA: 自動で混乱(A7.301)','#cc8800'];MG_ST.kcr=['損耗(混乱できないユニット、A7.301)','#cc8800'];MG_ST.k1=['K: 損耗(A7.302)','#cc8800'];MG_ST['new']=['新しいユニット','#8899aa'];
function smcL(nat){return ((UNITS[nat]||{}).smc||[]).filter(function(u){return !u.hero&&u.lbl!=='1-4-9'&&!/政治|commissar|将校/i.test(String(u.lbl)+(u.note||''));});}
function mgNoDis(x){try{return !!x.fan||!!(window.aslfullIsSS&&aslfullIsSS(x.nat,x.lbl)&&mcNats().indexOf('SOV')>=0);}catch(e){return !!x.fan;}} /* A19.12 [EXC] */
function mgElrSet(x,R){if(!R||!MCG||x.brk||x.bsk||x.kind==='crew'||(x.kind==='smc'&&anyHr(x))||!/^(brk|auto)$/.test(R.st)||MCG.elr==null)return R;if(MCG.ldrImm){R.ef=false;return R;}
  if(x.kind==='smc'&&!smcL(x.nat).some(function(u){return u.lbl===x.lbl;})){R.ef=false;return R;} /* 政治将校は置換されない(A19.11) */
  var u=mgUnitData(x.nat,x.kind,x.lbl),e=(u&&u.ei)?5:MCG.elr;R.ef=R.mod>mgMor(x)+e;return R;}
function mgAddU(G,x,o){var id=0;G.units.forEach(function(u){id=Math.max(id,u.pid);});var L=x.lk||x._lk,y={pid:id+1,kind:o.kind||x.kind,lbl:o.lbl,nat:x.nat,brk:!!o.brk,dm:!!o.brk,pin:false,wnd:false,cx:!!x.cx&&!o.brk,bsk:false,hro:false,conc:false,fan:!!x.fan,dis:false,by:null,log:[o.log||''],done:true,res:{dr:'—',mod:'—',st:'new',ef:false,ld:null,lbl0:o.lbl},lk:L?{g:L.g,add:true,h:L.h,sd:L.sd}:null};G.units.push(y);return y;}
function mgReplace(x,lg,R){var old=x.lbl,dis=function(){if(!mgNoDis(x)){x.dis=true;lg.push('これ以上クラスが下がらない: 壊乱(Disrupted、A19.12)');}else lg.push('これ以上クラスが下がらない(壊乱しない、A19.12)');};
  if(x.kind==='smc'){var L=smcL(x.nat),i=-1;L.forEach(function(u,k){if(u.lbl===x.lbl)i=k;});if(i<0)return;if(L[i+1]){x.lbl=L[i+1].lbl;lg.push('クラス低下: '+old+' → '+x.lbl+'(A19.13)');}else if(x.lbl==='6+1')dis();return;}
  var u=mgUnitData(x.nat,'mmc',x.lbl)||{},to=(ELR_MAP[x.nat]||{})[x.lbl];
  if(u.ei){if(u.hs){dis();return;}var hs=(CASUAL_MAP[x.nat]||{})[x.lbl];if(!hs){dis();return;}x.lbl=hs;
    if(R.st==='auto'){x._hs2=true;lg.push('士気の下線: 混乱した HS 2 個になり、原 DR12 の損耗で 1 個を除去 → '+hs+'(A19.13・A10.31)');}
    else{lg.push('士気の下線: 混乱した HS 2 個に('+old+' → '+hs+' ×2、A19.13)');mgAddU(MCG,x,{lbl:hs,brk:true,log:'もう 1 個の HS'});}return;}
  if(to){lg.push('クラス低下: '+old+' → '+to+'(A19.13)');x.lbl=to;}else dis();}
/* ---- Heat of Battle ---- */
var HB_ND={GER:0,USA:0,SOV:2,FIN:-1,GBR:-1,FRA:1,FFR:1,ALM:2,POL:2,ITA:3,SLO:3,HUN:3,ROM:3},HB_AX={ITA:1,SLO:1,HUN:1,ROM:1};
function hobG(){return RY.open&&RY.mode==='rally'?RYG:MCG;}
function hobDraw(){if(hobG()===RYG)ryDraw();else mcDraw();}
function hobOk(x){return !x.gone&&!x.bsk&&x.kind!=='crew'&&!/乗員|Crew/i.test(x.lbl)&&!(x.kind==='smc'&&anyHr(x));}
function hobSee(x){if(!x.lk||!x.lk.h)return true;try{var h=x.lk.h,a=losColRowToGlobalCanon(h.bd,h.col,h.row),E=lkFoes(x.lk.sd).E,er=false,see=E.some(function(e){if(e.bd===h.bd&&e.col===h.col&&e.row===h.row)return true;var b=losColRowToGlobalCanon(e.bd,e.col,e.row),r=null;try{r=losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason);}catch(q){}if(!r||r.error||r.dataReady===false){er=true;return false;}return !r.blocked&&(r.hindranceDrm||0)<6;});return see||er;}catch(e){return true;}}
function hobAdd(G,x,brk,src){if(!hobOk(x))return;var el=x.kind==='smc'||isUnitLabelElite(x.lbl),gr=false;try{gr=x.kind==='mmc'&&!!itemGreenClass({nat:x.nat,label:x.lbl});}catch(e){}G.hob=G.hob||[];
  G.hob.push({pid:x.pid,src:src,brk:!!brk,elite:el,green:gr,nd:HB_ND[x.nat]||0,nkvd:x.nat==='SOV'&&/\[N\]/.test(x.lbl),adj:0,noLos:!hobSee(x),noSur:!!x.fan||(mgNoDis(x)),dr:0});}
function hobDrm(h){return h.nd+(h.elite?-1:0)+(h.brk?1:0)+(h.green?1:0)+(h.nkvd?-1:0)+h.adj;}
function hobU(G,p){return G.units.filter(function(u){return u.pid===p;})[0];}
function hobBh(x){var L,i=-1;if(x.kind==='smc'){L=smcL(x.nat);L.forEach(function(u,k){if(u.lbl===x.lbl)i=k;});return i>0?{to:[L[i-1].lbl]}:{fan:true};}var t=null;try{t=aslfullBHTarget(x.nat,x.lbl,'mmc');}catch(e){}if(t&&t.fanatic)return {fan:true};if(t&&t.to&&t.to.length)return {to:t.to.slice().sort(function(a,b){var s=function(q){return (q.match(/\d+/g)||[]).slice(0,3).reduce(function(p,v){return p+(+v);},0);};return s(a)-s(b);})};return {fan:true};}
function goBsk(G,x,t){x.bsk=true;x.brk=x.pin=x.dm=x.cx=x.conc=x.dis=false;x.log.push(t);if(x.kind==='smc'){G.ntc=G.ntc||[];G.ntc.push({from:x.pid,lbl:x.lbl,cmd:mgCmd(x)+(x.wnd?1:0),done:{}});}}
window.mfHob=function(a,i,v){var G=hobG(),h=G&&G.hob&&G.hob[i],x=h&&hobU(G,h.pid);if(!x)return;
  if(a==='tog'){if(h.dr)return;h[v]=!h[v];}else if(a==='adj'){if(h.dr)return;h.adj+=v;}
  else if(a==='dr'){if(h.dr)return;h.dr=v||mfDie()+mfDie();h.f=h.dr+hobDrm(h);var it={axmNonElite:!!(HB_AX[x.nat]&&!h.elite),noSurrender:h.noSur,noEnemyLos:h.noLos},R=ASLFULL_HOB.resolve(it,h.f);h.R=R;h.t=[];
    if(R.hero){x.pin=false;if(x.kind==='smc'){x.hro=true;x.brk=x.dm=x.dis=false;x.log.push('英雄になった(A15.21)');h.t.push(x.lbl+' が英雄になった(指揮修正と能力はそのまま、混乱していれば回復)');}else{mgAddU(G,x,{kind:'smc',lbl:'1-4-9',log:'英雄の誕生'});h.t.push('英雄 1-4-9 が生まれた');}}
    if(R.berserk){goBsk(G,x,'狂乱(A15.4)');h.t.push(x.lbl+' が狂乱');}
    if(R.surrender){x.brk=true;x.dm=true;x.pin=false;x.conc=false;x.dis=true;h.sur=true;h.t.push(x.lbl+' は混乱+壊乱(A15.5)');}
    if(R.bh){h.bh=hobBh(x);if(h.nkvd)h.bh={fan:true};}
    try{logResult(function(){return {tabLbl:'Heat of Battle',text:x.lbl+' DR'+h.dr+sg(hobDrm(h))+'='+h.f+' : '+(h.t.join('・')||'戦闘慣れ'),color:'#a58cb4',detail:null};});}catch(e){}}
  else if(a==='bh'){if(!h.bh||h.bhD)return;h.bhD=true;if(v==null){h.t.push('戦闘慣れを辞退');}else if(h.bh.fan){x.fan=true;x.pin=false;h.t.push(x.lbl+' は Fanatic(士気 +1、A10.8)');x.log.push('Fanatic');}else{var to=h.bh.to[v],o=x.lbl;x.lbl=to;x.brk=x.pin=x.dm=x.dis=false;h.t.push('戦闘慣れ: '+o+' → '+to);x.log.push('戦闘慣れ: '+o+' → '+to);}}
  else if(a==='sur'){if(!h.sur)return;h.sur=false;if(v){x.gone=true;x._capt=true;x.log.push('降伏(捕虜)');h.t.push('隣の敵に降伏: 地図から外した。捕虜の扱いは A20');}else h.t.push('隣に統制の敵歩兵がいない: 壊乱のまま');}
  hobDraw();};
window.mfNtc=function(k,pid,dr){var G=hobG(),e=G&&G.ntc&&G.ntc[k],x=e&&hobU(G,pid);if(!x||e.done[pid])return;dr=dr||mfDie()+mfDie();var m=mgMor(x),ok=dr+e.cmd<=m;e.done[pid]={dr:dr,mod:dr+e.cmd,mor:m,ok:ok};if(ok)goBsk(G,x,'狂乱した指揮官につられて狂乱(A15.41)');hobDraw();};
function hobHTML(G){var h='';(G.hob||[]).forEach(function(b,i){var x=hobU(G,b.pid);if(!x)return;var D=hobDrm(b);
    h+=hd2('Heat of Battle: '+esc(x.lbl),esc(b.src)+' 原 DR2(A15.1)');
    if(!b.dr){h+=it('DRM <b style="color:#ffd24a">'+sg(D||0)+'</b>','国籍 '+sg(b.nd)+(b.nkvd?'・NKVD −1':'')+(b.adj?'・ほか '+sg(b.adj):''),bt(b.elite,'エリート −1',"mfHob('tog',"+i+",'elite')")+bt(b.brk,'混乱 +1',"mfHob('tog',"+i+",'brk')")+bt(b.green,'未熟 +1',"mfHob('tog',"+i+",'green')")+bt(false,'−',"mfHob('adj',"+i+",-1)")+bt(false,'＋',"mfHob('adj',"+i+",1)"),'ij2W');
      h+=it('状況','',bt(b.noLos,'LOS に既知の敵なし',"mfHob('tog',"+i+",'noLos')")+bt(b.noSur,'降伏しない種類',"mfHob('tog',"+i+",'noSur')"),'ij2W');
      h+=it('DR','修正後 6 以下 英雄・5〜8 戦闘慣れ・9〜11 狂乱・12 以上 降伏',[2,3,4,5,6,7,8,9,10,11,12].map(function(v){return bt(false,String(v),"mfHob('dr',"+i+","+v+")",'min-width:34px');}).join('')+bt(false,'🎲',"mfHob('dr',"+i+",0)"),'ij2W');return;}
    h+=okBox(!b.R.surrender,'DR '+b.dr+(D?' '+sg(D)+'='+b.f:'')+'　'+[b.R.hero?'英雄の誕生':'',b.R.bh?'戦闘慣れ':'',b.R.berserk?'狂乱':'',b.R.surrender?'降伏':''].filter(Boolean).join('+'),esc(b.t.join('・')));
    if(b.bh&&!b.bhD)h+=it('戦闘慣れ(A15.3)',b.bh.fan?'すでにエリート(または最高の指揮官): Fanatic になる':'混乱・PIN なしの、次に高いクラスに交換。辞退もできる',(b.bh.fan?bt(true,'Fanatic にする',"mfHob('bh',"+i+",0)"):b.bh.to.map(function(t,k){return bt(k===0,esc(t),"mfHob('bh',"+i+","+k+")");}).join(''))+bt(false,'辞退',"mfHob('bh',"+i+",null)"),'ij2W');
    if(b.sur)h+=it('降伏(A15.5)','隣に既知の統制の武装した敵の歩兵・騎兵がいるか',bt(false,'いる: 降伏(捕虜)',"mfHob('sur',"+i+",1)")+bt(false,'いない: 壊乱',"mfHob('sur',"+i+",0)"),'ij2W');});
  (G.ntc||[]).forEach(function(e,k){h+=hd2('狂乱した指揮官 '+esc(e.lbl)+' の NTC','同じ Location の味方は合格すると狂乱(A15.41)。指揮修正 '+sg(e.cmd));var n=0;
    G.units.forEach(function(x){var d=e.done[x.pid];if(!d&&(x.pid===e.from||!hobOk(x)))return;n++;h+=it(esc(x.lbl)+' 士気 '+(d?d.mor:mgMor(x)),d?'DR '+d.dr+(e.cmd?'→'+d.mod:'')+': '+(d.ok?'合格 → 狂乱':'変化なし'):'',d?'':bt(false,'🎲 振る',"mfNtc("+k+","+x.pid+")"));});if(!n)h+='<div class="rmNote">対象なし</div>';});
  return h;}
/* ---- K・KIA ---- */
function kiaSel(){var K=MCG.kia,U=MCG.units.filter(function(u){return !u.gone&&!u._k;}),need=Math.min(K.n,U.length);if(U.length<=need)return U;if(U.some(function(u){return !K.dr[u.pid];}))return null;var s=U.map(function(u){return K.dr[u.pid];}).sort(function(a,b){return b-a;}),t=s[need-1];return U.filter(function(u){return K.dr[u.pid]>=t;});} /* A.9: いちばん大きい dr。最後が同じ目なら全部(A7.301) */
window.mfKiaDr=function(pid,v){var K=MCG.kia;if(!K||K.done)return;if(pid==null)MCG.units.forEach(function(u){if(!K.dr[u.pid])K.dr[u.pid]=mfDie();});else K.dr[pid]=v||mfDie();mcDraw();};
function kiaHTML(){var K=MCG.kia,U=MCG.units,S1=kiaSel(),all=U.length<=K.n,h=hd2(K.k==='KIA'?K.n+'KIA':'K/'+K.m,K.k==='KIA'?K.n+' ユニットを除去・残りは自動で混乱(混乱できないものは損耗)A7.301':'1 ユニットが損耗・残り(と損耗でできた HS)は '+K.m+'MC、A7.302');
  if(!all){h+='<div class="rmNote">無作為選択(A.9): ユニットごとに dr。いちばん大きい目が当たる(同じ目は全部)</div>';U.forEach(function(u){var on=S1&&S1.indexOf(u)>=0;h+=it((on?'<b style="color:#ff6a5a">● </b>':'')+esc(u.lbl)+(u.brk?' <small>混乱</small>':''),K.dr[u.pid]?'dr '+K.dr[u.pid]:'',[1,2,3,4,5,6].map(function(v){return bt(K.dr[u.pid]===v,String(v),"mfKiaDr("+u.pid+","+v+")",'min-width:34px');}).join(''));});h+=it('','',bt(false,'🎲 全員の dr を振る',"mfKiaDr(null)"));}
  h+='<div class="rmIt ij2Roll" onclick="event.stopPropagation();mfKiaGo()" style="margin:10px 6px'+(S1?'':';opacity:.45')+'"><span class="rmTx" style="align-items:center"><span class="rmT">結果を部隊に入れる</span><span class="rmSub">'+(S1?esc(S1.map(function(u){return u.lbl;}).join('・'))+(K.k==='KIA'?' を除去':' が損耗'):'dr を全部入れてください')+'</span></span></div>';return h;}
function kRes(x,st){x.res={dr:'—',mod:'—',st:st,ef:false,ld:null,lbl0:x.lbl};x.done=true;}
function kCas(x){if(x.kind==='smc'){x.needWound=true;x.log.push('損耗(負傷判定)');return;}var to=x.kind==='crew'?null:(CASUAL_MAP[x.nat]||{})[x.lbl];if(to){x.log.push('損耗: '+x.lbl+' → '+to);x.lbl=to;}else{x.gone=true;x.log.push('除去');}x.conc=false;}
window.mfKiaGo=function(){var K=MCG.kia,Z=K&&kiaSel();if(!Z||K.done)return;K.done=true;MCG.units.forEach(function(x){x.morPre=mgMor(x);x.log=[];});
  if(K.k==='KIA'){MCG.units.slice().forEach(function(x){if(Z.indexOf(x)>=0){kRes(x,'kia');x.gone=true;x.kia=K.ci;x.log.push('除去');if(x.kind==='smc')mgLL('LLMC',x);return;}
      if(x.brk||x.bsk||(x.kind==='smc'&&anyHr(x))){kRes(x,'kcr');kCas(x);if(x.brk)x.dm=true;}else{kRes(x,'kbrk');x.brk=true;x.dm=true;x.pin=false;x.conc=false;x.log.push('混乱+DM');}});MCG.type=MCG.type||'NMC';}
  else{Z.forEach(function(x){if(x.kind==='smc')kRes(x,'k1');x._k=1;kCas(x);if(x.brk)x.dm=true;if(x.gone)kRes(x,'k1');});mfMgSetK(K.m?K.m+'MC':'NMC');}
  try{logResult(function(){return {tabLbl:T('射撃'),text:(K.k==='KIA'?K.n+'KIA':'K/'+K.m)+' : '+Z.map(function(x){return x.res?x.res.lbl0:x.lbl;}).join('・')+(K.k==='KIA'?' 除去':' 損耗'),color:'#cc3333',detail:null};});}catch(e){}MCG.sel=null;mcDraw();};
function mfMgSetK(t){MCG.type=t;MCG.ptc=false;}
function lkKill(h,sd,k,n,ci){if(!lkMc(h,sd,null,true))return false;MCG.kia={k:k,n:k==='KIA'?n:1,m:n,ci:ci,dr:{},done:false};mcDraw();return true;}
function iftKind(r){r=String(r||'').trim();var m;if((m=/^(\d+)KIA$/.exec(r)))return {k:'KIA',n:+m[1],t:r};if((m=/^K\/?(\d*)$/.exec(r)))return {k:'K',n:+(m[1]||0),t:'K/'+(m[1]||0)};if(/^(NMC|MC)$/.test(r))return {k:'MC',t:'NMC'};if(/^[1-4]MC$/.test(r))return {k:'MC',t:r};if(r==='PTC')return {k:'MC',t:r};return null;}
/* ---- 落ちた SW ---- */
var MF_DW=null;
function dwK(h){return h.bd+':'+h.col+':'+h.row;}
function dwNm(e){return e.id==='dc'?'DC':((swT(e.id)||{}).lbl||e.id);}
function dwPut(h,e){if(!S_LOS.dropSw)S_LOS.dropSw={};var k=dwK(h);(S_LOS.dropSw[k]=S_LOS.dropSw[k]||[]).push(e);}
function dwOwn(g,pid){var d=nmGeList(g),o=[];(d.sw||[]).forEach(function(u){if(d.own[u]===pid)o.push({uid:u,id:nmGeSwBase(u).id,nat:d.nat,pp:(swT(nmGeSwBase(u).id)||{}).pp||0});});(nmSuDcList(g)||[]).forEach(function(c){if(c.own===pid)o.push({id:'dc',nat:d.nat,pp:(typeof DC_STAT!=='undefined'&&DC_STAT.pp)||1});});return o;}
function dwTake(g,pid,e){if(e.uid)nmSwGrpOut(g,e.uid);else{var L=nmSuDcList(g);for(var i=0;i<L.length;i++)if(L[i].own===pid){nmSuDcDel(g,i);break;}}}
/* 除去されたユニットの SW をヘクスに残す。KIA なら同じ列で dr(A9.74) */
function dwLeave(u){var lk=u.lk,O=dwOwn(lk.g,lk.pid),T1=[];O.forEach(function(e){dwTake(lk.g,lk.pid,e);var nm=dwNm(e),mal=false,x=swT(e.id);if(u.kia!=null&&u.kia>=0){var dr=mfDie(),r=IFT[Math.max(0,Math.min(15,dr))][u.kia],ko=/KIA/.test(r),k1=!ko&&/^K/.test(r);if(ko||(k1&&(e.id==='dc'||(x&&x.x<99)))){T1.push(nm+' dr'+dr+' 除去(A9.74)');return;}mal=k1;T1.push(nm+' dr'+dr+(k1?' 故障してヘクスに残る':' ヘクスに残る'));}else T1.push(nm+' はヘクスに残る');
    dwPut(lk.h,{id:e.id,nat:e.nat,mal:mal});});return T1;}
var OR9=window.mfResSVG;window.mfResSVG=function(dl){var h=OR9?OR9(dl):'',m=S_LOS.dropSw||{};Object.keys(m).forEach(function(k){if(!m[k]||!m[k].length)return;var p=k.split(':'),d=rtPt({bd:p[0],col:+p[1],row:+p[2]},dl);if(!d)return;var t='SW '+(m[k].length>1?'×'+m[k].length:dwNm(m[k][0]).split(' ')[0]),w=t.length*7+10,x=d.x-w/2,y=d.y-46;h+='<g style="pointer-events:none" transform="rotate('+(-(S_LOS.viewRot||0))+' '+d.x+' '+d.y+')"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="16" rx="3" fill="#e8dfc0" stroke="#111" stroke-width="1.5"/><text x="'+d.x+'" y="'+(y+12)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#111">'+t+'</text></g>';});return h;};
window.mfDropHTML=function(H){var h={bd:String(H.bd),col:H.col,row:H.row},L=(S_LOS.dropSw||{})[dwK(h)];if(!L||!L.length)return '';var U=[],o='',b=function(t,f,on,red){return '<button class="umB'+(on?' umOn':'')+'" style="'+(red?'color:#ff7b72;':'')+'" onclick="event.stopPropagation();'+f+'">'+t+'</button>';};
  ['f','e'].forEach(function(sd){lkUnits(h,sd).forEach(function(u){if(!u.brk&&!u.pin&&!u.bsk)U.push(u);});});var both=lkGrps(h,'f').length&&lkGrps(h,'e').length;
  L.forEach(function(e,i){var on=MF_DW&&MF_DW.k===dwK(h)&&MF_DW.i===i,no=both?'敵と同じ Location では回収できない(A4.44)':!U.length?'回収できる統制のユニットがいない':'';
    o+='<div class="umRow"><span class="umLb"><span>落ちている '+esc(dwNm(e))+(e.mal?' <b style="color:#ff8a70">故障</b>':'')+'</span></span><span class="umBs">'+(no?'<span style="font-size:12px;color:#8899aa">'+no+'</span>':b('回収する(A4.44)',"mfDw('open',"+i+")",on))+b('消す',"mfDw('del',"+i+")",false,1)+'</span></div>';
    if(on&&!no){var w=U[MF_DW.w]||U[0],dm=(w.cx?1:0)+aslRecNight();o+='<div class="umRow"><span class="umLb"><span>だれが</span></span><span class="umBs">'+U.map(function(u,j){return b(esc(u.lbl)+(u.cx?' CX':''),"mfDw('who',"+i+","+j+")",u===w);}).join('')+'</span></div><div class="umRow"><span class="umLb"><span>dr '+(5-dm)+' 以下'+(dm?'(修正 '+sg(dm)+')':'')+'</span></span><span class="umBs">'+[1,2,3,4,5,6].map(function(v){return b(String(v),"mfDw('dr',"+i+","+v+")");}).join('')+b('🎲',"mfDw('dr',"+i+",0)")+'</span></div>';}});
  return o;};
window.mfDw=function(a,i,v){var H=window.MF_RM.h;if(!H)return;var h={bd:String(H.bd),col:H.col,row:H.row},k=dwK(h),L=(S_LOS.dropSw||{})[k],e=L&&L[i];if(!e)return;
  if(a==='open')MF_DW=MF_DW&&MF_DW.k===k&&MF_DW.i===i?null:{k:k,i:i,w:0};else if(a==='who')MF_DW.w=v;
  else if(a==='del'){try{nmBkSnap('落ちた SW を消す');}catch(x){}L.splice(i,1);if(!L.length)delete S_LOS.dropSw[k];MF_DW=null;}
  else if(a==='dr'){var U=[];['f','e'].forEach(function(sd){lkUnits(h,sd).forEach(function(u){if(!u.brk&&!u.pin&&!u.bsk)U.push(u);});});var w=U[MF_DW.w]||U[0];if(!w)return;v=v||mfDie();var f=v+(w.cx?1:0)+aslRecNight();
    if(f<6){try{nmBkSnap('SW の回収');}catch(x){}if(e.id==='dc')nmSuDcAdd(w.lk.g,w.lk.pid);else{var used=nmGeSwUsed(),j=0;while(used[e.id+'_'+j])j++;nmSwGrpIn(w.lk.g,e.id+'_'+j,w.lk.pid);}L.splice(i,1);if(!L.length)delete S_LOS.dropSw[k];MF_DW=null;btToast('dr '+v+(f!==v?'→'+f:'')+': '+w.lbl+' が '+dwNm(e)+' を回収'+(e.mal?'(故障中。修理は回復フェイズ、A9.72)':''));}
    else btToast('dr '+v+(f!==v?'→'+f:'')+': 回収できない(6 未満で成功、A4.44)');}
  try{saveState();}catch(x){}rtDraw();mfRmRe();};
/* A10.4: 潰走の前に、運べない SW(IPC: MMC 3・SMC 1・負傷 0)を捨てる。持てる組み合わせは IPC ちょうどか、いちばん多い PP */
function swOpt(u){if(!u.lk)return null;var O=dwOwn(u.lk.g,u.lk.pid),ipc=u.kind==='smc'?(u.wnd?0:1):3,tot=O.reduce(function(a,e){return a+e.pp;},0);if(tot<=ipc)return null;var best=-1,L=[];for(var m=0;m<(1<<O.length);m++){var s=0;O.forEach(function(e,i){if(m&(1<<i))s+=e.pp;});if(s>ipc)continue;if(s>best){best=s;L=[m];}else if(s===best)L.push(m);}return {O:O,ipc:ipc,tot:tot,L:L};}
function swOptHTML(u){var q=swOpt(u);if(!q)return '';var K=RT.lk;K.sw=K.sw||{};var c=K.sw[u.pid]||0;return it(esc(u.lbl)+' の SW','持てるのは '+q.ipc+'PP(いま '+q.tot+'PP)。残りはこのヘクスに捨てる(A10.4)',q.L.map(function(m,i){var t=q.O.filter(function(e,j){return m&(1<<j);}).map(dwNm).join('+')||'何も持たない';return bt(c===i,esc(t)+(t==='何も持たない'?'':' を持つ'),"mfRtSw("+u.pid+","+i+")");}).join(''),'ij2W');}
window.mfRtSw=function(p,i){RT.lk.sw=RT.lk.sw||{};RT.lk.sw[p]=i;ryDraw();};
function swDrop(u){var q=swOpt(u);if(!q)return [];var m=q.L[(RT.lk.sw||{})[u.pid]||0],o=[];q.O.forEach(function(e,j){if(m&(1<<j))return;dwTake(u.lk.g,u.lk.pid,e);dwPut(RT.lk.h,{id:e.id,nat:e.nat,mal:false});o.push(dwNm(e));});nmGeSync(u.lk.g);return o;}
