// v576 sample-ui41 ユニットのメニューからの判定・状態の札
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));p.on('console',m=>{if(/^(uj|um|lk|grpStack|fg |sm|ij)/.test(m.text()))E.push(m.text());});const T=t=>p.waitForTimeout(t||700);
let ok=0,ng=0;const A=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;if(!g)console.log('NG',n,JSON.stringify(v),'≠',JSON.stringify(x));};
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');});await p.evaluate(()=>SSEL('BV126'));await T(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());try{nmTvClose();}catch(e){}NAVTAB('los');});await T(1500);
const nats=await p.evaluate(()=>Object.keys(scenarioNats()));console.log('nats',nats);
await p.evaluate(()=>{window.G=(nat,col,row,L)=>{var s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);var h={boardId:S_LOS.boards[0].id,col,row,st:{},grp:s};nmSideList(nmSuSide(nat)).push(h);saveState();Draw();return s;};
 window.M=(col,row)=>{var g=losColRowToGlobalCanon(S_LOS.boards[0].id,col,row),dl=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,dl),m=document.getElementById('losMapWrap').getBoundingClientRect(),r=((S_LOS.viewRot||0)%360+360)%360,x=d.x/dl.totalW,y=d.y/dl.totalH;var q=r===0?[m.left+x*m.width,m.top+y*m.height]:r===90?[m.left+(1-y)*m.width,m.top+x*m.height]:r===270?[m.left+y*m.width,m.top+(1-x)*m.height]:[m.left+(1-x)*m.width,m.top+(1-y)*m.height];return mfRmOpen(q[0],q[1]);};
 window.I=s=>nmGeList(s).items.map(x=>[x.label,!!x.broken,!!x.dm,!!x.berserk,!!x.conc,!!x.wounded]);});
const U=await p.evaluate(()=>{var o={};Object.keys(scenarioNats()).forEach(n=>o[n]={m:scenarioMmcListForNat(n).map(u=>u.lbl),s:scenarioSmcListForNat(n).map(u=>u.lbl)});return o;});console.log(JSON.stringify(U));
const N=nats[0],F=nats[1];
const s1=await p.evaluate(([N,m,s])=>G(N,28,5,[['smc',s],['mmc',m],['mmc',m]]),[N,U[N].m[0],U[N].s[0]]);await T();
A('open',await p.evaluate(()=>M(28,5)),true);await T();
await p.evaluate(()=>{mfUm('st',0,1,'brk');mfUm('st',0,2,'conc');});await T();
let r=await p.evaluate(s=>I(s),s1);A('brk+DM',r[1].slice(1,3),[true,true]);A('conc',r[2][4],true);
await p.screenshot({path:OUT+'sample-ui41-1.png'});console.log(await p.evaluate(()=>document.getElementById('mfRm').innerText.replace(/\n+/g,' | ').slice(0,900)));
await p.evaluate(()=>{var R=document.getElementById('mfRm');R.scrollTop=9999;});await T(300);await p.screenshot({path:OUT+'sample-ui41-2.png'});
// 回復: 指揮官つき・DM +4・原 DR3
await p.evaluate(()=>mfUj('rally',0));await T();
let q=await p.evaluate(()=>{var g=MF_RY.g(),x=g.units.filter(u=>u.brk)[0],n=MF_RY.need(x);return {dm:n.rl.dm,ldr:n.w.ldr&&n.w.ldr.lbl,step:g.step,n:g.units.length,pid:x.pid,ok:n.ok};});console.log('rally',JSON.stringify(q));A('rally dm',q.dm,true);A('rally n',q.n,3);await p.screenshot({path:OUT+'sample-ui41-3.png'});
await p.evaluate(x=>mfRyDr(x,3),q.pid);await T();A('rallied',(await p.evaluate(s=>I(s),s1))[1].slice(1,3),q.ok>=3?[false,false]:[true,true]);await p.evaluate(()=>mfRyClose());
// MC: 指揮官 合格 → 分隊 失敗(混乱+DM)・隠蔽を失う
await p.evaluate(()=>{M(28,5);mfUj('mc',0);mfMgSet('type','NMC');});await T();
await p.evaluate(()=>{var g=MF_MG.g();mfMgDr(g.units[0].pid,3);mfMgDr(g.units[1].pid,3);mfMgDr(g.units[2].pid,11);});await T();r=await p.evaluate(s=>I(s),s1);A('mc fail',r[2].slice(1,5),[true,true,false,false]);await p.screenshot({path:OUT+'sample-ui41-4.png'});await p.evaluate(()=>mfMcClose());
// 狂乱: 士気 10・失敗は損耗
await p.evaluate(()=>{M(28,5);mfUm('st',0,1,'bsk');});await T();A('bsk',(await p.evaluate(s=>I(s),s1))[1][3],true);
await p.evaluate(()=>{mfUj('mc',0);mfMgSet('type','NMC');});q=await p.evaluate(()=>{var g=MF_MG.g(),t=MF_MG.need(g.units[1]).t;mfMgDr(g.units[0].pid,3);mfMgDr(g.units[1].pid,11);return {t,res:g.units[1].res,log:g.units[1].log};});await T();console.log('bsk',JSON.stringify(q));A('bskCas',q.res.st,'bskCas');r=await p.evaluate(s=>I(s),s1);A('bsk hs',[r[1][0]!==U[N].m[0],r[1][1],r[1][3]],[true,false,true]);
await p.evaluate(()=>{mfMcClose();M(28,5);mfUj('mc',0);mfMgSet('type','PTC');});q=await p.evaluate(()=>{var g=MF_MG.g();mfMgDr(g.units[0].pid,3);mfMgDr(g.units[1].pid,12);return g.units[1].res.st;});A('bsk PTC',q,'na');await p.evaluate(()=>mfMcClose());
// 英雄
await p.evaluate(()=>{M(28,5);mfUm('hero',0);});await T();r=await p.evaluate(s=>I(s),s1);A('hero',r[3][0],'1-4-9');
await p.evaluate(()=>{mfUj('mc',0);mfMgSet('type','NMC');});q=await p.evaluate(()=>{var g=MF_MG.g(),h=g.units[3];g.units.filter(u=>u.kind==='smc').forEach(u=>{if(u!==h)mfMgDr(u.pid,3);});mfMgDr(h.pid,11);var a=h.res.st,w=h.needWound;mfMgWound(h.pid,2);return [a,w,h.wnd,h.brk,g.ll.length];});A('hero MC',q,['hrWnd',true,true,false,0]);A('hero wnd',(await p.evaluate(s=>I(s),s1))[3][5],true);await p.evaluate(()=>mfMcClose());
// 射撃: 状態・英雄 DRM・狂乱で指揮なし・隠蔽 ½
const s2=await p.evaluate(([F,m])=>G(F,30,5,[['mmc',m]]),[F,U[F].m[0]]);await p.evaluate(s=>{nmGeList(s).items[0].conc=true;nmStSave(s);},s2);
await p.evaluate(()=>{var a=losColRowToGlobalCanon(S_LOS.boards[0].id,28,5),b=losColRowToGlobalCanon(S_LOS.boards[0].id,30,5);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:b.x,y:b.y};LosRunPixel();Draw();mfIjOpen();mfIjStep2();mfIjPh('dfph');});await T(1200);
q=await p.evaluate(()=>{var F=getFireState();return {b:F.grps[0].pickerItems.map(x=>[x.label,x.broken,x.bsk]),hero:F.mfHeroN,ldr:F.ldrPresent,hip:F.tgtHIP,cow:F.mfNoCower,fp:F.grps[0].fp};});console.log('fire',JSON.stringify(q));A('fire',[q.hero,q.ldr,q.hip],[1,false,true]);await p.screenshot({path:OUT+'sample-ui41-5.png'});
await p.evaluate(()=>mfIjPh('pfph'));await T();q=await p.evaluate(()=>getFireState().grps[0].pickerItems.map(x=>[x.label,!!x.broken,!!x.bskNo]));console.log('pfph',JSON.stringify(q));A('pfph bsk',q[1].slice(1),[true,true]);
await p.evaluate(()=>{mfMcFromB('1MC');});await T();A('from B',await p.evaluate(()=>[!!MF_MG.g().lk,MF_MG.g().type,MF_MG.g().units.length]),[true,'1MC',1]);A('? lost',(await p.evaluate(s=>I(s),s2))[0][4],false);await p.evaluate(()=>{mfMcClose();mfIjClose();mfIjAbOff();});
// 潰走
const s3=await p.evaluate(([N,m,m2])=>G(N,27,8,[['mmc',m],['mmc',m]]),[N,U[N].m[0]]);await p.evaluate(s=>{var x=nmGeList(s).items[0];x.broken=true;x.dm=true;nmStSave(s);M(27,8);mfUj('rout',0);},s3);await T(5000);
q=await p.evaluate(()=>{var R=MF_RT.s();return {E:R.E.length,d:R.R&&R.R.dests.map(d=>d.name+':'+d.inter.length),c:R.R&&R.R.crawl.length};});console.log('rout',JSON.stringify(q));
await p.evaluate(()=>{var R=MF_RT.s(),d=R.R.dests.filter(q=>!(q.to.col===R.h0.col&&q.to.row===R.h0.row))[0]||R.R.crawl[0];MF_RT_TAP(d.to.bd,d.to.col,d.to.row);});await T();await p.screenshot({path:OUT+'sample-ui41-6.png'});await p.evaluate(()=>mfRtInt());await T();await p.screenshot({path:OUT+'sample-ui41-7.png'});
await p.evaluate(()=>{var R=MF_RT.s();for(var i=0;i<R.pick.inter.length;i++)mfRtDr(i,2);});
q=await p.evaluate(s=>{var R=MF_RT.s(),t=R.pick.to,n0=nmGeList(s).items.length;mfRtCommit();var e=S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>String(e.boardId)===String(t.bd)&&e.col===t.col&&e.row===t.row&&e.grp)[0];return [n0,nmGeList(s).items.length,e?nmGeList(e.grp).items.map(x=>!!x.broken):null,MF_RT.s().on];},s3);console.log('commit',JSON.stringify(q));A('rout',q,[2,1,[true],false]);
// 突撃 → 敵のヘクス → 白兵戦
const s4=await p.evaluate(([N,m])=>G(N,26,3,[['mmc',m]]),[N,U[N].m[0]]);const s5=await p.evaluate(([F,m])=>G(F,26,4,[['mmc',m]]),[F,U[F].m[0]]);await p.evaluate(s=>{M(26,3);var k=MF_RM.u.findIndex(o=>o.eh.grp===s);mfUj('adv',k);},s4);await T();await p.screenshot({path:OUT+'sample-ui41-8.png'});
const at=await p.evaluate(()=>{var g=losColRowToGlobalCanon(S_LOS.boards[0].id,26,4),dl=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,dl),m=document.getElementById('losMapWrap').getBoundingClientRect(),r=((S_LOS.viewRot||0)%360+360)%360,x=d.x/dl.totalW,y=d.y/dl.totalH;return r===0?[m.left+x*m.width,m.top+y*m.height]:r===90?[m.left+(1-y)*m.width,m.top+x*m.height]:r===270?[m.left+y*m.width,m.top+(1-x)*m.height]:[m.left+(1-x)*m.width,m.top+(1-y)*m.height];});
await p.evaluate(a=>LosMapClick({clientX:a[0],clientY:a[1],stopPropagation(){},preventDefault(){}}),at);await T(1000);await p.screenshot({path:OUT+'sample-ui41-9.png'});
q=await p.evaluate(()=>{var P=document.getElementById('mfRy')||document.body;return [/白兵戦/.test(P.innerText)];});A('cc open',q,[true]);
await p.evaluate(()=>{mfCcSimple();mfCcDr('A',0,2);mfCcDr('D',0,12);mfCcApply();});await T();q=await p.evaluate(([a,b])=>[nmGeList(a).items.length,nmGeList(b).items.length],[s4,s5]);console.log('cc',JSON.stringify(q));A('cc apply',q[0],1);A('cc effect',q[1]===0||(await p.evaluate(s=>I(s),s5))[0][0]!==U[F].m[0],true);await p.screenshot({path:OUT+'ui41-cc.png'});
await p.evaluate(()=>mfRyClose());await T();await p.screenshot({path:OUT+'ui41-map.png'});
console.log('OK',ok,'NG',ng,'ERR',E.length,E.slice(0,6).join('\n'));await b.close();})();
