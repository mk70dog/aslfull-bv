import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('rv_glue.js')+"function ccDraw(){var G=CCG;")
# 経路
rep("        if(curDir!==null){\n          if(lastVcaCur==null){","        if(_rv&&curDir!==null)curDir=(curDir+3)%6; /* v613: 後進は後ろの 2 ヘクス(D2.22) */\n        if(curDir!==null){\n          if(lastVcaCur==null){")
rep("      var vcaTurnCost=0,vcaTurnHexspines=0,newVCA=last.vca;","      var _rv=isVeh&&window.MF_RV&&MF_RV.on();\n      var vcaTurnCost=0,vcaTurnHexspines=0,newVCA=last.vca;")
rep("      if(vcaTurnCost>0){\n        stepCost+=vcaTurnCost;","      if(_rv)stepCost*=MF_RV.mult(); /* v613: D2.21 */\n      if(vcaTurnCost>0){\n        stepCost+=vcaTurnCost;")
# 小窓
rep("h+=M.stopped?B('▶ 発進 1MP','mfVStop(0)'):B('⏸ 停止 1MP','mfVStop(1)');","h+=(M.stopped?B(M.rv?'▶ 後進のまま発進 1MP':'▶ 発進 1MP','mfVStop(0)'):B('⏸ 停止 1MP','mfVStop(1)'))+(window.MF_RV?MF_RV.bar(M,B):'');")
rep("if(sm.mv==='mot')delete sm.mv;else sm.mv='mot';after();return;","if(sm.mv==='mot')delete sm.mv;else sm.mv='mot';delete sm.rv;after();return;")
rep("o.push(st0.mv==='mot'?'Motion':'移動');","o.push(st0.mv==='mot'?'Motion':'移動');if(st0.mv==='mot'&&st0.rv)o.push('後進');")
rep("B('■ ここで止まる','mfVEnd(0)',1,'移動を終える(使った MP を記録)')","B('■ ここで止まる','mfVEndB()',1,window.MF_RV&&MF_RV.need(M)?'停止の 1MP を使って終える(D2.13)':'移動を終える(使った MP を記録)')")
# Bypass
rep("var o=[],a=bpM6(f+bpRot(L.boardId));\n","var o=[],a=bpM6(f+bpRot(L.boardId));if(M.rv)return rvBpOpts(L,a).filter(function(x){return bpObs(bpTer(x.T).name);});\n")
rep("var r=c*2,W=null,","var r=c*2,mu=rvMult(),W=null,")
rep("r+=wr;\n  return {c:r+x.turn,","r+=wr;r*=mu;if(mu>1)t.push('後進 ×'+mu);\n  return {c:r+x.turn,")
rep("  step:function(L,bd,c,r){var G=","  step:function(L,bd,c,r){if(rvOn())return rvBpStep(L,{boardId:bd,col:c,row:r});var G=")
rep("の辺。向きを変えずに入れるのは '+esc(bpNm(G.C))+' だけ</div>';","の辺。'+(M.rv?'後進で入れるのは後ろの '+esc(bpNm(G.D))+'、向きを 1MP 変えて '+esc(bpNm(G.O)):'向きを変えずに入れるのは '+esc(bpNm(G.C))+' だけ')+'</div>';")
rep("'を迂回中: 正面は '" if False else "' を迂回中: 正面は '+","' を'+(x.rv?'後進で':'')+'迂回中: 正面は '+")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.612"','var APP_VERSION="ASLFULL-v0.613"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
