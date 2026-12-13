// v558 ③ PF: スポット判定の撃つ側・目標を部隊から(BV126 独 部隊A@1H3 → ソ 部隊G@1J3)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(6000);
await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL(window.__SC='BV7');});await p.waitForTimeout(2000);
await p.evaluate(()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());nmSuOpen('GER');nmSuAuto();nmSuOpen('SOV');nmSuAuto();nmSuClose();});await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));var cr=function(nm){for(var c=0;c<40;c++)for(var r=0;r<12;r++){try{if(losHexNameFromColRow(c,r)===nm)return [c,r];}catch(e){}}return null;};
 var G=S.savedGroups[S.scen.sel],ks=Object.keys(G),gA=ks.filter(k=>G[k].pickerNat==='GER')[0],gB=ks.filter(k=>G[k].pickerNat==='SOV')[0];
 var a=cr(window.__A||'H3'),bb=cr(window.__B||'J3');S.mfCtr={};S_LOS.friendHexes=[{boardId:'1',col:a[0],row:a[1],grp:gA}];S_LOS.enemyHexes=[{boardId:'1',col:bb[0],row:bb[1],grp:gB}];Draw();await W(800);
 var BD=(SCN.find(x=>x.id===S.scen.sel).maps[0].id);S_LOS.friendHexes[0].boardId=BD;S_LOS.enemyHexes[0].boardId=BD;Draw();var A=losColRowToGlobalCanon(BD,a[0],a[1]),B=losColRowToGlobalCanon(BD,bb[0],bb[1]);S_LOS.pxA={x:A.x,y:A.y};S_LOS.pxB={x:B.x,y:B.y};try{LosRunPixel();}catch(e){}await W(2500);try{mfIjOpen();}catch(e){return 'open err '+e;}await W(1500);
 return JSON.stringify({gA:gA+':'+G[gA].pickerItems.map(x=>x.label).join(',')+' sw='+(G[gA].sw||[]).join(','),stA:mfIjGrpStack(BD,a[0],a[1]),stB:mfIjGrpStack(BD,bb[0],bb[1])});});
console.log(r);await p.screenshot({path:'/home/claude/aslfull-bv/samples/sample-ui23pf-1.png'});
await p.evaluate(()=>mfIjStep2());await p.waitForTimeout(1200);await p.screenshot({path:'/home/claude/aslfull-bv/samples/sample-ui23pf-2.png'});
console.log(await p.evaluate(()=>{var F=getFireState();return 'FP '+(F&&F.grps&&F.grps[0]?JSON.stringify(F.grps[0]).slice(0,300):'-');}));
await p.evaluate(()=>mfIjSh('latw','pf40'));await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/pf3.png'});console.log('ERR',E.length,E.join('\n'));await b.close();})();
