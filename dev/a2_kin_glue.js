/* ---------- v609(sample-ui74): 着火(B25.11 Kindling・B25.12 FT・B25.13 HE)と MOL(A22.6)を地図の判定に ----------
   着火の数は延焼の表(hexTerr の burn)から: 建物・瓦礫は 延焼の数 −1(石 8・木 7)、ほかは KNO。EC は建物・瓦礫にはなし(B25.5)、要塞化建物 −1(B23.94)。
   MOL の状態は IJ.fx.mol={on,u,dr,vid,re,mv,six,f1,f6}。FP の +4 は今までの ASLFULL_MOL(totalFP)がそのまま足す。 */
var KNO={'森':9,'森の道路':9,'果樹園':11,'麦畑':10,'ブラッシュ':9},KIN=null;
function kiT(k){var p=k.split(':');try{return ASLFULL_FIRE_ENV().terr(p[0],+p[1],+p[2]);}catch(e){return null;}}
function kiEc(){try{return CLEC[ASLFULL_FIRE_ENV().ec]||['Moderate',0];}catch(e){return ['Moderate',0];}}
/* {j:地形, n:着火の数, L:[[修正,説明]], d:合計} 燃えない地形は null */
function kiN(k){var t=kiT(k),b=t&&t.burn;if(!b)return null;var n=b.b?b.n-1:KNO[b.j],L=[];if(!n)return null;var e=kiEc();if(!b.b&&e[1])L.push([e[1],'EC '+e[0]+'(B25.5)']);if(b.f)L.push([-1,'要塞化建物(B23.94)']);return {j:b.j,n:n,b:b,L:L,d:L.reduce(function(s,x){return s+x[0];},0)};}
function kiPut(k,lv,t){ASLFULL_FIRE_PUT(k,lv||0,1);rubLos();try{logResult(function(){return {tabLbl:'着火',text:mnNm(k)+(lv?' '+lv+'階':'')+' : '+t+' → Flame',color:'#ffb020',detail:null};});}catch(e){}}
/* ---- 攻撃からの着火(B25.12・B25.13)。攻撃の結果に出す行 ---- */
function kiRow(k,lv,why,src,sty){if(!k)return '';var q=kiN(k);if(!q||ASLFULL_FIRE_ST(k,lv||0))return '';var rb=src.rb&&(rubBld(k)||rubAt(k)),f="mfKinAt('"+k+"',"+(lv||0)+','+JSON.stringify(src).replace(/"/g,'&quot;')+')';
  if(sty)return '<button class="rmB on" style="'+sty+'" onclick="event.stopPropagation();'+f+'">Flame の DR(B25.13)</button>';
  return it('Flame が起きるか',why+'。部隊の結果の後に DR'+(q.d?sg(q.d):'')+' ≥ '+q.n+'('+esc(q.j)+')'+(rb?'。この攻撃で瓦礫になったら起きない(B24.6)':''),obBtn(f,'Flame の DR →'));}
function kiGun(){var g=S.gun,gd=gunData(),ir=g.ift_result,th=g.th_result,B=hexOfPx(S_LOS.pxB),a=g.ammoType;if(!gd||!ir||ir.type||ir.ci==null||!th||!th.hit||g.ife_mode||!B||!/^HE(AT)?$/.test(a||''))return '';var r=cvLook(ir.dr,ir.ci),at=(g.tgtType||gd.thType)==='area';if(!/KIA/.test(r))return '';
  return kiRow(dcHk(B),at?0:B.lv,'原 DR が '+r+'(B25.13)',{n:(gd.lbl||'砲')+' '+a,rs:at?1:0,rb:a==='HEAT'||parseFloat(gd.cal)>=70?1:0});}
function kiLw(){var L=S.latw,w=latwData(),ir=L.ift_result,B=hexOfPx(S_LOS.pxB),a=w&&(latwAmmo(w)||{});if(!w||!ir||ir.type!=='IFT'||!B||!/^HE(AT)?$/.test(a.type||(w.scw?'HEAT':'')))return '';var r=cvLook(ir.dr,iftR(ir.fp,7).ci);return /KIA/.test(r)?kiRow(dcHk(B),B.lv,'原 DR が '+r+'(B25.13)',{n:w.lbl,rb:1}):'';}
function kiFt(F){var res=F.res&&F.res.ift,B=hexOfPx(S_LOS.pxB);if(!res||!B||IJ.terrOnly||F.fireMode==='RESID'||(IJ.fv||{}).id||!isAllFT(F))return '';var r=cvLook((F.rd||0)+(F.wd||0),res.ci);return /K/.test(r)?kiRow(dcHk(B),B.lv,'FT の原 DR が '+r+'(B25.12)',{n:'FT'}):'';}
function kiOb(i,x){var k=x.bd!=null?mnK({bd:x.bd,col:x.c,row:x.r}):'',s=obSl()[i],m=s&&s.m,hs=m&&m.hx&&m.hx[x.k],q=hs&&hs.res;if(!k||!q)return '';return /KIA/.test(cvLook(q.orig,q.ci)||'')?kiRow(k,0,'',{n:'OBA',rs:1,rb:m.harass?0:1},'width:auto;margin:4px 6px 2px 0'):'';}
window.mfKinAt=function(k,lv,src){KIN={m:'a',k:k,lv:Math.min(lv||0,rubMax(k)),max:rubBld(k)?rubMax(k):0,src:src||{},dr:0};try{nmBkSnap('着火の判定');}catch(e){}RY.open=true;RY.mode='kin';RY.miss=null;try{mfIjClose();}catch(e){}ryDraw();};
/* ---- 着火の試み(Kindling、B25.11)。自分の PFPh に、部隊のメニューから ---- */
function kiSsr(nat){var c=curScen(),o=null;(c&&c.ssr||[]).forEach(function(t){t.split('。').forEach(function(z){var m=/^(.*?)Kindling\s*[はが]\s*NA/.exec(z);if(!m)return;var w=/ソ連軍/.test(m[1])?'SOV':/独軍/.test(m[1])?'GER':/フィンランド|芬/.test(m[1])?'FIN':'';if(!w||w===nat)o=z;});});return o;}
function mlHas(nat,lbl){var c=(window.ASLFULL_MOL_SSR||{})[S.scen&&S.scen.sel];return !!(c&&c.nat===nat&&(!c.lbl||c.lbl.test(lbl||'')));}
function mlWho(kind,nat,lbl){return kind==='smc'?'smc':(CASUAL_MAP[nat]||{})[lbl]?'sq':'hs';}
function kiMine(sd){try{if(window.nmOppLockSd&&nmOppLockSd()===sd)return false;}catch(e){}return nmSuSide(smPhs(smOrd()))===sd;} /* 自分の番か */
function kiEnt(g){return rdAll().filter(function(x){return x&&x.grp===g&&!x.veh&&!x.gun;})[0]||null;}
window.mfKinOpen=function(g){var e=kiEnt(g);if(!e)return;var lv=window.MF_FL?MF_FL.of(e):0;KIN={m:'k',k:mnK(e),lv:lv,sd:rdSd(e),src:{},g:g,u:null,l:null,ntc:0,mol:null,md:0,dr:0};try{mfRmClose();}catch(x){}RY.open=true;RY.mode='kin';RY.miss=null;ryDraw();};
function kiUs(){var G=KIN,p=G.k.split(':');return lkUnits({bd:p[0],col:+p[1],row:+p[2],lv:G.lv},G.sd,0,0).map(function(u){var q=lkGet(u.lk),e=kiEnt(u.lk.g),s=e&&e.st||{};u.uid=u.lk.g+'|'+u.lk.pid;u.no=u.brk?'混乱':u.pin?'PIN':u.bsk?'狂乱':s.ti?'TI':s.fired||q&&q.x.ufired?'もう撃った':'';return u;});}
function kiF(U,id){return U.filter(function(u){return u.uid===id;})[0]||null;}
/* 指揮官が指揮する MMC、または SMC だけ。NTC は指揮官(SMC だけならその SMC)が受ける */
function kiC(){var G=KIN,q=kiN(G.k),U=kiUs(),u=kiF(U,G.u),l=kiF(U,G.l),L=q?q.L.slice():[],who=u?mlWho(u.kind,u.nat,u.lbl):'',t=u&&u.kind==='smc'?u:l,c=0;if(who==='smc')L.push([-2,'SMC だけ']);if(who==='hs')L.push([-1,'HS・操作班']);
  if(u&&u.kind!=='smc'&&l){c=mgCmd(l)+(l.wnd?1:0);if(c)L.push([-c,'指揮官 '+l.lbl+'(符号は逆、B25.11)']);}var mo=G.mol&&G.md?(G.md+(who==='hs'?1:who==='smc'?2:0)+(u&&u.cx?1:0)+1):0;if(mo&&mo<=3)L.push([2,'MOL(A22.613)']);
  return {q:q,U:U,u:u,l:l,t:t,who:who,L:L,d:L.reduce(function(s,x){return s+x[0];},0),mo:mo,mor:t?mgUnMor(t):null};}
function mgUnMor(u){try{return mgMor(Object.assign({},u,{una:0}));}catch(e){var d=mgUnitData(u.nat,u.kind,u.lbl);return d&&d.mor;}}
window.mfKin=function(k,v){var G=KIN;if(!G)return;if(G.dr&&k!=='dr'&&k!=='next')return;
  if(k==='u'){G.u=v;G.mol=null;G.md=0;var x=kiF(kiUs(),v);if(x&&x.kind==='smc'){if(G.l!==null)G.ntc=0;G.l=null;if(G.nt!==v)G.ntc=0;G.nt=v;}else if(G.nt&&G.nt!==G.l)G.ntc=0;}
  else if(k==='l'){if(G.nt!==v)G.ntc=0;G.l=v;G.nt=v;}else if(k==='ntc')G.ntc=v||frD2();else if(k==='mol'){G.mol=v;G.md=0;}else if(k==='md')G.md=ryRoll(v);else if(k==='lv')G.lv=v<0?Math.floor(Math.random()*(G.max+1)):v;
  else if(k==='next'){G.dr=0;G.u=null;G.mol=null;G.md=0;G.ok=null;}
  else if(k==='dr'){if(G.dr)return;G.dr=v||frD2();if(G.m==='a'){var q=kiN(G.k),f=G.dr+q.d;G.d=q.d;G.L=q.L;G.n=q.n;G.ok=f>=q.n;if(G.ok)kiPut(G.k,G.lv,(G.src.n||'')+' DR '+G.dr);}else{var C=kiC(),f2=G.dr+C.d;G.d=C.d;G.L=C.L;G.n=C.q.n;G.ok=f2>=C.q.n;try{nmBkSnap('着火の試み');}catch(e){}kiFired([C.u,C.l].filter(Boolean));if(G.ok)kiPut(G.k,G.lv,C.u.lbl+' の着火 DR '+G.dr);else rdSave();}}
  ryDraw();};
/* 準備射撃をした扱い(B25.11)。編成の全員が使われたら編成ごと、一部ならその部隊だけ */
function kiFired(L){L.forEach(function(u){var q=lkGet(u.lk);if(q)q.x.ufired='準備';});L.forEach(function(u){var e=kiEnt(u.lk.g);if(!e)return;var I=(nmGeList(u.lk.g).items||[]).filter(function(x){return (x.kind==='mmc'||x.kind==='smc')&&!x.broken;});if(I.every(function(x){return x.ufired;}))nmStOf(e).fired='準備';});}
function kiHTML(){var G=KIN;if(!G)return ryHead('着火(B25.1)','マルチ判定に戻る');var a=G.m==='a',C=a?null:kiC(),q=a?kiN(G.k):C.q,L=ryHead(a?'Flame の判定(B25.12・B25.13)':'着火の試み(Kindling、B25.11)','マルチ判定に戻る'),R='',nm=esc(mnNm(G.k))+(G.lv?' '+G.lv+'階':'');
  L+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">'+nm+'　'+esc(q?q.j:'燃えない地形')+(q?'　着火の数 <b style="color:#ffd24a">'+q.n+'</b>':'')+'</span><span class="rmSub">'+esc(a?G.src.n||'':'準備射撃として扱う。指揮官と一緒の MMC、または SMC だけ')+'</span></span></div>';
  if(!q)return '<div class="ij2Cols"><div>'+L+'</div><div></div></div>';
  if(a){if(G.max&&!G.dr)L+=it('当たった階',G.src.rs?'地域射撃・OBA は当たった階から Random Selection(B24.11)':'攻撃した Location の階',Array.apply(null,{length:G.max+1}).map(function(x,i){return bt(G.lv===i,i?i+'階':'地上',"mfKin('lv',"+i+")");}).join('')+(G.src.rs?bt(false,'🎲',"mfKin('lv',-1)"):''));if(G.src.rb&&!G.dr)L+='<div class="rmNote">この攻撃で瓦礫になったなら Flame は起きない(B24.6・B25.13)。</div>';}
  else if(!G.dr){var na=kiSsr(nmStNat(G)),bad=function(u){return u.no?' <small>'+u.no+'</small>':'';},ub=function(u,k,on){return u.no?'<span class="rmB" style="width:auto;opacity:.45">'+esc(u.lbl)+bad(u)+'</span>':bt(on,esc(u.lbl),"mfKin('"+k+"','"+u.uid+"')");};
    if(na)return '<div class="ij2Cols"><div>'+L+okBox(false,'このシナリオではできない','SSR: '+esc(na))+'</div><div></div></div>';
    if(rdPh()!=='pfph'||!kiMine(G.sd))L+=okBox(false,'試みられるのは自分の準備射撃フェイズだけ','B25.11');
    var sm=C.U.filter(function(u){return u.kind==='smc';}),ld=sm.filter(function(u){return !anyHr(u);});
    L+=it('<b class="mgNo">①</b> 試みる部隊','HS・操作班 −1、SMC だけ −2',C.U.map(function(u){return ub(u,'u',G.u===u.uid);}).join('')||'いない','ij2W'+(C.u?'':' mcNeed'));
    if(C.u&&C.u.kind!=='smc')L+=it('<b class="mgNo">②</b> 指揮する指揮官','必ず要る。指揮修正は逆向き(8-1 なら +1)',ld.length?ld.map(function(u){return ub(u,'l',G.l===u.uid);}).join(''):'<b style="color:#ff9a3d">指揮官がいないので試みられない</b>','ij2W'+(C.l?'':' mcNeed'));
    if(C.t){var ok=G.ntc&&G.ntc<=C.mor;L+=G.ntc?okBox(ok,esc(C.t.lbl)+' の NTC '+(ok?'合格':'失敗: 試みられない'),'DR '+G.ntc+' 対 士気 '+C.mor):it('<b class="mgNo">③</b> '+esc(C.t.lbl)+' の NTC','士気 '+C.mor+' 以下で合格',drRow(0,"mfKin('ntc',",C.mor,null),'ij2W mcNeed');
      if(ok&&C.u&&mlHas(C.u.nat,C.u.lbl)){L+=it('MOL Check(A22.613)','成功なら +2。失敗しても試みられる。混乱の心配はない',bt(!G.mol,'しない',"mfKin('mol',0)")+bt(!!G.mol,'する',"mfKin('mol',1)"));if(G.mol)L+=G.md?okBox(C.mo<=3,C.mo<=3?'MOL を持っている +2':'MOL はない','dr '+G.md+' → '+C.mo+'(3 以下で成功)'):it('dr','非 AFV +1'+(C.who==='hs'?'・HS +1':C.who==='smc'?'・SMC +2':'')+(C.u.cx?'・CX +1':''),ryD6(0,"mfKin('md',",3-(1+(C.who==='hs'?1:C.who==='smc'?2:0)+(C.u.cx?1:0)),null),'ij2W mcNeed');}}}
  var X=G.dr?G.L:a?q.L:C.L,d=G.dr?G.d:a?q.d:C.d,rdy=a||C.u&&C.t&&G.ntc&&G.ntc<=C.mor&&(!G.mol||G.md)&&rdPh()==='pfph'&&kiMine(G.sd)&&!ASLFULL_FIRE_ST(G.k,G.lv);
  R+='<div class="ij2Hd"><b>修正 '+sg(d)+'</b><small>DR'+(d?sg(d):'')+' ≥ '+(G.dr?G.n:q.n)+' で Flame</small></div>'+(X.length?X.map(function(z){return it(esc(z[1]),'','<b>'+sg(z[0])+'</b>');}).join(''):'<div class="rmNote">修正なし'+(q.b.b?'(建物・瓦礫に EC は使わない、B25.5)':'')+'</div>');
  if(!G.dr&&ASLFULL_FIRE_ST(G.k,G.lv))R+='<div class="rmNote">この Location にはもう火がある。</div>';else if(!G.dr)R+=rdy?it('DR','',drRow(0,"mfKin('dr',",null,q.n-d),'ij2W'):'<div class="rmNote">左の①から順に入れてください。</div>';
  else{var f=G.dr+G.d;R+=okBox(!G.ok,G.ok?nm+' に Flame':'火はつかない','DR '+G.dr+(G.d?sg(G.d)+'='+f:'')+(G.ok?' ≥ ':' < ')+G.n+(G.ok?'。このプレイヤーターンは Blaze にならない(B25.15)':''));
    if(!a){R+='<div class="rmNote">試みた部隊と指揮官は、準備射撃をした扱い(B25.11)。敵の LOS にいて隠蔽なら「?」を失う。着火した側は、燃えた建物・ヘクスの Control を失う(A26.16)。</div>';if(!G.ok&&G.l)R+=it('同じ指揮官で次の部隊','先に決めておいた試みだけ(B25.11)',obBtn("mfKin('next')",'続ける'));}}
  return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
function nmStNat(G){return (nmGeList(G.g)||{}).nat||'';}
function kiMenu(g){var e=kiEnt(g);if(!e||e.rd||rdPh()!=='pfph'||!kiMine(rdSd(e))||nmStOf(e).fired||nmStOf(e).ti)return '';var k=mnK(e),lv=window.MF_FL?MF_FL.of(e):0;if(!kiN(k)||ASLFULL_FIRE_ST(k,lv)||kiSsr((nmGeList(g)||{}).nat))return '';return rdRow('着火の試み(B25.11)',rdB('開く →',"mfKinOpen('"+g+"')"));}
window.MF_KIN={html:kiHTML,menu:kiMenu,n:kiN,ssr:kiSsr,st:function(){return KIN;}};
/* ---------- MOL(A22.6): 地図の射撃の判定に ---------- */
function mlS(){var X=fx(),t='';try{t=rdTk()+rdPh()+'|'+mlIts(f()).map(function(x){return x.label;}).join('+');}catch(e){}if(!X.mol||X.mol.t!==t)X.mol={t:t};return X.mol;} /* ターン・フェイズ・撃つ部隊が変わったら新しい Check */
function mlIts(F){return (F.grps[0]||{}).pickerItems||[];}
function mlHs(){var A=hexOfPx(S_LOS.pxA),B=hexOfPx(S_LOS.pxB);if(!A||!B||dcHk(A)===dcHk(B))return '';try{var a=hexC(A.bd,A.col,A.row),b=hexC(B.bd,B.col,B.row),n=function(h){return (kiT(dcHk(h))||{}).name;},w=n(A);if(w!==n(B)||!/^(Woods|Orchard)$/.test(w||''))return '';var m=losTerrainInfoAtGlobal(Math.round((a.x+b.x)/2),Math.round((a.y+b.y)/2));if(w==='Woods'&&!(m&&m.name==='Woods'))return '';if(losRoadHexsideType({boardId:A.bd,col:A.col,row:A.row},{boardId:B.bd,col:B.col,row:B.row}))return 'r';return '森・果樹園のヘクスサイド越しには使えない';}catch(e){return '';}}
function mlWhy(F){if(/^(SFF|FPF|RESID)$/.test(F.fireMode||''))return 'SFF・FPF・残留火力では使えない';if(!ASLFULL_MOL_PBF(F))return 'PBF・TPBF だけ';if(isAllFT(F))return 'FT とは一緒に使えない';var h=mlHs();return h==='r'?'':h;}
function mlApply(F){if(!F)return;var m=mlS(),I=mlIts(F),x=I[m.u];F.aslMol=!!(m.on&&x&&!m.six&&mlHas(x.nat,x.label)&&!mlWhy(F)&&!us(m.u).brk&&!us(m.u).pin);F.aslMolDr=m.dr||null;F.aslMolTgt=m.vid?'afv':'inf';F.aslMolWho=x?mlWho(x.kind,x.nat,x.label):'sq';F.aslMolCx=x?!!us(m.u).cx:null;}
function mlSix(F){return !!(F.aslMol&&ASLFULL_MOL_OK(F)&&F.rd===6&&F.wd&&!mlS().six);}
/* 色付き 1・6 の Flame(A22.6111): 建物は必ず。要塞化建物は白 dr −1、悪天候の建物以外は白 dr に EC、1 以上なら */
function mlFl(h,w){var k=dcHk(h),q=kiN(k);if(!q)return {ok:false,t:'燃えない地形'};if(ASLFULL_FIRE_ST(k,h.lv||0))return {ok:false,t:'もう火がある'};var m=q.b.f?-1:q.b.b?0:Math.min(0,kiEc()[1]);return {ok:w+m>=1,t:esc(q.j)+(m?'・白 '+w+sg(m)+'='+(w+m)+(w+m>=1?' ≥ 1':' < 1'):'')};}
window.mfMol=function(k,v){var m=mlS();if(k==='on'){if(v)m.on=1;else IJ.fx.mol=null;}else if(k==='dr')m.dr=ryRoll(v);else{m[k]=v;if(k==='u')m.dr=0;}IJ.dirty=true;IJ.miss=null;var F=f();F.res=null;if(k!=='re'&&k!=='mv'){F.rd=null;F.wd=null;}draw();};
window.mfMolFl=function(w){var h=hexOfPx(w===1?S_LOS.pxB:S_LOS.pxA),m=mlS();if(!h||m['f'+w])return;try{nmBkSnap('MOL の Flame');}catch(e){}m['f'+w]=1;kiPut(dcHk(h),h.lv||0,'MOL 色付き '+w);draw();};
/* 色付き 6: 投げた部隊は混乱、その FP と MOL の FP はなし。残りの部隊は同じ DR で攻撃 */
window.mfMolSix=function(){var F=f(),m=mlS(),i=m.u,x=mlIts(F)[i],a=hexOfPx(S_LOS.pxA),r=F.rd,w=F.wd,T=rfB();if(!x||!mlSix(F))return;try{nmBkSnap('MOL で混乱');}catch(e){}m.six=1;m.w6=w;m.six1=x.label;var o=false;
  if(a&&T&&!IJ.terrOnly){var U=lkUnits(a,lkOpp(T.sd),0,0).filter(function(u){return u.kind===x.kind&&u.lbl===x.label&&!u.brk&&!u.pin;}),u=U[0];if(u){u.brk=true;u.dm=true;u.conc=false;lkSync({lk:1,_bk:1},[u]);o=true;}}if(!o)us(i).brk=true;rdSave();IJ.dirty=true;draw();F=f();var fp=0;try{fp=totalFP(F,F.ph);}catch(e){}m=mlS();m.fp=fp;if(fp>0){F.rd=r;F.wd=w;judge();}else{F.rd=null;F.wd=null;F.res=null;draw();}};
function mlBox(F){var I=mlIts(F),m=mlS(),any=I.some(function(x){return mlHas(x.nat,x.label);}),h='',A=hexOfPx(S_LOS.pxA),B=hexOfPx(S_LOS.pxB);if(!any&&!m.six||F.fireMode==='RESID'||F.rofActiveUid)return '';
  h+='<div class="ij2Hd"><b>MOL(火炎瓶、A22.6)</b><small>SSR。PBF・TPBF に +4 FP</small></div>';
  if(m.six){h+=okBox(false,esc(m.six1)+' は混乱: MOL は失敗','色付き 6。この部隊と MOL の FP はなし(A22.6111)。'+(m.fp>0?'残りの部隊は同じ DR で攻撃した':'ほかに撃つ部隊がいないので攻撃はなし'));if(A){var q6=mlFl(A,m.w6);h+=it('投げた側の Location に Flame',m.f6?'':q6.t,m.f6?'置いた':q6.ok?obBtn('mfMolFl(6)','Flame を置く'):'置かない');}return h;}
  var w=mlWhy(F);if(w)return h+'<div class="rmNote">今は使えない: '+w+'(A22.611)</div>';if(!m.on)return h+it('MOL Check','決めたら必ずこの目標を撃つ。1 回の攻撃に 1 回、SW を使った扱い',bt(true,'使わない',"mfMol('on',0)")+bt(false,'使う',"mfMol('on',1)"));
  h+=it('投げる部隊','混乱・PIN でない部隊',I.map(function(x,i){return !mlHas(x.nat,x.label)||us(i).brk||us(i).pin?'':bt(m.u===i,esc(x.label),"mfMol('u',"+i+')');}).join('')+bt(false,'やめる',"mfMol('on',0)"),m.u!=null?'':'mcNeed');if(m.u==null)return h;
  var T=rfB(),W=T&&!IJ.terrOnly?lkVehs(T.h,T.sd).filter(function(V){return !rdV(V).unarmored;}):[],mv=T&&rfMovV(T);if(mv)W=W.filter(function(V){return V===mv;});var V=W.filter(function(z){return z.vid&&z.vid===m.vid;})[0];
  if(W.length)h+=it('目標','AFV は先に決める(A22.612)。Check の +1 がなくなる',bt(!V,'歩兵など',"mfMol('vid','')")+W.map(function(z){return bt(V===z,esc(rdV(z).lbl||z.veh),"mfMol('vid','"+rdId(z)+"')");}).join(''));
  var d=ASLFULL_MOL_DRM(F),who=F.aslMolWho;if(!m.dr)return h+it('MOL Check の dr','3 以下で成功'+(d?'('+sg(d)+': '+[who==='hs'?'HS・操作班 +1':who==='smc'?'SMC +2':'',F.aslMolCx?'CX +1':'',V?'':'非 AFV +1'].filter(Boolean).join('・')+')':''),ryD6(0,"mfMol('dr',",3-d,null),'ij2W mcNeed');
  var ok=ASLFULL_MOL_OK(F);h+=okBox(ok,ok?'MOL Check 成功'+(V?'':': +4 FP'):'MOL Check 失敗','dr '+m.dr+(d?sg(d)+'='+(m.dr+d):'')+(ok?'':'。宣言した目標を MOL なしで撃つ'+(who==='sq'?'':'。'+esc((I[m.u]||{}).label)+' はこの番もう攻撃できない(FP から外す)')));
  if(mlHs()==='r')h+='<div class="rmNote">森・果樹園の道路のヘクスサイド: 道路の上の部隊にだけ使える。</div>';if(!ok)return h;
  if(who==='sq')h+='<div class="rmNote">分隊はほかの SW を撃てない。固有 FP を必ず加える(A22.611)。</div>';
  if(mlSix(F))return h+okBox(false,'色付き 6: 投げた部隊が混乱','その部隊の FP と MOL の FP はなし(A22.6111)')+it('','',obBtn('mfMolSix()','混乱にして、残りの部隊で判定し直す →'));
  if(V&&F.rd&&F.wd)h+=mlAfv(F,V,T,m);
  if(F.rd===1&&F.wd&&B){var q1=mlFl(B,F.wd);h+=it('色付き 1: 目標の Location に Flame',(m.f1?'':q1.t)+'(A22.6111)',m.f1?'置いた':q1.ok?obBtn('mfMolFl(1)','Flame を置く'):'置かない');}
  return h;}
/* AFV へ(A22.612・C7.344): TK# 6、OT +2 か CE +1、動いている −2、背面 +1、高い所から +1(OT +2)。同じ DR で弱い乗員・乗客(+4)と、ほかの部隊(小火器だけ) */
function mlAfv(F,V,T,m){var v=rdV(V),st=nmStOf(V),ce=cvCeV(V),fc=null,o0=IJ.tv,mv0=rfMovV(T)===V;try{IJ.tv=V.veh;fc=faceNow();}catch(e){}finally{IJ.tv=o0;}var au=fc?fc.same?'rear':fc[F.rd<F.wd?'turret':'hull']:'x',re=m.re!=null?m.re:au==='rear',mo=m.mv!=null?m.mv:mv0,hi=0;try{hi=shAdv().d>0;}catch(e){}
  var tk=6+(v.ot?2:ce?1:0)-(mo?2:0)+(re?1:0)+(hi?v.ot?2:1:0),dr=F.rd+F.wd,cw=F.res&&F.res.cow?F.res.cowerCols:0,k=dr<tk?'BURN':dr===tk?'ELIM':'',fp=0;try{fp=totalFP(F,F.ph)+4;}catch(e){}
  var h=it('背面・動いている','地図から: '+({front:'前面',side:'側面',rear:'背面'}[au]||'?'),bt(!!re,'背面 +1',"mfMol('re',"+!re+')')+bt(!!mo,'動いている −2',"mfMol('mv',"+!mo+')'));
  h+=it('車両 '+esc(v.lbl||V.veh)+': <b style="color:#ffd24a">'+({BURN:'炎上する残骸',ELIM:'撃破(乗員・乗客は生存の DR)'}[k]||'効果なし')+'</b>','DR '+dr+' 対 TK# '+tk+'(基本 6'+(v.ot?'・OT +2':ce?'・CE +1':'')+(mo?'・動いている −2':'')+(re?'・背面 +1':'')+(hi?'・高い所から +'+(v.ot?2:1):'')+')',k?cvVBtn(V,k,cvOpp(T.sd)):'','ij2W');
  if(!k)h+=cvSpec(V,T.h,T.sd,{fp:fp,ci:Math.max(-1,iftR(fp,7).ci-(cw||0)),dr:dr,ce:shCe(),vul:!!v.ot&&shRed()>0})||it('付随攻撃','弱い乗員・乗客はいない','');return h+'<div class="rmNote">同じ Location のほかの部隊には、MOL を足さない小火器の結果(上)。</div>';}
/* AFV を狙って Check に成功: その車両の乗員・乗客は MOL を足した付随攻撃だけ(A22.612) */
function mlVid(F){var m=mlS();return F.aslMol&&m.vid&&ASLFULL_MOL_OK(F)?m.vid:'';}
window.MF_MOL={apply:mlApply,six:mlSix,box:mlBox,why:mlWhy,fl:mlFl};
