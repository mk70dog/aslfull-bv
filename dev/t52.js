// v566 sample-ui31 車両の「ここで攻撃を受ける」(BV131 IV号F1)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});await p.waitForTimeout(1500);
const T=(t)=>p.waitForTimeout(t||700);
const place=async()=>{await p.evaluate(()=>mfRmOpen(566,292));await T(1200);await p.evaluate(()=>mfRmSub('veh'));await T(800);
 await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await T(1000);
 await p.evaluate(()=>{mfVm('face',0);});await T(500);await p.evaluate(()=>{mfVm('setf',0,1);mfVm('ce',0,1);});await T(500);};
const st=()=>p.evaluate(()=>{var L=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh);var e=L[0];var bar=document.getElementById('mfMvBar');return JSON.stringify({n:L.length,at:e?[e.col,e.row]:null,ce:e?e.ce:null,st:e?e.st:null,wreck:S_LOS.wreckHexes,fire:S_LOS.fireHexes,bar:bar?bar.innerText.replace(/\s+/g,' ').slice(0,200):null,toast:((document.getElementById('btToast')||{}).innerText||'').slice(0,140)});});
await place();
await p.evaluate(()=>mfVm('mv',0));await T(1500);await p.mouse.click(680,290);await T();
await p.screenshot({path:OUT+'sample-ui31-1.png'});
await p.evaluate(()=>mfVAtk('start'));await T();console.log('atk',await st());
await p.evaluate(()=>mfVAtk('mal'));await T();
await p.screenshot({path:OUT+'sample-ui31-2.png'});
await p.evaluate(()=>mfVAtk('go'));await T();console.log('go',await st());
await p.mouse.click(790,290);await T();console.log('next hex',await st());
await p.evaluate(()=>{mfVAtk('start');});await T();await p.evaluate(()=>mfVAtk('shock'));await T(900);console.log('shock',await st());
await T(3500);await p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];return e.col;}).then(c=>p.evaluate((q)=>mfRmOpen(q[0],q[1]),c===29?[680,290]:[790,290]));await T(1200);await p.evaluate(()=>mfVm('mv',0));await T(900);console.log('shock refuse',await st());await p.screenshot({path:OUT+'sample-ui31-3.png'});
// 撃破・炎上
await p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];e.st={};});
var pos=await p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];return [e.col,e.row];});
var xy=await p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];return e.col===29?[680,290]:[790,290];});await p.evaluate((q)=>mfRmOpen(q[0],q[1]),xy);await T(1200);await p.evaluate(()=>mfVm('mv',0));await T(1200);await p.evaluate(()=>{mfVAtk('start');});await T();await p.evaluate(()=>mfVAtk('burn'));await T(3500);console.log('burn',await st());
await p.screenshot({path:OUT+'sample-ui31-4.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
