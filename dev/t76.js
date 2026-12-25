// v589 sample-ui54 捕虜・非武装・Melee への射撃(A20.54・A7.212・A10.31・A7.301)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,500)));p.on('console',m=>{const t=m.text();if(/^(pw|enc|lk|cc|grpStack|flBar|vck|ujList|mg|mc)/.test(t))E.push('log '+t.slice(0,300));});let ok=0,ng=0;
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

 const mg=f=>V(f),W=()=>V(()=>{MF_PW.all().forEach(r=>{r.s='gone';});['f','e'].forEach(s=>nmSideList(s).splice(0));if(S.savedGroups)S.savedGroups[S.scen.sel]={};mfPwX();try{mfMcClose();}catch(e){}Draw();}).then(()=>T(1500));
 // fire(種類, 撃つ側のヘクス, 目標のヘクス)
 const fire=(t,a,h)=>V(([t,a,h])=>{var P=x=>{var g=HN(x),c=losColRowToGlobalCanon('1',g.col,g.row);return {x:c.x,y:c.y};};S_LOS.pxA=P(a);S_LOS.pxB=P(h);mfMcFromB(t,5);},[t,a,h]).then(()=>T());
 const U=()=>V(()=>MF_MG.g().units.map(u=>[u.lbl,u.pris?'捕虜':u.una?'非武装':'',u.gone?'除去':u.needWound?'負傷判定':u.brk?'混乱':u.pin?'PIN':'']));
 const dr=(i,d)=>V(([i,d])=>mfMgDr(MF_MG.g().units[i].pid,d),[i,d]);
 await ph('pfph');
 // 1. 護衛と捕虜に外から: MC
 const g1=await G('GER',[['mmc','4-6-7[1]'],['smc','9-1']],'E5'),r1=await pris('SOV','sq','4-4-7[1]','E5',g1),r2=await pris('SOV','smc','8-0','E5',g1),r3=await pris('SOV','hs','x','E5',g1);await G('SOV',[['mmc','4-4-7[1]']],'E8');await T(900);
 await fire('1MC','E8','E5');Q('護衛 2・捕虜 3',(await U()).map(x=>x[1]),['','','捕虜','捕虜','捕虜']);await shot('sample-ui54-1');
 await dr(1,2);Q('指揮官の DR2',await V(()=>(MF_MG.g().hob||[]).length),1);
 Q('敵の指揮官の修正は捕虜に効かない・士気 6',await V(()=>{var u=MF_MG.g().units[2];mfMgSel(u.pid);return document.getElementById('mfMc').innerText.match(/非武装 分隊 士気 6 DRM ([+\-−]?\d)/)[1].replace('+','');}),'1');
 await dr(3,2);Q('捕虜の指揮官は Heat of Battle なし(A15.1)',await V(()=>(MF_MG.g().hob||[]).length),1);
 await dr(0,5);await dr(2,5);await dr(4,6);console.log(JSON.stringify(await U()));Q('捕虜: 士気と同じ目でも PIN なし・失敗は損耗',(await U()).slice(2),[['非武装 分隊','捕虜',''],['8-0','捕虜',''],['非武装 HS','捕虜','除去']]);await T();await shot('sample-ui54-2');
 Q('記録に入る',[(await R(r1)).slice(0,3),(await R(r3))[0]],[['pris',3,2],'gone']);
 await fire('NMC','E8','E5');await dr(1,4);await dr(3,12);Q('捕虜の指揮官 原 DR12: 除去',(await U())[3][2],'除去');Q('護衛の側に LLMC なし',await V(()=>{var G=MF_MG.g();mfMgDr(G.units[0].pid,4);mfMgDr(G.units[2].pid,9);return document.getElementById('mfMc').innerText.includes('LLMC')?/対象なし/.test(document.getElementById('mfMc').innerText):true;}),true);
 Q('捕虜の分隊 → HS',(await R(r1)).slice(0,3),['pris',2,1]);await T(1200);
 // 2. PTC・護衛の PIN で捕虜も
 await fire('PTC','E8','E5');await V(()=>{var G=MF_MG.g();mfMgDr(G.units[1].pid,3);mfMgDr(G.units[0].pid,12);mfMgDr(G.units[2].pid,12);});Q('PTC: 護衛は PIN、捕虜は受けない',(await U()).map(x=>x[2]),['PIN','','']);await V(()=>mfMcClose());
 // 3. KIA: 無作為・残りは損耗
 await fire('1KIA','E8','E5');await shot('sample-ui54-3');await V(()=>{var G=MF_MG.g();G.units.forEach((u,i)=>mfKiaDr(u.pid,i===0?6:2));mfKiaGo();});Q('1KIA: 護衛が除去、指揮官は混乱、捕虜は損耗',(await U()).map(x=>x[2]),['除去','混乱','除去']);await W();
 // 4. K: 捕虜に当たる・CVP 2 倍
 await V(()=>{var D=MF_VC.def();window.VK=(D&&D.V||[]).map(v=>v.k);});console.log(await V(()=>VK.join()));
 const g4=await G('GER',[['mmc','4-6-7[1]']],'E5'),r4=await pris('SOV','sq','x','E5',g4);await G('SOV',[['mmc','4-4-7[1]']],'E8');await fire('K/1','E8','E5');await V(()=>{var G=MF_MG.g();mfKiaDr(G.units[0].pid,1);mfKiaDr(G.units[1].pid,5);mfKiaGo();});Q('K/1: 捕虜が HS に、続けて 1MC',[(await U())[1],await V(()=>MF_MG.g().type)],[['非武装 HS','捕虜',''],'1MC']);await W();
 // 5. 非武装だけ: PIN する・LLMC を受ける・2 倍
 await una('SOV','sq','x','F5');await una('SOV','smc','8-0','F5');await G('GER',[['mmc','4-6-7[1]']],'F8');await T(1500);await fire('NMC','F8','F5');const o=await U();console.log(JSON.stringify(o));const iq=o.findIndex(x=>/分隊/.test(x[0])),is=1-iq;await dr(is,12);await dr(iq,6);Q('非武装は PIN する・指揮官は原 DR12 で除去',(await U()).map(x=>x[2]).sort(),['PIN','除去'].sort());await T();await shot('sample-ui54-4');
 const ll=await V(()=>/LLMC/.test(document.getElementById('mfMc').innerText));Q('LLMC が出る',ll,true);await V(()=>mfMgLL(0,MF_MG.g().units.filter(u=>!u.gone)[0].pid,11));await T();Q('LLMC 失敗: 損耗',await V(()=>AT('SOV','F5')),'una:非武装 HS');await W();
 // 6. Melee への射撃: 両側
 await G('GER',[['mmc','4-6-7[1]'],['smc','9-1']],'E5');await G('SOV',[['mmc','4-4-7[1]']],'E5');await G('SOV',[['mmc','4-4-7[1]']],'E8');await fire('1MC','E8','E5');Q('両方の部隊',(await U()).map(x=>x[0]),['4-6-7[1]','9-1','4-4-7[1]']);await dr(1,3);
 Q('独の指揮官はソ連に効かない',await V(()=>{var u=MF_MG.g().units;return [0,2].map(i=>{mfMgSel(u[i].pid);return /指揮修正/.test(document.querySelector('#mfMc .ij2Sum').innerText);});}),[true,false]);await shot('sample-ui54-5');await dr(0,4);await dr(2,9);await T();Q('地図に入る',await V(()=>{var h=HN('E5');return nmSideList(nmSuSide('SOV')).filter(e=>e.col===h.col&&e.row===h.row).map(e=>nmGeList(e.grp).items[0].broken);}),[true]);
 // 同じ Location からの射撃は相手だけ
 await fire('NMC','E5','E5');Q('中からの射撃は片方だけ',await V(()=>new Set(MF_MG.g().units.map(u=>u.nat)).size),1);await W();
 // 6b. 残留火力(A8.2)・移動中は動いた部隊だけ(A8.1)と、その捕虜
 await ph('mph');const gs=await G('GER',[['smc','9-1'],['mmc','4-6-7[1]']],'E5'),gm=await G('GER',[['mmc','4-6-7[1]']],'E5'),rm=await pris('SOV','sq','x','E5',gm);await V(g=>{var e=E1(g),h=HN('E6');mfMvStart(nmSuSide('GER'),e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:'1',col:h.col,row:h.row,cost:0,moveCum:0,cum:0,terrain:'Open Ground'},{boardId:'1',col:e.col,row:e.row,cost:1,moveCum:1,cum:1,terrain:'Open Ground'}],totalCost:1};S_LOS.resid=S_LOS.resid||{};Draw();},gm);await T();
 await V(()=>{var g=HN('E5'),c=losColRowToGlobalCanon('1',g.col,g.row);S_LOS.pxA={x:c.x,y:c.y};S_LOS.pxB={x:c.x,y:c.y};mfIjOpen();mfIjStep2();mfIjPh('dff');mfIjFx('mode','RESID');});await T();Q('残留火力の画面',await V(()=>getFireState().fireMode),'RESID');await V(()=>{mfIjClose();mfMcFromB('NMC',5);});await T();Q('残留火力: 動いた分隊と捕虜だけ',(await U()).map(x=>x[0]+x[1]),['4-6-7[1]','非武装 分隊捕虜']);await shot('sample-ui54-6');await V(()=>{getFireState().fireMode=null;mfMcClose();mfMvCancel();});await W();
 // 6c. 狂乱の分隊の原 DR12 は除去(A10.31)、狂乱の指揮官は負傷 +1
 await ph('pfph');await G('GER',[['mmc','4-6-7[1]'],['smc','9-1']],'E5',{berserk:true});await G('SOV',[['mmc','4-4-7[1]']],'E8');await fire('NMC','E8','E5');await dr(1,12);await dr(0,12);Q('狂乱 原 DR12: 分隊は除去・指揮官は負傷判定',(await U()).map(x=>x[2]),['除去','負傷判定']);await W();
 // 6d. 砲撃: 両軍・味方は士気 −1・捕虜も
 const go1=await G('GER',[['mmc','4-6-7[1]']],'E5'),ro=await pris('SOV','sq','x','E5',go1);await G('SOV',[['mmc','4-4-7[1]']],'E5');await V(()=>{var h=HN('E5'),L=ASLFULL_OBA_SLOTS();L.length=0;L.push({nat:'SOV',cal:'100',b:5,r:3,b0:5,r0:3,m:{st:'FFE1',kind:'HE',pos:{b:'1',c:h.col,r:h.row},hex:'E5',hx:{},act:0},kind:'HE',contact:true,access:true,hist:[],msg:''});mfObOpen();});await T();await V(()=>{mfOb('ACTHEX',0,0);mfOb('HEXRES',0,6,4);});await T();
 console.log(await V(()=>JSON.stringify(MF_OB.s().m.hx[0].res)));await shot('sample-ui54-7');Q('結果に「部隊で判定」',await V(()=>/を部隊で判定/.test(document.body.innerText)),true);await V(()=>{ASLFULL_OBA_SLOTS()[0].m.hx[0].res.cell='NMC';mfObMc(0,0,0);});await T();Q('両軍と捕虜',(await U()).map(x=>x[0]+x[1]),['4-6-7[1]','4-4-7[1]','非武装 分隊捕虜']);Q('味方の士気 −1(ソ連の分隊 6・捕虜 5)',await V(()=>[...document.querySelectorAll('#mfMc .mgU')].map(e=>+e.innerText.match(/士気 (\d+)/)[1])),[7,6,5]);await shot('sample-ui54-8');await V(()=>mfMcClose());await W();
 // 7. 非武装の捕獲は −1、不意打ちは Lax +1
 await ph('ccph');await una('GER','sq','x','E5');await G('SOV',[['mmc','4-4-7[1]']],'E5');await T(1500);await cc('E5','SOV');await T();await V(()=>mfCcAmb('on',true));
 await V(()=>{mfCcSimple();mfCcO('A',0,'cap20',true);});Q('未熟兵として捕獲',await V(()=>CCG.atk.A[0].o.cap20inexp),true);Q('未熟兵の drm',await V(()=>/未熟兵/.test(document.getElementById('mfRy')?document.getElementById('mfRy').innerText:document.body.innerText)),true);await close();

 // 8. CVP のあるシナリオ: 自分の側の射撃で失った捕虜・非武装は 2 倍
 await W();await V(()=>SSEL('BV129'));await T(2500);await V(async()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id).catch(e=>0)));['f','e'].forEach(s=>nmSideList(s).splice(0));var i=S_LOS.boards[0].id;window.HN=n=>{var c=losHexNameToColRow(n);return {bd:String(i),col:c.col,row:c.row,lv:0};};MF_VC.setV('cv:SOV',10);});await ph('pfph');
 const g8=await G('SOV',[['mmc','4-4-7[1]']],'E5'),cv=()=>V(()=>MF_VC.cv('cv:SOV')),go=async(fs,d)=>{await V(g=>{var h=HN('E5');MF_PW.rec({n:'GER',ty:'sq',l:'x',us:3,vp:2,c:'SOV',h:[h.bd,h.col,h.row,0],s:'pris',g:String(g),gp:nmGeList(g).items[0].pid,gl:'x'});mfMcFromB('NMC',5,HN('E5'),nmSuSide('SOV'));},g8);await T();await V(([fs,d])=>{var G=MF_MG.g();G.fs=nmSuSide(fs);mfMgDr(G.units[1].pid,d);mfMcClose();MF_PW.all(r=>r.s==='pris').forEach(r=>{r.s='gone';});},[fs,d]);await T();};
 await go('GER',12);Q('味方の射撃で捕虜の分隊を除去: +2',await cv(),12);await go('SOV',12);Q('捕まえた側の射撃なら足さない',await cv(),12);await go('GER',9);Q('味方の射撃で損耗: +1',await cv(),13);
 await una('GER','sq','x','F5');await T(1500);const uf=async(fs,d)=>{await V(()=>mfMcFromB('NMC',5,HN('F5'),nmSuSide('GER')));await T();await V(([fs,d])=>{var G=MF_MG.g();G.fs=nmSuSide(fs);mfMgDr(G.units[0].pid,d);mfMcClose();},[fs,d]);await T();};await uf('SOV',9);Q('非武装の損耗: 敵の射撃 +1',await cv(),14);await uf('GER',9);Q('味方の射撃で除去: 1×2',await cv(),16);
 console.log('ok',ok,'NG',ng,'ERR',E.length,E.slice(0,6));await b.close();})();
