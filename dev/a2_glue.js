/* ---- フル版とのつなぎ(SK3 と状態の持ち方が違う所) ---- */
/* 地図で同期するもの(両軍に見えるもの)。地雷・鉄条網・壕・トーチカは相手に見えない場合がある(A12.33・B28)ので相手へは送らず、引き継ぎ・バックアップだけに入れる */
var NM_MAP_OBJ=['wreckHexes','smoke','buildingMarks','fireHexes','fireStamp','driftHexes','rbHexes','residFP'],NM_MAP_ARR=['smk2'],NM_MAP_FORT=['entHexes','mineHexes','pillHexes','wireHexes'];
function nmMapCp(v){return v==null?null:JSON.parse(JSON.stringify(v));}
function nmMapGet(o){NM_MAP_OBJ.forEach(function(k){o[k]=S_LOS[k]||{};});NM_MAP_ARR.forEach(function(k){o[k]=S_LOS[k]||[];});return o;}
function nmMapPut(m){NM_MAP_OBJ.forEach(function(k){S_LOS[k]=m[k]||{};});NM_MAP_ARR.forEach(function(k){S_LOS[k]=m[k]||[];});}
function nmMapSnap(){var o=nmMapGet({friendHexes:S_LOS.friendHexes||[],enemyHexes:S_LOS.enemyHexes||[],pxA:S_LOS.pxA||null,pxB:S_LOS.pxB||null});NM_MAP_FORT.forEach(function(k){if(S_LOS[k]&&Object.keys(S_LOS[k]).length)o[k]=S_LOS[k];});return nmMapCp(o);}
function nmsPayloadMap(){var sc=S.scen&&S.scen.sel,nh=function(L){return (L||[]).filter(function(e){return !e.hip;});},hs={};(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).forEach(function(e){if(e.hip&&e.grp)hs[e.grp]=1;});
  var g0=nmGsOwn((sc&&S.savedGroups&&S.savedGroups[sc])||{}),gr={};Object.keys(g0).forEach(function(k){if(!hs[k])gr[k]=g0[k];});
  var o=nmMapGet({friendHexes:nh(S_LOS.friendHexes),enemyHexes:nh(S_LOS.enemyHexes)});o.groups=gr;try{o.myNat=nmMyNatNow()||'';}catch(e){o.myNat='';}o.mySide=o.myNat?nmSuSide(o.myNat):'';o.lbl=nmOppLblPack();try{o.mOpp=nmMOppPack();}catch(e){o.mOpp=null;}return o;}
/* 受信: 相手の国の側のカウンターを置き換え、煙幕・残骸・火災・残留火力なども合わせる(こちらの送信のほうが新しければ変えない)。A→B・移動の経路は変えない。SK3 の nmsApply(同期オール)と同じ */
function nmsApply(P,rl){var m=P.map||{},sc=P.scen,all=false;try{nmOppLblSet(sc,m.lbl||P.lbl);}catch(e){}nmBkSnap('受信前(共有で置き換え)');
  try{all=!!rl&&nmJsLv()==='all';}catch(e){}if(!all)return;var myAt=0;try{myAt=+localStorage.getItem('aslfull_map_myat_'+sc)||0;}catch(e){}
  if(myAt&&(P.at||0)<myAt)nmDbg('マップ同期: 相手のデータよりこちらの送信が新しいので、煙幕・残骸・火災・残留火力は変えない');else nmMapPut(nmMapCp(m)||{});
  var oN=m.myNat||'',oS=m.mySide||'',my='';try{my=nmMyNatNow();}catch(e){}try{nmMOppApply(m,my,sc);}catch(e){console.log('mopp',e);}
  if(oN&&oS&&oN!==my){var src=(oS==='f'?m.friendHexes:m.enemyHexes)||[],dst=nmSuSide(oN),fr=src.map(function(e){var x=nmMapCp(e);if(x.grp&&!x.veh&&!x.gun)x.grp='相手'+x.grp;return x;});if(dst==='f')S_LOS.friendHexes=fr;else S_LOS.enemyHexes=fr;
    try{nmOppLockSnap();}catch(e){}NM_MOPP_RECV=nmMOppHash(fr);nmDbg('マップ同期: 相手('+nmNatLbl(oN)+')の部隊 '+fr.length+'個を反映');}
  else nmDbg('マップ同期: 相手の国が分からない・同じ国なので部隊は反映しない(相手 '+(oN||'-')+' / こちら '+(my||'-')+')');
  NMS.lastHash=nmsHash();try{saveState();}catch(e){}nmsRedraw(true);}
function nmsRedraw(full){if(full){try{Draw();}catch(e){}}}
function nmBkCount(m){var c=(m.friendHexes||[]).length+(m.enemyHexes||[]).length;NM_MAP_OBJ.concat(NM_MAP_FORT).forEach(function(k){c+=Object.keys(m[k]||{}).length;});return c+(m.pxA?1:0);}
/* モード: フル版の mfMode(判定・オンライン対戦・AI対戦)。同期するのは判定モードだけ */
function nmModeNow(){try{return mfMode();}catch(e){return 'judge';}}
function nmAiNoSync(){return nmModeNow()!=='judge';}
function nmsMode(){try{return nmModeNow()==='judge'&&nmJsLv()==='all'&&GIST_CONFIGURED()?'auto':'off';}catch(e){return 'off';}}
function nmMvTestOn(){try{return !!mfMvTestOn();}catch(e){return false;}}
function nmJsSet(v){S.nmJSync=v;try{saveState();}catch(e){}try{nmsStart();}catch(e){}try{mfSync();}catch(e){}try{if(v!=='none')nmAsKick();}catch(e){}btToast(T('同期')+': '+(v==='none'?T('ナシ'):v==='all'?T('オール(部隊の登録・ターン表・部隊の状態・マップ)'):T('ライト(部隊の登録・ターン表)')));}
function nmSyRole(r){try{localStorage.setItem('aslfull_mapsync_side',r);}catch(e){}NMS.lastHash='';NMS.remoteAt=0;NMS.pushed1=0;NM_GS.sig=null;NM_GS.warned=0;try{mfSync();}catch(e){}nmAsKick();}
function nmFtActFill(){try{mfSync();}catch(e){}}
function nmFtBotFill(){try{mfSync();}catch(e){}}
function nmMenuRebuild(){try{mfMenuRebuild();}catch(e){}}
function nmMnScenBtn(){return '';}
function nmFaceSync(){}
/* 同期のログ(システムログに付ける) */
var NM_DBG={buf:[]};
function nmDbg(t){try{var b=NM_DBG.buf,d=new Date();b.push(d.toTimeString().slice(0,8)+' '+t);if(b.length>300)b.splice(0,b.length-300);}catch(e){}}
(function(){var o=window.OpLogBuildText;if(typeof o==='function')window.OpLogBuildText=function(){var t=o.apply(this,arguments);if(!NM_DBG.buf.length)return t;return t+'\n\n── 同期のログ(v'+String(APP_VERSION).replace(/^.*v0\./,'')+'・'+(nmsRole()||'1P/2P 未設定')+'・'+nmJsLv()+'・'+nmFbStat()+') ──\n'+NM_DBG.buf.slice(-200).join('\n');};})();
/* ターン表を手で進めた時: 射撃済・移動済・PIN・CX(手番の側)を外して(SK3 v1863)、すぐ相手へ送る。残留火力も外す(A8.2) */
(function(){var o=window.mfTurn;window.mfTurn=function(d){var t=S.turn||{},a=(t.cur||1)*2+(t.half||0),e0=!!t.ended;if(d>0&&S.turn)S.turn.phase='rph';var r=o.apply(this,arguments);t=S.turn||{};var b=(t.cur||1)*2+(t.half||0);
  if(b!==a||e0!==!!t.ended){if(b>a&&window.NM_TURNCLR!==false){try{var m=nmTurnClrCore('次のターン');if(Object.keys(S_LOS.residFP||{}).length){S_LOS.residFP={};m.push('残留火力');}if(m.length){btToast(m.join('・')+'を外しました');Draw();}}catch(e){console.log('turnclr',e);}}
    S.nmAsTurnAt=Date.now();NM_GS.ts=nmAsTurnSig();try{saveState();}catch(e){}nmAsKick();}return r;};})();
/* 保存のたびに、同期オールでは相手のカウンターの位置を守る(SK3 v1553) */
(function(){var o=saveState;saveState=function(){try{nmOppLockEnforce();}catch(e){}return o.apply(this,arguments);};})();
window.addEventListener('load',function(){setTimeout(function(){try{nmEmptyGrpFix('起動');}catch(e){}},6000);});
/* 地図のバックアップ(この端末だけ): 壕などと編成も入れる */
function nmBkPay(){var o=nmMapSnap(),sc=S.scen&&S.scen.sel;o.groups=nmMapCp((S.savedGroups&&S.savedGroups[sc])||{});return o;}
/* シナリオを変えた時: 前のシナリオの地図と編成をこの端末に残し(最大 12)、戻った時に元へ戻す(SK3 の nmKeepScenSwap。フル版は編成・ターンも一緒に)。前の地図のカウンターが次のシナリオに残らないように空にする */
var NM_SC_KEY='aslfull_map_by_scen',NM_SC_PEND=null;
(function(){var o=SSEL;SSEL=function(id){var old=S.scen&&S.scen.sel,ch=old!==id,m=null,t=null;if(ch&&old){try{m=nmBkPay();t=nmMapCp(S.turn);}catch(e){}}
  var r=o.apply(this,arguments);if(!ch){setTimeout(function(){try{nmEmptyGrpFix('シナリオ選択後');}catch(e){}},3000);return r;}
  try{var St=nmBkLoad(NM_SC_KEY)||{};if(m&&nmBkCount(m)){St[old]={at:Date.now(),map:m,turn:t};nmBkSnap('シナリオ切替('+old+'→'+id+')',old,m);}
    var ks=Object.keys(St).sort(function(a,b){return (St[b].at||0)-(St[a].at||0);});ks.slice(12).forEach(function(k){delete St[k];});while(!nmBkSaveLS(NM_SC_KEY,St)&&Object.keys(St).length){delete St[Object.keys(St).sort(function(a,b){return (St[a].at||0)-(St[b].at||0);})[0]];}
    S_LOS.friendHexes=[];S_LOS.enemyHexes=[];nmMapPut({});NM_MAP_FORT.forEach(function(k){S_LOS[k]={};});S_LOS.fg=null;NM_SC_PEND=St[id]?{id:id,r:St[id]}:null;NMS.lastHash='';NMS.remoteAt=0;NMS.pushed1=0;NM_GS.sig=null;saveState();}catch(e){console.log('scswap',e);}
  setTimeout(nmScPend,0);return r;};})();
function nmScPend(){var P=NM_SC_PEND;if(!P)return;if((S.scen&&S.scen.sel)!==P.id){NM_SC_PEND=null;return;}if(String(S_LOS.mapSyncedScenId||'').split('|')[0]!==P.id){setTimeout(nmScPend,500);return;}NM_SC_PEND=null;var m=nmMapCp(P.r.map);
  if((S_LOS.friendHexes||[]).length+(S_LOS.enemyHexes||[]).length)return;S_LOS.friendHexes=m.friendHexes||[];S_LOS.enemyHexes=m.enemyHexes||[];nmMapPut(m);NM_MAP_FORT.forEach(function(k){if(m[k])S_LOS[k]=m[k];});if(!S.savedGroups)S.savedGroups={};S.savedGroups[P.id]=m.groups||{};if(P.r.turn)S.turn=P.r.turn;
  try{syncAutoSideFromHalf();renderHeaderChart();}catch(e){}try{saveState();}catch(e){}try{Draw();}catch(e){}btToast(T('このシナリオの前回のマップを戻しました')+'('+P.id+')');}
