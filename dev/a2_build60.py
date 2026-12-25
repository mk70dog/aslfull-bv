import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep(R('rf_glue.js'),R('rf2_glue.js')+R('sh_glue.js'))
rep("o.lv=MF_FL.cur(p===S_LOS.pxA?'A':'B');return o;","o.lv=MF_FL.cur(p===S_LOS.pxA?'A':'B');if(p===S_LOS.pxA)o.ab='A';else if(p===S_LOS.pxB)o.ab='B';return o;")
rep("&&(h.lv==null||!window.MF_FL||MF_FL.of(e)===h.lv))L.push(e);});});return L;}\nfunction grpStack","&&(h.lv==null||!window.MF_FL||MF_FL.of(e)===h.lv)&&!shSkip(h,e))L.push(e);});});return L;}\nfunction grpStack")
rep("hk(a)===hk(bf)&&!MF_FL.adj(a,bf)){","hk(a)===hk(bf)&&!MF_FL.adj(a,bf)&&!shOk(a,bf)){")
rep("window.mfIjSwap=function(){IJ.fx={};IJ.fxStk=null;","window.mfIjSwap=function(){IJ.fx={};IJ.fxStk=null;if(shSwap()){IJ.sh=null;IJ.prepKey=null;IJ.dirty=true;draw();return;}")
rep("if(window.MF_FL)MF_FL.pbf(g0);\n","if(window.MF_FL)MF_FL.pbf(g0);shPb(g0);\n")
rep("  try{L+=rfRow();}catch(e){console.log('rfRow',e);}","  try{L+=rfRow()+shRow();}catch(e){console.log('rfRow',e);}")
rep("if(fire&&bu.length){U=","if(fire&&bu.length&&!(fo&&fo.rc&&fo.rc.bv)){U=")
rep("if(window.MF_RDCL){fo.rc=MF_RDCL;","if(!h0&&shOn())sd=rfB().sd;if(window.MF_RDCL){fo.rc=MF_RDCL;")
rep("if(window.MF_RD)h+=MF_RD.gRow(o.sd,eh);","if(window.MF_RD)h+=MF_RD.gRow(o.sd,eh)+(window.MF_SHM?MF_SHM(o.sd,eh):'');")
rep("  try{h+=rfSpec(","  try{h+=rfSpec(",1)
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.594"','var APP_VERSION="ASLFULL-v0.595"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
