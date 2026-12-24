// v568 sample-ui33 A・B の印を SK3 と同じに(カウンターのあるヘクスは角に小さく「LOS A/B」、ないヘクスは双眼鏡・照準)(BV131)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV131');});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});await p.waitForTimeout(1500);
const T=(t)=>p.waitForTimeout(t||700);
await p.evaluate(()=>mfRmOpen(566,292));await T(1200);await p.evaluate(()=>mfRmSub('veh'));await T(800);
await p.evaluate(()=>{var b=[...document.querySelectorAll('#mfRm .rmIt')].filter(x=>/MP/.test(x.textContent))[0];if(b)b.click();});await T(1000);
await p.evaluate(()=>{mfVm('face',0);});await T(500);await p.evaluate(()=>{mfVm('setf',0,1);});await T(800);
const mk=()=>p.evaluate(()=>{var t=document.body.innerHTML;return {losA:/>LOS<\/text><text[^>]*>A</.test(t),soldier:/data:image\/webp;base64,[^"]{0,20}/.test(t)&&[...document.querySelectorAll('svg image')].some(i=>i.getAttribute('width')==='48'),bin:/stroke="#7fc0ff"/.test(t),ret:/stroke="#ff00ff" stroke-width="3"\/><circle/.test(t)};});
await p.evaluate(()=>mfVm('atk',0));await T(1000);await p.mouse.click(420,520);await T(2000);await p.evaluate(()=>mfIjClose());await T(1200);
console.log('veh at A',JSON.stringify(await mk()));
await p.screenshot({path:OUT+'sample-ui33-1.png'});
// A を何もないヘクス(DD3 付近)に
await p.evaluate(()=>{mfIjAbOff();});await T(800);
await p.evaluate(()=>{var g=losColRowToGlobalCanon('1',...(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];return [e.col-1,e.row];})());});
await p.evaluate(()=>{var e=(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).filter(x=>x.veh)[0];var a=losColRowToGlobalCanon(e.boardId,e.col,e.row-2),bb=losColRowToGlobalCanon(e.boardId,e.col-2,e.row-1);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:bb.x,y:bb.y};LosRunPixel();Draw();});await T(2000);await p.evaluate(()=>mfIjClose());await T(1200);
console.log('empty A',JSON.stringify(await mk()));
await p.screenshot({path:OUT+'sample-ui33-2.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
