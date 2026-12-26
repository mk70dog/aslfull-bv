// v611 sample-ui76 Armored Assault(D9.31)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,500)));p.on('console',m=>{const t=m.text();if(/^(sh|rf|pw|enc|lk|cc|grpStack|flBar|vck|ujList|mg|mc|sq)/.test(t))E.push('log '+t.slice(0,300));});let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500),shot=n=>p.screenshot({path:OUT+n+'.png'});
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV126');});await T(2500);
 await V(async()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));window.HN=n=>{var c=losHexNameToColRow(n);return {bd:'1',col:c.col,row:c.row,lv:0};};window.E1=g=>['f','e'].map(s=>nmSideList(s)).flat().filter(x=>x.grp===g)[0];window.AT=(n,x)=>nmSideList(nmSuSide(n)).filter(e=>{var h=HN(x);return e.grp&&e.col===h.col&&e.row===h.row;}).map(e=>nmGeList(e.grp).items.map(i=>i.kind+':'+i.label).join('+')).join('/');});
 const ph=x=>V(x=>{S.turn.phase=x;},x);
 const G=(nat,L,hex,x)=>V(([nat,L,hex,x])=>{var h=HN(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:S_LOS.boards[0].id,col:h.col,row:h.row,st:{},grp:s};MF_FL.put(e,0);nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,hex,x]);
 const una=(n,ty,l,hex)=>V(([n,ty,l,hex])=>{var h=HN(hex);var r=MF_PW.rec({n:n,ty:ty,l:l,us:{sq:3,hs:2,smc:1}[ty],vp:ty==='sq'?2:ty==='hs'?1:3,c:n==='GER'?'SOV':'GER',h:[h.bd,h.col,h.row,0],s:'free'});return r.id;},[n,ty,l,hex]);
 const pris=(n,ty,l,hex,g,i)=>V(([n,ty,l,hex,g,i])=>{var h=HN(hex),x=nmGeList(g).items[i||0];return MF_PW.rec({n:n,ty:ty,l:l,us:{sq:3,hs:2,smc:1}[ty],vp:ty==='sq'?2:ty==='hs'?1:3,c:n==='GER'?'SOV':'GER',h:[h.bd,h.col,h.row,0],s:'pris',g:String(g),gp:x.pid,gl:x.label}).id;},[n,ty,l,hex,g,i]);
 const R=id=>V(id=>{var r=MF_VC.st().p[id];return r&&[r.s,r.us,r.vp,r.mel||0,r.es?1:0];},id);
 const cc=(hex,n)=>V(([hex,n])=>MF_LKCC(HN(hex),nmSuSide(n)),[hex,n]);const C=f=>V(f),close=()=>V(()=>mfRyClose());
 await ph('mph');

 const W=()=>V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));S_LOS.wreckHexes={};if(S.savedGroups)S.savedGroups[S.scen.sel]={};mfPwX();try{mfMcClose();mfRyClose();}catch(e){}Draw();}).then(()=>T(900));
 const VH=(n,id,hex,x)=>V(([n,id,hex,x])=>{var h=HN(hex);nmSideList(nmSuSide(n)).push(Object.assign({boardId:'1',col:h.col,row:h.row,veh:id,gun:null,tca:null,facing:0,grp:null,ce:false,st:{}},x||{}));Draw();},[n,id,hex,x]);
 const st=()=>V(()=>({t:CCG.sq.turn,m:CCG.sq.m,ap:!!CCG.applied,n:CCG.log.length})),cv=(ix,d,x2)=>V(([ix,d,x2])=>{mfSqM('cv');var s=CCG.sq.turn,L=s==='A'?CCG.A:CCG.D;ix.forEach(i=>mfSqCv('u',L[i].pid));mfSqCvDr(d,x2);},[ix,d,x2]),log=()=>V(()=>CCG.log.slice(-1)[0]);

 const sum=()=>V(()=>{var e=document.querySelector('#mfRy .ij2Sum');return e?e.innerText.replace(/\s+/g,' '):'';}),txt=()=>V(()=>document.getElementById('mfRy').innerText.replace(/\s+/g,' '));
 const calc=(s)=>V(s=>{var Z=MF_CC.calc(s,CCG.atk[s][0]);return Z&&[Z.od.r,Z.drm,Z.p.join('/')];},s);
 const inf=(s,a,t,d)=>V(([s,a,t,d])=>{mfSqM('inf');var A=s==='A'?CCG.A:CCG.D,T=s==='A'?CCG.D:CCG.A;a.forEach(i=>mfCcTg(s,0,'a',A[i].pid));t.forEach(i=>mfCcTg(s,0,'t',T[i].pid));if(d){mfCcDr(s,0,d);mfSqInf();if(CCG.sq.io)mfSqIo(0);}},[s,a,t,d]);
 const S4='4-4-7[1]',G4='4-6-7[1]';await V(()=>{curScen().dt='1944/6/28';});
 const RD=g=>V(g=>{var e=E1(g);return e&&e.rd?[e.rd.k,losHexNameFromColRow(e.col,e.row)]:e?losHexNameFromColRow(e.col,e.row):null;},g);
 const veh=n=>V(n=>nmSideList(nmSuSide(n)).filter(e=>e.veh).map(e=>[losHexNameFromColRow(e.col,e.row),e.st.mpu||0,e.st.mv||0]),n);
 const menu=hex=>V(hex=>{var h=HN(hex),b=S_LOS.boards[0];MF_RM.h=null;try{mfRmClose();}catch(e){}var H={bd:'1',bi:0,col:h.col,row:h.row,x:400,y:400};MF_RM.h=H;mfRmRe();var o=document.getElementById('mfRm');return o?o.innerText.replace(/\s+/g,' '):'';},hex);
 const go=(sd,g)=>V(([sd,g])=>{var e=E1(g);MF_RM.h={bd:'1',bi:0,col:e.col,row:e.row,x:1,y:1};mfRmClose();mfMvStart(sd,e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:e.boardId,col:e.col,row:e.row,cost:0,moveCum:0,cum:0}],totalCost:0};Draw();},[sd,g]);
 const gv=(n)=>V(n=>{var sd=nmSuSide(n),e=nmSideList(sd).filter(x=>x.veh)[0];var c0=e.col,r0=e.row;MF_RM.h={bd:'1',bi:0,col:c0,row:r0,x:1,y:1};mfVMvStart(sd,e);e.col=c0;e.row=r0;var M=MF_MVA();if(!M)return false;M.chk=null;if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:e.boardId,col:e.col,row:e.row,cost:0,moveCum:0,cum:0,vca:0,terrain:'Open Ground'}],totalCost:0};Draw();return true;},n);
 const step=(hex,c,x)=>V(([hex,c,x])=>{var h=HN(hex),R=S_LOS.route.hexes,L=R[R.length-1];R.push(Object.assign({boardId:L.boardId,col:h.col,row:h.row,cost:c,moveCum:L.moveCum+c,cum:L.moveCum+c,terrain:'Open Ground'},x||{}));Draw();},[hex,c,x]);
 const bar=()=>V(()=>{var o=document.getElementById('mfMvBar');return o?o.innerText.replace(/\s+/g,' '):'';}),toast=()=>V(()=>window.TT);
 await V(()=>{var o=btToast;window.TT='';btToast=window.btToast=function(t){window.TT=t;return o.apply(this,arguments);};});
 const sdG=await V(()=>nmSuSide('GER')),sdS=await V(()=>nmSuSide('SOV'));let z,g,g2;

 const AB=(a,b,ph)=>V(async([a,b,ph])=>{mfIjClose();S.turn.phase=ph;const P=n=>{var h=HN(n),c=losColRowToGlobalCanon(S_LOS.boards[0].id,h.col,h.row);return {x:c.x,y:c.y};};S_LOS.pxA=P(a);S_LOS.pxB=P(b);S_LOS.fg=[];LosRunPixel();Draw();},[a,b,ph]).then(()=>T(1200));
 const op2=async()=>{await V(()=>{try{losRecompute&&losRecompute();}catch(e){}mfIjOpen();mfIjStep2();});await T(400);return tx2();},tx2=()=>V(()=>{var o=document.getElementById('mfIj2');return o?o.innerText.replace(/\s+/g,' '):'(no) '+window.TT;});
 const put=(g,vid,k)=>V(([g,vid,k])=>{E1(g).rd={v:vid,k:k};Draw();},[g,vid,k]);const fpv=()=>V(()=>{var F=getFireState();return [totalFP(F,F.ph),fireDRM(F),ASLFULL_MOUNT_FACTOR(F)];});
 const roll=async(r,w)=>{await V(([r,w])=>{var F=getFireState();F.rd=r;F.wd=w;mfIjRoll();},[r,w]);await T(300);return tx2();};

 const here=async(n,g)=>{await V(([n,g])=>mfShHere(nmSuSide(n),g),[n,g]);await T(1400);await V(()=>{try{mfIjSh('inf','');}catch(e){}});await T(300);return tx2();},res=z=>z.slice(z.indexOf('結果:'),z.indexOf('結果:')+900);let q;
 const L1=(g,lv)=>V(([g,lv])=>{MF_FL.put(E1(g),lv);Draw();},[g,lv]);const AL=async(a,b,ph)=>{await V(([a,b])=>{ASLFULL_SET_FLOOR('A',a);ASLFULL_SET_FLOOR('B',b);},[a,b]);await T(300);await V(()=>{IJ_=0;}).catch(()=>{});};
 const PG=(id,hex,x)=>V(([id,hex,x])=>{var h=HN(hex);MF_RM.h={bd:'1',bi:0,col:h.col,row:h.row,x:400,y:400};mfGnPut(id);var L=['f','e'].map(s=>nmSideList(s)).flat().filter(e=>e.gun);var e=L[L.length-1];e.gid=x.gid;Object.assign(e.st,x.st||{});if(x.f!=null)e.facing=x.f;Draw();},[id,hex,x]),gs=id=>V(id=>{var G=MF_GUN.get(id);return G&&{t:G.tow||'',lim:G.st.lim||0,ti:G.st.ti||0,nof:G.st.nof||0,hex:losHexNameFromColRow(G.col,G.row)};},id),barB=re=>V(re=>{var b=[...document.querySelectorAll('#mfMvBar button')].filter(b=>new RegExp(re).test(b.innerText))[0];if(!b)return false;b.click();return true;},re),M=()=>V(()=>{var M=MF_MVA();return M&&{x:M.extra,l:M.ldx||0,gk:!!M.gk};});

 const hz=g=>V(g=>{Object.assign(E1(g).st,{hz:1,ti:1});},g),ry=()=>V(()=>{var o=document.getElementById('mfRy');return o?o.innerText.replace(/\s+/g,' '):'(no)';}),CR='2-2-8(乗員)';

 const K=hex=>V(hex=>{var h=HN(hex);return '1:'+h.col+':'+h.row;},hex),AP=(hex,n,o)=>V(([hex,n,o])=>{var h=HN(hex),k='1:'+h.col+':'+h.row;S_LOS.mineHexes=S_LOS.mineHexes||{};if(n!=null)S_LOS.mineHexes[k]=n;S_LOS.mineInf=S_LOS.mineInf||{};if(o)S_LOS.mineInf[k]=o;Draw();},[hex,n,o]),CM=()=>V(()=>{S_LOS.mineHexes={};S_LOS.mineInf={};S_LOS.tbHexes={};Draw();});
 const mst=async(hex,c,x)=>{await step(hex,c,x);await V(()=>MF_MN.step(S_LOS.route.hexes.length-1));await T(200);},at=()=>V(()=>{var M=MF_MVA();return M&&[losHexNameFromColRow(M.eh.col,M.eh.row),M.atk&&M.atk.mn?M.atk.mn.w:'',S_LOS.route.hexes.length,MF_MVU()];}),atk=d=>V(d=>{var e=MF_MVA().eh;mfMnOpen('',e.grp);mfMn('dr',d);mfRyClose();},d);
 const cl=hex=>V(hex=>{var h=HN(hex);return ['f','e'].map(s=>nmSideList(s)).flat().filter(e=>e.col===h.col&&e.row===h.row).length;},hex);
 // 開けた一列を探す
 const RW=await V(()=>{var T=(c,r)=>{var i=losHexTerrainInfoGlobal({boardId:'1',col:c,row:r,id:'1:'+c+':'+r});return i&&i.name;},C={},best=null;for(var c=1;c<32;c++)for(var r=1;r<11;r++){var n=T(c,r);C[n]=(C[n]||0)+1;}for(var c=2;c<31;c++)for(var r=1;r<7;r++)if(!best&&[0,1,2,3].every(d=>/^(Open Ground|.*Road.*|Orchard|Grain|Brush)$/.test(T(c,r+d)||''))){if([0,1,2].every(i=>{var a='1:'+c+':'+(r+i),b='1:'+c+':'+(r+i+1);S_LOS.mineHexes={};S_LOS.mineHexes[b]=8;var q=MF_MN.sq(a,b,{});S_LOS.mineHexes={};return q.length===1;}))best=[0,1,2,3].map(d=>losHexNameFromColRow(c,r+d));}if(!best)console.log('sh '+JSON.stringify(C));return best;});console.log('列',RW);if(!RW){console.log(E);process.exit()}const [H0,H1,H2,H3]=RW;

 const pt=hex=>V(hex=>{var h=HN(hex),w=document.getElementById('losMapWrap'),L=losComputeDisplayLayout(),g=losColRowToGlobalCanon('1',h.col,h.row),d=losCanonicalToDisplay(g.x,g.y,L),r=w.getBoundingClientRect(),x=r.left+d.x*r.width/L.totalW,y=r.top+d.y*r.height/L.totalH;return [x,y];},hex),tap=async hex=>{const q=await pt(hex);if(!q){console.log('見つからない',hex);return;}await V(([x,y])=>LosMapClick({clientX:x,clientY:y,currentTarget:document.getElementById('losMapWrap')}),q);await T(400);};
 const kk=await K(H1),st1=g=>V(g=>{var s=E1(g).st;return [s.ti||0,s.hz||0,s.clr?s.clr.t:'',s.wire||''];},g),clr2=(t,i)=>V(([k,t,i])=>mfClrOpen(k,t,i),[kk,t,i||'']),rol2=(r,w)=>V(([r,w])=>{mfClr('r',r);mfClr('w',w);},[r,w]),setW=(x,v)=>V(([k,x,v])=>mfWrSet(k,x,v),[kk,x,v]),nxt=()=>V(()=>{S.turn.cur++;});
 await V(()=>{window.__hv=window.__hv||setInterval(()=>document.querySelectorAll('button').forEach(b=>{if(b.innerText.trim()==='閉じる'&&/勝利条件を満たし/.test(b.parentNode.parentNode.innerText))b.click();}),150);});



 const ter=k=>V(k=>{var p=k.split(':');return losHexTerrainInfoGlobal({boardId:p[0],col:+p[1],row:+p[2]}).name;},k),mxf=k=>V(k=>{var p=k.split(':');return ASLFULL_UPPER_MAXFLOOR({id:'t'+k,boardId:p[0],col:+p[1],row:+p[2]});},k),nm=k=>V(k=>{var p=k.split(':');return losHexNameFromColRow(+p[1],+p[2]);},k),rub=()=>V(()=>Object.entries(S_LOS.rubHex||{}).map(([k,v])=>k+v.m+v.lv));
 const B=await V(()=>{var o={w:[],s1:[],s2:[]};for(var c=1;c<32;c++)for(var r=1;r<10;r++){var k='1:'+c+':'+r,n=losHexTerrainInfoGlobal({boardId:'1',col:c,row:r}).name,m=ASLFULL_UPPER_MAXFLOOR({id:k,boardId:'1',col:c,row:r});if(/Wooden Building/.test(n)&&!m)o.w.push(k);if(/Stone/.test(n)&&m===1)o.s1.push(k);if(/Stone/.test(n)&&m===2)o.s2.push(k);}return o;});console.log(JSON.stringify(B));
 const clr=()=>V(()=>{S_LOS.rubHex={};S_LOS.fireHexes={};S_LOS.fireStamp={};S_LOS.fireUp={};S_LOS.fireWk={};S_LOS.wreckHexes={};S_LOS.smoke={};S_LOS.smk2=[];S_LOS.wx={at:1,sc:S.scen.sel,f:'none',d:null};S.aslFire={wind:'none',dir:null,sc:S.scen.sel,ec:'moderate'};Draw();}),SP=(g)=>V(g=>ASLFULL_FIRE_SPREAD(g).map(x=>({id:x.id,need:x.need,auto:x.auto||'',no:x.no||'',att:x.att,drm:x.drm.join('/')})),g),fput=(k,lv,s)=>V(([k,lv,s])=>{ASLFULL_FIRE_PUT(k,lv,s);var t=S_LOS.fireStamp[k];if(t)t.t='0';var u=S_LOS.fireUp[k+':'+lv];if(u)u.t='0';Draw();},[k,lv,s]),fst=(k,lv)=>V(([k,lv])=>ASLFULL_FIRE_ST(k,lv),[k,lv]),wind=(f,d)=>V(([f,d])=>{S.aslFire.wind=f;S.aslFire.dir=d;S_LOS.wx.f=f;S_LOS.wx.d=d;},[f,d]);
 const NB=k=>V(k=>{var p=k.split(':');return losMoveNeighborsColRow(+p[1],+p[2]).filter(Boolean).filter(n=>n.col>0&&n.row>0&&n.row<10&&n.col<32).map(n=>'1:'+n.col+':'+n.row);},k);
 await V(()=>{window.rdA=()=>['f','e'].map(s=>nmSideList(s)).flat();S.turn.cur=3;S.turn.half=0;S.turn.phase='mph';});await W();
 await V(()=>{scenarioAfvIdsByVehId=window.scenarioAfvIdsByVehId=()=>null;});const TK=await V(()=>{var v=AFV_DATA.filter(v=>v.id==='afv_pz4h_ge')[0];return [v.id,v.lbl,v.mp];});console.log('TK',TK,RW);
 const vm=async(x)=>{await V(x=>{var e=rdA().filter(z=>z.veh)[0];Object.assign(e.st,x||{});},x);await gv('GER');await V(()=>{S_LOS.route.hexes[0].vca=null;S_LOS.route.hexes[0].roadOk=true;S_LOS.route.hexes[0].elev=losHexElevAt('1',S_LOS.route.hexes[0].col,S_LOS.route.hexes[0].row);var e=rdA().filter(z=>z.veh)[0];MF_MVA().orig.c=e.col;MF_MVA().orig.r=e.row;Draw();});await T(300);};
 const pos=()=>V(()=>rdA().map(e=>(e.veh?'V':e.grp)+losHexNameFromColRow(e.col,e.row)).join(' ')),aa=()=>V(()=>{var M=MF_MVA();return M&&(M.aa||[]).map(q=>[q.cap,q.off]);}),re=()=>V(()=>S_LOS.routeError),len=()=>V(()=>S_LOS.route&&S_LOS.route.hexes.length),est=g=>V(g=>{var s=E1(g).st;return [s.mv||0,s.mfU||0,s.mfC||0,!!s.aa];},g);
 const init=async(L,x)=>{await V(()=>{try{mfIjClose();mfRyClose();}catch(e){}if(MF_MVA())mfVCancel();if(S_LOS.routeMode){S_LOS.route=null;LosToggleRouteMode();}S.turn.phase='mph';});await W();await clr();await VH('GER',TK[0],H0,{vid:'vx'});const g=await G('GER',L||[['mmc',G4]],H0,x);await vm();return g;};
 const see=()=>V(()=>{var h=rdA().filter(e=>e.veh)[0],w=document.getElementById('losMapWrap'),L=losComputeDisplayLayout(),g=losColRowToGlobalCanon('1',h.col,h.row),d=losCanonicalToDisplay(g.x,g.y,L),r=w.getBoundingClientRect(),s=document.getElementById('losScrollWrap');s.scrollLeft+=r.left+d.x*r.width/L.totalW-480;s.scrollTop+=r.top+d.y*r.height/L.totalH-380;}).then(()=>T(2600));
 let g1=await init();z=await bar();Q('ボタンが出る',/と一緒に進む/.test(z)||z,true);await V(g=>mfAaAdd(g),g1);Q('4MF',await aa(),[[4,0]]);await tap(H1);Q('一緒に 1 ヘクス',[await len(),await pos()],[2,'V'+H1+' '+g1+H1]);z=await bar();console.log(z);await see();await shot('01');
 await tap(H2);console.log(await V(()=>S_LOS.route.hexes.map(h=>[h.terrain,h.cost,h.aa&&Object.values(h.aa)[0]])));Q('2 ヘクス',await len(),3);
 const u0=()=>V(()=>S_LOS.route.hexes.slice(1).reduce((a,h)=>a+Object.values(h.aa)[0].c,0));console.log('MF',await u0());
 await V(()=>mfMvUndo1());Q('1 つ戻す',await pos(),'V'+H1+' '+g1+H1);await V(()=>mfVCancel());Q('取り消す',[await pos(),await est(g1)],['V'+H0+' '+g1+H0,[0,0,0,false]]);
 // MF の限度・離れる
 g1=await init();await V(g=>mfAaAdd(g),g1);await V(()=>{mfAaMf(0,1);mfAaMf(0,1);});await tap(H1);const c1=await u0();await V(()=>{for(var i=0;i<9;i++)mfAaMf(0,1);});z=await bar();Q('4MF まで',/4\/[45]MF/.test(z)||z,true);await tap(H2);const n0=await len(),e0=await re();console.log(n0,e0,await bar());
 await V(()=>{for(var i=0;i<9;i++)mfAaMf(0,-1);});await V(()=>mfAaOff(0));z=await bar();Q('離れた',/離れた/.test(z)||z,true);await tap(H2);Q('車両だけ進む',[await len(),await pos()],[3,'V'+H2+' '+g1+H1]);await tap(H3);console.log('限度',await len(),await re(),await V(()=>S_LOS.route.hexes.slice(1).map(h=>h.aa&&Object.values(h.aa)[0])));await see();await shot('02');
 await V(()=>mfVEnd(0));await T(300);console.log(await est(g1));Q('離れた部隊: AFV の +1 なし',(await est(g1))[3],false);Q('残りの MF で続けられる',(await est(g1))[1]<4,true);
 await go(sdG,g1);await T(300);z=await bar();Q('続きの小窓',/車両と一緒に/.test(z)||z,true);await V(()=>mfMvCancel());
 // 急速歩
 g1=await init();await V(g=>mfAaAdd(g),g1);await V(()=>mfAaDt(0));Q('急速歩 6MF',await aa(),[[6,0]]);await tap(H1);await V(()=>mfVEnd(0));await T(300);Q('終わると CX',await V(g=>nmGeList(g).items[0].cx,g1),true);
 g1=await init([['mmc',G4],['smc','8-1']]);await V(g=>mfAaAdd(g),g1);Q('指揮官と 6MF',await aa(),[[6,0]]);
 // Assault Movement
 g1=await init();await V(g=>{mfAaAdd(g);mfAaAm(0);},g1);await tap(H1);await tap(H2);Q('Assault は 1 ヘクス',[await len(),/1 ヘクスだけ/.test(await re()||await toast())],[2,true]);
 // だめな部隊
 g1=await init(null,{pinned:true});Q('PIN はできない',/と一緒に進む/.test(await bar()),false);
 g1=await init();await tap(H1);Q('動いた後は選べない',/と一緒に進む/.test(await bar()),false);
 // 敵
 g1=await init();await G('SOV',[['mmc',S4]],H1);await V(g=>mfAaAdd(g),g1);await tap(H1);Q('敵のヘクス',[await len(),/A4.14/.test(await re()||'')],[1,true]);
 // 射撃: 動いている間
 const drm=async(a,b,p)=>{await AB(a,b,p);z=await op2();return V(()=>{var F=getFireState();return [F.temId,F.tem,!!F.ffmo,!!F.ffnam,fireDRM(F)];});};
 g1=await init();const g3=await G('GER',[['mmc','4-6-7[1]']],H1);const sg=await G('SOV',[['mmc',S4]],H3);await V(g=>mfAaAdd(g),g1);await tap(H1);
 z=await drm(H3,H1,'mph');Q('+1 と FFNAM −1 = 0',z,['afv_cover',1,false,true,0]);z=await tx2();await roll(2,3);z=await tx2();console.log(res(z).slice(0,900));Q('動いている部隊だけ',/一緒に動く歩兵/.test(z)&&/徒歩/.test(z),true);await shot('03');
 console.log(await V(()=>JSON.stringify(MF_AA.rc({bd:'1',col:MF_MVA().eh.col,row:MF_MVA().eh.row},MF_MVA().sd))),g3);
 Q('ほかの部隊は除く',await V(g=>MF_AA.rc({bd:'1',col:MF_MVA().eh.col,row:MF_MVA().eh.row},MF_MVA().sd).xg[0]===g,g3),true);
 z=await V(()=>{mfIjRoll&&0;var F=getFireState();var b=[...document.querySelectorAll('#mfIj2 button')].filter(b=>/を判定|部隊に入れる/.test(b.innerText));if(!b.length)return 'none';b[0].click();return b.length;});await T(800);const mc=await V(()=>{var o=document.getElementById('mfMc')||document.querySelector('[id^=mfMc]');return o?o.innerText.replace(/\s+/g,' ').slice(0,400):'';});console.log(z,mc);
 await V(()=>{try{mfMcClose();mfIjClose();}catch(e){}});
 // 攻撃を受けた時・分ける
 await V(()=>{mfVAtk('start');});z=await bar();Q('歩兵の結果の欄',/一緒に動いている歩兵/.test(z)||z,true);await V(()=>{mfAaTog(0,0,'brk');mfVAtk('go');});await tap(H2);Q('混乱は置いて行く',await pos().then(x=>x.includes('V'+H2)&&x.includes(g1+H1)),true);
 // DFPh
 g1=await init();await G('SOV',[['mmc',S4]],H3);await V(g=>mfAaAdd(g),g1);await tap(H1);await V(()=>mfVEnd(0));await T(300);Q('一緒に止まった',(await est(g1))[3],true);Q('DFPh +1(止まった AFV)',(await drm(H3,H1,'dfph')).slice(0,2),['afv_cover',1]);
 const g5=await G('GER',[['mmc','4-6-7[1]']],H1);Q('ほかの部隊がいると別々',(await drm(H3,H1,'dfph')).slice(0,2),['open',0]);await V(()=>[...document.querySelectorAll('#mfIj2 button')].filter(b=>/^臨機射撃していない/.test(b.innerText.trim()))[0].click());await T(300);await roll(2,3);z=await tx2();Q('行が 2 つ',/一緒に動いた\(\+1、D9.31\)/.test(z)&&/ほかの部隊/.test(z)||z.slice(-900),true);await shot('04');
 z=await V(()=>{var v=rdA().filter(e=>e.veh)[0],h={bd:'1',col:v.col,row:v.row,lv:0};return [MF_AA.part(h,rdA().filter(e=>e.veh)[0]&&nmSuSide('GER')).A.length,MF_AA.at(h,nmSuSide('GER')).R.length];});Q('part',z,[1,1]);
 await V(()=>{rdA().filter(e=>e.veh)[0].st.mv='mot';});await V(g=>{var L=nmSideList(nmSuSide('GER')),i=L.indexOf(E1(g));L.splice(i,1);Draw();},g5);Q('Motion で止まると 0',(await drm(H3,H1,'dfph'))[1],0);
 // 地雷
 g1=await init();await V(()=>mfIjClose());await AP(H1,8);await V(g=>mfAaAdd(g),g1);await tap(H1);await T(600);z=await bar();Q('地雷: 歩兵のボタン',/に地雷の攻撃/.test(z)||z,true);await V(()=>mfAaMn(0));z=await ry();console.log(z.slice(0,300));await V(()=>{mfMn('dr',9);mfRyClose();});Q('判定した',/判定した/.test(await bar()),true);await shot('05');await V(()=>{mfVAtk('go');mfVAtk('go');});Q('進める',await V(()=>!!MF_MVA().atk),false);
 await tap(H2);await T(600);Q('出る時に止まる',await V(()=>{var M=MF_MVA();return [M.atk&&M.atk.mn&&M.atk.mn.w,S_LOS.route.hexes.length];}),['out',2]);await V(()=>{mfAaTog(0,0,'pin');mfVAtk('go');});Q('歩兵の地雷を先に',await V(()=>!!MF_MVA().atk),true);await V(()=>{mfVAtk('go');if(MF_MVA().atk)mfVAtk('go');});await T(400);Q('PIN は出られない(B28.412)',await pos(),'V'+H2+' '+g1+H1);await CM();
 // 残留火力
 g1=await init();await V(k=>{S_LOS.residFP={[k]:4};},kk);await V(g=>mfAaAdd(g),g1);await tap(H1);z=await bar();Q('残留火力のボタン',/残留火力 4FP/.test(z)||z,true);await V(()=>mfAaRes());await T(700);z=await tx2();console.log(z.slice(0,700));Q('残留: FFNAM と +1',await V(()=>[S.resid.ffnam,!!S.resid.ffmo,S.resid.temId,S.resid.tem]),[true,false,'afv_cover',1]);await shot('06');await V(()=>{mfIjClose();S_LOS.residFP={};mfVAtk('go');});
 // FFE に入った
 g1=await init();await G('GER',[['mmc','4-6-7[1]']],H1);await V(g=>mfAaAdd(g),g1);await tap(H1);z=await V(()=>{var M=MF_MVA(),h={bd:'1',col:M.eh.col,row:M.eh.row,lv:0};return MF_AA.cv(h,M.sd,{raw:7,ci:5,tem:0,nt:0,drm:0,air:false,foot:1,only:M.eh,key:{}});});Q('FFE: +1 と −1',/車両と一緒に入った部隊/.test(z)&&/4-6-7/.test(z)&&(z.match(/徒歩/g)||[]).length===1||z,true);
 // 残骸のヘクスの残留火力(歩兵だけ)
 await init();await V(()=>mfVCancel());g1=await G('GER',[['mmc','4-6-7[1]']],H0);await V(k=>{S_LOS.residFP={[k]:4};S_LOS.wreckHexes={[k]:1};},kk);await go(sdG,g1);await step(H1,1);await V(()=>mfResAtk());await T(600);Q('残骸のヘクスの残留火力 +1',await V(()=>[S.resid.temId,S.resid.tem]),['afv_cover',1]);await V(()=>{mfIjClose();mfMvCancel();S_LOS.residFP={};S_LOS.wreckHexes={};});
 // 鉄条網
 g1=await init();await V(k=>{S_LOS.wireHexes={[k]:1};},kk);await V(g=>mfAaAdd(g),g1);await tap(H1);console.log(await len(),await re());await V(()=>{var M=MF_MVA();if(M)M.chk=null;Draw();});z=await bar();console.log(z);if(await len()>1){Q('鉄条網の dr',/鉄条網から出る dr/.test(z),true);await tap(H2);Q('dr の前は進めない',await len(),2);await V(()=>mfAaWr(0,1));await tap(H2);Q('dr 1 で進める',await len(),3);}await V(()=>{S_LOS.wireHexes={};});
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,6));await b.close();})();
