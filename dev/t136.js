// v595 sample-ui60(追加) A7.212 で止める・乗員の士気チェック・OT を上から撃つ To Kill・空中炸裂(D5.311・B13.3)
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

 const ord=async(k,id,o)=>{await V(([k,id,o])=>{mfIjSh(k,id);Object.keys(o||{}).forEach(x=>{if(x==='tem')mfIjGx('tem',o.tem);else mfIjSet2(x,o[x]);});},[k,id,o]);await T(500);return tx2();},dice=async(a,b,c,d)=>{await V(([a,b])=>{mfIjDie2('th','r',a);mfIjDie2('th','w',b);},[a,b]);await T(300);if(c)await V(([c,d])=>{mfIjDie2('ift','r',c);mfIjDie2('ift','w',d);},[c,d]);await T(300);return tx2();},per=z=>z.indexOf('目標ごとの結果')<0?'(なし) '+z.slice(-500):z.slice(z.indexOf('目標ごとの結果'),z.indexOf('目標ごとの結果')+900);
 const vst=id=>V(id=>{var e=['f','e'].map(s=>nmSideList(s)).flat().filter(e=>e.vid===id)[0];if(!e)return null;return {b:e.st.cbrk||0,a:e.st.aband||0,s:e.st.stun||0,r:e.st.recall||0,mv:e.st.mv||0,ce:!!e.ce};},id);
 const btn=(re)=>V(re=>{var b=[...document.querySelectorAll('#mfIj2 button')].filter(b=>new RegExp(re).test(b.innerText))[0];if(!b)return false;b.click();return true;},re);
 const GN=(n,id,hex)=>V(([n,id,hex])=>{var h=HN(hex);nmSideList(nmSuSide(n)).push({boardId:'1',col:h.col,row:h.row,veh:null,gun:id,tca:null,facing:3,grp:null,ce:false,st:{}});Draw();},[n,id,hex]);
 const O=()=>V(()=>window.MF_ORG);await ph('pfph');
 await G('SOV',[['mmc','2-2-8(操作班)']],'FF9').catch(()=>{});await GN('SOV','g_37ptp30_so','FF9');await G('GER',[['mmc',G4]],'CC9');await AB('FF9','CC9','pfph');z=await op2();
 z=await ord('gun','g_37ptp30_so',{ammo:'HE',gtt:'inf'});z=await dice(2,2,3,3);console.log(per(z).slice(0,300));let o=await O();const th=await V(()=>[S.gun.th_result.dr,S.gun.th_result.modDr,S.gun.th_result.thNum,S.gun.th_result.hit,S.gun.ift_result&&S.gun.ift_result.ci]);console.log('ITT',JSON.stringify(o),JSON.stringify(th));
 Q('ITT: 命中の DR と TH# を送る',o&&o.x&&[o.x.g,o.x.m,o.x.n,o.ci],[1,th[1],th[2],th[4]]);Q('撃った所',o.x.a&&o.x.a.length,4);
 z=await ord('gun','g_37ptp30_so',{ammo:'HE',gtt:'area'}).catch(e=>e.message);z=await dice(1,2,3,3);o=await O();const at=await V(()=>S.gun.ift_result&&[S.gun.ift_result.dr,S.gun.ift_result.modDr,S.gun.ift_result.ci,S.gun.ift_result.chApplied]);console.log('ATT',JSON.stringify(o),JSON.stringify(at),per(z).slice(0,260));
 if(o&&o.x)Q('ATT: 表の DR を送る',[o.x.g||0,o.x.m,o.ci],[0,at[1],at[2]]);else Q('ATT: 送れない理由が CH',!!(at&&at[3])||!(at),true);
 await W();await G('SOV',[['mmc',S4]],'FF9');await G('GER',[['mmc',G4]],'CC9');await AB('FF9','CC9','pfph');await op2();z=await roll(3,2);Q('小火器なら砲の記録は消える',await O(),null);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
