// 比較用: フル版で部隊のカウンターをタップした時のメニューと行軍(BV126)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV126');});await p.waitForTimeout(2000);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());nmSuOpen('GER');nmSuAuto();nmSuOpen('SOV');nmSuAuto();nmSuClose();});await p.waitForTimeout(800);
const pos=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));var cr=function(nm){for(var c=0;c<40;c++)for(var r=0;r<12;r++){try{if(losHexNameFromColRow(c,r)===nm)return [c,r];}catch(e){}}return null;};
 var G=S.savedGroups[S.scen.sel],ks=Object.keys(G),gA=ks.filter(k=>G[k].pickerNat==='GER')[0];var a=cr('DD5');S_LOS.friendHexes=[{boardId:'1',col:a[0],row:a[1],grp:gA}];Draw();await W(1200);
 var el=[...document.querySelectorAll('[class*=nmC],[class*=ctr],[data-grp]')].slice(0,5).map(e=>{var r=e.getBoundingClientRect();return e.className+' '+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)});return el;});
console.log(JSON.stringify(pos));
await p.screenshot({path:'/tmp/f0.png'});
await p.evaluate(()=>{document.querySelectorAll('.toast,#toast').forEach(e=>e.remove());});
await p.mouse.click(520,300);await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/f1.png'});
await p.evaluate(()=>{try{mfRmOpen(520,300);}catch(e){console.log('rm',e)}});await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/f2.png'});
await p.evaluate(()=>{try{mfRmSub('los');}catch(e){}});await p.waitForTimeout(800);await p.screenshot({path:'/tmp/f3.png'});
await p.evaluate(()=>{try{mfRmRoute();}catch(e){}});await p.waitForTimeout(1000);await p.mouse.click(520,410);await p.waitForTimeout(1000);await p.screenshot({path:'/tmp/f4.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
