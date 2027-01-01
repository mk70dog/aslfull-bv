// v639 sample-ui104 遅れた進入・突撃での進入・砲と要塞の HIP
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500),shot=async n=>{await T(3000);await V(()=>document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove()));await p.screenshot({path:OUT+n+'.png'});};
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');
  window.HX=n=>{var m=/^(\d+)([A-Z]+\d+)$/.exec(n),c=losHexNameToColRow(m[2]);return {bd:m[1],col:c.col,row:c.row,lv:0};};});
 const sel=async(s,ph)=>{await V(async([s,ph])=>{try{mfRyClose();mfMcClose();mfIjClose();}catch(e){}SSEL(s);await new Promise(r=>setTimeout(r,1300));document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));['f','e'].forEach(s=>nmSideList(s).splice(0));if(S.savedGroups)S.savedGroups[S.scen.sel]={};S.turn={cur:1,half:0,phase:ph||'mph',ended:false};S.oba=null;Draw();},[s,ph]);await T(300);};
 const G=(nat,L,hex,x)=>V(([nat,L,hex,x])=>{var h=HX(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:h.bd,col:h.col,row:h.row,st:{},grp:s};if(h.lv)MF_FL.put(e,h.lv);nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,hex,x]);
 const VH=(n,id,hex,x)=>V(([n,id,hex,x])=>{var h=HX(hex);nmSideList(nmSuSide(n)).push(Object.assign({boardId:h.bd,col:h.col,row:h.row,veh:id,gun:null,tca:null,facing:0,grp:null,ce:false,st:{}},x||{}));Draw();},[n,id,hex,x]);
 const tap=hex=>V(hex=>{var h=HX(hex),g=losColRowToGlobalCanon(h.bd,h.col,h.row),L=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,L);var el=document.querySelector('[onclick*="LosMapClick"]'),r=el.getBoundingClientRect();S_LOS._routeLastTapKey=null;LosMapClick({currentTarget:el,clientX:r.left+d.x/L.totalW*r.width,clientY:r.top+d.y/L.totalH*r.height,preventDefault(){},stopPropagation(){}});},hex).then(()=>T(300));
 const rt=()=>V(()=>S_LOS.route&&S_LOS.route.hexes.map(h=>h.cost)),err=()=>V(()=>S_LOS.routeError||'');
 const GS=(nat,L,sw,hex,x)=>V(([nat,L,sw,hex,x])=>{var h=HX(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);var g=nmGeActive(s)||nmGeSaved(s);g.sw=sw.map(u=>u+'_1');g.swOwner={};g.sw.forEach(u=>g.swOwner[u]=g.pickerItems[0].pid);nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:h.bd,col:h.col,row:h.row,st:{},grp:s};nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,sw,hex,x]);
 const AB=(a,c)=>V(async([a,c])=>{var f=x=>{var h=HX(x);return losColRowToGlobalCanon(h.bd,h.col,h.row);},A=f(a),B=f(c);try{mfIjClose()}catch(e){}S_LOS.pxA={x:A.x,y:A.y};S_LOS.pxB={x:B.x,y:B.y};LosRunPixel();await new Promise(r=>setTimeout(r,600));mfIjOpen();mfIjStep2();await new Promise(r=>setTimeout(r,500));},[a,c]);
 const SH=()=>V(()=>[...document.querySelectorAll('[onclick*=mfIjSh]')].map(b=>(b.getAttribute('onclick').match(/mfIjSh\((.*?)\)/)||[])[1].replace(/'/g,''))),sh=(k,id)=>V(([k,id])=>mfIjSh(k,id),[k,id]).then(()=>T(400)),die=(w,r,x)=>V(([w,r,x])=>{mfIjDie2(w,'r',r);mfIjDie2(w,'w',x);},[w,r,x]).then(()=>T(300)),txt=re=>V(re=>(document.body.innerText.replace(/\n/g,' ').match(new RegExp(re))||[''])[0],re);
 const tk=L=>V(L=>{var r=(L?S.latw:S.gun).ift_result;return r&&[r.tkNum,r.afv&&r.afv.result];},L),th=L=>V(L=>{var t=(L?S.latw:S.gun).th_result;return t&&[t.thNum,!!t.hit,!!t.isCH];},L),toast=()=>V(()=>{var t=document.getElementById('toast')||document.querySelector('.toast');return window.__t||'';});
 await V(()=>{var o=btToast;window.btToast=btToast=function(x){window.__t=x;return o.apply(this,arguments);};});
 await V(()=>{window.__X=0;var o=gunTotalDRM;window.gunTotalDRM=function(){return o.apply(this,arguments)+window.__X;};});
 const fix=(fv)=>V(v=>{window.__X=0;var b=gunTotalDRM(),t=gunTH(gunData(),S.gun.range,false,S.gun.tgtType==='area',S.gun.tgtType);window.__X=v+t-2-b;return [t,b];},fv);
 const st=L=>V(L=>{var G=L?S.latw:S.gun,t=G.th_result;return t&&[t.subP||'',!!t.hit,!!t.isCH,t.hit?(MF_HDL(G)?'T':'H'):''];},L),sub=v=>V(v=>mfHiSub(v),v).then(()=>T(300));
 const TK=async(x)=>{await sel('BV134','pfph');await VH('SOV','afv_t34m43_sov','5T5',{facing:3});await VH('GER','afv_pz4h_ge','5T7',Object.assign({facing:0},x||{}));await AB('5T5','5T7');await sh('ma','afv_t34m43_sov');};
 const S4=[['mmc','4-6-7[1]'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]']],R4=S4.map(()=>['mmc','4-5-8[E]']);
 const F0=()=>V(()=>[S.fire.ovrAtkAdd+fireOvrAuto(S.fire),S.fire.ovrTgt]);
 const go=(nat,g)=>V(([nat,g])=>{var sd=nmSuSide(nat),e=nmSideList(sd).filter(x=>x.grp===g)[0];MF_RM.h={bd:String(e.boardId),bi:0,col:e.col,row:e.row,x:1,y:1};mfRmClose();mfMvStart(sd,e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route=null;Draw();},[nat,g]);
 const S1=[['mmc','4-6-7[1]']],E1=[['mmc','4-5-8[E]']],entx=(hex,v)=>V(([hex,v])=>{var h=HX(hex);mfEnSet(h.bd+':'+h.col+':'+h.row,v);},[hex,v]),ab=g=>V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return [losHexNameFromColRow(e.col,e.row),e.st.abvEnt?'上':'中'];},g),up=(g,v)=>V(([g,v])=>mfEnSt(g,v),[g,v]),clr=()=>V(()=>{S_LOS.entHexes={};S_LOS.entCap={};});
 const tem=()=>V(()=>[S.fire.tem||0,S.fire.temId]);

 const rout=async(g)=>{await V(a=>{nmGeList(a).items.forEach(x=>{x.broken=true;x.dm=true;});nmStSave(a);var e=nmSideList(nmSuSide('GER')).filter(x=>x.grp===a)[0];MF_RM.u=[{sd:nmSuSide('GER'),eh:e}];MF_RM.h={bd:String(e.boardId),col:e.col,row:e.row};mfUj('rout',0);},g);await T(1200);},R=()=>V(()=>{var R=MF_RT.s().R,N=ASLFULL_RT_API.name;return R&&{must:R.must,expo:R.expo,d:R.dests.map(d=>[d.path.map(h=>N(h)+(h.en?'*':'')).join('>'),d.mf,d.inter.length]),c:R.crawl.map(d=>N(d.to))};});


 const mu=(g,a)=>V(([g,a])=>{var L=nmSideList('f').concat(nmSideList('e')),e=L.filter(x=>x.grp===g)[0],sd=nmSideList('f').includes(e)?'f':'e';MF_RM.u=[{sd:sd,eh:e}];MF_RM.h={bd:String(e.boardId),bi:0,col:e.col,row:e.row,x:1,y:1};if(a)mfUj(a,0);},[g,a]),cr=(g,k)=>V(([g,k])=>mfCrSt(g,k),[g,k]),cs=g=>V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return [losHexNameFromColRow(e.col,e.row),MF_CR.of(e)];},g);
 const H='22L2',SC='BV6';p.on('console',m=>{const t=m.text();if(/^zn|^sx|^ub|^rcs|^mixv|Error/.test(t))console.log('C>',t.slice(0,300));});



 const los=(a,b,fa,fb)=>V(([a,b,fa,fb])=>{var x=HX(a),y=HX(b),p=losColRowToGlobalCanon(x.bd,x.col,x.row),q=losColRowToGlobalCanon(y.bd,y.col,y.row),r=losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason,fa||fb?{floorA:fa,floorB:fb,soloFl:true}:undefined);return r.blocked?'X':r.hindranceDrm||0;},[a,b,fa||0,fb||0]);
 const lvl=g=>V(g=>MF_FL.of(nmSideList('f').concat(nmSideList('e')).filter(e=>e.grp===g)[0]),g),px=()=>V(()=>{var n=0;['5','23','8','20','22'].forEach(b=>{var d=LOS_BOARD_DATA[b];if(d)for(var i=0;i<d.terrain.length;i+=1)n=(n*31+d.terrain[i]+d.elevation[i]*7)%1000003;});return n;});

 let g,g2,r;const all=()=>`nmSideList('f').concat(nmSideList('e'))`;
 const ent=async g=>V(async g=>{await btEnsureGraph();var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return MF_ZNT.entry(e);},g),turn=(n,half,ph)=>V(([n,half,ph])=>{S.turn={cur:n,half:half,phase:ph,ended:false};Draw();},[n,half,ph]);
 // --- 遅れた進入(A2.5)
 await sel('BV6','mph');g=await G('GER',S1,'22A5');Q('進入の範囲',(await ent(g)).ok,1);
 await sel('BV6','mph');g=await G('GER',S1,'22A3');r=await ent(g);console.log(JSON.stringify(r));Q('T1: 塞がれていないので外',/1 ターン遅れて 4 ヘクス以内/.test(r.bad)&&/0 \/ 2 ヘクス/.test(r.bad),true);
 await G('SOV',E1,'22A5');await G('SOV',E1,'22A6');r=await ent(g);Q('T1: 全部塞がれた',/進入のヘクスは全部塞がれています/.test(r.bad),true);
 await turn(2,0,'mph');await V(()=>{S_LOS.fZb={};});r=await ent(g);console.log(JSON.stringify(r));Q('T2: 4 ヘクス以内',[r.dl,/ここは 2 ヘクス/.test(r.bad),/2 \/ 2/.test(r.bad)],[1,true,true]);
 await go('GER',g);await tap('22A3');await V(()=>mfMvOff());await T(500);Q('小窓に出る',(await txt('遅れた進入\\(A2.5\\)[^。]*')).length>10,true);await shot('01');await V(()=>mfMvDrop());
 g2=await G('GER',S1,'22M1');r=await ent(g2);console.log(JSON.stringify(r));Q('T2: 遠い盤端は不可',!r.dl&&/4 ヘクス以内の盤端だけ/.test(r.bad),true);await turn(5,0,'mph');r=await ent(g2);console.log(JSON.stringify(r));
 // --- 突撃での進入(A2.5・A4.7)
 await sel('BV6','aph');g=await G('GER',S1,'22A5');await V(()=>btEnsureGraph().then(()=>1));await mu(g,'adv');await T(500);Q('ボタンが出る',(await txt('盤外からこのヘクスへ進入')).length>0,true);console.log(await txt('盤外からこのヘクスへ進入.{0,120}'));await shot('02');await V(()=>{window.__t='';mfAdvOff();});await T(500);
 r=await V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return [losHexNameFromColRow(e.col,e.row),!!e.st.advIn,window.__t,nmGeList(g).items.map(x=>!!x.cx),!!MF_ADV_ON()];},g);console.log(JSON.stringify(r));Q('同じヘクスに入る',[r[0],r[1],/盤外から進入/.test(r[2])],['A5',true,true]);
 await sel('BV6','aph');g=await G('GER',S1,'22E5');await V(()=>btEnsureGraph().then(()=>1));await mu(g,'adv');await T(400);Q('盤の中では出ない',await txt('盤外からこのヘクスへ進入'),'');await V(()=>mfAdvX());
 await sel('BV6','aph');g=await G('GER',S1,'22A5');g2=await G('SOV',E1,'22A5');await V(()=>btEnsureGraph().then(()=>1));await mu(g,'adv');await T(400);await V(()=>mfAdvOff());await T(600);await shot('04');Q('敵がいれば白兵戦の画面',await V(()=>{var e=document.getElementById('mfRy');return !!e&&/白兵戦/.test(e.innerText);}),true);await V(()=>{try{mfCcClose();}catch(e){}});
 // --- 据えつけた砲(A12.34)
 const GN=(n,id,hex,st,x)=>V(([n,id,hex,st,x])=>{var h=HX(hex);nmSideList(nmSuSide(n)).push(Object.assign({boardId:h.bd,col:h.col,row:h.row,veh:null,gun:id,tca:null,facing:0,grp:null,ce:false,st:st||{}},x||{}));Draw();},[n,id,hex,st,x]);
 const gs=()=>V(()=>nmSideList('f').concat(nmSideList('e')).filter(e=>e.gun).map(e=>[e.hip?1:0,e.st&&e.st.conc?1:0])[0]),cs2=g=>V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return [e.hip?1:0,nmGeList(g).items.map(x=>x.conc?1:0).join('')];},g);
 const CR=[['mmc','2-2-8(乗員)']],hipE=g=>V(g=>{nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g||x.gun).forEach(e=>{e.hip=1;});Draw();},g);
 const setG=async(a,b,hip,ter)=>{await sel('ASLG','pfph');g=await G('GER',CR,a,{conc:true});await GN('GER','g_75pak40_ge',a,{conc:1});if(hip)await hipE(g);g2=await G('SOV',E1,b);await T(1500);};
 await V(()=>{window.__los=null;});
 for(const [a,b,rd,x,n] of [['5J5','5K5',3,[[0,1],'1'],'色つき 3 → 「?」のまま'],['5J5','5K5',5,[[0,0],'0'],'色つき 5・16 ヘクス以内 → 操作班も失う']]){await setG(a,b);console.log(n,'前',JSON.stringify([await gs(),await cs2(g)]));const u=await V(([a,b])=>{var x=HX(a),y=HX(b);return [clTerT(x.bd+':'+x.col+':'+x.row),clTerT(y.bd+':'+y.col+':'+y.row)];},[a,b]);await AB(a,b);await sh('gun','g_75pak40_ge');await T(300);console.log(u.join(),JSON.stringify(await SH()).slice(0,200));await die('th',rd,3);await T(1500);r=await cs2(g);Q(n,[await gs(),r[1]],x);console.log(await txt('撃った TH の色つきの目[^)]*'));}
 // HIP の砲
 await setG('5J5','5K5',1);Q('林の中の HIP は見られても HIP',[await gs(),(await cs2(g))[0]],[[1,1],1]);await AB('5J5','5K5');await sh('gun','g_75pak40_ge');await die('th',3,3);await T(1500);Q('HIP で撃つ・色つき 3 → 「?」の下',[await gs(),await cs2(g)],[[0,1],[0,'1']]);console.log(await txt('HIP の砲を.{0,70}'));await shot('03');
 await setG('5J5','5K5',1);await AB('5J5','5K5');await sh('gun','g_75pak40_ge');await die('th',6,3);await T(1500);Q('HIP・色つき 6 → 見つかる',[await gs(),await cs2(g)],[[0,0],[0,'0']]);
 await setG('5J5','5EE9',1);r=await V(()=>{var g=nmSideList('f').concat(nmSideList('e')).filter(e=>e.gun)[0];return MF_CON.eyes(MF_FL.hOf(g),nmSuSide('GER'),g).go.length;});await AB('5J5','5K5');await sh('gun','g_75pak40_ge');await die('th',6,3);await T(1500);console.log('見ている敵',r);Q('LOS の敵がいない → HIP のまま',[await gs(),await cs2(g)],[[1,1],[1,'1']]);
 await setG('5Y7','5Y9',1);await V(()=>{try{mfMvEnd();}catch(e){}});await T(1500);Q('開豁地の HIP の砲は、見えたら「?」の下',[await gs(),await cs2(g)],[[0,1],[0,'1']]);console.log(await txt('HIP の砲を.{0,70}'));
 await setG('5Y7','5B2',1);r=await V(async()=>{await btEnsureGraph();return MF_ZNT.chk().filter(x=>/A12\.3/.test(x.r)).map(x=>x.t+x.r);});console.log(r.join('|'));Q('配置の確かめ: LOS の外なら開豁地でもよい',r.length,0);
 await V(()=>{nmSideList('f').concat(nmSideList('e')).filter(e=>e.gun)[0].st.lim=1;});r=await V(()=>MF_ZNT.chk().filter(x=>/A12\.34/.test(x.r)).map(x=>x.t));Q('Limbered は不可',r.length>0,true);
 // 車両が撃っても、同じヘクスの歩兵の「?」は残る
 await sel('BV134','pfph');g=await G('GER',S1,'5J5',{conc:true});await VH('GER','afv_pz4h_ge','5J5',{facing:3,vid:'v1'});await G('SOV',E1,'5K5');await T(900);await AB('5J5','5K5');await sh('ma','afv_pz4h_ge');await V(()=>mfIjSet2('gtt','inf'));await die('th',3,3);await T(1500);Q('戦車が撃っても歩兵の「?」は残る',(await cs2(g))[1],'1');
 // SSR の橋の絵(v638 で消えていた)
 const svg=()=>V(()=>document.querySelectorAll('.mfSsrT').length+'/'+[...document.querySelectorAll('.mfSsrT')].filter(g=>g.children.length>1).length);
 await sel('BV9','pfph');await T(1500);r=await svg();console.log('BV9 の橋の絵',r);Q('BV9 の橋の絵',r.split('/')[1]>='3',true);await shot('05');
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});