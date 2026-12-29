// v615 sample-ui80 残骸の記録・Bypass の残骸・押しのけ
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,500)));p.on('console',m=>{const t=m.text();if(/^(sh|rf|pw|enc|lk|cc|grpStack|flBar|vck|ujList|mg|mc|sq)/.test(t))E.push('log '+t.slice(0,300));});let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500),shot=n=>p.screenshot({path:OUT+n+'.png'});
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV133');});await T(2500);
 await V(async()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));window.HN=n=>{var c=losHexNameToColRow(n);return {bd:'3',col:c.col,row:c.row,lv:0};};window.E1=g=>['f','e'].map(s=>nmSideList(s)).flat().filter(x=>x.grp===g)[0];window.AT=(n,x)=>nmSideList(nmSuSide(n)).filter(e=>{var h=HN(x);return e.grp&&e.col===h.col&&e.row===h.row;}).map(e=>nmGeList(e.grp).items.map(i=>i.kind+':'+i.label).join('+')).join('/');});
 const ph=x=>V(x=>{S.turn.phase=x;},x);
 const G=(nat,L,hex,x)=>V(([nat,L,hex,x])=>{var h=HN(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:'3',col:h.col,row:h.row,st:{},grp:s};MF_FL.put(e,0);nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,hex,x]);
 const una=(n,ty,l,hex)=>V(([n,ty,l,hex])=>{var h=HN(hex);var r=MF_PW.rec({n:n,ty:ty,l:l,us:{sq:3,hs:2,smc:1}[ty],vp:ty==='sq'?2:ty==='hs'?1:3,c:n==='GER'?'SOV':'GER',h:[h.bd,h.col,h.row,0],s:'free'});return r.id;},[n,ty,l,hex]);
 const pris=(n,ty,l,hex,g,i)=>V(([n,ty,l,hex,g,i])=>{var h=HN(hex),x=nmGeList(g).items[i||0];return MF_PW.rec({n:n,ty:ty,l:l,us:{sq:3,hs:2,smc:1}[ty],vp:ty==='sq'?2:ty==='hs'?1:3,c:n==='GER'?'SOV':'GER',h:[h.bd,h.col,h.row,0],s:'pris',g:String(g),gp:x.pid,gl:x.label}).id;},[n,ty,l,hex,g,i]);
 const R=id=>V(id=>{var r=MF_VC.st().p[id];return r&&[r.s,r.us,r.vp,r.mel||0,r.es?1:0];},id);
 const cc=(hex,n)=>V(([hex,n])=>MF_LKCC(HN(hex),nmSuSide(n)),[hex,n]);const C=f=>V(f),close=()=>V(()=>mfRyClose());
 await ph('mph');

 const W=()=>V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));S_LOS.wreckHexes={};if(S.savedGroups)S.savedGroups[S.scen.sel]={};mfPwX();try{mfMcClose();mfRyClose();}catch(e){}Draw();}).then(()=>T(900));
 const VH=(n,id,hex,x)=>V(([n,id,hex,x])=>{var h=HN(hex);nmSideList(nmSuSide(n)).push(Object.assign({boardId:'3',col:h.col,row:h.row,veh:id,gun:null,tca:null,facing:0,grp:null,ce:false,st:{}},x||{}));Draw();},[n,id,hex,x]);
 const st=()=>V(()=>({t:CCG.sq.turn,m:CCG.sq.m,ap:!!CCG.applied,n:CCG.log.length})),cv=(ix,d,x2)=>V(([ix,d,x2])=>{mfSqM('cv');var s=CCG.sq.turn,L=s==='A'?CCG.A:CCG.D;ix.forEach(i=>mfSqCv('u',L[i].pid));mfSqCvDr(d,x2);},[ix,d,x2]),log=()=>V(()=>CCG.log.slice(-1)[0]);

 const sum=()=>V(()=>{var e=document.querySelector('#mfRy .ij2Sum');return e?e.innerText.replace(/\s+/g,' '):'';}),txt=()=>V(()=>document.getElementById('mfRy').innerText.replace(/\s+/g,' '));
 const calc=(s)=>V(s=>{var Z=MF_CC.calc(s,CCG.atk[s][0]);return Z&&[Z.od.r,Z.drm,Z.p.join('/')];},s);
 const inf=(s,a,t,d)=>V(([s,a,t,d])=>{mfSqM('inf');var A=s==='A'?CCG.A:CCG.D,T=s==='A'?CCG.D:CCG.A;a.forEach(i=>mfCcTg(s,0,'a',A[i].pid));t.forEach(i=>mfCcTg(s,0,'t',T[i].pid));if(d){mfCcDr(s,0,d);mfSqInf();if(CCG.sq.io)mfSqIo(0);}},[s,a,t,d]);
 const S4='4-4-7[1]',G4='4-6-7[1]';await V(()=>{curScen().dt='1944/6/28';});
 const RD=g=>V(g=>{var e=E1(g);return e&&e.rd?[e.rd.k,losHexNameFromColRow(e.col,e.row)]:e?losHexNameFromColRow(e.col,e.row):null;},g);
 const veh=n=>V(n=>nmSideList(nmSuSide(n)).filter(e=>e.veh).map(e=>[losHexNameFromColRow(e.col,e.row),e.st.mpu||0,e.st.mv||0]),n);
 const menu=hex=>V(hex=>{var h=HN(hex),b=S_LOS.boards[0];MF_RM.h=null;try{mfRmClose();}catch(e){}var H={bd:'3',bi:0,col:h.col,row:h.row,x:400,y:400};MF_RM.h=H;mfRmRe();var o=document.getElementById('mfRm');return o?o.innerText.replace(/\s+/g,' '):'';},hex);
 const go=(sd,g)=>V(([sd,g])=>{var e=E1(g);MF_RM.h={bd:'3',bi:0,col:e.col,row:e.row,x:1,y:1};mfRmClose();mfMvStart(sd,e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:e.boardId,col:e.col,row:e.row,cost:0,moveCum:0,cum:0}],totalCost:0};Draw();},[sd,g]);
 const gv=(n)=>V(n=>{var sd=nmSuSide(n),e=nmSideList(sd).filter(x=>x.veh)[0];var c0=e.col,r0=e.row;MF_RM.h={bd:'3',bi:0,col:c0,row:r0,x:1,y:1};mfVMvStart(sd,e);e.col=c0;e.row=r0;var M=MF_MVA();if(!M)return false;M.chk=null;if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:e.boardId,col:e.col,row:e.row,cost:0,moveCum:0,cum:0,vca:0,terrain:'Open Ground'}],totalCost:0};Draw();return true;},n);
 const step=(hex,c,x)=>V(([hex,c,x])=>{var h=HN(hex),R=S_LOS.route.hexes,L=R[R.length-1];R.push(Object.assign({boardId:L.boardId,col:h.col,row:h.row,cost:c,moveCum:L.moveCum+c,cum:L.moveCum+c,terrain:'Open Ground'},x||{}));Draw();},[hex,c,x]);
 const bar=()=>V(()=>{var o=document.getElementById('mfMvBar');return o?o.innerText.replace(/\s+/g,' '):'';}),toast=()=>V(()=>window.TT);
 await V(()=>{var o=btToast;window.TT='';btToast=window.btToast=function(t){window.TT=t;return o.apply(this,arguments);};});
 const sdG=await V(()=>nmSuSide('GER')),sdS=await V(()=>nmSuSide('SOV'));let z,g,g2;

 const AB=(a,b,ph)=>V(async([a,b,ph])=>{mfIjClose();S.turn.phase=ph;const P=n=>{var h=HN(n),c=losColRowToGlobalCanon('3',h.col,h.row);return {x:c.x,y:c.y};};S_LOS.pxA=P(a);S_LOS.pxB=P(b);S_LOS.fg=[];LosRunPixel();Draw();},[a,b,ph]).then(()=>T(1200));
 const op2=async()=>{await V(()=>{try{losRecompute&&losRecompute();}catch(e){}mfIjOpen();mfIjStep2();});await T(400);return tx2();},tx2=()=>V(()=>{var o=document.getElementById('mfIj2');return o?o.innerText.replace(/\s+/g,' '):'(no) '+window.TT;});
 const put=(g,vid,k)=>V(([g,vid,k])=>{E1(g).rd={v:vid,k:k};Draw();},[g,vid,k]);const fpv=()=>V(()=>{var F=getFireState();return [totalFP(F,F.ph),fireDRM(F),ASLFULL_MOUNT_FACTOR(F)];});
 const roll=async(r,w)=>{await V(([r,w])=>{var F=getFireState();F.rd=r;F.wd=w;mfIjRoll();},[r,w]);await T(300);return tx2();};

 const here=async(n,g)=>{await V(([n,g])=>mfShHere(nmSuSide(n),g),[n,g]);await T(1400);await V(()=>{try{mfIjSh('inf','');}catch(e){}});await T(300);return tx2();},res=z=>z.slice(z.indexOf('結果:'),z.indexOf('結果:')+900);let q;
 const L1=(g,lv)=>V(([g,lv])=>{MF_FL.put(E1(g),lv);Draw();},[g,lv]);const AL=async(a,b,ph)=>{await V(([a,b])=>{ASLFULL_SET_FLOOR('A',a);ASLFULL_SET_FLOOR('B',b);},[a,b]);await T(300);await V(()=>{IJ_=0;}).catch(()=>{});};
 const PG=(id,hex,x)=>V(([id,hex,x])=>{var h=HN(hex);MF_RM.h={bd:'3',bi:0,col:h.col,row:h.row,x:400,y:400};mfGnPut(id);var L=['f','e'].map(s=>nmSideList(s)).flat().filter(e=>e.gun);var e=L[L.length-1];e.gid=x.gid;Object.assign(e.st,x.st||{});if(x.f!=null)e.facing=x.f;Draw();},[id,hex,x]),gs=id=>V(id=>{var G=MF_GUN.get(id);return G&&{t:G.tow||'',lim:G.st.lim||0,ti:G.st.ti||0,nof:G.st.nof||0,hex:losHexNameFromColRow(G.col,G.row)};},id),barB=re=>V(re=>{var b=[...document.querySelectorAll('#mfMvBar button')].filter(b=>new RegExp(re).test(b.innerText))[0];if(!b)return false;b.click();return true;},re),M=()=>V(()=>{var M=MF_MVA();return M&&{x:M.extra,l:M.ldx||0,gk:!!M.gk};});

 const hz=g=>V(g=>{Object.assign(E1(g).st,{hz:1,ti:1});},g),ry=()=>V(()=>{var o=document.getElementById('mfRy');return o?o.innerText.replace(/\s+/g,' '):'(no)';}),CR='2-2-8(乗員)';

 const K=hex=>V(hex=>{var h=HN(hex);return '3:'+h.col+':'+h.row;},hex),AP=(hex,n,o)=>V(([hex,n,o])=>{var h=HN(hex),k='3:'+h.col+':'+h.row;S_LOS.mineHexes=S_LOS.mineHexes||{};if(n!=null)S_LOS.mineHexes[k]=n;S_LOS.mineInf=S_LOS.mineInf||{};if(o)S_LOS.mineInf[k]=o;Draw();},[hex,n,o]),CM=()=>V(()=>{S_LOS.mineHexes={};S_LOS.mineInf={};S_LOS.tbHexes={};Draw();});
 const mst=async(hex,c,x)=>{await step(hex,c,x);await V(()=>MF_MN.step(S_LOS.route.hexes.length-1));await T(200);},at=()=>V(()=>{var M=MF_MVA();return M&&[losHexNameFromColRow(M.eh.col,M.eh.row),M.atk&&M.atk.mn?M.atk.mn.w:'',S_LOS.route.hexes.length,MF_MVU()];}),atk=d=>V(d=>{var e=MF_MVA().eh;mfMnOpen('',e.grp);mfMn('dr',d);mfRyClose();},d);
 const cl=hex=>V(hex=>{var h=HN(hex);return ['f','e'].map(s=>nmSideList(s)).flat().filter(e=>e.col===h.col&&e.row===h.row).length;},hex);
 // 開けた一列を探す
 const RW=await V(()=>{var T=(c,r)=>{var i=losHexTerrainInfoGlobal({boardId:'3',col:c,row:r,id:'3:'+c+':'+r});return i&&i.name;},C={},best=null;for(var c=1;c<32;c++)for(var r=1;r<11;r++){var n=T(c,r);C[n]=(C[n]||0)+1;}for(var c=2;c<31;c++)for(var r=1;r<7;r++)if(!best&&[0,1,2,3].every(d=>/^(Open Ground|.*Road.*|Orchard|Grain|Brush)$/.test(T(c,r+d)||''))){if([0,1,2].every(i=>{var a='3:'+c+':'+(r+i),b='3:'+c+':'+(r+i+1);S_LOS.mineHexes={};S_LOS.mineHexes[b]=8;var q=MF_MN.sq(a,b,{});S_LOS.mineHexes={};return q.length===1;}))best=[0,1,2,3].map(d=>losHexNameFromColRow(c,r+d));}if(!best)console.log('sh '+JSON.stringify(C));return best;});console.log('列',RW);if(!RW){console.log(E);process.exit()}const [H0,H1,H2,H3]=RW;

 const pt=hex=>V(hex=>{var h=HN(hex),w=document.getElementById('losMapWrap'),L=losComputeDisplayLayout(),g=losColRowToGlobalCanon('3',h.col,h.row),d=losCanonicalToDisplay(g.x,g.y,L),r=w.getBoundingClientRect(),x=r.left+d.x*r.width/L.totalW,y=r.top+d.y*r.height/L.totalH;return [x,y];},hex),tap=async hex=>{const q=await pt(hex);if(!q){console.log('見つからない',hex);return;}await V(([x,y])=>LosMapClick({clientX:x,clientY:y,currentTarget:document.getElementById('losMapWrap')}),q);await T(400);};
 const kk=await K(H1),st1=g=>V(g=>{var s=E1(g).st;return [s.ti||0,s.hz||0,s.clr?s.clr.t:'',s.wire||''];},g),clr2=(t,i)=>V(([k,t,i])=>mfClrOpen(k,t,i),[kk,t,i||'']),rol2=(r,w)=>V(([r,w])=>{mfClr('r',r);mfClr('w',w);},[r,w]),setW=(x,v)=>V(([k,x,v])=>mfWrSet(k,x,v),[kk,x,v]),nxt=()=>V(()=>{S.turn.cur++;});
 await V(()=>{window.__hv=window.__hv||setInterval(()=>document.querySelectorAll('button').forEach(b=>{if(b.innerText.trim()==='閉じる'&&/勝利条件を満たし/.test(b.parentNode.parentNode.innerText))b.click();}),150);});



 const ter=k=>V(k=>{var p=k.split(':');return losHexTerrainInfoGlobal({boardId:p[0],col:+p[1],row:+p[2]}).name;},k),mxf=k=>V(k=>{var p=k.split(':');return ASLFULL_UPPER_MAXFLOOR({id:'t'+k,boardId:p[0],col:+p[1],row:+p[2]});},k),nm=k=>V(k=>{var p=k.split(':');return losHexNameFromColRow(+p[1],+p[2]);},k),rub=()=>V(()=>Object.entries(S_LOS.rubHex||{}).map(([k,v])=>k+v.m+v.lv));
 const B=await V(()=>{var o={w:[],s1:[],s2:[]};for(var c=1;c<32;c++)for(var r=1;r<10;r++){var k='3:'+c+':'+r,n=losHexTerrainInfoGlobal({boardId:'3',col:c,row:r}).name,m=ASLFULL_UPPER_MAXFLOOR({id:k,boardId:'3',col:c,row:r});if(/Wooden Building/.test(n)&&!m)o.w.push(k);if(/Stone/.test(n)&&m===1)o.s1.push(k);if(/Stone/.test(n)&&m===2)o.s2.push(k);}return o;});console.log(JSON.stringify(B));
 const clr=()=>V(()=>{S_LOS.rubHex={};S_LOS.fireHexes={};S_LOS.fireStamp={};S_LOS.fireUp={};S_LOS.fireWk={};S_LOS.wreckHexes={};S_LOS.smoke={};S_LOS.smk2=[];S_LOS.wx={at:1,sc:S.scen.sel,f:'none',d:null};S.aslFire={wind:'none',dir:null,sc:S.scen.sel,ec:'moderate'};Draw();}),SP=(g)=>V(g=>ASLFULL_FIRE_SPREAD(g).map(x=>({id:x.id,need:x.need,auto:x.auto||'',no:x.no||'',att:x.att,drm:x.drm.join('/')})),g),fput=(k,lv,s)=>V(([k,lv,s])=>{ASLFULL_FIRE_PUT(k,lv,s);var t=S_LOS.fireStamp[k];if(t)t.t='0';var u=S_LOS.fireUp[k+':'+lv];if(u)u.t='0';Draw();},[k,lv,s]),fst=(k,lv)=>V(([k,lv])=>ASLFULL_FIRE_ST(k,lv),[k,lv]),wind=(f,d)=>V(([f,d])=>{S.aslFire.wind=f;S.aslFire.dir=d;S_LOS.wx.f=f;S_LOS.wx.d=d;},[f,d]);
 const NB=k=>V(k=>{var p=k.split(':');return losMoveNeighborsColRow(+p[1],+p[2]).filter(Boolean).filter(n=>n.col>0&&n.row>0&&n.row<10&&n.col<32).map(n=>'3:'+n.col+':'+n.row);},k);
 await V(()=>{window.rdA=()=>['f','e'].map(s=>nmSideList(s)).flat();S.turn.cur=3;S.turn.half=0;S.turn.phase='mph';});await W();
 await V(()=>{scenarioAfvIdsByVehId=window.scenarioAfvIdsByVehId=()=>null;});const TK=await V(()=>{var v=AFV_DATA.filter(v=>v.id==='afv_pz4h_ge')[0];return [v.id,v.lbl,v.mp];});console.log('TK',TK,RW);
 // 盤 1 の K1→K2(D2.33 の例)
 const sv=async(hex,f,x)=>{await V(()=>{try{mfIjClose();mfRyClose();}catch(e){}if(MF_MVA())mfVCancel();if(S_LOS.routeMode){S_LOS.route=null;LosToggleRouteMode();}S.turn.phase='mph';S.turn.half=0;});await W();await clr();await VH('GER',TK[0],hex,Object.assign({vid:'vx',facing:f},x||{}));};
 const vs=async(f)=>{await V(()=>{var e=rdA().filter(z=>z.veh)[0];MF_RM.h={bd:'3',bi:0,col:e.col,row:e.row,x:1,y:1};var o=MF_MVA();});await gv('GER');await V(f=>{var e=rdA().filter(z=>z.veh)[0],b=e.st.bp,h=S_LOS.route.hexes[0];h.vca=f;h.elev=losHexElevAt('1',e.col,e.row);if(b){h.bp=b;h.terrain='Open Ground';}MF_MVA().orig.c=e.col;MF_MVA().orig.r=e.row;Draw();},f);await T(300);};
 const len=()=>V(()=>S_LOS.route&&S_LOS.route.hexes.length),re=()=>V(()=>S_LOS.routeError);
 const op=()=>V(()=>{var M=MF_MVA();return MF_BP.opts(M).map((x,i)=>i+':'+losHexNameFromColRow(x.T.col,x.T.row)+'-'+losHexNameFromColRow(x.O.col,x.O.row)+'/'+x.turn);}),bs=()=>V(()=>{var e=rdA().filter(z=>z.veh)[0],b=e.st.bp,G=b&&MF_BP.geo(e,b,e.facing),n=h=>h&&losHexNameFromColRow(h.col,h.row);return [n(e),e.facing,G?[n(G.C),n(G.D),n(G.O)].join(' '):null,MF_MVA()?MF_MVU()+(MF_MVA().extra||0):null];});
 const bg=async(i,ok)=>{await V(i=>mfBpGo(i),i);await T(200);const z=await bar();if(ok!=null)await V(o=>mfBpOk(o),ok);await T(300);return z;};
 const see=()=>V(()=>{var h=rdA().filter(e=>e.veh)[0],w=document.getElementById('losMapWrap'),L=losComputeDisplayLayout(),g=losColRowToGlobalCanon('3',h.col,h.row),d=losCanonicalToDisplay(g.x,g.y,L),r=w.getBoundingClientRect(),s=document.getElementById('losScrollWrap');s.scrollLeft+=r.left+d.x*r.width/L.totalW-480;s.scrollTop+=r.top+d.y*r.height/L.totalH-380;}).then(()=>T(2600));
 const wipe=()=>V(()=>{['f','e'].forEach(s=>nmSideList(s).splice(0));try{mfMcClose();mfRyClose();mfRmClose();mfIjClose();if(MF_MVA())mfMvCancel();}catch(e){}if(S.savedGroups)S.savedGroups[S.scen.sel]={};S_LOS.wreckHexes={};S_LOS.wkL={};S_LOS.smk2=[];Draw();});
 const T3=await V(()=>{var o={};['K1','K2','K3','L2','L3','J2','M3','M4','N3','O7','L4','K4','J1','L1','K5'].forEach(n=>{var h=HN(n);o[n]=losHexTerrainInfoGlobal({boardId:'3',col:h.col,row:h.row}).name;});return o;});console.log(JSON.stringify(T3));
 console.log(await V(()=>['K3','L2','M3','M4'].map(n=>{var h=HN(n);return n+':'+MF_WL.sd({boardId:'3',col:h.col,row:h.row}).map(s=>s.k+s.w+losHexNameFromColRow(s.n.col,s.n.row)+s.f.toFixed(2)+(s.df?'df':'')).join(' ');})),await V(()=>nmModeNow()),await V(()=>S.scen.sel));
 const wa=()=>V(()=>rdA().map(e=>losHexNameFromColRow(e.col,e.row)+':'+(MF_WL.has(e)?(e.st.wa.m?2:1):0)).join(' ')),drmT=()=>V(()=>{var F=getFireState();return [F.tem,F.temId,fireDRM(F)];});
 // 歩兵: 壁の向こう、離れて
 await wipe();await G('GER',[['mmc',G4]],'K1');await G('SOV',[['mmc',S4]],'K3');await T(300);console.log('wa',await wa());Q('開豁地で壁のヘクス: 必須の WA(B9.323)',/K3:1/.test(await wa()),true);
 await AB('K1','K3','pfph');z=await op2();console.log(z.slice(0,1200));Q('石壁 +2',(await drmT()).slice(0,2),[2,'wall']);Q('行',/壁・生垣\(B9\.3\): 石壁の TEM \+2/.test(z),true);await shot('01');
 await V(()=>mfIjClose());await T(300);await shot('02');z=await V(()=>document.body.innerText.match(/地形[^・]*・/g));console.log(z);
 // 隣: 撃つ側が WA を持っていれば付かない(B9.31)
 // 隣: 先に持った側だけ(B9.321)
 await wipe();await G('GER',[['mmc',G4]],'K2');await T(200);await G('SOV',[['mmc',S4]],'K3');await T(300);Q('K2 が先: K3 は持てない(B9.321)',await wa(),await V(()=>nmSuSide('GER')==='f')?'K2:1 K3:0':'K3:0 K2:1');
 await AB('K2','K3','pfph');z=await op2();Q('撃つ側が WA: 付かない(B9.31)',[(await drmT())[0],/撃つ側が Wall Advantage/.test(z)],[0,true]);
 await AB('K3','K2','pfph');z=await op2();Q('逆向き: 石壁 +2',(await drmT()).slice(0,2),[2,'wall']);await V(()=>mfIjClose());
 // 先の側が混乱すると、もう一方が持つ
 await V(()=>{var e=rdA().filter(e=>e.grp&&losHexNameFromColRow(e.col,e.row)==='K2')[0];nmGeList(e.grp).items.forEach(x=>x.broken=true);nmGeSync(e.grp);nmStSave&&0;Draw();});await T(300);z=await wa();Q('混乱で失い、相手が持つ(B9.322)',[/K2:0/.test(z),/K3:1/.test(z)],[true,true]);
 // 建物の中: 主張は自由。主張すると中の TEM はなし
 console.log('建物+壁',await V(()=>{var o=[];for(var c=1;c<=33;c++)for(var r=1;r<=10;r++){var n=losHexTerrainInfoGlobal({boardId:'3',col:c,row:r});if(n&&/Building|Woods/.test(n.name)&&MF_WL.sd({boardId:'3',col:c,row:r}).length)o.push(losHexNameFromColRow(c,r)+':'+n.name+':'+MF_WL.sd({boardId:'3',col:c,row:r}).map(s=>s.w+losHexNameFromColRow(s.n.col,s.n.row)).join('/'));}return o.slice(0,14);}));
 // 林 J2(K3 との間に壁)
 await wipe();g=await G('SOV',[['mmc',S4]],'J2');await G('GER',[['mmc',G4]],'K3');await V(()=>{});await T(300);console.log(await wa());z=await menu('J2');console.log(z.slice(0,500));
 await wipe();g=await G('SOV',[['mmc',S4]],'J2');await T(200);Q('林なら必須でない',await wa(),'J2:0');await G('GER',[['mmc',G4]],'L3');await AB('L3','J2','pfph');z=await V(()=>[S_LOS.result.blocked,S_LOS.result.temB]);await op2();q=await drmT();console.log('L3>J2',z,q);Q('林 +1 と石壁 +2 の大きい方',q[0],2);await V(()=>mfIjClose());
 await V(g=>mfWaSet('g:'+g,1),g);Q('主張',await wa().then(x=>/J2:2/.test(x)),true);await G('GER',[['mmc',G4]],'J4');await AB('J4','J2','pfph');await op2();q=await drmT();console.log('J4>J2',q,await V(()=>S_LOS.result.blocked));Q('主張中、壁を越えない射撃: 林の TEM なし',q[0],0);await V(()=>mfIjClose());z=await menu('J2');
 // 高い所・切れ目
 // 車両: HD
 const vt=async(at,to,ph0)=>{await AB(at,to,ph0||'pfph');await op2();};
 await wipe();await VH('GER',TK[0],'K3',{vid:'vt',facing:0});await VH('SOV','afv_t3476a_sov','K1',{vid:'vs',facing:3}).catch(()=>{});const SV=await V(()=>{var v=AFV_DATA.filter(v=>/su$|sov$|ru$/.test(v.id)&&/T-34/.test(v.lbl||''));return v.map(x=>x.id).slice(0,4);});console.log(SV);
 await wipe();await VH('GER',TK[0],'K3',{vid:'vt',facing:0});await VH('SOV',SV[0],'K1',{vid:'vs',facing:3});await T(300);console.log(await wa());await vt('K1','K3');await V(id=>mfIjSh('ma',id),SV[0]);await T(400);z=await tx2();console.log(z.slice(0,1500));
 Q('HD の行',/HD: 車体命中は外れ/.test(z),true);Q('TEM は入れない',await V(()=>[S.gun.tgtType,S.gun.drm.tem]),['ve',0]);await shot('03');
 const thr=async(r,w)=>{await V(([r,w])=>{mfIjDie2('th','r',r);mfIjDie2('th','w',w);},[r,w]);await T(300);return V(()=>{var t=S.gun.th_result;return t&&[t.hit,t.hdMiss,t.isCH,t.modDr<=t.thNum];});};
 q=await thr(3,2);Q('車体(3,2): 外れ',q,[false,true,false,true]);z=await tx2();Q('理由を表示',/外れ\(HD: 車体命中/.test(z),true);await shot('04');
 const loc=()=>V(()=>{var t=S.gun.th_result;return [t.hit,MF_HDL(S.gun)?'砲塔':'車体'];});
 await V(()=>{});await vt('K1','K3');await V(id=>mfIjSh('ma',id),SV[0]);await T(300);q=await thr(2,3);Q('砲塔(2,3): 命中',[q[0],await loc()],[true,[true,'砲塔']]);
 await vt('K1','K3');await V(id=>mfIjSh('ma',id),SV[0]);await T(300);q=await thr(1,1);Q('CH(1,1): 砲塔に命中(C3.9)',[q[0],q[2],await loc()],[true,true,[true,'砲塔']]);z=await tx2();Q('表示も砲塔',/命中\(クリティカル\): 砲塔/.test(z)||z.slice(600,1100),true);
 // 壁を越えない所から: HD なし
 await wipe();await VH('GER',TK[0],'K3',{vid:'vt',facing:0});await VH('SOV',SV[0],'K5',{vid:'vs',facing:0});await vt('K5','K3');await V(id=>mfIjSh('ma',id),SV[0]);await T(300);q=await thr(3,2);Q('壁を越えない: 車体に命中',[q[0],await loc()],[true,[true,'車体']]);
 // 林+壁の車両: 選べる(B9.36)
 await wipe();await VH('GER',TK[0],'J2',{vid:'vt',facing:0});await VH('SOV',SV[0],'L3',{vid:'vs',facing:0});await T(200);Q('林の車両は WA を主張できない',await V(()=>/主張できない/.test(MF_WL.no(rdA()[0]))||/主張できない/.test(MF_WL.no(rdA()[1]))),true);await vt('L3','J2');await V(id=>mfIjSh('ma',id),SV[0]);await T(300);z=await tx2();Q('HD か TEM を選ぶ',/HD: 車体命中は外れ.*HD TEM \+1/.test(z)||z.slice(200,700),true);await V(()=>mfHdSet('tem'));await T(300);Q('TEM を選ぶと +1、HD なし',[await V(()=>S.gun.drm.tem),(await thr(3,2))[1]],[1,false]);await shot('05');
 // 撃つ車両が HD: BMG 不可(D4.223)
 await wipe();await VH('GER',TK[0],'K3',{vid:'vt',facing:0});await G('SOV',[['mmc',S4]],'K1');await vt('K3','K1');await V(id=>mfIjSh('vmg',id),TK[0]);await T(300);z=await tx2();Q('BMG 不可',[/BMG は使えない/.test(z),await V(()=>S.gun.fireGroupWeapons.bmg)],[true,false]);await shot('06');
 await wipe();await VH('GER',TK[0],'K5',{vid:'vt',facing:0});await G('SOV',[['mmc',S4]],'K3');await vt('K5','K3');await V(id=>mfIjSh('vmg',id),TK[0]);await T(300);Q('壁がなければ使える',await V(()=>S.gun.fireGroupWeapons.bmg),true);
 // 歩兵の射撃 vs 装甲のない車両: TEM +2
 const TR=await V(()=>AFV_DATA.filter(v=>v.unarmored&&/ge$/.test(v.id)).map(v=>v.id).slice(0,3));console.log(TR);await wipe();await VH('GER',TR[0],'K3',{vid:'vt',facing:0});await G('SOV',[['mmc',S4]],'K1');await vt('K1','K3');await V(()=>mfIjSh('inf',''));await T(200);z=await roll(1,2);console.log(await drmT(),z.slice(z.indexOf('目標ごと'),z.indexOf('目標ごと')+400));Q('小火器: 車両に TEM +2(B9.36)',(await drmT()).slice(0,2),[2,'wall']);
 // 軽対戦車兵器
 await wipe();await VH('SOV',SV[0],'K3',{vid:'vt',facing:0});await V(()=>{curScen().dt='1944/6/28';});await G('GER',[['mmc',G4],['lw','psk']],'K1').catch(()=>{});const LW=await V(()=>{var F=S_LOS;return Object.keys(window).filter(k=>/^LATW_DATA|LATW_WEAPONS/.test(k));});console.log(LW);await vt('K1','K3');z=await tx2();console.log(z.slice(150,400));
 await V(()=>{var b=[...document.querySelectorAll('#mfIj2 button')].filter(b=>/^(PF|PSK|ATR)/.test(b.innerText.trim()))[0];b&&b.click();});await T(400);z=await tx2();console.log(z.slice(150,1000));Q('LATW: HD の行',/HD: 車体命中は外れ/.test(z),true);Q('LATW: MF_HDH',await V(()=>!!MF_HDH('latw')),true);await shot('07');
 // 生垣: HD なし、+1
 const HG=await V(()=>{var o=[];for(var c=3;c<=30;c++)for(var r=2;r<=9;r++){var e={boardId:'3',col:c,row:r},n=losHexTerrainInfoGlobal(e).name;if(!/Open|Grain|Road/.test(n))continue;var S0=MF_WL.sd(e).filter(s=>s.w==='Hedge'&&!s.df);S0.forEach(s=>o.push([losHexNameFromColRow(s.n.col,s.n.row),losHexNameFromColRow(c,r)]));}return o.slice(0,6);});console.log(HG);
 if(HG[0]){await wipe();await VH('SOV',SV[0],HG[0][1],{vid:'vt',facing:0});await T(100);await VH('GER',TK[0],HG[0][0],{vid:'vs',facing:0});await vt(HG[0][0],HG[0][1]);await V(id=>mfIjSh('ma',id),TK[0]);await T(300);Q('生垣: TEM +1、HD なし',[await V(()=>[S.gun.drm.tem,S.gun.drm.temId]),(await thr(3,2))[1]],[[1,'hedge'],false]);}
 // 迫撃砲(B9.34)・OBA
 Q('OBA: 壁 +1、空中炸裂 −1+1、建物は大きい方',await V(()=>{var k3=HN('K3'),j2=HN('J2'),p6=HN('P6'),k5=HN('K5'),f=(h,t)=>MF_WAI({bd:'3',c:h.col,r:h.row},t);return [f(k3,0),f(j2,-1),f(p6,2),f(k5,0)];}),[1,0,2,0]);
 // 移動で入った部隊: 先に WA の敵がいれば付かない
 await wipe();const m1=await G('GER',[['mmc',G4]],'K2');await T(200);const m2=await G('SOV',[['mmc',S4]],'K4');await V(()=>{S.turn.phase='mph';});await go(sdS,m2);await V(()=>{var h=HN('K3'),M=MF_MVA();M.eh.col=h.col;M.eh.row=h.row;Draw();});await step('K3',1);await AB('K2','K3','mph');await op2();Q('入った部隊: WA の敵からは TEM なし',[await wa().then(x=>/K3:0/.test(x)),(await drmT())[0]],[true,0]);await V(()=>{mfIjClose();try{mfMvCancel();}catch(e){}});
 // 保存
 Q('保存',await V(()=>{saveState();return /"wa":/.test(JSON.stringify(nmMapSnap()));}),true);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,6));await b.close();})();
