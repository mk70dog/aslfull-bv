/* ---------- v652(sample-ui117): 車両・乗員・乗っている部隊への残留火力(A8.2)と Fire Lane(A9.222・D5.31・D5.311) ----------
   1 つの DR で、装甲のない車両(★ の行、A7.308)・CE の乗員と乗客(CE +2 か TEM の大きい方)・装甲のない車両の乗員と乗客・Rider・一緒に進む歩兵(D9.31)を見る。
   振り分けは射撃と同じ rfRes。S.resid.vh={aa:一緒の歩兵がいる, t:地形の TEM, tid}。作り方 dev/a2_build117.py */
var VRS_R=0;
function flnId(M){return M.veh?rdId(M.eh):M.eh.grp;}
function vrsM(){var M=null;try{M=MF_MVA();}catch(e){}return M&&M.veh&&!M.test?M:null;}
function vrsAa(M){return (M.aa||[]).filter(function(q){return !q.off;});}
/* 残留火力の判定中は、目標はいつも動いている側(A=B のヘクスなので、撃つ側から決められない) */
function vrsSd(){var rs=S.resid,M=rs&&rs.vh&&(IJ.fx||{}).mode==='RESID'?vrsM():null;return M?M.sd:null;}
function vrsHit(M){var V=M.eh,v=rdV(V),st=nmStOf(V);if(v.unarmored||vrsAa(M).length)return true;if((V.ce||rdCarr(v))&&rdHasCrew(V)&&!st.aband&&!st.stun&&!st.shock&&!st.uk)return true;return rdOf(V).some(function(e){return rdItems(e.grp).some(function(u){return rfCl(e.grp,u.x)!=='bu';});});}
function vrsSet(M,rs,tem,tid,sn){var h=MF_FL.hOf(M.eh),a=vrsAa(M),b=sn?0:cvTem({bd:String(h.bd),col:h.col,row:h.row}),w=/^(wall|hedge)$/.test(tid||'')?tem:0;if(w<=b)w=0;rs.vh={aa:a.length>0,t:Math.max(b,w),tid:w?tid:b?'hex':'open'};rs.ffmo=false;rs.haz=false;rs.ffnam=!sn&&a.some(function(q){return !q.am;});if(a.length&&(rs.tem||0)<1&&!sn){rs.temId='afv_cover';rs.tem=1;}}
window.MF_VRBAR=function(M,rh,B){try{if(!M||M.test||M.chk||!(rh.length>1||M.extra>0))return '';var h='',s=MF_FL.hOf(M.eh),k=flnK(s),rv=MF_RESGET(M.eh.boardId,M.eh.col,M.eh.row,s.lv||0),L=flnAll(),I=Object.keys(L).filter(function(i){return L[i].sd!==M.sd&&!L[i].mx;}),z={},n=rh.length+'/'+(M.extra||0);if(rh.length>1)I.forEach(function(i){try{z[i]=flnSnap(L[i],M,flnSide(M));}catch(e){console.log('vrSnap',e);}});I=I.filter(function(i){return L[i].H[k]||z[i];});if(!rv&&!I.length)return '';
  if(!vrsHit(M))return '<div class="mvH">'+(rv?'残留火力 '+rv+'FP':'Fire Lane')+': 装甲の中だけなので効果なし(A8.2)</div>';
  if(rv)h+=M.vrH===k+n?'<div class="mvH">残留火力: 攻撃した(A8.22)</div>':B('✸ 残留火力 '+rv+'FP の攻撃',"mfVrs('r')",0,'車両・乗員・乗っている部隊'+(vrsAa(M).length?'・一緒の歩兵':'')+'に 1 つの DR');
  I.forEach(function(i){var t=L[i].hit[flnId(M)];if(t&&t.k===k&&t.n===rh.length){h+='<div class="mvH">Fire Lane '+i+': '+(t.s?'Snap Shot':'攻撃')+'した(A9.222)</div>';return;}if(L[i].H[k])h+=B('✸ Fire Lane '+i+' '+L[i].H[k]+'FP の攻撃',"mfFln('atk','"+i+"')",0,rv?'ふつうの残留火力を先に(A9.222)':'車両・乗員・乗っている部隊に 1 つの DR');if(z[i])h+=B('✸ Fire Lane '+i+' の Snap Shot '+z[i].fp+'FP',"mfFln('atk','"+i+"',1)",0,'越えたヘクス辺で(A9.221)');});return h;}catch(e){console.log('vrBar',e);return '';}};
/* 目標ヘクスの煙幕(A8.2・A24.2)を地図から */
window.MF_VRSMK=function(rs,h){try{if(h.lv)return;var c=ntC(h),i=losHexIdentityAtGlobal(Math.round(c.x),Math.round(c.y)),m=i&&S_LOS.smoke&&S_LOS.smoke[i.id],n=m&&+m.level||0,o=n&&(RESID_LOS_OPTS.filter(function(q){return q.v===n;}).sort(function(a,b){return /wp/.test(a.id)-/wp/.test(b.id);})[0]);if(o){rs.los={};rs.los[o.id]=true;}}catch(e){console.log('vrsSmk',e);}};
window.mfVrs=function(a,x){var rs=S.resid;if(a==='t'){if(rs&&rs.vh){rs.vh.t=Math.max(0,rs.vh.t+x);rs.vh.tid=rs.vh.t?'hex':'open';draw();}return;}
  var M=vrsM();if(!M)return;var e=M.eh,s=MF_FL.hOf(e),v=MF_RESGET(e.boardId,e.col,e.row,s.lv||0);if(!v)return;if(!M.atk)mfVAtk('start');if(!M.atk)return;try{var g=ntC(s);S_LOS.pxA={x:g.x,y:g.y};S_LOS.pxB={x:g.x,y:g.y};MF_FL.same(e,s.lv||0);try{LosRunPixel();}catch(z){}mfIjOpen();mfIjStep2();mfIjPh('dff');mfIjFx('mode','RESID');mfIjRs('rfp',v);rs=S.resid;rs.fl=null;rs.los={};MF_VRSMK(rs,s);rs.rd=0;rs.wd=0;rs.res=null;rs.tem=cvTem({bd:String(s.bd),col:s.col,row:s.row});rs.temId=rs.tem?LOS_TEM_ID_BY_VALUE[rs.tem]||'woods':'open';vrsSet(M,rs,rs.tem,rs.temId,0);var L=(S_LOS.route&&S_LOS.route.hexes||[])[rdLen()-1];rs.tb=!!(L&&L.tb);rs.vh.k=flnK(s)+rdLen()+'/'+(M.extra||0);draw();}catch(z){console.log('vrs',z);btToast('残留火力の攻撃を開けません');}};
/* 結果: 歩兵は MC の判定へ、車両は rfRes で振り分け */
window.MF_VRS=function(rs){var r=rs.res,h='';try{if(rs.vh&&!vrsM())rs.vh=null;var q=rs.vh;if(!r||!r.ift)return '';if(!q){var k=iftKind(r.ift.r);if(k&&!IJ.terrOnly&&hexOfPx(S_LOS.pxB)){var o=window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp();h+=it(k.t,'動いた部隊だけ(A8.1)',o?bt(true,k.t+' を相手に送る →',"mfOnOrder('"+k.t+"',"+r.ift.ci+")"):bt(true,k.t+(k.k==='MC'?' を判定 →':' を部隊に入れる →'),"mfIjClose();mfMcFromB('"+k.t+"',"+r.ift.ci+")"),'ij2W');}}
  if(!q)return h;var hd=rs.fl?rs.flH||0:residLosTotal(rs),ni=q.tid==='foxhole',nt=/^(wall|hedge)$/.test(q.tid),F2=Object.assign({},f(),{fireMode:null,temId:q.tid==='hex'?'woods':q.tid,tem:q.t,ffmo:false,ffnam:false,hazardous:false});VRS_R=rs.fl?0:1;try{h+=rfRes(F2,r,{raw:rs.rd+rs.wd,drm:function(t){return t==='f'?r.drm:(t==='c'?Math.max(nt?0:q.t,shCe()):t==='v'?(ni?0:q.t):nt?0:q.t)+hd;}})||'';}finally{VRS_R=0;}}catch(e){VRS_R=0;console.log('vrsRes',e);}return h;};
window.MF_VRSL=function(rs){var q=rs.vh;if(!q||!vrsM())return '';return it('車両・乗員・乗っている部隊','地形の TEM +'+q.t+'。CE は +2 と大きい方(D5.31)'+(rs.fl?'、妨害も足す':'')+'。FFMO・FFNAM なし'+(q.aa?'':'。一緒の歩兵はいないので、下の地形・移動の修正は使わない'),bt(false,'−',"mfVrs('t',-1)")+'<b>+'+q.t+'</b>'+bt(false,'＋',"mfVrs('t',1)"),'ij2W');};
window.MF_RF.id=rdId;
setTimeout(function(){
  var A0=window.mfAaRes;window.mfAaRes=function(){if(vrsM())return mfVrs('r');return A0&&A0.apply(this,arguments);};
  var J1=window.RESID_JUDGE;window.RESID_JUDGE=RESID_JUDGE=function(){var x,er=null;try{x=J1.apply(this,arguments);}catch(e){er=e;}var rs=S.resid,M=vrsM();if(rs&&rs.res&&rs.vh&&!rs.fl&&M)M.vrH=rs.vh.k;if(er)throw er;return x;};
  /* 残留火力の目標は動いている自分の車両: 相手に送らない */
  if(window.MF_ON&&MF_ON.tgtOpp){var O1=MF_ON.tgtOpp;MF_ON.tgtOpp=function(){return vrsSd()?false:O1.apply(this,arguments);};}
  var C1=window.mfIjClose;window.mfIjClose=function(){var v=S.resid&&S.resid.vh,x=C1.apply(this,arguments);if(v&&!S.resid.fl)Draw();return x;};
  var F1=window.mfIjFx;window.mfIjFx=function(k,v){if(k==='mode'&&S.resid&&S.resid.vh)S.resid=deepCopy(INIT_RESID);return F1.apply(this,arguments);};
  var P1=window.losAutoApplyToAllTabs;window.losAutoApplyToAllTabs=losAutoApplyToAllTabs=function(){var rs=S.resid,k=rs&&rs.vh&&!rs.fl?{temId:rs.temId,tem:rs.tem,los:rs.los,res:rs.res,rd:rs.rd,wd:rs.wd,ffmo:rs.ffmo}:null,x=P1.apply(this,arguments);if(k&&S.resid===rs)Object.assign(rs,k);return x;};
},0);
