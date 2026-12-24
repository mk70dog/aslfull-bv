# SK3 化 ②: シナリオ選択・ルール・シナリオカード
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:100],c); s=s.replace(a,b)
glue=open('/home/claude/work/a2/tv_glue.js',encoding='utf-8').read(); css=open('/home/claude/work/a2/tv.css',encoding='utf-8').read()
k=s.index('<script id="nmSuGlue">'); s=s[:k]+'<style id="mfTvCss">\n'+css+'</style>\n<script id="mfTvUi">\n/* v575(sample-ui40) */\n'+glue+'</script>\n'+s[k:]
i=s.index("function toolsHTML(){"); j=s.index("window.toast_none=",i); t=s[i:j]
assert t.count("mfOld('ref')")==1 and t.count("mfOld('scen')")==1
s=s[:i]+t.replace("mfOld('ref')","nmTvOpen('ref')").replace("mfOld('scen')","nmScenView()")+s[j:]
rep("onclick=\"mfOld(\\'scen\\')\" style=\"cursor:pointer;flex:1 1 0!important;min-width:0\"","onclick=\"nmTvOpen(\\'scen\\')\" style=\"cursor:pointer;flex:1 1 0!important;min-width:0\"")
rep("mb('シナリオ選択',\"mfOld('scen')\"","mb('シナリオ選択',\"nmTvOpen('scen')\"")
# ルールの並び(SK3: IFT TEM CCT+捕捉 / 兵士 砲 車両)
i=s.index('function REF_PAGE(){'); i=s.index("  h+='<div class=\"btns\"",i); j=s.index("  if(S.refSub===\"ift\")h+=REF_IFT_CARD();",i)
s=s[:i]+'''  if(S.refSub==="acq")S.refSub="cct"; /* v575: SK3 と同じ並び(CCT と捕捉は続けて出す) */
  h+='<div class="btns" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px">'+[['ift','IFT'],['tem','TEM'],['cct','CCT＋'+T('捕捉')],['smc',T('兵士')+'・'+T('損耗')],['gun',T('砲')+'・LATW'],['afv',T('車両')]].map(function(q){return '<button class="b sm xs'+(S.refSub===q[0]?' on':'')+'" onclick="RefSub(\\''+q[0]+'\\')">'+q[1]+'</button>';}).join('')+'</div></div>';
'''+s[j:]
rep('else if(S.refSub==="cct")h+=REF_CCT_CARD();','else if(S.refSub==="cct")h+=REF_CCT_CARD()+REF_ACQ_CARD();')
rep('var APP_VERSION="ASLFULL-v0.574";','var APP_VERSION="ASLFULL-v0.575";')
open(p,'w',encoding='utf-8').write(s);print('ok')
