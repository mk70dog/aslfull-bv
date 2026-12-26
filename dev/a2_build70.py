import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('sm_glue.js')+"function ccDraw(){var G=CCG;")
# 徴集兵 [C] を新兵(G)として扱っていた(A19.3)
rep(r"/\(C\)/.test(it.label)?'C':'G'",r"/[\[(]C[\])]/.test(it.label)?'C':'G'",4)
rep(r"greenCls=/[\[(]C[\])]/.test(it.label)?'C':'G'",r"greenCls=(greenCls==='C'||/[\[(]C[\])]/.test(it.label))?'C':'G'",2)
# PIN の指揮官は射撃を指揮できない(A7.831)・負傷した指揮官の指揮修正は 1 悪い(A17.3)
rep("filter(function(it){return it.kind==='smc'&&!it.broken&&!it.bsk&&!it.berserk&&it.label!=='1-4-9';})","filter(function(it){return it.kind==='smc'&&!it.broken&&!it.pinned&&!it.bsk&&!it.berserk&&it.label!=='1-4-9';})",2)
rep("return {present:true,ldr:u.cmd};","return {present:true,ldr:u.cmd+(smcItem.wounded?1:0)};")
rep("if(foundCmd==null||u.cmd<foundCmd)foundCmd=u.cmd;","var cW=u.cmd+(smcItem.wounded?1:0);if(foundCmd==null||cW<foundCmd)foundCmd=cW;")
# 煙
rep("try{wrTick();}catch(e){console.log('rf wrTick',e);}","try{wrTick();}catch(e){console.log('rf wrTick',e);}try{smTick();}catch(e){console.log('rf smTick',e);}")
rep("esc(A.name(c))+'</span><span class=\"rmBtns\">'+(c.drift","esc(A.name(c))+(window.MF_SM?MF_SM.sub(c):'')+'</span><span class=\"rmBtns\">'+(window.MF_SM?MF_SM.own(c):'')+(c.drift")
rep("煙を取り除く時期(A24.11・A24.4)も手で。","煙は時期が来ると自動で裏返し・取り除く(A24.11・A24.4)。漂う煙(A24.61)は手で。")
rep("。取り除く時期(A24.4)は手で');","');")
# DC・砲
rep("see[k]=1;o.push(h);});return o;}\nwindow.mfDcTh","see[k]=1;o.push(h);});if(D.tgt!=='veh')dcObCand(F,see,o);return o;}\nwindow.mfDcTh")
rep("h+=cvDcInf(R)+cvDcSelf(R);","h+=dcObst(R)+cvDcInf(R)+cvDcSelf(R);")
rep("function dcClr(){var D=DCG;","function dcClr(){var D=DCG;D.obD='';")
rep("if(k==='dr'){D.dr2=0;D.gdr=0;}","if(k==='dr'){D.dr2=0;D.gdr=0;D.obD='';}")
rep("R+=gAfterTK()+(isL?cvBack():'')+rfOrd(isL,false);","R+=gAfterTK()+(isL?cvBack():'')+rfOrd(isL,false)+(isL?'':rbShot());")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.604"','var APP_VERSION="ASLFULL-v0.605"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
