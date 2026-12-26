/* ---------- v606(sample-ui71): 風(B25.63〜.651)と漂う煙(A24.61・A24.62)を対戦以外の地図でも。Set DC を仕掛ける・起爆する(A23.7・A23.71) ----------
   風の強さ・向きは今までどおり S.aslFire(火災の計算と共通)。S_LOS.wx はその写し(2 台で同期する)と、漂う煙をどこまで置いたか:
   f・d=強さと風下の角度、gu=Gusts のプレイヤーターン、wc=Wind Change DR を振ったプレイヤーターン、af=漂う煙を置いた最後の AFPh(1=ゲームの最初の RPh)、sg=その時の風 */
var WDN={none:'無風',mild:'Mild Breeze',heavy:'Heavy Winds'},WDL=null,WDG={};
function wdX(){return S_LOS.wx||(S_LOS.wx={});}
function wdE(){try{return ASLFULL_FIRE_ENV();}catch(e){return {force:'none',ang:null,st:{}};}}
function wdSig(){var e=wdE();return e.force+'/'+(e.ang==null?'':(+e.ang).toFixed(1));}
/* 風の写しを合わせる: 相手の iPad から来た風は S.aslFire へ、こちらで変えた風は S_LOS.wx へ */
function wdSync(){var x=wdX(),a=wdE().st||(S.aslFire=S.aslFire||{});var sc=S.scen&&S.scen.sel;if(x.at&&x.sc!==sc)return; /* シナリオを替えている途中 */if(a.sc&&a.sc!==sc){a.wind=x.f||null;a.dir=x.d==null?null:x.d;a.ec=null;a.wlast='';WDL=null;} /* 前のシナリオの風・EC を持ち越さない */
  a.sc=sc;var s=(a.wind||'')+'|'+(a.dir==null?'':a.dir),r=(x.f||'')+'|'+(x.d==null?'':x.d);if(s===r){WDL=s;x.at=1;x.sc=sc;return;}
  if(x.at&&(WDL===null||s===WDL)){a.wind=x.f||null;a.dir=x.d==null?null:x.d;WDL=r;}else{x.f=a.wind||'';x.d=a.dir==null?null:a.dir;x.at=1;x.sc=sc;WDL=s;}}
function wdAll(){try{return window.__v433();}catch(e){return null;}}
function wdGust(){S_LOS.smk2=(S_LOS.smk2||[]).filter(function(c){if(c.typ==='gren')return true;if(c.disp)return false;c.disp=true;c.level=Math.max(1,c.level-1);return true;});} /* A24.62。Blaze の煙は影響なし(B25.651) */
var WDB=0;
function wdTick(){if(WDB)return;WDB=1;try{wdTick2();}finally{WDB=0;}}
function wdTick2(){if(!S.turn||!curScen()||!curScen().atk||!window.ASLFULL_SMK_API)return;if(window.ASLFULL_BATTLE&&ASLFULL_BATTLE())return;var Z=wdAll();if(!Z)return;wdSync();
  var x=wdX(),o=smOrd(),i=SMP.indexOf(rdPh()),e=wdE(),b=JSON.stringify(S_LOS.smk2||[]),msg=[],L=[];if(i<0)return;
  var dr=function(){return (S_LOS.smk2||[]).filter(function(c){return c.drift;});},sg=wdSig();
  if(e.force==='heavy'&&(S_LOS.smk2||[]).length){S_LOS.smk2=[];msg.push('Heavy Winds: 煙を全部取り除いた(A24.6)');}
  if(x.sg!==sg){if(dr().length){S_LOS.smk2=S_LOS.smk2.filter(function(c){return !c.drift;});if(!msg.length)msg.push('風が変わったので漂う煙を取り除いた(A24.61)');}x.sg=sg;}
  Z.driftSync({}); /* 元の煙がなくなった・Dispersed になった分を減らす */
  var t=i>=4?o:o-1; /* 済んだはずの最後の AFPh の始め */
  if(o===2&&i===0){if(e.force==='mild'){var had=dr().length;Z.driftPlace({},L);if(dr().length!==had)msg.push('漂う煙 '+dr().length+' 個を風下へ(A24.61)');}x.af=1;}
  else if(x.af==null||x.af>o)x.af=t; /* 途中から始めた・ターンを戻した */
  else if(x.af<t){if(x.gu===t){wdGust();msg.push('Gusts: AFPh の始めにもう一度、煙を薄くした(A24.62)');Z.driftSync({});}x.af=t;if(e.force==='mild'){Z.driftPlace({},L);if(dr().length)msg.push('漂う煙 '+dr().length+' 個を風下へ(A24.61)');}}
  var c=S_LOS.setDcM||{};Object.keys(c).forEach(function(k){var n=(S_LOS.setDc||{})[k]||0;if(!n)delete c[k];else if(c[k].length>n)c[k]=c[k].slice(0,n);});
  if(JSON.stringify(S_LOS.smk2||[])!==b){Z.smkRebuild();rdSave();if(S_LOS.pxA&&S_LOS.pxB)setTimeout(function(){try{LosRunPixel();}catch(z){}},0);}
  if(i===0&&x.wc!==o&&WDG.rm!==o){WDG.rm=o;if(e.force!=='none'||ASLFULL_SMK_API.list().length||Object.keys(S_LOS.fireHexes||{}).length)msg.push('回復フェイズの始め: Wind Change DR を振る(マルチ判定の「風と漂う煙」、B25.65)');}
  if(msg.length)setTimeout(function(){btToast(msg.join('。'));},800);}
window.mfWndOpen=function(){WDG.dr=0;WDG.wd=0;WDG.t='';RY.open=true;RY.mode='wx';RY.miss=null;ryDraw();};
function wdPut(k,v){ASLFULL_FIRE_SET(k,v);wdSync();rdSave();wdTick();ryDraw();}
window.mfWndF=function(f){if(!f)f=(function(d){return d<=3?'none':d<=5?'mild':'heavy';})(1+Math.floor(Math.random()*6));wdPut('wind',f);};
window.mfWndD=function(n){n=n||1+Math.floor(Math.random()*6);var a=wdAll().dirFromDr(n);if(a==null){btToast('盤の向きが分かりません');return;}wdPut('dir',a);};
window.mfWndC=function(n){var x=wdX(),o=smOrd();n=n||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);try{nmBkSnap('Wind Change DR');}catch(e){}WDG.dr=n;WDG.wd=0;x.wc=o;WDG.t='';
  if(n===12){x.gu=o;wdGust();wdAll().driftSync({});wdAll().smkRebuild();WDG.t='Gusts(突風): このプレイヤーターンだけ。Dispersed の煙を取り除き、残りを Dispersed に裏返した。AFPh の始めにもう一度行う(A24.62)';}
  try{logResult(function(){return {tabLbl:'Wind Change',text:'DR '+n+(n===2?' → 風が変わる':n===12?' → Gusts':' → 変化なし'),color:'#8899aa',detail:null};});}catch(e){}rdSave();ryDraw();};
window.mfWndK=function(n){n=n||1+Math.floor(Math.random()*6);WDG.wd=n;ASLFULL_FIRE_SET('wchg',n);WDG.t=String((wdE().st||{}).wlast||'');wdSync();rdSave();wdTick();ryDraw();};
function wdArr(a){return '<span style="display:inline-block;transform:rotate('+(a+90).toFixed(0)+'deg);font-weight:800">↑</span>';}
function wdHTML(){var e=wdE(),st=e.st||{},x=wdX(),o=smOrd(),ph=rdPh(),L='',R='',ss=e.ssr||{},blow=e.force==='mild'||e.force==='heavy',D=(S_LOS.smk2||[]).filter(function(c){return c.drift;}).length;
  L+=ryHead('風と漂う煙(B25.6・A24.6)','マルチ判定に戻る');
  L+=it('<b class="mgNo">①</b> 風の強さ','シナリオで決まっていなければ、配置のあとに dr: 1〜3 無風・4〜5 Mild Breeze・6 Heavy Winds(B25.63)'+(ss.wind?'。シナリオの指定: '+WDN[ss.wind]:''),['none','mild','heavy'].map(function(k){return bt(e.force===k,WDN[k],"mfWndF('"+k+"')");}).join('')+bt(false,'🎲',"mfWndF('')"),'ij2W');
  if(blow){var Z=wdAll(),an=[1,2,3,4,5,6].map(function(n){return Z.dirFromDr(n);}),on=function(a){return a!=null&&e.ang!=null&&Math.abs(((a-e.ang)%360+540)%360-180)<20;};
    L+=it('<b class="mgNo">②</b> 風下の向き','dr 1 はヘクスの座標が書いてある辺、2 から時計回り(B.8・B25.64)。矢印は地図の上での風下',an.map(function(a,i){return bt(on(a),(i+1)+' '+(a==null?'':wdArr(a)),'mfWndD('+(i+1)+')','min-width:46px');}).join('')+bt(false,'🎲','mfWndD(0)'),'ij2W'+(e.ang==null?' mcNeed':''));}
  R+=hd2('回復フェイズの始め','Wind Change DR(B25.65)。両軍の回復フェイズごとに 1 回');
  if(ph!=='rph')R+='<div class="rmNote">今は回復フェイズではありません。</div>';else if(x.wc===o&&!WDG.dr)R+=okBox(true,'この回復フェイズの DR は済んでいます','');
  if(!WDG.dr)R+=it('DR','2 = 風が変わる、12 = Gusts(突風)',drRow(0,'mfWndC('),'ij2W');
  else{R+=okBox(WDG.dr!==2&&WDG.dr!==12,WDG.dr===2?'風が変わる':WDG.dr===12?'Gusts(突風)':'変化なし','DR '+WDG.dr);
    if(WDG.dr===2&&!WDG.wd)R+=it('変化の dr','1・2 時計回りに 1・2 ヘクス、3・4 反時計回りに 1・2 ヘクス、5 強くなる、6 弱くなる',ryD6(0,'mfWndK',null,null),'ij2W mcNeed');
    if(WDG.t)R+='<div class="rmNote" style="color:#ffcc66">'+esc(WDG.t)+'</div>';if(WDG.dr===12)R+='<div class="rmNote">Blaze があれば、風下への自動の延焼と 2 ヘクスの延焼(無風なら向きの dr、B25.651)、Blaze の建物の崩壊(B25.66)は手で。</div>';if(blow&&e.ang==null)R+=okBox(false,'風下の向きを決めてください','②の dr(B25.64)');
    R+=it('','',bt(false,'続けて振る','WDG_R()'));}
  R+=hd2('漂う煙','Mild Breeze の時だけ(A24.61)');
  R+='<div class="rmNote">'+(e.force!=='mild'?WDN[e.force]+'なので煙は漂わない。'+(e.force==='heavy'?'煙は置けず、あれば取り除く(A24.6)。':''):'今 '+D+' 個。毎 AFPh の始め(ゲームの最初だけ RPh の始めも)に、手榴弾以外の煙と Blaze から、その煙の修正と同じ数を風下へ自動で並べる。元の煙がなくなる・風が変わると取り除き、元の煙が Dispersed になると一番遠い 1 個を減らす。')+'</div>';
  return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
window.WDG_R=function(){WDG.dr=0;WDG.wd=0;WDG.t='';ryDraw();};
window.MF_WND={html:wdHTML,tick:wdTick,lab:function(){var e=wdE();return WDN[e.force]+(e.force!=='none'&&e.ang!=null?' '+wdArr(e.ang):'');}};
/* ---------- Set DC(A23.7) ---------- */
function sdUs(l){return /^\d-\d-\d/.test(l)?(/HS\)|乗員|操作班/.test(l)?2:3):1;}
function sdLd(){var D=DCG,u=D.ldr&&D.ldr!==D.u?mgUnitData(D.nat,'smc',D.ldr):null;return u&&u.cmd!=null?u.cmd:0;}
function sdLdr(t){var D=DCG;return it('一緒にいる指揮官',t,bt(!D.ldr,'なし',"mfDcSet('ldr',null)")+scenarioSmcListForNat(D.nat).filter(function(x){return x.lbl!=='1-4-9';}).map(function(x){return bt(D.ldr===x.lbl,esc(x.lbl),"mfDcSet('ldr','"+x.lbl.replace(/'/g,"\\'")+"')");}).join(''));}
function sdMine(){return smPhs(smOrd())&&nmSuSide(smPhs(smOrd()))===nmSuSide(DCG.nat);} /* その国が手番の側か */
window.mfSdS=function(v){var D=DCG;D.sdr=ryRoll(v);if(D.eh){try{nmBkSnap('Set DC');}catch(e){}var s=nmStOf(D.eh);s.hz=1;s.mv=1;rdSave();}var ok=D.sdr+sdLd()<=sdUs(D.u);try{logResult(function(){return {tabLbl:'Set DC',text:D.u+' dr'+D.sdr+' US#'+sdUs(D.u)+' : '+(ok?'成功':'失敗'),color:ok?'#00aa55':'#cc3333',detail:null};});}catch(e){}ryDraw();};
window.mfSdP=function(){var D=DCG,f=D.from;if(!f||D.sdD)return;var k=dcHk(f),M=S_LOS.setDcM||(S_LOS.setDcM={}),N=S_LOS.setDc||(S_LOS.setDc={}),n=N[k]||0;while((M[k]||(M[k]=[])).length<n)M[k].push(null);M[k].push({n:D.nat,l:D.u,lv:f.lv||0,o:smOrd()});N[k]=n+1;
  if(D.eh){var L=nmSuDcList(D.eh.grp);if(L.length)nmSuDcDel(D.eh.grp,0);}D.sdD=mnNm(k)+' に仕掛けた。後のプレイヤーターンの味方の射撃フェイズに起爆できる';rdSave();ryDraw();btToast('Set DC を '+mnNm(k)+' に置いた');};
function sdSetH(){var D=DCG,us=sdUs(D.u),ld=sdLd(),h=hd2('仕掛ける(Set)','歩兵が自分の Location に。全 MF を使い Hazardous Movement(撃たれると −2)。A23.7');
  if(rdPh()!=='mph'||!sdMine())h+=okBox(false,'仕掛けられるのは自分の移動フェイズだけ','A23.7');
  h+=sdLdr('手伝う指揮官の指揮修正を dr に');
  if(!D.sdr)return h+it('dr','US# '+us+' 以下で成功'+(ld?'(指揮 '+sg(ld)+')':''),ryD6(0,'mfSdS',us-ld,null),'ij2W');var m=D.sdr+ld,ok=m<=us;
  h+=okBox(ok,ok?'dr は成功':'失敗: 仕掛けられない','dr '+D.sdr+(ld?sg(ld)+'='+m:'')+' 対 US# '+us+(ok?'':'。DC は部隊が持ったまま。MF は使い切った'));
  if(ok){h+=it('この移動フェイズの間に','PIN・混乱すると仕掛けられない',bt(D.surv==='ok','PIN・混乱しなかった',"mfDcSurv('ok')")+bt(D.surv==='ng','PIN・混乱した',"mfDcSurv('ng')"),D.surv?'':'mcNeed');
    if(D.surv==='ng')h+=okBox(false,'仕掛けられない','DC は部隊が持ったまま');if(D.surv==='ok')h+=D.sdD?okBox(true,'仕掛けた',esc(D.sdD)):D.from?it('地図に','DC を部隊から外して、ヘクスに Set DC の印を付ける',obBtn('mfSdP()','仕掛ける')):okBox(true,'仕掛けた','地図の部隊から開くと、印も付けられる');}
  return h;}
window.mfDcSurv=function(v){DCG.surv=v;ryDraw();};
/* 起爆できる Set DC。m=仕掛けた記録(シナリオの最初からある物・ヘクスメニューで置いた物は null) */
function sdList(){var N=S_LOS.setDc||{},M=S_LOS.setDcM||{},o=[];Object.keys(N).forEach(function(k){for(var i=0;i<N[k];i++){var m=(M[k]||[])[i]||null;if(m&&nmSuSide(m.n)!==nmSuSide(DCG.nat))continue;o.push({k:k,i:i,m:m});}});return o;}
function sdLos(f,k,lv){try{var p=k.split(':'),a=hexC(f.bd,f.col,f.row),b=hexC(p[0],+p[1],+p[2]),fa=f.lv||0,r=losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason,fa||lv?{floorA:fa,floorB:lv||0,roofA:fa%1!==0,roofB:(lv||0)%1!==0,soloFl:true}:undefined);return r&&!r.error?!r.blocked&&(r.hindranceDrm||0)<6:null;}catch(e){return null;}}
function sdWhy(q){var D=DCG,f=D.from,m=q.m,w=[];if(m&&m.o>=smOrd())w.push('仕掛けたプレイヤーターンには起爆できない');
  if(m&&m.l!==D.u&&!(sdUs(D.u)===2&&sdUs(m.l)===3&&!/乗員|操作班/.test(D.u)))w.push('仕掛けた部隊('+m.l+')か、その HS だけ');
  if(f){var p=q.k.split(':'),r=fgDist({boardId:f.bd,col:f.col,row:f.row},{boardId:p[0],col:+p[1],row:+p[2]});if(r!=null&&(r<2||r>6))w.push('2〜6 ヘクスの所だけ(今 '+r+')');if(!w.length&&sdLos(f,q.k,m&&m.lv)===false)w.push('LOS がない');}return w;}
window.mfSdQ=function(i){var D=DCG;D.sq=sdList()[i]||null;D.ntc=0;D.sfr=0;D.obD='';D.uk=null;ryDraw();};
window.mfSdN=function(v){DCG.ntc=v||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);ryDraw();};
window.mfSdF=function(v){var D=DCG;D.sfr=v||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);D.uk=null;var q=D.sq,h=sdH(q);D.sen=lkUnits(h,lkOpp(nmSuSide(D.nat))).length;ryDraw();};
function sdH(q){var p=q.k.split(':');return {bd:p[0],col:+p[1],row:+p[2],lv:q.m&&q.m.lv||0};}
function sdDetH(){var D=DCG,h=hd2('起爆する(Set DC)','36 FP の列・DRM −3・TEM なし(A23.71)'),ph=rdPh(),me=sdMine(),L=sdList();
  if(!(me&&/^(pfph|afph)$/.test(ph)||!me&&ph==='dfph'))h+=okBox(false,'起爆できるのは味方の射撃フェイズだけ','A23.7');
  if(D.sq&&D.sqD)return h+okBox(true,'済み',esc(D.sqD));
  if(!L.length)return h+'<div class="rmNote">地図に Set DC がありません。シナリオの最初からある物は、ヘクスメニューの「鉄条網・道路封鎖・Set DC」で置きます。</div>';
  h+=it('どの Set DC','',L.map(function(q,i){return bt(!!D.sq&&D.sq.k===q.k&&D.sq.i===q.i,esc(mnNm(q.k))+(q.m&&q.m.lv?'(階 '+q.m.lv+')':''),'mfSdQ('+i+')');}).join(''),D.sq?'':'mcNeed');var q=D.sq;if(!q)return h;
  var w=sdWhy(q);if(w.length)return h+okBox(false,'起爆できない',esc(w.join('・'))+'(A23.7)');if(!q.m)h+='<div class="rmNote">だれが仕掛けたかの記録がありません。仕掛けた部隊(シナリオの指定の部隊)か確かめてください。</div>';
  var u=mgUnitData(D.nat,sdUs(D.u)===1?'smc':'mmc',D.u)||{},ld=sdLd(),mr=u.mor;h+='<div class="rmNote">起爆する部隊は Good Order であること。先に NTC に合格する(A23.7)。</div>';
  h+=sdLdr('NTC の指揮修正');if(!D.ntc)return h+it('NTC の DR','士気 '+mr+' 以下で合格'+(ld?'(指揮 '+sg(ld)+')':''),drRow(0,'mfSdN(',mr-ld),'ij2W');var nm=D.ntc+ld,ok=nm<=mr;
  h+=okBox(ok,ok?'NTC 合格':'NTC 失敗: 起爆できない','DR '+D.ntc+(ld?sg(ld)+'='+nm:'')+' 対 士気 '+mr+(ok?'':'。DC は残る'));if(!ok)return h;
  var H=sdH(q),fo=lkOpp(nmSuSide(D.nat)),en=D.sfr?D.sen:lkUnits(H,fo).length;
  if(!D.sfr)return h+it('起爆の DR','原 DR'+(en?' + 敵の歩兵 '+en+' 個':'')+' が 12 以上なら不発',drRow(0,'mfSdF(',null,12-en),'ij2W');
  if(D.sfr+en>=12)return h+okBox(false,'不発','原 DR '+D.sfr+(en?' + 敵の歩兵 '+en+'='+(D.sfr+en):'')+'。Set DC は取り除く(A23.7・A23.72)')+it('','',obBtn("mfSdX('不発。Set DC を取り除いた')",'Set DC を取り除く'));
  var f=D.sfr-3,c36=iftR(36,7).ci,r=cvLook(f,c36),r16=cvLook(f,iftR(16,7).ci),kia=/KIA/.test(r||''),o='';h+=okBox(true,'爆発: '+esc(r||'効果なし'),'DR '+D.sfr+' − 3 = '+f+'(36 FP の列)。隠蔽の部隊は 18 FP(16 の列): '+esc(r16||'効果なし'));
  [fo,lkOpp(fo)].forEach(function(sd){var a=cvHex(H,sd,{raw:D.sfr,ci:c36,tem:0,nt:0,drm:-3,foot:1,key:D,uf:function(u){return !u.conc;}}),b=cvHex(H,sd,{raw:D.sfr,ci:iftR(16,7).ci,tem:0,nt:0,drm:-3,foot:1,key:D,noV:1,uf:function(u){return !!u.conc;}});if(a||b)o+='<div class="ij2Hd"><b>'+(sd===fo?'敵':'味方にも当たる')+'</b><small>同じ DR</small></div>'+a+(b?'<div class="rmNote">隠蔽の部隊(16 の列)</div>'+b:'');});
  h+=o||'<div class="rmNote">'+esc(mnNm(q.k))+' に部隊はいない。</div>';
  if(kia){if(wrAt(q.k))h+=it('鉄条網','Final KIA(B26.51)',obBtn("mfSdO('w')",'取り除く'));rbSides().forEach(function(x){if(x.a===q.k)h+=it('道路封鎖','Final KIA(B29.5)',obBtn("mfSdO('"+x.id+"')",'取り除く'));});
    if(/Building|Rowhouse|Multiple|Factory/i.test(clTer(q.k)))h+=okBox(false,'この建物の階は瓦礫になる','Final KIA(A23.71・B24.11)。上の階も。瓦礫は手で');if(/Bridge/i.test(clTer(q.k)))h+=okBox(false,'橋は壊れる','Final KIA(A23.71)。手で');}
  return h+it('','部隊の結果を入れ終わったら',obBtn("mfSdX('爆発した。Set DC を取り除いた')",'Set DC を取り除く'));}
window.mfSdO=function(w){obDel(w==='w'?'w':'r',w==='w'?DCG.sq.k:w);btToast((w==='w'?'鉄条網':'道路封鎖')+'を取り除いた');ryDraw();};
window.mfSdX=function(t){var D=DCG,q=D.sq,N=S_LOS.setDc||{},M=S_LOS.setDcM||{};if(!q||D.sqD)return;if((N[q.k]||0)>1)N[q.k]--;else delete N[q.k];if(M[q.k]){M[q.k].splice(q.i,1);if(!N[q.k])delete M[q.k];}D.sqD=mnNm(q.k)+': '+t;rdSave();ryDraw();};
