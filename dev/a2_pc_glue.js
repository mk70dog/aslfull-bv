/* ---------- v633(sample-ui98): トーチカの続き ----------
   中と外の白兵戦(B30.6)、撃破(B30.92)、FT の NCA TEM(A22.2・B30.113)、DC(B30.31)、WP の CH(B30.34)、撃った後に全部隊が見える(B30.7)。作り方 dev/a2_build98.py */
/* 白兵戦の両側。h=ヘクス、sd=攻撃する側。できない時は {why} */
function pbCcQ(h,sd){if(!pbAt(h))return null;var od=lkOpp(sd),H=function(l){return {bd:String(h.bd!=null?h.bd:h.boardId),col:h.col,row:h.row,lv:l};},i=pbEnts(h).filter(function(e){return e.grp;})[0];if(!i)return null;var ps=rdSd(i),os=lkOpp(ps),In=lkUnits(H(-1),ps,ps===sd?0:100,1),Ou=lkUnits(H(0),os,os===sd?0:100,1).filter(function(u){return rfCl(u.lk.g,u)==='f';});if(!In.length||!Ou.length)return null;
  if(pbFoe(h,os))return {why:'外側に中の側の味方がいるので、中の部隊とは白兵戦できない(B30.6)'};return {A:ps===sd?In:Ou,D:ps===sd?Ou:In,ins:ps===sd?'A':'D',h:H(0)};}
function lkPbCC(h,sd){var q=pbCcQ(h,sd);if(!q)return;if(q.why){btToast(q.why);return;}CCG=null;ccInit('inf');CCG.aNat=q.A[0].nat;CCG.dNat=q.D[0].nat;CCG.lk={h:q.h,sd:sd};CCG.lkU={A:q.A,D:q.D};CCG.pb=q.ins;RY.open=true;RY.mode='cc';RY.miss=null;RY.moreOpen=false;mfCcGo();CCG.pb=q.ins;CCG.amb=CCG.amb||{on:false};CCG.amb[q.ins]=Object.assign(CCG.amb[q.ins]||{},{afv:true});CCG.amb.mel=false;if(ccGroups('A').length===1&&ccGroups('D').length===1)mfCcSimple();else ryDraw();}
window.MF_CCPB=function(){return !!(CCG&&CCG.pb&&RY.open&&RY.mode==='cc');};
function pbCcNote(){return CCG&&CCG.pb?'<div class="rmNote" style="color:#e8b45a">トーチカの中('+(CCG.pb==='A'?'攻撃側':'防御側')+')と外の白兵戦(B30.6): Melee にならない。Hand-to-Hand なし。不意打ちの dr は中の側 +2(A11.4)。中の部隊は撤退で外へ出られない。</div>':'';}
/* ---- 撃破(B30.92): 原 DR の KIA の数 ≥ 使った TEM(DC は数に +2)。中の部隊・砲も全部除去 ---- */
function pbElBtn(k,tx){return obBtn("mfPbEl('"+k+"')",tx||'トーチカを撃破 →');}
function pbElRow(k,t,tem,add,nm){var m=/(\d+)KIA/.exec(t||'');if(!m||!(S_LOS.pillHexes||{})[k])return '';var n=+m[1]+(add||0),s='原 DR が '+m[0]+(add?'(DC は +'+add+' で '+n+')':'')+'、'+(nm||'')+'に使った TEM '+sg(tem);return n>=tem?it('<b style="color:#ff8a65">トーチカの撃破</b>',s+' 以上。中の部隊と砲も全部除去(B30.92)',pbElBtn(k),'ij2W'):it('トーチカは残る',s+' より小さい(B30.92)','');}
function pbElGun(L){var t=pbT();if(!t||t.ind)return '';var k=pbK(t.h);if(L){var w=latwData(),r=S.latw.ift_result,h=S.latw.th_result;if(!w||!r||r.type!=='IFT'||!h||!h.hit)return '';return pbElRow(k,cvLook(r.dr,iftR(r.fp,7).ci),S.latw.drm.tem||0,0,'命中');}
  var g=S.gun,gd=gunData(),ir=g.ift_result,th=g.th_result;if(!gd||!ir||ir.type||ir.ci==null||!th||!th.hit||g.ife_mode||/Smoke|WP/.test(g.ammoType||'')||(g.tgtType||gd.thType)==='area')return '';return pbElRow(k,cvLook(ir.dr,ir.ci),g.drm.tem||0,0,'命中');}
/* 間接射撃の CH: 70mm 以上(灰色のトーチカは 100mm 以上) */
function pbElInd(h,ch,cal){var k=pbK(h),p=(S_LOS.pillHexes||{})[k],c=parseInt(cal,10)||0;if(!p||!ch)return '';if(c&&c<70)return it('トーチカは残る','間接射撃の CH でも 70mm 未満(B30.92)','');return it('<b style="color:#ff8a65">トーチカの撃破</b>','間接射撃の CH: '+(c>=100?'100mm 以上なのでどちらの色も撃破':'70mm 以上は茶色のトーチカを撃破。灰色は 100mm 以上だけ。カウンターの色で決める')+'(B30.92)',pbElBtn(k),'ij2W');}
function pbElMtr(){var B=hexOfPx(S_LOS.pxB),g=S.gun,gd=gunData(),th=g.th_result;return gd&&gd.gsType==='MTR'&&B&&th&&th.hit&&th.isCH&&!/Smoke|WP/.test(g.ammoType||'')?pbElInd(B,1,gd.cal):'';}
function pbElDc(R){var D=DCG;if(!D||!D.th||D.th.lv!==-1||!D.dr||!R||R.dud)return '';return pbElRow(pbK(D.th),cvLook(D.dr,iftR(R.fp,7).ci),R.tem||0,D.way==='throw'?0:2,'DC ');}
window.mfPbEl=function(k){var q=k.split(':'),h={bd:q[0],col:+q[1],row:+q[2]},L=pbEnts(h).slice(),op=L.some(function(e){try{return cvOpp(rdSd(e));}catch(x){return false;}}),n=0;if(!(S_LOS.pillHexes||{})[k])return;try{nmBkSnap('トーチカの撃破');}catch(e){}
  L.forEach(function(e){var sd=rdSd(e);try{if(cvOpp(sd))return;}catch(x){}n++;if(e.gun){if(window.MF_VCV)MF_VCV(sd,e);gnRm(e);return;}var U=lkUnits({bd:h.bd,col:h.col,row:h.row,lv:-1},sd,0,1).filter(function(u){return u.lk.g===e.grp;});U.forEach(function(u){rdOwn(e.grp,u.lk.pid).reverse().forEach(function(c){rdDrop(e.grp,c.c);});u.gone=true;});lkSync({lk:1,_bk:1},U);});
  if(!op)rdAll().slice().forEach(function(e){if(pbIn(e)&&mnK(e)===k)MF_FL.put(e,0);});delete S_LOS.pillHexes[k];rdSave();try{saveState();}catch(e){}try{logResult(function(){return {tabLbl:'トーチカ',text:mnNm(k)+' のトーチカを撃破(B30.92)',color:'#cc3333',detail:null};});}catch(e){}Draw();if(RY.open)ryDraw();if(IJ.open)mfIjClose();btToast(mnNm(k)+' のトーチカを撃破'+(n?'。中の '+n+' 部隊・砲も除去':'')+(op?'。相手の部隊は相手が除去する':'')+'(B30.92)');};
/* ---- FT: CA の外からだけ TEM(A22.2) ---- */
window.MF_PBFT=function(f){try{if(!IJ.open||f.temId!=='pillbox')return 0;var t=pbT();return t&&!t.ca?t.tem:0;}catch(e){return 0;}};
/* ---- OBA: 中は NCA の TEM、空中炸裂なし(B30.113) ---- */
function pbOb(x,q,s){if(!q||x.bd==null||!pbAt({bd:x.bd,col:x.c,row:x.r}))return '';var h={bd:x.bd,col:x.c,row:x.r,lv:-1},p=pbAt(h),fs=nmSuSide(s.nat),hv=q.fp>36?-Math.floor((q.fp-36)/8):0,o='';['f','e'].forEach(function(sd){if(lkUnits(h,sd,0,1).length)o+=cvHex(h,sd,{raw:q.orig,ci:q.ci,tem:p.nca,nt:p.nca,drm:hv,ch:q.ch,ob:1,r:q.r,w:q.w,oba:1,fs:fs,key:q,foot:1});});
  o+=pbElInd(h,q.ch,s.cal);return o?'<div style="border-left:3px solid #e8b45a;margin-left:8px"><div class="ij2Hd"><b>トーチカ '+pbV(p)+' の中</b><small>同じ DR。TEM +'+p.nca+'(NCA)'+(q.ch?'。CH では NCA の TEM は 0(C3.71)':'')+'</small></div>'+o+'</div>':'';}
/* 爆薬の行き先: 外 ⇔ 同じヘクスの中(B30.31) */
function pbDcNo(F,h,way){var s=pbK(F)===pbK(h),fi=F.lv===-1,hi=h.lv===-1;if(s)return !(fi!==hi&&pbAt(F))||fi&&way!=='throw';if(fi)return true;return !cvAdj(F,h);}
