/* ---------- v613(sample-ui78): 後進(Reverse Movement、D2.2) ----------
   M.rv=1 後進中、M.rvx=倍率を人が選んだ時。発進する時に前進か後進かを決める。向きを切り替えるには停止 1MP と発進 1MP(D2.23)。
   後進で入れるのは後ろの面を作る 2 ヘクスだけ、進入の MP(登り・煙・壁・残骸・Bypass の 2 倍も全部)に倍率(D2.21)。VCA の変更と停止・発進は普通の MP。
   Motion で終えると st.rv=1(後進 Motion、D2.24)。次の MPh は後進のまま始まる */
function rvM(){var M=null;try{M=MF_MVA();}catch(e){}return M&&M.veh?M:null;}
function rvOn(){var M=rvM();return !!(M&&M.rv);}
function rvDef(e){var v=nmAfv(e.veh)||{};if(/^afv_psw222_/.test(e.veh)||/PSW ?222$/.test(v.lbl||''))return 3;var t=MF_VTYP(e.veh);return t==='tr'?3:t==='ac'?2:4;}
function rvMult(){var M=rvM();return M&&M.rv?M.rvx||rvDef(M.eh):1;}
function rvWhy(M){var e=M.eh,G=null;try{if(ASLFULL_IS_MOTO(e.veh))return 'オートバイは後進できません(D15.42)';}catch(x){}try{G=gnOf(e);}catch(x){}if(G||S_LOS.mfTowing)return '牽引中は後進できません(D2.2・C10.1)';return '';}
/* まだ始動の MP のほかに何も使っていないか: 前進・後進を決め直せる */
function rvFree(M){return rdLen()<2&&!(M.extra||0)&&M.orig.st.mv!=='mot';}
window.mfRvGo=function(r){var M=rvM();if(!M||(M.rv?1:0)===r&&!M.stopped)return;if(M.chk||M.atk||M.vbq){btToast('先に判定・攻撃の結果を入れてください');return;}var w=r?rvWhy(M):'';if(w){btToast(w);return;}
  if(!M.stopped&&rvFree(M)){M.rv=r;Draw();btToast(r?'後進で始動: 後ろの 2 ヘクスをタップ(D2.22)':'前進で始動');return;}
  var tot=(nmAfv(M.eh.veh)||{}).mp||0,u=MF_MVU()+(M.extra||0),n=M.stopped?1:2;if(tot&&u+n>tot+1e-9){btToast('MP が足りません(停止・発進に '+n+'MP)');return;}
  if(!M.stopped)mfVStop(1);if(!M.stopped)return;mfVStop(0);if(M.stopped)return;M.rv=r;Draw();if(!M.chk)btToast((r?'後進':'前進')+'で発進('+(n===2?'停止と発進で 2':'1')+'MP、D2.23)');};
window.mfRvX=function(x){var M=rvM();if(!M)return;M.rvx=x===rvDef(M.eh)?0:x;Draw();};
function rvBar(M,B){if(!M||!M.veh||M.vbq)return '';var h='',S=function(x){return '<button onclick="event.stopPropagation();mfRvX('+x+')" class="vSeg'+(rvMult()===x?' vOn':'')+'">×'+x+'</button>';},fr=!M.stopped&&rvFree(M),c=fr?'':M.stopped?' 1MP':' 2MP';
  if(M.rv){h+='<div class="mvH" style="color:#ffd24a">後進中(D2.2): 入れるのは後ろの 2 ヘクス</div><div class="vRow"><span class="mvH">進入の MP</span><div class="vSegs">'+S(2)+S(3)+S(4)+'</div></div><div class="mvH">全装軌 4・トラック 3・装甲車 2。カウンターの裏に REV× があればその数(D2.21)</div>'+B('▲ 前進'+(fr?'に戻す':M.stopped?'で発進':'に切り替える')+c,'mfRvGo(0)',0,fr||M.stopped?'':'停止と発進(D2.23)');}
  else if(!rvWhy(M))h+=B('▼ 後進'+(fr?'で動く':M.stopped?'で発進':'に切り替える')+c,'mfRvGo(1)',0,fr?'進入の MP ×'+rvDef(M.eh)+'(D2.21)':M.stopped?'':'停止と発進(D2.23)');return h;}
/* 「ここで止まる」: 停止の 1MP(D2.13)。残っていなければ Motion で終わるしかない(D2.4) */
function rvNeed(M){return !!M&&!M.test&&!M.stopped&&(rdLen()>1||(M.extra||0)-(M.ldx||0)>0||M.orig.st.mv==='mot');}
window.mfVEndB=function(){var M=rvM();if(!M)return;if(M.chk||M.vbq){mfVEnd(0);return;}var st=nmStOf(M.eh);if(rvNeed(M)&&!(st.imm||st.bog||st.mired||st.shock||st.uk||st.stun||st.aband||st.cbrk)){var tot=(nmAfv(M.eh.veh)||{}).mp||0,u=MF_MVU()+(M.extra||0);if(tot&&u+1>tot+1e-9){btToast('停止の 1MP が残っていないので「Motion で止まる」(D2.4)');return;}M.extra=(M.extra||0)+1;(M.exl||(M.exl=[])).push({n:rdLen(),mp:1});M.stopped=true;}mfVEnd(0);};
/* Bypass からの後進: 後ろのヘクスか、向きを 1MP 変えて、またいでいる相手のヘクス(D2.33) */
function rvBpStep(L,T){var G=bpGeo(L,L.bp,L.vca);if(G.D&&rdHere(G.D,T)||G.O&&rdHere(G.O,T))return '';return '後進で入れるのは後ろの '+bpNm(G.D)+' か、向きを 1MP 変えて '+bpNm(G.O)+' だけ(D2.33)';}
/* 後進の Bypass: 後ろの 2 ヘクスの間の辺だけ(D2.22)。CAFP は車両の前の頂点なので、進む方向の逆の端 */
function rvBpOpts(L,a){if(L.bp)return [];var A=bpNb(L,a+3),B=bpNb(L,a+4),o=[bpSt(A,B,a+3,true,0,0),bpSt(B,A,a+3,false,0,0)];return o.filter(Boolean).map(function(x){var b=x.bp;b.v=b.v===b.e?bpM6(b.e-1):b.e;x.vca=bpM6(Math.round(a-bpRot(x.T.boardId)));x.rv=1;return x;});}
(function(){var oS=window.mfVMvStart;window.mfVMvStart=function(sd,eh){var s=eh&&eh.st||{},rv=s.mv==='mot'&&s.rv?1:0,r=oS.apply(this,arguments),M=rvM(),h=S_LOS.route&&S_LOS.route.hexes;if(M&&M.eh===eh&&M.orig.st.mv==='mot'&&h&&h.length===1&&h[0].startStop){h[0].cost=0;h[0].moveCum=0;h[0].cum=1;h[0].startStop=false;S_LOS.route.totalCost=1;Draw();} /* Motion からは始動の MP なし(D2.4) */
  if(M&&M.eh===eh&&rv){M.rv=1;Draw();btToast('後進 Motion から: 後進のまま動けます。前進は停止と発進で 2MP(D2.24)');}return r;};
  var oE=window.mfVEnd;window.mfVEnd=function(mot){var M=rvM(),t=M&&M.test,rv=M&&M.rv,r=oE.apply(this,arguments);if(M&&!t&&MF_MVA()!==M&&M.eh.st){if(mot&&rv)M.eh.st.rv=1;else delete M.eh.st.rv;try{saveState();}catch(e){}Draw();}return r;};
  var oT=window.mfVTest;window.mfVTest=function(){var M=rvM();if(M)M.rv=M.orig.st.mv==='mot'&&M.orig.st.rv?1:0;return oT.apply(this,arguments);};})();
window.MF_RV={need:rvNeed,on:rvOn,mult:rvMult,bar:rvBar,def:rvDef};
