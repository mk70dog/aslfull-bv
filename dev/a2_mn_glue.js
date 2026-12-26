/* ---------- v601(sample-ui66): 地雷(B28)。置く・入った/出た時に自動で止めて攻撃(B28.41)・TB(B28.61)・除去(B24.74)・HE の FFE で減る(B28.62) ---------- */
/* mineHexes[k]=対人地雷の強さ(0=不明)。mineInf[k]={at:対戦車地雷の数,kn:既知}。tbHexes[k]=[[辺,辺|null(部分 TB),車両 id],…]。k=盤:列:行、辺=0〜5 */
function mnK(h){return (h.boardId!=null?h.boardId:h.bd)+':'+h.col+':'+h.row;}
function mnI(k){return (S_LOS.mineInf||{})[k]||{};}
function mnAp(k){var v=(S_LOS.mineHexes||{})[k];return v===undefined?null:+v||0;}
function mnHas(k){return mnAp(k)!==null||!!mnI(k).at;}
function mnSet(k,o){if(!S_LOS.mineInf)S_LOS.mineInf={};var q=Object.assign({},mnI(k),o);if(!q.at)delete q.at;if(!q.kn)delete q.kn;if(Object.keys(q).length)S_LOS.mineInf[k]=q;else delete S_LOS.mineInf[k];}
function mnDel(k){delete (S_LOS.mineHexes||{})[k];delete (S_LOS.mineInf||{})[k];delete (S_LOS.tbHexes||{})[k];}
function mnG(k){var p=k.split(':');return losColRowToGlobalCanon(p[0],+p[1],+p[2]);}
/* 盤が 90°回っている配置では、辺の向きが 30°ずれる */
function mnB0(k){var r=0;try{r=losBoardRotById(k.split(':')[0])||0;}catch(e){}return Math.abs(r)%180===90?0:30;}
function mnDir(a,b){var p=mnG(a),q=mnG(b);if(!p||!q)return -1;var t=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;return ((Math.round((t-mnB0(a))/60)%6)+6)%6;}
function mnNm(k){var p=k.split(':');return p[0]+losHexNameFromColRow(+p[1],+p[2]);}
/* 辺の向こうのヘクス(盤外なら null) */
function mnNb(k,d){var p=k.split(':');return advNb({bd:p[0],col:+p[1],row:+p[2]}).map(mnK).filter(function(n){return mnDir(k,n)===d;})[0]||null;}
function mnTbs(k){return (S_LOS.tbHexes||{})[k]||[];}
function mnTbAt(k,d){return mnTbs(k).some(function(t){return t[0]===d||t[1]===d;});}
/* TB を足す。6 辺すべてに TB があれば地雷も TB も取り除く(B24.74) */
function mnTbAdd(k,a,b,id){if(!S_LOS.tbHexes)S_LOS.tbHexes={};var L=mnTbs(k).slice(),old=id?L.filter(function(t){return t[2]===id&&t[1]==null&&t[0]===a;})[0]:null;if(old){if(b!=null)L[L.indexOf(old)]=[a,b,id];}else if(!L.some(function(t){return t[0]===a&&(b==null||t[1]===b)||b!=null&&t[0]===b&&t[1]===a;}))L.push([a,b==null?null:b,id||0]);S_LOS.tbHexes[k]=L;
  if([0,1,2,3,4,5].every(function(d){return mnTbAt(k,d);})){mnDel(k);return 'all';}return '';}
/* 建物のヘクス辺(建物の絵が辺をまたぐ)。Bypass でなければ攻撃されない(B28.44) */
function mnBldSide(a,b){var p=mnG(a),q=mnG(b);if(!p||!q)return false;var mx=(p.x+q.x)/2,my=(p.y+q.y)/2,dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,at=function(t,o){var i=losTerrainInfoAtGlobal(Math.round(mx-uy*L*t+ux*o),Math.round(my+ux*L*t+uy*o));return !!i&&vsBld(i.name);};for(var t=-0.5;t<=0.501;t+=0.05)if(at(t,-3)&&at(t,0)&&at(t,3))return true;return false;}
/* この 1 歩で受ける攻撃。o={veh:車両か,at:対戦車地雷が効くか,st:部隊の状態,fa,fb:出る・入る階} */
function mnStepQ(a,b,o){if(a===b||!(mnHas(a)||mnHas(b)))return [];var q=[],hit=function(k){return mnAp(k)!==null||o.at&&!!mnI(k).at;};if(mnBldSide(a,b))return q;
  if(hit(a)&&!o.fa){var d=mnDir(a,b),tp=o.st&&o.st.tbp;if(!mnTbAt(a,d)&&!(tp&&tp.k===a&&tp.d===d))q.push({w:'out',k:a});}
  if(hit(b)&&!o.fb)q.push({w:'in',k:b,tb:mnTbAt(b,mnDir(b,a))?1:0});return q;}
function mnVAt(V){var v=rdV(V);return !/cycle|オートバイ|バイク/i.test((v.lbl||'')+(v.vtype||''));}
function mnO(M,a,b){return {veh:!!M.veh,at:M.veh&&mnVAt(M.eh),st:M.eh.st,fa:M.veh?0:+(a&&a.floor)||0,fb:M.veh?0:+(b&&b.floor)||0};}
/* ---- 移動中 ---- */
function mnStep(n){var M=null;try{M=MF_MVA();}catch(e){}var R=S_LOS.route;if(!M||M.test||M.atk||!R||!R.hexes||!n)return;for(var i=n;i<R.hexes.length;i++){var a=R.hexes[i-1],b=R.hexes[i];if(b.trenchLink)continue;var q=mnStepQ(mnK(a),mnK(b),mnO(M,a,b));if(!q.length)continue;
    if(M.gp){btToast('地雷原('+q.map(function(z){return mnNm(z.k)+(z.w==='out'?' を出た':' に入った');}).join('・')+'): 「地雷の攻撃(B28)」で判定してください。砲を押している時は自動で止めません');return;}
    var cut=R.hexes.length>i+1;while(S_LOS.route&&S_LOS.route.hexes.length>i+1)LosRouteUndo();M.mn=null;mnAsk(M,q);if(cut)btToast('地雷原があるので '+mnNm(q[0].k)+' で止めました(B28.41)');return;}}
function mnAsk(M,q){MNG=null;var z=q[0],rest=null;if(z.w==='out'){rest=deepCopy(S_LOS.route);LosRouteUndo();}M.mn={q:q,rest:rest,wait:1};mnTick();}
/* ボグ・始動の判定が先にあれば、それが済んでから始める */
function mnTick(){var M=null;try{M=MF_MVA();}catch(e){}if(!M||!M.mn||!M.mn.wait||M.atk||M.chk)return;if(M.veh)mfVAtk('start');else mfMaStart();if(!M.atk)return;var z=M.mn.q[0];M.mn.wait=0;M.atk.mn=z;M.atk.hx=mnNm(z.k);rdSave();btToast(mnNm(z.k)+(z.w==='out'?' の地雷原を出る':' の地雷原に入った')+': 地雷の攻撃を先に判定(B28.41)');}
function mnDone(M){var G=MNG;if(!G||(M.veh?G.id!==rdId(M.eh):G.g!==M.eh.grp))return false;var V=M.veh,s=G.deep?1:0;if(!G.fp&&!(V&&G.at))return false;if(G.fp&&!G.dr)return false;if(V&&G.at&&nmStOf(M.eh).imm!==1&&!G.t)return false;if(V&&G.at&&G.t&&G.t<=G.at-s&&!G.adr)return false;return true;}
function mnBarAsk(M,B){var z=M.atk.mn,ap=mnAp(z.k),at=M.veh&&mnVAt(M.eh)?mnI(z.k).at:0,dn=mnDone(M),h='<div style="font-size:14px;color:#ff8a65;font-weight:800">💥 '+esc(mnNm(z.k))+' の地雷原'+(z.w==='out'?'を出る':'に入った')+'</div><div class="mvH">'+(z.w==='out'?'まだこのヘクスにいる。混乱・PIN なら出られない(B28.412)':'動いている部隊だけを攻撃(B28.411)')+'</div>';
  h+=B('💥 地雷の攻撃を振る','mfMnOpen('+(M.veh?"'"+rdId(M.eh)+"',''":"'','"+M.eh.grp+"'")+')',!dn,[ap===null?'':'対人 '+(ap?ap+' FP':'強さ不明'),at?'対戦車 '+at:''].filter(Boolean).join('・')+(dn?'　✓ 判定した':''));
  if(!dn){if(z.w==='in'&&z.tb){var c=mnTbCost(M);h+=c.ok?B('TB を通って入る +'+rdNum(c.c)+(M.veh?'MP':'MF'),'mfMnTb()',0,'2 倍使うと攻撃されない(B28.61)'+(M.veh?'':'。臨機射撃に −1(B13.4212)')):'<div class="mvH">TB で入るには 2 倍の'+(M.veh?'MP':'MF')+'がいる(足りない、B28.61)</div>';}
    if(z.w==='in'){var w=mnPtWhy(M,z.k);if(!w)h+=B('部分 TB を置いて入る(除去)','mfMnPt()',0,'全 MF を使い TI。攻撃されない。CCPh の終わりに除去の DR(B24.74)');else if(!M.veh&&mnI(z.k).kn)h+='<div class="mvH">部分 TB で入れない: '+w+'(B24.74)</div>';}
    if(M.mn&&M.mn.q[0]===z&&!M.mn.dn)h+=B('↶ 1ヘクス取り消す','mfMnBack()');}
  return h;}
function mnTbCost(M){var H=S_LOS.route.hexes,L=H[H.length-1],P=H[H.length-2],c=Math.max(0,(L.moveCum||0)-((P&&P.moveCum)||0)),u=M.veh?MF_MVU()+(M.extra||0):MF_MVU(),t=M.veh?rdV(M.eh).mp||0:losCurrentUnitMF()||0;return {c:c,ok:u+c<=t+1e-9};}
function mnCost(c){var R=S_LOS.route,L=R.hexes[R.hexes.length-1];L.cost=(L.cost||0)+c;L.moveCum=(L.moveCum||0)+c;L.cum=(L.cum||0)+c;R.totalCost=(R.totalCost||0)+c;return L;}
window.mfMnTb=function(){var M=MF_MVA();if(!M||!M.atk||!M.atk.mn)return;var c=mnTbCost(M);if(!c.ok)return;mnCost(c.c).tb=1;M.atk=null;M.mn=null;rdSave();btToast('TB を通って入った: 地雷の攻撃なし(B28.61)'+(M.veh?'':'。このヘクスでの臨機射撃は −1(B13.4212)'));};
window.mfMnBack=function(){var M=MF_MVA();if(!M||!M.atk||!M.atk.mn)return;var z=M.atk.mn;M.atk=null;M.mn=null;if(z.w==='in')mfMvUndo1();else rdSave();};
/* 除去に加われる部隊か */
function mnUs(g){return rdItems(g).filter(function(u){return u.x.kind==='mmc'||u.x.kind==='smc';}).map(function(u){return u.x;});}
function mnGo(x){return !x.broken&&!x.pinned&&!x.berserk;}
function mnPtWhy(M,k){if(M.veh)return '歩兵だけ';if(rdPh()!=='mph')return '移動フェイズだけ';if(!mnI(k).kn)return '既知の地雷原だけ';if(rdLen()!==2)return '全 MF をこの 1 ヘクスに使う(動く前から)';if(S_LOS.route.offEntry)return '盤外からは手で';if(nmStOf(M.eh).fired)return '射撃した';if(nmStOf(M.eh).mfU||nmStOf(M.eh).noLv)return 'もう MF を使った';var U=mnUs(M.eh.grp);if(!U.some(function(x){return x.kind==='mmc';}))return 'MMC がいない';if(!U.every(mnGo))return '全員が統制で PIN でない時だけ';return '';}
window.mfMnPt=function(){var M=MF_MVA();if(!M||!M.atk||!M.atk.mn)return;var k=M.atk.mn.k,w=mnPtWhy(M,k);if(w){btToast(w);return;}var H=S_LOS.route.hexes,d=mnDir(k,mnK(H[H.length-2])),st=nmStOf(M.eh),rest=(losCurrentUnitMF()||0)-MF_MVU();if(rest>0)mnCost(rest);M.atk=null;M.mn=null;st.ti=1;st.noLv='除去中(TI): この Player Turn は動けません(A4.8)';st.clr={k:k};st.tbp={k:k,d:d};mfMvEnd();btToast('部分 TB で '+mnNm(k)+' に入った(攻撃なし)。TI。CCPh の終わりに除去の DR(B24.74)');};
/* 「移動を続ける」: 出る攻撃が済んだら次のヘクスへ動かし、入る攻撃へ */
function mnNext(M){var m=M.mn,z=m&&m.q[0];if(!m)return;if(z.w==='out'&&m.rest){S_LOS.route=m.rest;M.mnLock=m.rest.hexes.length;Draw();if(m.q[1]){mnAsk(M,[m.q[1]]);if(M.mn)M.mn.dn=1;return;}}else M.mnLock=rdLen();M.mn=null;rdSave();}
function mnGate(M){if(mnDone(M)||M.atk.mnSk)return true;M.atk.mnSk=1;btToast('まだ地雷の攻撃を振っていません。手で済ませた時は、もう一度押すと進みます');return false;}
/* 全装軌の AFV が通ると TB ができる(B28.61。VBM は除く) */
function mnVTb(eh,H){if(!H||H.length<2||MF_VTYP(eh.veh)!=='ft'||!rfAfv(rdV(eh)))return;var id=rdId(eh),msg=[];for(var i=0;i<H.length;i++){var k=mnK(H[i]);if(!mnHas(k))continue;var P=H[i-1],N=H[i+1],di=P&&mnK(P)!==k?mnDir(k,mnK(P)):null,dn=N&&mnK(N)!==k?mnDir(k,mnK(N)):null;
    if(di!=null){if(mnTbAt(k,di)&&dn!=null&&mnTbAt(k,dn))continue;if(mnTbAdd(k,di,dn===di?null:dn,id)==='all')msg.push(mnNm(k)+' の地雷を取り除いた');else msg.push(mnNm(k));}
    else if(dn!=null){var t=mnTbs(k).filter(function(q){return q[2]===id&&q[1]==null;})[0];if(t&&t[0]!==dn){if(mnTbAdd(k,t[0],dn,id)==='all')msg.push(mnNm(k)+' の地雷を取り除いた');else msg.push(mnNm(k));}}}
  if(msg.length){try{saveState();}catch(e){}Draw();setTimeout(function(){btToast('全装軌の車両が通ったので TB を置いた: '+msg.join('・')+'(B28.61)');},900);}}
(function(){
  var lc=window.LosMapClick,w=function(){var M=null,n=0;try{M=MF_MVA();if(M&&!window.MF_PROBE&&!M.test)n=rdLen();}catch(e){}var r=lc.apply(this,arguments);if(n)try{mnStep(n);}catch(e){console.log('rf mnStep',e);}return r;};window.LosMapClick=w;try{LosMapClick=w;}catch(e){}
  var od=window.Draw;window.Draw=function(){var r=od.apply(this,arguments);try{mnTick();}catch(e){console.log('rf mnTick',e);}return r;};try{Draw=window.Draw;}catch(e){}
  var gd=window.mfGpDr;if(gd)window.mfGpDr=function(){var n=rdLen(),r=gd.apply(this,arguments);if(rdLen()>n)try{mnStep(n);}catch(e){console.log('rf mnGp',e);}return r;};
  var og=window.mfMaGo;window.mfMaGo=function(){var M=MF_MVA();if(M&&M.atk&&M.atk.mn){if(!mnGate(M))return;og.apply(this,arguments);mnNext(M);return;}return og.apply(this,arguments);};
  var ve=window.mfVEnd;window.mfVEnd=function(){var M=MF_MVA(),e=M&&!M.test&&M.eh,H=e&&S_LOS.route&&deepCopy(S_LOS.route.hexes),r=ve.apply(this,arguments);if(e&&!MF_MVA())mnVTb(e,H);return r;};
  var va=window.mfVAtk;window.mfVAtk=function(a){var M=MF_MVA();if(a==='go'&&M&&M.atk&&M.atk.mn){if(!mnGate(M))return;va.apply(this,arguments);mnNext(M);return;}var e=/^(imm|shock|stun|recall|kill|burn)$/.test(a)&&M&&!M.test&&M.eh,H=e&&S_LOS.route&&deepCopy(S_LOS.route.hexes),r=va.apply(this,arguments);if(e&&!MF_MVA())mnVTb(e,H);return r;};
  var ou=window.mfMvUndo1;window.mfMvUndo1=function(){var M=MF_MVA();if(M&&M.mnLock&&rdLen()<=M.mnLock){btToast('地雷の攻撃を受けたので戻せません。「取り消す」なら全部戻ります');return;}return ou.apply(this,arguments);};
  var gl=window.MF_GPLOCK;window.MF_GPLOCK=function(bd,c,r,dbl){var M=null;try{M=MF_MVA();}catch(e){}if(M&&!M.test&&M.mnLock&&S_LOS.route){var i=-1;S_LOS.route.hexes.forEach(function(x,k){if(String(x.boardId)===String(bd)&&x.col===c&&x.row===r)i=k;});if(i>=0&&(dbl||i<M.mnLock)){btToast('地雷の攻撃を受けたので戻せません。「取り消す」なら全部戻ります');return true;}}return gl?gl.apply(this,arguments):false;};
  var oo=window.mfMvOff;window.mfMvOff=function(){var r=oo.apply(this,arguments),M=MF_MVA(),R=S_LOS.route;if(M&&!M.test&&!M.atk&&R&&R.offEntry&&rdLen()===1){var k=mnK(R.hexes[0]);if(mnAp(k)!==null&&!R.hexes[0].floor)mnAsk(M,[{w:'in',k:k,tb:0}]);}return r;};
  var om=window.mfMn;window.mfMn=function(k,v){om.apply(this,arguments);var G=MNG;if(!G)return;var kk=String(G.h||'').split(':').slice(0,3).join(':');if((k==='dr'&&G.dr||k==='t'&&G.t)&&mnHas(kk)&&!mnI(kk).kn){mnSet(kk,{kn:1});try{saveState();}catch(e){}}if(k==='fp'&&v&&mnAp(kk)===0){S_LOS.mineHexes[kk]=+v;try{saveState();}catch(e){}}var M=null;try{M=MF_MVA();}catch(e){}if(M&&M.atk&&M.atk.mn)Draw();};
  /* 降りた・飛び降りた部隊(B28.43)。装甲のない車両は PRC も受けるので出ない */
  var nt=function(gs){gs=gs.filter(function(g){var e=rdAll().filter(function(x){return x&&x.grp===g&&!x.rd;})[0];return e&&mnAp(mnK(e))!==null;});if(gs.length)setTimeout(function(){btToast('地雷原で降りた: '+gs.map(nmGrpLbl).join('・')+' は入ったのと同じ攻撃を受ける(B28.43)。部隊のメニュー →「地雷の攻撃」');},1200);};
  var ul=window.mfRdUl;window.mfRdUl=function(id,g){var V=rdAll().filter(function(x){return x&&x.veh&&x.vid===id;})[0],L=V?rdOf(V).filter(function(e){return !g||e.grp===g;}).map(function(e){return e.grp;}):[],r=ul.apply(this,arguments);nt(L);return r;};
  var bo=window.mfRdBo;window.mfRdBo=function(g){var e=rdAll().filter(function(x){return x&&x.grp===g;})[0],k=e&&mnK(e),r=bo.apply(this,arguments);if(k)nt(rdAll().filter(function(x){return x&&x.grp&&!x.veh&&!x.rd&&mnK(x)===k&&nmStOf(x).noLv&&/Bail/.test(nmStOf(x).noLv);}).map(function(x){return x.grp;}));return r;};
  /* 潰走(B28.413) */
  setTimeout(function(){var rc=window.mfRtCommit;window.mfRtCommit=function(){var P=RT.pick,L=P&&P.path?P.path.slice():[],r=rc.apply(this,arguments);if(!RT.on||RT.pick!==P){var q=mnPath(L);if(q.length)setTimeout(function(){btToast('潰走で通った地雷原: '+q.map(function(z){return mnNm(z.k)+(z.w==='out'?' を出る':' に入る');}).join('・')+'。攻撃は手で(B28.41・B28.413)。阻止は地雷の後');},2600);}return r;};},0);
  var tp=window.TurnPhase;if(tp){window.TurnPhase=function(id){var L=mnPend(),p=rdPh();if(L.length&&p==='ccph'&&id!=='ccph'&&!window.MN_SKIP){window.MN_SKIP=1;btToast('除去の DR がまだです: '+L.map(mnNm).join('・')+'(CCPh の終わり、B24.74)。振らずに進むなら、もう一度押す');mfClrOpen(L[0]);return;}window.MN_SKIP=0;var r=tp.apply(this,arguments);if(id==='ccph'&&mnPend().length)btToast('除去の DR: '+mnPend().map(mnNm).join('・')+'。CCPh の終わりに、部隊のメニューから(B24.74)');return r;};try{TurnPhase=window.TurnPhase;}catch(e){}}
  var ov=window.losMoveRouteOverlaySVG;window.losMoveRouteOverlaySVG=function(dl){var h=ov.apply(this,arguments);try{h+=mnSvg(dl);}catch(e){console.log('rf mnSvg',e);}return h;};try{losMoveRouteOverlaySVG=window.losMoveRouteOverlaySVG;}catch(e){}
})();
function mnPath(L){var q=[];for(var i=1;i<L.length;i++){var a=L[i-1],b=L[i];q=q.concat(mnStepQ(mnK(a),mnK(b),{at:0,fa:a.lv||0,fb:b.lv||0}));}return q;}
/* 地図: TB の線と、対戦車地雷・既知の札 */
function mnSvg(dl){var o='',rot=-(S_LOS.viewRot||0),pt=function(g){return losCanonicalToDisplay(g.x,g.y,dl);},ln=function(k,d,pa){var g=mnG(k),t=(d*60+mnB0(k))*Math.PI/180,r=LOS_GEO_HEX_W/Math.sqrt(3)*0.98;if(!g)return '';var a=pt(g),b=pt({x:g.x+Math.cos(t)*r,y:g.y+Math.sin(t)*r});return '<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#3a2a14" stroke-width="13" stroke-opacity=".85"/><line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#e8c070" stroke-width="9" stroke-dasharray="'+(pa?'3 5':'7 3')+'"/>';},
    lab=function(k,y,t,c){var g=mnG(k);if(!g)return '';var d=pt(g);return '<g class="aslfull-fort" transform="rotate('+rot+' '+d.x+' '+d.y+')"><rect x="'+(d.x-32)+'" y="'+(d.y+y-11)+'" width="64" height="14" rx="3" fill="#000" fill-opacity=".8" stroke="'+c+'"/><text x="'+d.x+'" y="'+(d.y+y)+'" text-anchor="middle" font-size="10" fill="'+c+'">'+t+'</text></g>';};
  Object.keys(S_LOS.tbHexes||{}).forEach(function(k){mnTbs(k).forEach(function(t){o+=ln(k,t[0],t[1]==null);if(t[1]!=null)o+=ln(k,t[1]);});});
  rdAll().forEach(function(e){var t=e&&e.grp&&e.st&&e.st.tbp;if(t&&t.k===mnK(e))o+=ln(t.k,t.d,1);});
  Object.keys(S_LOS.mineInf||{}).forEach(function(k){var q=mnI(k),n=mnAp(k)===null;if(q.at)o+=lab(k,n?51:66,'A-T '+q.at,'#ffb040');});
  Object.keys(S_LOS.tbHexes||{}).forEach(function(k){if(mnTbs(k).length)o+=lab(k,-32,'TB','#e8c070');});return o;}
/* ---- 突撃(APh) ---- */
var MNA=null;
function mnAdvStop(M,n){var a=mnK({bd:M.h.bd,col:M.h.col,row:M.h.row}),b=mnK(n);var q=mnStepQ(a,b,{at:0,st:M.eh.st,fa:M.h.lv||0,fb:n.lv||0});if(!q.length||q[0].w!=='out')return false;var key=[M.eh.grp,a,rdTk()].join('|');
  if(MNA&&MNA.key===key&&MNG&&MNG.g===M.eh.grp&&MNG.dr){var w=advWhy(M.eh);if(w.length){MF_ADV=null;advBar();rtDraw();btToast('出られません: '+w.join('・')+'(B28.412)');return true;}return false;}
  MNA={key:key};MNG=null;mfMnOpen('',M.eh.grp);btToast(mnNm(a)+' の地雷原を出る攻撃が先(B28.412)。無事なら、もう一度行き先をタップ');return true;}
function mnAdvIn(e,h0,n){var q=mnStepQ(mnK(h0),mnK(n),{at:0,st:e.st,fa:h0.lv||0,fb:n.lv||0}).filter(function(z){return z.w==='in';});if(!q.length)return false;MNG=null;mfMnOpen('',e.grp);btToast(mnNm(q[0].k)+' の地雷原に突撃で入った: 攻撃を受ける(B28.411)'+(q[0].tb?'。TB があるヘクス辺: 2 倍の MF で入ったなら攻撃なし(B28.61)':'')+(cvHas(n)?'。敵がいれば、その後で白兵戦':''));return true;}
/* ---- ヘクスメニュー ---- */
function mnMenuRow(H){var k=mnK(H),a=mnAp(k),q=mnI(k),t=[];if(a!==null)t.push('対人 '+(a||'強さ不明'));if(q.at)t.push('対戦車 '+q.at);if(q.kn)t.push('既知');if(mnTbs(k).length)t.push('TB '+mnTbs(k).length);return t.join('・')||'なし';}
function mnTot(){var a=0,t=0,u=0;Object.keys(S_LOS.mineHexes||{}).forEach(function(k){var v=mnAp(k);a+=v;if(!v)u++;});Object.keys(S_LOS.mineInf||{}).forEach(function(k){t+=mnI(k).at||0;});return {a:a,t:t,u:u};}
function mnMenu(H){var k=mnK(H),a=mnAp(k),q=mnI(k),B2=function(on,l,f){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();'+f+'">'+l+'</button>';},S2=function(x,v){return "mfMnSet('"+k+"','"+x+"',"+v+")";},h='<div class="rmNote">'+esc(mnNm(k))+' の地雷原。相手の iPad には送らない(隠れているため)。対人は強さ、対戦車は数。</div>',tr='';
  h+=rdRow('対人',B2(a===null,'なし',S2('ap','null'))+[6,8,12].map(function(n){return B2(a===n,n,S2('ap',n));}).join('')+B2(a===0,'不明',S2('ap',0)));
  h+=rdRow('対戦車',[0,1,2,3,4,5].map(function(n){return B2((q.at||0)===n,n||'なし',S2('at',n));}).join(''));
  if(mnHas(k))h+=rdRow('既知',B2(!q.kn,'隠れている',S2('kn',0))+B2(!!q.kn,'既知',S2('kn',1)));
  try{tr=(losHexTerrainInfoGlobal({boardId:H.bd,col:H.col,row:H.row,id:k})||{}).name||'';}catch(e){}if(/Marsh|Crag|Water|Rubble/.test(tr))h+='<div class="rmNote" style="color:#ff9a3d">この地形には置けない(B28.1)</div>';
  var T0=mnTot(),sc=S.scen&&S.scen.sel,mx={BV123:24,BV132:40}[sc];h+='<div class="rmNote">合計: 対人 '+T0.a+'・対戦車 '+T0.t+'(1 個 = 対人 3、B28.5)= <b style="color:'+(mx&&T0.a+T0.t*3>mx?'#ff7070':'#e8eef4')+'">'+(T0.a+T0.t*3)+(mx?' / '+mx:'')+'</b>'+(T0.u?'・強さ不明 '+T0.u:'')+(sc==='BV123'?'。P・Q 列の道路ヘクスだけ(SSR)':sc==='BV132'?'。道路 Q1-Y10 の上か南(SSR)':'')+'。<br>置けない: 橋・舗装道路・滑走路・沼・岩場・瓦礫・水・建物の内側のヘクス(B28.1)。対戦車だけは舗装道路・橋にも置けるが、見えるように置く(B28.53)</div>';
  h+='<div class="ij2Hd"><b>TB(Trail Break)</b><small>B28.61。2 つの辺を選んで置く</small></div>';mnTbs(k).forEach(function(t,i){h+=rdRow(esc(mnSd(k,t[0])+' ― '+(t[1]==null?'中央まで(部分)':mnSd(k,t[1]))),B2(false,'外す',"mfMnSet('"+k+"','tb-',"+i+")"));});
  var s=MNT.k===k?MNT.s:[];h+=rdRow('2 つの辺',[4,5,0,1,2,3].map(function(d){return B2(s.indexOf(d)>=0,esc(mnSd(k,d)),"mfMnSet('"+k+"','tb+',"+d+")");}).join(''));return h;}
var MNT={k:'',s:[]};
function mnSd(k,d){var n=mnNb(k,d);return n?mnNm(n)+' 側':(mnB0(k)?['右下','下','左下','左上','上','右上']:['右','右下','左下','左','左上','右上'])[d]+'(盤外)';}
window.mfMnSet=function(k,x,v){if(!S_LOS.mineHexes)S_LOS.mineHexes={};if(x==='ap'){if(v===null)delete S_LOS.mineHexes[k];else S_LOS.mineHexes[k]=v;}else if(x==='at'||x==='kn'){var o={};o[x]=v;mnSet(k,o);}else if(x==='tb-'){var L=mnTbs(k).slice();L.splice(v,1);if(!S_LOS.tbHexes)S_LOS.tbHexes={};if(L.length)S_LOS.tbHexes[k]=L;else delete S_LOS.tbHexes[k];}
  else if(x==='tb+'){if(MNT.k!==k)MNT={k:k,s:[]};var i=MNT.s.indexOf(v);if(i>=0)MNT.s.splice(i,1);else MNT.s.push(v);if(MNT.s.length===2){var r=mnTbAdd(k,MNT.s[0],MNT.s[1]);MNT.s=[];if(r)btToast('6 つの辺すべてに TB: 地雷を取り除いた(B24.74)');}}
  if(!mnHas(k)&&(x==='ap'||x==='at'))mnSet(k,{kn:0});rdSave();try{mfRmRe();}catch(e){}};
/* ---- 除去(B24.74) ---- */
var CLG=null;
function mnClrs(k){return rdAll().filter(function(e){return e&&e.grp&&!e.veh&&!e.gun&&!e.rd&&e.st&&e.st.clr&&e.st.clr.k===k&&mnK(e)===k;});}
function mnPend(){var o={};rdAll().forEach(function(e){if(e&&e.st&&e.st.clr&&e.st.clr.k===mnK(e)&&mnUs(e.grp).some(function(x){return x.kind==='mmc'&&mnGo(x);}))o[e.st.clr.k]=1;});return Object.keys(o);}
function mnClrRow(g){var e=rdAll().filter(function(x){return x&&x.grp===g&&!x.veh;})[0];if(!e||e.rd)return '';var k=mnK(e),st=nmStOf(e);if(mnAp(k)===null&&!mnI(k).at)return '';if(window.MF_FL&&MF_FL.of(e))return '';
  if(st.clr&&st.clr.k===k)return rdRow('地雷の除去(B24.74)<br><small style="color:#8899aa">宣言した(TI)</small>',rdB('除去の DR',"mfClrOpen('"+k+"')")+(rdPh()==='mph'&&!st.tbp?rdB('宣言をやめる',"mfClrDecl('"+g+"',1)"):''));
  if(rdPh()!=='mph')return '';return rdRow('地雷の除去(B24.74)<br><small style="color:#8899aa">CCPh の終わりに DR</small>',rdB('宣言する(TI)',"mfClrDecl('"+g+"')"));}
window.mfClrDecl=function(g,off){var e=rdAll().filter(function(x){return x&&x.grp===g&&!x.veh;})[0];if(!e||rdSide(rdSd(e)))return;var st=nmStOf(e),k=mnK(e);if(off){delete st.clr;delete st.ti;delete st.noLv;rdSave();try{mfRmRe();}catch(z){}return;}
  var U=mnUs(g),w=st.fired?'この Player Turn に射撃した':st.ti?'もう TI':(S_LOS.wireHexes||{})[k]&&st.wire==='on'?'鉄条網の上にいる':!U.length||!U.every(mnGo)?'混乱・PIN・狂乱の部隊がいる(分割してから)':'';if(w){btToast('除去を宣言できません: '+w+'(B24.74)');return;}
  st.ti=1;st.noLv='除去中(TI): この Player Turn は動けません(A4.8)';st.clr={k:k};rdSave();try{mfRmRe();}catch(z){}btToast('除去を宣言: TI。動けず、撃てない(A4.8)。CCPh の終わりに DR(B24.74)'+(U.some(function(x){return x.kind==='mmc';})?'':'。同じヘクスで MMC も宣言すること(B24.7)'));};
window.mfClrOpen=function(k){var t=rdTk();if(!CLG||CLG.k!==k||CLG.t!==t)CLG={k:k,t:t,r:0,w:0,sap:null,inx:null,ldr:null,lab:null,s:[],done:''};try{mfRmClose();}catch(e){}RY.open=true;RY.mode='clr';RY.miss=null;ryDraw();};
function clrUnits(){var k=CLG.k,E=mnClrs(k),p=k.split(':'),o=[];E.forEach(function(e){lkUnits({bd:p[0],col:+p[1],row:+p[2],lv:0},rdSd(e),0,0).forEach(function(u){if(u.lk.g===e.grp)o.push(u);});});return {E:E,all:o,U:o.filter(function(u){return !u.brk&&!u.pin&&!u.bsk;})};}
function clrGreen(u){try{var d=mgUnitData(u.nat,u.kind,u.lbl);return !!(d&&d.green&&!ssrNoInexperienced(u.nat,u.lbl));}catch(e){return false;}}
function clrCalc(){var G=CLG,q=clrUnits(),U=q.U,mm=U.filter(function(u){return u.kind==='mmc';}),sm=U.filter(function(u){return u.kind==='smc';}),sq=mm.filter(function(u){return !!(CASUAL_MAP[u.nat]||{})[u.lbl];}).length,hs=mm.length-sq,hr=sm.filter(anyHr).length,ld=sm.filter(function(u){return !anyHr(u);}).map(function(u){return {u:u,c:mgCmd(u)+(u.wnd?1:0)};}).sort(function(a,b){return a.c-b.c;}),L=[],d=0,add=function(v,t){if(v){d+=v;L.push([v,t]);}};
  var lb=G.lab!=null?G.lab:Math.max.apply(null,[0].concat(q.E.map(function(e){var x=e.st.labm;return x&&x.k===G.k?x.n:0;})));add(-lb,'Labor(B24.8)');
  var li=G.ldr===-1?null:ld[0];if(li)add(li.c,'指揮官 '+li.u.lbl);
  add(-(sq?1+2*(sq-1):0),'分隊 '+sq+(sq>1?'(1 個目 −1、次から −2)':''));add(-(sq?hs:Math.max(0,hs-1)),'HS・操作班 '+hs+(sq?'':'(1 個目は 0)'));add(-hr,'英雄 '+hr);
  var sap=!!G.sap;if(sap)add(-(2*sq+hs),'Sapper(B28.8)');
  var ix=G.inx!=null?G.inx:mm.some(clrGreen)&&!ld.length;return {q:q,mm:mm.length,sq:sq,hs:hs,ld:ld,li:li,L:L,d:d,lb:lb,sap:sap,ix:ix};}
window.mfClr=function(k,v){var G=CLG;if(!G)return;if(k==='rw'){G.r=ryRoll(0);G.w=ryRoll(0);}else if(k==='r'||k==='w')G[k]=ryRoll(v);else if(k==='s'){var i=G.s.indexOf(v);if(i>=0)G.s.splice(i,1);else if(G.s.length<2)G.s.push(v);}else G[k]=v;if(/^(r|w|rw)$/.test(k)&&G.r&&G.w)clrEnd();ryDraw();};
/* DR を振ったら結果を書き込む: 失敗は Labor、原 DR 12(未熟 11〜12)は損耗 */
function clrEnd(){var G=CLG,C=clrCalc(),raw=G.r+G.w,f=raw+C.d,ok=f<=2,cr=raw>=(C.ix?11:12);G.res={raw:raw,f:f,d:C.d,ok:ok,cr:cr,L:C.L};G.cu=C.q.U.map(function(u){return [u.lk.g,u.lk.pid];});G.pt=[];C.q.E.forEach(function(e){var t=e.st.tbp;if(t&&t.k===G.k&&G.pt.indexOf(t.d)<0)G.pt.push(t.d);});G.s=G.pt.slice(0,2);
  try{nmBkSnap('地雷の除去');}catch(e){}C.q.E.forEach(function(e){delete e.st.clr;if(ok)delete e.st.labm;else e.st.labm={k:G.k,n:Math.min(2,C.lb+1)};});G.done=ok?'side':'fail';
  try{logResult(function(){return {tabLbl:T('除去(B24.7)'),text:mnNm(G.k)+' DR'+raw+'→'+f+' : '+(ok?'成功':'失敗')+(cr?'・損耗':''),color:ok?'#3ca878':'#8899aa',detail:null};});}catch(e){}rdSave();}
window.mfClrSide=function(){var G=CLG;if(!G||G.done!=='side'||G.s.length!==2)return;var r=mnTbAdd(G.k,G.s[0],G.s[1]);rdAll().forEach(function(e){var t=e&&e.st&&e.st.tbp;if(t&&t.k===G.k)delete e.st.tbp;});G.done=r?'all':'tb';rdSave();ryDraw();btToast(r?'6 つの辺すべてに TB: 地雷を取り除いた(B24.74)':'TB を置いた: '+mnSd(G.k,G.s[0])+' ― '+mnSd(G.k,G.s[1]));};
/* 損耗: 除去に加わった全員(SMC は負傷の dr) */
window.mfClrCr=function(){var G=CLG;if(!G||!G.res||!G.res.cr)return;var p=G.k.split(':'),e=rdAll().filter(function(x){return x&&G.cu.some(function(c){return c[0]===x.grp;});})[0];if(!e)return;var h={bd:p[0],col:+p[1],row:+p[2],lv:0};if(!lkMc(h,rdSd(e),null,0,{ins:1}))return;MCG.units=MCG.units.filter(function(u){return u.lk&&G.cu.some(function(c){return c[0]===u.lk.g&&c[1]===u.lk.pid;});});MCG.units.forEach(function(x){x.morPre=mgMor(x);x.log=[];kRes(x,'k1');kCas(x);});MCG.type='NMC';MCG.sel=null;G.crd=1;mcDraw();};
function clrHTML(){var G=CLG,L=ryHead('⛏ 地雷の除去(B24.74)','マルチ判定に戻る'),R='';if(!G)return L;var C=clrCalc(),k=G.k,res=G.res;
  L+=it('場所',esc(mnMenuRow({bd:k.split(':')[0],col:+k.split(':')[1],row:+k.split(':')[2]})),'<b>'+esc(mnNm(k))+'</b>');
  if(!res){L+=it('除去する部隊','宣言した部隊を 1 回の DR にまとめる(B24.7)','<b>'+(C.q.U.map(function(u){return esc(u.lbl);}).join('・')||'いない')+'</b>','ij2W');
    var no=C.q.all.length-C.q.U.length;if(no)L+='<div class="rmNote" style="color:#ff9a3d">混乱・PIN・狂乱の '+no+' 個は加われない(B24.7)</div>';
    if(C.ld.length)L+=it('指揮官','1 人だけ。MMC を指揮する',bt(!!C.li,C.li?C.li.u.lbl+' '+(C.li.c||'±0'):'使う',"mfClr('ldr',null)")+bt(!C.li,'使わない',"mfClr('ldr',-1)"));
    L+=it('Labor','前の失敗(B24.8)',[0,1,2].map(function(n){return bt(C.lb===n,n?'−'+n:'なし',"mfClr('lab',"+n+")");}).join(''));
    L+=it('Sapper(B28.8)','分隊 −2・HS −1。SSR で指定された時だけ'+(S.scen&&S.scen.sel==='BV132'?'。BV132 は独軍のバランスを使う時':''),bt(!C.sap,'いいえ',"mfClr('sap',false)")+bt(C.sap,'はい',"mfClr('sap',true)"));
    L+=it('未熟','原 DR 11 でも損耗',bt(!C.ix,'いいえ',"mfClr('inx',false)")+bt(C.ix,'はい',"mfClr('inx',true)"));}
  var X=res?res.L:C.L,d=res?res.d:C.d;L+='<div class="ij2Hd"><b>修正 '+sg(d)+'</b><small>最終 DR 2 以下で成功 = 原 DR '+(2-d>=2?Math.min(12,2-d)+' 以下':'では届かない')+'</small></div>'+X.map(function(q){return it(esc(q[1]),'','<b>'+sg(q[0])+'</b>');}).join('');
  L+='<div class="rmNote">自分の Player Turn の CCPh の終わりに振る。成功なら 2 つの辺に TB を置く。</div>';
  if(!res){if(!C.mm)return '<div class="ij2Cols"><div>'+L+'</div><div><div class="rmNote" style="color:#ff9a3d">統制で PIN でない MMC がいないので振れない(B24.7)</div></div></div>';
    if(rdPh()!=='ccph')R+='<div class="rmNote" style="color:#ff9a3d">いまは白兵戦フェイズではない。除去の DR は CCPh の終わり</div>';
    R+=it('<span style="color:#ff6a5a">赤</span>','',ryD6(G.r,"mfClr('r',"))+it('白','',ryD6(G.w,"mfClr('w',"))+it('','',bt(true,'🎲 2 つ振る',"mfClr('rw',0)"));}
  else{R+=okBox(res.ok,res.ok?'除去 成功':'失敗','DR '+res.raw+sg(d)+' = '+res.f+(res.ok?'':'。Labor を置いた(次の除去に −'+Math.min(2,C.lb||1)+'、B24.8)')+(res.cr?'。原 DR '+res.raw+': 除去した部隊に損耗':''));
    if(res.cr)R+=it('損耗(B24.74)',G.crd?'部隊の判定を開いた':'除去に加わった全員。指揮官・英雄は負傷の dr',bt(!G.crd,'部隊に反映 →','mfClrCr()'));
    if(G.done==='side'){R+='<div class="ij2Hd"><b>TB を置く 2 つの辺</b><small>攻撃側が選ぶ'+(G.pt.length?'。入った時の部分 TB の辺を含める(Errata)':'')+'</small></div>'+it('','',[4,5,0,1,2,3].map(function(q){var on=G.s.indexOf(q)>=0;return bt(on,mnSd(k,q)+(mnTbAt(k,q)?' (TB)':''),G.pt.indexOf(q)>=0?"btToast('入った時の部分 TB の辺')":"mfClr('s',"+q+")",'min-width:92px');}).join(''),'ij2W')+it('','',bt(G.s.length===2,'TB を置く','mfClrSide()'));}
    else if(G.done==='tb')R+='<div class="rmNote">TB を置いた。そこを通って出る時は攻撃されない。入る時は 2 倍の MF・MP で攻撃されない(B28.61)。</div>';else if(G.done==='all')R+='<div class="rmNote">6 つの辺すべてに TB: 地雷と TB を取り除いた。</div>';}
  return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
/* ---- HE の集中 FFE・爆弾(B28.62): 原 DR で KIA → なくなる、K → 1 列・1 個減る ---- */
function mnObB(i,x){var k=x.bd!=null?mnK({bd:x.bd,col:x.c,row:x.r}):'';if(!k)return '';var s=obSl()[i],m=s&&s.m,hs=m&&m.hx&&m.hx[x.k],q=hs&&hs.res;if(!q)return '';if(hs.mnD)return '<span class="rmSub" style="color:#ffb040">'+esc(hs.mnD)+'</span>';if(!mnHas(k)||m.harass)return '';var c=cvLook(q.orig,q.ci),z=/KIA/.test(c)?'kia':/^K/.test(c)?'k':'';return z?'<button class="rmB on" style="width:auto;margin:4px 6px 2px 0" onclick="event.stopPropagation();mfMnOb('+i+','+x.k+",'"+z+"')\">地雷原: 原 DR "+q.orig+' = '+esc(c)+' → '+(z==='kia'?'なくなる':'1 段階減る')+'(B28.62)</button>':'';}
window.mfMnOb=function(i,xk,z){var x=ASLFULL_OBA_HEXES(i)[xk],k=mnK({bd:x.bd,col:x.c,row:x.r}),hs=obSl()[i].m.hx[xk],a=mnAp(k),t=mnI(k).at||0,g='';if(z==='kia'){delete (S_LOS.mineHexes||{})[k];mnSet(k,{at:0,kn:0});g='地雷原はなくなった';}
  else{if(a===0){btToast('強さが不明です。先にヘクスメニューで強さを決めてください');return;}var o=[];if(a!==null){var n={12:8,8:6,6:0}[a]||0;if(n)S_LOS.mineHexes[k]=n;else delete S_LOS.mineHexes[k];o.push('対人 '+a+'→'+(n||'なし'));}if(t){mnSet(k,{at:t-1});o.push('対戦車 '+t+'→'+(t-1||'なし'));}if(!mnHas(k))mnSet(k,{kn:0});g=o.join('・');}
  if(!mnHas(k)&&S_LOS.tbHexes)delete S_LOS.tbHexes[k];hs.mnD=mnNm(k)+': '+g+'(B28.62)';rdSave();ryDraw();btToast(hs.mnD+'。相手に知らせる必要はない');};
/* ---- オンライン: 地雷の持ち主の画面で知らせる(相手の画面には地雷が出ない) ---- */
var MNO='';setInterval(function(){try{if(!(window.MF_ON&&MF_ON.live&&MF_ON.live()&&window.MF_OPMV))return;var m=MF_OPMV();if(!m||!m.p||m.p.length<2)return;var s=m.id+':'+m.q;if(s===MNO)return;MNO=s;var f=function(p){return p[0]+':'+p[1]+':'+p[2];},a=f(m.p[m.p.length-2]),b=f(m.p[m.p.length-1]),q=mnStepQ(a,b,{at:!!m.v,fb:m.f||0});if(q.length)btToast('💥 相手が地雷原'+q.map(function(z){return ' '+mnNm(z.k)+(z.w==='out'?' を出た':' に入った');}).join('・')+'。相手のユニットのメニュー →「地雷の攻撃」(B28.41)');}catch(e){}},1200);
