// v592 sample-ui57 乗っている兵(A11.611・A11.62)と車両の捕獲(A11.52・A21.2)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,500)));p.on('console',m=>{const t=m.text();if(/^(pw|enc|lk|cc|grpStack|flBar|vck|ujList|mg|mc|sq)/.test(t))E.push('log '+t.slice(0,300));});let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500),shot=n=>p.screenshot({path:OUT+n+'.png'});
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV126');});await T(2500);
 await V(async()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));window.HN=n=>{var c=losHexNameToColRow(n);return {bd:'1',col:c.col,row:c.row,lv:0};};window.E1=g=>['f','e'].map(s=>nmSideList(s)).flat().filter(x=>x.grp===g)[0];window.AT=(n,x)=>nmSideList(nmSuSide(n)).filter(e=>{var h=HN(x);return e.grp&&e.col===h.col&&e.row===h.row;}).map(e=>nmGeList(e.grp).items.map(i=>i.kind+':'+i.label).join('+')).join('/');});
 const ph=x=>V(x=>{S.turn.phase=x;},x);
 const G=(nat,L,hex,x)=>V(([nat,L,hex,x])=>{var h=HN(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:S_LOS.boards[0].id,col:h.col,row:h.row,st:{},grp:s};MF_FL.put(e,0);nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,hex,x]);
 const una=(n,ty,l,hex)=>V(([n,ty,l,hex])=>{var h=HN(hex);var r=MF_PW.rec({n:n,ty:ty,l:l,us:{sq:3,hs:2,smc:1}[ty],vp:ty==='sq'?2:ty==='hs'?1:3,c:n==='GER'?'SOV':'GER',h:[h.bd,h.col,h.row,0],s:'free'});return r.id;},[n,ty,l,hex]);
 const pris=(n,ty,l,hex,g,i)=>V(([n,ty,l,hex,g,i])=>{var h=HN(hex),x=nmGeList(g).items[i||0];return MF_PW.rec({n:n,ty:ty,l:l,us:{sq:3,hs:2,smc:1}[ty],vp:ty==='sq'?2:ty==='hs'?1:3,c:n==='GER'?'SOV':'GER',h:[h.bd,h.col,h.row,0],s:'pris',g:String(g),gp:x.pid,gl:x.label}).id;},[n,ty,l,hex,g,i]);
 const R=id=>V(id=>{var r=MF_VC.st().p[id];return r&&[r.s,r.us,r.vp,r.mel||0,r.es?1:0];},id);
 const cc=(hex,n)=>V(([hex,n])=>MF_LKCC(HN(hex),nmSuSide(n)),[hex,n]);const C=f=>V(f),close=()=>V(()=>mfRyClose());
 await ph('ccph');

 const W=()=>V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));S_LOS.wreckHexes={};if(S.savedGroups)S.savedGroups[S.scen.sel]={};mfPwX();try{mfMcClose();mfRyClose();}catch(e){}Draw();}).then(()=>T(900));
 const VH=(n,id,hex,x)=>V(([n,id,hex,x])=>{var h=HN(hex);nmSideList(nmSuSide(n)).push(Object.assign({boardId:'1',col:h.col,row:h.row,veh:id,gun:null,tca:null,facing:0,grp:null,ce:false,st:{}},x||{}));Draw();},[n,id,hex,x]);
 const st=()=>V(()=>({t:CCG.sq.turn,m:CCG.sq.m,ap:!!CCG.applied,n:CCG.log.length})),cv=(ix,d,x2)=>V(([ix,d,x2])=>{mfSqM('cv');var s=CCG.sq.turn,L=s==='A'?CCG.A:CCG.D;ix.forEach(i=>mfSqCv('u',L[i].pid));mfSqCvDr(d,x2);},[ix,d,x2]),log=()=>V(()=>CCG.log.slice(-1)[0]);

 const sum=()=>V(()=>{var e=document.querySelector('#mfRy .ij2Sum');return e?e.innerText.replace(/\s+/g,' '):'';}),txt=()=>V(()=>document.getElementById('mfRy').innerText.replace(/\s+/g,' '));
 const calc=(s)=>V(s=>{var Z=MF_CC.calc(s,CCG.atk[s][0]);return Z&&[Z.od.r,Z.drm,Z.p.join('/')];},s);
 const inf=(s,a,t,d)=>V(([s,a,t,d])=>{mfSqM('inf');var A=s==='A'?CCG.A:CCG.D,T=s==='A'?CCG.D:CCG.A;a.forEach(i=>mfCcTg(s,0,'a',A[i].pid));t.forEach(i=>mfCcTg(s,0,'t',T[i].pid));if(d){mfCcDr(s,0,d);mfSqInf();if(CCG.sq.io)mfSqIo(0);}},[s,a,t,d]);
 const S4='4-4-7[1]',G4='4-6-7[1]';console.log(await V(()=>curScen().dt));
 // 1. Rider: 別に攻撃される −1・攻撃は +1・車両への攻撃はできない・撃破で除去
 await G('GER',[['mmc',G4],['smc','8-1']],'E5');await VH('GER','afv_pz4h_ge','E5');await G('SOV',[['mmc',S4],['mmc',S4],['mmc',S4]],'E5');await cc('E5','GER');await T();
 Q('ソ連が先',(await st()).t,'D');Q('1941 年は Rider を使えない(D6.2)',await V(()=>{mfPrd(CCG.A[0].pid,'A',0);return !!CCG.A[0].rd;}),false);await V(()=>{curScen().dt='1944/6/28';});await V(()=>{mfPrd(CCG.A[0].pid,'A',0);});await T(200);Q('PzIV の上に分隊',await V(()=>CCG.A[0].rd&&CCG.A[0].rd.k),'r');await shot('sample-ui57-1');
 await inf('D',[0],[0]);let z=await calc('D');console.log(JSON.stringify(z));Q('Rider への攻撃 −1',z.slice(0,2),['1:1',-1]);await V(()=>{mfCcDr('D',0,12);mfSqInf();if(CCG.sq.io)mfSqIo(0);});await T(200);
 await inf('A',[0],[1]);z=await calc('A');console.log(JSON.stringify(z));Q('Rider の攻撃 +1',z[1],1);await V(()=>{mfCcDr('A',0,9);mfSqInf();if(CCG.sq.io)mfSqIo(0);mfSqM('cv');mfSqCv('u',CCG.D[1].pid);});
 z=await sum();console.log(z);Q('Rider も護衛 +2',/護衛の歩兵 \+2/.test(z),true);await V(()=>{mfSqCvDr(2,1);if(CCG.sq.io)mfSqIo(0);});await T();
 Q('撃破で Rider も除去、降りている指揮官は残る',await V(()=>[CCG.sq.V.A[0].gone,!!CCG.A[0].gone,!!CCG.A[1].gone]),[true,true,false]);Q('地図からも消える',await V(()=>AT('GER','E5')),'smc:8-1');await shot('sample-ui57-2');await W();
 // 1b. 混ざる目標・Rider の条件
 await G('GER',[['mmc',G4],['mmc',G4],['mmc',G4]],'E5');await VH('GER','afv_pz4h_ge','E5');await G('SOV',[['mmc',S4],['mmc',S4]],'E5');await cc('E5','GER');await T();
 Q('2 個目の分隊は 14 PP を超える',await V(()=>{mfPrd(CCG.A[0].pid,'A',0);mfPrd(CCG.A[1].pid,'A',0);return CCG.A.map(x=>x.rd?x.rd.k:0);}),['r',0,0]);
 await inf('D',[0,1],[0,1]);Q('Rider だけ −1(A.5)',await V(()=>{mfCcDr('D',0,5);return document.getElementById('mfRy').innerText.includes('Rider −1');}),true);await V(()=>{mfSqInf();if(CCG.sq.io)mfSqIo(0);});console.log(await V(()=>CCG.log.slice(-3).join('/')));Q('8:8 DR5: Rider は除去・もう片方は損耗',await V(()=>[!!CCG.A[0].gone,CCG.A[1].lbl]),[true,'2-4-7[1](HS)']);await W();
 // 2. 装甲 HT の Passenger: 別には攻撃されない・CE なら車両の攻撃に FP を足す・護衛
 await G('GER',[['mmc',G4],['smc','8-1']],'E5');await VH('GER','afv_spw2511_ge','E5',{ce:true});await G('SOV',[['mmc',S4],['mmc',S4]],'E5');await cc('E5','GER');await T();console.log(JSON.stringify(await V(()=>AFV_DATA.filter(v=>v.id==='afv_spw2511_ge')[0].mg)));
 await V(()=>{mfPrd(CCG.A[0].pid,'A',0);mfPrd(CCG.A[1].pid,'A',0);});await T(200);Q('中(Passenger)',await V(()=>CCG.A.map(x=>x.rd&&x.rd.k)),['p','p']);Q('乗客は目標に出ない・車両だけ',await V(()=>{mfSqPass();return [CCG.sq.turn,CCG.sq.m];}),['A','va']);
 await V(()=>{CCG.sq.va.mg={};mfSqVa('mg','p'+CCG.A[0].pid);mfSqVa('mg','p'+CCG.A[1].pid);mfSqVa('t',CCG.D[0].pid);});await T(200);z=await sum();console.log(z);Q('乗客 4+1 FP 対 CCV5・指揮 −1',/FP 5 対 CCV 5 → 1:1.*DRM -1/.test(z),true);await shot('sample-ui57-3');
 await V(()=>{mfSqVaDr(5);if(CCG.sq.io)mfSqIo(0);});Q('DR5−1: 除去',await V(()=>!!CCG.D[0].gone),true);await W();
 await G('GER',[['mmc',G4]],'E5');await VH('GER','afv_spw2511_ge','E5');await G('SOV',[['mmc',S4]],'E5');await cc('E5','GER');await T();await V(()=>{mfPrd(CCG.A[0].pid,'A',0);mfSqM('cv');mfSqCv('u',CCG.D[0].pid);});z=await sum();console.log(z);Q('BU の乗客は護衛にならない・OT −2',!/護衛/.test(z)&&/OT・一部装甲 -2/.test(z),true);await V(()=>{mfSqCvDr(4);if(CCG.sq.io)mfSqIo(0);});await T();Q('HT 撃破で乗客も除去',await V(()=>!!CCG.A[0].gone),true);await W();
 // 3. トラック: 護衛なしはすぐ捕獲・操縦手はただ
 await VH('GER','afv_opel6700_ge','E5');await G('SOV',[['mmc',S4],['smc','8-1']],'E5');await cc('E5','SOV');await T();z=await txt();Q('すぐに捕獲の画面',/を捕獲.*だれが乗るか/.test(z),true);await shot('sample-ui57-4');await V(()=>mfVcp(CCG.A[0].pid));await T();
 Q('トラックはソ連へ・分隊はそのまま',await V(()=>[nmSideList(nmSuSide('SOV')).filter(e=>e.veh).map(e=>[e.veh,e.capd.n,e.capd.by.k]),nmSideList(nmSuSide('GER')).filter(e=>e.veh).length,CCG.applied,AT('SOV','E5')]),[[['afv_opel6700_ge','GER','drv']],0,true,'mmc:4-4-7[1]+smc:8-1']);Q('札「捕獲」',await V(()=>nmStList(nmSideList(nmSuSide('SOV')).filter(e=>e.veh)[0]).join()),'捕獲');await W();
 // 3b. Motion のトラックは捕獲できない
 await VH('GER','afv_opel6700_ge','E5',{st:{mv:'mot'}});await G('SOV',[['mmc',S4]],'E5');await cc('E5','SOV');await T();Q('Motion: 捕獲の画面なし、攻撃',await V(()=>[!!CCG.sq.capq,CCG.sq.m]),[false,'cv']);await V(()=>mfSqCv('u',CCG.A[0].pid));z=await sum();console.log(z);Q('装甲なし −3・Motion +2',/装甲なし -3/.test(z)&&/Motion \+2/.test(z)&&!/OT/.test(z),true);await V(()=>mfSqPass());Q('終わっても捕獲しない',await V(()=>CCG.applied),true);await W();
 // 4. トラックの Passenger: 降りている敵がいる間は目標にならない → 捕獲 −2+1 → 全部捕虜で車両も
 await G('GER',[['mmc',G4],['mmc','2-4-7[1](HS)']],'E5');await VH('GER','afv_opel6700_ge','E5');await G('SOV',[['mmc','6-2-8[E]'],['mmc','6-2-8[E]'],['mmc','6-2-8[E]']],'E5');await cc('E5','GER');await T();await V(()=>mfPrd(CCG.A[0].pid,'A',0));
 Q('降りている HS がいる間は乗客を攻撃できない',await V(()=>{mfSqM('inf');return [...document.querySelectorAll('#mfRy .ccGs')].slice(-1)[0].innerText.includes('4-6-7');}),false);await inf('D',[0],[1],3);await T(200);
 Q('独の番: 乗客の攻撃は +2',await V(()=>CCG.sq.turn),'A');await inf('A',[0],[1]);z=await calc('A');console.log(JSON.stringify(z));Q('+2',z[1],2);await V(()=>{mfCcDr('A',0,9);mfSqInf();if(CCG.sq.io)mfSqIo(0);});
 await inf('D',[1],[0]);z=await calc('D');console.log(JSON.stringify(z));Q('6:4=3:2・乗客 −2・捕獲 +1',z.slice(0,2),['3:2',-1]);await shot('sample-ui57-5');await V(()=>{mfCcDr('D',0,5);mfSqInf();if(CCG.sq.io)mfSqIo(0);});await T();
 z=await txt();console.log(await V(()=>CCG.log.slice(-2).join('/')));Q('乗客が捕虜 → 車両も捕獲',/乗客が全部捕虜になった/.test(z),true);await V(()=>mfVcp(CCG.sq.capq.P[0]));await T();Q('捕虜 1・トラックはソ連',await V(()=>[MF_PW.all().filter(r=>r.s!=='gone').length,nmSideList(nmSuSide('SOV')).filter(e=>e.veh).length]),[1,1]);await W();
 // 5. 放棄された AFV: 敵がいなければ終わりに・HS が乗る・CVP を二重に数えない
 await VH('GER','afv_pz4h_ge','E5',{st:{aband:1}});await G('SOV',[['mmc',S4]],'E5');Q('札「放棄」',await V(()=>nmStList(nmSideList(nmSuSide('GER'))[0]).join()),'放棄');await cc('E5','SOV');await T();Q('始めは攻撃もできる',await V(()=>[!!CCG.sq.capq,CCG.sq.m]),[false,'cv']);await V(()=>mfSqCv('u',CCG.A[0].pid));z=await sum();console.log(z);Q('放棄: CE・走行不能・MG なし = −3',/DRM -3/.test(z),true);await shot('sample-ui57-6');
 await V(()=>{window.VCK=[];var o=MF_VCK;MF_VCK=function(){VCK.push([...arguments].slice(0,4).join());return o.apply(this,arguments);};mfSqPass();});await T(200);Q('終わりに捕獲を聞く',await V(()=>CCG.sq.capq.w),'ab');await V(()=>mfVcp(CCG.A[0].pid,1));await T();
 Q('HS が乗り、HS が残る・損失に数えない',await V(()=>[AT('SOV','E5'),nmSideList(nmSuSide('SOV')).filter(e=>e.veh).map(e=>[e.capd.by.k,!!e.st.aband,MF_PRD.vp(e)]),VCK]),['mmc:2-3-7[1](HS)',[['hs',false,1]],[]]);await shot('sample-ui57-7');await W();
 // 6. 敵の歩兵もいる放棄 AFV: 捕獲を試みる攻撃(+1・護衛)
 await VH('GER','afv_pz4h_ge','E5',{st:{aband:1}});await G('GER',[['mmc','2-4-7[1](HS)']],'E5');await G('SOV',[['mmc',S4],['mmc',S4]],'E5');await cc('E5','SOV');await T();await V(()=>{mfSqM('cv');mfSqCv('u',CCG.A[0].pid);mfSqCv('cap',true);});z=await sum();console.log(z);Q('CCV5 DRM −3+1+1=−1',/CCV 5 DRM -1/.test(z),true);
 await V(()=>mfSqCvDr(5));await T();Q('DR5−1=4: 撃破でなく捕獲',await V(()=>[CCG.sq.capq&&CCG.sq.capq.w,Object.keys(S_LOS.wreckHexes).length]),['at',0]);await V(()=>mfVcp(CCG.A[0].pid));await T();Q('分隊ごと乗る・敵の HS はまだ',await V(()=>[!!CCG.A[0].gone,!!CCG.applied,nmSideList(nmSuSide('SOV')).filter(e=>e.veh)[0].capd.by.lbl]),[true,false,S4].map(x=>x));await W();
 // 6b. 混乱した部隊だけでは捕獲できない・放棄の車両は動かせない
 await VH('GER','afv_pz4h_ge','E5',{st:{aband:1}});await G('SOV',[['mmc',S4]],'E5',{broken:true});await cc('E5','SOV');await T();Q('混乱だけ: 終わり',await V(()=>[!!CCG.applied,!!(CCG.sq&&CCG.sq.capq)]),[true,false]);await V(()=>{var e=nmSideList(nmSuSide('GER'))[0];mfVMvStart(nmSuSide('GER'),e);});Q('動かせない',await V(()=>!window.MF_MV),true);await W();
 console.log('ok',ok,'NG',ng,'ERR',E.length,E.slice(0,4).join('\n'));await b.close();})();
