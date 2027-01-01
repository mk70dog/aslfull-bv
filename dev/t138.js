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

 let g,g2,r;
 const L0=()=>V(()=>{try{mfMvDrop();}catch(e){}nmSideList('f').splice(0);nmSideList('e').splice(0);S.rlD=null;Draw();});
 const set=(g,x)=>V(([g,x])=>{nmGeList(g).items.forEach(q=>Object.assign(q,x));nmStSave(g);},[g,x]);
 const rows=async()=>{await T(700);for(let i=0;i<60;i++){await V(()=>MF_RL.run());if(!await V(()=>MF_RL.busy()))break;await T(300);}await T(900);return V(()=>MF_RL.rows().map(r=>[losHexNameFromColRow(r.h.col,r.h.row),r.st,r.t,r.why]));};
 const BR={broken:true,dm:true};

 const D=()=>V(()=>(document.getElementById('mfSx')||{}).innerText||''),Lq=()=>V(()=>MF_SW.l().map(q=>({id:q.id,h:q.b+losHexNameFromColRow(q.c,q.r),lost:q.lost||0,em:MF_SW.em(q),drm:q.drm,dr:q.dr,out:q.out||0,n:q.E.length,go:!!q.go,o:q.o})));
 const ok0=()=>V(()=>{[...document.querySelectorAll('button')].filter(b=>b.innerText.trim()==='OK').forEach(b=>b.click());});
 const turn=(h,ph,c)=>V(([h,ph,c])=>{S.turn={cur:c||1,half:h,phase:ph,ended:false};saveState();Draw();},[h,ph,c]);
 const mhN=(bd)=>V(bd=>{var o=[];for(var c=0;c<33;c++)for(var r=0;r<11;r++){var n;try{n=losHexNameFromColRow(c,r);}catch(e){continue;}var x=btNodeOfT(bd,c,r);if(x&&MF_SEWH.at(bd,c,r))o.push(n+':'+MF_SEWH.at(bd,c,r));}return o;},bd);
 await V(()=>{window.btNodeOfT=(b,c,r)=>BTG.byKey[b+':'+c+':'+r]!=null;});
 // ---- BV4
 await sel('BV4','mph');await V(async()=>{await btEnsureGraph();});let m1=await mhN('1'),m20=await mhN('20');console.log('盤1',m1.join(' '));console.log('盤20',m20.join(' '));
 Q('1AA5・1Y9',[m1.includes('AA5:c'),m1.includes('Y9:r')],[true,true]);Q('土の道だけは違う(1Y10 など)',m1.some(x=>/^Y10|^Q1:/.test(x)),false);
 g=await G('SOV',[['mmc','6-2-8[E]'],['smc','9-1']],'1AA5');
 const row=(nat,g)=>V(([nat,g])=>{var sd=nmSuSide(nat),e=nmSideList(sd).filter(x=>x.grp===g)[0];return MF_SWROW(e,sd);},[nat,g]);
 let hf=0;for(const h of [0,1]){await turn(h,'mph');if((await row('SOV',g))[3])hf=h;}console.log('ソ連軍の half',hf);await turn(1-hf,'mph');Q('相手の番は入れない',(await row('SOV',g))[3],null);await turn(hf,'rph');Q('MPh でない',(await row('SOV',g))[3],null);await turn(hf,'mph');Q('入れる',(await row('SOV',g))[3],'sewer');
 const gos=async(nat,g)=>{await V(([nat,g])=>{var sd=nmSuSide(nat),e=nmSideList(sd).filter(x=>x.grp===g)[0];MF_SWGO(null,sd,e);},[nat,g]);await T(500);};
 await gos('SOV',g);console.log(await D());await shot('01');await V(()=>{mfSw('d',3);mfSw('decl','');});await T(400);r=(await Lq())[0];Q('宣言: 地図から消え、行き先待ち',[r.go,r.n,await V(g=>S_LOS.friendHexes.concat(S_LOS.enemyHexes).some(e=>e.grp===g),g)],[true,1,false]);
 const dst=()=>V(()=>{var q=MF_SW.l().filter(q=>q.go)[0];return MF_SW.dest(q).map(i=>BTG.nodes[i].b+losHexNameFromColRow(BTG.nodes[i].c,BTG.nodes[i].r));});r=await dst();console.log('行き先',r.join());await T(500);await shot('02');
 const tt=n=>V(n=>{var q=MF_SW.l().filter(q=>q.go)[0],h=HX(n);mfSw('to',q.id,BTG.byKey[h.bd+':'+h.col+':'+h.row]);},n);
 await tt('1Z7');await T(300);r=(await Lq())[0];Q('1Z7 の下へ',[r.h,r.go],['1Z7',false]);Q('修正: 敵のいない建物 −1',await V(()=>MF_SW.drm(MF_SW.l()[0]).map(d=>d[0])),[-1]);await shot('03');
 const id=await V(()=>MF_SW.l()[0].id);await V(id=>{mfSw('d',5);mfSw('em',id);},id);Q('5 − 1 = 4 で出られる',(await Lq())[0].em,'ok');await turn(hf,'aph');await T(1200);await V(()=>mfSw('open'));await T(300);console.log((await D()).slice(0,260));await shot('04');
 await V(id=>mfSw('out',id,0),id);await T(500);Q('Manhole に出た(隠蔽)',await V(g=>{var e=S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>e.grp===g)[0];return [e.boardId+losHexNameFromColRow(e.col,e.row),MF_FL.of(e),nmGeList(g).items.every(x=>x.conc),!!(e.st||{}).sw];},g),['1Z7',0,true,false]);Q('下水道は空',(await Lq()).length,0);await ok0();
 // Lost
 await turn(hf,'mph',2);await gos('SOV',g);await V(()=>{mfSw('d',6);mfSw('decl','');});r=await V(()=>MF_SW.l()[0].go.lost);Q('6 は Lost',r,1);await T(400);await shot('05');const ds=await dst();await tt(ds.filter(x=>x!=='1Z7')[0]);r=(await Lq())[0];Q('Lost のまま',r.lost,1);Q('Lost 中 +1',(await V(()=>MF_SW.drm(MF_SW.l()[0]))).some(d=>d[0]===1&&/Lost/.test(d[1])),true);
 await V(()=>{var q=MF_SW.l()[0];mfSw('d',6);mfSw('em',q.id);});console.log(JSON.stringify(await Lq()));
 // 保存して読み直す
 await V(()=>saveState());r=await V(()=>{var o=JSON.parse(JSON.stringify(nmBkPay()));return Object.keys(o.swr||{}).length;});Q('バックアップに入る',r>0,true);
 // 次のターン: 動かないと知らせる、Lost +1
 await turn(hf,'mph',3);await T(1200);r=await V(()=>MF_SW.due(MF_SW.l()[0]));Q('動かす知らせ',!!r,true);await V(()=>{var q=MF_SW.l()[0];mfSw('d',5);mfSw('dr',q.id);});Q('Lost 中の 5+1=6 は Lost のまま',await V(()=>MF_SW.l()[0].go.lost),1);r=await dst();const cur=(await Lq())[0].h;Q('同じヘクスには残れない',r.includes(cur),false);await V(()=>{MF_SW.l()[0].go.lost=0;});await tt(r[0]);Q('Lost が解けた',(await Lq())[0].lost,0);
 // 発見 → 真上から撃つ
 const HN=(await Lq())[0].h;console.log('いま',HN);const ge=await G('GER',[['mmc','4-6-7[1]'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]']],HN);r=await V(()=>MF_SW.drm(MF_SW.l()[0]));console.log(JSON.stringify(r));Q('敵の統制 MMC +3',r.some(d=>d[0]===3),true);await V(()=>{var q=MF_SW.l()[0];mfSw('d',6);mfSw('em',q.id);});Q('発見',(await Lq())[0].em,'dis');await turn(hf,'dfph',3);await V(()=>mfSw('open'));await T(400);console.log((await D()).slice(0,420));await shot('06');
 await V(()=>mfSw('fire',MF_SW.l()[0].id,0));await T(1500);await ok0();await T(300);await shot('07');await V(()=>mfIjStep2());await T(900);const ij=()=>V(()=>(document.body.innerText||'').replace(/\n+/g,'|'));let x8=await ij();Q('PBF 2 倍で 24',/FP 24 → 24列\s*DRM -2/.test(x8)&&!/上の階から/.test(x8),true);console.log((x8.match(/FP \d+ →[^|]*\|[^|]*\|/)||[])[0]);await shot('08');
 // 修正の下準備: 士気チェックで混乱 → 除去
 await V(()=>{var q=MF_SW.l()[0],e=S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>e.st&&e.st.sw===q.id)[0];nmGeList(e.grp).items.filter(x=>x.kind==='mmc')[0].broken=true;nmStSave(e.grp);mfIjClose();});await T(3200);r=(await Lq())[0];Q('混乱した分隊は除去、指揮官は残る',[r.out,r.n,await V(g=>nmGeList(g).items.map(x=>x.label+(x.conc?'?':'')),g)],[0,1,['9-1?']]);await shot('09');
 Q('地図に残っていない',await V(()=>S_LOS.friendHexes.concat(S_LOS.enemyHexes).some(e=>e.st&&e.st.sw)),false);
 // AFPh 下から上へ
 await turn(hf,'afph',3);await V(()=>mfSw('fire',MF_SW.l()[0].id,1));await T(1500);await ok0();x8=await ij();Q('下から: A が下水道',/A 1盤 X6\(下水道\) → B 1盤 X6/.test(x8),true);await V(()=>mfIjClose());await T(3200);Q('戻った',(await Lq())[0].out,0);
 // 動けない・動かない
 await turn(hf,'dfph',4);await V(()=>mfSw('open'));await T(300);Q('動いていない時の除去',/動いていません/.test(await D()),true);await V(()=>mfSw('kill',MF_SW.l()[0].id));await T(600);Q('除去',[(await Lq()).length,await V(g=>nmGeList(g).items.length,g)],[0,0]);await V(()=>mfSw('close'));
 // 瓦礫の下: 出る dr なし
 await turn(hf,'mph',5);g=await G('SOV',[['mmc','6-2-8[E]']],'1AA5');await V(()=>{var h=HX('1Y5');S_LOS.rubHex=S_LOS.rubHex||{};S_LOS.rubHex['1:'+h.col+':'+h.row]={m:'s',lv:0};});await gos('SOV',g);await V(()=>{mfSw('d',1);mfSw('decl','');});await tt('1Y5');Q('瓦礫の下には入れるが、出る dr はない',(await Lq())[0].em,'blk');await V(()=>{S_LOS.rubHex={};MF_SW.l().forEach(q=>q.x=1);});
 // 4 個分隊は入れない・敵は 4TC
 g=await G('SOV',[['mmc','6-2-8[E]'],['mmc','6-2-8[E]'],['mmc','6-2-8[E]'],['mmc','6-2-8[E]']],'1AA5');Q('3 個分隊まで',/3 個分隊/.test(await V(g=>MF_SW.no([S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>e.grp===g)[0]]),g)),true);
 await L0();await turn(1-hf,'mph',5);g=await G('GER',[['mmc','4-6-7[1]'],['smc','9-1']],'1AA5');Q('独軍の行も出る',(await row('GER',g))[3],'sewer');await gos('GER',g);console.log((await D()).slice(0,200));Q('4TC が要る',/4TC/.test(await D()),true);await shot('10');
 await V(g=>{var o=Math.random;Math.random=()=>0;mfSw('tc',g,nmGeList(g).items.filter(x=>x.kind==='smc')[0].pid);Math.random=o;},g);await T(300);Q('DR2+4=6 ≤ 9 合格で入れる',/宣言して dr/.test(await D()),true);await V(()=>mfSw('close'));
 // ---- BV135
 await sel('BV135','mph');await V(async()=>{await btEnsureGraph();});console.log('盤21',(await mhN('21')).join(' '));console.log('盤23',(await mhN('23')).join(' '));console.log('盤20',(await mhN('20')).join(' '));
 await L0();g=await G('GER',[['mmc','2-3-7[2](HS)']],'20Z3');for(const h of [0,1]){await turn(h,'mph');const w=await V(g=>{var e=S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>e.grp===g)[0];return [MF_SX.no(nmSuSide('GER'),e,0),(MF_SWROW(e,nmSuSide('GER'))||[])[3]];},g);console.log(JSON.stringify(w));if(w[1])Q('T1 は普通の移動ができない',/下水道移動を使わなければ/.test(w[0]),true);}
 // ---- BV3
 await sel('BV3','mph');await V(async()=>{await btEnsureGraph();});console.log('盤23',(await mhN('23')).join(' '),'/ 8',(await mhN('8')).join(' '));const cp=await V(()=>{var L=(scenarioMmcListForNat('SOV')||[]).map(u=>u.lbl);return L;});console.log(cp.join());await L0();const g3=await G('SOV',[['mmc','3-3-7[P]']],'20Z3'),g4=await G('SOV',[['mmc','4-4-7[1]']],'20Z3');Q('国内軍だけ',await V(([a,b])=>[a,b].map(g=>MF_SW.cap(S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>e.grp===g)[0],'SOV')),[g3,g4]),[true,false]);
 // 運河の下は通れない(盤 23)
 await turn(0,'mph');r=await V(()=>{var h=HX('23H7'),q={b:h.bd,c:h.col,r:h.row,nat:'SOV',E:[],sz:{n:1,s:0},nw:0};return MF_SW.dest(q).map(i=>BTG.nodes[i].b+losHexNameFromColRow(BTG.nodes[i].c,BTG.nodes[i].r));});console.log('23H7 から',r.join());r=await V(()=>{var h=HX('23K4'),q={b:h.bd,c:h.col,r:h.row,nat:'SOV',E:[],sz:{n:1,s:0}};return MF_SW.dest(q).map(i=>BTG.nodes[i].b+losHexNameFromColRow(BTG.nodes[i].c,BTG.nodes[i].r));});console.log('23K4 から',r.join());Q('運河の向こうの 23K7 へは行けない',r.includes('23K7'),false);
 // ---- ほかのシナリオでは出ない
 await sel('BV5','mph');await V(async()=>{await btEnsureGraph();});await L0();g=await G('SOV',[['mmc','5-2-7[1]']],'20Z3');Q('BV5 では出ない',await row('SOV',g),null);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
