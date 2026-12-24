// v569 sample-ui34 A→B の小窓(A・B を動かす・方向)・マップ確認の帯・Case A の自動入力・撃ったら砲塔を回す(BV131 IV号F1)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});await p.waitForTimeout(1500);
const T=(t)=>p.waitForTimeout(t||700);
await p.evaluate(()=>mfRmOpen(566,292));await T(1200);await p.evaluate(()=>mfRmSub('veh'));await T(800);
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await T(1000);
await p.evaluate(()=>{mfVm('face',0);});await T(500);await p.evaluate(()=>{mfVm('setf',0,1);});await T(500);await p.evaluate(()=>mfRmClose());await T(500);
const VE='(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0]';
// LOS が通り、射界の外の目標を探す
const tgt=await p.evaluate(`(async()=>{var e=${VE},best=null;L:for(var dc=-3;dc<=3;dc++)for(var dr=-3;dr<=3;dr++){if(!dc&&!dr)continue;var g=losColRowToGlobalCanon(e.boardId,e.col+dc,e.row+dr);if(!g)continue;var o=mfVCaDir(e,g,false);if(!o||o.k<2)continue;var a=losColRowToGlobalCanon(e.boardId,e.col,e.row);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:g.x,y:g.y};S_LOS.result=null;try{LosRunPixel();}catch(x){}for(var i=0;i<40&&!(S_LOS.result&&S_LOS.result.dataReady);i++)await new Promise(r=>setTimeout(r,100));if(S_LOS.result&&!S_LOS.result.blocked){best=[e.col+dc,e.row+dr,o.k,o.f];break L;}}return JSON.stringify(best);})()`);
console.log('tgt',tgt);
await p.evaluate(()=>{try{Draw();}catch(e){}});await T(1500);
const ij=()=>p.evaluate(()=>!!document.getElementById('mfIj')||!!document.getElementById('mfIj2'));
if(await ij())await p.evaluate(()=>mfIjClose());await T(1000);
const bar=()=>p.evaluate(()=>{var b=document.getElementById('mfAbBd');return b?b.innerText.replace(/\s+/g,' '):null;});
console.log('bar',await bar());
await p.screenshot({path:OUT+'sample-ui34-1.png'});
// ② スポット判定 → マップを確認 → 上の帯
await p.evaluate(()=>mfIjOpen());await T(1200);await p.evaluate(()=>mfIjHide());await T(1000);
console.log('peek',await p.evaluate(()=>{var b=document.getElementById('mfIjAb');return b?b.innerText.replace(/\s+/g,' ')+' btns='+b.querySelectorAll('button').length:null;}));
await p.screenshot({path:OUT+'sample-ui34-2.png'});
await p.evaluate(()=>{var b=document.getElementById('mfIjRet');if(b)b.click();});await T(1000);
// ③ ステップ2: 撃つのは IV号F1 の主砲。Case A が自動で入る
await p.evaluate(()=>{mfIjTerr();});await T(600);await p.evaluate(()=>mfIjStep2());await T(1500);
await p.evaluate(()=>{try{mfIjSh('afv','afv_pz4f1_ge');}catch(e){}});await T(1500);
console.log('caAuto',await p.evaluate(()=>JSON.stringify({ca:S.gun.drm.ca_hex,vca:S.gun.drm.ca_vca,x2:S.gun.drm.ca_terrain2x,sh:document.getElementById('mfIj2')?'step2':'?'})));
await p.screenshot({path:OUT+'sample-ui34-3.png'});
// ④ 命中 DR を振る → 砲塔が目標へ
await p.evaluate(()=>{mfIjDie2('th','r',3);mfIjDie2('th','w',4);});await T(1500);
console.log('turn',await p.evaluate(`JSON.stringify({f:${VE}.facing,t:${VE}.tca,note:(document.body.innerText.match(/砲塔を目標の方へ[^\\n]*/)||[null])[0],th:!!S.gun.th_result})`));
await p.screenshot({path:OUT+'sample-ui34-4.png'});
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfIj2 button')].filter(x=>/マップを確認/.test(x.textContent))[0];if(b)b.click();else mfIjHide();});await T(1200);
await p.screenshot({path:OUT+'sample-ui34-5.png'});
await p.evaluate(()=>{var b=document.getElementById('mfIjRet');if(b)b.click();});await T(800);console.log('afterClose',await p.evaluate(()=>!!document.getElementById('mfIj')||!!document.getElementById('mfIj2')));await p.evaluate(()=>mfIjClose());await T(800);console.log('afterClose2',await p.evaluate(()=>!!document.getElementById('mfIj')||!!document.getElementById('mfIj2')));
var b0=await p.evaluate(()=>JSON.stringify(S_LOS.pxB));await p.evaluate(()=>{mfAbMvArm('b');window.__lc=0;var o=window.LosMapClick;window.__lcSame=(o===LosMapClick);});await T(500);await p.mouse.click(790,290);console.log('lc',await p.evaluate(()=>JSON.stringify({same:window.__lcSame,ab:S_LOS.abMode,el:document.elementFromPoint(790,290)&&document.elementFromPoint(790,290).id})));await T(2000);
await p.screenshot({path:OUT+'sample-ui34-6.png'});console.log('moveB',b0,await p.evaluate(()=>JSON.stringify({pxB:S_LOS.pxB,ij:!!document.getElementById('mfIj')||!!document.getElementById('mfIj2'),bar:(document.getElementById('mfAbBd')||{}).innerText})));
console.log('ERR',E.length,E.join('\n'));await b.close();})();
