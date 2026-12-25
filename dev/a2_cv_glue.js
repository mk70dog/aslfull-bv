/* ---------- v596(sample-ui61): 付随攻撃(D.8 の表)を OBA・DC・FT・地雷・砲(上から)に。乗客の軽対戦車兵器(D6.1・C13.8・C13.81) ----------
   cvHex=その Location 全部に当たる攻撃(General)、cvSpec=その車両を狙った攻撃の付随(Specific、CE の修正だけ)。ボタンの rc に場所 h と側 sd を入れて士気チェックへ(mfCvGo) */
function cvOpp(sd){try{return !!(window.MF_ON&&MF_ON.live()&&sd!==nmSuSide(nmMyNatNow()));}catch(e){return false;}}
function cvBtn(r,ci,rc){var k=iftKind(r);if(!k)return '<span style="color:#8899aa">効果なし</span>';var q=JSON.stringify(rc).replace(/"/g,"&quot;"),op=cvOpp(rc.sd);return '<button class="rmB on" style="width:auto" onclick="event.stopPropagation();mfCvGo(\''+k.t+'\','+ci+','+q+')">'+k.t+(op?' を相手に送る →':k.k==='MC'?' を判定 →':' を部隊に入れる →')+'</button>';}
window.mfCvGo=function(t,ci,rc){var h={bd:rc.h[0],col:rc.h[1],row:rc.h[2],lv:rc.h[3]||0};if(cvOpp(rc.sd)){mfOnOrdO(t,ci,rc.h,rc);if(RY.open)ryDraw();return;}mfIjClose();mfRyClose();window.MF_RDCL=rc;try{mfMcFromB(t,ci,h,rc.sd,0,rc.oba?rc.fs:0);}finally{window.MF_RDCL=null;}};
function cvRc(h,sd,o){return Object.assign({h:[String(h.bd),h.col,h.row,h.lv||0],sd:sd},o);}
function cvLook(m,ci){return ci==null||ci<0?'-':IFT[Math.max(0,Math.min(15,m))][ci];}
function cvNm(U){return U.map(function(u){return esc(u.lbl);}).join('・');}
function cvRes(r){var k=iftKind(r);return '<b style="color:#ffd24a">'+(k?k.t:'効果なし')+'</b>';}
function cvAf(v){var L=[];['front','side','rear'].forEach(function(f){['hull','turret'].forEach(function(l){var x=afvGetAF(v,f,l);if(typeof x==='number'&&!isNaN(x))L.push(x);});});return L;}
function cvHull0(v){var L=['front','side','rear'].map(function(f){return afvGetAF(v,f,'hull');});if(v.unarmored)return true;return L.some(function(x){return x===0;})||!(L[1]>0)&&!(L[2]>0);} /* B28.42 */
function cvCeV(V){var st=nmStOf(V);return V.ce&&!st.stun&&!st.shock&&!st.uk;}
function cvVBtn(V,k,op){if(op)return '相手が地図に入れる';var id=rdId(V),f=k==='SHOCK'?"mfCvSh('"+id+"')":"mfRfV('"+id+"','"+k+"')";return '<button class="rmB on" style="width:auto" onclick="event.stopPropagation();'+(/BURN|ELIM/.test(k)?'mfRyClose();'+f:f+';if(RY.open)ryDraw()')+'">地図に入れる →</button>';}
window.mfCvSh=function(id){var V=rdAll().filter(function(x){return x&&x.vid===id;})[0];if(!V)return;mfIjClose();var M=rfLive(V);if(M){M.atk=M.atk||{hx:''};mfVAtk('shock');return;}var st=nmStOf(V);st.shock=1;V.ce=false;if(st.mv==='mot')st.mv=1;rdSave();btToast((rdV(V).lbl||V.veh)+': ショック(C7.42)');};
function cvCrew(V,sd,r,ci,sub,nm,fs){var k=iftKind(r),id=rdId(V),op=cvOpp(sd);return it('乗員 '+esc(rdV(V).lbl||'')+': '+cvRes(r),sub+(k?nm?'。MC に失敗したらスタン、K・KIA・損耗ならリコール(D5.34・D5.341)':'。歩兵と同じ PTC・MC・K・KIA を受ける(D5.311)':''),k?op?'相手が判定する':bt(true,k.t+' を乗員で判定 →',"mfRyClose();mfShMc('"+id+"','"+k.t+"',"+ci+","+(nm?1:0)+",'"+(fs||'')+"')"):'','ij2W');}
/* 車両ごとの乗客: {ce:[…],o:[…],bu:[…]} */
function cvPrc(V,h,sd){var by={};rdOf(V).forEach(function(e){lkUnits(h,sd).filter(function(u){return u.lk.g===e.grp;}).forEach(function(u){var c=rfCl(e.grp,u);(by[c]=by[c]||[]).push(u);});});return by;}
/* Specific: O={fp,dr,ro 乗客はショック・スタンで Rider だけ,ce CE の修正,vul BU にも当たる(OT を上から・空中炸裂),all PRC 全部(地雷と装甲なし),nocrew,ci} */
function cvSpec(V,h,sd,O){var by=cvPrc(V,h,sd),v=rdV(V),st=nmStOf(V),h1='',ceD=O.ce!=null?O.ce:2,ci=O.ci!=null?O.ci:iftR(O.fp,7).ci,src=esc(O.src||'付随攻撃(D.8A)');if(!(O.fp>0))return it('乗っている部隊・乗員','この弾は IFT の火力がないので付随攻撃なし','');
  var row=function(U,c,bv,d,t){var r=cvLook(O.dr+d,ci);h1+=it(t+' '+cvNm(U)+': '+cvRes(r),src+' DR '+O.dr+(d?' + CE '+d:'')+' = '+(O.dr+d)+'・'+O.fp+'FP',cvBtn(r,ci,cvRc(h,sd,{cl:c,v:V.vid,bv:bv,one:1})),'ij2W');};
  if(by.o)row(by.o,'o',0,0,'乗っている部隊');
  if(by.ce){if(O.ro)h1+=it('乗客 '+cvNm(by.ce),'BU になる。付随攻撃は Rider だけ(D.8)','');else row(by.ce,'ce',0,ceD,'CE の乗客');}
  if(by.bu){if(!O.ro&&(O.vul||O.all))row(by.bu,'ce',1,O.all?0:ceD,'BU の乗客');else h1+=it('BU の乗客 '+cvNm(by.bu),'付随攻撃なし','');}
  if(!O.nocrew&&!O.ro&&!st.aband&&rdHasCrew(V)&&!st.stun&&!st.shock&&!st.uk){var cr=v.unarmored||O.all?'n':cvCeV(V)||rdCarr(v)?'c':O.vul&&v.ot?'c':'';if(cr){var d=cr==='c'?ceD:0,r=cvLook(O.dr+d,ci);h1+=cvCrew(V,sd,r,ci,src+' DR '+O.dr+(d?' + CE '+d:'')+' = '+(O.dr+d)+'・'+O.fp+'FP',cr==='c'&&!O.vul&&ceD>=2);}}
  return h1;}
/* General: O={raw,ci,tem,drm,air,ch,foot,ob OBA(C1.55 の AFV も),r,w,oba,fs,nt 乗客にない TEM(蛸壺など)を除いた値,afx AFV の乗客に当たらない(DC・FT、D.8 の表),src} */
function cvHex(h,sd,O){var out='',ci=O.ci,tI=O.tem||0,tV=O.nt!=null?O.nt:tI,dm=O.drm||0,op=cvOpp(sd),dead={},ro={},rev=function(t){return O.ch&&t>0?-t:t;},sm=function(d,x){return 'DR '+O.raw+(d?sg(d):'')+'='+(O.raw+d)+(x?'。'+x:'');},base={one:1};if(O.oba){base.oba=1;base.fs=O.fs;}
  var foot=lkUnits(h,sd,0,1).filter(function(u){return rfCl(u.lk.g,u)==='f';});
  if(O.foot&&foot.length){var d0=rev(tI)+dm,r0=cvLook(O.raw+d0,ci),b0=Object.assign({},base,{cl:'f',v:null});if(O.foot==='both')delete b0.one;out+=it('徒歩: '+cvRes(r0),cvNm(foot)+(O.foot==='both'?' と同じ Location の味方':'')+'　'+sm(d0),cvBtn(r0,ci,cvRc(h,sd,b0)),'ij2W');}
  if(h.lv)return out;var W=lkVehs(h,sd),n=0,mk=0;try{mk=ASLFULL_OBA_AFVCOL(ci).maxKia;}catch(e){}
  W.forEach(function(V){var v=rdV(V),st=nmStOf(V),id=rdId(V),nm=esc(v.lbl||V.veh);
    if(v.unarmored||O.ob&&v.ot&&O.air){n++;var d=(v.unarmored?rev(tV):0)+dm,m=O.raw+d,q=ASLFULL_OBA_UNARMEFF(m,ci,O.raw),uk=O.raw===2,ur=uk?shUk(cvK(O.key),V,q&&q.k,false):null;if(ur)q=Object.assign({},q,{k:ur.k});var K=q&&q.k||'NONE';if(/BURN|ELIM/.test(K))dead[id]=1;
      out+=it('車両 '+nm+': '+({BURN:'炎上する残骸(乗っている部隊も除去)',ELIM:'撃破(乗っている部隊は生存の DR)',IMMOB:'走行不能'}[K]||'効果なし'),'★ Vehicle の行(A7.308)。'+sm(d)+(v.unarmored?'':'。空中炸裂なので OT は装甲なしとして(D5.311)'),uk&&!ur.d?'':K!=='NONE'?cvVBtn(V,K,op):'','ij2W');if(uk)out+=shUkRow(cvK(O.key),V).replace(/mfShUk\(/g,'mfCvUk(');}
    else if(O.ob){n++;var L=cvAf(v),mx=Math.max.apply(null,L),mn=Math.min.apply(null,L),a=(mx<=4?-1:0)+(mn>=8?1:0)+(v.ot?-1:0),t=O.ch?0:O.air?(cvCeV(V)||v.ot?-1:1):tV,d2=t+a+dm,m2=O.raw+d2,c2=cvLook(m2,ci),e2=ASLFULL_OBA_AFVEFF(c2,m2,ci,O.r,O.w),K2={BURN:'BURN',KILL:'ELIM',HIT:O.r<O.w?'SHOCK':'IMMOB'}[e2.k]||'NONE';if(/BURN|ELIM/.test(K2))dead[id]=1;if(K2==='SHOCK')ro[id]=1;
      out+=it('車両 '+nm+': '+({BURN:'炎上する残骸(乗っている部隊も除去)',ELIM:'撃破(乗っている部隊は生存の DR)',IMMOB:'走行不能(車体)',SHOCK:'ショック(砲塔)'}[K2]||'効果なし'),'C1.55 '+sm(d2)+'　TEM '+sg(t)+(mx<=4?'・AF 全部 4 以下 −1':'')+(mn>=8?'・AF 全部 8 以上 +1':'')+(v.ot?'・OT −1':''),K2!=='NONE'?cvVBtn(V,K2,op):'','ij2W');}
    else if(O.afx){if(rdOf(V).length||cvCeV(V))out+=it('車両 '+nm,'装甲のある車両とその乗員・乗客には、狙った時だけ効く(D.8 の表・'+O.afx+')','');return;}
    if(dead[id]){if(rdOf(V).length)out+=it('乗っている部隊','車両の撃破に従う。付随攻撃はない(D.8)','');return;}
    var by=cvPrc(V,h,sd),ceT=O.air?-1+2:tV>2?rev(tV):2,row=function(U,c,bv,d,t){var r=cvLook(O.raw+d,ci);out+=it(t+' '+cvNm(U)+': '+cvRes(r),sm(d),cvBtn(r,ci,cvRc(h,sd,Object.assign({},base,{cl:c,v:id,bv:bv}))),'ij2W');},vul=O.air&&v.ot;
    if(by.o)row(by.o,'o',0,rev(tV)+dm,'乗っている部隊');
    if(ro[id]){if(by.ce||by.bu)out+=it('乗客','BU になる。付随攻撃は Rider だけ(D.8)','');return;}
    if(by.ce)row(by.ce,'ce',0,ceT+dm,'CE の乗客(CE +2'+(O.air?'・空中炸裂 −1':'')+')');
    if(by.bu){if(vul)row(by.bu,'ce',1,ceT+dm,'BU の乗客(CE +2・空中炸裂 −1)');else out+=it('BU の乗客: 当たらない',cvNm(by.bu)+'(D6.61)','');}
    if(!st.aband&&rdHasCrew(V)&&!st.stun&&!st.shock&&!st.uk){var u=!!v.unarmored,c=cvCeV(V)||rdCarr(v);if(u||c||vul){var dc=(u?rev(tV):ceT)+dm,rc=cvLook(O.raw+dc,ci);out+=cvCrew(V,sd,rc,ci,sm(dc),!u&&!vul,O.oba&&O.fs===sd?O.fs:'');}}});
  if(mk&&n>mk)out+='<div class="rmNote">この列で当たる車両は '+mk+' 台まで。どれかは無作為に選ぶ(A7.308・C1.55)</div>';return out;}
function cvHas(h){return ['f','e'].some(function(s){return lkVehs({bd:h.bd,col:h.col,row:h.row,lv:0},s).length;});}
/* ---- OBA(C1.5・C1.55): 車両がいるヘクスは、同じ DR で目標ごとに ---- */
function cvOb(i,x,q,s){if(!q||x.bd==null)return '';var h={bd:x.bd,col:x.c,row:x.r,lv:0};if(!cvHas(h))return '';var fs=nmSuSide(s.nat),foe=lkOpp(fs),t=q.t0!=null?q.t0:q.tem,ent=null;try{ent=ASLFULL_ENT_AT(x.bd,x.c,x.r);}catch(e){}var air=x.terr==='Woods',base=losTemForTerrain(x.terr);
  var hv=q.fp>36?-Math.floor((q.fp-36)/8):0,O={raw:q.orig,ci:q.ci,tem:t,nt:ent?(air?-1:base||0):t,drm:hv,air:air,ch:q.ch,ob:1,r:q.r,w:q.w,oba:1,fs:fs,key:q},f=function(sd){return lkUnits(h,sd,0,1).filter(function(u){return rfCl(u.lk.g,u)==='f';}).length;},ff=f(foe),fo=f(fs);
  var o='<div class="ij2Hd"><b>'+esc(x.hex||x.label)+' の目標ごとの結果</b><small>両軍に当たる(C1.5)。'+(q.ch?'CH: 正の TEM は逆向き・AFV は TEM なし(C3.71・C3.72)':'')+(air?'空中炸裂 −1(B13.3)':'')+'</small></div>';
  O.foot=ff?(fo?'both':1):0;o+=cvHex(h,foe,O);O.foot=ff?0:1;o+=cvHex(h,fs,O);return '<div style="border-left:3px solid #4a5566;margin-left:8px">'+o+'</div>';}
/* ---- DC(A23・C7.346): 置く・投げる先を地図の隣から選ぶ ---- */
function cvPx(h){return losColRowToGlobalCanon(h.bd,h.col,h.row);}
function cvAdj(a,b){var p=cvPx(a),q=cvPx(b),u=cvPx({bd:a.bd,col:a.col,row:a.row>0?a.row-1:a.row+1});if(!p||!q||!u)return false;return Math.hypot(p.x-q.x,p.y-q.y)<Math.hypot(p.x-u.x,p.y-u.y)*1.2;}
function cvTem(h){var i=null;try{i=losHexTerrainInfoGlobal({boardId:h.bd,col:h.col,row:h.row});}catch(e){}var v=i?losTemForTerrain(i.name):null;return v==null?0:v;}
function cvHx(h){return h.bd+losHexNameFromColRow(h.col,h.row)+(h.lv&&window.MF_FL?'('+MF_FL.nm(h.lv)+')':'');}
function cvDcCand(){var D=DCG,F=D&&D.from;if(!F)return [];var sd=lkOpp(D.fsd),o=[],see={};nmSideList(sd).forEach(function(e){if(!e||e.off)return;var h={bd:String(e.boardId),col:e.col,row:e.row,lv:window.MF_FL&&!e.veh?MF_FL.of(e):0},k=JSON.stringify(h);if(see[k]||String(h.bd)===String(F.bd)&&h.col===F.col&&h.row===F.row||!cvAdj(F,h))return;see[k]=1;o.push(h);});return o;}
window.mfDcTh=function(i,vid){var D=DCG,h=cvDcCand()[i];if(!h)return;D.th=h;if(vid){var V=rdAll().filter(function(x){return x&&x.vid===vid;})[0],v=V&&rdV(V),st=V&&nmStOf(V);if(!V)return;D.vid=vid;D.veh=V.veh;D.v={motion:st.mv==='mot',conc:!!V.conc,ce:cvCeV(V),immob:!!(st.imm||st.bog||st.mired),ot:!!v.ot,byp:!!D.v.byp,elev:!!D.v.elev};}else{var t=cvTem(h),L=TEM_LIST.filter(function(x){return x.v===t&&/^(open|woods|wood_bld|stone_bld)$/.test(x.id);})[0];D.tem=t;if(L)D.temId=L.id;var U=lkUnits(h,lkOpp(D.fsd),0,1);D.conc=U.length>0&&U.every(function(u){return u.conc;});}dcClr();ryDraw();};
function cvDcPick(){var D=DCG,C=cvDcCand();if(!D.from)return '';if(!C.length)return '<div class="rmNote">地図の隣のヘクスに敵がいません。</div>';if(D.tgt==='veh'){var b='';C.forEach(function(h,i){if(h.lv)return;lkVehs(h,lkOpp(D.fsd)).forEach(function(V){if(!rdV(V).unarmored)b+=bt(D.vid===rdId(V),cvHx(h)+' '+esc(rdV(V).lbl||V.veh),"mfDcTh("+i+",'"+rdId(V)+"')");});});return b?it('地図の AFV','選ぶと状態も入り、結果を乗員・乗客まで出す',b,'ij2W'):'';}
  return it('地図の目標','選ぶと TEM が入り、結果を部隊・車両・乗客に分けて出す',C.map(function(h,i){return bt(!!D.th&&JSON.stringify(D.th)===JSON.stringify(h),cvHx(h),"mfDcTh("+i+")");}).join(''),'ij2W');}
function cvDcInf(R){var D=DCG;if(!D.th||!D.dr||!R||R.dud)return '';var pv=/^(foxhole|shellhole|afv_cover|wall|hedge|emplaced)$/.test(D.temId)?0:R.tem,o=cvHex(D.th,lkOpp(D.fsd),{raw:D.dr,ci:iftR(R.fp,7).ci,tem:R.tem,nt:pv,drm:(D.cx?1:0)+dcAdd(),foot:1,afx:'A23.5',key:D});return o?'<div class="ij2Hd"><b>'+cvHx(D.th)+' の目標ごとの結果</b><small>同じ DR(D.8B)</small></div>'+o:'';}
function cvDcSelf(R){var D=DCG;if(!D.from||!R||!R.self||R.self.dud)return '';var o=cvHex(D.from,D.fsd,{raw:D.dr2,ci:iftR(30,7).ci,tem:D.stem,nt:D.stem,drm:3+(D.afph&&!D.opp?1:0)+(D.cx?1:0),foot:1,afx:'A23.5',key:D});return o?'<div class="ij2Hd"><b>投げた側 '+cvHx(D.from)+'</b><small>味方にも当たる(A23.6)</small></div>'+o:'';}
function cvDcV(){var D=DCG;return D.th&&D.vid?rdAll().filter(function(x){return x&&x.vid===D.vid;})[0]:null;}
function cvDcAfv(P){var D=DCG,V=cvDcV(),sd=lkOpp(D.fsd),o='';if(!V)return '';var op=cvOpp(sd);
  if(P.out==='af'&&D.tdr){var K=dcTk();if(!K||K.dud)return '';var rs=K.ef.result,k=rs==='KIA'?(K.ef.burn?'BURN':'ELIM'):rs==='IMMOBILIZATION'?'IMMOB':rs==='SHOCK'?'SHOCK':'';if(k)o+=it('地図の '+esc(rdV(V).lbl||V.veh),'結果を車両に入れる',cvVBtn(V,k,op));
    if(rs!=='KIA')o+=cvSpec(V,D.th,sd,{fp:30,dr:D.tdr,ro:rs==='SHOCK'});if(rs==='POSSIBLE_SHOCK')o+='<div class="rmNote">付随攻撃は、NTC に合格してショックにならなかった時だけ(D.8)</div>';}
  if(P.out==='crew'&&D.cdr&&D.cdr<dcX())o+=cvSpec(V,D.th,sd,{fp:30,dr:D.cdr,src:'新しい DR(C7.346)'});
  if(P.out==='area'){if(!D.cdr)o+=it('ほかの部隊への DR','AFV と乗員・乗客には効果なし。同じ Location の装甲のない部隊に 15 FP(C7.346)',drRow(0,"mfDcDr('cdr',"),'ij2W');else if(D.cdr>=dcX())o+=okBox(false,'不発','原 DR '+D.cdr);else{var t=cvTem(D.th);o+=cvHex(D.th,sd,{raw:D.cdr,ci:iftR(15,7).ci,tem:t,nt:t,drm:(D.cx?1:0),foot:1,afx:'C7.346',key:D})||'<div class="rmNote">ほかに当たる部隊はいない</div>';}}
  return o?'<div class="ij2Hd"><b>乗員・乗客・ほかの部隊</b><small>D.8 の表・C7.346</small></div>'+o:'';}
/* ---- 砲・LATW が車両に当たった後(D.8A): 地図の車両なら乗員も自動で。上から撃った OT は BU にも当たる(D5.311) ---- */
function cvMapV(id){var T=rfB();return T&&id?lkVehs(T.h,T.sd).filter(function(x){return x.veh===id;})[0]||null:null;}
/* ---- FT で AFV を狙う(A22.34・C7.34・C7.344) ---- */
function cvFtX(F){var x=10;try{var g=F.grps[0],m=swMap(),u=g.sw.filter(function(q){return m[q]&&m[q].id==='ft241';})[0];x=effXforShot(m[u],g,false);}catch(e){}return x;}
function ftBox(F){var T=rfB();if(IJ.terrOnly||!T||F.fireMode==='RESID'||!isAllFT(F))return '';var W=lkVehs(T.h,T.sd).filter(function(V){return !rdV(V).unarmored;}),mv=rfMovV(T);if(mv)W=W.filter(function(V){return V===mv;});if(!W.length)return '';var Q=IJ.fv||{},V=W.filter(function(x){return x.vid&&x.vid===Q.id;})[0],h='';
  h+='<div class="ij2Hd"><b>FT で AFV を狙う</b><small>歩兵などを撃つ代わり。To Kill の表で判定(A22.34)</small></div>';h+=it('狙う AFV','',W.map(function(x){return bt(V===x,esc(rdV(x).lbl||x.veh),"mfFv('id','"+rdId(x)+"')");}).join('')+(V?bt(false,'やめる',"mfFv('id','')"):''));if(!V)return h;
  var v=rdV(V),st=nmStOf(V),rng=fireShotRange(F),fp=rng<=1?24:12,ce=cvCeV(V),lt=Q.r&&Q.w&&Q.r<Q.w?'turret':'hull',fc=null,o0=IJ.tv;try{IJ.tv=V.veh;fc=faceNow();}catch(e){}finally{IJ.tv=o0;}
  var au=fc?fc.same?(Q.r&&Q.r<=2?'rear':'x'):fc[lt]:'x',re=Q.rear!=null?Q.rear:au==='rear',cn=Q.conc!=null?Q.conc:!!V.conc,mo=Q.mv!=null?Q.mv:V===mv,tk=(fp===24?8:4)+(ce?1:0)+(v.ot?2:0)+(re?1:0),hi=0;try{hi=fireHindTotal(F);}catch(e){}var dm=hi+(cn?2:0)+(mo?2:0),X=cvFtX(F);
  h+=it('背面(C7.21)','地図から: '+({front:'前面',side:'側面',rear:'背面'}[au]||'同じヘクスは色付きの目で'),bt(!re,'いいえ',"mfFv('rear',false)")+bt(!!re,'はい +1',"mfFv('rear',true)"));
  h+=it('目標','C7.344(隠蔽 +2・動いている +2)',bt(!!cn,'隠蔽 +2',"mfFv('conc',"+!cn+")")+bt(!!mo,'動いている +2',"mfFv('mv',"+!mo+")"));
  h+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">TK# <b style="color:#ffd24a">'+tk+'</b>　DRM <b>'+sg(dm)+'</b>　X# '+X+'</span><span class="rmSub">'+(fp===24?'基本 8':'遠距離で 4')+(ce?'・CE +1':'')+(v.ot?'・OT +2':'')+(re?'・背面 +1':'')+(hi?'・妨害 '+sg(hi):'')+'。AF は使わない。TK# と同じなら撃破、下なら炎上、原 DR 2 も炎上</span></span></div>';
  h+=it('<span style="color:#ff6a5a">赤</span>','',ryD6(Q.r||0,"mfFvD('r',"))+it('白','',ryD6(Q.w||0,"mfFvD('w',"))+(Q.r&&Q.w?'':it('','',bt(true,'🎲 2 つ振る',"mfFvD('rw',0)")));
  if(Q.r&&Q.w){var dr=Q.r+Q.w,m=dr+dm,k=dr===2||m<tk?'BURN':m===tk?'ELIM':'',op=cvOpp(T.sd);h+=it('車両 '+esc(v.lbl||V.veh)+': <b style="color:#ffd24a">'+({BURN:'炎上する残骸',ELIM:'撃破(乗員・乗客は生存の DR)'}[k]||'効果なし')+'</b>','DR '+dr+(dm?sg(dm):'')+'='+m+' 対 TK# '+tk,k?cvVBtn(V,k,op):'','ij2W');
    if(!k)h+=cvSpec(V,T.h,T.sd,{fp:fp,dr:dr,ce:shCe(),vul:!!v.ot&&shRed()>0})||it('付随攻撃','弱い乗員・乗客はいない','');if(dr>=X)h+='<div class="rmNote" style="color:#ff8a70">原 DR '+dr+' ≥ X# '+X+': FT は取り除く(A22.5)</div>';h+=it('','',bt(false,'やり直し',"mfFv('r',0)"));}
  return h;}
window.mfFv=function(k,v){var Q=IJ.fv||(IJ.fv={});if(k==='id')IJ.fv=v?{id:v}:{};else{Q[k]=v;if(k==='r')Q.w=0;}IJ.dirty=true;draw();};
window.mfFvD=function(k,v){var Q=IJ.fv||(IJ.fv={});if(k==='rw'){Q.r=ryRoll(0);Q.w=ryRoll(0);}else Q[k]=ryRoll(v);IJ.dirty=true;draw();};
/* ---- 乗客の軽対戦車兵器(D6.1): 乗車 +2(索引 Mounted Firer)・動いた車両 Case C・背後の炎(C13.81) ---- */
function cvLw(){if(!IJ.open||!IJ.sh||IJ.sh.k!=='latw')return null;var a=hexOfPx(S_LOS.pxA);if(!a||!rfRole(a))return null;var c=rfSel(a).c;return c&&c.k==='p'?c:null;}
function cvLwD(){var c=cvLw();if(!c)return null;var ph=phNow(),t=[],d=0;if(c.m!=='ht'){d+=2;t.push('乗車 +2(D6.72)');}var mph=ph==='dff'&&rfOwn(c.V);if(mph){d+=5;t.push('移動フェイズの射撃 Case B+C +5(D3.3)');}else if(ph==='afph'&&c.mv){d+=3;t.push('動いた車両 Case C +3(C5.3)');}return {c:c,d:d,t:t};}
(function(){var o=window.latwStatusDRM;if(typeof o==='function')window.latwStatusDRM=latwStatusDRM=function(){var r=o.apply(this,arguments);try{var q=cvLwD();if(q)r+=q.d;}catch(e){}return r;};})();
function cvLwNote(){var q=cvLwD();if(!q)return '';var w=latwData(),h=it('乗客が撃つ',(q.t.join('・')||'乗車の修正なし(D6.63)')+(q.c.mot?'。Motion・LOS の MP が少ない時の修正(C5.31〜C5.35)は手で':''),'');if(w&&w.backblast)h+='<div class="rmNote" style="color:#ffcc66">車両の中から撃つので、撃つと車両の中の全員が 1 FP の攻撃を受ける(Desperation、C13.8・C13.81)</div>';return h;}
function cvBack(){var L=S.latw,w=latwData(),a=hexOfPx(S_LOS.pxA);if(!w||!w.backblast||!L.th_result||!L.rd||!a)return '';var q=cvLw(),in1=!q&&L.inBuilding&&(!L.drm.backblast||L.drm.pinned);if(!q&&!in1)return '';var as=null;['f','e'].forEach(function(s){if(!as&&grpAt(a).some(function(e){return rdSd(e)===s&&e.grp;}))as=s;});if(shOn())as=shSd('A');if(!as)return '';var h={bd:a.bd,col:a.col,row:a.row,lv:a.lv||0},dr=L.rd,ci=iftR(1,7).ci,o='<div class="ij2Hd"><b>撃った側への攻撃(Desperation)</b><small>1 FP の列・TH の赤い目だけ・修正なし(C13.81)</small></div>';
  if(q){var V=q.V,by=cvPrc(V,h,as),r=cvLook(dr,ci);['ce','o','bu'].forEach(function(c){var U=(by[c]||[]).filter(function(u){return !q||rdAll().some(function(e){return e.grp===u.lk.g&&e.rd&&e.rd.k==='p';});});if(U.length)o+=it('乗客 '+cvNm(U)+': '+cvRes(r),'赤 '+dr,cvBtn(r,ci,cvRc(h,as,{cl:c==='bu'?'ce':c,v:V.vid,bv:c==='bu'?1:0,one:1})),'ij2W');});if(rdHasCrew(V)&&!nmStOf(V).aband)o+=cvCrew(V,as,r,ci,'赤 '+dr,false);}
  else o+=cvHex(h,as,{raw:dr,ci:ci,tem:0,drm:0,foot:1,afx:'C13.81',key:L});return o;}
/* ---- 地雷(B28): 入った・出たユニットへの攻撃 ---- */
var MNG=null;
function mnOn(){try{if(Object.keys(S_LOS.mineHexes||{}).length)return true;var f=(curScen()||{}).f||{};return Object.keys(f).some(function(n){return /地雷/.test(JSON.stringify(f[n]));});}catch(e){return false;}}
function mnRow(id,g){return mnOn()?rdRow('地雷原に入った・出た(B28.41)',rdB('地雷の攻撃',"mfMnOpen('"+(id||'')+"','"+(g||'')+"')")):'';}
window.mfMnOpen=function(id,g){var V=id?rdAll().filter(function(x){return x&&x.vid===id;})[0]:null,e=V||rdAll().filter(function(x){return x&&x.grp===g&&!x.veh;})[0];if(!e)return;var s=0;try{s=+(S_LOS.mineHexes||{})[e.boardId+':'+e.col+':'+e.row]||0;}catch(z){}var hk0=[e.boardId,e.col,e.row,rdTk()].join(':');if(!(MNG&&MNG.id===id&&MNG.g===g&&MNG.h===hk0&&(MNG.dr||MNG.t)))MNG={id:id,g:g,h:hk0,fp:/^(6|8|12)$/.test(String(s))?s:0,at:0,deep:false,dr:0,t:0,adr:0};try{mfRmClose();}catch(z){}RY.open=true;RY.mode='mn';RY.miss=null;ryDraw();};
window.mfMn=function(k,v){var G=MNG;if(k==='dr'||k==='adr')v=v||ryRoll(0)+ryRoll(0);if(k==='t')v=ryRoll(v);G[k]=v;G.uk=k==='t'||k==='adr'||k==='at'?G.uk:null;if(k==='fp'||k==='deep'){G.dr=0;}if(k==='at'||k==='deep'){G.t=0;G.adr=0;}if(k==='rst'){G.dr=0;G.t=0;G.adr=0;}ryDraw();};
function mnHTML(){var G=MNG,V=G.id?rdAll().filter(function(x){return x&&x.vid===G.id;})[0]:null,e=V||rdAll().filter(function(x){return x&&x.grp===G.g&&!x.veh;})[0],L=ryHead('💥 地雷原(B28)','マルチ判定に戻る'),R='';if(!e)return L+'<div class="rmNote">ユニットが地図にいません。</div>';
  var sd=rdSd(e),h={bd:String(e.boardId),col:e.col,row:e.row,lv:window.MF_FL&&!V?MF_FL.of(e):0},v=V&&rdV(V),st=V&&nmStOf(V),u0=V&&cvHull0(v),op=cvOpp(sd),cy=V&&/cycle|オートバイ|バイク/i.test((v.lbl||'')+(v.vtype||''));
  L+=it('攻撃を受けるユニット',cvHx(h)+(V?u0?'・装甲なし(車体 AF 0 も同じ、B28.42)':'・AFV':'・動いている部隊だけ(B28.411)'),'<b>'+esc(V?v.lbl||V.veh:nmGrpLbl(e.grp)+' '+(nmGrpText(e.grp)||''))+'</b>');
  L+=it('対人地雷(A-P)','強さ',bt(!G.fp,'なし',"mfMn('fp',0)")+[6,8,12].map(function(n){return bt(G.fp==n,n+' FP',"mfMn('fp',"+n+")");}).join(''));
  if(V&&!cy)L+=it('対戦車地雷(A-T)','数(その数以下の dr で爆発、B28.51)',[0,1,2,3,4,5].map(function(n){return bt(G.at===n,n?String(n):'なし',"mfMn('at',"+n+")");}).join(''));
  L+=it('Deep Snow','A-P は半分の FP と +1、A-T は数 −1 と +1(B28.3・B28.51)',bt(!G.deep,'いいえ',"mfMn('deep',false)")+bt(!!G.deep,'はい',"mfMn('deep',true)"));
  L+='<div class="rmNote">TEM・FFMO・FFNAM・隠蔽の半減はない(B28.3)。建物のヘクス辺・塹壕の移動・TB を通った時は攻撃されない(B28.44・B28.61)。出る時の攻撃で混乱・PIN になったら、出ずに止まる(B28.412)。</div>';
  var dx=G.deep?1:0,fp=G.deep?G.fp/2:G.fp,stop=false,dead=false;if(!G.fp&&!G.at)R+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">地雷の種類と強さを選んでください</span></span></div>';
  if(G.fp){R+=hd2('<b class="mgNo">①</b> 対人地雷 '+fp+' FP','DR'+(dx?' +1':''))+it('DR','',drRow(G.dr,"mfMn('dr',"),'ij2W');
    if(G.dr){var ci=iftR(fp,7).ci,m=G.dr+dx,r=cvLook(m,ci);if(!V)R+=it('部隊: '+cvRes(r),'DR '+G.dr+(dx?'+1='+m:'')+'・'+fp+' FP',cvBtn(r,ci,cvRc(h,sd,{cl:e.rd?rfCl(e.grp):'f',v:null,one:1,g:e.grp,mn:1})),'ij2W')+'<div class="rmNote">隠蔽は、混乱か損耗した時だけ失う(B28.411)。</div>';
      else{var k='',t;if(u0){var q=ASLFULL_OBA_UNARMEFF(m,ci,G.dr),uk=G.dr===2,ur=uk?shUk(cvK(G),V,q&&q.k,false):null;k=ur?ur.k:q&&q.k;t='★ Vehicle の行 DR '+m;if(uk)R+=shUkRow(cvK(G),V).replace(/mfShUk\(/g,'mfCvUk(');}else{k=/KIA/.test(r)?'IMMOB':'NONE';t='AFV は KIA で走行不能だけ(B28.42)。DR '+m+' → '+(r==='-'?'効果なし':r);}
        dead=/BURN|ELIM/.test(k);stop=k==='IMMOB';R+=it('車両 '+esc(v.lbl||V.veh)+': <b style="color:#ffd24a">'+({BURN:'炎上する残骸',ELIM:'撃破(PRC は生存の DR)',IMMOB:'走行不能'}[k]||'効果なし')+'</b>',t,dead||stop?cvVBtn(V,k,op):'','ij2W');
        if(stop)R+=cvSpec(V,h,sd,{fp:fp,ci:ci,dr:m,all:u0,nocrew:!u0,src:'走行不能になったので付随攻撃(B28.43)'})||'';else if(!dead&&rdOf(V).length)R+=it('乗員・乗客','走行不能か撃破の時だけ(B28.43)','');}}}
  if(V&&G.at&&!cy){var n=Math.max(0,G.at-dx);R+=hd2('<b class="mgNo">②</b> 対戦車地雷',stop||dead?'①で止まったので攻撃はない(B28.42)':'dr '+n+' 以下で爆発');
    if(!stop&&!dead&&(!G.fp||G.dr)){R+=it('dr','',ryD6(G.t,"mfMn('t',",n,n+1));if(G.t){if(G.t>n)R+=okBox(true,'爆発しない','dr '+G.t+' > '+n);else{R+=it('爆発: 36+ の列の DR','',drRow(G.adr,"mfMn('adr',"),'ij2W');
      if(G.adr){var cl=iftR(36,7).ci,a=0;if(!u0){var w=99;['front','side','rear'].forEach(function(f){var x=afvGetAF(v,f,'hull');if(typeof x==='number'&&x<w)w=x;});a=ASL_AERIAL_AF[w]||0;}var f1=G.adr+dx,f2=f1+a,c=cvLook(f2,cl),K=u0?(f1<=6?'BURN':'ELIM'):/^4KIA/.test(c)?'BURN':/KIA/.test(c)?'ELIM':'IMMOB';
        R+=it('車両 '+esc(v.lbl||V.veh)+': <b style="color:#ffd24a">'+{BURN:'炎上する残骸',ELIM:'撃破(PRC は生存の DR)',IMMOB:'走行不能'}[K]+'</b>','DR '+f1+(a?' + Aerial AF '+a+' = '+f2:'')+(u0?'。装甲なしは自動で撃破、6 以下は炎上':' → '+(c==='-'?'KIA でない':c))+'(B28.52)',cvVBtn(V,K,op),'ij2W');
        if(K==='IMMOB')R+=cvSpec(V,h,sd,{fp:16,dr:f1,nocrew:true,src:'走行不能なので 16 FP の付随攻撃(B28.52)'})||'';}}}}}
  if(G.dr||G.t)R+=it('','',bt(false,'やり直し',"mfMn('rst',1)"));return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
window.MF_MN={on:mnOn,row:mnRow,g:function(){return MNG;}};
/* 編成が持つ軽対戦車兵器(PSK・ATR など)を「撃つ武器」に。乗客は PIAT と、危険を受けて撃つ SCW だけ、Rider は SW を使えない(D6.1・D6.22) */
function cvLat(e,h){if(!e.grp)return [];var g=nmGeActive(e.grp)||nmGeSaved(e.grp)||{};return (g.latw||[]).map(function(x){return typeof x==='string'?x:x&&x.id;}).filter(function(id){var w=LATW_DATA.filter(function(q){return q.id===id;})[0];if(!w)return false;if(!e.rd||!rfRole(h))return true;return e.rd.k==='p'&&(!!w.scw||id==='piat');});}
/* FT は固有の FP と合わせられない(A22.31)。分隊は別の攻撃で固有の FP も撃てる(A22.3) */
function ftHas(){var a=hexOfPx(S_LOS.pxA);if(!a)return false;return rfAt(a).some(function(e){return !(rfRole(a)==='A'&&rfSkip(a,e))&&!e.rd&&(nmGeList(e.grp).sw||[]).some(function(u){return /^ft/i.test(u);});});}
function ftRow(){if(!ftHas())return '';return it('FT の撃ち方','FT は固有の FP と合わせられない。分隊は別々に撃てる(A22.3・A22.31)',bt(!IJ.noft,'FT で撃つ',"mfFtN(false)")+bt(!!IJ.noft,'固有の FP で撃つ',"mfFtN(true)"));}
window.mfFtN=function(v){IJ.noft=v;IJ.fv={};IJ.dirty=true;IJ.prepKey=null;draw();};
/* Unlikely Kill(A7.309)の dr を OBA・DC・地雷の結果に入れる。同じ画面の中では車両ごとに 1 つ */
var CVK=null;function cvK(k){CVK=k||{};return CVK;}
window.mfCvUk=function(id,d){var k=null;if(RY.mode==='oba'){var s=obSl()[OBG.i],hx=s&&s.m&&s.m.hx||{},V=rdAll().filter(function(x){return x&&x.vid===id;})[0];ASLFULL_OBA_HEXES(OBG.i).forEach(function(x){if(V&&hx[x.k]&&hx[x.k].res&&cvHas({bd:x.bd,col:x.c,row:x.r})&&['f','e'].some(function(z){return lkVehs({bd:x.bd,col:x.c,row:x.r,lv:0},z).indexOf(V)>=0;}))k=hx[x.k].res;});}else k=RY.mode==='mn'?MNG:DCG;if(!k)return;if(!k.uk)k.uk={};k.uk[id]=ryRoll(d);try{saveState();}catch(e){}ryDraw();};
