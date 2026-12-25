import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
# ---- 部隊を読む: 非武装(una)・護衛(gd)。白兵戦だけ ----
rep("function lkUnits(h,sd,id0){","function lkUnits(h,sd,id0,una){")
rep("if(x.kind!=='mmc'&&x.kind!=='smc')return;\n  var u={pid:++id,","if(una&&x.kind==='una'){var q=window.MF_PW?MF_PW.unaU(x,x.nat||d.nat):null;if(q){q.pid=++id;q.lk={g:e.grp,pid:x.pid,h:h,sd:sd};q._s=lkSig(q);U.push(q);}return;}if(x.kind!=='mmc'&&x.kind!=='smc')return;\n  var u={pid:++id,")
rep("u._s=lkSig(u);U.push(u);});});return U;}","u._s=lkSig(u);if(una&&window.MF_PW){u.gd=MF_PW.load({g:String(e.grp).replace(/^相手/,''),x:x,n:u.nat});u.gk=String(e.grp).replace(/^相手/,'')+'/'+x.pid;}U.push(u);});});return U;}")
rep("!!u.fan,!!u.dis].join('|')","!!u.fan,!!u.dis,!!u.una].join('|')")
rep("if(window.MF_VCK)MF_VCK(u.nat,u.lk.sd,q.x.label,null,u.kind);","if(window.MF_VCK)MF_VCK(u.nat,u.lk.sd,q.x.kind==='una'?u.lbl:q.x.label,null,u.kind);if(q.x.kind==='una'&&window.MF_PW)MF_PW.unaEnd(q.x);")
rep("    var x=q.x;if(window.MF_VCK&&u.kind==='mmc'","    var x=q.x;if(x.kind==='una'){if(u.una){MF_PW.unaCas(x,u);x.pinned=!!u.pin;x.wounded=!!u.wnd;x.cx=!!u.cx;return;}MF_PW.unaEnd(x,1);x.kind=u.kind;x.label=u.lbl;delete x.us;delete x.vp;delete x.rec;}if(window.MF_VCK&&u.kind==='mmc'")
rep("return (u&&u.hs)||/\\(HS\\)/.test(l)?1:2;}","return (u&&u.hs)||/\\(HS\\)|^非武装 HS/.test(l)?1:2;}")
rep("else{A=lkUnits(h,sd,0);D=kind==='inf'?lkUnits(h,od,100):[];}","else{A=lkUnits(h,sd,0,kind==='inf');D=kind==='inf'?lkUnits(h,od,100,1):[];if(kind==='inf'&&o&&o.eh)A=A.filter(function(u){return u.lk.g===o.eh.grp;});if(o&&o.esc)A=o.esc.concat(A);if(kind==='inf'&&!D.length)return;}")
rep("function lkCC(h,sd,kind){","window.MF_LKCC=function(h,sd,o){lkCC(h,sd,'inf',o);};\nfunction lkCC(h,sd,kind,o){")
rep("CCG.lkU={A:A,D:D};","CCG.lkU={A:A,D:D};if(o&&o.esc)CCG.pr=1;if(o&&o.eh)CCG.mph=1;")
# ---- 値 ----
rep("function ccFP(x){if(x.kind==='smc')return 1;","function ccFP(x){if(x.una||x.kind==='smc')return 1;")
rep("function ccMor(x){","function ccMor(x){if(x.una)return MF_PW.mor(x);")
rep("A.forEach(function(x){var f=ccFP(x);if(x.pin)","var gdN=0;A.forEach(function(x){var f=ccFP(x);if(x.gd&&D.some(function(y){return !y.esc;})){f/=2;gdN++;}if(x.pin)")
rep("if(c.cc_cx)p.push('CX +1');","if(gdN)p.push('護衛は FP 半分(A20.52)');if(c.cc_cx)p.push('CX +1');")
# ---- 攻撃できるか(捕虜が先 A11.33・移動中の攻撃 A20.54) ----
rep("function ccSeqSides(){var r=","function ccCan(s,x){var G=CCG;if(x.gone||x.brk)return false;if(G.mph&&s==='D'&&x.mpA)return false;if(G.pr&&s==='A')return G.done1?!x.esc:!!x.esc;return true;}\nfunction ccAnyAtk(){return ['A','D'].some(function(s){return ccSide(s).some(function(x){return ccCan(s,x);})&&ccSide(ccOp(s)).some(function(x){return !x.gone;});});}\nfunction ccSeqSides(){if(CCG.pr)return CCG.done1?null:['A','D'];var r=")
rep("var a=ccSide(s).filter(function(x){return !x.gone&&!x.brk;}).map(function(x){return x.pid;});if(a.length&&ccSide(ccOp(s))","var a=ccSide(s).filter(function(x){return ccCan(s,x);}).map(function(x){return x.pid;});if(a.length&&ccSide(ccOp(s))")
rep("var a=ccSide(s).filter(function(x){return !x.gone&&!x.brk;}).map(function(x){return x.pid;}),t=","if(CCG.pr&&!CCG.done1&&s==='D')return;var a=ccSide(s).filter(function(x){return ccCan(s,x);}).map(function(x){return x.pid;}),t=")
rep("if(role==='a'){ids=ids.filter(function(i){return !ccU(i).brk;});","if(role==='a'){ids=ids.filter(function(i){return ccCan(s,ccU(i));});")
rep("var k=CCG.atk[s][j];if(!k||!ccCalc(s,k))return;k.dr=","var k=CCG.atk[s][j];if(!k||!ccCalc(s,k))return;var why=window.MF_PW?MF_PW.escWhy(CCG,s,j):'';if(why){btToast(why);return;}k.dr=")
rep("brk=role==='a'&&g.every(function(x){return x.brk;});","brk=role==='a'&&g.every(function(x){return x.brk;}),no=role==='a'&&!brk&&!G.applied&&!g.some(function(x){return ccCan(side,x);});if(no&&!on)return '';")
rep("function ccChip(x){var src=uSrc(x.nat,x.lbl);","function ccChip(x){var src=x.una&&x.kind!=='smc'?MF_PW.pic(x.lbl):uSrc(x.nat,x.lbl);")
rep("+'<b>'+esc(x.lbl)+'</b></span>';}","+'<b>'+(x.una&&x.kind==='smc'?'非武装 ':'')+esc(x.lbl)+'</b></span>';}")
rep("function ccUnitRow(x){var src=uSrc(x.nat,x.lbl),","function ccUnitRow(x){var src=x.una&&x.kind!=='smc'?MF_PW.pic(x.lbl):uSrc(x.nat,x.lbl),")
rep("'<span class=\"rmTx\"><span class=\"rmT\">'+esc(x.lbl)+' <small>FP'+ccFP(x)+(x.kind==='smc'?' 指揮'+sg(mgCmd(x)):'')+'</small> '+st","'<span class=\"rmTx\"><span class=\"rmT\">'+(x.una&&x.kind==='smc'?'非武装 ':'')+esc(x.lbl)+' <small>FP'+(x.una?'(1)':ccFP(x))+(x.kind==='smc'?' 指揮'+sg(mgCmd(x)):'')+'</small> '+(x.esc?'<small style=\"color:#ffd24a\">捕虜(逃げる)</small> ':'')+(x.gd&&!x.gone?'<small style=\"color:#ffd24a\">護衛 捕虜 '+x.gd+'</small> ':'')+st")
rep("+tg('pin','PIN')+tg('cx','CX')+tg('brk','混乱')+tg('conc','隠蔽')+(isHr(x)?'':tg('bsk','狂乱'))","+(x.esc?'':tg('pin','PIN'))+tg('cx','CX')+(x.una?'':tg('brk','混乱')+tg('conc','隠蔽'))+(isHr(x)||x.una?'':tg('bsk','狂乱'))")
rep("tg('wnd','負傷')+(isHr(x)?'':tg('hro','英雄'))","tg('wnd','負傷')+(isHr(x)||x.una?'':tg('hro','英雄'))")
# ---- 結果 ----
rep("var to=(CASUAL_MAP[x.nat]||{})[x.lbl];x.log.push((e.cap?","var to=x.una?(x.us>2?'非武装 HS':null):(CASUAL_MAP[x.nat]||{})[x.lbl];if(x.una&&to)x.us=2;x.log.push((e.cap?")
rep("if(window.MF_PWCC)MF_PWCC(e,G,false);G.done1=true;var s2=sq[1];","if(window.MF_PWCC)MF_PWCC(e,G,false);if(window.MF_PW)MF_PW.ccAfter(G);G.done1=true;if(!ccAnyAtk()){ccFin(G);return;}if(G.pr){ccReset2(G);ryDraw();return;}var s2=sq[1];")
rep("ccBskEnd();G.applied=true;try{saveState();}catch(e){}ryDraw();if(window.MF_PWCC2)MF_PWCC2(G);};","ccFin(G);};")
rep("window.mfCcApply=function(){","function ccReset2(G){['A','D'].forEach(function(s){G.atk[s]=ccSide(s).some(function(x){return ccCan(s,x);})?[{a:[],t:[],dr:0,cr:null,o:{}}]:[];});}\nfunction ccFin(G){ccBskEnd();G.applied=true;if(window.MF_PW)MF_PW.ccAfter(G);try{saveState();}catch(e){}ryDraw();if(window.MF_PW)MF_PW.ccEnd(G);if(window.MF_PWCC2)MF_PWCC2(G);}\nwindow.mfCcApply=function(){")
rep("x.log.push('負傷判定 dr'+w+': 除去');}ccBskEnd();ryDraw();};","x.log.push('負傷判定 dr'+w+': 除去');}ccBskEnd();if(window.MF_PW)MF_PW.ccAfter(CCG);ryDraw();if(CCG.applied&&window.MF_PW)MF_PW.ccEnd(CCG);};")
rep("&&sides.some(function(s){return G.atk[s].some(function(k){return k.dr;});});","&&(G.done1||sides.some(function(s){return G.atk[s].some(function(k){return k.dr;});}));")
rep("var lab=sq?(G.done1?'後攻の結果を反映':'先攻の結果を反映 → 後攻の攻撃へ'):'結果を反映(同時)';","var lab=sq?(G.done1?'後攻の結果を反映':G.pr?'捕虜の結果を反映 → 相手の攻撃へ':'先攻の結果を反映 → 後攻の攻撃へ'):'結果を反映(同時)';if(G.done1&&ready&&!sides.some(function(s){return G.atk[s].some(function(k){return k.dr;});}))lab='攻撃しないで終える';")
rep("  if(!G.applied)h+=ccAmbHTML();\n","  if(!G.applied)h+=G.pr?it('<b class=\"mgNo\">①</b> 捕虜が逃げる(A20.55)','捕虜は自分の白兵戦の攻撃を全部先に解決する(A11.33)。護衛を除去するまで、護衛を目標に入れる',''):G.mph?it('<b class=\"mgNo\">①</b> 移動中の攻撃(A20.54)','入ったらすぐに白兵戦。同時に解決し、非武装も FP(1) で反撃する(A11.1)。除去か捕獲ができなければ Melee になり、もう動けない',''):ccAmbHTML();\n")
rep("(a&&d?bt(false,'次の CCPh(混戦を続ける)',\"mfCcNext()\"):'')+bt(false,'車両との白兵戦へ',\"ccToVeh()\")","(a&&d&&!G.pr&&!G.mph?bt(false,'次の CCPh(混戦を続ける)',\"mfCcNext()\"):'')+(G.pr||G.mph?'':bt(false,'車両との白兵戦へ',\"ccToVeh()\"))")
rep("  var L=sq?[['① 不意打ち','林・建物への突撃'],","  var L=G.pr?[['① 捕虜の攻撃','全部先に(A11.33)'],['② 相手の攻撃','生き残り・ほかの部隊'],['③ 結果を反映','']]:G.mph?[['① 移動中の攻撃','A20.54'],['② 攻撃の指定と DR','攻撃ごと'],['③ 結果を反映','']]:sq?[['① 不意打ち','林・建物への突撃'],")
rep("  st=sq?(G.applied?4:","  st=G.pr?(G.applied?3:G.done1?2:1):sq?(G.applied?4:")
rep("  if(sq&&!first&&!G.done1)return h+'<div class=\"rmNote\">先攻の","  if(G.mph&&s==='D'&&!G.applied&&!ccSide(s).some(function(x){return ccCan(s,x);}))return h+'<div class=\"rmNote\">この移動フェイズにもう攻撃したので、反撃できません</div></div>';\n  if(G.pr&&G.done1&&s==='A'&&!G.A.some(function(x){return !x.esc;}))return h+'<div class=\"rmNote\">捕虜の攻撃は解決済み</div></div>';\n  if(sq&&!first&&!G.done1)return h+'<div class=\"rmNote\">先攻の")
# ---- メニュー・移動・突撃 ----
rep("its=(d.items||[]).filter(function(x){return x.kind==='mmc'||x.kind==='smc';}),L=[],od=lkOpp(sd);if(!its.length)return L;","its=(d.items||[]).filter(function(x){return x.kind==='mmc'||x.kind==='smc';}),L=[],od=lkOpp(sd);if(!its.length){if((d.items||[]).some(function(x){return x.kind==='una';})){if(lkGrps(h,od).length)L.push(['fire','白兵戦','非武装は FP(1)、歩兵が相手の白兵戦だけ(A20.5)','cc']);else L.push(['route','突撃(前進)','APh に隣のヘクスへ。既知の敵のいるヘクスには入れない(A20.54)','adv']);}return L.map(function(q){return {ic:q[0],t:q[1],s:q[2],f:\"mfUj('\"+q[3]+\"',\"+k+\")\"};});}")
rep("btToast('隣のヘクスをタップしてください');return;}\n","btToast('隣のヘクスをタップしてください');return;}\n  if(window.MF_PW&&MF_PW.unaNo(M.eh,M.sd,n)){btToast('非武装の部隊は、既知の敵のいるヘクスに入れません(A20.54)');return;}\n")
rep("  if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}catch(e){console.log('encBar',e);}","  if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}catch(e){console.log('encBar',e);}\n  if(window.MF_PW)try{ext=MF_PW.bar(M,rh,B)+ext;}catch(e){console.log('pwBar',e);}")
rep("window.mfMvEnd=function(){var M=MF_MV;if(!M)return;if(M.test){mfMvCancel();return;}","window.mfMvEnd=function(){var M=MF_MV;if(!M)return;if(M.test){mfMvCancel();return;}if(window.MF_PW&&!M.veh){mvSync();if(MF_PW.unaNo(M.eh,M.sd)){btToast('非武装の部隊は、既知の敵のいるヘクスに入れません(A20.54)。1 ヘクス取り消してください');return;}}")
# ---- 捕虜のモジュール ----
a=s.index('<script id="mfPwUi">');b=s.index('</script>',a);x=s[a:b]
def r2(q,w,n=1):
    global x
    assert x.count(q)==n,(q[:120],x.count(q)); x=x.replace(q,w)
r2("var e=q[0],x=una(e)[0]","var e=q[0],x=una(e)[0]")
# 記録: 非武装の部隊をまた捕まえた・逃げる捕虜をまた捕まえた
r2("G.pw=(G.pw||[]).concat(CP.map(function(e){var x=e.x;return mkRec(","CP=CP.filter(function(e){return !recap(e);});if(!CP.length)return;G.pw=(G.pw||[]).concat(CP.map(function(e){var x=e.x;if(x.una){var hs=/HS/.test(e.cp.l),sm=x.kind==='smc';return {n:x.nat,ty:sm?'smc':hs?'hs':'sq',l:x.lbl0||x.lbl,us:sm?1:hs?2:3,vp:MF_VC.uv(e.cp.l,x.kind,x.nat),c:x.side==='A'?G.dNat:G.aNat,h:hA(h)};}return mkRec(")
r2("CP.forEach(function(e){var x=e.x,g=x.kind==='smc'?null:green(x.nat,isHs(x.nat,e.cp.l)?'hs':'sq');x.gone=false;if(g)x.lbl=g;","CP.forEach(function(e){var x=e.x,g=x.kind==='smc'?null:green(x.nat,/^非武装 HS/.test(e.cp.l)||isHs(x.nat,e.cp.l)?'hs':'sq');x.gone=false;x.una=0;if(g)x.lbl=g;")
r2("if(me)ents(sd==='f'?'e':'f').forEach(function(f){if(hk(MF_FL.hOf(f))!==hk(h)||!una(f).length||onl())return;var j=EL.push([f])-1;b+=W('非武装の敵を捕虜にする(CC で捕獲、A20.54)',\"mfPwU('cap',\"+j+\")\");});","")
# 逃げる
r2("U.sh[f[0].id]=Date.now();ask(f);}}","U.sh[f[0].id]=Date.now();ask(f);}}\n  if(ph()!=='ccph')all(function(r){return r.es&&mine(r.n);}).forEach(function(r){delete r.es;touch(r);ch=1;});")
r2("if(!M.mel&&q2&&!q2.x.broken){","if(!cEsc(r.n)){btToast(lbl(r.n)+'は、放されるまで逃げようとしません(A20.55)');return;}if(r.et===tk()){btToast('この白兵戦フェイズの NTC はもう済んでいます(A20.55)');return;}var ml=M.mel||r.mel;if(!ml&&q2&&!q2.x.broken){")
r2("d=M.mel?0:(v||","d=ml?0:(v||"); r2("r.es=M.mel?{ok:1}:{d:d,m:mo,ok:d<=mo?1:0};touch(r);","r.et=tk();r.es=ml?{ok:1}:{d:d,m:mo,ok:d<=mo?1:0};touch(r);")
r2("function defM(r){","/* イタリア・日本・枢軸小国は、放されるまで逃げない(A20.55) */\nfunction cEsc(n){return !/^(ITA|JPN|AXM|HUN|ROM|ROU|SLK|BUL|CRO)$/.test(n);}\nfunction tk(){return S.turn?S.turn.cur+'/'+S.turn.half:'';}\nfunction defM(r){")
r2("if(me&&r.n!=='ITA')h+=b('逃げる(士気 '+defM(r)+')',\"mfPwA('es','\"+r.id+\"')\");","if(me&&cEsc(r.n)&&ph()==='ccph'&&r.et!==tk())h+=b(M.mel||r.mel?'逃げる(Melee)':'逃げる(NTC 士気 '+defM(r)+')',\"mfPwA('es','\"+r.id+\"')\");if(me&&ph()==='ccph'&&r.et===tk())h+='<span class=\"cnX\">この CCPh は攻撃・NTC 済み</span>';if(me&&r.mel&&ph()==='ccph')h+=b('撤退・浸透で離れた',\"mfPwA('esr','\"+r.id+\"','free')\");")
r2("': 護衛を CC で攻撃(FP 1)</span>'+b('護衛を除去: 逃げた',\"mfPwA('esr','\"+r.id+\"','free')\",'go')+b('捕虜が除去された',\"mfPwA('esr','\"+r.id+\"','gone')\")+b('そのまま',\"mfPwA('esr','\"+r.id+\"')\")","': 護衛を攻撃できる</span>'+b('⚔ 白兵戦へ'+(all(function(z){return z.es&&z.es.ok&&z.n===r.n&&z.h.join()===r.h.join();}).length>1?'(まとめて)':''),\"mfPwEsc('\"+r.id+\"')\",'go')+b('やめる',\"mfPwA('esr','\"+r.id+\"')\")")
r2("(q.x.broken?'(混乱)':'')+' '+load(q)+'/'+q.us*5:'—')+'</div></div>'","(q.x.broken?'(混乱)':'')+' '+load(q)+'/'+q.us*5:'—')+(r.mel?'　<b style=\"color:#ff9a3d\">Melee</b>':'')+'</div></div>'")
r2("window.MF_PW={","""/* ---------- 非武装・捕虜の白兵戦(v588、A20.5・A20.52・A20.54・A20.55・A20.551) ---------- */
function gone(r){r.s='gone';delete r.es;touch(r);}
function unaU(x,n){var r=P()[x.rec],sm=x.us===1;return {kind:sm?'smc':'mmc',lbl:sm?(r&&r.l)||x.label.replace(/^非武装 /,''):x.label,nat:n,una:1,us:x.us,rec:x.rec,mpA:!!(r&&r.mp&&r.mp===tk()),brk:false,pin:!!x.pinned,wnd:!!x.wounded,cx:!!x.cx,dm:false,bsk:false,hro:false,conc:false,fan:false,dis:false,by:null,log:[]};}
function unaEnd(x,ar){var r=P()[x.rec];if(r&&r.s==='free'){gone(r);if(ar)r.ar=1;}}
function unaCas(x,u){if(u.us===x.us)return;x.us=u.us;x.vp=1;x.label=u.lbl;var r=P()[x.rec];if(r){r.us=u.us;r.ty='hs';r.vp=1;touch(r);}}
function mor(x){return x.kind==='smc'?defM({ty:'smc',l:x.lbl}):defM({n:x.nat,ty:x.us===2?'hs':'sq'});}
/* 逃げる: NTC に合格した捕虜(同じ場所・同じ国)をまとめて白兵戦へ */
window.mfPwEsc=function(id){var r0=P()[id];if(!r0||!mine(r0.n))return;if(ph()!=='ccph'){btToast('逃げるのは白兵戦フェイズだけです(A20.55)');return;}var i=50,E=all(function(r){return r.s==='pris'&&r.es&&r.es.ok&&r.n===r0.n&&r.h.join()===r0.h.join();}).map(function(r){return {pid:++i,kind:r.ty==='smc'?'smc':'mmc',lbl:r.ty==='smc'?r.l:'非武装 '+TN[r.ty],nat:r.n,una:1,us:r.us,esc:r.id,egk:r.ng?'':r.g+'/'+r.gp,brk:false,pin:false,wnd:!!r.w,cx:false,conc:false,log:[]};});if(!E.length)return;U.m=null;draw();try{nmBkSnap('捕虜の逃走');}catch(e){}MF_LKCC(hO(r0.h),nmSuSide(r0.n),{esc:E});};
/* 護衛を除去するまでは、護衛を同じ攻撃の目標に入れる(A20.55) */
function escWhy(G,s,j){if(!G.pr||s!=='A'||G.done1)return '';var k=G.atk.A[j],bad='';k.a.forEach(function(i){var x=G.A.filter(function(y){return y.pid===i;})[0];if(!x||!x.esc||!x.egk)return;var g=G.D.filter(function(y){return y.gk===x.egk;})[0];if(!g||g.gone||k.t.indexOf(g.pid)>=0)return;
  if(G.atk.A.some(function(o,q){return q!==j&&o.dr&&o.t.indexOf(g.pid)>=0&&window.MF_CCR('A',o)==='elim';}))return;bad='先に護衛('+g.lbl.replace(/\\[.*$/,'')+')を除去するか、護衛も同じ攻撃の目標に入れてください(A20.55)';});return bad;}
/* 逃げようとした捕虜をまた捕まえた: 記録はそのまま、また捕虜 */
function recap(e){var x=e.x;if(!x.esc)return false;var r=P()[x.esc];if(!r)return true;if(x.gone)x.rc=1;else{var n=JSON.parse(JSON.stringify(r));delete n.id;delete n.es;n.ty='hs';n.us=2;n.vp=1;n.mel=0;rec(n);}return true;}
/* 敵を除去・捕獲した非武装は、その場で再武装(A20.551)。逃げる捕虜の損耗を記録に写す */
function ccAfter(G){if(!G||G.kind!=='inf')return;var ch=0;['A','D'].forEach(function(s){var S1=s==='A'?G.A:G.D,S2=s==='A'?G.D:G.A;(G.re=G.re||[]);(G.atk[s]||[]).forEach(function(k){if(k.R&&k.R.st!=='miss'&&G.re.indexOf(k)<0)G.re.push(k);});
  G.re.forEach(function(k){var V=S2.filter(function(x){return k.t.indexOf(x.pid)>=0&&x.gone&&!x.una&&!x.ree;}),A=S1.filter(function(x){return k.a.indexOf(x.pid)>=0;});if(!A.length)return;V.sort(function(a,b){return sz(b)-sz(a);}).forEach(function(v){v.ree=1;var u=A.filter(function(x){return x.una&&!x.gone&&!x.needWound&&x.us<=sz(v);}).sort(function(a,b){return b.us-a.us;})[0];if(!u)return;var g=u.kind==='smc'?u.lbl:green(u.nat,u.us===2?'hs':'sq');if(!g)return;u.una=0;u.log.push('再武装: '+g.replace(/\\[.*$/,'')+'(A20.551)');u.lbl=g;});});});
  G.A.forEach(function(x){if(!x.esc)return;var r=P()[x.esc];if(!r||r.s!=='pris')return;if(r.es){delete r.es;touch(r);ch=1;}if(x.gone){if(x.rc){if(r.mel){r.mel=0;touch(r);ch=1;}}else{gone(r);ch=1;btToast(nmR(r)+' は逃げる途中で除去: VP は 2 倍になりません(A20.55)');}return;}
    if(!!r.w!==!!x.wnd){r.w=x.wnd?1:0;touch(r);ch=1;}if(x.us<r.us){r.us=x.us;r.ty='hs';r.vp=1;touch(r);ch=1;}});
  if(G.mph)(G.atk.D||[]).forEach(function(k){if(k.R)G.D.forEach(function(x){var r=k.a.indexOf(x.pid)>=0&&P()[x.rec];if(r&&r.mp!==tk()){r.mp=tk();touch(r);ch=1;}});});
  if(ch)done();}
function sz(x){return x.kind==='smc'?1:isHs(x.nat,x.lbl0||x.lbl)&&isHs(x.nat,x.lbl)?2:isHs(x.nat,x.lbl)?2:3;}
/* 白兵戦の終わり: 敵がいなくなれば逃げた。残れば Melee(次は NTC なし) */
function ccEnd(G){if(G.mph){if(G.end||G.A.concat(G.D).some(function(x){return x.needWound;}))return;G.end=1;if(!G.A.some(function(x){return !x.gone;})){btToast('入った部隊が全部いなくなりました。移動は終わりです');mfMvDrop();if(S_LOS.routeMode)LosToggleRouteMode();S_LOS.route=null;try{saveState();}catch(e){}Draw();return;}if(G.D.some(function(x){return !x.gone;})){btToast('除去・捕獲できなかったので Melee。もう動けません(A20.54)');setTimeout(function(){try{mfMvEnd();}catch(e){}},50);}else btToast('除去・捕獲したので、移動を続けられます(A20.54)');return;}
  if(!G.pr||G.end||G.A.concat(G.D).some(function(x){return x.needWound;}))return;G.end=1;var E=G.A.filter(function(x){return x.esc&&!x.gone&&(P()[x.esc]||{}).s==='pris';}),D=G.D.filter(function(x){return !x.gone;}),h=G.lk.h,k=hk({bd:h.bd,col:h.col,row:h.row,lv:h.lv||0}),n=0;
  E.forEach(function(x){var r=P()[x.esc];if(!D.length||!x.una){free(r);r.mel=0;r.pl=1;if(!place(r,x.una&&x.kind!=='smc'?null:{kind:x.kind,label:x.lbl}))r.pl=0;touch(r);n++;}});
  var L=E.filter(function(x){return P()[x.esc].s==='pris';});all(function(r){return r.s==='pris'&&r.n===G.aNat&&hk(hO(r.h))===k;}).forEach(function(r){var m=D.length&&(L.length||G.A.some(function(x){return !x.gone&&!x.esc;})||n)?1:0;if((r.mel||0)!==m){r.mel=m;touch(r);}});
  L.forEach(function(x){var r=P()[x.esc],g=G.D.filter(function(y){return y.gk===x.egk;})[0];if(g&&g.gone){r.ng=1;touch(r);}});
  btToast(n?(D.length?'再武装した部隊は、敵と Melee です':'逃げました: '+n+' ユニット。もう捕虜ではありません(A20.55)'):L.length?'逃げられず Melee。次の白兵戦フェイズは NTC なしで攻撃できます(A20.55)':'逃走は失敗');done();}
/* 移動 */
function onU(e){var L=e&&e.grp?nmGeList(e.grp).items||[]:[];return L.length>0&&L.some(function(x){return x.kind==='una';});}
function foeAt(sd,h){return ents(sd==='f'?'e':'f').filter(function(f){return hk(MF_FL.hOf(f))===hk({bd:String(h.bd),col:h.col,row:h.row,lv:h.lv||0});});}
function arm(f){return (nmGeList(f.grp).items||[]).some(function(x){return x.kind!=='una'&&!x.msk&&!x.dmy&&!x.conc;});}
function unaNo(e,sd,h){if(!run()||!onU(e))return false;return foeAt(sd,h||MF_FL.hOf(e)).some(arm);}
function bar(M,rh,B){if(!run()||M.veh||M.test||!rh||rh.length<2)return '';var h=MF_FL.hOf(M.eh);if(unaNo(M.eh,M.sd))return '<div class="mvH" style="color:#ff9a9a">非武装は、既知の敵のいるヘクスに入れない(A20.54)</div>';if(onU(M.eh))return '';var F=foeAt(M.sd,h);if(!F.length||F.some(function(f){return !una(f).length||(nmGeList(f.grp).items||[]).some(function(x){return x.kind!=='una';});}))return '';return B('⚔ 非武装の敵を攻撃','mfPwMv()',0,'すぐ白兵戦。失敗したら Melee で止まる(A20.54)');}
window.mfPwMv=function(){var M=MF_MVA();if(!M)return;MF_LKCC(MF_FL.hOf(M.eh),M.sd,{eh:M.eh});};
function pic(l){return nmVaslSrc('|'+l);}
window.MF_PW={unaU:unaU,unaEnd:unaEnd,unaCas:unaCas,mor:mor,escWhy:escWhy,ccAfter:ccAfter,ccEnd:ccEnd,unaNo:unaNo,bar:bar,pic:pic,""")
s=s[:a]+x+s[b:]
open('/home/claude/work/a2/pw_glue.html','w',encoding='utf-8').write(x+'</script>')
rep("function ccReset2(G){","window.MF_CCR=function(s,k){var R=ccRes(s,k);return R?R.st:'';};\nfunction ccReset2(G){")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.587"',r'\1"ASLFULL-v0.588"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.588"' in s
open(p,'w',encoding='utf-8').write(s)
