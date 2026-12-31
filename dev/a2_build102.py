import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ub_glue.js')+"function ccDraw(){var G=CCG;")
# 底への命中の行と、LOS のない頂点
rep("  R+=pbNote()+crNote();if(window.MF_OSROW)","  R+=pbNote()+crNote()+ubRow();if(window.MF_OSROW)")
rep("if(pbNo(w)||crNo(w)||window.MF_BP","if(pbNo(w)||crNo(w)||ubNo()||window.MF_BP")
# 赤い CS#
rep("function dcTk(){var D=DCG,P=dcPos();","function dcTk(){RCV=DCG&&DCG.veh||null;try{return dcTk0();}finally{RCV=null;}}\nfunction dcTk0(){var D=DCG,P=dcPos();")
rep("st:mod<X.ccv?(mod<=X.ccv/2?'burn':'kill')","st:mod<X.ccv?(mod-(rcs(X.V&&X.V.e)?1:0)<=X.ccv/2?'burn':'kill')")
rep("HIT:O.r<O.w?'SHOCK':'IMMOB'}[e2.k]||'NONE';if(","HIT:O.r<O.w?'SHOCK':'IMMOB'}[e2.k]||'NONE';K2=rcIft(V,K2,m2,ci);if(")
rep("HIT:tur?'SHOCK':'IMMOB'}[e.k]||'NONE',wk=V.st&&V.st.wk;","HIT:tur?'SHOCK':'IMMOB'}[e.k]||'NONE',wk=V.st&&V.st.wk;K=rcIft(V,K,m,O.ci);")
rep("k=dr===2||m<tk?'BURN':m===tk?'ELIM':'',op=cvOpp(T.sd);","k=dr===2||m-(rcs(V)?1:0)<tk?'BURN':m===tk?'ELIM':'',op=cvOpp(T.sd);")
rep("k=dr<tk?'BURN':dr===tk?'ELIM':'',fp=0;","k=dr-(rcs(V)?1:0)<tk?'BURN':dr===tk?'ELIM':'',fp=0;")
# 車両のメニュー
rep("if(window.MF_VC)h+=MF_VC.row(o.sd,eh);\n  var sb=","if(window.MF_VC)h+=MF_VC.row(o.sd,eh);if(window.MF_RCROW)h+=MF_RCROW(eh);\n  var sb=")
rep("window.mfRcs=function(id,v){","window.MF_RCROW=rcRow;\nwindow.mfRcs=function(id,v){")
# StuPz IV の BMG は HD でも使える(独の車両注 37)
rep("if(!V||!R||!b||!(R.range>0))return false;if(hdDug(V)||","if(!V||!R||!b||!(R.range>0))return false;if(V.veh==='afv_stupz4_ge'&&!hdDug(V))return false;if(hdDug(V)||")
# 林+ガリー(車両)
rep("if(isVeh&&window.MF_SXNO){","if(isVeh&&window.MF_MIXV)mc=MF_MIXV(rtBoardId,col,row,mc);\n      if(isVeh&&window.MF_SXNO){")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.636"','APP_VERSION="ASLFULL-v0.637"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
