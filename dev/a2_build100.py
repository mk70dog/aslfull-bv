import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('zn_glue.js')+"function ccDraw(){var G=CCG;")
rep("window.btGraphReady=function(){return !!(BTG&&BTG.sc===btScId()","try{MF_ZN.hook();MF_ZN.ui();}catch(e){console.log('zn hook',e);}\nwindow.btGraphReady=function(){return !!(BTG&&BTG.sc===btScId()")
rep("window.MF_WR={bar:function(M,rh,B){return crBar(M,rh,B)","window.MF_WR={bar:function(M,rh,B){return znBar(M,rh,B)+crBar(M,rh,B)")
rep("if(window.MF_RD)h+=MF_RD.vBar(M,B);","if(window.MF_ZN)h+=MF_ZN.vbar(M);if(window.MF_RD)h+=MF_RD.vBar(M,B);")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.634"','APP_VERSION="ASLFULL-v0.635"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
