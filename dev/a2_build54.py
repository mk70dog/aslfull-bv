import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
# ---- 射撃・MC: 護衛と捕虜、非武装、Melee の両側(A20.54・A7.212・A11.15) ----
rep("function lkMc(h,sd,type,fire){var U=lkUnits(h,sd);if(!U.length)return false;var nat=U[0].nat;",
"function lkMc(h,sd,type,fire,fo){var mv=fo&&fo.mv,U=lkUnits(h,sd,0,1).filter(function(u){return !mv||u.lk.g===mv;}),nt=[],fs=fo&&fo.fs||lkOpp(sd),out=!(fo&&fo.ins);if(!U.length&&!fire)return false;if(mv)nt.push('移動フェイズ: 動いている部隊だけに当たる(A8.1)');if(fire&&out&&!mv){var U2=lkUnits(h,lkOpp(sd),200,1).filter(function(u){return fo&&fo.oba||!u.conc;});if(U2.length&&(U.length||fo&&fo.oba)){var bo=U.length;U=U.concat(U2);if(bo)nt.push(fo&&fo.oba?'砲撃: その Location の両軍に当たる(C1.5)':'Melee への射撃: 両方の部隊に当たる(A7.212)');}}if(!U.length)return false;if(out&&window.MF_PW){var PR=MF_PW.mcU(U,400);if(PR.length){U=U.concat(PR);nt.push('外からの射撃・判定は捕虜 '+PR.length+' にも当たる(A20.54)');}}var nat=U[0].nat;")
rep("MCG.lk={h:h,sd:sd};MCG.step=2;MCG.sel=null;\n","MCG.lk={h:h,sd:sd};MCG.fs=fire?fs:null;MCG.fr=fo&&fo.oba?fs:null;if(MCG.fr&&U.some(function(u){return nmSuSide(u.nat)===fs;}))nt.push('味方の砲撃を受ける部隊は士気 −1(英雄・狂乱を除く、C1.54)。正確に置いた観測者自身は −1 なし(手で)');MCG.nt=nt;MCG.step=2;MCG.sel=null;\n")
rep("function lkKill(h,sd,k,n,ci){",open("/home/claude/work/a2/ob_mc.js",encoding="utf-8").read()+"function lkKill(h,sd,k,n,ci){")
rep("function lkKill(h,sd,k,n,ci){if(!lkMc(h,sd,null,true))return false;","function lkKill(h,sd,k,n,ci,fo){if(!lkMc(h,sd,null,true,fo))return false;")
rep("window.mfMcFromB=function(type,ci,h0,sd0){","window.mfMcFromB=function(type,ci,h0,sd0,ins0,o0){")
rep("if(!sd)sd=lkGrps(h,'f').length?'f':'e';if(kk&&kk.k!=='MC'){lkKill(h,sd,kk.k,kk.n,ci);return;}if(lkMc(h,sd,type,true))return;}",
"if(!sd)sd=lkGrps(h,'f').length?'f':'e';var rs=false;try{rs=!h0&&getFireState().fireMode==='RESID';}catch(e){}var fo={ins:h0?!!ins0:!rs&&!!(sa&&rtKey(sa)===rtKey(h)&&(sa.lv||0)===(h.lv||0))},M=window.MF_MVA&&MF_MVA();if(o0){fo.oba=1;fo.fs=o0;}if(M&&!M.veh&&!M.test&&S.turn&&S.turn.phase==='mph'){var mh=window.MF_FL?MF_FL.hOf(M.eh):{bd:String(M.eh.boardId),col:M.eh.col,row:M.eh.row};if(rtKey(mh)===rtKey(h)&&(mh.lv||0)===(h.lv||0)&&(!sd0||sd0===M.sd)){sd=M.sd;fo.mv=M.eh.grp;}}if(!h0&&sa&&!fo.ins&&!rs){if(lkGrps(sa,'f').length)fo.fs='f';else if(lkGrps(sa,'e').length)fo.fs='e';}if(kk&&kk.k!=='MC'){lkKill(h,sd,kk.k,kk.n,ci,fo);return;}if(lkMc(h,sd,type,true,fo))return;}")
rep("X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),t:t,ci:ci,h:b,","var a0=near(S_LOS.pxA);if(a0&&window.MF_FL)a0[3]=MF_FL.cur('A');X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),t:t,ci:ci,h:b,i:a0&&a0.join()===b.join()&&getFireState().fireMode!=='RESID'?1:0,")
rep("lv:q.h[3]||0},nmSuSide(nmMyNatNow()));","lv:q.h[3]||0},nmSuSide(nmMyNatNow()),q.i,q.o?lkOppSd(nmSuSide(nmMyNatNow())):'');")
rep("window.mfOnOrder=function(t,ci){","function lkOppSd(s){return s==='f'?'e':'f';}\nwindow.mfOnOrdO=function(t,ci,h){ld();X.od.push({id:Date.now().toString(36)+Math.floor(Math.random()*99),t:t,ci:ci,h:h,o:1,n:hx(h[0],h[1],h[2])+(h[3]&&window.MF_FL?'('+MF_FL.nm(h[3])+')':'')});send();btToast('砲撃の結果 '+t+' を相手に送りました。判定は相手がします');};\nwindow.mfOnOrder=function(t,ci){")
# ---- 士気・指揮・ELR(国ごと) ----
rep("function mgMor(x){if(x.kind==='crew')return x.crewMor;","function mgSame(a,b){return a.nat===b.nat||!window.MF_PW||MF_PW.side(a.nat)===MF_PW.side(b.nat);}\nfunction mgElrOf(x){if(!MCG||!x||x.nat===MCG.nat)return MCG&&MCG.elr;var e=scenarioElrForNat(x.nat);return e==null?MCG.elr:e;}\nfunction unaCas(x,lg){if(x.us>2){lg.push('損耗: '+x.lbl+' → 非武装 HS(A20.54)');x.us=2;x.lbl='非武装 HS';}else{x.gone=true;lg.push('除去(A20.54)');}}\nfunction mgFrd(x){return MCG&&MCG.fr&&!x.bsk&&!(x.kind==='smc'&&anyHr(x))&&nmSuSide(x.nat)===MCG.fr?1:0;}\nfunction mgMor(x){var m=mgMorB(x);return m==null?m:m-mgFrd(x);}\nfunction mgMorB(x){if(x.una&&x.kind!=='smc')return MF_PW.mor(x);if(x.kind==='crew')return x.crewMor;")
rep("if(L===x||L.kind!=='smc'||isHr(L)||L.bsk||L.gone||L.brk||L.pin||!L.done)return;","if(L===x||L.kind!=='smc'||isHr(L)||L.bsk||L.gone||L.brk||L.pin||!L.done||!mgSame(L,x))return;")
rep("var m={ptc:P,type:ty,mor:mor,elr:MCG.elr,","var m={ptc:P,type:ty,mor:mor,elr:mgElrOf(x),")
rep("type:'NMC',mor:mgMor(x),elr:MCG.elr,","type:'NMC',mor:mgMor(x),elr:mgElrOf(x),")
rep("e=(u&&u.ei)?5:MCG.elr;","e=(u&&u.ei)?5:mgElrOf(x);")
rep("function mgElrSet(x,R){if(!R||!MCG||x.brk||","function mgElrSet(x,R){if(!R||!MCG||x.una||x.brk||")
rep("function mgNeed0(m,x){var d=(m.ptc?0:({NMC:0,'1MC':1,'2MC':2,'3MC':3,'4MC':4}[m.type]||0))+mcEffLdr(m)+(m.firerStunPlus1?1:0),b=m.mor-d;","function mgNeed0(m,x){var d=(m.ptc?0:({NMC:0,'1MC':1,'2MC':2,'3MC':3,'4MC':4}[m.type]||0))+mcEffLdr(m)+(m.firerStunPlus1?1:0),b=m.mor-d;\n  if(x&&x.una){if(m.ptc)return {d:d,t:x.pris?'捕虜は直接 PIN にならない。護衛が PIN なら捕虜も(A20.54)':'DR '+Math.min(b,12)+' 以下で合格・それより上は PIN'};return {d:d,t:'DR '+Math.min(b,11)+' 以下で合格'+(!x.pris&&b>=2&&b<=11?'('+b+' は PIN)':'')+'・それより上は損耗(混乱しない、A20.54)・原 DR12 は除去'};}")
rep("if(R.st==='pin'){R.st='ok';}else if(R.st==='ptcPin')R.st='ptcOk';else if(bad)","if(R.st==='pin'){R.st='ok';}else if(R.st==='ptcPin')R.st='ptcOk';else if(bad&&x.bsk&&x.kind==='mmc'&&R.raw===12)R.st='una12';else if(bad)")
rep("それより上は損耗(狂乱は混乱しない、A15.42)'","それより上は損耗(狂乱は混乱しない、A15.42)'+(x.kind==='mmc'?'・原 DR12 は除去(A10.31)':'')")
# ---- OBA の結果を部隊へ ----
rep("why:t.why,off:(!info)});","why:t.why,off:(!info),bd:String(m.pos.b),c:h.c,r:h.r});")
rep("ch:ch,fp:colFp,drm:drm};","ch:ch,fp:colFp,drm:drm,ci:res.ci};")
rep("'+(q&&q.afv?'<span class=\"rmSub\" style=\"color:#ff9966\">'+esc(q.afv.t)+'</span>':'')+'</span><span class=\"rmBtns\">TEM","'+(q&&q.afv?'<span class=\"rmSub\" style=\"color:#ff9966\">'+esc(q.afv.t)+'</span>':'')+(q&&!q.afv&&x.bd!=null&&window.mfObMcB?mfObMcB(i,x):'')+'</span><span class=\"rmBtns\">TEM")
# ---- 結果 ----
rep("function mgFix(x,R){if(!R)return R;","function mgFix(x,R){if(!R)return R;if(x.una){R.ef=false;if(R.st==='auto'||R.st==='autoElim')R.st='una12';else if(R.st==='brk'||R.st==='casOnly')R.st='unaCas';else if(x.pris&&R.st==='pin')R.st='ok';else if(x.pris&&/^ptc/.test(R.st))R.st='na';return R;}")
rep("var MG_ST={","var MG_ST={unaCas:['非武装: 混乱せず損耗(A20.54)','#cc8800'],una12:['原 DR12: 損耗し、混乱できないので除去(A10.31)','#aa0000'],")
rep("var cas=function(){if(x._hs2){","var cas=function(){if(x.una&&x.kind!=='smc'){unaCas(x,lg);return;}if(x._hs2){")
rep("else if(R.st==='casOnly'||R.st==='bskCas')cas();","else if(R.st==='casOnly'||R.st==='bskCas'||R.st==='unaCas')cas();")
rep("else if(R.st==='autoElim'||R.st==='hrElim'){","else if(R.st==='autoElim'||R.st==='hrElim'||R.st==='una12'){")
rep("if(x===e.from||x.gone)return false;var mm=mgMor(x);","if(x===e.from||x.gone||x.pris||!mgSame(x,e.from))return false;var mm=mgMor(x);")
rep("function hobOk(x){return !x.gone&&","function hobOk(x){return !x.gone&&!x.una&&")
rep("if(!d&&(x.pid===e.from||!hobOk(x)))return;","if(!d&&(x.pid===e.from||!hobOk(x)||!mgSame(x,hobU(G,e.from)||x)))return;")
rep("function kCas(x){","function kCas(x){if(x.una&&x.kind!=='smc'){unaCas(x,x.log);return;}")
rep("if(x.brk||x.bsk||(x.kind==='smc'&&anyHr(x))){kRes(x,'kcr');","if(x.brk||x.bsk||x.una||(x.kind==='smc'&&anyHr(x))){kRes(x,'kcr');")
rep("window.mfMgTog=function(pid,k){var x=MCG.units.filter(function(u){return u.pid===pid;})[0];if(!x||x.res)return;","window.mfMgTog=function(pid,k){var x=MCG.units.filter(function(u){return u.pid===pid;})[0];if(!x||x.res)return;if(x.una&&(k==='brk'||k==='bsk'||k==='hro'||k==='pin'&&x.pris)){toast('捕虜・非武装には付きません(A20.54)');return;}")
rep("if(MCG&&MCG.lk)lkSync(MCG,MCG.units);}","if(MCG&&MCG.lk){lkSync(MCG,MCG.units);if(window.MF_PW)MF_PW.mcAfter(MCG);}}")
# CVP: 非武装の損耗・自分の側の射撃で失った非武装は 2 倍
rep("if(u.una){MF_PW.unaCas(x,u);","if(u.una){if(u.us!==x.us&&u.kind!=='smc'){if(window.MF_VCK)MF_VCK(u.nat,u.lk.sd,x.label,u.lbl,'mmc');MF_PW.ownF(G,u,1);}MF_PW.unaCas(x,u);")
rep("if(q.x.kind==='una'&&window.MF_PW)MF_PW.unaEnd(q.x);","if(q.x.kind==='una'&&window.MF_PW){MF_PW.ownF(G,u,0);MF_PW.unaEnd(q.x);}")
# ---- 画面 ----
rep("h+='<div class=\"rmIt mgU'+(G.sel===x.pid?' on':'')+'\" onclick=\"event.stopPropagation();mfMgSel('+x.pid+')\">'","if(x.una&&x.kind!=='smc')src=MF_PW.pic(x.lbl);h+='<div class=\"rmIt mgU'+(G.sel===x.pid?' on':'')+'\" onclick=\"event.stopPropagation();mfMgSel('+x.pid+')\">'")
rep("'<span class=\"rmTx\"><span class=\"rmT\">'+esc(x.lbl)+' <small>士気 '+","'<span class=\"rmTx\"><span class=\"rmT\">'+(x.pris?'<span style=\"color:#ffd24a\">捕虜</span> ':x.una&&x.kind==='smc'?'非武装 ':'')+(x.nat!==G.nat?'<small>'+esc(NATJ[x.nat]||x.nat)+'</small> ':'')+esc(x.lbl)+' <small>士気 '+")
rep("  h+=hd2('② チェックするユニット','指揮官が先(A10.2)');","  if(G.nt&&G.nt.length)h+='<div class=\"rmNote\" style=\"color:#ffcc66\">'+G.nt.map(esc).join('<br>')+'</div>';\n  h+=hd2('② チェックするユニット','指揮官が先(A10.2)');")
rep("N=G.type?mgNeed(C.m,x):null,src=x.kind==='crew'?null:uSrc(x.nat,x.lbl);","N=G.type?mgNeed(C.m,x):null,src=x.kind==='crew'?null:x.una&&x.kind!=='smc'?MF_PW.pic(x.lbl):uSrc(x.nat,x.lbl);")
rep("bt(!x.brk&&!x.pin&&!x.bsk,'統制',\"mfMgClr(\"+x.pid+\")\")+bt(!!x.brk,'混乱',\"mfMgTog(\"+x.pid+\",'brk')\")+bt(!!x.pin,'PIN',\"mfMgTog(\"+x.pid+\",'pin')\")","(x.una?'':bt(!x.brk&&!x.pin&&!x.bsk,'統制',\"mfMgClr(\"+x.pid+\")\")+bt(!!x.brk,'混乱',\"mfMgTog(\"+x.pid+\",'brk')\"))+(x.pris?'':bt(!!x.pin,'PIN',\"mfMgTog(\"+x.pid+\",'pin')\"))")
rep("+(x.kind==='crew'||isHr(x)?'':bt(!!x.bsk,'狂乱',\"mfMgTog(","+(x.una||x.kind==='crew'||isHr(x)?'':bt(!!x.bsk,'狂乱',\"mfMgTog(")
rep("+(x.kind==='smc'&&!isHr(x)?bt(!!x.hro,'英雄',\"mfMgTog(","+(x.kind==='smc'&&!x.una&&!isHr(x)?bt(!!x.hro,'英雄',\"mfMgTog(")
rep("h+=it((on?'<b style=\"color:#ff6a5a\">● </b>':'')+esc(u.lbl)","h+=it((on?'<b style=\"color:#ff6a5a\">● </b>':'')+(u.pris?'捕虜 ':'')+esc(u.lbl)")
# ---- 白兵戦: 非武装の MMC は未熟兵(A20.53・A19.3): 捕獲 −1・不意打ちの Lax ----
rep("k.o=k.o||{};k.o[key]=v;","k.o=k.o||{};k.o[key]=v;if(key==='cap20'&&v){var uT=k.t.map(ccU);k.o.cap20inexp=uT.length>0&&uT.every(function(x){return x&&x.una&&x.kind!=='smc';});}")
rep("bzL=L.some(function(x){return x.bsk;});add((m.green||m.lax||bzL)?1:0,","bzL=L.some(function(x){return x.bsk;}),unL=L.some(function(x){return x.una&&x.kind!=='smc';});add((m.green||m.lax||bzL||unL)?1:0,")
# ---- 捕虜のモジュール ----
rep("function mor(x){return x.kind==='smc'?defM({ty:'smc',l:x.lbl}):defM({n:x.nat,ty:x.us===2?'hs':'sq'});}","function mor(x){return x.kind==='smc'?defM({ty:'smc',l:x.lbl}):6;} /* 非武装のカウンターは (1)-0-6 */")
rep("function defM(r){if(r.ty==='smc'){var m=/^(\\d+)/.exec(r.l);return m?+m[1]:7;}var u=ud(r.n,green(r.n,r.ty));return u?u.mor:6;}","function defM(r){if(r.ty==='smc'){var m=/^(\\d+)/.exec(r.l);return (m?+m[1]:7)-(r.w?1:0);}return 6;} /* 非武装のカウンターは (1)-0-6(A20.5) */")
rep("brk:false,pin:false,wnd:!!r.w,cx:false,conc:false,log:[]};});if(!E.length)return;U.m=null;","brk:false,pin:!!((gOf(r)||{x:{}}).x.pinned),wnd:!!r.w,cx:false,conc:false,log:[]};});if(!E.length)return;U.m=null;")
rep("外からの射撃は護衛と捕虜の両方に当たり、捕虜は混乱のかわりに損耗します(A20.54、手で)","外からの射撃は護衛と捕虜の両方に当たり、捕虜は混乱のかわりに損耗します(A20.54、士気チェックの画面に捕虜も出ます)")
rep("window.MF_PW={unaU:unaU,","""/* ---------- 射撃・士気チェックの捕虜(v589、A20.54) ---------- */
function mcU(L,id0){var R=[],id=id0;if(!run())return R;var A=all(function(r){return r.s==='pris';});L.forEach(function(u){if(!u.lk||u.una)return;var g=String(u.lk.g).replace(/^相手/,'');A.forEach(function(r){if(r.g!==g||r.gp!==u.lk.pid||nmSuSide(r.c)!==nmSuSide(u.nat))return;R.push({pid:++id,kind:r.ty==='smc'?'smc':'mmc',lbl:r.ty==='smc'?r.l:'非武装 '+TN[r.ty],nat:r.n,una:1,pris:r.id,us:r.us,brk:false,pin:false,wnd:!!r.w,cx:false,dm:false,bsk:false,hro:false,conc:false,fan:false,dis:false,by:null,log:[]});});});return R;}
/* 自分の側の射撃で失った捕虜・非武装は 2 倍に数える */
function dbl(r,n){var k='cv:'+r.c,D=MF_VC.def();if(n>0&&D&&(D.V||[]).some(function(v){return v.k===k;})){MF_VC.setV(k,V(k)+n);btToast('自分の側の射撃で失った捕虜・非武装は 2 倍: '+lbl(r.c)+' CVP +'+n+'(A20.54)');}}
function ownF(G,u,cas){if(!G||!G.fs||!G.type&&!G.kia||G.fs!==nmSuSide(u.nat))return;dbl({c:opp(u.nat)},cas?1:MF_VC.uv(u.lbl,u.kind,u.nat));}
function mcAfter(G){var ch=0;(G.units||[]).forEach(function(x){if(!x.pris||x.end)return;var r=P()[x.pris];if(!r)return;var mineF=G.fs===nmSuSide(r.n);if(x.gone){x.end=1;if(mineF)dbl(r,r.vp);gone(r);ch=1;return;}if(!!r.w!==!!x.wnd){r.w=x.wnd?1:0;touch(r);ch=1;}if(x.us<r.us){if(mineF)dbl(r,1);r.us=x.us;r.ty='hs';r.vp=1;touch(r);ch=1;}});if(ch)done();}
window.MF_PW={mcU:mcU,mcAfter:mcAfter,ownF:ownF,side:nmSuSide,unaU:unaU,""")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.588"',r'\1"ASLFULL-v0.589"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.589"' in s
a=s.index('<script id="mfPwUi">');open('/home/claude/work/a2/pw_glue.html','w',encoding='utf-8').write(s[a:s.index('</script>',a)]+'</script>')
open(p,'w',encoding='utf-8').write(s)
