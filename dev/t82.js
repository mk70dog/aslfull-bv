// v595 sample-ui60 同じヘクスの射撃(A7.21・A7.211・A7.212)・撃ち下ろし(D6.61・D5.311)・Unlikely Kill(A7.309)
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
 // 1. 同じ Location の歩兵: 3 倍・入れ替え・判定は敵だけ
 g=await G('GER',[['mmc',G4]],'CC9');g2=await G('SOV',[['mmc','6-2-8[E]']],'CC9');await ph('mph');z=await menu('CC9');Q('メニューに「撃つ」',/同じ Location の敵 撃つ/.test(z),true);z=await here('GER',g);console.log(z.slice(0,600));q=await fpv();console.log(q);Q('4FP ×3 = 12',q[0],12);Q('撃つ側は独',/独: 4-6-7\[1\] が攻撃/.test(z)&&/目標: 6-2-8/.test(z),true);await shot('sample-ui60-1');
 z=await roll(3,4);console.log(res(z));await V(()=>{[...document.querySelectorAll('#mfIj2 button')].filter(b=>/を判定/.test(b.innerText))[0].click();});await T(400);Q('判定はソ連だけ',await V(()=>MCG.units.map(u=>u.lbl)),['6-2-8[E]']);await V(()=>mfMcClose());await here('GER',g);await V(()=>mfIjSwap());await T(300);z=await tx2();q=await fpv();Q('⇄: ソ連 6×3=18',[/ソ: 6-2-8\[E\] が攻撃/.test(z),q[0]],[true,18]);
 // 1b. ほかのヘクスは撃てない注意(A7.212)
 await G('SOV',[['mmc',S4]],'FF9');await AB('CC9','FF9','pfph');z=await op2();Q('A7.212: ほかのヘクスは撃てない',/^\(no\).*同じ Location に既知の敵/.test(z),true);await W();
 // 2. A7.212 の EX: 分隊と BU の HT。分隊は TPBF で乗客を撃てる(+2)、BU の乗客は撃ち返せない
 await VH('GER','afv_spw2511_ge','CC9',{vid:'h1'});g=await G('GER',[['mmc',G4]],'CC9');await put(g,'h1','p');g2=await G('SOV',[['mmc','6-2-8[E]']],'CC9');z=await here('SOV',g2);q=await fpv();Q('6×3=18',q[0],18);z=await roll(3,3);console.log(res(z));Q('BU の乗客に +2(A7.211)',/BU の乗客\(\+2\): .*DR 6\+2=8/.test(z),true);Q('OT の乗員も +2',/乗員 SPW251\/1\(\+2\)/.test(z),true);await shot('sample-ui60-2');
 await V(()=>{[...document.querySelectorAll('#mfIj2 button')].filter(b=>/を判定/.test(b.innerText))[0].click();});await T(400);Q('BU の乗客を判定できる',await V(()=>MCG.units.map(u=>u.lbl)),[G4]);await V(()=>mfMcClose());
 await here('SOV',g2);await V(()=>mfIjSwap());await T(300);z=await tx2();Q('BU の乗客は撃てない',/BU の乗客は撃てない/.test(z),true);
 // 2b. 上の階から: 3 倍で CE +1。乗客は撃ち返せて 2 倍
 await V(()=>mfIjClose());await W();const HX='J4';await VH('GER','afv_spw2511_ge',HX,{vid:'h2'});g=await G('GER',[['mmc',G4]],HX);await put(g,'h2','p');g2=await G('SOV',[['mmc','6-2-8[E]']],HX);await L1(g2,1);await AB(HX,HX,'pfph');await V(()=>{ASLFULL_SET_FLOOR('A',1);ASLFULL_SET_FLOOR('B',0);});await T(500);z=await op2();await V(()=>mfIjSh('inf',''));z=await tx2();q=await fpv();console.log(z.slice(0,500),q);Q('上から TPBF 18',q[0],18);z=await roll(3,3);console.log(res(z));Q('撃ち下ろしで +1(建物の TEM と大きい方)',/BU の乗客\(\+1\)/.test(z)&&/CE の修正は −1/.test(z),true);await shot('sample-ui60-3');
 await V(()=>{ASLFULL_SET_FLOOR('A',0);ASLFULL_SET_FLOOR('B',1);});await T(400);z=await op2();await V(()=>mfIjSh('inf',''));z=await tx2();q=await fpv();console.log(z.slice(0,420),q);Q('BU の乗客が上へ撃ち返す: PBF 8',[/4-6-7\[1\] が攻撃/.test(z),q[0]],[true,8]);await V(()=>{mfIjClose();ASLFULL_SET_FLOOR('A',0);ASLFULL_SET_FLOOR('B',0);});await W();
 // 3. 撃ち下ろし: 高さの差 3・距離 3 はなし、差 5 なら −2・OT は装甲なしとして
 g=await G('SOV',[['mmc','6-2-8[E]'],['mmc','6-2-8[E]']],'FF9');await VH('GER','afv_spw2511_ge','CC9',{vid:'h3'});g2=await G('GER',[['mmc',G4]],'CC9');await put(g2,'h3','p');await AB('FF9','CC9','pfph');await V(()=>{S_LOS.result.elevA=3;S_LOS.result.elevB=0;});z=await op2();z=await roll(2,3);Q('差 3=距離 3: BU に当たらない',/BU の乗客: 当たらない/.test(z),true);
 await V(()=>{S_LOS.result.elevA=5;});z=await op2();z=await roll(3,5);console.log(res(z));Q('差 5: CE 0・乗客に当たる',/BU の乗客\(\+0\): /.test(z),true);Q('HT は装甲なしとして ★ の行',/車両 SPW251\/1: .*装甲なしとして/.test(z),true);await shot('sample-ui60-4');
 await V(()=>mfShCe(1));z=await tx2();Q('CE を手で +1',/BU の乗客\(\+1\)/.test(z),true);await W();
 // 4. Unlikely Kill
 await G('GER',[['mmc','2-4-7[1](HS)']],'FF9');await VH('SOV','afv_gazmm_sov','CC9',{vid:'u1'});g2=await G('SOV',[['mmc',S4]],'CC9');await put(g2,'u1','p');await AB('FF9','CC9','pfph');await op2();await V(()=>mfIjFx('tem',{id:'stone_bld',v:3}));z=await roll(1,1);console.log(res(z));Q('DR2+3=5 > 4: 元は効果なし・dr を聞く',[/車両 GAZ-MM: 効果なし/.test(z),/Unlikely Kill の dr/.test(z)],[true,true]);await shot('sample-ui60-5');
 await V(()=>mfShUk('u1',2));z=await tx2();Q('dr2: 撃破 → 乗客は車両に従う',[/車両 GAZ-MM: 撃破/.test(z),/車両の撃破に従う/.test(z)],[true,true]);await V(()=>mfShUk('u1',5));z=await tx2();Q('dr5: 効果なし',/車両 GAZ-MM: 効果なし/.test(z),true);await V(()=>mfIjFx('tem',{id:'open',v:0}));z=await roll(1,1);await V(()=>mfShUk('u1',3));z=await tx2();Q('元が撃破(畏縮で 1 列)なら dr3 でも撃破',/車両 GAZ-MM: 撃破/.test(z),true);await W();
 // 5. CE の戦車の乗員
 await G('GER',[['mmc',G4]],'FF9');await VH('SOV','afv_t3476_sov','CC9',{vid:'c1',ce:true});await AB('FF9','CC9','pfph');await op2();z=await roll(1,1);console.log(res(z));Q('乗員(+2) と スタン・リコール',/乗員 T-34.*\(\+2\)/.test(z)&&/スタン リコール/.test(z),true);await shot('sample-ui60-6');await V(()=>mfShCr('c1','stun'));Q('スタンが入る',await V(()=>{var e=nmSideList(nmSuSide('SOV')).filter(e=>e.veh)[0];return [e.st.stun,e.ce];}),[1,false]);await W();
 console.log('ok',ok,'NG',ng,'ERR',E.length,E.slice(0,4).join('\n'));await b.close();})();
