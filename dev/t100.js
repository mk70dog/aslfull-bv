// v612 sample-ui77 Bypass(D2.3)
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
 await sv('K1',3);await vs(3);console.log(await bar());Q('K1 から VCA J1-K2',await op(),['0:K2-J1/0']);
 z=await bg(0);Q('すき間を聞く',/厚みが入りますか/.test(z)||z,true);await see();await shot('01');await V(()=>mfBpOk(1));Q('K2 の K2-J1 辺、2MP',await bs(),['K2',3,'J2 K1 J1',2]);z=await bar();console.log(z);Q('続き: K2-J2 と J2-J1(向き 1MP)',await op(),['0:K2-J2/1','1:J2-K2/1','2:J2-J1/1']);await shot('02');
 await tap('K3');Q('横のヘクスへは出られない',[await len(),/D2\.33/.test(await re()||'')],[2,true]);
 await bg(0,1);Q('K2-J2: 正面 K3?',(await bs()).slice(0,1).concat((await bs())[3]),['K2',5]);console.log(await bs());await V(()=>mfMvUndo1());Q('戻す',await bs(),['K2',3,'J2 K1 J1',2]);
 await bg(2,1);Q('J2-J1: 正面 I2',await bs(),['J2',4,'I2 K2 J1',5]);await bg(0,0);z=await bs();Q('ふさがっていた: MP と停止',[z[0],z[3],await V(()=>MF_MVA().stopped)],['J2',z[3],true]);console.log(z);
 await V(()=>mfVEnd(0));await T(300);Q('止まった Bypass',(await bs()).slice(0,3),['J2',4,'I2 K2 J1']);await see();await shot('03');
 // 続きの MPh
 await V(()=>{rdA().filter(e=>e.veh)[0].st.mv=0;});{const q=await pt('J2');await V(([x,y])=>{var e=rdA().filter(z=>z.veh)[0];MF_RM.h={bd:'1',bi:0,col:e.col,row:e.row,x:x,y:y};mfVMvStart(nmSuSide('GER'),e);},q);}await T(500);Q('次の MPh も Bypass から',await V(()=>!!S_LOS.route.hexes[0].bp&&MF_MVA().orig.st.bp!=null),true);await V(()=>mfVCancel());Q('取り消しても残る',(await bs())[2],'I2 K2 J1');
 // 面・射界: 23BB3 の例を K2 で(K2-J1、正面 J2、後ろ K1)
 const S0=async(x)=>{await sv('K2',3,Object.assign({st:{bp:{e:5,v:4}}},x||{}));};
 await S0();Q('正面・後ろ',(await bs())[2],'J2 K1 J1');
 const rg=n=>V(n=>{var h=losHexNameToColRow(n),e=rdA().filter(z=>z.veh)[0],g=losColRowToGlobalCanon('1',h.col,h.row);return MF_BP.reg(e,{x:g.x,y:g.y});},n);
 z=[];for(const n of ['J2','I2','J3','H3','I3','J4','K1','L0','K0','L1','K3','L2','J1','I1','H2','K4'])z.push(n+'='+await rg(n));console.log(z.join(' '));
 Q('面',[await rg('J2'),await rg('I3'),await rg('J3'),await rg('K1'),await rg('J1'),await rg('K3')],[0,0,0,3,1.5,4.5]);
 const ca=(n,h)=>V(([n,h])=>{var q=losHexNameToColRow(n),e=rdA().filter(z=>z.veh)[0],g=losColRowToGlobalCanon('1',q.col,q.row),o=MF_BP.ca(e,{x:g.x,y:g.y},h);return [o.k,o.x||0,!!o.s,!!o.no];},[n,h]);
 Q('砲塔: 前→側面 1 つ+1',await ca('J1'),[1,1,false,false]);Q('前→後ろ 2 つ+1',await ca('K1'),[2,1,false,false]);Q('車体の武器は正面だけ',[(await ca('J1',true))[3],(await ca('J2',true))[3]],[true,false]);await V(()=>{rdA().filter(z=>z.veh)[0].tca=4.5;});Q('側面のまま: Case A 1 つ分',await ca('J1'),[1,0,true,false]);await see();await shot('04');
 // LOS: CAFP
 await S0();const g8=await G('SOV',[['mmc',S4]],'J4');
 await AB('J4','K2','dfph');console.log(await V(()=>[S_LOS.result.blocked,S_LOS.result.blockingReason,S_LOS.result.range,S.gun.drm.tem,S.gun.drm.temId,JSON.stringify(S_LOS.pxB),!!MF_BP.at()[1]]));Q('CAFP で測り TEM 0',await V(()=>[!!MF_BP.at()[1],S.gun.drm.tem]),[true,0]);await S0();await G('SOV',[['mmc',S4]],'J2');await AB('J2','K2','dfph');Q('隣の J2 からは見える',await V(()=>[S_LOS.result.blocked,S_LOS.result.range]),[false,1]);z=await op2();await see();await shot('05');console.log(z.slice(0,600));Q('画面の行',/Bypass 中: LOS は CAFP/.test(z),true);
 await AB('L2','K2','dfph');Q('建物の反対側からは見えない',await V(()=>[S_LOS.result.blocked,S_LOS.result.blockingReason]),[true,'bypass']);
 await G('GER',[['mmc',G4]],'K2');await AB('J2','K2','dfph');Q('歩兵がいると選ぶ',await V(()=>!!MF_BP.at()[1]),false);z=await op2();Q('選ぶ行',/目標の位置/.test(z),true);await V(()=>mfBpAim('B',1));await T(1200);Q('車両を選ぶ',await V(()=>[!!MF_BP.at()[1],S.gun.drm.tem]),[true,0]);await V(()=>mfBpAim('B',0));await T(1200);Q('部隊を選ぶ',await V(()=>[!!MF_BP.at()[1],S.gun.drm.tem]),[false,2]);await V(()=>mfIjClose());
 // 砲の画面: 面と Case A
 const S1=await V(()=>{var v=AFV_DATA.filter(v=>/^SOV/.test(v.nat)&&v.turretType==='T'&&!v.unarmored)[0];return v&&v.id;});console.log(S1);
 const gun=async(a,b,id)=>{await AB(a,b,'dfph');await V(()=>{mfIjOpen();mfIjStep2();});await T(300);await V(id=>mfIjSh('ma',id),id);await T(1200);return V(()=>[!!MF_BP.at()[0],!!MF_BP.at()[1],S.gun.tgtVehFacing,S.gun.drm.ca_hex,S.gun.drm.ca_bp||0,S.gun.drm.ca_change,S.gun.drm.tem,S.gun.drm.ca_terrain2x,S_LOS.result.blocked]);};
 await S0();await VH('SOV',S1,'K1',{vid:'vz',facing:3});console.log('K1→K2',z=await gun('K1','K2',S1));Q('後面',z.slice(0,3),[false,true,'rear']);await shot('06');
 await S0();await VH('SOV',S1,'J2',{vid:'vz',facing:0});console.log('J2→K2',z=await gun('J2','K2',S1));Q('前面',z[2],'front');
 await S0();await VH('SOV',S1,'K1',{vid:'vz',facing:3});console.log('K2→K1',z=await gun('K2','K1',TK[0]));Q('Bypass から後ろへ: 1+1+1',[z[0],z[3],z[4],z[5],z[7]],[true,2,1,3,false]);z=await tx2();console.log(z.slice(0,900));await shot('07');
 await V(()=>{S.gun.rd=2;S.gun.wd=3;mfIjRoll2('th');});await T(600);Q('撃つと砲塔が後ろへ',await V(()=>rdA().filter(e=>e.vid==='vx')[0].tca),0);await V(()=>mfIjClose());
 // だめな所
 await sv('K1',3);await V(k=>{S_LOS.rubHex={[k]:{m:'w',lv:1}};},await K('K2'));await vs(3);await V(()=>mfBpGo(0));Q('瓦礫',/瓦礫/.test(await toast()),true);await V(()=>{S_LOS.rubHex={};});
 await V(k=>{S_LOS.fireHexes={[k]:2};},await K('K2'));await V(()=>mfBpGo(0));Q('火災',/火災/.test(await toast()),true);await V(()=>{S_LOS.fireHexes={};});await V(()=>mfVCancel());
 await VH('SOV','afv_t34_sv','K2',{vid:'vy',facing:3,st:{bp:{e:5,v:4}}});await vs(3);await V(()=>mfBpGo(0));z=await toast();Q('ほかの車両',/Bypass 中の車両か残骸/.test(z)||z,true);await V(()=>mfVCancel());
 // 煙
 await sv('K1',3);await V(()=>{window.MF_SMKMF0=window.MF_SMKMF;window.MF_SMKMF=()=>1;});await vs(3);await V(()=>mfBpGo(0));Q('煙も 2 倍',await V(()=>MF_MVA().vbq.C.c),4);await V(()=>{window.MF_SMKMF=MF_SMKMF0;mfBpUn();mfVCancel();});
 // 地雷
 await AP('K2',8);await vs(3);await bg(0,1);await T(400);Q('地雷',await V(()=>{var M=MF_MVA();return M.atk&&M.atk.mn&&M.atk.mn.w;}),'in');await V(()=>{mfVAtk('go');mfVAtk('go');});await CM();await bg(0,1);Q('同じヘクスの次の辺では攻撃なし',await V(()=>!!MF_MVA().atk),false);
 // Armored Assault の限度
 g=null;await sv('K1',3);g=await G('GER',[['mmc',G4]],'K1');await vs(3);await V(g=>mfAaAdd(g),g);await V(()=>mfBpGo(0));Q('歩兵も一緒に Bypass(v617)',await V(()=>!!(MF_MVA().vbq&&MF_MVA().vbq.aib)),true);await V(()=>mfBpUn());await V(()=>mfVCancel());
 // 普通に出る
 await sv('K1',3);await vs(3);await bg(0,1);await V(()=>{S_LOS.mfVehicleCE=false;});await tap('J2');console.log(await bs(),await re(),await V(()=>MF_MVA().chk));
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,6));await b.close();})();
