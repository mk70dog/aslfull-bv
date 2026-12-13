// v565 sample-ui30 移動中の判定: 始動の DR(D2.51・失速)・ボグ判定(D8.21)・ボグ解消(D8.3)(BV131)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});await p.waitForTimeout(1500);
await p.evaluate(()=>mfRmOpen(566,292));await p.waitForTimeout(1200);await p.evaluate(()=>mfRmSub('veh'));await p.waitForTimeout(800);
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await p.waitForTimeout(1000);
await p.evaluate(()=>{mfVm('face',0);});await p.waitForTimeout(500);await p.evaluate(()=>{mfVm('setf',0,1);});await p.waitForTimeout(500);
const eh=()=>'(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0]';
const st=()=>p.evaluate(`(()=>{var e=${eh()};var bar=document.getElementById('mfMvBar');var rh=(S_LOS.route&&S_LOS.route.hexes)||[];return JSON.stringify({veh:e.veh,at:[e.col,e.row],st:e.st,rt:rh.map(h=>h.col+','+h.row+':'+(h.terrain||'')),bar:bar?bar.innerText.replace(/\\s+/g,' ').slice(0,230):null,toast:((document.getElementById('btToast')||document.getElementById('toastMsg')||{}).innerText||'').slice(0,160)});})()`);
const T=(t)=>p.waitForTimeout(t||700);
// A. IV号F1(赤 MP ではない): 林に入ってボグ判定。DR 6+5 → +4(中接地圧+1・林の半分+3)=15 ボグ
await p.evaluate(()=>mfVm('mv',0));await T(1500);console.log('A start',await st());
await p.mouse.click(680,290);await T();await p.mouse.click(700,200);await T();
console.log('A woods',await st());
await p.mouse.click(780,240);await T();console.log('A blocked tap',await st());
await p.evaluate(()=>{mfVChk('r',2);mfVChk('w',3);});await T(500);
await p.screenshot({path:OUT+'sample-ui30-1.png'});
await p.evaluate(()=>mfVChk('go'));await T(900);console.log('A 2+3+4=9 no bog',await st());
await p.evaluate(()=>mfMvUndo1());await T();await p.evaluate(()=>mfMvUndo1());await T();
await p.mouse.click(680,290);await T();await p.mouse.click(700,200);await T();
await p.evaluate(()=>{mfVChk('r',6);mfVChk('w',5);mfVChk('go');});await T(900);console.log('A bog',await st());
await p.screenshot({path:OUT+'sample-ui30-2.png'});
// B. ボグ解消: 赤 3 白 4 → 抜ける。始動 MP 12
await T(3500);await p.evaluate(()=>mfRmOpen(700,200));await T(1200);await p.screenshot({path:OUT+'sample-ui30-3.png'});
await p.evaluate(()=>mfVm('mv',0));await T(1200);console.log('B unbog box',await st());
await p.evaluate(()=>{mfVChk('r',3);mfVChk('w',4);mfVChk('go');});await T(900);console.log('B freed',await st());
await p.evaluate(()=>mfVCancel());await T(900);
// C. T-34 M41(赤 MP 11、失速あり): 始動 DR 11 → 失速 → 遅延 DR 4 → 発進 → DR 7 成功
await p.evaluate(`(()=>{var e=${eh()};e.veh='afv_t3476_sov';e.st={};e.boardId=e.boardId;})()`);await p.evaluate(()=>{try{saveState();}catch(e){}Draw();});await T();
await p.evaluate(()=>mfRmOpen(700,200));await T(1200);await p.evaluate(()=>mfVm('mv',0));await T(1200);console.log('C start',await st());
await p.evaluate(()=>{mfVChk('r',5);mfVChk('w',6);mfVChk('go');});await T(900);console.log('C stall',await st());
await p.screenshot({path:OUT+'sample-ui30-4.png'});
await p.evaluate(()=>{mfVChk('r',1);mfVChk('w',3);mfVChk('go');});await T(900);console.log('C delay 4',await st());
await p.evaluate(()=>mfVStop(0));await T(700);console.log('C restart',await st());
await p.evaluate(()=>{mfVChk('r',3);mfVChk('w',4);mfVChk('go');});await T(900);console.log('C ok',await st());
await p.evaluate(()=>mfVCancel());await T(900);
// D. 始動 DR 12 → 走行不能、メニューから動けない
await p.evaluate(()=>mfRmOpen(700,200));await T(1200);await p.evaluate(()=>mfVm('mv',0));await T(1200);
await p.evaluate(()=>{mfVChk('r',6);mfVChk('w',6);mfVChk('go');});await T(900);console.log('D imm',await st());
await p.evaluate(()=>mfRmOpen(700,200));await T(1200);await p.evaluate(()=>mfVm('mv',0));await T(900);console.log('D refuse',await st());
await p.screenshot({path:OUT+'sample-ui30-5.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
