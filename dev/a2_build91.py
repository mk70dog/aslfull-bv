import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('wa_glue.js')+"function ccDraw(){var G=CCG;")
# --- 壁の持ち主
rep("var w=wlNm(T,n);if(!w.n)continue;var a=wlE(T),b=wlE(n);if(a>b)continue;o.push({k:k,n:n,w:w.n,f:w.f,df:a<b});}return o;}","var w=wlW(T,n);if(!w.n||!wlMine(T,n,w))continue;o.push({k:k,n:n,w:w.n,f:w.f,rb:w.rb||0,df:wlE(T)!==wlE(n)});}return o;}")
rep("put(s.w,s.k,s.n,ibX(A,B,q[0],q[1])&&wlGap(A,B,q,s.w));","put(s.w,s.k,s.n,!s.rb&&ibX(A,B,q[0],q[1])&&wlGap(A,B,q,s.w),s.rb);")
rep("put=function(w,k,n,g){var raw=w==='Wall'?2:1;if(!best||raw>best.raw)best={w:w,raw:raw,k:k,n:n,gap:g};}","put=function(w,k,n,g,rb){var raw=w==='Wall'?2:1;if(!best||raw>best.raw)best={w:w,raw:raw,k:k,n:n,gap:g,rb:rb||0};}")
rep("var s=L.filter(function(q){return q.k===x[1];})[0];if(s&&x[0]&&df(an(x[2]))<=61)put(s.w,s.k,s.n,false);","var s=L.filter(function(q){return q.k===x[1];})[0];if(s&&x[0]&&df(an(x[2]))<=61)put(s.w,s.k,s.n,false,s.rb);")
rep("var w=wlNm(n1,n2).n;if(w)put(w,null,null,false);","var w=wlW(n1,n2);if(w.n)put(w.n,null,null,false,w.rb);")
rep("(e.grp?rdItems(e.grp).map(function(u){return u.x.broken?1:0;}).join(''):'');}).join();if(sig===WLS)return;","(e.grp?rdItems(e.grp).map(function(u){return u.x.broken?1:0;}).join(''):'');}).join()+JSON.stringify(S_LOS.rbHexes||0);if(sig===WLS)return;")
rep("nm=x?(x.w==='Wall'?'石壁':'生垣'):''","nm=x?(x.rb?'道路封鎖':x.w==='Wall'?'石壁':'生垣'):''")
rep("(q.w==='Wall'?'(石壁)':'(生垣)')","(q.x&&q.x.rb?'(道路封鎖)':q.w==='Wall'?'(石壁)':'(生垣)')")
rep("function ibWk(a,b){try{return","function ibWk(a,b){if(wlRb({boardId:a.boardId,col:a.col,row:a.row},{boardId:b.boardId,col:b.col,row:b.row}))return 'Wall';try{return")
# --- 残留火力
for v,n in (('fst',1),('f',3)):
    rep('(%s.temId==="hedge"?1:(%s.temId==="wall"?2:0))/*ASLFULL A8.26*/'%(v,v),'(window.MF_RWT?MF_RWT(%s):%s.temId==="hedge"?1:(%s.temId==="wall"?2:0))/*ASLFULL A8.26*/'%(v,v,v),n)
rep("  var tbl=RES_TBL[baseCi]||[0,0,0,0];\n  var fpVal=","  if(window.MF_RGW)plusDRM+=MF_RGW(gd,dd); /* v626 A8.26・B9.31 */\n  var tbl=RES_TBL[baseCi]||[0,0,0,0];\n  var fpVal=")
rep("i-=Math.max(0,m);return i>=0?C[i]:0;}","i-=Math.max(0,m);return i>=0?Math.min(12,C[i]):0;}")
rep("n=vmRes(w.mgFp||w.ife||0,G.drm.hinder||0);","mx=isL?(G.drm.hinder||0)+(G.drm.cx?1:0)+(G.drm.captured?2:0)+MF_RWT(G.drm,true):wrOut(true)+Math.max(0,G.drm.ca_change||0)+(G.drm.firerBU?1:0),n=vmRes(w.mgFp||w.ife||0,mx);")
rep("(A8.2)'+(G.drm.hinder?'・妨害 +'+G.drm.hinder+' で列を下げた':'')","(A8.2)'+(mx?'・外の修正 +'+mx+' で列を下げた(A8.26)':'')")
rep("cG('GRCend'))]:[]));}\n  return h;}","cG('GRCend'))]:[]));}\n  return h+(window.MF_RGN?MF_RGN():'');}")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.625"','APP_VERSION="ASLFULL-v0.626"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
