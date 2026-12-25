import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/wd_glue.js',encoding='utf-8').read()
# v590 の ccMix を置きかえ
i=s.index("/* 混乱と混乱でない目標が混ざる時: 混乱には −2 で別に見る");j=s.index("function sqMark(",i);s=s[:i]+s[j:]
rep("function ccDraw(){var G=CCG;",g+"function ccDraw(){var G=CCG;")
# 離れた部隊も番号で引ける
rep("function ccU(pid){return CCG.A.concat(CCG.D)","function ccU(pid){return CCG.A.concat(CCG.D).concat(CCG.out||[])")
rep("lkSync(CCG,CCG.A.concat(CCG.D)","lkSync(CCG,CCG.A.concat(CCG.D).concat(CCG.out||[])")
rep("function ccCan(s,x){var G=CCG;if(x.gone||x.brk)return false;","function ccCan(s,x){var G=CCG;if(x.gone||x.brk||x.wd)return false;")
rep("function ccHost(s,x){if(x.kind!=='smc')return x.pid;var v=(CCG.pair[s]||{})[x.pid];if(!v)return x.pid;var h=ccU(v);return h&&","function ccHost(s,x){if(x.kind!=='smc')return x.pid;var v=(CCG.pair[s]||{})[x.pid];if(!v)return x.pid;var h=ccU(v);return h&&!!h.wd===!!x.wd&&")
# 計算: 目標ごとの修正
rep("var A=k.a.map(ccU).filter(function(x){return x&&!x.gone&&!x.brk;}),D=k.t.map(ccU).filter(function(x){return x&&!x.gone;});if(!A.length||!D.length)return null;","var A=k.a.map(ccU).filter(function(x){return x&&!x.gone&&!x.brk&&!x.wd&&!infPre(s,k,x);}),D=k.t.map(ccU).filter(function(x){return x&&!x.gone&&!infPre(s,k,x);});if(!A.length||!D.length)return null;var uni=ccUni(D),wU=uni&&D[0].wd;")
rep("cc_broken:D.every(function(x){return x.brk;}),","cc_broken:uni&&!!D[0].brk,")
rep("cc_defWd:!!O.wd,cc_defWdStay:O.wdStay||0,","cc_defWd:!!O.wd||wU,cc_defWdStay:wU?wdStay(D[0]):O.wdStay||0,")
rep("ex-=c.mfHero||0;","ex-=c.mfHero||0;if(wU){p.push(ccDelT({wd:true,side:D[0].side}));ex-=-2+wdStay(D[0]);}")
# 反映
a=s.index("var mx=ccMix(Z,R),DU=mx?");b=s.index("if(R.st==='elim')DU.forEach(",a);s=s[:a]+"var mx=ccMix(Z,R),LJ={elim:cap?'全部捕虜':'全部除去',cas:'1 ユニット'+(cap?'捕虜':'損耗'),miss:'効果なし'};if(mx){log[log.length-1]=ccNm(s)+' 攻撃'+(j+1)+' '+Z.od.r+' DR'+k.dr;mx.forEach(function(c){log.push('　'+c.u.map(function(x){return x.lbl;}).join('・')+'('+c.t+') → '+c.mod+': '+LJ[c.st]);if(c.st==='elim')c.u.forEach(function(x){eff.push({x:x,gone:true,t:cap?'捕虜':'除去'});});else if(c.st==='cas'){var q=k.cr&&ccU(k.cr);eff.push({x:c.u.indexOf(q)>=0?q:c.u[Math.floor(Math.random()*c.u.length)],cr:true,cap:cap});}});}\n    "+s[b:]
rep("if(R.st==='elim')DU.forEach(function(x){eff.push(","if(!mx&&R.st==='elim')Z.D.forEach(function(x){eff.push(")
rep("if(R.st==='cas'){var tg=k.cr&&DU.indexOf(ccU(k.cr))>=0?ccU(k.cr):DU[Math.floor(Math.random()*DU.length)];","if(!mx&&R.st==='cas'){var tg=k.cr?ccU(k.cr):Z.D[Math.floor(Math.random()*Z.D.length)];")
rep("if(R.st==='elim'&&!cap)log.push('除去した部隊の SW","if((mx?mx.some(function(c){return c.st==='elim';}):R.st==='elim')&&!cap)log.push('除去した部隊の SW")
rep("var x=e.x;if(!x||x.gone)return;if(e.unc)","var x=e.x;if(!x||x.gone)return;if(e.cr)x.hit=true;if(e.unc)")
a=s.index("  if(Z.D.some(function(x){return x.brk;})&&!Z.D.every(");b=s.index("  if(R){var cap=Z.c.cap20&&",a)
s=s[:a]+"  var mxC=ccMix(Z,R||{mod:0,elim:0});if(mxC)h+='<div class=\"rmNote\" style=\"color:#ffcc66\">目標ごとに DRM が違います: '+mxC.map(function(c){return esc(c.u.map(function(x){return x.lbl;}).join('・'))+' '+sg(c.d)+(c.d||c.t!=='修正なし'?'('+esc(c.t)+')':'')+(R?' → <b>'+{elim:'除去・捕虜',cas:'1 ユニット損耗',miss:'効果なし'}[c.st]+'</b>':'');}).join('　/　')+'</div>';\n"+s[b:]
rep("+(R.pro?'・原 DR2: 反映後に指揮官誕生':''));\n","+(R.pro?'・原 DR2: 反映後に指揮官誕生':''));if(!lock)h+=wdInfHTML(s,j,k);\n")
rep("k.dr=dr||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);k.cr=null;ryDraw();};","infClr(k);k.dr=dr||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);k.cr=null;ryDraw();};")
rep("h+=it('目標が Withdraw する(A11.2)'","if(!G.lk)h+=it('目標が Withdraw する(A11.2)'")
# 反映の順番
rep("if(window.MF_PW)MF_PW.ccAfter(G);G.done1=true;if(!ccAnyAtk())","if(window.MF_PW)MF_PW.ccAfter(G);G.done1=true;ccOutInf();if(!ccAnyAtk())")
rep("function ccFin(G){ccBskEnd();G.applied=true;if(window.MF_PW)MF_PW.ccAfter(G);","function ccFin(G){ccBskEnd();G.applied=true;if(window.MF_PW)MF_PW.ccAfter(G);wdFin();")
rep("if(window.MF_PW)MF_PW.ccEnd(G);if(window.MF_PWCC2)MF_PWCC2(G);}","if(window.MF_PW)MF_PW.ccEnd(G);if(window.MF_PWCC2)MF_PWCC2(G);wdEndMel();}")
rep("ryDraw();if(CCG.applied&&window.MF_PW)MF_PW.ccEnd(CCG);};","if(CCG.applied)wdFail();ryDraw();if(CCG.applied&&window.MF_PW)MF_PW.ccEnd(CCG);if(CCG.applied)wdEndMel();};")
rep("window.mfCcNext=function(){var G=CCG;G.A.concat(G.D).forEach(function(x){x.log=[];x.wdr=0;});G.amb={on:false,mel:true};G.promo=[];ccResetAtk();ryDraw();};","window.mfCcNext=function(){var G=CCG;G.A.concat(G.D).forEach(function(x){x.log=[];x.wdr=0;});G.amb={on:false,mel:true};G.promo=[];G.log=[];G.out=[];wdInit();ccResetAtk();ryDraw();};")
# 始まり: 混戦の印
rep("G.step=2;G.amb={on:false};G.pair={A:{},D:{}};G.promo=[];G.vres=null;ccResetAtk();","G.step=2;G.amb={on:false};if(G.lk&&!G.mph&&wdMel(G.lk.h))G.amb.mel=true;G.pair={A:{},D:{}};G.promo=[];G.vres=null;G.out=[];wdInit();ccResetAtk();")
rep("if(G.pr)G.sq.turn='A';sqBlank();if(!sqCan(","if(wdMel(G.lk.h))G.amb.mel=true;G.out=[];wdInit();if(G.pr)G.sq.turn='A';sqBlank();if(!sqCan(")
rep("bt(false,'混戦をやめる',\"CCG.amb.mel=false;ryDraw()\"));","bt(false,'混戦ではない',\"mfCcMel(0)\"))+'<div class=\"rmNote\">撤退(A11.2): 攻撃の前に、左の部隊の「撤退」で宣言。攻撃はできず、−2(残る味方 1 つごとに +1)。混乱した部隊は撤退しなければならない(A11.16)</div>';")
rep("bt(!!a.on,'判定する',\"mfCcAmb('on',true)\"));","bt(!!a.on,'判定する',\"mfCcAmb('on',true)\")+(G.pr||G.mph?'':bt(false,'前からの混戦',\"mfCcMel(1)\")));")
rep("Withdraw してもよい(A11.4)':''));\n  return h;}","離れてもよい(A11.41)':''));if(a.res==='atk'||a.res==='def'){var zs=a.res==='atk'?'A':'D';if(!(G.log||[]).length)h+=ambWdHTML(zs);}\n  return h;}")
rep("(isHr(x)||x.una?'':tg('hro','英雄')):'')","(isHr(x)||x.una?'':tg('hro','英雄')):'')+(wdOpen()&&!(x.esc&&!x.mel)?bt(!!x.wd,'撤退',\"mfCcWd(\"+x.pid+\")\"):'')")
# 終わりの画面
rep("  if(G.applied){h+=okBox(true,'結果を反映しました','');","  if(G.applied){h+=okBox(true,'結果を反映しました','');h+=outHTML();['A','D'].forEach(function(z){if(ambOk(z)&&ccSide(z).some(function(x){return !x.gone&&!wdWhy(x);})&&wdFoe(z))h+=ambWdHTML(z);});")
rep("+'。Infiltration: 原 DR2 を出した部隊・原 DR12 で攻撃された部隊は離れられる(A11.22)</div>'","+'</div>'")
rep("  G.D.forEach(function(x){h+=ccUnitRow(x);});if(G.sq)","  G.D.forEach(function(x){h+=ccUnitRow(x);});if(G.sq)") if False else None
# 車両がいる時(A11.31)
rep("ccSide(ccOp(s)).forEach(function(x){if(sqArm(x))","ccSide(ccOp(s)).forEach(function(x){if(sqArm(x)&&!x.wd)")
a=s.index("var b=D.filter(function(x){return x.brk;}),drm=(amb===");b=s.index("  return {V:V,T:T,M:M,",a)
s=s[:a]+"var uni=!D.length||ccUni(D),drm=(amb==='success'?-1:amb==='victim'?1:0)+(D.length&&D.every(function(x){return x.cx;})?-1:0)+(D.length&&uni?ccDel(D[0]):0)+a.adj;\n"+s[b:]
rep("mix:b.length>0&&b.length<D.length};}","mix:!uni,mx:uni?null:ccMix({D:D},{mod:0,elim:0})};}")
rep("if(mx){pick(X.D.filter(function(x){return !x.brk;}),st);pick(mx.b,mx.st);}else pick(X.D,st);","if(mx)mx.forEach(function(c){pick(c.u,c.st);});else pick(X.D,st);")
rep("+'→'+mod+': '+J[st]+(mx?'・混乱した目標 '+J[mx.st]:'');","+(mx?'':'→'+mod)+': '+(mx?mx.map(function(c){return c.u.map(function(x){return x.lbl;}).join('・')+'('+c.t+') '+J[c.st];}).join(' / '):J[st]);")
rep("color:st==='miss'&&!(mx&&mx.st!=='miss')?","color:(mx?mx.every(function(c){return c.st==='miss';}):st==='miss')?")
rep("(Y.mix?'混乱した目標だけ さらに −2(A11.16)':'')","(Y.mx?'目標ごと: '+Y.mx.map(function(c){return esc(c.u.map(function(x){return x.lbl;}).join('・'))+' '+sg(c.d);}).join(' / ')+'(混乱 A11.16・撤退 A11.2)':'')")
# 車両がいる時の浸透: 攻撃のすぐあとに尋ねる
rep("T.forEach(function(x){x.sh=1;});sqMark(s,T);sqNext();};","T.forEach(function(x){x.sh=1;});sqMark(s,T);sqInfQ(k.dr,A,T);sqNext();};\nfunction sqInfQ(dr,A,T){var L=(dr===2?A:dr===12?T:[]).filter(infOk);CCG.sq.io=L.length?L.map(function(x){return x.pid;}):null;CCG.sq.ior=dr;}\nwindow.mfSqIo=function(pid){var G=CCG,Q=G.sq;if(pid){ccOut(function(x){return x.pid===pid;},'浸透(A11.22)');Q.io=Q.io.filter(function(p){return p!==pid;});if(!Q.io.length)Q.io=null;}else Q.io=null;if(!Q.io)sqNext();else ryDraw();};")
rep("function sqNext(){var G=CCG,Q=G.sq,","function sqNext(){if(CCG.sq.io){ryDraw();return;}var G=CCG,Q=G.sq,")
rep("return h+ryMiss();}\n  var U=sqUnits(s),fi=","return h+ryMiss();}\n  if(Q.io)return h+it('浸透(A11.22)',(Q.ior===2?'原 DR2 を出した部隊':'原 DR12 で攻撃された部隊')+'は、すぐに白兵戦を離れてもよい',Q.io.map(ccU).filter(function(x){return x&&!x.gone;}).map(function(x){return bt(false,esc(x.lbl)+' が離れる',\"mfSqIo(\"+x.pid+\")\");}).join('')+bt(true,'離れない・続ける',\"mfSqIo(0)\"),'ij2W')+ryMiss();\n  var U=sqUnits(s),fi=")
rep("low:X.D.unarm?0:1,vh:1,dr:0});}\n  sqNext();};","low:X.D.unarm?0:1,vh:1,dr:0});}\n  sqInfQ(dr===2?2:0,X.A,[]);sqNext();};")
rep("X.V.use[q[0]]=1;});ccDoEff(E);if(window.MF_PW)MF_PW.ccAfter(G);sqNext();};","X.V.use[q[0]]=1;});ccDoEff(E);if(window.MF_PW)MF_PW.ccAfter(G);sqInfQ(dr===12?12:0,[],X.D);sqNext();};")
# A33 の例との突き合わせ(12-25): CX は目標ごと(A.5)・隠蔽が 1 つでもいれば FP 半分(A11.19)・車両の相手の CCV は PIN で −1・車両の機銃は原 DR12 で故障・Street Fighting は車両の攻撃に +1
rep("cc_def_cx:D.every(function(x){return x.cx;}),","cc_def_cx:uni&&!!D[0].cx,")
rep("cc_defConc:D.every(function(x){return x.conc;}),","cc_defConc:D.some(function(x){return x.conc;}),")
rep("'・目標が隠蔽で FP 半分(A11.19)'","'・隠蔽した目標がいるので FP 半分(A11.19)'")
rep("+(D.length&&D.every(function(x){return x.cx;})?-1:0)+(D.length&&uni?ccDel(D[0]):0)+a.adj;","+(D.length&&uni?ccDel(D[0]):0)+(Q.sf?1:0)+a.adj;")
rep("conc=D.length>0&&D.every(function(x){return x.conc;}),","conc=D.some(function(x){return x.conc;}),")
rep("-(m&&sqInex(m)?1:0));});","-(m&&sqInex(m)?1:0)-((m||h[0]).pin&&!(m||h[0]).brk?1:0));});")
rep("'隠蔽の目標で FP 半分・'","'隠蔽した目標がいるので FP 半分(A11.19)・'")
rep("(sqSt(Y.V).mv==='mot'?'Motion で FP 半分・':'')","(sqSt(Y.V).mv==='mot'?'Motion で FP 半分・':'')+(Y.D.some(function(x){return x.pin&&!x.brk;})?'PIN の目標は CCV −1(A11.5)・':'')+(Q.sf?'Street Fighting +1(A11.8)・':'')")
rep("  X.V.at=true;X.A.forEach(function(x){x.sa=1;","  if(X.D.sf)Q.sf=true;X.V.at=true;X.A.forEach(function(x){x.sa=1;")
rep("X.M.forEach(function(q){if(Q.va.mg[q[0]])X.V.use[q[0]]=1;});ccDoEff(E);","X.M.forEach(function(q){if(!Q.va.mg[q[0]])return;X.V.use[q[0]]=1;if(dr===12){G.log.push(X.V.lbl+' の '+q[1]+' が故障(原 DR12)'+(q[0]==='cmg'?'':'。印は手で'));if(q[0]==='cmg'){nmStOf(X.V.e).cmg=1;try{saveState();}catch(e){}}}});ccDoEff(E);")
# 同期・捕虜
rep("L.length?'逃げられず Melee。","!L.length&&(G.out||[]).some(function(x){return x.esc;})?'離れた捕虜の行き先を選んでください':L.length?'逃げられず Melee。")
rep("p:s.p,q:s.q};}","p:s.p,q:s.q,m:s.m};}"); rep("['c','v','p','q'].forEach","['c','v','p','q','m'].forEach")
rep("una:1,us:r.us,esc:r.id,","una:1,us:r.us,esc:r.id,mel:r.mel,")
rep("window.MF_PW={phn:att,","/* 逃げる捕虜が撤退・浸透で離れた(A20.55): 自由になる */\nfunction escOut(x,n){var r=P()[x.esc];if(!r||r.s!=='pris')return;delete r.es;if(!n){gone(r);done();return;}r.h=[n.bd,n.col,n.row,n.lv||0];r.mel=0;free(r);r.pl=1;if(!place(r,x.una&&x.kind!=='smc'?null:{kind:x.kind,label:x.lbl}))r.pl=0;touch(r);done();}\nwindow.MF_PW={escOut:escOut,phn:att,")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.590"',r'\1"ASLFULL-v0.591"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.591"' in s
open(p,'w',encoding='utf-8').write(s)
