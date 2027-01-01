/* ---------- v639(sample-ui104): 遅れた進入(A2.5)・突撃での進入(A2.5・A4.7)・要塞の隠し配置(A12.33)・据えつけた砲の HIP と「?」(A12.34・A12.2) ----------
   要塞: S_LOS.fKn['ent:盤:列:行']=1 相手に見えた、fOp=相手から届いたもの、fSt=配置の時からあるもの(後から掘った物はすぐ見える)、fRc=相手から届いた時の中身。作り方 dev/a2_build104.py */
var ZLD=null;
/* 盤端か・陸つづきか(川・運河の反対側からは入れない) */
function znEdge(i){return ['北','南','東','西'].some(function(d){try{return nmZoneEdge(i,d);}catch(e){return false;}});}
function znComp(no){var c=[],n=0,big=0,z={};BTG.nodes.forEach(function(N,s){if(c[s]!=null||no(N,s))return;var q=[s],k=0;c[s]=n;while(q.length){var i=q.pop();k++;BTG.nodes[i].nb.forEach(function(m){if(c[m]==null&&!no(BTG.nodes[m],m)){c[m]=n;q.push(m);}});}z[n]=k;if(z[big]==null||k>z[big])big=n;n++;});return {c:c,big:big};}
function znLandC(){if(!ZLD||ZLD.g!==BTG){var r=znComp(function(N){return /^Water|Bridge/.test(N.terr)&&(/^Water/.test(N.terr)||(brAll()[N.b+':'+N.c+':'+N.r]||{}).w===8);});ZLD={g:BTG,c:r.c};}return ZLD.c;}
/* 進入のヘクスのうち、塞がれているもの: 既知の敵がいる・大火災・入れない地形・盤のほかの所と切り離されている */
function znBlk(e,B){var sd=rdSd(e),oc={},nx=function(N){var T={boardId:String(N.b),col:N.c,row:N.r},f=null;try{f=ASLFULL_FIRE_BLOCK(T.boardId,T.col,T.row);}catch(x){}if(f)return true;try{var i=losHexTerrainInfoGlobal(Object.assign({id:mnK(T)},T)),r=e.veh?losVehicleMoveCostForInfo(i,losIsWheeledVehicle(e.veh),true):losMoveCostForInfo(i);return !!r&&r.cost==null&&!r.unknown;}catch(x){return false;}};
  rdAll().forEach(function(q){if(q&&!q.off&&!q.rd&&!q.hip&&rdSd(q)!==sd)oc[String(q.boardId)+':'+q.col+':'+q.row]=1;});var C=znComp(nx);
  return B.filter(function(i){var N=BTG.nodes[i];return oc[N.b+':'+N.c+':'+N.r]||C.c[i]==null||C.c[i]!==C.big;}).length;}
function znDelay(e,Y,i,cur){var b0='進入の範囲の外です',best=null,cp=znLandC();Y.forEach(function(q){if(!q.z)return;var B=[];BTG.nodes.forEach(function(N,j){if(q.z.f(j)&&znEdge(j))B.push(j);});if(!B.length)BTG.nodes.forEach(function(N,j){if(q.z.f(j))B.push(j);});if(!B.length)return;var n=cur-q.T,d=99;B.forEach(function(j){if(cp[j]===cp[i])d=Math.min(d,btDist(i,j));});var k=znBlk(e,B),t='(いま塞がれているのは '+k+' / '+B.length+' ヘクス)',o;
    if(n<=0)o=k===B.length?{s:1,bad:'進入のヘクスは全部塞がれています。1 ターン遅れて、次のターンに 4 ヘクス以内から入ります(A2.5)'}:{s:0,bad:b0+'。塞がれて入れない時だけ、1 ターン遅れて 4 ヘクス以内から入れます(A2.5)'+t};
    else if(d<=4*n&&znEdge(i))o={s:3,dl:1,bad:'遅れた進入(A2.5): T'+q.T+' から '+n+' ターン遅れなので '+4*n+' ヘクス以内。ここは '+d+' ヘクス。'+(n>1?'前のターンの範囲':'T'+q.T+' の進入ヘクス')+'が全部塞がれていた時だけ'+t};
    else o={s:2,bad:b0+'。'+n+' ターン遅れで入れるのは、'+4*n+' ヘクス以内の盤端だけです'+(d===99?'。川・運河の反対側からは入れません':'(ここは '+d+' ヘクス)')+'(A2.5)'};if(!best||o.s>best.s)best=o;});return best||{bad:b0+'です'};}
/* ---- 突撃での進入 ---- */
function znAdvC(n){var t={boardId:n.bd,col:n.col,row:n.row},f=null;try{f=ASLFULL_FIRE_BLOCK(n.bd,n.col,n.row);}catch(e){}if(f)return {err:f};var i=losHexTerrainInfoGlobal(Object.assign({id:mnK(t)},t)),c=losMoveCostForInfo(i),j=btNodeOf(n.bd,n.col,n.row),rd=false;try{rd=j!=null&&['北','南','東','西'].some(function(d){return nmZoneEdge(j,d)&&znOut(j,d);});}catch(e){}
  if(!rd&&(!c||c.cost==null))return {err:'入れない地形です'};return {c:(rd?1:c.cost)+(ASLFULL_SNOW_STEP(false,false,0,0,rd?'Dirt Road':null)||0),en:0};}
function znAdvB(M){if(!M||!M.eh||M.h.lv||!S.turn||S.turn.phase!=='aph'||!btGraphReady())return '';var i=btNodeOf(M.h.bd,M.h.col,M.h.row),s=nmStOf(M.eh);if(i==null||!znEdge(i))return '';if(s.mfU||s.mv||s.noLv||s.fired)return '';var q=null,a=avQ(M.h,Object.assign({},M.h,{lv:0,off:1}),M.eh,M.sd,avU(M.eh),M.mode);try{q=znEntry(M.eh);}catch(e){}
  return '<div class="rtRow" style="margin-top:6px"><button class="umB" onclick="event.stopPropagation();mfAdvOff()">盤外からこのヘクスへ進入</button><span style="font-size:12px;color:'+(a.k==='no'?'#ff7a6a':a.k==='cx'?'#ffb428':'#5fe08a')+'">'+(a.k==='no'?esc(a.why):'入る MF '+a.c+(a.k==='cx'?'・CX になる':''))+'</span></div><div style="font-size:12px;line-height:1.5;color:'+(q&&!q.ok?'#ffb347':'#8899aa')+'">'+(q?(q.ok?'進入の範囲の中です。':q.bad+'。'):'')+'このターンに盤外から来る部隊だけ(A2.5)</div>';}
window.mfAdvOff=function(){var M=MF_ADV;if(!M)return;M.off=1;advTap({boardId:M.h.bd,col:M.h.col,row:M.h.row,lv:0});if(MF_ADV)MF_ADV.off=0;else try{var s=nmStOf(M.eh);s.advIn=rdTk();rdSave();}catch(e){}};
/* ---- 砲の HIP: 配置の確かめ ---- */
function znGunAt(e){return rdAll().some(function(q){return q.gun&&!q.veh&&q.hip&&!q.off&&mnK(q)===mnK(e)&&rdSd(q)===rdSd(e);});}
function znMan(p){return !!(p.e.grp&&!p.e.gun&&!p.e.veh&&znGunAt(p.e)&&p.U.filter(function(x){return x.kind==='mmc';}).length===1);}
function znGunHip(p,con,add){var e=p.e;if(!e.hip||!e.gun||e.veh)return;var s=e.st||{};if(s.lim||s.mvd)add(p,'Emplaced でない砲は、SSR がなければ HIP にできません','A12.34');if(!con&&window.MF_CON&&MF_CON.eyes(MF_FL.hOf(e),p.sd,e).un.length)add(p,'隠蔽地形の外の砲は、敵の LOS の外でなければ HIP にできません','A12.34');
  rdAll().forEach(function(q){if(q.grp&&!q.gun&&!q.veh&&q.hip&&mnK(q)===mnK(e)&&rdSd(q)===p.sd&&(rdItems(q.grp)||[]).length===1){var w=[];try{w=(nmGeList(q.grp).sw||[]);}catch(x){}if(w.length)add(p,'SW を持つ操作班は、砲と一緒に HIP にできません(SSR で許された時を除く)','A12.34');}});}
/* ---- 要塞の隠し配置(A12.33)。相手の iPad には、見つかった物だけを送る ---- */
var HPFT={ent:['entHexes','entCap','蛸壺・塹壕'],wire:['wireHexes',null,'鉄条網'],pill:['pillHexes',null,'トーチカ'],mine:['mineHexes','mineInf','地雷原']};
function frOn(){try{return !!MF_ON.live();}catch(e){return false;}}
function frPl(){try{return !!MF_ON.play()&&!MF_ON.s().fix;}catch(e){return false;}}
function frO(n){return S_LOS[n]||(S_LOS[n]={});}
function frKeys(){var o=[];Object.keys(HPFT).forEach(function(t){var m={};HPFT[t].slice(0,2).forEach(function(n){if(n&&n!=='entCap')Object.keys(S_LOS[n]||{}).forEach(function(k){if(t!=='mine'||mnHas(k))m[k]=1;});});Object.keys(m).forEach(function(k){o.push(t+':'+k);});});return o;}
function frGet(q){var i=q.indexOf(':'),t=q.slice(0,i),k=q.slice(i+1),a=(S_LOS[HPFT[t][0]]||{})[k],b=HPFT[t][1]?(S_LOS[HPFT[t][1]]||{})[k]:null;if(a===undefined&&b==null)return null;return JSON.stringify([a===undefined?null:a,b==null?null:b]);}
function frSet(q,s){var i=q.indexOf(':'),t=q.slice(0,i),k=q.slice(i+1),v=s?JSON.parse(s):[null,null];[0,1].forEach(function(n){var f=HPFT[t][n];if(!f)return;if(v[n]==null){if(S_LOS[f])delete S_LOS[f][k];}else frO(f)[k]=v[n];});}
function frKn(q){return !!(S_LOS.fKn||{})[q]||q.indexOf('mine:')===0&&!!mnI(q.slice(5)).kn;}
/* 自分の、まだ隠れている要塞か */
function frHid(t,h){var q=t+':'+brKey(h);return frPl()&&frGet(q)!=null&&!(S_LOS.fOp||{})[q]&&!frKn(q);}
/* 相手へ送る中身。地雷は「ある」ことだけで、強さは送らない */
function frOut(q){if(q.indexOf('mine:'))return frGet(q);return JSON.stringify([0,{kn:1}]);}
function frShow(q,why){if(frKn(q))return false;frO('fKn')[q]=1;var i=q.indexOf(':');btToast(mnNm(q.slice(i+1))+' の'+HPFT[q.slice(0,i)][2]+'が相手に見えました('+why+')');return true;}
function frPush(){try{saveState();}catch(e){}try{nmAsKick();}catch(e){}try{MF_ON.push();MF_ON.ui();}catch(e){}try{Draw();}catch(e){}}
/* 中の部隊が「?」・HIP を失った */
function frLose(e){if(!frPl()||!e)return;var k=mnK(e),c=0;if(e.grp&&enIn(e)&&frHid('ent',e))c+=frShow('ent:'+k,'中の部隊が見つかった。A12.33');if(MF_FL.of(e)===-1&&frHid('pill',e))c+=frShow('pill:'+k,'中の部隊が見つかった。A12.33');if(e.st&&e.st.wire&&frHid('wire',e))c+=frShow('wire:'+k,'部隊が見つかった。A12.33');if(c)setTimeout(frPush,0);}
var HPFRS='';
function hpTick(){if(!frOn())return;var K=frKeys(),op=frO('fOp'),kn=frO('fKn'),st=frO('fSt'),ch=0;
  Object.keys(kn).forEach(function(q){if(frGet(q)==null&&q.indexOf('mine:')){delete kn[q];ch=1;}});
  if(!frPl()){Object.keys(st).forEach(function(q){delete st[q];});K.forEach(function(q){if(!op[q])st[q]=1;});st._=1;return;}
  if(!st._){K.forEach(function(q){st[q]=1;});st._=1;ch=1;}
  var sd=nmSuSide(nmMyNatNow()),W=K.filter(function(q){return !op[q]&&!frKn(q)&&q.indexOf('mine:');});if(!W.length)return;
  var g=W.join()+'|'+rdAll().map(function(e){return mnK(e)+(e.hip?'h':'')+(e.grp?rdItems(e.grp).map(function(u){return (u.x.broken?1:0)+(u.x.conc?'?':'');}).join(''):JSON.stringify(e.st||0));}).join();if(g===HPFRS&&!ch)return;HPFRS=g;
  W.forEach(function(q){if(!st[q]){ch+=frShow(q,'試合中に作った')?1:0;return;}var i=q.indexOf(':'),p=q.slice(i+1).split(':'),h={bd:p[0],col:+p[1],row:+p[2],lv:0},E=MF_CON.eyes(h,sd),c=MF_CON.conT(h),w=E.go.filter(function(x){return !c||x.r<=16;})[0];if(w)ch+=frShow(q,w.n+' から '+w.r+' ヘクス。A12.33')?1:0;});if(ch)frPush();}
setInterval(function(){try{hpTick();}catch(e){console.log('frt',e);}},900);
/* 送る・受け取る。相手の要塞をこちらで変えた時(壊した・外した)は、変える前と後を送り、持ち主の側で合わせる */
function frPay(o){if(!frOn()||!MF_ON.play())return o;var op=S_LOS.fOp||{},rc=S_LOS.fRc||{},f={},d={};frKeys().forEach(function(q){if(!op[q]&&frKn(q))f[q]=frOut(q);});Object.keys(op).forEach(function(q){var v=frGet(q);if(v!==rc[q])d[q]=[rc[q],v];});o.frt=f;if(Object.keys(d).length)o.frd=d;return o;}
function frRecv(m){if(!m||!m.frt||!frOn())return;var op=frO('fOp'),rc=frO('fRc'),n=[];
  Object.keys(m.frd||{}).forEach(function(q){var d=m.frd[q];if(op[q]||frGet(q)==null||!HPFT[q.split(':')[0]])return;if(!q.indexOf('mine:')){if(d[1]==null)frSet(q,null);return;}if(frGet(q)===d[0])frSet(q,d[1]);});
  Object.keys(op).forEach(function(q){if(m.frt[q]==null){if(frGet(q)===rc[q])frSet(q,null);delete op[q];delete rc[q];}});
  Object.keys(m.frt).forEach(function(q){var v=m.frt[q];if(!HPFT[q.split(':')[0]]||typeof v!=='string')return;if(!op[q]&&frGet(q)!=null)return;if(op[q]&&rc[q]===v)return;if(!op[q])n.push(mnNm(q.slice(q.indexOf(':')+1))+' '+HPFT[q.split(':')[0]][2]);op[q]=1;rc[q]=v;frSet(q,v);});
  if(n.length){btToast('相手の要塞が見つかりました: '+n.slice(0,4).join('・')+(n.length>4?' ほか':'')+'(A12.33)');try{rubLos();}catch(e){}}}
function frHook(){if(frHook.ok)return;frHook.ok=1;var o=window.nmsPayloadMap;window.nmsPayloadMap=nmsPayloadMap=function(){var r=o.apply(this,arguments);try{return frPay(r);}catch(e){console.log('frPay',e);return r;}};var a=window.nmsApply;window.nmsApply=nmsApply=function(P){var r=a.apply(this,arguments);try{if(P&&P.map&&P.map.frt){frRecv(P.map);NMS.lastHash=nmsHash();saveState();Draw();}}catch(e){console.log('frRecv',e);}return r;};}
function frRow(k){if(!frOn())return '';var o='';Object.keys(HPFT).forEach(function(t){var q=t+':'+k;if(t==='mine'||frGet(q)==null)return;if((S_LOS.fOp||{})[q]){o+='<div class="rmNote" style="color:#8fd0a8">'+HPFT[t][2]+': 相手の物(見つかったので届いた、A12.33)</div>';return;}var K=frKn(q),B2=function(on,l,v){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();mfFrKn(\''+q+"',"+v+')">'+l+'</button>';};o+=rdRow(HPFT[t][2]+' は相手に<br><small style="color:#8899aa">守りの修正を使った時・敵が 16 ヘクス以内で見た時に見せる(A12.33)</small>',B2(!K,'隠れている',0)+B2(K,'見えている',1));});return o;}
window.mfFrKn=function(q,v){if(v)frO('fKn')[q]=1;else if(S_LOS.fKn)delete S_LOS.fKn[q];frPush();try{mfRmRe();}catch(e){}};
window.MF_ADV_ON=function(){return MF_ADV;};
window.MF_ZNT={entry:znEntry,obs:znObs,blk:znBlk,chk:znChk,land:znLandC,edge:znEdge};
window.MF_FRT={hid:frHid,lose:frLose,row:frRow,hook:frHook,tick:hpTick,recv:frRecv,pay:frPay};
