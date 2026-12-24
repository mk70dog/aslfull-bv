import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:110],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/on_glue.html',encoding='utf-8').read().replace("window.mfOn=window.mfOn||null;\n","")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
rep("if(m!=='judge')toast((m==='ai'?'AI対戦':'フル')+'の中身は後の順番で作ります');","")
rep("function nmAiNoSync(){return nmModeNow()!=='judge';}","function nmAiNoSync(){return nmModeNow()==='ai';} /* v579: オンライン対戦はいつも同期オール */")
rep("function nmsMode(){try{return nmModeNow()==='judge'&&nmJsLv()==='all'","function nmsMode(){try{return nmModeNow()!=='ai'&&nmJsLv()==='all'")
rep("function nmJsLv(){if(nmAiNoSync())return 'none';","function nmJsLv(){if(nmAiNoSync())return 'none';if(nmModeNow()==='online')return 'all';")
rep("function nmAsOn(){try{if(nmModeNow()==='judge'&&nmJsLv()==='none')return false;","function nmAsOn(){try{if(nmModeNow()==='online')return true;if(nmModeNow()==='judge'&&nmJsLv()==='none')return false;")
rep("return nmModeNow()==='judge'&&nmJsLv()!=='none';}catch(e){return false;}}\nfunction nmGsRoleAsk","return nmModeNow()!=='ai'&&nmJsLv()!=='none';}catch(e){return false;}}\nfunction nmGsRoleAsk")
rep("jm=mfMode()==='judge',W=","jm=mfMode()!=='ai',W=")
rep("+sec('②','同期のしかた')+box(","+sec('②','同期のしかた')+(nmModeNow()==='online'?'<div style=\"font-size:13px;color:#7ec8e3;padding:6px 2px\">オンライン対戦は、いつも同期オールです</div>':box(")
rep("\"nmJsSet('all')\"))\n   +(window.NM_SYONE","\"nmJsSet('all')\")))\n   +(window.NM_SYONE")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.578"',r'\1"ASLFULL-v0.579"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.579"' in s
open(p,'w',encoding='utf-8').write(s)
