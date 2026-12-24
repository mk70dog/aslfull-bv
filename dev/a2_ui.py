# 画面: メインメニューを SK3 の形に・ツールバーの同期ボタン
rep("var MF_MV=null;\nfunction mvUsed()","var MF_MV=null;window.mfMvTestOn=function(){return !!(MF_MV&&MF_MV.test);};\nfunction mvUsed()")
rep("""  h+=tb('fa g dis','編成を同期(2台のiPad)',"mfLater(2,'同期')",IC.tb['編成を同期(2台のiPad)']);""",
"""  if(window.nmGsBtnOn&&nmGsBtnOn()){var nw=NM_GS.newAt&&Date.now()-NM_GS.newAt<9000;h+=tb('fa g','編成を同期(2台のiPad、長押しで設定)',"if(NM_GS.lpDone){NM_GS.lpDone=0;return;}nmGsSync()",'<b style="position:relative;line-height:1"><svg viewBox="0 0 24 24" width="22" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M19.5 9A7.5 7.5 0 0 0 6 6.5L4.5 8"/><path d="M4.5 3.5V8H9"/><path d="M4.5 15A7.5 7.5 0 0 0 18 17.5l1.5-1.5"/><path d="M19.5 20.5V16H15"/></svg>'+(nmAsOn()&&nmsRole()?'<i style="position:absolute;right:-5px;top:-1px;width:'+(nw?10:7)+'px;height:'+(nw?10:7)+'px;border-radius:50%;background:'+(nw?'#ffb020':'#3ccf6e')+'"></i>':'')+'</b>'+nmRoleBadge(),' style="flex-direction:column;gap:0;-webkit-touch-callout:none" onpointerdown="nmGsLpStart()" onpointerup="nmGsLpEnd()" onpointerleave="nmGsLpEnd()" oncontextmenu="event.preventDefault();return false;"');}""")
i=s.index("function modeSeg(){"); j=s.index("window.mfMenuRebuild=function()",i)
s=s[:i]+r'''/* v572(sample-ui37): メインメニューを SK3 v1898 の nmFtMenuHTML と同じ形に(モード 3 種・同期の設定の要約・アプリ更新・システムログ・ゲーム/表示/システムのタブ) */
function modeSeg(){var m=mfMode();var it=[['judge','判定','リアル盤<br>＋判定アプリ'],['online','オンライン対戦','アプリだけで<br>遠くの人と'],['ai','AI対戦','アプリだけで<br>AIと']];
  return '<div id="mfModeSeg" style="display:flex;gap:3px;background:#0e1218;border:1px solid #39414f;border-radius:10px;padding:3px;margin:2px 0 6px">'+it.map(function(x){var on=x[0]===m;return '<div style="flex:1;text-align:center;padding:8px 2px;border-radius:8px;font-size:13px;font-weight:bold;cursor:pointer;line-height:1.2;'+(on?'background:linear-gradient(#d8b04a,#9a7418);color:#fff':'color:#8899aa')+'" onclick="event.stopPropagation();mfModeSet(\''+x[0]+'\')">'+x[1]+'<small style="display:block;font-size:10px;font-weight:normal;margin-top:2px;">'+x[2]+'</small></div>';}).join('')+'</div>';}
var UPIC='<svg class="miIc" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-3px;flex:0 0 auto"><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7"></path></svg>';
window.mfMnTab=function(t){window.MF_MNCUR=t;mfMenuRebuild();};
function menuHTML(){
  var ver=(typeof APP_VERSION==='string'&&(APP_VERSION.match(/v0\.(\d+)/)||[])[1])||'',jm=mfMode()==='judge',W='width:100%;height:34px;justify-content:center;gap:8px;font-size:14px;letter-spacing:0;',L=W+'justify-content:flex-start;padding:0 12px;',cur=window.MF_MNCUR||'game';
  var tag=function(t,on){return '<span style="margin-left:auto;padding:1px 9px;border-radius:9px;font-size:11px;font-weight:700;'+(on?'background:#ffd060;color:#14171d':'background:#2a2f3a;color:#9ab')+'">'+t+'</span>';};
  var h='<div class="mfXW"><button class="mfX" title="閉じる" aria-label="閉じる" onclick="event.stopPropagation();document.getElementById(\'mfMn\').remove()"><span>✕</span></button></div>';
  h+='<div style="padding:0 2px 2px;min-height:26px"><span style="font-size:12px;color:#8899aa;font-weight:700">メインメニュー</span></div>'+modeSeg();
  if(jm&&window.nmSySumHTML){try{h+=nmSySumHTML();}catch(e){}}
  h+=mb(UPIC+' アプリ更新 <span style="font-size:11px;color:#8899aa">(v'+ver+')</span>',"ASLFULL_UPDATE()",null,0,W+'color:#ffd060')+'<div style="height:2px"></div>'+mb('🤖 システムログ <span style="font-size:11px;color:#8899aa">(Claudeへ)</span>',"OpLogShowAndCopy()",null,0,W+'color:#7fd0ff');
  h+='<div style="display:flex;gap:3px;margin:8px 0 4px">'+[['game','ゲーム'],['view','表示'],['sys','システム']].map(function(t){var on=t[0]===cur;return '<button onclick="event.stopPropagation();mfMnTab(\''+t[0]+'\')" style="flex:1;padding:6px 0;border-radius:7px;border:0;font:bold 13px AppFont,AppJP,monospace;cursor:pointer;'+(on?'background:#ffd060;color:#14171d':'background:#232a35;color:#aab')+'">'+t[1]+'</button>';}).join('')+'</div><div style="display:flex;flex-direction:column;gap:5px">';
  if(cur==='game')h+=gr([mb('マルチ判定',"mfHqOpen()",'マルチ判定',0,W),mb('判定履歴',"S.showLog=true;Draw()",'判定履歴',0,W)])+mb('部隊',"nmSuOpen()",'部隊',0,W)+mb('シナリオ選択',"mfOld('scen')",'シナリオ選択',0,W)+mb('セーブ',"mfLater(3,'セーブ')",'バックアップ',1,W)+mb('マップクリア',"LosClearMapAll()",'マップクリア',0,W);
  else if(cur==='view')h+=mb('⟳ 画面を90°回転',"LosRotateViewBy(90)",null,0,L)+mb('⟲ 地図を左に90°回転',"LosRotateViewBy(-90)",null,0,L)+mb('↔ 横幅に合わせる',"LosFitWidth()",null,0,L);
  else h+=(jm&&window.nmMasterRowHTML?nmMasterRowHTML():'')+(jm?mb('⇅ 同期の設定'+tag(nmFbOn()?'Firebase':'未設定',nmFbOn()),"nmSyCfgOpen()",null,0,L).replace('<span>⇅','<span style="display:flex;flex:1;align-items:center">⇅'):'')+mb('🗂 データの管理',"mfLater(3,'データの管理')",null,1,L);
  return h+'</div>';}
window.mfMenuOpen=function(){var b=document.querySelector('.mfMenuB');if(b&&!document.getElementById('mfMn'))mfMenu(b);};
'''+s[j:]
# 同期の画面のボタンを SK3 と同じ見た目に
rep('.mfB.dis{opacity:.35}','''.mfB.dis{opacity:.35}
:is(#nmSyCfg,#nmFb) button.b{background:#14171d!important;border:0 solid #2a2f3a;border-radius:8px;box-shadow:rgb(14,14,12) 0 3px 0 0,rgba(0,0,0,.45) 0 4px 2px 0,rgb(42,47,58) 0 0 0 .5px;color:#ccddee;font-family:AppFont,AppJP,monospace;min-height:0;cursor:pointer}
:is(#nmSyCfg,#nmFb) button.b::before,:is(#nmSyCfg,#nmFb) button.b::after{content:none!important}
#nmSyCfg button.b[style*="background:#2f9e5a"]{background:#2f9e5a!important}
:is(#nmSyCfg,#nmFb) .nmRnd{width:34px;height:34px;padding:0;border-radius:17px;display:flex;align-items:center;justify-content:center;background:#14171d;border:1px solid #4a5566;color:#e8eef4;font-size:15px;cursor:pointer}''')
# 同期オールでは相手の部隊・車両を動かせない(マスター以外)
rep("window.mfVm=function(a,k,v){var o=(RM.v||[])[k];if(!o)return;var eh=o.eh;","window.mfVm=function(a,k,v){var o=(RM.v||[])[k];if(!o)return;var eh=o.eh;if(/^(mv|del|dir|face|setf|tca|ce|mot|kill)$/.test(a)&&window.nmOppLockSd&&nmOppLockSd()===o.sd){nmOppLockMsg();return;}")
rep("window.mfUm=function(a,k,i,v){var o=(RM.u||[])[k],H=RM.h;if(!o||!H)return;var eh=o.eh,g=eh.grp;","window.mfUm=function(a,k,i,v){var o=(RM.u||[])[k],H=RM.h;if(!o||!H)return;var eh=o.eh,g=eh.grp;if(/^(mv|del)$/.test(a)&&window.nmOppLockSd&&nmOppLockSd()===o.sd){nmOppLockMsg();return;}")
rep('var APP_VERSION="ASLFULL-v0.571";','var APP_VERSION="ASLFULL-v0.572";')
# 開き直しても残す(SK3 v407「消えないようにする」): マーク・残留火力・流れた煙・道路障害物・壕・地雷・トーチカ・鉄条網
rep("fireHexes:S_LOS.fireHexes,fireStamp:S_LOS.fireStamp,smk2:S_LOS.smk2 /*","buildingMarks:S_LOS.buildingMarks,residFP:S_LOS.residFP,driftHexes:S_LOS.driftHexes,rbHexes:S_LOS.rbHexes,entHexes:S_LOS.entHexes,mineHexes:S_LOS.mineHexes,pillHexes:S_LOS.pillHexes,wireHexes:S_LOS.wireHexes,\n      fireHexes:S_LOS.fireHexes,fireStamp:S_LOS.fireStamp,smk2:S_LOS.smk2 /*")
