import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
# 前の版の関数を取り除く(hf_glue の物に置き換え)
def cut(a,b):
    global s
    i=s.index(a); assert s.count(a)==1,a; j=s.index(b,i); s=s[:i]+s[j:]
cut("function fuAt(q){","window.MF_FU={card:fuCard")
cut("/* 6 を出した分隊だけが止まる。","function smgDraw(){")
rep("function ccDraw(){var G=CCG;",R('hf_glue.js')+"function ccDraw(){var G=CCG;")
# --- 砲
rep("window.MF_ORX=function(t,ci,o){","window.MF_ORX=function(t,ci,o,rc){")
rep("o:1};try{var F=getFireState(),c=F.rofChains","o:1};if(window.MF_ORG)return hfX(ci,rc);try{var F=getFireState(),c=F.rofChains")
rep("return {m:r.mod,t:F.tem||0,o:F.ovrSrc||F.ovr?1:undefined};","return {m:r.mod,t:F.tem||0,o:F.ovrSrc||F.ovr?1:undefined,a:F.fireMode==='RESID'?undefined:hfA()};")
rep("x:window.MF_ORX?MF_ORX(t,ci):undefined,t:t,ci:ci,rc:rc||undefined,h:b,","x:window.MF_ORX?MF_ORX(t,ci,null,rc):undefined,t:t,ci:ci,rc:rc||undefined,h:b,")
rep("function rfRes(F,res,O){if(","function rfRes(F,res,O){window.MF_ORG=O?{no:1}:null;if(")
rep("{ift:{ci:ci}},O);return (h?'<div class=\"ij2Hd\"><b>目標ごとの結果</b>","{ift:{ci:ci}},O);try{window.MF_ORG=MF_HF.gun(O,mode,ind,d,th,ci);}catch(e){window.MF_ORG={no:1};console.log('hfGun',e);}return (h?'<div class=\"ij2Hd\"><b>目標ごとの結果</b>")
# --- Wall Advantage
rep("function wlOn(){try{return nmModeNow()==='judge';}catch(e){return true;}}","function wlOn(){try{return nmModeNow()==='judge'||hfOnl();}catch(e){return true;}}")
rep("function wlSync(){if(!wlOn()||!S_LOS.boards||!S_LOS.boards.length)return;","function wlSync(){WLH=1;try{wlSync0();}finally{WLH=0;}}\nfunction wlSync0(){if(!wlOn()||!S_LOS.boards||!S_LOS.boards.length)return;")
rep("if(sig===WLS)return;var ch=0,NO=A.map(wlNo);","if(sig===WLS)return;var ch=hfWa(A),NO=A.map(wlNo);")
rep("A.forEach(function(e,i){if(e.st&&e.st.wa&&(!wlHas(e)||NO[i])){","A.forEach(function(e,i){if(e.st&&e.st.wa&&hfMe(e)&&(!wlHas(e)||NO[i])){")
rep("return !NO[i]&&!wlHas(A[i])&&wlT0(A[i])<1;})","return !NO[i]&&hfMe(A[i])&&!wlHas(A[i])&&wlT0(A[i])<1;})")
rep("e.st=e.st||{};e.st.wa={k:mnK(e),m:0};ch=1;}});","e.st=e.st||{};e.st.wa={k:mnK(e),m:0,at:Date.now()};ch=1;}});")
rep("var w=wlW(T,n);if(!w.n||!wlMine(T,n,w))continue;","var w=wlW(T,n);if(WLH&&w.rb&&rbHidX(T,String(n.boardId),n.col,n.row))w=wlNm(T,n); /* 隠れた道路封鎖だけの主張は、相手に見せない */if(!w.n||!wlMine(T,n,w))continue;")
# --- 放棄された車両・乗員のいない車両は「武装した敵」ではない(D5.1・A20.5)
rep("if((e.st||{}).wk||!(v.ma||","if((e.st||{}).wk||(e.st||{}).aband||!rdHasCrew(e)||!(v.ma||")
rep("r.intd=!(st.stun||st.shock||st.uk||st.recall);","r.intd=!(st.stun||st.shock||st.uk||st.recall||st.aband||st.cbrk);")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.642','APP_VERSION="ASLFULL-v0.643',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
