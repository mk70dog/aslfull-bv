/* ---------- v625(sample-ui90): 機関銃で AFV を撃つ To Kill(A9.6・A9.61・D3.54)と、残骸への白兵戦(D10.1・A11.31) ----------
   車両: 主武装(MA)が機銃の車両だけ(D3.54)。どの機銃が MA か・ROF・B# はカウンターの左下。歩兵の SW の機関銃は車両を 1 丁だけで撃つ(FG 不可)。
   To Hit は Vehicle の黒、To Kill は AP 表の MG 4(12.7mm は 5)、CH なし(C3.7)。TK# と同じならスタン(BU でも)。作り方 dev/a2_build90.py */
var VMA={afv_spw2511_ge:['aamg',1],afv_spw2501_ge:['aamg',1],afv_spw251smg_ge:['cmg',3],afv_spw250smg_ge:['cmg',3],afv_t40_sov:['cmg',1],afv_t37_sov:['cmg',1],afv_ba20_sov:['cmg',1],afv_ba64b_sov:['cmg',1],afv_pz1b_ge:['cmg',1,11],afv_ft17m_ge:['cmg',1],afv_kfz13_ge:['aamg',1],afv_psw221_ge:['cmg',1],afv_t26a_fin:['cmg',1],afv_t37_fin:['cmg',1],afv_ba20_fin:['cmg',1],afv_kfz4_ge:['aamg',1],afv_gaz4maa_sov:['aamg',2],afv_gaz4maa_r_fin:['aamg',2]};
window.MF_VMA=VMA;
function vmArm(v){return !!v&&!v.unarmored&&cvAf(v).length>0;}
/* 判定パネルの間だけ、MA が機銃の車両にも「主砲」のデータを作る(前は FP 0 になっていた) */
(function(){var o=window.afvToGunData;window.afvToGunData=function(v){var r=o.apply(this,arguments);if(r||!v||v.ma)return r;var m=v.mg||{},w=VMA[v.id],id='veh_ma_'+v.id;if(!(m.cmg||m.bmg||m.aamg||m.rmg)||!(IJ.open||S.gun&&S.gun.gunId===id))return r;
  return {id:id,lbl:T(v.lbl)+(w?' '+w[0].toUpperCase():''),minRange:0,gs:0,gsType:'AT',gunCategory:'VEH',nat:v.nat,cal:8,thType:'ve',mount360:v.turretType==='T',qsu:false,ctrCode:null,isVehicleMA:true,turretType:v.turretType,afvId:v.id,targetSize:v.targetSize,rof:w?w[1]:0,b:w&&w[2]||12,x:99,pp:'—',m:8,ch:3,repairNum:1,ife:0,noIF:false,ammo:[{type:'AP',he:0,deplete:0,lbl:'MG'}],th:null,thRed:null,thItt:null,thRedItt:null,attBands:[],ordKind:'MG',mgw:w?w[0]:null,maxTH:w&&w[0]==='aamg'?8:12,mgFp:w?m[w[0]]:0};};
  var tk=window.mgAtrOrdnanceTK;window.mgAtrOrdnanceTK=function(k){var n=tk.apply(this,arguments);if(n!=null&&k==='MG'){var g=gunData();if(g&&g.cal===13)n+=1;}return n;};
  var cf=window.gunVttCollatFp;window.gunVttCollatFp=function(g){return g&&g.ordKind==='MG'?g.mgFp||g.ife||0:cf.apply(this,arguments);};})();
/* 歩兵の SW: 機関銃と、SW として持つ ATR */
var VMC={};
window.MF_MGO=function(id){var m=/^mgo_(.+)$/.exec(String(id||''));if(!m)return null;if(VMC[id])return VMC[id];var s=SWT.filter(function(x){return x.id===m[1];})[0];if(!s)return null;var nat=[].concat(s.nat||[]).join('/'),q;
  if(/^atr/.test(s.id)){var a0=LATW_DATA.filter(function(x){return x.id===({atr_sw_fin_b:'atr_fin_b',atr_sw_fin_l:'atr_fin_l'}[s.id]||'atr');})[0];if(!a0)return null;q=Object.assign({},a0,{id:id,nat:nat,lbl:s.lbl,atr:1,rof:s.rof||0});if(s.id==='atr_sw_ge')q.ammo=[{type:'AP',deplete:0,lbl:'AP',tk:a0.ammo[0].tk}];return VMC[id]=q;}
  var r=/(\d+)-(\d+)/.exec(s.lbl);if(!r||!/^[lmh]mg/.test(s.id))return null;var n=+r[2],b=/\.50/.test(s.lbl)?5:4,th=[];for(var i=1;i<=n;i++)th.push(i<=6?10:i<=12?9:6);
  return VMC[id]={id:id,lbl:s.lbl,nat:nat,cal:b===5?13:8,pp:s.pp,ammo:[{type:'AP',deplete:0,lbl:'MG',tk:{'0-1':b+2,'2':b+1,'3-6':b+1,'7-18':b}}],backblast:false,oneShot:false,scw:false,rng:n,requiresMMC:false,availIdx:0,th:th,infantryBuilding:null,malfThreshold:s.b,malfType:'break',malf:'B'+s.b,note:'',mg:1,mgFp:s.fp,rof:s.rof||0};};
function vmTv(){var b=hexOfPx(S_LOS.pxB),T=b&&!IJ.terrOnly?rfB():null;return T?lkVehs(T.h,T.sd).filter(function(e){return vmArm(rdV(e));}):[];}
/* この SW を撃つ部隊(持ち主)。使えない理由があれば w */
function vmOwn(sid){var a=hexOfPx(S_LOS.pxA),R=[];if(!a)return R;var smc=0,L=grpAt(a).filter(function(e){return e.grp&&!e.veh&&!e.gun;});L.forEach(function(e){(nmGeList(e.grp).items||[]).forEach(function(x){if(x.kind==='smc'&&!x.broken&&!x.pinned)smc++;});});
  L.forEach(function(e){var g=nmGeActive(e.grp)||nmGeSaved(e.grp)||{},I=nmGeList(e.grp).items||[];(g.sw||[]).forEach(function(u){if(nmGeSwBase(u).id!==sid)return;var p=(g.swOwner||{})[u],x=p==null?null:I.filter(function(y){return y.pid===p;})[0],w='';
    if(x?x.broken:I.length&&I.every(function(y){return y.broken;}))w='持ち主が混乱している';else if(/^atr/.test(sid));else if(e.rd)w='車両に乗っている部隊の射撃は FP が半分';else if((x&&x.pinned)||!x&&I.length&&I.every(function(y){return y.pinned||y.broken;}))w='PIN の部隊は FP が半分';else if(x&&x.kind==='smc'&&!x.hero&&!isHr({kind:'smc',lbl:x.label})&&smc<2)w='指揮官 1 人が撃つと FP が半分(A9.12)';R.push({e:e,x:x,w:w});});});return R;}
window.MF_MGS=function(){try{if(!vmTv().length)return [];var S0={},R=[],a=hexOfPx(S_LOS.pxA);(a?grpAt(a):[]).forEach(function(e){if(!e.grp||e.veh||e.gun)return;var g=nmGeActive(e.grp)||nmGeSaved(e.grp)||{};(g.sw||[]).forEach(function(u){var id=nmGeSwBase(u).id;if(S0[id]||!rfSw(a,e,id))return;S0[id]=1;var w=MF_MGO('mgo_'+id);if(w)R.push({k:'latw',id:'mgo_'+id,lbl:w.lbl+(w.mg?' で AFV を(To Kill)':'')});});});return R;}catch(e){console.log('MF_MGS',e);return [];}};
window.MF_VMS=function(id){var v=nmAfv(id)||{};if(v.ma)return (v.lbl||id)+' 主砲';var w=VMA[id];return w&&vmTv().length?(v.lbl||id)+' '+w[0].toUpperCase()+' で AFV を(To Kill)':'';};
window.MF_ATRG=function(){try{var h=IJ.open&&hexOfPx(S_LOS.pxA),t=h&&grpStack(h);return !!t&&t.nat==='GER';}catch(e){return false;}};
/* 撃てない理由(A9.61: 通常射程の中・FP が半分にならない時だけ) */
function vmWhy(){var s=IJ.sh;if(!s)return '';var ph=phNow();
  if(s.k==='latw'){var w=MF_MGO(s.id);if(!w)return '';if(w.mg){if(S.latw.tgtType!=='vehicle')return '歩兵・砲は「歩兵・SW の射撃」で撃つ(IFT)';if(S.latw.range>w.rng)return '通常射程 '+w.rng+' ヘクスの外(A9.61)';if(ph==='afph')return 'AFPh は FP が半分になるので撃てない(A9.61)';if(S.latw.drm.tgtConc)return '隠蔽した目標には FP が半分になるので撃てない(A9.61)';}
    var O=vmOwn(s.id.slice(4));if(O.length&&O.every(function(o){return o.w;}))return O[0].w+(w.mg?'ので撃てない(A9.61)':'');return '';}
  if(s.k!=='ma')return '';var g=gunData();if(!g||g.ordKind!=='MG'||S.gun.tgtType!=='ve')return '';var v=nmAfv(S.gun.tgtVehId);if(v&&!vmArm(v))return '装甲のない車両は「機銃」で撃つ(IFT の ★、A9.6)';
  if(S.gun.range>g.maxTH)return '通常射程 '+g.maxTH+' ヘクスの外(A9.61・D1.8)';if(S.gun.drm.concealed)return '隠蔽した目標には FP が半分になるので撃てない(A9.61)';var e=vmEh(s),bd=g.ordKind==='MG'&&IJ.bf&&ph!=='afph';if(bd)return 'Bounding First Fire は FP が半分になるので撃てない(A9.61・D3.52)';if(e&&nmStOf(e).mv==='mot'&&ph!=='afph')return 'Motion の射撃は FP が半分になるので撃てない(A9.61)';return '';}
function vmEh(s){var a=hexOfPx(S_LOS.pxA);return a?rdAll().filter(function(e){return e.veh===s.id&&String(e.boardId)===String(a.bd)&&e.col===a.col&&e.row===a.row;})[0]||null:null;}
window.MF_MGNO=function(){var w=vmWhy();if(!w)return false;btToast(w);return true;};
/* 機銃の To Kill には CH がない(C3.7) */
window.MF_MGCH=function(isL){var G=isL?S.latw:S.gun,w=isL?latwData():gunData();if(G.th_result&&G.th_result.isCH&&w&&(isL?w.mg:w.ordKind==='MG'))G.th_result.isCH=false;};
/* パネルの注意と、ROF・残留火力 */
window.MF_MGROW=function(){var s=IJ.sh;if(!s)return '';var isL=s.k==='latw',w=isL?MF_MGO(s.id):s.k==='ma'?gunData():null;if(!w||!(isL?w.mg||w.atr:w.ordKind==='MG'))return '';var mg=isL?!!w.mg:true,G=isL?S.latw:S.gun,th=G.th_result,h='',y=vmWhy();
  if(y)h+='<div class="rmNote" style="color:#ffcc66">'+esc(y)+'</div>';else if(mg)h+='<div class="rmNote">この機関銃だけで、AFV 1 台を狙うと宣言して撃つ。TK DR が TK# と同じなら乗員はスタン(A9.61)。CH はない(C3.7)</div>';
  if(!th||th.dr==null)return h;var bk=th.dr>=(isL?w.malfThreshold:w.b),r=!bk&&w.rof>0&&G.rd<=w.rof,pin=isL&&!!S.latw.drm.pinned;if(bk)return h+it('故障','原 DR '+th.dr+' ≥ B'+(isL?w.malfThreshold:w.b),'');if(isL||mg)h+=it(r&&!pin?'ROF が残る: もう一度撃てる':'ROF なし: この射撃で終わり','赤 '+G.rd+' 対 ROF '+w.rof+(isL?'(A9.2)':'(D3.5)'),'');
  if(mg&&!r&&phNow()==='dff'){var b=hexOfPx(S_LOS.pxB),n=vmRes(w.mgFp||w.ife||0,G.drm.hinder||0);if(b&&n)h+=it('残留火力 '+n+'FP','ROF をなくした機関銃の FP '+(w.mgFp||w.ife)+'(A8.2)'+(G.drm.hinder?'・妨害 +'+G.drm.hinder+' で列を下げた':''),bt(false,'地図に置く',"mfResPut('"+b.bd+"',"+b.col+","+b.row+","+n+","+(b.lv||0)+")"));}return h;};
/* A8.2: 攻撃の列の半分(端数は下の列)。妨害などの正の修正 1 ごとに 1 列下げる(A8.26) */
function vmRes(fp,m){var C=[1,2,4,6,8,12,16,20,24,30,36],q=C.filter(function(x){return x<=fp;}).pop()/2,i=-1;C.forEach(function(x,k){if(x<=q)i=k;});i-=Math.max(0,m);return i>=0?C[i]:0;}
/* 残骸への白兵戦: 敵の側に残骸を CE・放棄・走行不能の車両として置いて、車両のいる白兵戦(1 つずつ交互)を始める */
window.MF_WKCC=function(h){return h.lv?[]:akList(h).map(function(x){return ['fire','白兵戦で残骸を攻撃: '+(rdV({veh:x.r.v}).lbl||x.r.v),'燃えていない残骸は元の車両として攻撃できる(D10.1)。変わるのは炎上した時だけ。CCPh に','ccwk'+x.i];});};
window.MF_WKGO=function(h,sd,i){akClr();var k=mnK({boardId:String(h.bd),col:h.col,row:h.row}),r=wkRs(k)[i];if(!r||r.fi)return;var af=vmArm(rdV({veh:r.v})),e={boardId:String(h.bd),col:h.col,row:h.row,veh:r.v,gun:null,grp:null,facing:r.f||0,tca:r.f||0,ce:true,vid:'wk'+Date.now().toString(36),st:{aband:1,wk:{k:k,i:i}}};if(af)e.st.imm=1;if(r.b)e.st.bp={e:r.b.e,v:r.b.v};nmSideList(lkOpp(sd)).push(e);AKG={cc:1};if(!lkSq(h,sd))akClr();};
function vmWk(V,burn){var w=V.e.st.wk,L=wkRs(w.k);if(burn&&L[w.i]&&!L[w.i].fi){try{nmBkSnap('残骸が炎上');}catch(e){}akFire(w);V.gone=true;V.out='炎上する残骸';}}
(function(){var o=window.mfRyClose;window.mfRyClose=function(){var r=o.apply(this,arguments);if(AKG&&AKG.cc){akClr();try{Draw();}catch(e){}}return r;};})();
window.MF_VMT={cc:function(){return CCG;},why:vmWhy,own:vmOwn,res:vmRes};
