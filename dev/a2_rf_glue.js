/* ---------- v594(sample-ui59): 乗っている部隊の射撃(D6.1・D6.22・D6.6・D6.7・D2.42・D3.3)と、乗っている部隊への射撃(D.8・A7.307・A7.308・D6.61・D6.62) ----------
   撃つ側: A のヘクスに乗っている部隊がいれば「撃つ部隊」で選ぶ(徒歩/車両ごと)。FP は 乗車(トラック・Rider)½ × 移動フェイズの射撃 ½ × Motion・停止していない ½。AFPh の ½ は射撃の計算がもう入れている。
   目標: 同じ DR で、徒歩/CE の乗客(CE +2、TEM と大きい方)/装甲のない車両の乗客・Rider(TEM だけ)に分けて結果を出す。FFMO・FFNAM は徒歩だけ */
function rfAfv(v){return !v.unarmored;}
function rfLive(V){var M=null;try{M=MF_MVA();}catch(e){}return M&&M.veh&&!M.test&&M.eh===V?M:null;}
function rfMot(V){if(nmStOf(V).mv==='mot'&&!rfLive(V))return true;var M=rfLive(V);return !!(M&&!M.stopped&&(rdLen()>1||M.orig.st.mv==='mot'));}
/* 乗っているユニットの区分: bu 当たらない・ce CE の乗客・o 装甲のない車両の乗客と Rider・f 徒歩 */
function rfCl(g,u){var e=rdAll().filter(function(q){return q&&q.grp===g&&!q.veh&&q.rd;})[0],V=e&&rdCar(e);if(!V)return 'f';if(e.rd.k==='r'||!rfAfv(rdV(V)))return 'o';if(rdCarr(rdV(V)))return 'ce';var st=nmStOf(V);return !V.ce||st.shock||st.stun||st.uk||u&&(u.brk||u.pin||u.broken||u.pinned)?'bu':'ce';}
function rfVid(g){var e=rdAll().filter(function(q){return q&&q.grp===g&&!q.veh&&q.rd;})[0];return e?e.rd.v:null;}
function rfIn(u,rc){var g=u.lk&&u.lk.g;if(!g||!nmGeList(g))return true;var c=rfCl(g,u);return c===rc.cl&&(!rc.v||rc.v===rfVid(g));}
/* ---- 撃つ側 ---- */
function rfPlain(h){return {bd:String(h.bd),col:h.col,row:h.row};}
function rfAt(h){return grpAt(h).filter(function(e){return e.grp&&!e.veh&&!e.gun;});}
function rfCar(V,k){var v=rdV(V),st=nmStOf(V),ht=k==='p'&&rfAfv(v),o={v:V.vid,V:V,k:k,m:k==='r'?'rider':ht?'ht':'truck',why:''};if(ht&&!rdCarr(v)&&!V.ce)o.why='BU の乗客は撃てない(D6.61・D6.62)';if(k==='p'&&(st.shock||st.stun||st.uk))o.why='車両がショック・スタン(BU 扱い)';
  o.mot=rfMot(V);o.mv=!!st.mv||!!(rfLive(V)&&rdLen()>1);return o;}
function rfSrcs(h){var L=rfAt(h),C=[],f=false;L.forEach(function(e){var V=rdCar(e);if(!V){f=true;return;}if(!C.some(function(c){return c.V===V&&c.k===e.rd.k;}))C.push(rfCar(V,e.rd.k));});return {f:f,C:C};}
function rfKey(c){return c.v+c.k;}
function rfFree(c){return c.m==='ht'&&!c.why&&!c.mot&&!c.mv&&phNow()!=='dff'||c.m==='ht'&&!c.why&&!c.mot&&!c.mv&&!rfOwn(c.V);}
function rfOwn(V){try{return S.turn&&S.turn.phase==='mph'&&nmSuSide(MF_PW.phn())===rdSd(V);}catch(e){return false;}}
function rfSel(h){var Q=rfSrcs(h);if(!Q.C.length)return {k:'f',Q:Q,c:null};var ks=(Q.f?['f']:[]).concat(Q.C.filter(function(c){return !c.why;}).map(rfKey)),k=IJ.rs&&IJ.rs.h===hk(h)?IJ.rs.k:null;if(k==='a'&&!(Q.f&&Q.C.some(rfFree)))k=null;if(k!=='a'&&ks.indexOf(k)<0)k=ks[0]||'x';return {k:k,Q:Q,c:Q.C.filter(function(c){return rfKey(c)===k;})[0]||null};}
function rfRole(h){if(!IJ.open||IJ.rfOff)return '';var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);if(!a||!b||hk(a)===hk(b))return '';if(hk(h)===hk(a))return 'A';return (S_LOS.fg||[]).some(function(e){return String(e.boardId)===String(h.bd)&&e.col===h.col&&e.row===h.row;})?'G':'';}
function rfSkip(h,e){var r=rfRole(h);if(!r)return false;var V=e.rd?rdCar(e):null;if(r==='G')return !!V&&!rfFree(rfCar(V,e.rd.k));var s=rfSel(h);if(s.k==='x')return true;if(s.k==='f')return !!V;if(s.k==='a')return !!V&&!rfFree(rfCar(V,e.rd.k));return !V||V.vid+e.rd.k!==s.k;}
function rfSw(h,e,u){if(!e.rd||!rfRole(h))return true;return e.rd.k==='p'&&/^lmg/i.test(u);}
function rfNoFg(){var a=hexOfPx(S_LOS.pxA);if(!a||!rfRole(a))return false;var s=rfSel(a);return !!(s.c&&!rfFree(s.c));}
function rfK(c){var ph=phNow(),k=c.m==='ht'?1:.5;if(ph==='dff'&&rfOwn(c.V))k*=.5;if(c.mot)k*=.5;return k;}
function rfTx(c){var ph=phNow(),t=[];if(c.m!=='ht')t.push('乗車 ½(D6.1・D6.22)');if(ph==='dff'&&rfOwn(c.V))t.push('移動フェイズの射撃 ½(D3.3)');if(c.mot)t.push('Motion・停止していない ½(D2.42)');if(ph==='afph')t.push('AFPh の ½ は FP に入っている');return t.join('・')||'乗車の半減なし(D6.63)';}
function rfFx(F){var a=hexOfPx(S_LOS.pxA);F.aslMountK=null;if(!a||!rfRole(a)||fx().mount!==undefined)return;var s=rfSel(a);if(!s.c)return;F.aslMount=s.c.m;F.aslMountMoved=s.c.mv||s.c.mot;F.aslMountK=rfK(s.c);}
function rfRow(){var a=hexOfPx(S_LOS.pxA);if(!a||!rfRole(a))return '';var s=rfSel(a),Q=s.Q;if(!Q.C.length)return '';var nm=function(c){return esc(rdV(c.V).lbl||'')+' の'+rdLbl(c.k);},b='',n=[];if(Q.f)b+=bt(s.k==='f','徒歩',"mfRfS('f')");Q.C.forEach(function(c){if(c.why){n.push(nm(c)+': '+c.why);return;}b+=bt(s.k===rfKey(c),nm(c),"mfRfS('"+rfKey(c)+"')");});
  if(Q.f&&Q.C.some(rfFree))b+=bt(s.k==='a','徒歩と CE の装甲 HT いっしょ',"mfRfS('a')");var t=s.c?rfTx(s.c)+'。撃てる SW は'+(s.c.k==='r'?'ない(D6.22)':' LMG だけ(D6.1)')+(rfFree(s.c)?'':'。ほかのヘクス・徒歩とは射撃グループを組めない(D6.64)'):s.k==='a'?'動いていない CE の装甲 HT だけ(D6.64)':'';
  return it('撃つ部隊',t+(n.length?(t?'<br>':'')+n.join('<br>'):''),b,'ij2W');}
window.mfRfS=function(k){var a=hexOfPx(S_LOS.pxA);if(!a)return;IJ.rs={h:hk(a),k:k};delete fx().mount;IJ.dirty=true;IJ.miss=null;draw();};
/* ---- 目標 ---- */
function rfB(){var b=hexOfPx(S_LOS.pxB);if(!b)return null;var a=hexOfPx(S_LOS.pxA),sd=null,as=null;if(a)['f','e'].forEach(function(s){if(!as&&grpAt(a).some(function(e){return rdSd(e)===s;}))as=s;});sd=as?lkOpp(as):lkGrps(b,'f').length?'f':'e';return {h:b,sd:sd};}
function rfMovV(T){var M=null;try{M=MF_MVA();}catch(e){}return M&&M.veh&&!M.test&&S.turn&&S.turn.phase==='mph'&&M.sd===T.sd&&rdHere(M.eh,{boardId:T.h.bd,col:T.h.col,row:T.h.row})?M.eh:null;}
function rfMovI(T){var M=null;try{M=MF_MVA();}catch(e){}return !!(M&&!M.veh&&!M.test&&S.turn&&S.turn.phase==='mph'&&M.sd===T.sd&&rdHere(M.eh,{boardId:T.h.bd,col:T.h.col,row:T.h.row}));}
var RF_NM={f:'徒歩',ce:'CE の乗客(+2)',o:'乗っている部隊',bu:'BU の乗客'};
function rfList(T){var o={},ord=['f','ce','o','bu'],mv=rfMovV(T);lkUnits(T.h,T.sd).forEach(function(u){var c=rfCl(u.lk.g,u),v=rfVid(u.lk.g);if(mv&&v!==mv.vid)return;(o[c]=o[c]||[]).push(u);});return ord.filter(function(c){return o[c];}).map(function(c){return {cl:c,U:o[c]};});}
function rfVehs(T){var mv=rfMovV(T);return lkVehs(T.h,T.sd).filter(function(V){return rdV(V).unarmored&&(!mv||V===mv);});}
function rfBtn(r,ci,rc){var k=iftKind(r);if(!k)return '<span style="color:#8899aa">効果なし</span>';var q=JSON.stringify(rc).replace(/"/g,"&quot;"),on=window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp();return '<button class="rmB on" style="width:auto" onclick="event.stopPropagation();mfRfGo(\''+k.t+'\','+ci+','+q+')">'+k.t+(on?' を相手に送る →':k.k==='MC'?' を判定 →':' を部隊に入れる →')+'</button>';}
window.mfRfGo=function(t,ci,rc){if(window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp()){mfOnOrder(t,ci,rc);return;}mfIjClose();window.MF_RDCL=rc;try{mfMcFromB(t,ci);}finally{window.MF_RDCL=null;}};
/* 射撃の結果の下。null なら今までどおり(乗っている部隊も装甲のない車両もいない) */
function rfRes(F,res){if(F.fireMode==='RESID'||IJ.terrOnly)return null;var T=rfB();if(!T||rfMovI(T))return null;var L=rfList(T),W=rfVehs(T),mv=rfMovV(T);if(!mv&&!W.length&&!L.some(function(x){return x.cl!=='f';}))return null;var ci=res.ift.ci,raw=(F.rd||0)+(F.wd||0),h='',nt=/^(wall|hedge|foxhole|shellhole|afv_cover)$/.test(F.temId||''),G0=Object.assign({},F,{ffmo:false,ffnam:false,hazardous:false},nt?{tem:0,temId:'open'}:{}),ni=/^(foxhole|shellhole|afv_cover)$/.test(F.temId||''),Gv=Object.assign({},F,{ffmo:false,ffnam:false,hazardous:false},ni?{tem:0,temId:'open'}:{}),ft=false,opp=window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp();try{ft=isAllFT(F);}catch(e){}
  var look=function(d){var m=raw+d;return ci==null||ci<0?{r:'-',m:m}:{r:IFT[Math.max(0,Math.min(15,m))][ci],m:m};};
  if(mv)h+='<div class="rmNote">移動フェイズ: 動いている車両とそれに乗っている部隊だけが目標(A8.1)</div>';
  var dead={};if(!ft&&ci>=0)W.forEach(function(V){var d=fireDRM(Gv),m=raw+d,q=ASLFULL_OBA_UNARMEFF(m,ci,raw),uk=raw===2&&!(q&&/BURN|ELIM/.test(q.k)),bad=q&&/BURN|ELIM/.test(q.k),t={BURN:'炎上する残骸(乗っている部隊も除去)',ELIM:'撃破(乗っている部隊は生存の DR)',IMMOB:'走行不能',NONE:'効果なし'}[q&&q.k]||'効果なし';if(bad)dead[V.vid||rdId(V)]=1;
      h+=it('車両 '+esc(rdV(V).lbl||V.veh)+': '+t,'★ Vehicle の行(A7.308)。'+(ni?'この地形の TEM は歩兵だけ':'')+' DR '+raw+(d?sg(d):'')+'='+m+(uk?'。原 DR2: Unlikely Kill の dr(A7.309、1 炎上・2 撃破・3 走行不能)は手で':''),q&&q.k!=='NONE'&&!opp?'<button class="rmB on" style="width:auto" onclick="event.stopPropagation();mfRfV(\''+rdId(V)+'\',\''+q.k+'\')">地図に入れる →</button>':opp&&q&&q.k!=='NONE'?'相手が地図に入れる':'','ij2W');});
  L.forEach(function(x){var nm=x.U.map(function(u){return esc(u.lbl);}).join('・');if(x.cl==='bu'){h+=it('BU の乗客: 当たらない',nm+'(D6.61。高い所から距離より高く撃ち下ろす時は手で)','');return;}
    var vs={};x.U.forEach(function(u){var v=x.cl==='f'?'':rfVid(u.lk.g);(vs[v]=vs[v]||[]).push(u);});var K=x.cl==='f'?['']:Object.keys(vs);
    K.forEach(function(v){var U=vs[v];if(v&&dead[v]){h+=it(U.map(function(u){return esc(u.lbl);}).join('・')+': 車両の撃破に従う','付随攻撃はない(D.8)','');return;}var d=x.cl==='f'?fireDRM(F):fireDRM(x.cl==='ce'&&!ft?Object.assign({},G0,{tem:Math.max(G0.tem||0,2)}):G0),q=look(d),kd=iftKind(q.r);h+=it(RF_NM[x.cl]+': <b style="color:#ffd24a">'+(kd?kd.t:'効果なし')+'</b>',U.map(function(u){return esc(u.lbl);}).join('・')+'　DR '+raw+(d?sg(d):'')+'='+q.m+(x.cl==='f'?'':'(FFMO・FFNAM'+(nt&&F.tem?'・この地形の TEM':'')+' なし)')+(ft&&x.cl==='ce'?'。FT と CE の修正は手で':''),rfBtn(q.r,ci,{cl:x.cl,v:v||null}),'ij2W');});});
  if(!L.length&&!W.length)h+='<div class="rmNote">この車両に当たる部隊は乗っていない(乗員は「撃破判定の乗員」で)</div>';return h;}
window.mfRfV=function(id,k){var V=rdAll().filter(function(x){return x&&x.vid===id;})[0];if(!V)return;var sd=rdSd(V),nm=rdV(V).lbl||V.veh;mfIjClose();if(k==='IMMOB'){var M1=rfLive(V);if(M1){M1.atk=M1.atk||{hx:''};mfVAtk('imm');return;}nmStOf(V).imm=1;rdSave();btToast(nm+': 走行不能');return;}var how=k==='BURN'?'burn':'kill',M=rfLive(V);if(M){M.atk=M.atk||{hx:''};mfVAtk(how);return;}
  try{nmBkSnap('車両を撃破');}catch(e){}var kw=V.boardId+':'+V.col+':'+V.row;if(window.MF_VCV)MF_VCV(sd,V);if(!S_LOS.wreckHexes)S_LOS.wreckHexes={};S_LOS.wreckHexes[kw]=Math.min(3,(S_LOS.wreckHexes[kw]||0)+1);if(how==='burn'){if(!S_LOS.fireHexes)S_LOS.fireHexes={};S_LOS.fireHexes[kw]=Math.max(S_LOS.fireHexes[kw]||0,2);}rdDead(V,how,sd);var L=nmSideList(sd),j=L.indexOf(V);if(j>=0)L.splice(j,1);rdSave();btToast(nm+': '+(how==='burn'?'炎上する残骸':'撃破。残骸を置いた'));};
/* 車両を狙った命中のあと: 乗っている部隊への付随攻撃(D.8A)。同じ DR、修正は CE だけ */
function rfSpec(vehId,fp,dr,rs){var T=rfB();if(!T||!vehId)return '';var V=lkVehs(T.h,T.sd).filter(function(x){return x.veh===vehId&&rdOf(x).length;})[0];if(!V)return '';if(/KIA|ELIM|KILL|BURN|DESTR|WRECK/i.test(rs))return '<div class="rmNote">乗っている部隊: 車両の撃破に従う。車両のメニューの「撃破」で生存の DR(D6.9)</div>';var ro=/^(SHOCK|STUN|UK|RECALL)$/i.test(rs),h='',by={};
  rdOf(V).forEach(function(e){lkUnits(T.h,T.sd).filter(function(u){return u.lk.g===e.grp;}).forEach(function(u){var c=rfCl(e.grp,u);if(ro&&e.rd.k!=='r')c='bu';(by[c]=by[c]||[]).push(u);});});
  ['ce','o','bu'].forEach(function(c){if(!by[c])return;var nm=by[c].map(function(u){return esc(u.lbl);}).join('・');if(c==='bu'){h+=it('乗っている部隊 '+nm,ro?'乗客は BU になる。付随攻撃は Rider だけ(D.8)':'BU なので付随攻撃なし','');return;}if(!(fp>0)){h+=it('乗っている部隊 '+nm,'この弾は IFT の火力がない','');return;}var d=c==='ce'?2:0,q=iftR(fp,dr+d),k=iftKind(q.r);h+=it('乗っている部隊 '+nm+': <b style="color:#ffd24a">'+(k?k.t:'効果なし')+'</b>','付随攻撃(D.8A) DR '+dr+(d?' + CE 2':'')+' = '+(dr+d)+'・'+fp+'FP の '+q.col+' 列',rfBtn(q.r,q.ci,{cl:c,v:V.vid}),'ij2W');});return h;}
window.MF_RF={spec:rfSpec,sel:rfSel,cl:rfCl};
