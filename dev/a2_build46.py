import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:110],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/on3_glue.html',encoding='utf-8').read()
# つなぎ(mfOn2Ui)
rep("X.ev.push({a:Math.max(","l=MF_ON.msk?MF_ON.msk(l):l;X.ev.push({a:Math.max(")
rep("x:plain(e.x).slice(0,160)","x:(MF_ON.msk?MF_ON.msk(plain(e.x)):plain(e.x)).slice(0,160)")
rep("if(a&&b)h=hx(a[0],a[1],a[2])+' → '","if(a&&b)h=(MF_ON.hipAt&&MF_ON.hipAt(a)?'?':hx(a[0],a[1],a[2]))+' → '")
rep("function lbl(eh){try{if(eh.veh)","function lbl(eh){try{var n3=MF_ON.mvN&&MF_ON.mvN(eh);if(n3)return n3;if(eh.veh)")
rep("v:M.veh?1:0,u:","v:M.veh&&!(MF_ON.mvC&&MF_ON.mvC(M.eh))?1:0,u:")
rep("cap:M.veh?0:cap,ht:","cap:M.veh||(MF_ON.mvC&&MF_ON.mvC(M.eh))?0:cap,ht:")
rep("X.oa.push(q.id);X.pend.push(q);","X.oa.push(q.id);if(!MF_ON.hasOwn||MF_ON.hasOwn(q.h))X.pend.push(q); /* 何もいないヘクスは黙って済ませる */")
rep("var h=L.map(function(q){return '<div class=\"evC evP\">","var h=L.map(function(q){var d3=MF_ON.dmyCard?MF_ON.dmyCard(q):'';if(d3)return d3;return '<div class=\"evC evP\">")
rep("return at(op)&&!at(sd)||","if(MF_ON.empty&&MF_ON.empty(b))return true; /* 隠れた部隊がいるかもしれない(A12.13) */return at(op)&&!at(sd)||")
rep("' を相手に送りました。相手が判定します'","' を相手に送りました。相手が判定します'+(MF_ON.empty&&MF_ON.empty(b)?'(隠れた部隊がいる時だけ)':'')")
# 撃つ画面: 何も見えないヘクスは、隠れた部隊への地域射撃(A12.3)
rep("IJ.tgC=tC.length?(tC.every(function(x){return x.conc;})?2:tC.some(function(x){return x.conc;})?1:0):0;","IJ.tgC=tC.length?(tC.every(function(x){return x.conc;})?2:tC.some(function(x){return x.conc;})?1:0):(!sb&&window.MF_ON&&MF_ON.play&&MF_ON.play()?2:0);")
rep("  var b=hexOfPx(S_LOS.pxB);if(!IJ.terrOnly&&!(b&&stackAt(b))){","  var b=hexOfPx(S_LOS.pxB);if(window.MF_ON&&MF_ON.play&&MF_ON.play()&&b&&!stackAt(b)){IJ.terrOnly=true;IJ.tAuto=1;}else if(IJ.tAuto){IJ.terrOnly=false;IJ.tAuto=0;} /* v581: 何も見えないヘクスも撃てる(隠れた部隊) */if(!IJ.terrOnly&&!(b&&stackAt(b))){")
rep("mr=mk&&(mk.k==='MC'||(sb&&sb.its&&sb.its.length))?[0,mk.t]:null;if(mr&&sb&&!IJ.terrOnly)R+=","mr=mk&&(mk.k==='MC'||IJ.tAuto||(sb&&sb.its&&sb.its.length))?[0,mk.t]:null;if(mr&&(IJ.tAuto||sb&&!IJ.terrOnly))R+=")
# 部隊・車両のメニュー
rep("function umHTML(H){var L=umList(H);RM.u=L;if(!L.length)return '';var h='';\n  L.forEach(function(o,k){","function umHTML(H){var L=umList(H);RM.u=L;if(!L.length)return '';var h='';\n  L.forEach(function(o,k){var m3=window.MF_ON&&MF_ON.mskMenu?MF_ON.mskMenu(o,k):'';if(m3){h+=m3;return;}")
rep("    if(window.NM_SPLMRG!==false){var sn=(d.items||[]).length,so=smOth(o).length","    if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);\n    if(window.NM_SPLMRG!==false){var sn=(d.items||[]).length,so=smOth(o).length")
rep("mfVm('fired',\"+k+\",'\"+q[0]+\"')\",st.fired===q[0]);}).join('')+'</span></div>';\n","mfVm('fired',\"+k+\",'\"+q[0]+\"')\",st.fired===q[0]);}).join('')+'</span></div>';\n  if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);\n")
# 編成の同期: 地図の写しは読めない形で、引き継ぎの時だけ開く
rep("try{mapSnap=nmMapSnap();}catch(e){}","try{mapSnap=window.nmGsSnapTx?nmGsSnapTx():nmMapSnap();}catch(e){}")
rep("try{localStorage.setItem('aslfull_mapsync_side',r);}catch(e){}\n    var G=S.savedGroups[sc]","try{localStorage.setItem('aslfull_mapsync_side',r);}catch(e){}\n    var P0s=JSON.stringify(P);if(window.nmPrvOpen)nmPrvOpen(P);var G=S.savedGroups[sc]")
rep("P.dev=nmsDev();P.at=Date.now();var body={files:{}};body.files['aslfull_grp_'+r","P=JSON.parse(P0s);P.dev=nmsDev();P.at=Date.now();var body={files:{}};body.files['aslfull_grp_'+r")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.580"',r'\1"ASLFULL-v0.581"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.581"' in s
open(p,'w',encoding='utf-8').write(s)
