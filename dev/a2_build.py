# A-2 ①②: SK3(v1898)の同期(設定・Firebase・編成・ターン表・地図)をフル版へ。sk.json は idx.js で作る
import json,re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read(); SK=json.load(open('/home/claude/work/a2/sk.json')); X=json.load(open('/home/claude/work/a2/sk_x.json'))
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:100],c); s=s.replace(a,b)
V='NMS NMS_FILE NM_FB NM_FB_DEF NM_FB_FETCH0 NM_GH_BO NM_GH_EC NM_GH_RL NM_GH_W NM_BK_KEY NM_AXIS NM_OPPL'.split()
FN='''nmFbGet nmFbSet nmFbUrl nmFbReady nmFbOn nmNoGist nmFbEnc nmFbDec nmFbBase nmFbAuth nmFbApply nmFbStream nmFbGistJson nmFbResp nmFbFetch nmFbNewRoom nmFbStat nmFbAll nmFbOpen nmFbDraw nmFbExport nmFbDl nmFbImport nmFbRead nmFbRoomNew nmFbCopy nmFbReset nmFbSave nmFbMode nmFbTest
nmGhWaitTxt nmGhRateNote nmsRole nmsSetRole nmsFile nmsDev nmsHash nmsHdr nmsPush nmsPull nmsMan nmsPushGap nmsFast nmsCmp nmsTick nmsStart nmsAgo
nmBkLoad nmBkSaveLS nmBkSnap nmLsKB nmLsTop
nmGsSt nmGsGrpCore nmGsGrpSig nmGsScanEdits nmGsApplyEdit nmGsOwn nmGsBtnOn nmGsRoleAsk nmAsToggle nmGsTakeover nmGsSetRole nmGsSync nmGsLpStart nmGsLpEnd nmGsMark nmGsDone nmGsBtnSt
nmJsLv nmAsOn nmTurnOrd nmTurnAccept nmAsTurnSig nmAsPfSig nmAsTouch nmAsKick nmAsLoop nmAsTurnLbl
nmTurnClrCore nmTurnRemoteClr nmUFiredOff nmNatAxis nmSameSide nmRoleDup nmRoleBadge nmTurnRoleCnt nmTurnRoleOf nmTurnRoleTag nmMasterIc nmMasterOn nmMasterSet nmMasterRowHTML
nmSyCfgClose nmSyCfgRe nmSySumHTML nmSyMoreHTML nmSyFbBox nmSyCfgOpen
nmOppTmp nmOppLockSd nmOppLockSnap nmOppLockEnforce nmOppLockMsg nmStrHash nmMOppKey nmMOppHash nmMOppPack nmMOppApply nmOppLblPack nmOppLblSet nmEmptyGrpFix nmPfLimit nmScnDi'''.split()
FU=set(json.load(open('/home/claude/work/a2/fu_names.json')))
print('already in full:',[n for n in FN if n in FU])
FN=[n for n in FN if n not in FU]
src={n:SK[n]['src'] for n in FN}
def r1(n,a,b,c=1):
    assert src[n].count(a)==c,(n,a[:80],src[n].count(a)); src[n]=src[n].replace(a,b)
MAPFILL="nmMapPut(m)"
r1('nmFbGet',"return v||NM_FB_DEF[k]||'';","if(!v&&/^(url|key|room|on)$/.test(k))try{v=localStorage.getItem('aslsk_'+'fb_'+k)||'';}catch(e){} /* 同じ端末(同じサイト)の SK3 で設定済みなら、そのルーム鍵などを使う */return v||NM_FB_DEF[k]||'';")
r1('nmFbBase',"'/aslsk/'","'/aslfull/'")
r1('nmFbExport',"app:'ASLSK3M'","app:'ASLFULL'"); r1('nmFbExport',"'ASLSK_sync_'","'ASLFULL_sync_'")
r1('nmFbImport',"J.type==='aslsk_gist_settings'","/gist_settings$/.test(String(J.type||''))")
r1('nmFbSave',"if(nmFbGet('on')==='1'){","nmFbSet('on','1');{")
r1('nmFbStat',"if(nmFbGet('on')!=='1')return 'Gist';","if(!nmFbOn())return 'Gist';")
r1('nmFbDraw',"on=nmFbGet('on')==='1'","on=nmFbOn()")
r1('nmGsSync',"try{nmFtBotFill();}catch(e){}try{if(NM_SU)nmSuDraw();}catch(e){}","try{if(NM_SU)nmSuDraw();}catch(e){}")
src['nmGsSync']=re.sub(r"try\{var ijE=.*?nmIjDraw\(\);\}catch\(e\)\{\}","",src['nmGsSync'])
r1('nmGsSync',"mapSnap=nmsPayloadMap();delete mapSnap.groups;","mapSnap=nmMapSnap();")
a=src['nmGsTakeover'].index("S_LOS.friendHexes=m.friendHexes||[]"); b=src['nmGsTakeover'].index("nm0=(S_LOS.friendHexes.length")
src['nmGsTakeover']=src['nmGsTakeover'][:a]+"S_LOS.friendHexes=m.friendHexes||[];S_LOS.enemyHexes=m.enemyHexes||[];nmMapPut(m);NM_MAP_FORT.forEach(function(k){if(m[k])S_LOS[k]=m[k];});S_LOS.route=null;S_LOS.pxA=m.pxA||null;S_LOS.pxB=m.pxB||null;if(!S_LOS.pxA||!S_LOS.pxB)S_LOS.result=null;"+src['nmGsTakeover'][b:]
# 旧の移動バーの確認は使わない(Firebase だけなので)
r1('nmsTick',"document.getElementById('nmMvBar')&&!(typeof NM_MOVE!=='undefined'&&NM_MOVE&&NM_MOVE.atk)","document.getElementById('mfMvBar')")
r1('nmSyCfgOpen',"nmFtMenu();","mfMenuOpen();"); r1('nmSyCfgOpen',"getElementById('nmFtMn')","getElementById('mfMn')")
r1('nmSyCfgOpen',"localStorage.setItem('aslsk_mapsync_side','p1')","nmSyRole('p1')".replace("'","\\'") if False else "nmSyRole('p1')"); r1('nmSyCfgOpen',"localStorage.setItem('aslsk_mapsync_side','p2')","nmSyRole('p2')")
r1('nmSyMoreHTML',"T('20秒ごとに受信・変更したら送信')","T(nmFbOn()?'変わったらすぐ送信・受信':'20秒ごとに受信・変更したら送信')")
r1('nmRoleBadge','gap:3px;margin-top:2px;justify-content:center"','gap:2px;margin-top:1px;justify-content:center;white-space:nowrap;letter-spacing:-.5px"')
r1('nmRoleBadge','font-size:11px;font-weight:900;line-height:14px;color:','font-size:10px;font-weight:900;line-height:14px;color:'); r1('nmRoleBadge','padding:0 4px;border-radius:4px;font-size:10px','padding:0 3px;border-radius:4px;font-size:10px')
r1('nmFbDraw','<button class="b sm" onclick="document.getElementById(\\\'nmFb\\\').remove()" style="margin:0 0 0 8px">✕</button>','<button class="nmRnd" onclick="document.getElementById(\\\'nmFb\\\').remove()" style="margin:0 0 0 8px">✕</button>')
r1('nmFbDraw',"同期はいつも Firebase です(GitHub Gist の同期は終わりました)","同期はいつも Firebase です。SK3 と同じルーム鍵でかまいません(データはフル版の場所に分けて置きます)")
r1('nmBkSnap',"m0||nmsPayloadMap()","m0||nmBkPay()")
r1('nmMasterRowHTML',"nmMenuRebuild","mfMenuRebuild")
r1('nmMasterSet',"window.NM_MASTER_PW!==0","window.NM_MASTER_PW!==0")
r1('nmsRole',"if(nmAiNoSync())return '';","if(nmAiNoSync())return '';")
# 国・側は 3 か国以上のシナリオでも枢軸/連合で見る
out='\n'.join('var '+n+'='+src0 if False else src0 for n,src0 in [(n,SK[n]['src']) for n in V])
out+='\nvar NM_OPPL_T=0,NM_MOPP_RECV=null;\n'
glue=open('/home/claude/work/a2/glue.js',encoding='utf-8').read()
gs=SK['GIST_SYNC']['src']
g0="if(nmNoGist()&&!nmFbOn()){"; assert gs.count(g0)==1
gs=gs.replace(g0,"if(nmNoGist()&&!nmFbOn()&&!GIST_CONFIGURED()){").replace("'aslsk_gist_","'aslfull_gist_")
body=out+'\n'.join(src[n] for n in FN)+'\n'+gs
body=re.sub(r"aslsk_(?!'\+'fb_)","aslfull_",body)
wr='\n'.join(X[i]['src'] for i in (114,115,116,117,118,120,129,153)).replace('aslsk_','aslfull_')
wr=wr.replace("if(typeof SSEL==='function'){","if(false){")
rest=sorted(set(re.findall(r"aslsk_\w*",body+wr))); print('left aslsk_:',rest)
block='<script id="nmSyPort">\n/* A-2(v572、sample-ui37): SK3(aslsk_3-exp1 v1898)の同期の設定・Firebase・編成とターン表の同期・地図の同期。関数はそのまま移し、保存のキーは aslfull_*、Firebase の置き場所は /aslfull/<ルーム鍵>/。作り方は dev/a2_build.py。地図の中身(フル版の火災・煙・残留火力など)とモードは dev/a2_glue.js */\n'+body+'\n'+glue+'\n'+wr+'\nnmAsLoop();\n</script>\n'
k=s.index('<script id="nmSuGlue">'); s=s[:k]+block+s[k:]
exec(open('/home/claude/work/a2/ui37.py',encoding='utf-8').read())
open(p,'w',encoding='utf-8').write(s); print('ok',len(block))
