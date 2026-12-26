import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('rw_glue.js')+"function ccDraw(){var G=CCG;")
m=open('/home/claude/work/a2/mn_glue.js').read();a=m.index("  /* 潰走(B28.413) */");b=m.index("  var tp=window.TurnPhase");rep(m[a:b],"")
c=open('/home/claude/work/a2/cl_glue.js').read();a=c.index("  setTimeout(function(){var rc=window.mfRtCommit");e=c.index("return r;};},0);",a)+len("return r;};},0);");rep(c[a:e],"")
rep("P.inter.filter(function(i){return !RT.I.hin[i];})","P.inter.filter(function(i){return !RT.I.hin[i]&&rwLeg(i);})")
rep("RT.R=ASLFULL_RT_API.plan(RT.h0,RT.E,{max:RT.wnd?3:6,hin:RT.H||[]});","RT.R=rwPlan(RT.h0,RT.E,{max:RT.wnd?3:6,hin:RT.H||[]});")
rep("var c={cost:b.mc*(window.MF_ENCRT&&path.length===1?2:1)};","if(window.MF_RTNO&&MF_RTNO[b.bd+':'+b.col+':'+b.row])return;var c={cost:b.mc*(window.MF_ENCRT&&path.length===1?2:1)};")
rep(".then(function(){if(RT.on&&RT.h0)rtRedraw();});",".then(function(){if(RT.on&&RT.h0&&!(RT.cont&&RT.pick))rtRedraw();});")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.603"','var APP_VERSION="ASLFULL-v0.604"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
