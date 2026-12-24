# A-2 ③: SK3(v1898)のセーブ・バックアップをフル版へ
import json,re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read(); SK=json.load(open('/home/claude/work/a2/sk.json'))
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:100],c); s=s.replace(a,b)
V='NM_JSV_KEY NM_JSV_SIG NM_JSV_PH NM_JSV_MIG NM_BU_PFX NM_SAVE_ST'.split()
FN='''nmJsvList nmJsvPut nmJsvAdd nmJsvCp nmJsvNat nmJsvNatLbl nmJsvDt nmJsvSig nmJsvSeen nmJsvSave nmJsvFileOut nmJsvFileIn nmJsvGhF nmJsvGhHdr nmJsvGhName nmJsvGhPut nmJsvGhLoad nmJsvLoad nmJsvDel nmJsvRecv nmJsvAskShow nmJsvAskNo nmJsvAskOk nmJsvOpen nmJsvDraw
nmBuKeys nmBuInfo nmBuExport nmBuImport nmBuRestore nmBuSum nmBuOpen nmSvList nmSvMarkers nmSvSave nmSvLoad nmSvRenOk nmSvDel nmSvExport nmSvImport nmSvHTML nmStateSaveLS'''.split()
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
i=src['nmStateSaveLS'].index("    function(){var L=get(NM_DBG_KEY)"); j=src['nmStateSaveLS'].index("\n",i); src['nmStateSaveLS']=src['nmStateSaveLS'][:i]+src['nmStateSaveLS'][j+1:]
glue=open('/home/claude/work/a2/save_glue.js',encoding='utf-8').read()
body='\n'.join(src[n] for n in V+FN).replace('aslsk_','aslfull_').replace('ASLSK','ASLFULL')
print('left',sorted(set(re.findall(r'aslsk\w*',body))))
k=s.index('<script id="nmSuGlue">')
s=s[:k]+'<script id="nmSvPort">\n/* A-2 ③(v573、sample-ui38): SK3(v1898)の判定モードのセーブ(nmJsv*)・バックアップ(nmBu*)・部隊のセーブ/ロード(nmSv*)・容量不足の時の保存(nmStateSaveLS)。作り方は dev/a2_build38.py、フル版に合わせた所は dev/a2_save_glue.js */\n'+body+'\n'+glue+'</script>\n'+s[k:]
rep("localStorage.setItem('aslfull_state_v1', JSON.stringify(toSave));","var js0=JSON.stringify(toSave);if(typeof nmStateSaveLS==='function')nmStateSaveLS(js0);else localStorage.setItem('aslfull_state_v1',js0);")
rep("""mb('セーブ',"mfLater(3,'セーブ')",'バックアップ',1,W)""","""mb('セーブ',"nmJsvOpen()",'バックアップ',0,W)""")
rep("""mb('🗂 データの管理',"mfLater(3,'データの管理')",null,1,L)""","""mb('🗂 データの管理',"nmDmOpen()",null,0,L)""")
rep("window.mfMvTestOn=function(){return !!(MF_MV&&MF_MV.test);};","window.mfMvTestOn=function(){return !!(MF_MV&&MF_MV.test);};window.mfMvDrop=function(){MF_MV=null;};")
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
