/* ---------- v605(sample-ui70): 煙を取り除く時期(A24.11・A24.4)を自動に。DC・砲で鉄条網と道路封鎖を壊す(B26.51・B29.5) ----------
   煙(S_LOS.smk2 の c): own=置いた側の国籍、so=置いたターン(cur*2+half)、sp=そのフェイズ、pf=PFPh の始めの処理を済ませたターン。
   どのターンまで済んだかを c に持つので、同期した 2 台や、フェイズを戻して進めた時も二重にならない。対戦(アプリが相手)は envPhase が行うので触らない。 */
var SMP=['rph','pfph','mph','dfph','afph','rtph','aph','ccph'];
function smOrd(){var t=S.turn||{};return (t.cur||1)*2+(t.half||0);}
function smNats(){var c=curScen(),a=c&&c.atk,f=(c&&c.f)||{};return [a,Object.keys(f).filter(function(n){return nmSuSide(n)!==nmSuSide(a);})[0]];}
function smPhs(o){return smNats()[o%2];} /* そのターンの手番の側 */
function smStamp(c){if(c.so!=null)return;var o=smOrd(),p=rdPh(),i=SMP.indexOf(p);c.so=o;c.sp=p;c.pf=i>=1?o:o-1;if(!c.own)c.own=p==='dfph'?smNats()[(o+1)%2]:smPhs(o);}
function smTick(){var A=window.ASLFULL_SMK_API;if(!A||!S.turn||!curScen()||!curScen().atk)return;if(window.ASLFULL_BATTLE&&ASLFULL_BATTLE())return;var L=A.list();if(!L.length)return;var o=smOrd(),i=SMP.indexOf(rdPh()),rm=[],fl=[];
  L.slice().forEach(function(c){if(c.drift)return;if(c.so==null){smStamp(c);return;}
    if(c.typ==='gren'){if(o>c.so||o===c.so&&i>2&&SMP.indexOf(c.sp)<=2){A.del(c);rm.push(mnNm(mnK({bd:c.bd,col:c.col,row:c.row})));}return;} /* A24.11・D13.35: 攻撃側の MPh の終わり */
    for(var q=c.pf+1;q<=o;q++){if(q===o&&i<1)break;c.pf=q;if(nmSuSide(smPhs(q))!==nmSuSide(c.own))continue; /* A24.4: 置いた側の次の PFPh の始め */
      if(c.disp){A.del(c);rm.push(mnNm(mnK({bd:c.bd,col:c.col,row:c.row})));break;}c.disp=true;c.level=Math.max(1,c.level-1);fl.push(mnNm(mnK({bd:c.bd,col:c.col,row:c.row}))+' +'+c.level);}});
  if(!rm.length&&!fl.length)return;A.rebuild();rdSave();if(S_LOS.pxA&&S_LOS.pxB)setTimeout(function(){try{LosRunPixel();}catch(e){}},0);
  setTimeout(function(){btToast((rm.length?'煙を取り除いた: '+rm.join('・')+'(A24.11・A24.4)':'')+(rm.length&&fl.length?'。':'')+(fl.length?'煙を Dispersed に裏返した: '+fl.join('・')+'(A24.4)':''));},700);}
function smJ(n){return NATJ[n]||n||'?';}
function smSub(c){if(c.drift)return '';smStamp(c);if(c.typ==='gren')return '<span class="rmSub" style="display:block">この MPh の終わりに自動で取り除く(A24.11)</span>';return '<span class="rmSub" style="display:block">次の'+esc(smJ(c.own))+'の PFPh の始めに'+(c.disp?'取り除く':'裏返して +'+Math.max(1,c.level-1))+'(A24.4)</span>';}
function smOwn(c){if(c.drift||c.typ==='gren')return '';return '<button class="rmB" style="width:auto" onclick="event.stopPropagation();mfSmOwn(\''+c.id+'\')">'+esc(smJ(c.own))+' ⇄</button>';}
window.mfSmOwn=function(id){var c=ASLFULL_SMK_API.list().filter(function(z){return z.id===id;})[0],N=smNats();if(!c)return;c.own=nmSuSide(c.own)===nmSuSide(N[0])?N[1]:N[0];rdSave();try{mfRmRe();}catch(e){}};
window.MF_SM={tick:smTick,sub:smSub,own:smOwn};
/* ---- 道路封鎖・鉄条網を消す ---- */
function obDel(w,k){if(w==='w'){delete (S_LOS.wireHexes||{})[k];rdAll().forEach(function(e){if(e&&e.st&&e.st.wire&&mnK(e)===k)delete e.st.wire;});}else delete (S_LOS.rbHexes||{})[k];rdSave();}
function obBtn(f,t){return '<button class="rmB on" style="width:auto" onclick="event.stopPropagation();'+f+'">'+t+'</button>';}
/* ---- DC(B26.51・B29.5): 置いた DC だけ。鉄条網は原 DR 5 以下、道路封鎖はそのヘクス辺を通して置いた時の Final KIA(ヘクス辺の TEM は置いた DC に効かない A23.1、CX +1) ---- */
function dcHk(h){return h?h.bd+':'+h.col+':'+h.row:'';}
function dcRb(a,b){return rbSides().filter(function(r){return r.a===a&&r.b===b||r.a===b&&r.b===a;})[0]||null;}
function dcObCand(F,see,o){if(F.lv)return;var a=dcHk(F),nb=[];try{nb=losMoveNeighborsColRow(+F.col,+F.row);}catch(e){}nb.forEach(function(n){if(!n)return;var h={bd:String(F.bd),col:n.col,row:n.row,lv:0},k=dcHk(h);if((wrAt(k)||dcRb(a,k))&&!see[JSON.stringify(h)]){see[JSON.stringify(h)]=1;o.push(h);}});}
function dcObst(R){var D=DCG;if(!D.th||!D.from||!D.dr||!R||R.dud||D.th.lv)return '';var k=dcHk(D.th),r=dcRb(dcHk(D.from),k),h='';
  if(D.obD)return okBox(true,D.obD);if(!wrAt(k)&&!r)return '';if(D.way!=='place')return '<div class="rmNote">鉄条網・道路封鎖は、置いた DC でしか壊せない(B26.51・B29.5)</div>';
  if(wrAt(k))h+=D.dr<=5?it('鉄条網','原 DR '+D.dr+' ≤ 5 = KIA(B26.51)',obBtn("mfDcOb('w')",'取り除く')):it('鉄条網','原 DR '+D.dr+'。5 以下でなくなる(B26.51)','残る');
  if(r){var m=D.dr+(D.cx?1:0),q=cvLook(m,iftR(30,7).ci);h+=it('道路封鎖('+esc(mnNm(r.a))+')','30 FP・DR '+m+' → '+esc(q||'効果なし')+'(B29.5)',/KIA/.test(q)?obBtn("mfDcOb('r')",'取り除く'):'残る');}
  return h;}
window.mfDcOb=function(w){var D=DCG,k=dcHk(D.th),r=dcRb(dcHk(D.from),k);if(w==='w')obDel('w',k);else if(r)obDel('r',r.id);var t=w==='w'?mnNm(k)+' の鉄条網を取り除いた':'道路封鎖を取り除いた',left=w==='w'?r:wrAt(k);D.obD=left?'':t;btToast(t);ryDraw();};
/* ---- 砲・車両の主砲(B29.5): 直接射撃は ITT、道路封鎖のヘクスの中心を狙い、LOS(中心の先も)がその辺を通ること。TEM +2 だけで命中を別に見る。迫撃砲(間接射撃)は IFT に +2 だけ ---- */
function rbCross(r,A){var a=r.a.split(':'),b=r.b.split(':');if(!r.b)return false;var c=hexC(a[0],+a[1],+a[2]),d=hexC(b[0],+b[1],+b[2]),s=hexC(A.bd,A.col,A.row),nx=d.x-c.x,ny=d.y-c.y,l=Math.hypot(nx,ny)||1,ux=c.x-s.x,uy=c.y-s.y,dn=ux*nx+uy*ny;if(!ux&&!uy||Math.abs(dn)<1e-6)return false;
  var mx=nx/2,my=ny/2,t=(mx*nx+my*ny)/dn,px=t*ux-mx,py=t*uy-my;return Math.hypot(px,py)<=l*0.2887+1.5;}
function rbShot(){var g=S.gun,gd=gunData(),th=g.th_result,d=g.drm,A=hexOfPx(S_LOS.pxA),B=hexOfPx(S_LOS.pxB);if(!gd||!th||th.fizzle||th.dr==null||g.ife_mode||!A||!B||!/^(HE|HEAT)$/.test(g.ammoType||''))return '';var ty=g.tgtType||gd.thType,mt=gd.gsType==='MTR',k=dcHk(B);if(ty!=='inf'&&!(mt&&ty==='area'))return '';
  if(IJ.rbD&&IJ.rbD.th===th&&IJ.rbD.t)return okBox(true,IJ.rbD.t);var ir=g.ift_result;if(ir&&(ir.type||ir.ci==null))ir=null;
  return rbSides().map(function(r){if(ty==='area'?r.a!==k&&r.b!==k:r.a!==k)return r.b===k&&ty!=='area'?'<div class="rmNote">道路封鎖を撃つには、カウンターのある '+esc(mnNm(r.a))+' を狙う(B29.5)</div>':'';var nm='道路封鎖('+esc(mnNm(r.a))+(r.b?'–'+esc(mnNm(r.b)):'')+')';
    if(ty==='area'){if(!th.hit||!ir)return '';var m2=ir.dr+(ir.chApplied?-2:2),q2=cvLook(m2,ir.ci);return it(nm,'間接射撃: TEM +2 だけ。DR '+m2+' → '+esc(q2||'効果なし'),/KIA/.test(q2)?obBtn("mfRbShot('"+r.id+"')",'取り除く'):'残る');}
    if(!rbCross(r,A))return it(nm,'LOS がこのヘクス辺を通らない(B29.5)','壊せない');
    var x=(th.drm!=null?th.drm-gunTotalDRM():0)+shWith({ffmo:false,ffnam:false,hazardous:false,mfTb:0,tem:2,temId:'wall',tgtInWoods:false,elev:'same',concealed:false,tgtIsGun:false,tgtHIP:false,hexCECrew:false,tgtCrewCE:false,vehTgt:false,ftTargetCarrier:0},gunTotalDRM),ok=th.dr===2||th.dr+x<=th.thNum,tx='TEM +2: '+th.dr+(x?sg(x):'')+'='+(th.dr+x)+' 対 TH# '+th.thNum;
    if(!ok)return it(nm,tx,'外れ');var dr=ir?ir.dr:IJ.rbD&&IJ.rbD.th===th?IJ.rbD.dr:0,am=(gd.ammo||[]).filter(function(z){return z.type===g.ammoType;})[0]||{},ch=!!th.isCH,fp=g.ammoType==='HEAT'?gunHeatFp(gd)*(ch?2:1):ch?am.chFp:am.ittFp,ci=ir?ir.ci:iftR(fp||0,7).ci;
    if(!dr)return it(nm,'命中('+tx+')。IFT の DR(同じヘクスの部隊にも命中なら、先に ② を振って同じ DR を使う)',[2,3,4,5,6,7,8,9,10,11,12].map(function(v){return bt(false,String(v),'mfRbDr('+v+')','min-width:30px');}).join('')+bt(false,'🎲','mfRbDr(0)'),'ij2W');
    var m=dr+(ch?-2:0),q=cvLook(m,ci);return it(nm,'命中('+tx+')。IFT DR '+m+(ch?'(CH −2)':'')+' → '+esc(q||'効果なし'),/KIA/.test(q)?obBtn("mfRbShot('"+r.id+"')",'取り除く'):'残る');}).join('');}
window.mfRbDr=function(v){IJ.rbD={th:S.gun.th_result,dr:v||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6)};draw();};
window.mfRbShot=function(id){obDel('r',id);IJ.rbD={th:S.gun.th_result,t:'道路封鎖を取り除いた(B29.5)'};btToast('道路封鎖を取り除いた');draw();};
