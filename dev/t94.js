// v606 sample-ui71 風・漂う煙(A24.61)・Set DC(A23.7)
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



 const turn=(c,h,p)=>V(([c,h,p])=>{S.turn.cur=c;S.turn.half=h;S.turn.phase=p;Draw();},[c,h,p]).then(()=>T(200)),dr=()=>V(()=>S_LOS.smk2.filter(c=>c.drift).map(c=>c.level+'@'+losHexNameFromColRow(c.col,c.row))),wh=()=>V(()=>S_LOS.smk2.filter(c=>!c.drift).map(c=>c.k+(c.disp?'d':'')+c.level)),sput=(k,hex)=>V(([k,hex])=>{var h=HN(hex);MF_RM.h={bd:'1',bi:0,col:h.col,row:h.row,x:400,y:400};mfRmSmkAdd(k);mfRmClose();},[k,hex]).then(()=>T(200)),clrS=()=>V(()=>{S_LOS.smk2=[];ASLFULL_SMK_API.rebuild();S_LOS.wx={};S.aslFire={};});
 // 風
 await W();await clrS();await turn(1,0,'rph');await turn(2,0,'pfph');await sput('ord3',H2);await V(()=>mfWndF('mild'));await V(()=>mfWndD(1));await T(300);
 Q('AFPh まで漂わない',await dr(),[]);await turn(2,0,'mph');Q('MPh も',await dr(),[]);await turn(2,0,'afph');z=await dr();console.log('drift',z,H0,H1,H2);Q('AFPh の始めに 3 個・上へ',z.length===3&&z[0]==='2@'+H1&&z[1]==='2@'+H0,true);await T(900);Q('知らせ',/漂う煙 3 個/.test(await toast()),true);
 Q('妨害に入る',await V(hex=>{var h=HN(hex);var e=S_LOS.smoke[ASLFULL_SMK_API.hid('1',h.col,h.row)];return e&&e.level;},H1),2);await shot('00');
 await turn(2,1,'pfph');Q('相手の PFPh では残る',(await dr()).length,3);await turn(2,1,'afph');Q('次の AFPh も 3 個(二重にならない)',(await dr()).length,3);
 await turn(3,0,'pfph');Q('裏返すと 2 個に(A24.61)',[await wh(),(await dr()).length],[['ord3d2'],2]);
 await V(()=>mfWndD(2));await T(200);Q('風向きが変わると取り除く',(await dr()).length,0);await turn(3,0,'afph');z=await dr();Q('新しい向きへ',z.length===2&&z[0]!=='2@'+H1,true);
 await turn(4,0,'pfph');Q('元がなくなれば全部なし',[(await wh()).length,(await dr()).length],[0,0]);
 // Gusts
 await turn(4,0,'pfph');await sput('ord3',H2);await sput('ord2',H3);await turn(4,1,'rph');await T(900);z=await toast();Q('RPh の知らせ',/Wind Change DR/.test(z)||z,true);await V(()=>{mfWndOpen();mfWndC(12);});Q('Gusts: Dispersed なし・裏返し(A24.62)',await wh(),['ord3d2']);z=await ry();Q('画面(火がないので崩壊は出ない)',/Gusts\(突風\)/.test(z)&&!/崩壊/.test(z),true);await shot('01');
 await turn(4,1,'pfph');await turn(4,1,'afph');Q('AFPh にもう一度',[await wh(),await dr()],[[],[]]);
 // Wind Change 2
 await turn(5,0,'rph');await sput('ord2',H2);await V(()=>{mfWndOpen();mfWndD(1);mfWndC(2);});z=await V(()=>ASLFULL_FIRE_ENV().ang);await V(()=>mfWndK(1));const z2=await V(()=>ASLFULL_FIRE_ENV().ang);Q('時計回り 1 = 60 度',Math.round(((z2-z)%360+360)%360),60);z=await ry();console.log(z.slice(0,700));await shot('02');
 await V(()=>{WDG_R();mfWndC(2);mfWndK(5);});await T(200);Q('強くなる → Heavy、煙なし',[await V(()=>ASLFULL_FIRE_ENV().force),(await wh()).length],['heavy',0]);
 // 最初の RPh・Blaze
 await clrS();await turn(1,0,'rph');await V(hex=>{var h=HN(hex);S_LOS.fireHexes={['1:'+h.col+':'+h.row]:2};ASLFULL_FIRE_SET('wind','mild');mfWndD(1);Draw();},H2);await T(300);Q('最初の RPh に Blaze から 3 個',(await dr()).length,3);
 // 同期: 相手の風が来る
 await V(()=>{S_LOS.wx=Object.assign({},S_LOS.wx,{f:'none',d:null});Draw();});await T(200);Q('届いた風に合わせる・漂う煙なし',[await V(()=>ASLFULL_FIRE_ENV().force),(await dr()).length],['none',0]);await V(()=>{S_LOS.fireHexes={};});await clrS();
 // Set DC
 await V(()=>mfRyClose());const at0=await V(()=>nmSuSide(curScen().atk)),mineG=at0===sdG?0:1;
 const DO=(g,way,o)=>V(([g,way,o])=>{var e=E1(g),nat=nmGeList(g).nat;try{mfRyClose();}catch(x){}MF_RM.u=[{sd:nmSuSide(nat),eh:e}];MF_RM.h={bd:'1',col:e.col,row:e.row};mfUj('dc',0);mfDcSet('way',way);return document.getElementById('mfRy').innerText.replace(/\s+/g,' ');},[g,way,o||{}]);
 await W();await turn(2,mineG,'mph');g=await G('GER',[['mmc','8-3-8[E]★'],['smc','9-1']],H1);await V(g=>{var x=nmGeList(g).items[0];nmSuDcAdd_?0:0;},g).catch(()=>{});
 await V(g=>{var sc=S.scen.sel;S.savedGroups[sc][g].dc=[{own:nmGeList(g).items[0].pid}];},g);
 z=await DO(g,'set');Q('指揮官が入っている US# 3',/US# 3 以下/.test(z)||z.slice(-300),true);await V(()=>mfSdS(5));z=await ry();Q('dr5−1=4 失敗',/失敗: 仕掛けられない/.test(z),true);
 z=await DO(g,'set');await V(()=>mfSdS(4));z=await ry();Q('dr4−1=3 成功',/dr は成功/.test(z)||z.slice(-300),true);Q('Hazardous・移動済み',await V(g=>[E1(g).st.hz,E1(g).st.mv],g),[1,1]);await V(()=>{mfDcSurv('ok');mfSdP();});await T(200);
 Q('Set DC の印・DC は部隊からなくなる',await V(([k,g])=>[S_LOS.setDc[k],S_LOS.setDcM[k][0].l,nmSuDcList(g).length],[kk,g]),[1,'8-3-8[E]★',0]);await shot('03');
 z=await DO(g,'det');await V(()=>mfSdQ(0));z=await ry();Q('同じターンは不可',/仕掛けたプレイヤーターンには/.test(z)&&/射撃フェイズだけ/.test(z),true);
 await turn(3,mineG,'pfph');z=await DO(g,'det');await V(()=>mfSdQ(0));z=await ry();Q('近すぎる',/2〜6 ヘクスの所だけ\(今 0\)/.test(z)||z.slice(-300),true);
 await V(([g,hex])=>{var e=E1(g),h=HN(hex);e.col=h.col;e.row=h.row;Draw();},[g,H3]);g2=await G('SOV',[['mmc',S4],['mmc',S4]],H1);await V(([g,k])=>{nmGeList(g).items[1].conc=true;nmStSave(g);S_LOS.wireHexes={[k]:1};Draw();},[g2,kk]);
 z=await DO(g,'det');await V(()=>{mfSdQ(0);mfSdN(8);});z=await ry();Q('NTC 合格(指揮 −1)',/NTC 合格/.test(z)&&/敵の歩兵 2 個/.test(z)||z.slice(-400),true);await V(()=>mfSdF(10));Q('10+2 で不発',/不発/.test(await ry()),true);
 z=await DO(g,'det');await V(()=>{mfSdQ(0);mfSdN(8);mfSdF(6);});await T(300);z=await ry();console.log(z.slice(z.indexOf('爆発:')));Q('爆発・2 つの列・鉄条網',/爆発: \dKIA/.test(z)&&/隠蔽の部隊\(16 の列\)/.test(z)&&/Final KIA\(B26.51\)/.test(z),true);await shot('04');
 await V(()=>{mfSdO('w');mfSdX('爆発した');});Q('取り除いた',await V(k=>[!!S_LOS.wireHexes[k],!!S_LOS.setDc[k],!!S_LOS.setDcM[k]],kk),[false,false,false]);
 z=await DO(g,'det');Q('もうない',/Set DC がありません/.test(z),true);z=await DO(g,'place');Q('置く画面は今までどおり',/① 置く/.test(z)&&/何に/.test(z),true);
 await V(()=>{mfRyClose();mfHqOpen();});await T(200);await shot('05');Q('マルチ判定に風',/風と漂う煙/.test(await V(()=>document.getElementById('mfHq').innerText)),true);await V(()=>mfHqClose());
 z=await menu(H1);await V(()=>mfRmSub('smoke'));z=await V(()=>document.getElementById('mfRm').innerText);Q('煙のメニューに風',/風: /.test(z),true);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})();
