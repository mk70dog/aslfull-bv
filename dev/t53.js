// v567 sample-ui32 SK3 と同じ CA のバッジ・砲塔の「砲」バッジ(D3.12・C5.1)(BV131 IV号F1)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});await p.waitForTimeout(1500);
const T=(t)=>p.waitForTimeout(t||700);
await p.evaluate(()=>mfRmOpen(566,292));await T(1200);await p.evaluate(()=>mfRmSub('veh'));await T(800);
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await T(1000);
await p.evaluate(()=>{mfVm('face',0);});await T(500);await p.evaluate(()=>{mfVm('setf',0,1);});await T(800);
const svg=()=>p.evaluate(()=>{var t=document.body.innerHTML;return {ca:(t.match(/>CA(\d)</)||[])[1]||null,ho:/>砲<\/text>/.test(t),ijCard:/砲塔 IV号F1/.test(document.body.innerText)};});
const eh=()=>p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];return JSON.stringify({f:e.facing,t:e.tca});});
await p.evaluate(()=>mfVm('atk',0));await T(1000);await p.mouse.click(420,520);await T(2000);
console.log('A->B',await eh(),JSON.stringify(await svg()));
await p.screenshot({path:OUT+'sample-ui32-1.png'});
await p.evaluate(()=>mfIjHide());await T(1200);console.log('peek',JSON.stringify(await svg()),await p.evaluate(()=>JSON.stringify({losres:!!document.querySelector('#main>.mfLosRes')&&getComputedStyle(document.querySelector('#main>.mfLosRes')).display,bar:!!document.getElementById('mfAbBd')})));
await p.screenshot({path:OUT+'sample-ui32-2.png'});
await p.evaluate(()=>mfIjClose());await T(1200);console.log('closed',await p.evaluate(()=>{var b=document.getElementById('mfAbBd');return b?b.innerText.replace(/\s+/g,' '):null;}));
await p.screenshot({path:OUT+'sample-ui32-3.png'});
// 砲塔を目標の方(5)へ回す → CA のバッジが消え、地図の砲塔に「砲」
await p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];e.tca=5;Draw();});await T(1200);
console.log('turned',await eh(),JSON.stringify(await svg()));
await p.screenshot({path:OUT+'sample-ui32-4.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
