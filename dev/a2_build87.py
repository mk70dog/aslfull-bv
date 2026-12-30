import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ak_glue.js')+"function ccDraw(){var G=CCG;")
rep("+(O.ch?'。CH の時の CE の修正は手で':'')+'</small></div>'+h:'';","+(O.ch?'。CH の時の CE の修正は手で':'')+'</small></div>'+h:'')+(mode==='att'?atAfv(O,g):'');")
rep("{ift:{ci:ci}},O);return h?'<div class=\"ij2Hd\"><b>目標ごとの結果</b>","{ift:{ci:ci}},O);return (h?'<div class=\"ij2Hd\"><b>目標ごとの結果</b>")
rep("if(mode==='att'&&k==='v'&&V&&!ir.chApplied&&wlHv(V,ind,g))","if(mode==='att'&&k==='v'&&V&&wlHv(V,ind,g))")
rep("(V?VEH_SIZE_DRM[rdV(V).targetSize]||0:0);var hv=","(V?(VEH_SIZE_DRM[rdV(V).targetSize]||0)+atMv(V):0);var hv=")
rep("gunTotalDRM)+(VEH_SIZE_DRM[rdV(V).targetSize]||0);x=x2;","gunTotalDRM)+(VEH_SIZE_DRM[rdV(V).targetSize]||0)+atMv(V);x=x2;")
rep("</span>地形のみ(目標なし)</button>':'')+'</div>'","</span>地形のみ(目標なし)</button>':'')+'</div>'+(x[0]==='b'?akBtns(x[1]):'')")
rep("window.mfIjClose=function(){IJ.open=false;IJ.closedKey=abKey();draw();","window.mfIjClose=function(){IJ.open=false;IJ.closedKey=abKey();if(window.MF_AK)try{MF_AK.end();}catch(e){}draw();")
rep("R+=gAfterTK()+(isL?cvBack():'')","R+=tkPutRow()+gAfterTK()+(isL?cvBack():'')")
rep("(ir.afv&&ir.afv.note?'　'+esc(ir.afv.note):'')+'　結果は盤上で(ライト版)</span></span></div>';}","(ir.afv&&ir.afv.note?'　'+esc(ir.afv.note):'')+'</span></span></div>';}")
rep("fc=faceOf(sb,tv)||{};\n","fc=faceOf(sb,tv)||{},fe=fc.v==null?fcEnt(b,tv):null;\n")
rep("return {same:same,unset:fc.v==null,","if(fe)return {same:same,unset:false,map:1,hull:same?null:aspectOf(b,a,fe.v),turret:same?null:aspectOf(b,a,fe.t),tset:fe.e.tca!=null,turreted:turreted(tv)};\n  return {same:same,unset:fc.v==null,")
rep("  h+='<button class=\"ijTb\" style=\"margin-top:6px\" onclick=\"event.stopPropagation();mfFcOpen(","  if(F.map)return h;\n  h+='<button class=\"ijTb\" style=\"margin-top:6px\" onclick=\"event.stopPropagation();mfFcOpen(")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.621"','var APP_VERSION="ASLFULL-v0.622"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
