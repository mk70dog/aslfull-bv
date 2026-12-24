# A-2 ③: SK3(v1898)のセーブ・バックアップをフル版へ
import json,re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read(); SK=json.load(open('/home/claude/work/a2/sk.json'))
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:100],c); s=s.replace(a,b)
V='NM_JSV_KEY NM_JSV_SIG NM_JSV_PH NM_JSV_MIG NM_BU_PFX NM_SAVE_ST NM_DBG_KEY NM_LS'.split()
FN='''nmJsvList nmJsvPut nmJsvAdd nmJsvCp nmJsvNat nmJsvNatLbl nmJsvDt nmJsvSig nmJsvSeen nmJsvSave nmJsvFileOut nmJsvFileIn nmJsvGhF nmJsvGhHdr nmJsvGhName nmJsvGhPut nmJsvGhLoad nmJsvLoad nmJsvDel nmJsvRecv nmJsvAskShow nmJsvAskNo nmJsvAskOk nmJsvOpen nmJsvDraw
nmBuKeys nmBuInfo nmBuExport nmBuImport nmBuRestore nmBuSum nmBuOpen nmSvList nmSvMarkers nmSvSave nmSvLoad nmSvRenOk nmSvDel nmSvExport nmSvImport nmSvHTML nmStateSaveLS
nmDbg nmDbgPack nmRepoRole nmB64U nmRepoPut nmRepoAskTok nmRepoDo nmDbgRepoGo nmLsClose nmLsThumbs nmLsPick nmLsSend nmLsZ nmLsShell nmLsMk nmClSetOpen nmClSetDraw nmLsIc nmLsRow nmLsChip nmLsTa nmLsGoBtn nmLsDraw nmLsCopy nmLsOpen0 nmLogSendOpen nmDbgSave nmDbgDl nmShotFiles nmShotJpg nmShotSend'''.split()
src={n:SK[n]['src'] for n in FN+V}
def r1(n,a,b,c=1):
    assert src[n].count(a)==c,(n,a[:80],src[n].count(a)); src[n]=src[n].replace(a,b)
r1('nmJsvFileOut',"'ASLSK_save_'","'ASLFULL_save_'")
r1('nmJsvFileOut',"'_'+o.turnLbl+'_'","'_T'+((o.turn&&o.turn.cur)||1)+((o.turn&&o.turn.half)?'b':'a')+'_'"); r1('nmJsvFileOut',"(o.side?'_'+o.side:'')","(o.nat?'_'+o.nat:'')")
r1('nmJsvFileIn',"o.kind!=='judge-save'||!o.map","o.kind!=='judge-save'||o.app!=='ASLFULL'||!o.map"); r1('nmJsvFileIn','判定モードのセーブファイルではありません','ASLフルの判定モードのセーブファイルではありません')
r1('nmJsvDraw',"T('GitHubは同期に使っているGistに保存')","T('Firebase に保存するには、同期の設定でルーム鍵を入れてください')")
r1('nmJsvOpen',"nmFtMn","mfMn"); r1('nmBuOpen',"nmFtMn","mfMn")
r1('nmBuOpen',"if(window.NM_BUSUM!==false)nmBuClean();","")
r1('nmBuOpen',"display:flex;flex-direction:column;overflow:hidden","display:flex;flex-direction:column;overflow:hidden;background:#1f2227;border:1px solid #39414f;border-radius:14px;box-shadow:0 10px 40px #000")
r1('nmBuOpen','<button class="b sm" style="margin:0;height:36px;padding:0 12px" onclick="nmTvClose()">✕ \'+T(\'閉じる\')+\'</button>','<button class="nmRnd" onclick="nmTvClose()"><span>✕</span></button>')
r1('nmBuOpen','同期(Firebase)とClaudeに送る設定・画面の設定','同期(Firebase)・画面の設定'); r1('nmBuOpen','GitHubのトークン(Claudeに送る用など)は含めない','GitHubのトークンは含めない')
r1('NM_BU_PFX',"/^(aslsk|nm|bt|BT_)/","/^aslfull/")
r1('nmBuExport',"'ASLSK_backup_'","'ASLFULL_backup_'"); r1('nmBuExport',"ASLSK バックアップ","ASLFULL バックアップ"); r1('nmBuExport',"type:'aslsk-backup'","type:'aslfull-backup'")
r1('nmBuImport',"'aslsk-backup'","'aslfull-backup'"); r1('nmBuImport',"ASLSKの","ASLフルの")
r1('nmBuRestore',"try{btRecSave=function(){};}catch(e){}",""); r1('nmBuRestore',"window.__nmBuLock=1;","window.__nmBuLock=1;clearInterval(NMS.timer);")
r1('nmBuSum',"^aslsk_map_[a-z]+_(S\\d+)","^aslfull_map_myat_(\\w+)"); r1('nmBuSum',"state_v1|jsaves|jsv_|bt_saves|records|bt_rec)/.test(k)","state_v1|jsaves|jsv_|bt_saves|records|bt_rec)|^aslfull-cnt-saves/.test(k)")
r1('nmSvExport',"'aslsk-group-saves'","'aslfull-group-saves'"); r1('nmSvImport',"'aslsk-group-saves'","'aslfull-group-saves'"); r1('nmSvImport','編成のセーブファイルではありません','ASLフルの編成のセーブファイルではありません')
r1('nmSvLoad',"try{saveState();}catch(e){}Draw();","NM_OPPL=null;try{saveState();}catch(e){}Draw();")
r1('nmClSetOpen','nmFtMn','mfMn'); r1('nmLogSendOpen','nmFtMn','mfMn'); r1('nmRepoAskTok','aslsk_3-exp1','aslfull-bv')
r1('nmClSetDraw','GitHub の Fine-grained token(aslsk_3-exp1・Contents 読み書き)','GitHub の Fine-grained token(対象に aslfull-bv・Contents 読み書き)。SK3 のトークンは、GitHub で対象に aslfull-bv を足せばそのまま使えます')
r1('nmClSetDraw',"'✓ '+T('Claude に送れます')","'✓ '+T(nmRepoTokOwn()?'トークンが入っています':'SK3 のトークンを使います')")
r1('nmClSetDraw',"nmLsChip(T('保存'),true,'nmClSetSave()')","nmLsChip(T('保存'),true,'nmClSetSave()')+nmLsChip(T('テスト'),false,'nmClTest()')")
r1('nmClSetDraw','value="\'+String(tk)','value="\'+String(nmRepoTokOwn())'); r1('nmClSetDraw','GIST_SETTINGS_EXPORT()','nmClExport()')
a0=src['nmClSetDraw'].index('GIST_SETTINGS_IMPORT(this)');b0=src['nmClSetDraw'].index('800)',a0)+4;src['nmClSetDraw']=src['nmClSetDraw'][:a0]+'nmClImport(this)'+src['nmClSetDraw'][b0:]
r1('nmLsTa','S29 で部隊Aを全滅させた後、ROFでまた撃てた','BV126 で部隊Aを移動させた後、残留火力の判定が出なかった')
glue=open('/home/claude/work/a2/save_glue.js',encoding='utf-8').read()
body=('\n'.join(src[n] for n in V+FN)+'\nNM_DBG.on=true;\n'+json.load(open('/home/claude/work/a2/sk_x.json'))[131]['src']).replace('aslsk_','aslfull_').replace('ASLSK','ASLFULL')
assert not re.search(r'aslsk_',body),'aslsk_ のキーが残っている';print('left',sorted(set(re.findall(r'aslsk\w*',body))))
k=s.index('<script id="nmSuGlue">')
s=s[:k]+'<script id="nmSvPort">\n/* A-2 ③(v573、sample-ui38): SK3(v1898)の判定モードのセーブ(nmJsv*)・バックアップ(nmBu*)・部隊のセーブ/ロード(nmSv*)・容量不足の時の保存(nmStateSaveLS)。作り方は dev/a2_build38.py、フル版に合わせた所は dev/a2_save_glue.js */\n'+body+'\n'+glue+'</script>\n'+s[k:]
rep("localStorage.setItem('aslfull_state_v1', JSON.stringify(toSave));","var js0=JSON.stringify(toSave);if(typeof nmStateSaveLS==='function')nmStateSaveLS(js0);else localStorage.setItem('aslfull_state_v1',js0);")
rep("""mb('セーブ',"mfLater(3,'セーブ')",'バックアップ',1,W)""","""mb('セーブ',"nmJsvOpen()",'バックアップ',0,W)""")
rep("""mb('🗂 データの管理',"mfLater(3,'データの管理')",null,1,L)""","""mb('🗂 データの管理',"nmDmOpen()",null,0,L)""")
rep("window.mfMvTestOn=function(){return !!(MF_MV&&MF_MV.test);};","window.mfMvTestOn=function(){return !!(MF_MV&&MF_MV.test);};window.mfMvDrop=function(){MF_MV=null;};")
# システムログ: SK3 と同じ「Claude に送る」画面へ(同期のログは nmDbgText に入るので、操作ログに付けていた分はやめる)
i=s.index("(function(){var o=window.OpLogBuildText;if(typeof o==='function')window.OpLogBuildText="); j=s.index("\n",i); s=s[:i]+s[j+1:]
rep('(Claudeへ)</span>\',"OpLogShowAndCopy()"','(Claudeへ)</span>\',"nmLogSendOpen()"')
rep("line-height:1.5;z-index:10000;box-shadow:0 6px 20px rgba(0,0,0,0.5);max-width:88vw","line-height:1.5;z-index:2147483600;box-shadow:0 6px 20px rgba(0,0,0,0.5);max-width:88vw")
# 消す操作の前に残す
rep("if(a==='del'){var L=nmSideList(o.sd),j=L.indexOf(eh);","if(a==='del'){nmBkSnap('車両を消去');var L=nmSideList(o.sd),j=L.indexOf(eh);")
rep("if(a==='kill'){var Lk=","if(a==='kill'){nmBkSnap('車両を撃破');var Lk=")
rep("if(a==='del'){var L=o.sd==='f'?S_LOS.friendHexes:S_LOS.enemyHexes;","if(a==='del'){nmBkSnap('部隊を消去');var L=o.sd==='f'?S_LOS.friendHexes:S_LOS.enemyHexes;")
rep("if(a==='rm'){var x=(nmGeList(g).items||[])[i];if(!x)return;","if(a==='rm'){var x=(nmGeList(g).items||[])[i];if(!x)return;nmBkSnap('ユニットを除去');")
rep("  h+=sec('情報')+it('info',","  if(window.nmDmOpen)h+=it('back','マップを元に戻す','消す前・シナリオ切替・受信の前の地図と編成(最大15件)',\"mfRmClose();nmDmOpen('bk')\");\n  h+=sec('情報')+it('info',")
# 地図を置き換える所では、相手のカウンターを守る位置を取り直す
rep("if(P.r.turn)S.turn=P.r.turn;","if(P.r.turn)S.turn=P.r.turn;NM_OPPL=null;")
rep("(S_LOS.friendHexes.length+S_LOS.enemyHexes.length);","(S_LOS.friendHexes.length+S_LOS.enemyHexes.length);NM_OPPL=null;")
s=s.replace(':is(#nmSyCfg,#nmFb)',':is(#nmSyCfg,#nmFb,#nmTv,#nmDm)')
rep('var APP_VERSION="ASLFULL-v0.572";','var APP_VERSION="ASLFULL-v0.573";')
open(p,'w',encoding='utf-8').write(s); print('ok')
