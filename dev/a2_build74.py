import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('kin_glue.js')+"function ccDraw(){var G=CCG;")
rep("  else if(RY.mode==='fire')P.innerHTML=X+MF_FRM.html();","  else if(RY.mode==='fire')P.innerHTML=X+MF_FRM.html();\n  else if(RY.mode==='kin')P.innerHTML=X+MF_KIN.html();")
# 射撃の判定: MOL・FT
rep("var rr=infHTML(L,sa,sb,ph);","try{MF_MOL.apply(f());}catch(e){console.log('rf mol',e);}var rr=infHTML(L,sa,sb,ph);")
rep("  var res=F.res&&F.res.ift?F.res:null;\n  if(res){var dr=(F.rd||0)+(F.wd||0);","  var res=F.res&&F.res.ift?F.res:null;try{if(res&&MF_MOL.six(F))res=null;}catch(e){}\n  if(res){var dr=(F.rd||0)+(F.wd||0);")
rep("try{R+=ftBox(F);}catch(e){console.log('rf ftBox',e);}","try{R+=ftBox(F)+kiFt(F)+mlBox(F);}catch(e){console.log('rf ftBox',e);}")
rep("return (w==='hs'?1:(w==='smc'?2:0))+(f.cx?1:0)+","return (w==='hs'?1:(w==='smc'?2:0))+((f.aslMolCx!=null?f.aslMolCx:f.cx)?1:0)+")
rep("every(function(g){ return g.sh==='pbf'||g.sh==='tpbf'; }); }","every(function(g){ return g.sh==='pbf'||g.sh==='tpbf'||g.range===0||g.range===1&&!fgPbfNo(g); }); }\n  window.ASLFULL_MOL_PBF=pbfOnly; /* v609: 射程から自動の PBF も */")
rep("mv=rfMovV(T);var CR=shCrew(T);if(mi){","mv=rfMovV(T);var CR=shCrew(T),_mv=O?'':mlVid(F);if(_mv){W=W.filter(function(V){return V.vid!==_mv;});CR=CR.filter(function(c){return (c.V||c).vid!==_mv;});L=L.map(function(x){return {cl:x.cl,U:x.U.filter(function(u){return rfVid(u.lk.g)!==_mv;})};}).filter(function(x){return x.U.length;});}if(mi){")
# HE・HEAT: 砲・軽対戦車兵器・DC・Set DC・OBA
rep("+(isL?rubLw():rubGun())+","+(isL?rubLw()+kiLw():rubGun()+kiGun())+")
rep("cvLook(D.dr,iftR(R.fp,7).ci),{n:'DC'}):'')+dcObst(R)","cvLook(D.dr,iftR(R.fp,7).ci),{n:'DC'})+(/KIA/.test(cvLook(D.dr,iftR(R.fp,7).ci))?kiRow(dcHk(D.th),D.th.lv,'原 DR が '+cvLook(D.dr,iftR(R.fp,7).ci)+'(B25.13)',{n:'DC',rb:1}):''):'')+dcObst(R)")
rep("Flame を起こす(B25.13)ことがある(A23.41)。瓦礫になったら Flame は起きない(B24.6)。","")
rep("    if(rubBld(q.k))h+=it('この建物の階は瓦礫になる'","    if(!rubBld(q.k)&&/KIA/.test(cvLook(D.sfr,c36)||''))h+=kiRow(q.k,H.lv||0,'原 DR が '+cvLook(D.sfr,c36)+'(B25.13)',{n:'Set DC'});if(rubBld(q.k))h+=it('この建物の階は瓦礫になる'")
rep("wrObB(i,x)+rubOb(i,x):'')","wrObB(i,x)+rubOb(i,x)+kiOb(i,x):'')")
# 部隊のメニュー
rep("return mnRow(id,g)+(g?mnClrRow(g):'');}","return mnRow(id,g)+(g?mnClrRow(g)+MF_KIN.menu(g):'');}")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.608"','var APP_VERSION="ASLFULL-v0.609"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
