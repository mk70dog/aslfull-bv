import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('xb_glue.js')+"function ccDraw(){var G=CCG;")
rep("!shOn()&&!(O&&L.length))return null;","!shOn()&&!(O&&L.length)&&!xbMix(T,L))return null;")
# 車両
rep("var d=DR?DR('v',V):fireDRM(window.MF_BP&&MF_BP.of(V)?Object.assign({},Gv,{tem:0,temId:'open'}):Gv),m=raw+d,q=","var xv=xbAt(T,'v',V);if(xv&&xv.no){h+=it('車両 '+esc(rdV(V).lbl||V.veh)+': 当たらない',xv.no+'。(A7.308)','');dead['~'+rdId(V)]=1;return;}var d=DR?DR('v',V,xv):fireDRM(window.MF_BP&&MF_BP.of(V)?Object.assign(xbF(xv,Gv),{tem:0,temId:'open'}):xbF(xv,Gv)),m=raw+d,q=")
rep("'★ Vehicle の行(A7.308)。'+(ni?'この地形の TEM は歩兵だけ':'')+' DR '+raw+(d?sg(d):'')","'★ Vehicle の行(A7.308)。'+(ni?'この地形の TEM は歩兵だけ':'')+xbT(xv)+' DR '+raw+(d?sg(d):'')")
# 部隊
rep("var hk2=HT(x.cl==='f'?'f':x.cl==='ce'?'c':'p');if(hk2&&!hk2.ok)","var xx=x.cl==='f'?xbAt(T,'f',U[0]):xbAt(T,'v',xbV(T,v));if(xx&&xx.no){h+=it(U.map(function(u){return esc(u.lbl);}).join('・')+': 当たらない',xx.no+'。(A7.4)','');return;}var hk2=HT(x.cl==='f'?'f':x.cl==='ce'?'c':'p',null,xx);if(hk2&&!hk2.ok)")
rep("var d=DR?DR(x.cl==='f'?'f':x.cl==='ce'?'c':'p'):x.cl==='f'?fireDRM(aq===1&&!(F.tem>0)&&!F.aslSnap?Object.assign({},F,{tem:1,temId:'afv_cover',ffmo:false}):F):fireDRM(x.cl==='ce'&&!ft?Object.assign({},G0,{tem:Math.max(G0.tem||0,shCe())}):G0),q=look(d)",
    "var Fx=xbF(xx,F),Gx=xbF(xx,G0),d=DR?DR(x.cl==='f'?'f':x.cl==='ce'?'c':'p',null,xx):x.cl==='f'?fireDRM(aq===1&&!(Fx.tem>0)&&!F.aslSnap?Object.assign({},Fx,{tem:1,temId:'afv_cover',ffmo:false}):Fx):fireDRM(x.cl==='ce'&&!ft?Object.assign({},Gx,{tem:Math.max(Gx.tem||0,shCe())}):Gx),q=look(d)")
rep("U.map(function(u){return esc(u.lbl);}).join('・')+'　DR '+raw+(d?sg(d):'')+'='+q.m+(hk2?","U.map(function(u){return esc(u.lbl);}).join('・')+xbT(xx)+'　DR '+raw+(d?sg(d):'')+'='+q.m+(hk2?")
# 乗員
rep("var g2=c.un?G0:Object.assign({},G0,{tem:Math.max(G0.tem||0,shCe())}),hc=HT(c.un?'p':'c');","var xc=xbAt(T,'v',c.V);if(xc&&xc.no){h+=it('乗員 '+esc(rdV(c.V).lbl||'')+': 当たらない',xc.no+'。(A7.4)','');return;}var Gc=xbF(xc,G0),g2=c.un?Gc:Object.assign({},Gc,{tem:Math.max(Gc.tem||0,shCe())}),hc=HT(c.un?'p':'c',null,xc);")
rep("var d=DR?DR(c.un?'p':'c'):fireDRM(g2),q=look(d)","var d=DR?DR(c.un?'p':'c',null,xc):fireDRM(g2),q=look(d)")
rep("+'</b>','DR '+raw+(d?sg(d):'')+'='+q.m+(k?c.nm?","+'</b>',xbT(xc)+'DR '+raw+(d?sg(d):'')+'='+q.m+(k?c.nm?")
rep("HT=O&&O.hit?function(k,V){return O.hit(k,V);}","HT=O&&O.hit?function(k,V,x){return O.hit(k,V,x);}")
# 砲・車載機銃・IFE
rep("var tk=function(k,ot){if(k==='f')","var tk=function(k,ot,x){if(x){var xh={hinder:(d.hinder||0)+x.dh};if(k==='f')return Object.assign({hexCECrew:false,tgtCrewCE:false,vehTgt:false,tem:x.tem,temId:x.temId},xh);return Object.assign({},no,xh,{tgtInWoods:ot?false:d.tgtInWoods},{tem:k==='c'&&!air?Math.max(x.tem,ce()):x.tem,temId:x.temId});}if(k==='f')")
rep("drm:function(k,V){var x=shWith(tk(k,V&&!rdV(V).unarmored),ift);","drm:function(k,V,xb){var x=shWith(tk(k,V&&!rdV(V).unarmored,xb),ift);")
rep("function(k,V){var x=(th.drm!=null?th.drm-gunTotalDRM():0)+shWith(tk(k),gunTotalDRM)","function(k,V,xb){var x=(th.drm!=null?th.drm-gunTotalDRM():0)+shWith(tk(k,false,xb),gunTotalDRM)")
# OBA・DC など: Bypass 中の車両に、林・建物の有利な TEM はない(D2.38)。空中炸裂の −1 は残る
rep("tV=O.nt!=null?O.nt:tI,_ac=","tW=O.nt!=null?O.nt:tI,_ac=")
rep("W.forEach(function(V){var v=rdV(V),st=nmStOf(V),id=rdId(V),nm=esc(v.lbl||V.veh);\n    if(v.unarmored||O.ob&&v.ot&&O.air)","W.forEach(function(V){var v=rdV(V),st=nmStOf(V),id=rdId(V),nm=esc(v.lbl||V.veh),tV=bpOf(V)&&tW>0?0:tW;if(tV!==tW)nm+='(Bypass: TEM なし、D2.38)';\n    if(v.unarmored||O.ob&&v.ot&&O.air)")
# FFE に入った部隊が Bypass 中(A4.34)
rep("tem=air?-1:(losTemForTerrain(x.terr)||0),hz=","byp=blOn(M.eh),tem=air?-1:byp?0:(losTemForTerrain(x.terr)||0),hz=")
rep("op=/Open|Road|Plowed/.test(x.terr||''),asl=","op=byp||/Open|Road|Plowed/.test(x.terr||''),asl=")
rep("esc(x.terr||'')+(air?'(空中炸裂 −1、B13.3)':'')","esc(x.terr||'')+(air?'(空中炸裂 −1、B13.3)':byp?'(Bypass 中なので TEM なし、A4.34・D2.38)':'')")
i=s.index("function bpPick(w){");j=s.index("function bpAdj(){",i);b=s[i:j]
assert b.count("m.t===rdTk()+rdPh()")==2 and b.count("[0]||null;}return null;}")==1
b=b.replace("m.t===rdTk()+rdPh()","m.t===xbTk(w)").replace("[0]||null;}return null;}","[0]||null;}return w==='B'?xbAuto(H):null;}");s=s[:i]+b+s[j:]
rep("BPM[w]={k:H.k,v:v,t:rdTk()+rdPh()};","BPM[w]={k:H.k,v:v,t:xbTk(w)};")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.617"','var APP_VERSION="ASLFULL-v0.618"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
