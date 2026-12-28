import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ab_glue.js')+"function ccDraw(){var G=CCG;")
rep("var A=bpAa(M,x,C);if(A&&A.err)","var A=abStep(M,x,C);if(A&&A.err)")
rep("M.vbq={x:x,C:C,aa:A&&A.aa,g:","M.vbq={x:x,C:C,aa:A&&A.aa,aib:A&&A.aib,g:")
rep("vbm:1,aa:q.aa||undefined});","vbm:1,aa:q.aa||undefined,aib:q.aib||undefined});")
i=s.index("function bpAa(M,x,C){");j=s.index("/* 辺と絵のすき間を盤のデータで見る",i);s=s[:i]+s[j:]
rep("var P=q.off?h[q.off-1]:M.eh;if(!P)return;if(!rdHere(e,P)){e.boardId=P.boardId;e.col=P.col;e.row=P.row;if(window.MF_FL)MF_FL.put(e,0);}","var P=q.off?h[q.off-1]:M.eh;if(!P)return;if(!rdHere(e,P)){e.boardId=P.boardId;e.col=P.col;e.row=P.row;if(window.MF_FL)MF_FL.put(e,0);}abTick(q,e,h);")
rep("if(q.off){if(q.off===rdLen()&&bad.length<all&&!M.aaLk)h+=","h+=abBar(M,q,i,B);if(q.off){if(q.off===rdLen()&&!q.in&&bad.length<all&&!M.aaLk)h+=")
rep("function bpPick(w){var H=bpHere(w);if(!H)return null;var m=BPM[w],V=H.V[0];","function bpPick(w){var H=bpHere(w);if(!H)return null;var m=BPM[w],V=H.V[0];if(w==='B'){var ab=abPick(H);if(ab&&!(m&&m.k===H.k&&m.t===rdTk()+rdPh()&&!m.v&&H.o))return ab;}")
rep("function ibTgt(){if(!BPB||!ibOf(BPB)||rdPh()!=='mph')return null;","function ibTgt(){if(!BPB||!ibOf(BPB)||rdPh()!=='mph'||aaRide(BPB.grp))return null;")
rep("function ibSync(M,L){var st=nmStOf(M.eh);","function ibSync(M,L){ab0(M,L);var st=nmStOf(M.eh);")
rep("d.temId=iw&&iw.t?(iw.w==='Wall'?'wall':'hedge'):'open';}","d.temId=iw&&iw.t?(iw.w==='Wall'?'wall':'hedge'):'open';if(!d.tem&&d.range>0)try{if(MF_ACV()){d.tem=1;d.temId='afv_cover';}}catch(e){}}")
rep("function bpRow(){var h='';","function bpRow(){var h='';abRe();")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.616"','var APP_VERSION="ASLFULL-v0.617"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
