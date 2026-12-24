import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:110],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/on2_glue.html',encoding='utf-8').read()
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
rep("window.umTagSVG=umTagSVG;","window.umTagSVG=umTagSVG;window.MF_MVA=function(){return MF_MV;};window.MF_MVU=mvUsed; /* v580 */")
# つなぎ(mfOnUi)
rep("fix:ON.fix?1:0,pos:pos()};}","fix:ON.fix?1:0,pos:pos(),x:ON.k===3&&MF_ON.ext?MF_ON.ext():null};}")
rep("  tick();if(was!==JSON.stringify(m)","  if(MF_ON.recvX&&ON.k===3)try{MF_ON.recvX(m);}catch(e){console.log('onlX',e);}\n  tick();if(was!==JSON.stringify(m)")
rep("if(ON.k<3)try{Draw();}catch(e){}ui();}}","if(ON.k<3||ph()==='mph')try{Draw();}catch(e){}ui();}}")
rep("  ON.fix=0;ON.seen=ord();keep();try{nmStSave();}","  if(MF_ON.newPh)MF_ON.newPh();ON.fix=0;ON.seen=ord();keep();try{nmStSave();}")
rep("window.MF_ON={s:function(){return load();},","window.MF_ON={live:live,play:play,isA:isA,push:push,s:function(){return load();},")
rep("function fireWhy(){if(!live()||ON.fix)return '';","function fireWhy(){if(!live()||ON.fix)return '';if(ON.k===3&&MF_ON.fireX&&ph()==='mph'&&isA()&&MF_ON.fireX()==='ok')return ''; /* 残留火力の攻撃(A8.2)は動く側の画面で */")
rep("window.mfIjOpen=function(){var w=fireWhy();","window.mfIjOpen=function(){var w=fireWhy()||(MF_ON.fireX&&live()&&!ON.fix&&!isA()?MF_ON.fireX():'');")
rep("+msg+'</span>'+b+'</div>';\n","+msg+'</span>'+b+'</div>';if(MF_ON.row)try{h+=MF_ON.row(bt);}catch(e){console.log('onlRow',e);}\n")
rep("+bt('同期の設定','nmSyCfgOpen()')+'<span","+bt('同期の設定','nmSyCfgOpen()')+(ON.k===3?bt('相手の判定の一覧','mfOnLog()'):'')+'<span")
rep("if(p)try{mfIjPh(p);}catch(e){}}return r;};","if(p)try{mfIjPh(p);if(MF_ON.setMv)MF_ON.setMv();}catch(e){}}return r;};")
rep("el.style.display=document.getElementById('mfMvBar')?'none':'';} /* 移動の小窓と重ねない */","var mv=document.getElementById('mfMvBar');el.classList.toggle('nar',!!mv);el.classList.toggle('narL',!!(mv&&mv.style.left&&mv.style.left!=='auto'));} /* 移動の小窓と重ねない */")
# 結果を相手へ
rep("window.mfMcFromB=function(type,ci){var kk=iftKind(type);var h=hexOfPx(S_LOS.pxB);if(!h)return;if(!CT()[hk(h)]){var sa=hexOfPx(S_LOS.pxA),sd=null;","window.mfMcFromB=function(type,ci,h0,sd0){var kk=iftKind(type);var h=h0||hexOfPx(S_LOS.pxB);if(!h)return;if(sd0||!CT()[hk(h)]){var sa=hexOfPx(S_LOS.pxA),sd=sd0||null;")
rep("R+=it('目標の '+mr[1],'B のユニットで続けて判定','<button","R+=window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp()?it('目標の '+mr[1],'判定は目標の持ち主がします','<button class=\"rmB on\" style=\"width:auto\" onclick=\"event.stopPropagation();mfOnOrder(\\''+mr[1]+'\\','+(res.ift.ci!=null?res.ift.ci:-1)+')\">'+mr[1]+' を相手に送る →</button>'):it('目標の '+mr[1],'B のユニットで続けて判定','<button")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.579"',r'\1"ASLFULL-v0.580"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.580"' in s
open(p,'w',encoding='utf-8').write(s)
