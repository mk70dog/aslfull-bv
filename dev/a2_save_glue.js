/* ---- フル版とのつなぎ ---- */
var NM_JSV_WAIT=null,NM_TV=null,NM_BU_PEND=null;
/* 地図・編成のほかに、プレイの途中で変わるフル版の状態(弾薬欠乏・車載機銃・風・火災・狙撃・PF の数など) */
var NM_JSV_X=['ammoDepletion','mgStates','gunManhandledThisTurn','gunForfeitedAFPh','gunMAFiredBlock','gunBoundingFireMarker','sniper','scenSnow','scenGebirgOff','scenFort16','pfTracker','mfCtr'];
function nmJsvX(){var x={};Object.keys(S).forEach(function(k){if(NM_JSV_X.indexOf(k)>=0||/^asl[A-Z]/.test(k))x[k]=nmJsvCp(S[k]);});return x;}
/* 2 台でそろえてセーブ・再開するのは、合図が届く同期オールの時だけ */
function nmJsvRole(){try{return nmJsLv()==='all'&&nmFbOn()?(nmsRole()||''):'';}catch(e){return '';}}
function nmJsvCloud(){return 'Firebase';}
function nmJsvGhCfg(){if(nmFbAll())return {tk:'',gid:'firebase'};btToast(T('Firebase のルーム鍵を設定してください(同期の設定 → ③ 設定を開く)'));return null;}
function nmJsvMigFb(){}
function nmJsvMake(name,id){try{saveState();}catch(e){}var sc=S.scen&&S.scen.sel,t=S.turn||{},d=new Date(),rl=nmJsvRole(),nk=rl?nmJsvNat():'',M=nmMapSnap();
  var tl='T'+(t.cur||1)+(t.half?'裏':'表')+(NM_JSV_PH[t.phase]?' '+NM_JSV_PH[t.phase]:'');
  return {app:'ASLFULL',kind:'judge-save',v:1,ver:'v'+String(APP_VERSION).replace(/^.*v0\./,''),id:id||('js'+Date.now()),at:d.toISOString(),name:name||(sc+' '+tl+' '+nmJsvDt(d)),scen:sc,turnLbl:tl,turn:nmJsvCp(t),map:M,
    groups:nmJsvCp((S.savedGroups&&S.savedGroups[sc])||{}),tag:nmJsvCp((S.nmGrpTag||{})[sc])||null,x:nmJsvX(),role:rl,nat:nk,side:rl?(nmJsvNatLbl(nk)||(rl==='p1'?'1P':'2P')):'',cnt:{f:M.friendHexes.length,e:M.enemyHexes.length}};}
/* 地図をまるごと置き換える(セーブ・バックアップ)。移動中なら移動をやめる。相手のカウンターを守る処理は、置き換えた後の位置から始める */
function nmMapLoadAll(m,sc,groups){m=nmMapCp(m)||{};S_LOS.routeMode=false;S_LOS.route=null;S_LOS.fg=null;try{mfMvDrop();}catch(e){}S_LOS.friendHexes=m.friendHexes||[];S_LOS.enemyHexes=m.enemyHexes||[];nmMapPut(m);NM_MAP_FORT.forEach(function(k){S_LOS[k]=m[k]||{};});
  S_LOS.pxA=m.pxA||null;S_LOS.pxB=m.pxB||null;S_LOS.result=null;if(groups){if(!S.savedGroups)S.savedGroups={};S.savedGroups[sc]=nmMapCp(groups);}NM_OPPL=null;
  try{var g=losPrimaryFireGroup();if(g&&g.activeGroupSlot&&(S.savedGroups[sc]||{})[g.activeGroupSlot])FgSelectGroupSlot(g.id,g.activeGroupSlot);}catch(e){}}
function nmMapShow(){try{saveState();}catch(e){}try{mfRmClose();}catch(e){}if(S_LOS.pxA&&S_LOS.pxB){try{LosRunPixel();}catch(e){}}try{Draw();}catch(e){}}
function nmJsvApply(o){var sc=S.scen&&S.scen.sel;if(o.scen!==sc){try{SSEL(o.scen);NAVTAB('los');}catch(e){}NM_SC_PEND=null;var n=0,w=function(){if(String(S_LOS.mapSyncedScenId||'').split('|')[0]===o.scen||n++>40)nmJsvApply2(o);else setTimeout(w,250);};setTimeout(w,100);return;}nmJsvApply2(o);}
function nmJsvApply2(o){var sc=o.scen;if((S.scen&&S.scen.sel)!==sc){btToast(T('シナリオを切り替えられませんでした'));return;}try{nmBkSnap('セーブから再開する前');}catch(e){}NM_SC_PEND=null;
  if(o.turn)S.turn=nmJsvCp(o.turn);var x=nmJsvCp(o.x)||{};Object.keys(x).forEach(function(k){if(NM_JSV_X.indexOf(k)>=0||/^asl[A-Z]/.test(k))S[k]=x[k];});if(o.tag){S.nmGrpTag=S.nmGrpTag||{};S.nmGrpTag[sc]=nmJsvCp(o.tag);}
  nmMapLoadAll(o.map,sc,o.groups||{});S.nmAsTurnAt=Date.now();NM_GS.ts=nmAsTurnSig();NM_GS.sig=null;
  try{syncAutoSideFromHalf();renderPhaseTracker();renderHeaderChart();}catch(e){}nmMapShow();nmDbg('セーブから再開: '+o.name+' 自軍'+S_LOS.friendHexes.length+'・敵軍'+S_LOS.enemyHexes.length);var w=document.getElementById('nmJsv');if(w)w.remove();btToast(T('セーブから再開しました')+': '+o.name);}
/* マップを元に戻す(自動のバックアップ、最大 15)。フル版は編成も一緒に残しているので、いつも編成も戻す */
function nmBkRestore(n,i){var L=nmBkLoad(NM_BK_KEY)||[],b=L[i];if(!b)return;var sc=S.scen&&S.scen.sel;if(b.scen!==sc){btToast(T('別のシナリオのバックアップです')+'('+b.scen+')');return;}nmBkSnap('元に戻す前');nmMapLoadAll(b.map,sc,b.map.groups);var o=document.getElementById('nmDm');if(o)o.remove();nmMapShow();btToast(T('マップを元に戻しました'));}
function nmBkDesc(m){var a=[],n=function(k){return Object.keys(m[k]||{}).length;},f=(m.friendHexes||[]).length,e=(m.enemyHexes||[]).length;if(f)a.push('自軍'+f);if(e)a.push('敵'+e);[['wreckHexes','残骸'],['smoke','煙幕'],['fireHexes','火災'],['residFP','残留火力'],['buildingMarks','マーク']].forEach(function(q){if(n(q[0]))a.push(q[1]+n(q[0]));});var ft=0;NM_MAP_FORT.forEach(function(k){ft+=n(k);});if(ft)a.push('壕・地雷など'+ft);return a.join(' ');}
function nmTvClose(){NM_TV=null;var o=document.getElementById('nmTv');if(o)o.remove();}
/* データの管理(SK3 の nmDmOpen)。k='bk' でマップを元に戻す一覧 */
function nmDmOpen(k){var mm=document.getElementById('mfMn');if(mm)mm.remove();var o=document.getElementById('nmDm');if(o)o.remove();o=document.createElement('div');o.id='nmDm';o.style.cssText='position:fixed;inset:0;z-index:9600;background:#000a;display:flex;align-items:center;justify-content:center;font-family:AppFont,AppJP,monospace';o.onclick=function(e){if(e.target===o)o.remove();};
  var row=function(t,sub,lb,fn){return '<div style="display:flex;align-items:center;gap:12px;padding:10px 4px;border-bottom:1px solid #2a3240"><div style="flex:1;min-width:0;line-height:1.35"><div style="font-size:15px;color:#e8eef4">'+t+'</div>'+(sub?'<div style="font-size:11.5px;color:#8899aa">'+sub+'</div>':'')+'</div>'+(fn?'<button class="b" style="margin:0;height:38px;min-width:72px;padding:0 14px" onclick="event.stopPropagation();'+fn+'">'+lb+'</button>':'')+'</div>';};
  var sec=function(t){return '<div style="font-size:12px;font-weight:700;color:#e0b850;margin:12px 4px 2px;display:flex;align-items:center;gap:8px"><span>'+t+'</span><span style="flex:1;height:1px;background:#39414f"></span></div>';},X="document.getElementById('nmDm').remove();",h='';
  if(k==='bk'){var L=nmBkLoad(NM_BK_KEY)||[],sc=S.scen&&S.scen.sel,any=false;h+=sec(T('マップを元に戻す')+' '+(sc||''));L.forEach(function(b,i){if(b.scen!==sc)return;any=true;h+=row(nmJsvDt(b.at)+'　'+String(b.reason).replace(/</g,'&lt;'),(nmBkDesc(b.map)||'カウンターなし')+'　'+nmsAgo(b.at),T('戻す'),'nmBkRestore(0,'+i+')');});
    if(!any)h+=row(T('このシナリオのバックアップはまだありません'),T('消す操作・シナリオ切替・同期の受信の前に自動で保存されます'));h+='<div style="font-size:11.5px;color:#8899aa;margin-top:8px;line-height:1.6">'+T('地図と編成を戻します。今の状態も「元に戻す前」として残ります。同期オールの時は、戻した内容が相手にも送られます')+'</div>';}
  else h+=sec(T('この iPad のデータ'))+row(T('マップを元に戻す'),T('消す操作・シナリオ切替・同期の受信の前に自動で残したもの(最大15件)'),T('開く'),"nmDmOpen('bk')")+row(T('バックアップを書き出す・読み込む'),T('セーブ(このiPad)・編成・設定・トークンを1つのファイルに。iPad を替える時・アプリを入れ直す時に'),T('開く'),X+'nmBuOpen()')+row('💾 '+T('判定モードのセーブ'),T('今のプレイをセーブ・後日再開'),T('開く'),X+'nmJsvOpen()')+sec('Claude')+row('🤖 '+T('システムログ'),T('操作と同期のログをコピー'),T('コピー'),X+'OpLogShowAndCopy()');
  o.innerHTML='<div onclick="event.stopPropagation()" style="width:min(620px,94vw);max-height:88vh;overflow:auto;background:#1f2227;border:1px solid #39414f;border-radius:14px;padding:12px 16px 16px;box-shadow:0 10px 40px #000;color:#e8eef4"><div style="display:flex;align-items:center;gap:10px"><button class="nmRnd" onclick="'+(k?'nmDmOpen()':X+'mfMenuOpen()')+'"><span>←</span></button><b style="flex:1;text-align:center;font-size:16px">🗂 '+T('データの管理')+'</b><button class="nmRnd" onclick="'+X+'"><span>✕</span></button></div>'+h+'</div>';document.body.appendChild(o);}
/* マップクリアの前に残す。地図のカウンターは自軍も・残留火力・火災なども消す(前は敵軍・煙幕・残骸・マークだけ消えて自軍が残っていた) */
(function(){var o=window.LosClearMapAll;window.LosClearMapAll=function(){var c=0;try{c=nmBkCount(nmBkPay());nmBkSnap('マップクリア');S_LOS.friendHexes=[];S_LOS.enemyHexes=[];nmMapPut({});NM_MAP_FORT.forEach(function(k){S_LOS[k]={};});S_LOS.fg=null;}catch(e){}var r=o.apply(this,arguments);try{saveState();Draw();}catch(e){}if(c)btToast(T('マップをクリアしました。戻す時はメニュー → システム → データの管理'));return r;};})();
/* 引き継ぎ・シナリオの切り替えでも、相手のカウンターを守る位置を取り直す */
(function(){var o=nmsPayloadMap;nmsPayloadMap=function(){var r=o.apply(this,arguments);if(NM_JSV_SIG)r.jsv=NM_JSV_SIG;return r;};var a=nmsApply;nmsApply=function(P,rl){try{if(rl&&nmJsLv()==='all')nmJsvRecv(P.map&&P.map.jsv,P);}catch(e){}return a.apply(this,arguments);};})();
