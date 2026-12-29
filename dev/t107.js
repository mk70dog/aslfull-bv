// v615 sample-ui80 残骸の記録・Bypass の残骸・押しのけ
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
 // 盤 1 の K1→K2(D2.33 の例)
 const sv=async(hex,f,x)=>{await V(()=>{try{mfIjClose();mfRyClose();}catch(e){}if(MF_MVA())mfVCancel();if(S_LOS.routeMode){S_LOS.route=null;LosToggleRouteMode();}S.turn.phase='mph';S.turn.half=0;});await W();await clr();await VH('GER',TK[0],hex,Object.assign({vid:'vx',facing:f},x||{}));};
 const vs=async(f)=>{await V(()=>{var e=rdA().filter(z=>z.veh)[0];MF_RM.h={bd:'1',bi:0,col:e.col,row:e.row,x:1,y:1};var o=MF_MVA();});await gv('GER');await V(f=>{var e=rdA().filter(z=>z.veh)[0],b=e.st.bp,h=S_LOS.route.hexes[0];h.vca=f;h.elev=losHexElevAt('1',e.col,e.row);if(b){h.bp=b;h.terrain='Open Ground';}MF_MVA().orig.c=e.col;MF_MVA().orig.r=e.row;Draw();},f);await T(300);};
 const len=()=>V(()=>S_LOS.route&&S_LOS.route.hexes.length),re=()=>V(()=>S_LOS.routeError);
 const op=()=>V(()=>{var M=MF_MVA();return MF_BP.opts(M).map((x,i)=>i+':'+losHexNameFromColRow(x.T.col,x.T.row)+'-'+losHexNameFromColRow(x.O.col,x.O.row)+'/'+x.turn);}),bs=()=>V(()=>{var e=rdA().filter(z=>z.veh)[0],b=e.st.bp,G=b&&MF_BP.geo(e,b,e.facing),n=h=>h&&losHexNameFromColRow(h.col,h.row);return [n(e),e.facing,G?[n(G.C),n(G.D),n(G.O)].join(' '):null,MF_MVA()?MF_MVU()+(MF_MVA().extra||0):null];});
 const bg=async(i,ok)=>{await V(i=>mfBpGo(i),i);await T(200);const z=await bar();if(ok!=null)await V(o=>mfBpOk(o),ok);await T(300);return z;};
 const see=()=>V(()=>{var h=rdA().filter(e=>e.veh)[0],w=document.getElementById('losMapWrap'),L=losComputeDisplayLayout(),g=losColRowToGlobalCanon('1',h.col,h.row),d=losCanonicalToDisplay(g.x,g.y,L),r=w.getBoundingClientRect(),s=document.getElementById('losScrollWrap');s.scrollLeft+=r.left+d.x*r.width/L.totalW-480;s.scrollTop+=r.top+d.y*r.height/L.totalH-380;}).then(()=>T(2600));
 const wipe=()=>V(()=>{['f','e'].forEach(s=>nmSideList(s).splice(0));try{mfMcClose();mfRyClose();mfRmClose();mfIjClose();}catch(e){}if(S.savedGroups)S.savedGroups[S.scen.sel]={};S_LOS.smk2=[];ASLFULL_SMK_API.rebuild();Draw();});
 const FT=await V(()=>{var o={};for(var c=3;c<30;c++)for(var r=3;r<9;r++){var k='1:'+c+':'+r,n=clTerX(k);if(!o[n])o[n]=losHexNameFromColRow(c,r);}return o;}).catch(async()=>V(()=>{var o={};for(var c=3;c<30;c++)for(var r=3;r<9;r++){var i=losHexTerrainInfoGlobal({boardId:'1',col:c,row:r}),n=i&&i.name;if(!o[n])o[n]=losHexNameFromColRow(c,r);}return o;}));console.log(FT);
 const EC=e=>V(e=>{S.aslFire=Object.assign(S.aslFire||{},{ec:e});return ASLFULL_FIRE_ENV().ec;},e),WPP=(hex,k)=>V(([hex,k])=>{var h=HN(hex);MF_RM.h={bd:'1',bi:0,col:h.col,row:h.row,x:400,y:400};mfRmSmkAdd(k);},[hex,k]);
 const its=()=>V(()=>rdA().filter(e=>e.grp).map(e=>(nmGeList(e.grp).items||[]).map(x=>[x.label,x.broken?1:0,x.pinned?1:0,x.dm?1:0,x.conc?1:0].join(':')).join(',')));
 const ld='9-1',W1=FT['Wooden Building']||FT['Stone Building'],OG=RW&&RW.h||FT['Open Ground'],WD=FT['Woods'];
 console.log('EC',await EC('dry'),W1,OG,WD);
 // 手榴弾: 建物。置いた側の MPh、敵味方とも
 await wipe();await ph('mph');await G('GER',[['mmc',G4]],W1);await WPP(W1,'grenwp');await T(300);z=await ry();console.log(z.slice(0,900));
 Q('画面が開く',/WP\(白リン\)/.test(z),true);Q('手榴弾',await V(()=>MF_WP.g().src),'gren');Q('建物の修正が負、6 なら正',/DRM [−-]\d\(色付きの目 6 なら \+\d\)/.test(z)||z,true);await shot('01');
 Q('火: −2 建物 −1',await V(()=>{var g=MF_WP.g(),q=MF_WP.q('1:'+g.h.col+':'+g.h.row);return [q.d,q.L.length];}),[-3,2]);
 await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText))[0].click());await T(300);z=await V(()=>document.getElementById('mfMc').innerText.replace(/\s+/g,' '));console.log(z.slice(0,900));Q('MC の画面に WP',/WP の修正/.test(z),true);Q('CH の行',/色付きの目が 6\(CH\)/.test(z),true);await shot('02');
 const mcx=()=>V(()=>{var G=MF_MG.g(),x=G.units[0];return {dr:x.res&&x.res.dr,mod:x.res&&x.res.mod,mor:x.res&&x.res.mor,st:x.res&&x.res.st,pre:x.morPre,wp:G.wp};});
 const tem=await V(()=>-MF_MG.g().wp.n);console.log('TEM',tem);
 await V(()=>{var G=MF_MG.g();mfMgDr(G.units[0].pid,9);});q=await mcx();console.log(q);Q('DR9: 士気 7、修正',[q.mod,q.mor,q.pre],[9-tem,7,7]);Q('結果',q.st,9-tem<7?'ok':9-tem===7?'pin':'brk');
 await V(()=>mfMcClose());await T(200);Q('閉じると WP の画面に戻る',/✓/.test(await ry()),true);
 await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText))[0].click());await T(200);await V(()=>{var G=MF_MG.g();mfMgDr(G.units[0].pid,7,6);});q=await mcx();console.log(q);Q('CH: +TEM で混乱',[q.mod,q.st],[7+tem,'brk']);await V(()=>mfMcClose());await T(200);z=await its();Q('混乱・DM',/:1:0:1:/.test(z[0])||z,true);
 // 火
 z=await ry();Q('火の DR の行',/着火の数/.test(z),true);await V(()=>mfWpFire(12));z=await ry();console.log(z.slice(z.indexOf('火つけ'),z.indexOf('火つけ')+200));Q('火の結果が残る',await V(()=>!!ASLFULL_SMK_API.list()[0].wf),true);await shot('03');await V(()=>mfWpFire(2));Q('1 回だけ',await V(()=>/DR 12/.test(ASLFULL_SMK_API.list()[0].wf)),true);
 console.log('fire',await V(()=>{var g=MF_WP.g();return [ASLFULL_FIRE_ST('1:'+g.h.col+':'+g.h.row,0),ASLFULL_SMK_API.list()[0].wf];}));
 // EC moderate: 火はなし
 await clr();await wipe();await EC('moderate');await G('GER',[['mmc',G4]],OG);await WPP(OG,'wp2');await T(300);z=await ry();Q('Moderate は火なし',/Dry・Very Dry の時だけ/.test(z),true);Q('開豁地 ±0',/DRM ±0/.test(z),true);await V(()=>mfWp('tem',2));Q('TEM を直す',/DRM [−-]2/.test(await ry()),true);await V(()=>mfWp('ch',true));Q('CH で正',/DRM \+2/.test(await ry()),true);
 await EC('verydry');
 // 迫撃砲・林: 空中炸裂
 await clr();await wipe();await G('GER',[['mmc',G4]],WD);await WPP(WD,'wp2');await V(()=>mfWp('src','mtr'));z=await ry();Q('林に迫撃砲: +1',/空中炸裂/.test(z)&&/DRM \+1/.test(z)||z,true);await V(()=>mfWp('src','gun'));Q('直接射撃: −1',/DRM [−-]1/.test(await ry()),true);
 await V(()=>mfWp('src','oba'));Q('OBA: 先に特別な DR',/先に左の/.test(await ry()),true);await V(()=>mfWp('dr',2));z=await ry();Q('OBA DR2 = CH',/DR 2: CH/.test(z)&&/DRM \+1/.test(z)||z,true);await shot('04');
 // 味方の OBA で士気 −1(C1.54)
 await V(()=>{MF_WP.g().by=nmSuSide('GER');mfWp('dr',5);});await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText))[0].click());await T(200);await V(()=>{var G=MF_MG.g();mfMgDr(G.units[0].pid,9);});q=await mcx();console.log(q);Q('味方の OBA: 士気 6',q.mor,6);await V(()=>mfMcClose());
 // 車両: CT・CE でない=受けない / CE=−2 / OT BU=受ける
 await clr();await wipe();await VH('GER',TK[0],OG,{vid:'vt'});await WPP(OG,'wp2');await T(200);z=await ry();Q('CT で CE でない: 受けない',/受けない/.test(z),true);await V(()=>{rdA()[0].ce=true;mfWp('ch',false);});z=await ry();Q('CE: −2',/CE\(−2\)/.test(z)&&/DRM [−-]2/.test(z)||z,true);
 await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText))[0].click());await T(200);await V(()=>{var G=MF_MG.g();mfMgDr(G.units[0].pid,12);});q=await mcx();console.log('crew',q);await V(()=>mfMcClose());await T(300);console.log(await toast(),await V(()=>JSON.stringify(rdA()[0].st)));Q('乗員の失敗でスタン(原 12 はリコール)',await V(()=>rdA()[0].st.stun),1);
 const HT=await V(()=>AFV_DATA.filter(v=>/ht/.test(String(v.vtype||''))&&/ge$/.test(v.id)&&v.ot).map(v=>v.id).slice(0,3));console.log(HT);if(HT[0]){await clr();await wipe();await VH('GER',HT[0],OG,{vid:'vh'});g=await G('GER',[['mmc',G4]],OG);await put(g,'vh','p');await WPP(OG,'wp2');z=await ry();console.log(z.slice(-700));Q('OT の BU 乗員・乗客は受ける',/BU でも OT/.test(z)&&/BU の乗客\(OT\)/.test(z)||z,true);}
 // 隠蔽: 敵の LOS にいれば失う(17 ヘクス以上でも)
 await clr();await wipe();await V(()=>{S.modeX=0;});g=await G('GER',[['mmc',G4]],OG);await V(g=>{nmGeList(g).items.forEach(x=>x.conc=true);nmGeSync(g);},g);const nb=await V(hex=>{var h=HN(hex);var n=losMoveNeighborsColRow(h.col,h.row).filter(Boolean)[1];return losHexNameFromColRow(n.col,n.row);},OG);
 await WPP(OG,'wp2');await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText))[0].click());await T(200);Q('敵がいなければ ? は残る',await V(()=>MF_MG.g().units[0].conc),true);await V(()=>mfMcClose());await G('SOV',[['mmc',S4]],nb);console.log('mode',await V(()=>nmModeNow()));
 await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText))[0].click());await T(200);Q('敵の LOS: ? を失う',[await V(()=>MF_MG.g().units[0].conc),await V(()=>/WP の NMC/.test((document.getElementById('mfCon')||{}).innerText||''))],[false,true]);await shot('05');await V(()=>mfMcClose());
 // First Fire: 動いている部隊だけ
 await clr();await wipe();const g1=await G('GER',[['mmc',G4]],OG);const g3=await G('GER',[['mmc','2-4-8[1]']],OG).catch(()=>null);await go(sdG,g1);await V(()=>{S.turn.half=0;});await WPP(OG,'wp1');z=await V(()=>[MF_WP.g().by,nmSuSide('GER')]);console.log(z);await V(()=>mfWp('mv',true));z=await ry();console.log(z.slice(z.indexOf('敵の部隊'),z.indexOf('敵の部隊')+300));Q('動いている部隊だけ',await V(()=>[...document.querySelectorAll('#mfRy button')].filter(b=>/NMC を判定/.test(b.innerText)).length),1);Q('その部隊',await V(()=>/2-4-8/.test(document.getElementById('mfRy').innerText)),false);await V(()=>mfWp('mv',false));Q('全員',await V(()=>/2-4-8/.test(document.getElementById('mfRy').innerText)),true);
 await V(()=>{mfRyClose();try{mfMvCancel();}catch(e){}});
 // 煙の行のボタン
 z=await menu(OG);await V(()=>mfRmSub('smoke'));z=await V(()=>document.getElementById('mfRm').innerText.replace(/\s+/g,' '));Q('煙の行に NMC・火',/NMC・火/.test(z)||z.slice(0,300),true);await V(()=>mfRmClose());
 // 普通の MC は変わらない
 await clr();await wipe();g=await G('GER',[['mmc',G4]],OG);await V(([hex])=>{var h=HN(hex);mfMcFromB('NMC',0,{bd:'1',col:h.col,row:h.row,lv:0},nmSuSide('GER'));var G=MF_MG.g();mfMgDr(G.units[0].pid,8,6);},[OG]);q=await mcx();Q('普通の NMC',[q.mod,q.mor,q.st,q.wp===undefined||q.wp===null],[8,7,'brk',true]);await V(()=>mfMcClose());Q('WP に戻らない',await ry(),'(no)');
 // 保存
 Q('保存に入る',await V(()=>{saveState();return /wkL/.test(JSON.stringify(nmMapSnap()));}),true);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,6));await b.close();})();
