import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('dg_glue.js')+"function ccDraw(){var G=CCG;")
# --- 潰走の計算
rep("function rtIntd(C,h){ return rtOpen(h)&&","function rtIntd(C,h){ return !h.en&&rtOpen(h)&&")
rep("function rtExposed(C,h){ return rtOpen(h)&&","function rtExposed(C,h){ return !h.en&&rtOpen(h)&&")
rep("out.push({bd:n.bd,col:n.col,row:n.row,lv:la,mc:c.cost+(RTST?ovrMF(RTST.o,RTST.s,n.bd,n.col,n.row):window.MF_OVRT?MF_OVRT(n,la):0)}); });","var _m=c.cost+(RTST?ovrMF(RTST.o,RTST.s,n.bd,n.col,n.row):0);if(!RTST&&window.MF_RTC){_m=MF_RTC(a,{bd:n.bd,col:n.col,row:n.row,lv:la},_m);if(_m==null)return;}out.push({bd:n.bd,col:n.col,row:n.row,lv:la,mc:_m}); });")
rep("function rec(a,mf,path,seen,ints,mustCover){ if(++nodes>30000)return;","function rec(a,mf,path,seen,ints,mustCover,xm){ xm=xm||0; if(++nodes>30000)return; var und=!!a.en;")
rep("var c={cost:b.mc*(window.MF_ENCRT&&path.length===1?2:1)}; if(mf+c.cost>BUD)return;","var _l=und&&window.MF_RTL?MF_RTL(a,b):0,c={cost:(_l||b.mc)*(window.MF_ENCRT&&path.length===1?2:1)},_x=xm+(und&&!_l?1:0); if(_l)b.en=1; if(mf+c.cost+_x>BUD)return;")
rep("var np=path.concat([b]), ni=ints+(rtIntd(C,b)?1:0); out.push({path:np,mf:mf+c.cost,ints:ni,end:b});\n        var cov=rtCover(b)&&!C.KU.some(function(t){ return adjL(b,t); });\n        rec(b,mf+c.cost,np,ns,ni,cov); }); }",
"var cov=rtCover(b)&&!C.KU.some(function(t){ return adjL(b,t); });\n        [b].concat(!b.en&&!RTST&&window.MF_RTE&&mf+c.cost+_x+1<=BUD&&MF_RTE(b)?[{bd:b.bd,col:b.col,row:b.row,lv:b.lv,mc:b.mc,en:1}]:[]).forEach(function(z){ var np=path.concat([z]), ni=ints+(rtIntd(C,z)?1:0), x3=_x+(z.en&&!b.en?1:0); out.push({path:np,mf:mf+c.cost,xm:x3,ints:ni,end:z}); /* v631: B27.41 */\n        rec(z,mf+c.cost,np,ns,ni,cov,x3); }); }); }")
rep("RTLOS={}; h0={bd:h0.bd,col:h0.col,row:h0.row,lv:h0.lv||0};","RTLOS={}; h0={bd:h0.bd,col:h0.col,row:h0.row,lv:h0.lv||0,en:h0.en||0};")
rep("var best={}, any=Object.keys(allow).length>0;","var best={}, any=Object.keys(allow).length>0, _pk=function(P){ return P.map(function(h){ return locKey(h); }).join('>'); }, _ps={}; if(any)paths.forEach(function(n){ var k=locKey(n.end); if(!allow[k]||n.mf!==mfTo[k])return; n.path.forEach(function(h,i){ if(i)_ps[_pk(n.path.slice(0,i+1))]=1; }); });")
rep("if(any){ if(!rtCover(e))return; var f=firstCov(n); if(!f||!allow[locKey(f)])return; }","if(any&&!(e.en&&_ps[_pk(n.path)])){ if(!rtCover(e))return; var f=firstCov(n); if(!f||!allow[locKey(f)])return; } /* 最短の道の途中の壕で止まれる(A10.51) */")
rep("if(!b||n.ints<b.ints||(n.ints===b.ints&&n.mf<b.mf))best[k]=n; });","if(!b||n.ints<b.ints||(n.ints===b.ints&&n.mf+(n.xm||0)<b.mf+(b.xm||0)))best[k]=n; });")
rep("return {to:n.end,path:n.path,mf:n.mf,inter:inter,low:!!low,","return {to:n.end,path:n.path,mf:n.mf+(n.xm||0),inter:inter,low:!!low,")
rep("var q=pre[k]; q.end=true; q.mf=n.mf; q.ok=endOk(n,false); q.cov=rtCover(n.end); });","var q=pre[k], _o=endOk(n,false), _t=n.mf+(n.xm||0); if(!q.end||(_o&&!q.ok)||(_o===q.ok&&(n.ints<q.ints||(n.ints===q.ints&&_t<q.mf)))){ q.end=true; q.mf=_t; q.ok=_o; q.ints=n.ints; q.path=n.path; } q.cov=rtCover(n.end); });")
rep("P.forEach(function(h,i){if(i>0&&R.intd[R.hk(h)])inter.push(i);});RT.pick={to:P[P.length-1],path:P.slice(),","P=q.path||P;P.forEach(function(h,i){if(i>0&&!h.en&&R.intd[R.hk(h)])inter.push(i);});RT.pick={to:P[P.length-1],path:P.slice(),")
i=s.index("if(stairAt(a)&&!blazeAt(a.bd,a.col,a.row)){ if(la+1<=lvMax(a))"); j=s.index("return out; }",i); seg=s[i:j]
assert seg.count("mc:1}")==2
seg=seg.replace("lv:la+1,mc:1}","lv:la+1,mc:!RTST&&window.MF_RTC?MF_RTC(a,{bd:a.bd,col:a.col,row:a.row,lv:la+1},1):1}").replace("lv:la-1,mc:1}","lv:la-1,mc:!RTST&&window.MF_RTC?MF_RTC(a,{bd:a.bd,col:a.col,row:a.row,lv:la-1},1):1}")
s=s[:i]+seg+s[j:]
rep("function rtCalc(){RT.R=null;if(!RT.h0||!window.ASLFULL_RT_API)return;try{","function rtCalc(){RT.R=null;if(!RT.h0||!window.ASLFULL_RT_API)return;try{if(window.MF_RTH)MF_RTH();")
rep("if(RT.lk&&window.MF_PWRT)h+=MF_PWRT();}","if(RT.lk&&window.MF_RTB)h+=MF_RTB();if(RT.lk&&window.MF_PWRT)h+=MF_PWRT();}")
rep("o=EN_POS[e.grp];EN_POS[e.grp]=k;","o=EN_OBJ[e.grp]===e?EN_POS[e.grp]:null;EN_POS[e.grp]=k;EN_OBJ[e.grp]=e;")
rep("var EN_POS={};","var EN_POS={},EN_OBJ={};")
rep("if(window.MF_FL)MF_FL.put(e2,H.lv);nmSideList(sd).push(e2);nmGeSync(g);nmGeSync(nk);});}","if(window.MF_FL)MF_FL.put(e2,H.lv);EN_OBJ[nk]=e2;EN_POS[nk]='x';nmSideList(sd).push(e2);nmGeSync(g);nmGeSync(nk);});}")
# --- 掘る
rep("  h+=enRow(g,k);if(wrAt(k))","  h+=enRow(g,k)+dgRow(g);if(wrAt(k))")
rep("  else if(RY.mode==='clr')P.innerHTML=X+clrHTML();\n","  else if(RY.mode==='clr')P.innerHTML=X+clrHTML();\n  else if(RY.mode==='dig')P.innerHTML=X+dgHTML();\n")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.630"','APP_VERSION="ASLFULL-v0.631"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
