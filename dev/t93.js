// v605 sample-ui70 煙の時期(A24.4)・DC と砲で鉄条網/道路封鎖(B26.51・B29.5)・指揮官と徴集兵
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



 const turn=(c,h,p)=>V(([c,h,p])=>{S.turn.cur=c;S.turn.half=h;S.turn.phase=p;Draw();},[c,h,p]).then(()=>T(150)),smk=()=>V(()=>S_LOS.smk2.map(c=>c.k+(c.disp?'d':'')+c.level+c.own)),sput=(k,hex)=>V(([k,hex])=>{var h=HN(hex);MF_RM.h={bd:'1',bi:0,col:h.col,row:h.row,x:400,y:400};mfRmSmkAdd(k);mfRmClose();},[k,hex]).then(()=>T(200)),clrS=()=>V(()=>{S_LOS.smk2=[];ASLFULL_SMK_API.rebuild();});
 const atn=await V(()=>curScen().atk),otn=atn==='GER'?'SOV':'GER';console.log('atk',atn,otn);
 await W();await clrS();await turn(2,0,'pfph');await sput('ord3',H1);await sput('wp2',H2);Q('置いた側=手番',await smk(),['ord33'+atn,'wp22'+atn]);
 await turn(2,0,'mph');await sput('gren',H0);Q('手榴弾',(await smk()).length,3);
 z=await V(hex=>{var h=HN(hex);MF_RM.h={bd:'1',bi:0,col:h.col,row:h.row,x:400,y:400};mfRmSub('smoke');return document.getElementById('mfRm').innerText.replace(/\s+/g,' ');},H1);console.log(z.slice(0,300));Q('メニューに時期',/次の.*PFPh の始めに裏返して \+2/.test(z),true);await shot('01');await V(()=>mfRmClose());
 await turn(2,0,'dfph');Q('MPh の終わりに手榴弾なし(A24.11)',await smk(),['ord33'+atn,'wp22'+atn]);await T(900);Q('知らせ',/取り除いた/.test(await toast()),true);
 await sput('ord2',H3);Q('DFPh は守る側',(await smk())[2],'ord2d2'+otn);
 await turn(2,1,'rph');Q('相手の RPh は変わらない',(await smk()).length,3);await turn(2,1,'pfph');Q('相手の PFPh: 相手の Dispersed だけなくなる',await smk(),['ord33'+atn,'wp22'+atn]);
 await turn(3,0,'rph');Q('RPh はまだ',await smk(),['ord33'+atn,'wp22'+atn]);await turn(3,0,'pfph');Q('次の自分の PFPh: 裏返す(A24.4)',await smk(),['ord3d2'+atn,'wp2d1'+atn]);Q('妨害も +2',await V(hex=>{var h=HN(hex);return S_LOS.smoke[ASLFULL_SMK_API.hid('1',h.col,h.row)].level;},H1),2);
 await turn(3,0,'rph');await turn(3,0,'pfph');Q('戻して進めても二重にならない',await smk(),['ord3d2'+atn,'wp2d1'+atn]);
 await turn(4,0,'mph');Q('PFPh を飛ばしても取り除く',await smk(),[]);
 await clrS();await turn(2,0,'pfph');await sput('ord3',H1);await V(()=>mfSmOwn(S_LOS.smk2[0].id));Q('側を替える',await smk(),['ord33'+otn]);await clrS();
 // DC
 const DC=(from,to,o)=>V(([from,to,o])=>{var f=HN(from),t=HN(to);try{mfRyClose();}catch(e){}var e=nmSideList(nmSuSide('GER')).filter(x=>x.grp)[0];MF_RM.u=[{sd:nmSuSide('GER'),eh:e}];MF_RM.h={bd:'1',col:e.col,row:e.row};mfUj('dc',0);if(o.way)mfDcSet('way',o.way);if(o.cx)mfDcSet('cx',true);if(!o.way)mfDcSet('surv','ok');var b=[...document.querySelectorAll('#mfRy button')].filter(b=>/mfDcTh/.test(b.getAttribute('onclick')||'')&&b.innerText.indexOf(losHexNameFromColRow(t.col,t.row))>=0)[0];if(!b)return 'なし';b.click();mfDcDr('dr',o.dr);return document.getElementById('mfRy').innerText.replace(/\s+/g,' ');},[from,to,o]);
 await W();await turn(2,0,'afph');g=await G('GER',[['mmc','8-3-8[E]★']],H1);const k2=await K(H2);
 await V(k=>mfWrSet(k,'wire',1),k2);z=await DC(H1,H2,{dr:6});Q('原DR6 は残る',/鉄条網 原 DR 6。5 以下/.test(z)||z.slice(-600),true);z=await DC(H1,H2,{dr:5,cx:1});Q('原DR5(CX でも)KIA',/原 DR 5 ≤ 5 = KIA/.test(z)||z.slice(-600),true);await shot('02');await V(()=>mfDcOb('w'));Q('鉄条網なし',await V(k=>!!(S_LOS.wireHexes||{})[k],k2),false);
 await V(k=>mfWrSet(k,'wire',1),k2);z=await DC(H1,H2,{dr:3,way:'throw'});Q('投げた DC は不可',/置いた DC でしか/.test(z)||z.slice(-600),true);await V(k=>mfWrSet(k,'wire',0),k2);
 // 道路封鎖 H1-H2
 const dir=(a,b)=>V(([a,b])=>{var x=HN(a),y=HN(b),n=losMoveNeighborsColRow(x.col,x.row);return n.findIndex(q=>q&&q.col===y.col&&q.row===y.row);},[a,b]),d21=await dir(H2,H1),rb=()=>V(()=>Object.keys(S_LOS.rbHexes||{}).length);console.log('dir',d21);
 await V(([k,d])=>mfWrSet(k,'rb',d),[k2,d21]);z=await DC(H1,H2,{dr:5,cx:1});Q('道路封鎖 DR5+CX1=6 は残る',/道路封鎖\(.*?DR 6 → (?!.*?KIA\(B29)/.test(z)&&/残る/.test(z)||z.slice(-600),true);z=await DC(H1,H2,{dr:5});Q('DR5 は KIA',/DR 5 → 1KIA\(B29.5\)/.test(z)||z.slice(-600),true);await V(()=>mfDcOb('r'));Q('道路封鎖なし',await rb(),0);
 const other=await V(([a,b])=>{var x=HN(a);var n=losMoveNeighborsColRow(x.col,x.row).filter(Boolean)[0];return n&&losHexNameFromColRow(n.col,n.row);},[H2,H1]);await V(()=>mfRyClose());
 // 砲: H0..H3 の縦の列。封鎖は H2 のヘクスに置き H1 側の辺

 const gun=async(A,B,th,ift,o)=>{o=o||{};await V(()=>{mfRmClose();try{mfIjClose();}catch(e){}});await AB(A,B,'pfph');await op2();await V(id=>mfIjSh('gun',id),o.id||'g_105lefh18_ge');await T(500);await V(([th])=>{S.gun.tgtType=S.gun.tgtType||'inf';window.TT='';mfIjDie2('th','r',th[0]);mfIjDie2('th','w',th[1]);},[th]);await T(300);if(ift&&await V(()=>!!(S.gun.th_result&&S.gun.th_result.hit))){await V(d=>{mfIjDie2('ift','r',d[0]);mfIjDie2('ift','w',d[1]);},ift);await T(300);}const x=await tx2();return {t:x,g:await V(()=>[S.gun.tgtType,S.gun.ammoType,S.gun.th_result&&S.gun.th_result.dr,S.gun.th_result&&S.gun.th_result.thNum,S.gun.th_result&&S.gun.th_result.drm,S.gun.th_result&&S.gun.th_result.hit,S.gun.ift_result&&S.gun.ift_result.dr,S.gun.ift_result&&S.gun.ift_result.ci]),r:x.slice(x.indexOf('道路封鎖('),x.indexOf('道路封鎖(')+130)};};
 await W();await PG('g_105lefh18_ge',H0,{gid:'b',f:0});await G('GER',[['mmc',CR]],H0);await G('SOV',[['mmc',S4]],H2);await V(([k,d])=>mfWrSet(k,'rb',d),[k2,d21]);
 z=await gun(H0,H2,[1,2],[1,2]);console.log(JSON.stringify(z.g),z.r,await toast());Q('ITT で道路封鎖に命中・KIA',/命中\(TEM \+2/.test(z.r)&&/取り除く/.test(z.r)||z.r||z.t.slice(-500),true);await shot('03');
 await V(()=>{var b=[...document.querySelectorAll('button')].filter(b=>/mfRbShot/.test(b.getAttribute('onclick')||''))[0];b&&b.click();});await T(300);Q('砲で道路封鎖なし',await rb(),0);Q('済んだ表示',/道路封鎖を取り除いた/.test(await tx2()),true);
 await V(([k,d])=>mfWrSet(k,'rb',d),[k2,d21]);z=await gun(H0,H2,[1,2],[4,4]);console.log(JSON.stringify(z.g),z.r);Q('IFT 8 は残る',/残る/.test(z.r)||z.r,true);
 const bad=await V(([a,b])=>{var x=HN(a),y=HN(b);return losMoveNeighborsColRow(x.col,x.row).findIndex((q,i)=>q&&!(q.col===y.col&&q.row===y.row)&&q.col!==x.col);},[H2,H1]);
 await V(([k,d])=>mfWrSet(k,'rb',d),[k2,bad]);z=await gun(H0,H2,[1,2],[1,2]);console.log('辺',bad,z.r);Q('LOS が通らない辺は壊せない',/通らない/.test(z.r)||z.r,true);await V(k=>mfWrSet(k,'rb',-1),k2);
 // 射撃の判定の直し
 const cowr=async(x)=>{await W();const a=await G('GER',[['mmc','4-3-6[C]'],['smc','9-1']],H1);await V(([g,x])=>{Object.assign(nmGeList(g).items[1],x);nmStSave(g);Draw();},[a,x||{}]);await G('SOV',[['mmc',S4]],H2);await V(()=>{try{mfIjClose();}catch(e){}});await AB(H1,H2,'pfph');await op2();const f=await V(()=>{var F=getFireState();return [F.ldrPresent,F.ldr,F.grps[0].greenClass];});await V(()=>{var F=getFireState();F.rd=2;F.wd=2;mfIjRoll();});await T(300);const m=/畏縮 (\d)列/.exec(await tx2());return f.concat(m?+m[1]:0);};
 for(const [n,x,e] of [['指揮官 −1',{},[true,-1,'C',0]],['負傷 9-1 は 0(A17.3)',{wounded:true},[true,0,'C',0]],['PIN は指揮できない・徴集兵 2 列',{pinned:true},[false,0,'C',2]]])Q(n,await cowr(x),e);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})();
