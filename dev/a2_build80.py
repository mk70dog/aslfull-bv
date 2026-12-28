import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('wk_glue.js')+"function ccDraw(){var G=CCG;")
rep("window.mfRmRe=function(){draw();};","window.mfRmRe=function(){draw();};window.MF_RMK=function(){return RM.h?kW(RM.h):null;};")
# 保存・同期
rep("fireWk:S_LOS.fireWk,wkMv:S_LOS.wkMv,","fireWk:S_LOS.fireWk,wkMv:S_LOS.wkMv,wkL:S_LOS.wkL,")
rep("'fireWk','wkMv']","'fireWk','wkMv','wkL']")
rep("(S.turn||{}).half,S_LOS.wkMv])","(S.turn||{}).half,S_LOS.wkMv,S_LOS.wkL])")
# 絵
rep("""  Object.keys(S_LOS.wreckHexes||{}).forEach(function(key){
    var parts=key.split(':');""","""  (window.MF_WKL?MF_WKL.dr():Object.keys(S_LOS.wreckHexes||{}).map(function(k){return {k:k,n:S_LOS.wreckHexes[k]};})).forEach(function(_w){var key=_w.k; /* v615: Bypass の残骸は辺に描く */
    var parts=key.split(':');""")
rep("""    var cnt=S_LOS.wreckHexes[key];
    var g=losColRowToGlobalCanon(boardId,col,row);""","""    var cnt=_w.n;
    var g=_w.g||losColRowToGlobalCanon(boardId,col,row);""")
# メニュー
rep("menu:frMenu,","menu:function(k){return wkMenu(k)+frMenu(k);},")
# Bypass できる辺
rep("return Math.hypot(q.x-p.x,q.y-p.y)<8;});}\nfunction bpWhy","return Math.hypot(q.x-p.x,q.y-p.y)<8;})||wkUsed(p);}\nfunction bpWhy")
rep("その辺はほかの車両が Bypass 中です(D2.31)","その辺には Bypass 中の車両か残骸があります(D2.31)")
# LOS 妨害
rep("function bpHin(k,A,B){if(acWk(k,1))return true;var V","function bpHin(k,A,B){var wh=wkHin(k,A,B),wb=wkB(k).length;if(wh===true)return true;var V")
rep("if(!V.length||V.some(function(e){return !bpOf(e);}))return true;return V.some(function(e){var b=bpOf(e),r=bpRot(e.boardId),p=bpAt(e,(b.e+r)*60-30,BPR),q=bpAt(e,(b.e+r)*60+30,BPR);return acSeg(A,B,p,q)<=1.5;});}",
    "if(!V.length?!wb:V.some(function(e){return !bpOf(e);}))return true;var vt=V.filter(function(e){var b=bpOf(e),r=bpRot(e.boardId),p=bpAt(e,(b.e+r)*60-30,BPR),q=bpAt(e,(b.e+r)*60+30,BPR);return acSeg(A,B,p,q)<=1.5;})[0];return vt?{p:bpPx(vt,bpOf(vt))}:wh;}")
rep("K.forEach(function(k){if(window.MF_BP&&!MF_BP.hin(k,A,B))return;var p=k.split(':'),P=acPoly(p[0],+p[1],+p[2]);","var ibx=pt?null:losHexIdentityAtGlobal(Math.round(bx),Math.round(by));\n  K.forEach(function(k){var hh=wkH(k);if(rdHere(hh,ia)||ibx&&rdHere(hh,ibx))return;var hb=window.MF_BP?MF_BP.hin(k,A,B):true;if(!hb)return;var hp=hb.p||null,p=k.split(':'),P=acPoly(p[0],+p[1],+p[2]);")
rep("var L=losCheckLOSGlobal(q[0].x,q[0].y,o.x,o.y,S_LOS.orchardSeason","var L=losCheckLOSGlobal(q[0].x,q[0].y,Math.round((hp||o).x),Math.round((hp||o).y),S_LOS.orchardSeason")
# 延焼: またいでいる相手のヘクスへも
rep("if(!ASLFULL_FIRE_WK(k)||w.t!=null&&w.t===t||fstat(k,0))return; var b=bk(k), tg=hexTerr(b.bd,b.c,b.r); if(!tg||!tg.burn)return; var z={tot:0,drm:[],att:!w.bp}; ecOf(tg,z);",
    "if(!ASLFULL_FIRE_WK(k)||w.t!=null&&w.t===t)return; var b0=bk(k); [b0].concat((window.MF_WKOP?MF_WKOP(k):[]).map(function(o){return {bd:String(o.boardId),c:o.col,r:o.row};})).forEach(function(b,oi){ var bp=oi||w.bp; if(fstat(key(b.bd,b.c,b.r),0))return; var tg=hexTerr(b.bd,b.c,b.r); if(!tg||!tg.burn)return; var z={tot:0,drm:[],att:!bp}; ecOf(tg,z);")
rep("if(w.bp){ z.tot-=2; z.drm.push(T2('残骸は Bypass −2')); }","if(bp){ z.tot-=2; z.drm.push(T2('残骸は Bypass −2')); }")
rep("put(b,0,tg,{b:b,lv:0,wk:1},z); });\n    return Object.keys(out)","put(b,0,tg,{b:b0,lv:0,wk:1},z); }); });\n    return Object.keys(out)")
rep("tag=function(k,y,t,col){ var p=k.split(':'), g=losColRowToGlobalCanon(p[0],+p[1],+p[2]);","tag=function(k,y,t,col,g0){ var p=k.split(':'), g=g0||losColRowToGlobalCanon(p[0],+p[1],+p[2]);")
rep("if(ASLFULL_FIRE_WK(k))h+=tag(k,14,'残骸炎上','#ff7a3a');","if(ASLFULL_FIRE_WK(k))h+=tag(k,14,'残骸炎上','#ff7a3a',window.MF_WKL&&S_LOS.fireWk[k].bp?MF_WKL.fg(k):null);")
# 押しのける
rep("if(window.MF_BP)try{h+=MF_BP.bar(M,B);if(M.vbq)return h;}catch(e){console.log('rf bpBar',e);}","if(window.MF_BP)try{h+=MF_BP.bar(M,B);if(M.vbq)return h;}catch(e){console.log('rf bpBar',e);}if(window.MF_WKL)try{h+=MF_WKL.bar(M,B);}catch(e){console.log('rf pwBar',e);}")
rep("+(M.ubMp?'・ボグ解消':'')+","+(M.ubMp?'・ボグ解消':'')+(M.psh?'・残骸':'')+")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.614"','var APP_VERSION="ASLFULL-v0.615"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
