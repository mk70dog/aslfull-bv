import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
def cut(a,b):
    global s
    assert s.count(a)==1,a; i=s.index(a); j=s.index(b,i); s=s[:i]+s[j:]
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()

rep("function ccDraw(){var G=CCG;",R('nt_glue.js')+"function ccDraw(){var G=CCG;")
rep("'wkMv','wkL','swr']","'wkMv','wkL','swr','nt']")
rep("S_LOS.wkMv,S_LOS.wkL]);}","S_LOS.wkMv,S_LOS.wkL,S_LOS.nt]);}")
# --- 射撃
rep("IJ.tgC=0; /* B30.7 */","IJ.tgC=0; /* B30.7 */if(window.MF_NTC&&b)IJ.tgC=MF_NTC(IJ.tgC,b);")
rep("function brNote(){var a=","function brNote(){return ntNote()+brNote0();}\nfunction brNote0(){var a=")
rep("function fgLos(e){var r=null;","function fgLos(e){if(window.MF_NTFG&&MF_NTFG())return {ok:false,range:null,hind:0,why:'夜は複数ヘクスの射撃グループを組めない(E1.75)'};var r=null;")
rep("function fgOk(){if(window.NM_FG===false||rfNoFg())return [];","function fgOk(){if(window.NM_FG===false||rfNoFg()||window.MF_NTFG&&MF_NTFG())return [];")
rep("try{if(F2.res&&F2.res.ift&&typeof ToggleLog==='function'){} }catch(e){}","if(F2.res&&F2.res.ift&&window.MF_NTS)MF_NTS();\n  try{if(F2.res&&F2.res.ift&&typeof ToggleLog==='function'){} }catch(e){}")
rep("RY.open=true;RY.mode='cc';RY.miss=null;RY.moreOpen=false;mfCcGo();if(kind==='inf'&&ccGroups","RY.open=true;RY.mode='cc';RY.miss=null;RY.moreOpen=false;mfCcGo();if(CCG.amb&&ntOn())CCG.amb.lit=ntLit(h);if(kind==='inf'&&ccGroups")
rep("if(k==='on'){CCG.amb={on:v,mel:a.mel};","if(k==='on'){CCG.amb={on:v,mel:a.mel,lit:a.lit};")
# --- 風の DR は夜戦の札から
rep("if(!WDG.dr)R+=it('DR','2 = 風が変わる、12 = Gusts(突風)',drRow(0,'mfWndC('),'ij2W');","if(!WDG.dr&&ntOn()&&!ntFirst()&&ntS().wc!==o)R+=it('DR','夜は NVR と同じ DR(E1.12)',bt(true,'夜戦の札で振る',\"RY.open=false;ryDraw();mfNt('open')\"));else if(!WDG.dr)R+=it('DR','2 = 風が変わる、12 = Gusts(突風)',drRow(0,'mfWndC('),'ij2W');")
# --- 潰走(E1.54)
rep("if(crawl.some(function(c){ return locKey(c.to)===locKey(n.end); }))return;","if(crawl.some(function(c){ return locKey(c.to)===locKey(n.end); }))return;",1)
rep("if(!E.some(function(t){ return sameL(h0,t); })){ var firsts={};","if(NT||!E.some(function(t){ return sameL(h0,t); })){ var firsts={};")
rep("if(any&&!firsts[locKey(n.end)])return;","if(!NT&&any&&!firsts[locKey(n.end)])return;")
rep("return {must:adjU||expo||inBlz,adj:adjU,expo:expo,blaze:inBlz,cover:any,dests:dests,crawl:crawl,","if(NT){dests=[];pre={};red={};intd={};} /* v649: E1.54 夜は匍匐だけ */\n      return {night:NT,must:!NT&&(adjU||expo||inBlz),adj:!NT&&adjU,expo:!NT&&expo,blaze:inBlz,cover:any,dests:dests,crawl:crawl,")
rep("max=opt.max||6;","max=opt.max||6, NT=!!(window.MF_NTON&&MF_NTON());")
rep("else t.push('DM のときだけ潰走(A10.62)');","else t.push(R.night?'夜: 匍匐で 1 ヘクスだけ動いてよい。どの地形へでもよいが、既知の敵へは近づけない。動かなくても除去・降伏はない(E1.54)':'DM のときだけ潰走(A10.62)');")
rep("var R=rlPlan(r);if(!R)return r;var C=MF_PW","var R=rlPlan(r);if(!R)return r;if(R.night){if(R.crawl.length){r.st='may';r.why='夜: 匍匐で 1 ヘクス動いてよい。降伏・除去はない(E1.54)';}return r;}var C=MF_PW")
rep("  if(r.q==='r'||r.q==='p'){if(A.length){r.st='elim';","  if(r.q==='r'||r.q==='p'){if(A.length&&!ntOn()){r.st='elim';")
rep("else t.push(R.dests.length?'行き先は '","else t.push(R.night?R.crawl.length?'匍匐の行き先は '+R.crawl.length+' か所。動かさないなら「終了」':'匍匐で行ける所がない(そのまま)':R.dests.length?'行き先は '")
# --- 回復(E1.54)
rep("if(p==='rph'){c=items(function(x){if(x.dm){x.dm=false;return 1;}});if(c)m='DM を外しました('+c+'、A10.62)　';}","if(p==='rph'&&window.MF_NTON&&MF_NTON()){if(items(function(x){return x.dm?1:0;}))m='夜なので DM はそのまま(E1.54)　';}else if(p==='rph'){c=items(function(x){if(x.dm){x.dm=false;return 1;}});if(c)m='DM を外しました('+c+'、A10.62)　';}")
rep("if(R.st==='ok'){x.brk=false;x.dm=false;}else if(R.st==='a12')ryCas(x);","if(R.st==='ok'){x.brk=false;x.dm=false;}else if(R.st==='a12')ryCas(x);if(ntOn()&&x.brk&&x.dm&&!x.gone&&R.raw<=N.bm){x.dm=false;x.log.push('夜: 原 DR '+R.raw+' ≤ 混乱士気 '+N.bm+' なので DM が外れた(E1.54)');}")
# --- 隠蔽(E1.31・E1.32)
rep("if(act.og){var g=n.filter(function(z){return z.og;})[0];","if(window.MF_NTD&&MF_NTD(h)){if(act.og||act.na)return null;}if(act.og){var g=n.filter(function(z){return z.og;})[0];")
rep("if(o.c==='J')o.auto=true;","if(o.c==='J'||o.c&&window.MF_NTON&&MF_NTON())o.auto=true;")
rep("(A12.122)。夜(E1.3)は手で</div>","(A12.122)'+(window.MF_NTON&&MF_NTON()?'。夜は dr なしで取れる(E1.32)':'')+'</div>")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.648','APP_VERSION="ASLFULL-v0.649',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
