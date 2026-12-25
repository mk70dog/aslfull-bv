/* ---------- v591(sample-ui56): 撤退(A11.2・A11.21)・浸透(A11.22)・不意打ちの撤退(A11.41) ----------
 * x.wd=撤退を宣言(攻撃しない、−2 と 立つ味方ごと +1 がその部隊だけに)。x.hit=この白兵戦で損耗した(撤退できない)。x.inf={o 順番,k 攻撃}=浸透。
 * 離れた部隊は G.A/G.D から G.out へ移し、行き先を地図で選ぶ(MF_WD)。混戦の印は S_LOS.vcCtl.m['盤:列:行:階'](勝利条件の記録と同じ同期)。作り方 dev/a2_build56.py */
var MF_WD=null;
function wdKey(h){return h.bd+':'+h.col+':'+h.row+':'+(h.lv||0);}
function wdM(){try{var a=MF_VC.st();return a.m||(a.m={});}catch(e){return {};}}
function wdG(h){var o={};['f','e'].forEach(function(s){lkGrps(h,s).forEach(function(e){var n=nmGeList(e.grp).nat;(o[n]=o[n]||[]).push(String(e.grp).replace(/^相手/,''));});});return o;}
/* 前の白兵戦フェイズから続く混戦か: 印があり、両軍に前からいる部隊が残っている */
function wdMel(h){var r=wdM()[wdKey(h)];if(!r||!r.on)return false;var g=wdG(h),sd={},any=false;Object.keys(r.g||{}).forEach(function(n){if((g[n]||[]).some(function(x){return r.g[n].indexOf(x)>=0;}))sd[nmSuSide(n)]=1;});any=sd.f&&sd.e||(r.v&&(sd.f||sd.e)&&lkVehs(h,'f').concat(lkVehs(h,'e')).length>0);return !!any&&r.t!==wdT();}
function wdT(){return S.turn?S.turn.cur+'/'+S.turn.half:'';}
function wdSet(h,on,v){var m=wdM(),k=wdKey(h);if(!on&&!(m[k]&&m[k].on))return;m[k]={on:on?1:0,g:on?wdG(h):{},v:v?1:0,t:wdT(),at:Date.now()};try{saveState();}catch(e){}}
function wdGuard(x){return !!x.gd;}
/* 撤退を宣言できるか(A11.2): 混戦だけ。PIN・狂乱・壊乱は不可。最初の攻撃の前だけ */
function wdOpen(){var G=CCG;return !!G.amb.mel&&!G.applied&&!G.mph&&!(G.log||[]).length;}
function wdWhy(x){if(x.pin)return 'PIN は撤退できません(A11.2)';if(x.bsk)return '狂乱は撤退できません(A11.2)';if(x.dis)return '壊乱は撤退できません(A11.2)';return '';}
/* 混戦の混乱した部隊は撤退しなければならない(護衛・壊乱を除く、A11.16) */
function wdInit(){var G=CCG;G.A.concat(G.D).forEach(function(x){x.wd=false;x.hit=false;x.inf=null;x.brk0=x.brk;if(G.amb.mel&&x.brk&&!wdGuard(x)&&!wdWhy(x))x.wd=true;});G.mel0=!!G.amb.mel;}
window.mfCcWd=function(pid){var x=ccU(pid);if(!x||!wdOpen()||x.gone)return;if(!x.wd){var w=wdWhy(x);if(w){btToast(w);return;}x.wd=true;}else{if(x.brk&&!wdGuard(x)){btToast('混乱した部隊は撤退しなければなりません(A11.16)');return;}x.wd=false;}ccResetAtk();ryDraw();};
window.mfCcMel=function(v){var G=CCG;G.amb=v?{on:false,mel:true,A:G.amb.A,D:G.amb.D}:{on:false,A:G.amb.A,D:G.amb.D};wdInit();ccResetAtk();ryDraw();};
function wdStay(x){var s=x.side;return ccSide(s).filter(function(y){return !y.gone&&!y.wd;}).length;}
/* 目標ごとに違う修正は、その目標だけに付けて 1 つの DR から別々に見る(A.5): CX −1(A4.51)・混乱 −2(A11.16)・撤退 −2 と 立つ味方 1 つごとに +1(A11.2) */
function ccDel(x){return (x.brk?-2:0)+(x.cx?-1:0)+(x.wd?-2+wdStay(x):0);}
function ccUni(D){return D.every(function(x){return ccDel(x)===ccDel(D[0]);});}
function ccDelT(x){return [x.brk?'混乱 −2':'',x.cx?'CX −1':'',x.wd?'撤退 −2'+(wdStay(x)?'・残る味方 +'+wdStay(x):''):''].filter(Boolean).join('・');}
function ccMix(Z,R){if(!R||ccUni(Z.D))return null;var C=[];Z.D.forEach(function(x){var d=ccDel(x),c=C.filter(function(q){return q.d===d;})[0];if(!c)C.push(c={d:d,u:[],mod:R.mod+d,t:ccDelT(x)||'修正なし'});c.u.push(x);});C.forEach(function(c){c.st=c.mod<R.elim?'elim':c.mod===R.elim?'cas':'miss';});return C;}
/* ---- 浸透 ---- */
function infFirst(){var G=CCG;return !G.lk||!window.MF_PW||!MF_PW.phn||nmSuSide(MF_PW.phn())===G.lk.sd?'A':'D';}
function infOrd(s,k){return (s===infFirst()?0:100)+Math.max(0,(CCG.atk[s]||[]).indexOf(k));}
function infSim(){var G=CCG;return !G.sq&&!ccSeqSides();}
/* この攻撃より前に離れた部隊は、攻撃もされず攻撃もしない */
function infPre(s,k,x){return !!x.inf&&infSim()&&x.inf.o<infOrd(s,k);}
function infOk(x){return !x.gone&&!x.pin&&!x.bsk&&!x.dis&&!x.needWound;}
function infL(s,k){return (k.dr===2?k.a:k.dr===12?k.t:[]).map(ccU).filter(function(x){return x&&infOk(x);});}
window.mfCcInf=function(s,j,pid){var k=CCG.atk[s][j],x=ccU(pid);if(!k||!x)return;x.inf=x.inf?null:{o:infOrd(s,k),k:k};ryDraw();};
function wdInfHTML(s,j,k){if(CCG.mph||k.dr!==2&&k.dr!==12)return '';var L=infL(s,k);if(!L.length)return '';return it('浸透(A11.22)',(k.dr===2?'原 DR2 を出した部隊':'原 DR12 で攻撃された部隊')+'は、すぐに白兵戦を離れてもよい。'+(infSim()?'まだ攻撃していなければ攻撃もできない':''),L.map(function(x){return bt(!!x.inf,(x.inf?'✓ 離れる: ':'')+esc(x.lbl),"mfCcInf('"+s+"',"+j+","+x.pid+")");}).join(''),'ij2W');}
function infClr(k){CCG.A.concat(CCG.D).forEach(function(x){if(x.inf&&x.inf.k===k)x.inf=null;});}
/* 離れた部隊を白兵戦から外す */
function ccOut(f,why){var G=CCG,R=[];G.out=G.out||[];['A','D'].forEach(function(s){var L=ccSide(s),K=[];L.forEach(function(x){if(!x.gone&&f(x)){x.why=why;x.outS=s;G.out.push(x);R.push(x);['a','t'].forEach(function(r){['A','D'].forEach(function(z){(G.atk[z]||[]).forEach(function(k){var i=k[r].indexOf(x.pid);if(i>=0&&!k.R)k[r].splice(i,1);});});});}else K.push(x);});if(s==='A')G.A=K;else G.D=K;});if(R.length)G.log.push(why+': '+R.map(function(x){return x.lbl;}).join('・')+' が離れた');return R;}
function ccOutInf(){return ccOut(function(x){return !!x.inf;},'浸透(A11.22)');}
/* 不意打ちに成功した側(A11.41): 解決の前に離れるか、全部終わってから離れる */
function ambOk(s){var G=CCG;return ccAmbFor(s)==='success'&&!G.amb.mel;}
window.mfCcAmbWd=function(pid){var x=ccU(pid),G=CCG;if(!x||!ambOk(x.side))return;var w=wdWhy(x);if(w){btToast(w.replace('A11.2','A11.41'));return;}if(!G.applied&&(G.log||[]).length&&!G.sq&&!G.done1)return;ccOut(function(y){return y===x;},'不意打ちの撤退(A11.41)');if(!G.applied){if(!ccSide('A').some(function(y){return !y.gone;})&&!(G.sq&&sqVs('A').length)||!ccSide('D').some(function(y){return !y.gone;})&&!(G.sq&&sqVs('D').length)){G.atk={A:[],D:[]};ccFin(G);return;}ccResetAtk();}else wdEndMel();ryDraw();};
function ambWdHTML(s){return it('不意打ちの撤退(A11.41)','成功した側は、'+(CCG.applied?'混戦になる前に離れてもよい':'白兵戦の前に離れてもよい(全部の攻撃が終わってからでもよい)'),ccSide(s).filter(function(x){return !x.gone&&!wdWhy(x);}).map(function(x){return bt(false,esc(x.lbl)+' が離れる',"mfCcAmbWd("+x.pid+")");}).join('')||'離れられる部隊がない','ij2W');}
/* ---- 終わり: 撤退の成功・失敗、混乱の除去(A11.16)、混戦の印 ---- */
function wdFoe(s){var o=ccOp(s);return ccSide(o).some(function(x){return !x.gone;})||!!(CCG.sq&&sqVs(o).length);}
function wdFin(){var G=CCG;ccOutInf();G.A.concat(G.D).forEach(function(x){if(x.wd&&!x.gone&&(x.hit||x.needWound)){x.wd=false;x.log.push('損耗したので撤退できない(A11.2)');}});ccOut(function(x){return x.wd;},'撤退(A11.2)');wdFail();}
function wdFail(){var G=CCG;if(!G.mel0)return;G.A.concat(G.D).forEach(function(x){if(x.gone||x.needWound||!x.brk||!x.brk0||x.dis||wdGuard(x)||!wdFoe(x.side))return;x.gone=true;x.log.push('混戦から離れられず除去(Failure to Rout、A11.16)');G.log.push(x.lbl+': 混乱したまま混戦から離れられず除去(A11.16)');});}
function wdEndMel(){var G=CCG;if(!G.lk||G.mph)return;var a=G.A.some(function(x){return !x.gone;}),d=G.D.some(function(x){return !x.gone;}),v=!!(G.sq&&(a&&sqVs('D').length||d&&sqVs('A').length));setTimeout(function(){try{wdSet(G.lk.h,a&&d||v,v);}catch(e){console.log('wdMel',e);}},0);}
/* ---- 行き先 ---- */
function wdGo(){return (CCG&&CCG.out||[]).filter(function(x){return !x.to&&!x.gone&&(x.lk||x.esc);});}
function outHTML(){var G=CCG,L=wdGo(),h='';if(!(G.out||[]).length)return '';h+=hd2('離れる部隊','隣の、入れる Location へ。既知の敵がいる所は不可(A11.21)');
  if(L.length){['A','D'].forEach(function(s){var S1=L.filter(function(x){return x.outS===s;});if(!S1.length)return;h+=it(ccNm(s),G.lk?'行き先を地図で選ぶ':'カウンターは手で動かす',G.lk?S1.map(function(x){return bt(false,esc(x.lbl)+' →',"mfWdGo(["+x.pid+"])");}).join('')+(S1.length>1?bt(true,'まとめて →',"mfWdGo(["+S1.map(function(x){return x.pid;}).join()+"])"):''):S1.map(function(x){return esc(x.lbl);}).join('・'),'ij2W');});}
  var D=G.out.filter(function(x){return x.to||x.gone;});if(D.length)h+='<div class="rmNote">'+D.map(function(x){return esc(x.lbl)+(x.gone?': 除去':' → '+esc(x.to));}).join('・')+'</div>';return h;}
window.mfWdGo=function(P){var U=P.map(ccU).filter(function(x){return x&&!x.to&&!x.gone;});if(!U.length)return;var h=CCG.lk.h,nb=window.MF_FL?MF_FL.advNb(advNb(h),h):advNb(h),sd=U[0].outS==='A'?CCG.lk.sd:lkOpp(CCG.lk.sd);nb=nb.filter(function(n){n.lv=n.lv!=null?n.lv:h.lv||0;return wdSt(n,sd).k!=='known';});MF_WD={U:U,h:h,sd:sd,nb:nb,cx:false};RY.open=false;ryDraw();try{if(S.tab!=='los')NAVTAB('los');}catch(e){}rtDraw();wdBar();};
/* 行き先の敵: known=既知の敵(入れない)・conc=「?」・none */
function wdSt(n,sd){var od=lkOpp(sd),E=[];try{E=nmAllAt({boardId:n.bd,col:n.col,row:n.row},od).filter(function(e){return !e.hip&&(!window.MF_FL||e.veh||MF_FL.of(e)===(n.lv||0));});}catch(e){}var kn=false,cc=[],hid=false;E.forEach(function(e){if(e.veh||e.gun){if(e.conc)cc.push(e);else kn=true;return;}var L=nmGeList(e.grp).items||[];L.forEach(function(x){if(x.msk){hid=true;cc.push(e);}else if(x.conc||x.dmy)cc.push(e);else kn=true;});});return kn?{k:'known'}:cc.length?{k:'conc',hid:hid,E:cc}:{k:'none'};}
function wdBar(){var b=document.getElementById('mfAdvB');if(!MF_WD){if(b&&!MF_ADV)b.remove();return;}if(!b){b=document.createElement('div');b.id='mfAdvB';b.onclick=function(e){e.stopPropagation();};document.body.appendChild(b);}var M=MF_WD;
  b.innerHTML='<div class="rtRow"><b style="flex:1;color:#ffd24a">'+esc(M.U[0].why)+': '+M.U.map(function(x){return esc(x.lbl);}).join('・')+' の行き先をタップ</b><button class="umB'+(M.cx?' umOn':'')+'" onclick="event.stopPropagation();MF_WDcx()">CX になる</button><button class="umB" onclick="event.stopPropagation();mfWdNo()">行ける所がない</button><button class="umB" onclick="event.stopPropagation();mfWdX()">あとで</button></div><div style="font-size:12px;color:#8899aa;line-height:1.5">突撃と同じ条件で入れる隣の Location(A11.21)。入る MF が 4 以上か全部なら CX になる(もう CX なら入れない、A4.72)。持てるのは IPC まで</div>'+(window.MF_FL?wdFl(M):'');}
function wdFl(M){return MF_FL.advB({h:M.h,U:M.U}).replace(/mfAdvFl\(/g,'mfWdFl(');}
window.MF_WDcx=function(){MF_WD.cx=!MF_WD.cx;wdBar();};
function wdBack(){MF_WD=null;var b=document.getElementById('mfAdvB');if(b)b.remove();rtDraw();RY.open=true;RY.mode='cc';ryDraw();}
window.mfWdX=function(){wdBack();};
window.mfWdNo=function(){var M=MF_WD;if(!M)return;M.U.forEach(function(x){if(x.brk){x.gone=true;x.log.push('行ける所がなく除去(A11.16)');}else{x.to='残る(混戦のまま)';x.stay=1;var s=x.outS;CCG[s==='A'?'A':'D'].push(x);CCG.out=CCG.out.filter(function(y){return y!==x;});}});wdBack();wdEndMel();};
window.mfWdFl=function(v){var M=MF_WD;if(M)wdTap({boardId:M.h.bd,col:M.h.col,row:M.h.row,lv:v});};
function wdTap(H){var M=MF_WD,n={bd:String(H.boardId),col:H.col,row:H.row,lv:H.lv!=null?H.lv:(M.h.lv||0)};if(H.lv==null&&!M.nb.some(function(q){return rtKey(q)===rtKey(n);})){btToast('緑のヘクスをタップしてください。既知の敵がいる所には入れません(A11.21)');return;}
  var z=wdSt(n,M.sd);if(z.k==='known'){btToast('既知の敵がいる所には入れません(A11.21)');return;}if(M.cx&&M.U.some(function(x){return x.cx;})){btToast('もう CX なので、CX になる所には入れません(A4.72)');return;}
  try{nmBkSnap('撤退');}catch(e){}var nm=rtNm(n),msg=nm,real=[];
  if(z.k==='conc'&&!z.hid){z.E.forEach(function(e){if(e.veh||e.gun){real.push({e:e,x:e});return;}(nmGeList(e.grp).items||[]).forEach(function(x){if(!x.dmy&&real.every(function(q){return q.x!==x;}))real.push({e:e,x:x});});});}
  if(real.length){var q=real[Math.floor(Math.random()*real.length)];q.x.conc=false;if(q.e.grp)nmGeSync(q.e.grp);M.U.forEach(function(x){x.gone=true;x.log.push('隠蔽した敵のいる '+nm+' に入って除去(A11.21)');if(x.esc)MF_PW.escOut(x,null);});btToast(nm+' に隠蔽した敵: 離れた部隊は除去。無作為に選んだ敵の 1 つが「?」を失いました(A11.21)');try{saveState();}catch(e){}wdBack();return;}
  var opn=false;try{opn=!!ASLFULL_RT_API.open(n);}catch(e){}M.U.forEach(function(x){if(M.cx)x.cx=true;if(x.conc&&opn){x.conc=false;msg+='　開豁地なので「?」を失う(A12.14)';}x.to=nm;x.pin=false;});
  var L=M.U.filter(function(x){return x.lk;});lkSync(CCG,L);lkMove(L,n,M.sd);M.U.forEach(function(x){if(x.esc)MF_PW.escOut(x,n);});
  if(z.hid)msg+='　「?」がダミーでなければ、離れた部隊は除去(A11.21)。相手に確かめてください';btToast(M.U[0].why+': '+msg);try{saveState();}catch(e){}wdBack();wdEndMel();}
(function(){var C0=window.LosMapClick;window.LosMapClick=function(ev){if(MF_WD){var H=null;try{H=losHexAtClient(ev.clientX,ev.clientY);}catch(e){}if(H)wdTap(H);return;}return C0.apply(this,arguments);};
  var W0=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=W0.apply(this,arguments);if(MF_WD)try{MF_WD.nb.forEach(function(n){h+=rtPoly(n,dl,'fill="rgba(80,210,110,0.30)" stroke="#5fe08a" stroke-width="4"');});}catch(e){}return h;};})();
window.MF_WDT={tap:function(n){wdTap({boardId:n.bd,col:n.col,row:n.row,lv:n.lv});},g:function(){return MF_WD;},mel:wdMel,m:wdM};
window.ccG_t=ccGroups;window.mfCcFin_t=function(){ccFin(CCG);};
