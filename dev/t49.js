// v563 車両のマーカー・メニュー・移動の小窓(BV7)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL(window.__SC||'BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});await p.waitForTimeout(1500);
await p.evaluate(()=>mfRmOpen(566,292));await p.waitForTimeout(1200);await p.evaluate(()=>mfRmSub('veh'));await p.waitForTimeout(800);
await p.screenshot({path:'/home/claude/aslfull-bv/samples/sample-ui28-1.png'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('#mfRm .rmT')].map(x=>x.textContent).join('|')));
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await p.waitForTimeout(1000);
await p.evaluate(()=>{mfVm('face',0);});await p.waitForTimeout(500);await p.evaluate(()=>{mfVm('setf',0,1);});await p.waitForTimeout(800);
await p.screenshot({path:'/home/claude/aslfull-bv/samples/sample-ui28-2.png'});
await p.evaluate(()=>mfVm('mv',0));await p.waitForTimeout(1500);
await p.mouse.click(680,350);await p.waitForTimeout(1000);await p.evaluate(()=>mfVCe(1));await p.waitForTimeout(600);await p.mouse.click(790,300);await p.waitForTimeout(1000);
console.log(await p.evaluate(()=>JSON.stringify({rh:(S_LOS.route&&S_LOS.route.hexes||[]).map(h=>[h.col,h.row,h.moveCum,h.cum,h.vca]),fh:(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(e=>e.veh).map(e=>[e.veh,e.col,e.row,e.facing,e.ce])})));
await p.screenshot({path:'/home/claude/aslfull-bv/samples/sample-ui28-3.png'});
await p.evaluate(()=>mfVStop(1));await p.waitForTimeout(500);await p.evaluate(()=>mfVEnd(0));await p.waitForTimeout(1200);
await p.screenshot({path:'/home/claude/aslfull-bv/samples/sample-ui28-4.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
