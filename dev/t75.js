// v588 sample-ui53 非武装・捕虜の白兵戦(A20.5・A20.52・A20.54・A20.55・A20.551・A11.33)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,500)));p.on('console',m=>{const t=m.text();if(/^(pw|enc|lk|cc|grpStack|flBar|vck|ujList)/.test(t))E.push('log '+t.slice(0,300));});let ok=0,ng=0;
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
 // 1. 非武装の分隊 対 武装の HS: FP 1、攻撃の結果で再武装、損耗
 const a1=await G('SOV',[['mmc','2-2-7[1](HS)']],'E5').catch(()=>null);
 console.log(await V(()=>UNITS.SOV.mmc.filter(u=>u.hs).map(u=>u.lbl).join()));
 await una('GER','sq','4-6-7[1]','E5');await una('GER','smc','8-1','E5');await T(1600);console.log(await V(()=>AT('GER','E5')+' vs '+AT('SOV','E5')));
 await cc('E5','GER');await T();Q('非武装は 2 つ、FP は 1 ずつ',await V(()=>CCG.A.map(x=>[x.kind,x.una,x.us])),[['mmc',1,3],['smc',1,1]]);await V(()=>{mfCcPair('A',CCG.A[1].pid,CCG.A[0].pid);mfCcSimple();mfCcDr('A',0,2);mfCcDr('D',0,12);});await T();await shot('sample-ui53-1');
 const z=await V(()=>{var t=document.querySelector('.ccAk .ij2Sum').innerText.replace(/\s+/g,' ');return t;});console.log(z);Q('FP 2・指揮 −1',/FP 2 対/.test(z)&&/指揮 −?-?1/.test(z.replace('−','-')),true);
 await V(()=>mfCcApply());await T();await shot('sample-ui53-2');Q('HS を除去 → 小さい方だけ再武装(指揮官)',await V(()=>AT('GER','E5')),'una:非武装 分隊/smc:8-1');Q('敵は除去',await V(()=>AT('SOV','E5')),'');await close();
 // 2. 損耗: 非武装の分隊 → HS → 除去、捕獲
 const s2=await G('SOV',[['mmc','4-4-7[1]']],'E5');await V(()=>{var L=nmSideList(nmSuSide('GER')).filter(e=>nmGeList(e.grp).items[0].label==='8-1')[0],A=nmSideList(nmSuSide('GER'));A.splice(A.indexOf(L),1);Draw();});
 const kk=(s)=>V(s=>{for(var d=2;d<=12;d++){CCG.atk[s][0].dr=d;if(MF_CCR(s,CCG.atk[s][0])==='cas')return d;}return 0;},s);
 await cc('E5','SOV');await T();await V(()=>{mfCcSimple();});const kc=await kk('A');await V(d=>{mfCcDr('A',0,d);mfCcDr('D',0,12);mfCcApply();},kc);await T();Q('損耗: 分隊 → HS',await V(()=>AT('GER','E5')),'una:非武装 HS');await close();
 await cc('E5','SOV');await T();await V(()=>{mfCcSimple();mfCcO('A',0,'cap20',true);mfCcDr('A',0,2);mfCcDr('D',0,12);mfCcApply();});await T();await shot('sample-ui53-3');Q('捕獲 → 護衛を決める',await V(()=>!!MF_PW.ui.m&&MF_PW.ui.m.t),'take');await V(()=>mfPwOk());await T();Q('捕虜になった',await V(()=>MF_PW.all(r=>r.s==='pris').map(r=>[r.n,r.ty,r.us,r.vp])),[['GER','hs',2,1]]);Q('地図から非武装が消えた',await V(()=>AT('GER','E5')),'');await close();
 // 3. 護衛は攻撃が半分(A20.52)
 await G('GER',[['mmc','4-6-7[1]']],'E5');await cc('E5','SOV');await T();await V(()=>mfCcSimple());Q('護衛 4-4-7 の FP は 2',await V(()=>[CCG.A[0].gd,(document.querySelector('.ccAk .ij2Sum').innerText.replace(/\s+/g,' ').match(/FP ([\d.]+) 対 ([\d.]+)/)||[]).slice(1)]),[2,['2','4']]);await close();
 await V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));Draw();});await T(1500);
 // 4. 逃げる(ルールの例): 混乱した乗員が護衛、HS が一緒、捕虜の分隊 3
 const c1=await G('GER',[['mmc','2-2-8(乗員)']],'E5',{broken:true}),h1=await G('GER',[['mmc','2-4-7[1](HS)']],'E5');console.log(await V(()=>AT('GER','E5')));
 const p1=await pris('SOV','sq','4-4-7[1]','E5',c1),p2=await pris('SOV','sq','4-4-7[1]','E5',c1),p3=await pris('SOV','sq','4-4-7[1]','E5',c1);
 await V(([a,b,c])=>{mfPwOpen();mfPwA('es',a,3);mfPwA('es',b,4);mfPwA('es',c,12);},[p1,p2,p3]);await T(300);Q('2 つ合格 1 つ失敗',await V(L=>L.map(i=>MF_VC.st().p[i].es.ok),[p1,p2,p3]),[1,1,0]);await V(i=>{mfPwA('esr',i);mfPwA('es',i,2);},p3);Q('同じフェイズにもう 1 度は不可',await V(i=>!!MF_VC.st().p[i].es,p3),false);await shot('sample-ui53-4');
 await V(i=>mfPwEsc(i),p1);await T();const ex=t=>V(t=>{var k=CCG.atk.A[0];k.a=CCG.A.map(x=>x.pid);k.t=CCG.D.filter(x=>t.indexOf(x.lbl)>=0).map(x=>x.pid);k.dr=0;ryDraw();var m=document.querySelector('.ccAk .ij2Sum').innerText.replace(/\s+/g,' ');return m.slice(0,60);},t);
 console.log(await ex(['2-2-8(乗員)']),'|',await ex(['2-2-8(乗員)','2-4-7[1](HS)']));Q('護衛だけ 1-1・DRM −2',/2 対 2 → 1:1 .*DRM [−-]2/.test(await ex(['2-2-8(乗員)'])),true);
 Q('両方 1-2',/2 対 4 → 1:2/.test(await ex(['2-2-8(乗員)','2-4-7[1](HS)'])),true);await ex(['2-4-7[1](HS)']);await V(()=>mfCcDr('A',0,5));Q('護衛を外すと振れない',await V(()=>CCG.atk.A[0].dr),0);await ex(['2-2-8(乗員)']);await V(()=>mfCcDr('A',0,12));await T();await shot('sample-ui53-5');
 await V(()=>mfCcApply());await T();Q('相手の攻撃: 混乱の護衛は不可・HS だけ',await V(()=>{mfCcSimple();return [CCG.done1,CCG.atk.A.length,CCG.atk.D[0].a.length,CCG.atk.D[0].t.length];}),[true,0,1,2]);await V(()=>mfCcDr('D',0,12));await T();await shot('sample-ui53-6');await V(()=>mfCcApply());await T();
 Q('全部 Melee(加わらない捕虜も)',[await R(p1),await R(p3)],[['pris',3,2,1,0],['pris',3,2,1,0]]);await close();
 // 次の CCPh: NTC なし。2 分隊で両方を除去 → 逃げた・再武装
 await V(()=>{S.turn.half=S.turn.half?0:1;});await V(L=>{L.forEach(i=>mfPwA('es',i));mfPwEsc(L[0]);},[p1,p2]);await T();await V(()=>{mfCcSimple();mfCcDr('A',0,2);});Q('除去',await V(()=>MF_CCR('A',CCG.atk.A[0])),'elim');await V(()=>mfCcApply());await T(1500);await shot('sample-ui53-7');Q('敵なし',await V(()=>[AT('GER','E5'),CCG.applied]),['',true]);Q('記録は逃げた',[(await R(p1))[0],(await R(p2))[0]],['free','free']);await T(3500);console.log(await V(()=>AT('SOV','E5')));Q('加わらなかった捕虜も自由',(await R(p3))[0],'free');Q('HS・乗員では分隊は再武装できない',await V(()=>AT('SOV','E5').split('/').every(x=>x==='una:非武装 分隊')),true);await close();
 // 5. 逃げた捕虜が損耗・また捕獲・除去、イタリアは不可
 await V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));S.turn.half=S.turn.half?0:1;Draw();});await T(1500);
 const g5=await G('SOV',[['mmc','4-4-7[1]']],'E5',{broken:true}),x5=await G('SOV',[['mmc','4-4-7[1]']],'E5'),q1=await pris('GER','sq','4-6-7[1]','E5',g5),q2=await pris('GER','smc','8-1','E5',g5);
 await V(L=>{L.forEach(i=>mfPwA('es',i,2));mfPwEsc(L[0]);},[q1,q2]);await T();await V(()=>{mfCcPair('A',CCG.A[1].pid,CCG.A[0].pid);mfCcSimple();mfCcDr('A',0,12);mfCcApply();mfCcSimple();mfCcO('D',0,'cap20',true);});const kd=await kk('D');await V(d=>{CCG.atk.D[0].cr=CCG.A[0].pid;mfCcDr('D',0,d);CCG.atk.D[0].cr=CCG.A[0].pid;mfCcApply();},kd);await T(900);
 Q('分隊の半分をまた捕獲',await V(()=>MF_PW.all(r=>r.s==='pris').map(r=>[r.ty,r.us,r.mel||0]).sort()),[['hs',2,1],['hs',2,1],['smc',1,1]].sort());await close();
 await V(()=>{S.turn.half=S.turn.half?0:1;});await V(i=>{mfPwA('es',i);mfPwEsc(i);},q2);await T();await V(()=>{mfCcSimple();mfCcDr('A',0,12);mfCcApply();mfCcSimple();mfCcDr('D',0,2);mfCcApply();});await T(900);Q('除去: VP は 2 倍にならない',(await R(q2))[0],'gone');await close();
 Q('イタリアは逃げない',await V(()=>{var r=MF_PW.rec({n:'ITA',ty:'hs',l:'x',us:2,vp:1,c:'SOV',h:['1',5,5,0],s:'pris',g:'zz',gp:1});mfPwA('es',r.id,2);var o=!!r.es;r.s='gone';return o;}),false);
 // 6. 移動中に非武装の敵のいるヘクスへ(A20.54)
 await V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));mfPwX();Draw();});await ph('mph');await una('GER','hs','x','F5');await T(1500);const m1=await G('SOV',[['mmc','4-4-7[1]']],'F5');
 const mv=(g,from)=>V(([g,from])=>{var e=E1(g),h=HN(from);mfMvStart(nmSuSide(nmGeList(g).nat),e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:'1',col:h.col,row:h.row,cost:0,moveCum:0,cum:0,terrain:'Open Ground'},{boardId:'1',col:e.col,row:e.row,cost:1,moveCum:1,cum:1,terrain:'Open Ground'}],totalCost:1};Draw();},[g,from]);
 await mv(m1,'F6');await T();const bar=await V(()=>(document.getElementById('mfMvBar')||{}).innerText||'');Q('移動パネルに攻撃',/非武装の敵を攻撃/.test(bar),true);await shot('sample-ui53-8');await V(()=>mfPwMv());await T();Q('相手も反撃する(A11.1、FP 1 対 4)',await V(()=>{mfCcSimple();return [CCG.mph,CCG.atk.D.length,CCG.atk.D[0].a.length];}),[1,1,1]);await V(()=>{mfCcDr('A',0,12);mfCcDr('D',0,12);});await T();await shot('sample-ui53-9');await V(()=>mfCcApply());await T(900);Q('失敗したら止まる',await V(()=>MF_MVA()),null);await close();
 await mv(m1,'F6');await T();Q('同じ移動フェイズの 2 度目は反撃なし(A4.152 と同じ)',await V(()=>{mfPwMv();mfCcSimple();return CCG.atk.D.length;}),0);await V(()=>{mfCcO('A',0,'cap20',true);mfCcDr('A',0,2);mfCcApply();});await T(900);await V(()=>{if(MF_PW.ui.m)mfPwOk();});await close();Q('捕獲したら移動を続けられる',await V(()=>[!!MF_MVA(),MF_PW.all(r=>r.s==='pris').length]),[true,1]);await V(()=>mfMvCancel());
 // 反撃で入った HS が全滅 → 指揮官の非武装が再武装、移動は終わり
 await V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));Draw();});await una('GER','hs','x','F5');await T(1500);const m2=await G('SOV',[['mmc','2-2-7[1](HS)']],'F5');await mv(m2,'F6');await T();await V(()=>{mfPwMv();mfCcSimple();mfCcDr('A',0,12);mfCcDr('D',0,2);mfCcApply();});await T(900);Q('反撃で入った HS が除去: 移動は終わり',await V(()=>[AT('SOV','F5'),!!MF_MVA(),!!S_LOS.routeMode,/^mmc:/.test(AT('GER','F5'))]),['',false,false,true]);await close();
 await V(()=>{['f','e'].forEach(s=>nmSideList(s).splice(0));Draw();});await G('SOV',[['mmc','4-4-7[1]']],'F5');
 // 非武装は敵のヘクスに入れない
 await una('GER','sq','x','F5');await T(1500);const uG=await V(()=>nmSideList(nmSuSide('GER')).filter(e=>nmGeList(e.grp).items.some(x=>x.kind==='una'))[0].grp);await mv(uG,'F6');await T();Q('止まれない',await V(()=>{mfMvEnd();return !!MF_MVA();}),true);await V(()=>mfMvCancel());
 Q('非武装だけの部隊のメニュー',await V(g=>mfUjList({eh:E1(g),sd:nmSuSide('GER')},0).map(q=>q.t),uG),['白兵戦']);
 console.log('ok',ok,'NG',ng,'ERR',E.length,E.slice(0,6));await b.close();})();
