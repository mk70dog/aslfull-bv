import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('sr_glue.js')+"function ccDraw(){var G=CCG;")
# --- 潰走の一覧・降伏
rep("else if(RY.mode==='fire')P.innerHTML=X+MF_FRM.html();","else if(RY.mode==='fire')P.innerHTML=X+MF_FRM.html();\n  else if(RY.mode==='rl')P.innerHTML=X+MF_RL.html();")
rep("if(k==='frp'){mfFrOpen();return;}","if(k==='frp'){mfFrOpen();return;}if(k==='rl'){mfRlOpen();return;}")
rep("""  ['潰走・阻止','潰走・阻止',"mfHqGo('rout')",''],""","""  ['潰走・阻止','潰走・阻止',"mfHqGo('rout')",''],['潰走の一覧・降伏','潰走・阻止',"mfHqGo('rl')",'new'],""")
rep("captAdj:captAdj};","captAdj:captAdj,opp:opp,done:done};")
rep("if(!C.length)o.t='';else if(nv)o.t='降伏しない: '","if(!C.length)o.t='';else if(B.some(function(u){return u.pin;})){o.nv=o.nv||'PIN';o.t='PIN の部隊は降伏しない(A20.21・A10.53)。敵に隣接したままなら、潰走の失敗で除去';}else if(nv)o.t='降伏しない: '")
# --- 壕の守り
rep("window.mfOnOrdO=function(t,ci,h,rc){ld();X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),","window.mfOnOrdO=function(t,ci,h,rc,ob){ld();X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),x:ob&&window.MF_ORX?MF_ORX(t,ci,ob):undefined,")
rep("mfOnOrdO(kk.t,q.ci,[h.bd,h.col,h.row,v]);","mfOnOrdO(kk.t,q.ci,[h.bd,h.col,h.row,v],undefined,q);")
rep("X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),t:t,ci:ci,rc:rc||undefined,h:b,","X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),x:window.MF_ORX?MF_ORX(t,ci):undefined,t:t,ci:ci,rc:rc||undefined,h:b,")
rep("var d3=MF_ON.dmyCard?MF_ON.dmyCard(q):'';if(d3)return d3;","var d3=MF_ON.dmyCard?MF_ON.dmyCard(q):'';if(d3)return d3;d3=window.MF_FU?MF_FU.card(q):'';if(d3)return d3;")
rep("window.mfOnPend=function(id,skip){","MF_ON.pend=function(id){return ld().pend.filter(function(z){return z.id===id;})[0]||null;};MF_ON.pendSet=function(f){ld();X.pend=f(X.pend);sv();cards();};\nwindow.mfOnPend=function(id,skip){")
# --- 橋の上の瓦礫
rep("if(!o&&!/Bridge/.test(clTer(k)))return;","if(!o&&!rubBr(k)&&!/Bridge/.test(clTer(k)))return;")
rep("S_LOS.rubHex[k]={m:m,lv:o?Math.min(o.lv,lv):lv};}","var _b=brAt(wkH(k))?1:0;S_LOS.rubHex[k]={m:m,lv:o?Math.min(o.lv,lv):lv};if(_b)S_LOS.rubHex[k].br=1;}")
rep("if(m)S_LOS.rubHex[k]={m:m,lv:0};else delete S_LOS.rubHex[k];","if(m){var _b=brAt(wkH(k))?1:0;S_LOS.rubHex[k]={m:m,lv:0};if(_b)S_LOS.rubHex[k].br=1;}else delete S_LOS.rubHex[k];")
rep("if(un)b.px.forEach(function(z){var i=z[0];B.push(","if(un&&rubBr(b.k)){(B.rb=B.rb||[]).push([b.k,S_LOS.rubHex[b.k]]);delete S_LOS.rubHex[b.k];}if(un)b.px.forEach(function(z){var i=z[0];B.push(")
rep("finally{for(var i=B.length-1;i>=0;i--){B[i][0].terrain[B[i][1]]=B[i][2];B[i][0].elevation[B[i][1]]=B[i][3];}}","finally{(B.rb||[]).forEach(function(z){S_LOS.rubHex[z[0]]=z[1];});for(var i=B.length-1;i>=0;i--){B[i][0].terrain[B[i][1]]=B[i][2];B[i][0].elevation[B[i][1]]=B[i][3];}}")
rep("f=window.MF_FL&&!e.gun?MF_FL.of(e):0;if(f<lv)return;","f=window.MF_FL&&!e.gun?MF_FL.of(e):0;if(f<lv&&!(fall&&f===-1))return;")
rep("if(v){['setDc','setDcM','wreckHexes','rbHexes','residFP']","if(v&&rubBr(k))delete S_LOS.rubHex[k];if(v){['setDc','setDcM','wreckHexes','rbHexes','residFP']")
rep("橋は壊れず、上に瓦礫が乗る(B24.121)。","橋は壊れず、上に瓦礫が乗る(B24.121)。入る MF と TEM は瓦礫になり、出入りは今までどおり道路の辺だけ。「そのヘクスの物」は、橋の下の部隊も含めて除去する。")
rep("  if(!h1||!h2)return null;\n  var c1=losColRowToGlobalCanonPrecise(h1.boardId,h1.col,h1.row),c2=losColRowToGlobalCanonPrecise(h2.boardId,h2.col,h2.row);\n  if(!c1||!c2)return null;\n  var mx=(c1.x+c2.x)/2,my=(c1.y+c2.y)/2,found=null;","  if(!h1||!h2||window.MF_RUBRD&&MF_RUBRD(h1,h2))return null;\n  var c1=losColRowToGlobalCanonPrecise(h1.boardId,h1.col,h1.row),c2=losColRowToGlobalCanonPrecise(h2.boardId,h2.col,h2.row);\n  if(!c1||!c2)return null;\n  var mx=(c1.x+c2.x)/2,my=(c1.y+c2.y)/2,found=null;")
rep("sd.push(!!(n&&losRoadHexsideType(T,n)));}","RBRX=1;try{sd.push(!!(n&&losRoadHexsideType(T,n)));}finally{RBRX=0;}}")
# --- 版
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.640','APP_VERSION="ASLFULL-v0.641',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
