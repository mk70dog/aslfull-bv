// v575 sample-ui40 シナリオ選択・ルール・シナリオカードの窓
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,300)));p.on('console',m=>{if(/^(tv|scv)/.test(m.text()))E.push(m.text());});const T=t=>p.waitForTimeout(t||900);
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});
// 未選択: カードのボタン→選択の窓
await p.evaluate(()=>nmScenView());await T();console.log('none→',await p.evaluate(()=>NM_TV));
await p.evaluate(()=>SSEL('BV126'));await T(2500);await p.evaluate(()=>document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove()));console.log('tab',await p.evaluate(()=>S.tab+' open '+!!document.getElementById('nmTv')));await p.screenshot({path:OUT+'sample-ui40-1.png'});
console.log('btns',await p.evaluate(()=>[...new Set([...document.querySelectorAll('#nmTvBody [onclick]')].map(e=>e.getAttribute('onclick').replace(/'[^']*'/g,"''").slice(0,50)))].join(' | ')));
// 窓の中でほかのシナリオをタップ
await p.evaluate(()=>SKIT('BV2'));await T(500);await p.evaluate(()=>{var x=[...document.querySelectorAll('#nmTvBody [onclick*="SSEL("]')].filter(e=>/BV127/.test(e.getAttribute('onclick')))[0];x&&x.click();});await T(3000);await p.screenshot({path:OUT+'sample-ui40-1.png'});console.log('sel',await p.evaluate(()=>S.scen.sel+' '+S.tab+' '+!!document.getElementById('nmTv')+' maps '+S_LOS.boards.map(b=>b.id)));
await p.evaluate(()=>{nmTvClose();nmScenView();});await T();await p.screenshot({path:OUT+'sample-ui40-2.png'});await p.evaluate(()=>{document.querySelector('#nmScV .scBd').scrollTop=900;});await T(300);await p.screenshot({path:OUT+'sample-ui40-3.png'});
await p.evaluate(()=>{nmScenViewClose();nmTvOpen('ref');});await T();await p.evaluate(()=>document.querySelector('#nmTvBody table').rows[6].cells[5].click());await p.screenshot({path:OUT+'sample-ui40-4.png'});
for(const k of ['tem','cct','smc','gun','afv']){await p.evaluate(k=>RefSub(k),k);await T(700);console.log(k,await p.evaluate(()=>document.getElementById('nmTvBody').innerText.length+' over '+(document.getElementById('nmTvBody').scrollWidth-document.getElementById('nmTvBody').clientWidth)));await p.screenshot({path:OUT+'ui40-ref-'+k+'.png'});}
console.log('ERR',E.length,E.slice(0,5).join('\n'));await b.close();})();
