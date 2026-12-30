/* ---------- v627(sample-ui92): 命中の追加の dr(C3.6・C3.7)、複数命中(C3.8)、過積載の車両(A5.132)、一部だけ装甲の車両(D1.22) ----------
   th.subP = 原 TH DR 2 のあとの追加の dr を待っている: imp ありえない命中 / only 一番低い DR だけで命中(VTT・ATT・軽対戦車兵器) / itt 歩兵目標の CH
   th.locOv = 追加の dr・2 つ目の命中で決まった場所。作り方 dev/a2_build92.py */
var HI_PART={afv_marder2_ge:1,afv_marder3h_ge:1,afv_pzjg1_ge:1,afv_sigib_ge:1,afv_pzaii_ge:1}; /* カウンターの ★T: 後面の砲塔だけ装甲なし */
window.MF_PART=function(v,st){return !!(v&&HI_PART[v.id]&&st&&st.tgtVehFacing==='rear'&&st.rd&&st.wd&&MF_HDL(st));};
function hiG(){var isL=!!(IJ.sh&&IJ.sh.k==='latw');return {L:isL,G:isL?S.latw:S.gun,w:isL?latwData():gunData(),ve:isL?S.latw.tgtType==='vehicle':S.gun.tgtType==='ve'};}
function hiMg(q){return !!(q.w&&(q.L?q.w.mg:q.w.ordKind==='MG'));}
function hiHd(q){var x=q.G.th_result&&q.G.th_result.hdq;return q.ve&&!!x;}
(function(){var o=window.MF_HDL;window.MF_HDL=function(g){var r=g.th_result;return r&&r.locOv?r.locOv==='turret':o.apply(this,arguments);};})();
/* TH を判定したすぐ後 */
window.MF_HISUB=function(isL){var q=hiG(),th=q.G.th_result;IJ.mh=null;IJ.ov=null;if(!th||th.dr!==2||th.fizzle||th.dugInMiss||th.pfSelfHit||!(th.thNum>0))return;if(!isL&&S.gun.ife_mode)return;
  var itt=!isL&&S.gun.tgtType==='inf',k=th.modDr>th.thNum?'imp':itt?(th.isCH?'':'itt'):hiMg(q)?'':th.modDr===th.thNum?'only':'';if(!k)return;th.subP=k;th.hit=false;th.isCH=false;th.hdMiss=false;};
/* 追加の dr */
window.mfHiSub=function(v){var q=hiG(),th=q.G.th_result;if(!th||!th.subP&&!th.subK)return;var k=th.subP||th.subK,hd=hiHd(q);v=v||mfDie();th.subK=k;th.subP='';th.subDr=v;th.locOv='';th.isCH=false;th.hdMiss=false;q.G.ift_result=null;q.G.ift_rd=0;q.G.ift_wd=0;IJ.mh=null;
  if(k==='imp'){th.imp=1;th.hit=v===1||v===2||v===3&&!hd;if(v===1&&!hiMg(q))th.isCH=true;if(q.ve)th.locOv=v===2||v===1&&hd?'turret':'hull';if(v===3&&hd)th.hdMiss=true;}
  else if(k==='only'){th.hit=true;th.isCH=v===1;if(q.ve)th.locOv=hd?'turret':'hull';}
  else{th.hit=true;th.isCH=v===1||v<=th.thNum/2;}
  if(th.hit&&q.ve)MF_HILOC(q.L,th.locOv,null);try{saveState();}catch(e){}mfIjDraw();};
/* 複数命中: 15〜40mm の砲、ゾロ目、CH でない(C3.8)。軽対戦車兵器・機銃・IFE は対象外 */
function hiMh(q){var th=q.G.th_result,w=q.w;return !!(!q.L&&th&&th.hit&&!th.isCH&&!th.imp&&w&&!w.ordKind&&w.cal>=15&&w.cal<=40&&w.gsType!=='MTR'&&!S.gun.ife_mode&&q.G.rd===q.G.wd&&/^(ve|inf)$/.test(S.gun.tgtType)&&!/^(Smoke|WP)$/.test(S.gun.ammoType));}
function hiLbl(r){if(!r)return '';if(/^(TK|HETK|MGTK)$/.test(r.type))return ({KIA:'撃破',SHOCK:'ショック',POSSIBLE_SHOCK:'Possible Shock',IMMOBILIZATION:'走行不能',STUN:'スタン',NO_EFFECT:'効果なし'})[r.afv&&r.afv.result]||'効果なし';return r.type==='DUD'?'不発':String(r.result||r.res||r.raw||'効果なし');}
function hiUse(i){var q=hiG(),th=q.G.th_result,M=IJ.mh;if(!M||!M[i])return;M.use=i;var o=M[i];if(q.ve){var lc=o.loc;if(lc==='hull'&&hiHd(q)&&i==='b'){q.G.ift_result=null;M.b.miss=1;mfIjDraw();return;}th.locOv=lc;MF_HILOC(false,lc,IJ.ov&&IJ.ov.e);}q.G.ift_rd=o.r;q.G.ift_wd=o.w;MF_J2('ift');o.t=hiLbl(q.G.ift_result);mfIjDraw();}
window.mfHiMh=function(op){var q=hiG(),th=q.G.th_result;if(op==='roll'){if(!q.G.ift_result)return;IJ.mh={th:th,a:{r:q.G.ift_rd,w:q.G.ift_wd,loc:MF_HDL(q.G)?'turret':'hull',t:hiLbl(q.G.ift_result)},b:{r:mfDie(),w:mfDie(),loc:q.G.ift_rd<q.G.ift_wd?'turret':'hull'}};hiUse('b');}else hiUse(op);};
window.mfHiMhD=function(c,v){var M=IJ.mh;if(!M)return;M.b[c]=v;M.b.miss=0;hiUse('b');};
/* 過積載の車両: 外れた差が車両の数より小さい(A5.132) */
function hiOv(q){var th=q.G.th_result,b=hexOfPx(S_LOS.pxB);if(!q.ve||!th||th.hit||th.subP||th.fizzle||th.malf||th.malfunction||th.imp||!b||th.modDr==null||th.modDr<=th.thNum||IJ.terrOnly)return null;var T=rfB();if(!T)return null;
  var L=rdAll().filter(function(e){return e.veh&&!(e.st&&e.st.wk)&&String(e.boardId)===String(b.bd)&&e.col===b.col&&e.row===b.row;}),a=hexOfPx(S_LOS.pxA),same=a&&a.bd===b.bd&&a.col===b.col&&a.row===b.row,t=(wlTg()||{}).e;if(same)L=L.filter(function(e){return e.veh!==IJ.sh.id;});
  if(L.filter(function(e){return rdSd(e)===T.sd;}).length<2||th.modDr-th.thNum>=L.length||!t||!t.veh)return null;return {n:L.length,L:L.filter(function(e){return e!==t;}),d:th.modDr-th.thNum};}
window.mfHiOv=function(v){var q=hiG(),o=hiOv(q);if(!o)return;v=v||mfDie();var R={dr:v,n:o.n,th:q.G.th_result};if(v<o.n){var P=o.L.map(function(e){var z=mfDie(),m=-(VEH_SIZE_DRM[rdV(e).targetSize]||0);return {e:e,z:z,m:m,s:z+m};});if(P.length>1){var mx=Math.max.apply(null,P.map(function(p){return p.s;})),W=P.filter(function(p){return p.s===mx;});R.e=W[Math.floor(Math.random()*W.length)].e;R.tx=P.map(function(p){return (rdV(p.e).lbl||p.e.veh)+' '+p.z+(p.m?(p.m>0?'+':'−')+Math.abs(p.m)+'='+p.s:'');}).join('・');}else R.e=P[0].e;}
  IJ.ov=R;if(R.e){var th=q.G.th_result,sd=(rfB()||{}).sd;th.ovId=rdId(R.e);th.hit=true;if(R.e.veh!==(q.L?S.latw.tgtVehId:S.gun.tgtVehId)){IJ.tvBk=IJ.tvBk||IJ.tv;if(rdSd(R.e)===sd)IJ.tv=R.e.veh;MF_HITV(q.L,R.e.veh);}
    var a=wlTg(),h=null;try{h=a&&a.e===R.e?wlHd():null;}catch(x){}th.hdq=h&&h.on?{dm:h.dm}:null;if(th.hdq&&!MF_HDL(q.G)){th.hit=false;th.hdMiss=true;}else MF_HILOC(q.L,MF_HDL(q.G)?'turret':'hull',R.e);}
  try{saveState();}catch(e){}mfIjDraw();};
/* 次の TH の前に、狙った車両へ戻す */
window.MF_HIBK=function(){IJ.ov=null;IJ.mh=null;if(IJ.tvBk){IJ.tv=IJ.tvBk;IJ.tvBk=null;MF_HITV(IJ.sh.k==='latw',IJ.tv);}};
function hiDr(cur,fn){return [1,2,3,4,5,6].map(function(v){return bt(cur===v,String(v),fn+v+')','min-width:38px');}).join('');}
/* ① の下の行 */
window.MF_HIROW=function(){var q=hiG(),th=q.G.th_result,h='';if(!th)return '';var k=th.subP||th.subK,hd=hiHd(q);
  if(k)h+=it(k==='imp'?'ありえない命中(C3.6): 追加の dr':k==='only'?'一番低い目だけの命中(C3.7): 追加の dr':'原 DR 2(C3.7): CH の追加の dr',(k==='imp'?(hiMg(q)?'1・2・3':'1 CH・2 '+(q.ve?'砲塔':'命中')+'・3 '+(q.ve?'車体':'命中'))+(q.ve&&hd?'(HD なので 3 は外れ)':'')+'・ほかは外れ':k==='only'?'1 CH・2〜6 ふつうの'+(q.ve?(hd?'砲塔':'車体')+'の':'')+'命中':'1、または TH# '+th.thNum+' の半分以下なら CH。ほかはふつうの命中'),hiDr(th.subDr,'mfHiSub('),'ij2W'+(th.subP?' mcNeed':''));
  var o=hiOv(q);if(o&&!(IJ.ov&&IJ.ov.th===th))h+=it('過積載の車両(A5.132): 追加の dr','外れた差 '+o.d+' < 車両 '+o.n+' 台。dr < '+o.n+' なら、ほかの車両 1 台に命中',hiDr(0,'mfHiOv(')+bt(false,'🎲','mfHiOv(0)'),'ij2W');
  if(IJ.ov&&IJ.ov.th===th){var R=IJ.ov;h+=it(R.e?'ほかの車両に命中: '+esc(rdV(R.e).lbl||R.e.veh)+(th.hdMiss?' → HD で車体命中は外れ(D4.2)':''):'ほかの車両にも当たらない','dr '+R.dr+(R.e?' < ':' ≥ ')+R.n+(R.tx?'・無作為(大きさの逆の修正): '+esc(R.tx):'')+'(A5.132)','');}
  return h;};
/* ② の下の行 */
window.MF_HIROW2=function(){var q=hiG(),th=q.G.th_result,h='';if(!th||!th.hit)return '';if(th.isCH&&!q.L&&S.gun.tgtType!=='ve')h+='<div class="rmNote">同じ Location に目標が 2 つ以上いる時、CH は無作為に選んだ 1 つだけ。ほかはふつうの命中として手で見る(C3.74)</div>';
  if(!hiMh(q))return h;var M=IJ.mh&&IJ.mh.th===th?IJ.mh:null;if(!M)return h+(q.G.ift_result?it('複数命中(C3.8): 2 つ目の DR','ゾロ目の命中なので DR を 2 回振って、良い方を使う(地図に入れる前に)',bt(false,'🎲 2 つ目を振る',"mfHiMh('roll')"),'ij2W'):'<div class="rmNote">複数命中(C3.8): ② の DR を 2 回振って、良い方を使う</div>');
  var P=function(x,n){return n+' DR '+x.r+'+'+x.w+(q.ve?'('+(x.loc==='turret'?'砲塔':'車体')+')':'')+': '+(x.miss?'外れ(HD)':esc(x.t||''));};
  return h+it('複数命中(C3.8): 使う方を選ぶ',q.ve?'2 つ目の場所は、1 つ目の TK DR の赤と白で決まる(C3.8・C3.9)':'同じ目標に、選んだ方だけを使う',bt(M.use==='a',P(M.a,'1 つ目'),"mfHiMh('a')")+bt(M.use==='b',P(M.b,'2 つ目'),"mfHiMh('b')"),'ij2W')+it('2 つ目の赤','',hiDr(M.b.r,"mfHiMhD('r',"))+it('2 つ目の白','',hiDr(M.b.w,"mfHiMhD('w',"));};
