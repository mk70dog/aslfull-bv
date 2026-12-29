// v571 sample-ui36 フル版の判定・操作の画面を SK3 の見本に(移動の小窓・方向・メニュー・攻撃を受けた・ボグ・始動の DR)(BV131)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{{S_LOS.scrollLeft=S_LOS.scrollTop=0;Draw();document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());};});await p.waitForTimeout(1500);
const T=(t)=>p.waitForTimeout(t||700);const eh=()=>"(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0]";
const st=()=>p.evaluate(`(()=>{var e=${eh()};var bar=document.getElementById('mfMvBar'),sp=document.getElementById('mfStallPop');return JSON.stringify({at:e?[e.col,e.row,e.facing,e.tca]:null,st:e?e.st:null,ry:!!document.getElementById('mfRy'),bar:bar?bar.innerText.replace(/\\s+/g,' ').slice(0,160):null,pop:sp?sp.innerText.replace(/\\s+/g,' ').slice(0,160):null,toast:((document.getElementById('btToast')||{}).innerText||'').slice(0,100)});})()`);
await p.evaluate(()=>mfRmOpen(566,292));await T(1200);await p.evaluate(()=>mfRmSub('veh'));await T(800);
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await T(1000);
await p.evaluate(()=>{mfVm('setf',0,1);mfVm('ce',0,1);});await T(500);
// 1 メニュー
await p.evaluate(()=>mfRmOpen(566,292));await T(1200);await p.screenshot({path:OUT+'sample-ui36-1.png'});
// 2 方向のパネル
await p.evaluate(()=>mfVm('dir',0));await T(800);await p.evaluate(()=>mfVDirDo('t',3));await T(600);console.log('dir',await st());await p.screenshot({path:OUT+'sample-ui36-2.png'});
await p.evaluate(()=>mfVDirDo('t',1));await p.evaluate(()=>mfVDirBack(1));await T(600);
// 3 移動の小窓(地図の左をタップ → 右下)
await p.evaluate(()=>mfRmOpen(566,292));await T(1000);await p.evaluate(()=>mfVm('mv',0));await T(1200);await p.mouse.click(680,290);await T();console.log('mv',await st());await p.screenshot({path:OUT+'sample-ui36-3.png'});
// 4 ここで攻撃を受ける
await p.evaluate(()=>mfVAtk('start'));await T();await p.screenshot({path:OUT+'sample-ui36-4.png'});await p.evaluate(()=>mfVAtk('go'));await T();
// 5 林に入る → ボグ判定のパネル
await p.mouse.click(700,200);await T(1500);console.log('bog',await st());await p.screenshot({path:OUT+'sample-ui36-5.png'});
await p.evaluate(()=>{mfBgSet('cr',2);mfBgSet('wh',3);});await T(1200);console.log('bog res',await st());await p.screenshot({path:OUT+'sample-ui36-5b.png'});
await p.evaluate(()=>{try{mfRyClose();}catch(e){}});await p.evaluate(()=>mfVEnd(0));await T(3000);
// 6 T-34 の始動の DR → 下の小窓
await p.evaluate(`(()=>{var e=${eh()};e.veh='afv_t3476_sov';e.st={};})()`);await p.evaluate(()=>{try{saveState();}catch(e){}Draw();});await T();
var xy=await p.evaluate(`(()=>{var e=${eh()};return e.col;})()`);console.log('col',xy);
await p.evaluate(()=>mfRmOpen(700,200));await T(1200);await p.evaluate(()=>mfVm('mv',0));await T(1200);console.log('start',await st());await p.screenshot({path:OUT+'sample-ui36-6.png'});
await p.evaluate(()=>{mfVMrW(5);mfVMrR(6);});await T(900);console.log('stall?',await st());await p.evaluate(()=>{mfVMrDW(2);mfVMrDR(1);});await T(900);console.log('delay',await st());await p.screenshot({path:OUT+'sample-ui36-7.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
