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
 const H='22L2',SC='BV6';p.on('console',m=>{const t=m.text();if(/^nt|^nv|^zn|^sx|^ub|^rcs|^mixv|Error/.test(t))console.log('C>',t.slice(0,300));});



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

 const bar=()=>V(()=>document.body.innerText.replace(/\n+/g,'|'));

 await sel('ASLH','mph');await V(async()=>{await btEnsureGraph();});await L0();await V(()=>{S_LOS.nt=null;});
 const gt=await V(()=>{for(var h of [0,1]){S.turn.half=h;if(nmSuSide(smPhsX())===nmSuSide('GER'))return h;}function smPhsX(){return (curScen().atkFirst||0),S.turn.half?'SOV':'GER';}return 0;});console.log('独の半ターン',gt);
 const HS=await V(()=>{var nb=(b,c,r)=>BTG.nodes.map((n,i)=>n);var o={far:[],wd:null},D=MF_NT.dist;
  var N=BTG.nodes.filter(n=>/^[234]$/.test(String(n.b)));var cn=N.map(n=>losColRowToGlobalCanon(n.b,n.c,n.r));
  N.forEach((n,i)=>{if(n.terr!=='Open Ground')return;var h={bd:String(n.b),col:n.c,row:n.r,lv:0};if(MF_NV.ex(h,nmSuSide('GER')))return;var t=[1,2,3,4,5,6].map(d=>{var q=MF_NV.to(h,d);return q?q.bd+losHexNameFromColRow(q.col,q.row)+':'+((BTG.nodes[BTG.byKey[q.bd+':'+q.col+':'+q.row]]||{}).terr):'-';});if(t.every(x=>x!=='-'))o.far.push([n.b+losHexNameFromColRow(n.c,n.r),t]);});return o.far;});
 console.log('道路から離れた開豁地',HS.length,JSON.stringify(HS.slice(0,4)));
 const mid=x=>{const m=/^(\d)([A-Z]+)(\d+)$/.exec(x[0]);return m[1]!=='4'&&m[2]>='F'&&m[2]<='Z'&&m[2].length===1&&+m[3]>2&&+m[3]<9;};const og=HS.find(x=>mid(x)&&x[1].filter(t=>/Open/.test(t)).length>=5)||HS[0],X=og[0],to=d=>og[1][d-1].split(':')[0];const dOG=[1,2,3,4,5,6].find(d=>/Open/.test(og[1][d-1]));console.log('X',X,JSON.stringify(og[1]));
 const rtN=()=>V(()=>S_LOS.route&&S_LOS.route.hexes.map(h=>h.boardId+losHexNameFromColRow(h.col,h.row))),ntm=g=>V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return e&&{r:(e.st.ntm||{}).res,ti:!!e.st.ti,mv:!!e.st.mv,clk:!!e.st.clk,fm:!!e.st.fm,f:e.st.fired||'',at:e.boardId+losHexNameFromColRow(e.col,e.row),c:nmGeList(g).items.some(x=>x.conc)};},g),nv=(...a)=>V(a=>mfNv.apply(null,a),a).then(()=>T(400)),BT=()=>V(()=>(document.getElementById('mfMvBar')||{}).innerText||'');
 const zm=async(h,n)=>{await V(async h=>{S_LOS.zoom=2.4;Draw();await new Promise(r=>setTimeout(r,500));var x=HX(h),g=losColRowToGlobalCanon(x.bd,x.col,x.row),L=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,L),el=document.querySelector('[onclick*="LosMapClick"]'),r=el.getBoundingClientRect(),w=document.getElementById('losScrollWrap');w.scrollLeft+=r.left+d.x/L.totalW*r.width-480;w.scrollTop+=r.top+d.y/L.totalH*r.height-400;},h);await T(600);await shot(n);};
 const sd1=async()=>{await turn(gt,'mph',2);};await sd1();
 // 隠蔽地形 +1
 const wz=HS.find(x=>mid(x)&&x[1].some(t=>/Woods/.test(t)));console.log('林の隣',JSON.stringify(wz));
 if(wz){const d=wz[1].findIndex(t=>/Woods/.test(t)),W=wz[1][d].split(':')[0];g=await G('GER',S1,wz[0]);await go('GER',g);await tap(wz[0]);await nv('mv',1,1);await tap(W);r=await rt();console.log('林',r,await err());Q('林 2+1',r,[0,3]);await zm(W,'01');await V(()=>mfMvCancel());
  await L0();g=await G('GER',S1,wz[0],{conc:true});await V(g=>{mfNv('ck1',g);},g);await go('GER',g);await tap(wz[0]);Q('Cloaking 6 MF',await V(()=>losCurrentUnitMF()),6);await nv('mv',1,1);await tap(W);Q('Cloaking は +1 なし',await rt(),[0,2]);console.log(await BT());await zm(W,'02');await V(()=>mfMvCancel());
  await L0();g=await G('GER',S1,wz[0]);console.log('突撃',JSON.stringify(await V(([a,b])=>{var x=HX(a),y=HX(b),e=nmSideList(nmSuSide('GER'))[0];return MF_AV.cost(x,y,e,nmSuSide('GER'),'GER',[]);},[wz[0],W])));}
 // Movement DR
 await L0();g=await G('GER',S1,X);await go('GER',g);await tap(X);await tap(to(dOG));Q('DR の前は進めない',[(await rt()).length,/Movement DR/.test(await toast())],[1,true]);await zm(X,'03');
 await nv('mv',6,4);Q('Stealthy 6・4 は迷わない',(await ntm(g)).r,'ok');await tap(to(dOG));Q('進める',(await rt()).length,2);await V(()=>mfMvCancel());await go('GER',g);await tap(X);Q('取り消しても DR は残る',(await ntm(g)).r,'ok');await V(()=>mfMvCancel());
 await L0();g=await G('GER',S1,X);await go('GER',g);await tap(X);await nv('mv',6,5);Q('6・5 で迷う',(await ntm(g)).r,'sd');await nv('st',dOG,dOG===1?2:1);console.log(await BT());Q('迷う',(await ntm(g)).r,'st');await zm(X,'04');
 await tap(to(dOG%6+1));Q('ほかへ行けない',(await rt()).length,1);await nv('go');Q('1 歩',(await rtN())[1],to(dOG));await V(()=>mfMvEnd());Q('途中で止まれない',/MF がなくなるまで/.test(await toast()),true);
 for(let i=0;i<6;i++){if(!/→/.test(await BT()))break;await nv('go');}console.log(JSON.stringify(await rtN()),await BT());await V(()=>{if(MF_MVA())mfMvEnd();});await T(400);console.log(JSON.stringify(await ntm(g)));Q('終わり',[(await ntm(g)).mv,await V(()=>!!MF_MVA())],[true,false]);
 // TI: 照明
 await L0();g=await G('GER',S1,X);await V(([a,d])=>{var h=HX(a),c=MF_NT.mv(MF_NT.c(h),d,5);MF_NT.s().st=[{x:Math.round(c.x),y:Math.round(c.y),o:S.turn.cur*2+S.turn.half}];Draw();},[X,dOG]);await go('GER',g);await tap(X);console.log('ex',await V(a=>MF_NV.ex(HX(a),nmSuSide('GER')),X));r=await ntm(g);await nv('mv',6,6);await nv('st',dOG,dOG===1?2:1);for(let i=0;i<6;i++){if(!/→/.test(await BT()))break;await nv('go');}console.log(await BT());await V(()=>{if(MF_MVA())mfMvEnd();});await T(400);r=await ntm(g);console.log(JSON.stringify(r),await toast());Q('照明の手前で TI',r.ti,true);await V(()=>{MF_NT.s().st=[];});
 // ソ連軍
 await L0();await turn(gt?0:1,'mph',2);g=await G('SOV',[['mmc','4-4-7[1]']],X);await go('SOV',g);Q('No Move',[await V(()=>!!MF_MVA()),/No Move/.test(await toast())],[false,true]);await zm(X,'05');
 const gl=await G('SOV',[['smc','9-1'],['mmc','4-4-7[1]']],to(dOG));Q('指揮官: 攻撃の前は不可',await V(()=>MF_NV.ld().w),'独軍が攻撃を済ませてから');await V(()=>{mfNt('open');mfNv('atk');});await shot('06');await nv('ld',3);Q('3 は不可',(await ntm(gl)).fm,false);await V(()=>{MF_NT.s().ld=0;});await nv('ld',2);Q('2 < ELR 3 で動ける',[(await ntm(gl)).fm,(await ntm(g)).fm],[true,false]);await V(()=>mfNt('close'));
 Q('Lax と指揮官つき Normal',await V(([a,b])=>{var L=nmSideList(nmSuSide('SOV'));return [a,b].map(k=>MF_NV.cls(L.filter(e=>e.grp===k)[0]));},[g,gl]),['L','N']);
 const gg=await G('GER',S1,to(dOG%6+1));await T(800);Q('既知の敵を見た',(await ntm(g)).fm,true);
 // 撃たれて動ける
 await L0();await turn(gt,'pfph',2);const pr=await V(a=>{var h=HX(a),c=MF_NT.c(h),b=null;BTG.nodes.forEach(n=>{if(b||n.terr!=='Open Ground')return;var q=losColRowToGlobalCanon(n.b,n.c,n.r);if(MF_NT.dist(c,q)!==3)return;var r=losCheckLOSGlobal(c.x,c.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason);if(!r.blocked)b=n.b+losHexNameFromColRow(n.c,n.r);});return b;},X);
 g2=await G('GER',S1,X,{conc:true});await V(g=>mfNv('ck1',g),g2);g=await G('SOV',[['mmc','4-4-7[1]']],pr);await T(500);Q('Cloaking は既知でない',(await ntm(g)).fm,false);await AB(X,pr);await V(()=>{mfIjDie('rd',5);mfIjDie('wd',6);});await T(1200);await V(()=>mfIjClose());await T(600);r=[await ntm(g),await ntm(g2),await V(()=>MF_NT.s().atk)];console.log(JSON.stringify(r));Q('攻撃された → 動ける・撃った Cloaking はなくなる',[r[0].fm,r[1].clk,r[1].c,r[2]],[true,false,false,1]);
 // Jitter: 守る側
 await L0();await turn(gt,'mph',2);await V(()=>{MF_NT.s().ga=1;});g=await G('SOV',[['mmc','4-4-7[1]']],pr,{conc:true});g2=await G('GER',S1,X,{conc:true});await V(g=>mfNv('ck1',g),g2);await go('GER',g2);await tap(X);await nv('mv',6,5);await nv('st',2,2);await T(900);r=await ntm(g);console.log('J4',JSON.stringify(r),JSON.stringify(await ntm(g2)));Q('4: 守る側の Lax が撃つ',[r.f,r.c],['臨機',false]);await zm(X,'07');
 // Jitter: 動く側 12
 await L0();await V(()=>{MF_NT.s().ga=1;});g2=await G('GER',S1,X,{conc:true});await go('GER',g2);await tap(X);await nv('mv',6,5);await nv('st',6,6);await T(700);r=await ntm(g2);console.log('J12',JSON.stringify(r),await toast());Q('12: 動く側が撃って終わり',[r.f,r.c,await V(()=>!!MF_MVA())],['準備',false,false]);
 // Cloaking 一括
 await L0();await V(()=>{S_LOS.nt=null;});await turn(gt,'rph',1);g=await G('GER',S1,X);await T(300);Q('札に ●',await V(()=>/●/.test((document.getElementById('mfNtC')||{}).textContent)),true);await V(()=>{mfNt('open');mfNv('ck');});await shot('08');Q('一括',[(await ntm(g)).clk,(await ntm(g)).c],[true,true]);await V(()=>mfNt('close'));
 // 敵のいる Location に入ると失う
 await V(()=>mfNt('close'));
 // HIP
 await sel('BV6','mph');const H6='22L2';g=await G('SOV',[['mmc','4-4-7[1]']],H6);await go('SOV',g);Q('昼は変わらない',[await V(()=>!!MF_MVA()),await V(()=>MF_NTDT()),await V(()=>!!MF_NV.c())],[true,2,false]);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
