// v574 sample-ui39 ツールバー(偵察・移動)・表示タブ・下の帯
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));p.on('console',m=>{if(/^(no|vw)/.test(m.text()))console.log('C',m.text());});const T=t=>p.waitForTimeout(t||800);
const sc=async(id)=>{await p.evaluate((i)=>SSEL(i),id);await T(2500);await p.evaluate(()=>{S_LOS.scrollLeft=S_LOS.scrollTop=0;Draw();document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());});};const toast=()=>p.evaluate(()=>(document.getElementById('btToast')||{}).textContent);
await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await p.evaluate(()=>localStorage.setItem('aslfull_nmMode','judge'));await sc('BV126');
await p.evaluate(()=>{var mk=(n,l,c,r)=>{var s=nmGeFreeSlot();nmGeAddCore(s,n,'mmc',l);nmGeSync(s);nmSideList(nmSuSide(n)).push({boardId:'1',col:c,row:r,st:{},grp:s});};mk('GER','4-6-7[1]',28,5);mk('SOV','4-4-7[1]',30,6);mk('SOV','4-4-7[1]',27,8);S_LOS.friendHexes.push({boardId:'1',col:31,row:5,veh:'afv_pz4f1_ge',facing:1,ce:true,st:{}});saveState();Draw();});await T();
await p.screenshot({path:OUT+'sample-ui39-1.png'});
const at=(c,r)=>p.evaluate(([c,r])=>{var g=losColRowToGlobalCanon('1',c,r),W=document.getElementById('losMapWrap').getBoundingClientRect();for(var y=W.top+4;y<Math.min(W.bottom,760);y+=12)for(var x=Math.max(0,W.left);x<1110;x+=12){var h=losHexAtClient(x,y);if(h&&h.col===c&&h.row===r)return [x+8,y+20];}return null;},[c,r]);
const A=await at(28,5);console.log('A',A);
await p.evaluate(()=>mfToolArm('view'));await T(300);const t0=Date.now();await p.mouse.click(A[0],A[1]);await p.waitForFunction(()=>MF_VW&&MF_VW.fin,null,{timeout:60000});console.log('view ms',Date.now()-t0,await p.evaluate(()=>JSON.stringify([MF_VW.nm,MF_VW.H.length,MF_VW.n0,MF_VW.n1,MF_VW.nx,!!document.getElementById('mfRm')])));
await p.evaluate(()=>{mfVwNat('SOV');mfVwBd();});await T(3000);await p.screenshot({path:OUT+'sample-ui39-2.png'});
// A→B と同じ答えか
console.log('same',await p.evaluate(()=>{var V=MF_VW,bad=0,n=0;V.H.forEach((h,i)=>{if(i%7||h.v==='self')return;n++;var q=losCheckLOSGlobal(V.x,V.y,h.x,h.y,S_LOS.orchardSeason,S_LOS.grainSeason);if((q.blocked?'x':q.hindranceDrm?'h':'o')!==h.v)bad++;});return n+' bad '+bad;}));
await p.evaluate(()=>{S_LOS.wreckHexes['1:29:5']=1;Draw();});await T(300);await p.waitForFunction(()=>MF_VW&&MF_VW.fin,null,{timeout:30000});console.log('recalc',await p.evaluate(()=>JSON.stringify([MF_VW.fin,MF_VW.n0,MF_VW.n1,MF_VW.nx])));
await p.evaluate(()=>mfVwSpot(0));await T(1500);console.log('spot',await p.evaluate(()=>JSON.stringify([!!S_LOS.pxB,!!document.getElementById('mfIj'),!!MF_VW])));await p.evaluate(()=>{try{mfIjClose();}catch(e){}mfLosOff();});await T();
// 移動
await p.evaluate(()=>mfToolArm('move'));await T(300);await p.mouse.click(A[0],A[1]);await T(1000);console.log('move',await p.evaluate(()=>(document.getElementById('mfMvBar')||{innerText:'none'}).innerText.replace(/\s+/g,' ').slice(0,60)));await p.evaluate(()=>mfMvCancel());await T();
const V=await at(31,5);if(V){await p.evaluate(()=>mfToolArm('move'));await p.mouse.click(V[0],V[1]);await T(1000);console.log('vmove',await p.evaluate(()=>(document.getElementById('mfMvBar')||{innerText:'none'}).innerText.replace(/\s+/g,' ').slice(0,60)));await p.evaluate(()=>mfVCancel());}
// 表示タブ・文字の大きさ・全体マップ
await T(2600);await p.evaluate(()=>{MF_MNCUR='view';mfMenuOpen();});await T();await p.screenshot({path:OUT+'sample-ui39-3.png'});
await p.evaluate(()=>{nmFzSet('l');nmAdToggle();});await T(3000);await p.screenshot({path:OUT+'sample-ui39-4.png'});await p.evaluate(()=>{nmFzSet('m');document.getElementById('mfMn').remove();});
await p.evaluate(()=>{mfBgOpen();mfBgRoll();});await T(300);console.log('OFF',await toast());await p.evaluate(()=>{mfBgSet('cr',2);mfBgSet('wh',3);nmAdToggle();mfRyClose();});
// 勝利ヘクス・PF
await p.evaluate(()=>{['1:29:4','1:30:7','1:32:6'].forEach((k,i)=>{var q=k.split(':');S_LOS.buildingMarks['0:'+k]={name:losHexNameFromColRow(+q[1],+q[2]),boardId:q[0],col:+q[1],row:+q[2]};});mfRmCtl('0:1:29:4','GER');mfRmCtl('0:1:30:7','SOV');});await T(2600);
await p.mouse.move(500,400);await p.mouse.down();await p.mouse.move(470,380,{steps:4});await p.mouse.up();await T(500);await p.screenshot({path:OUT+'sample-ui39-5.png'});console.log('minimap',await p.evaluate(()=>{var m=document.getElementById('nmMm');return m?m.style.display:'none?';}));
const M=await at(29,4);await p.evaluate(q=>mfRmOpen(q[0],q[1]),M);await T();console.log('ctl',M,await p.evaluate(()=>document.getElementById('mfRm').innerText.replace(/\s+/g,' ').match(/支配.{0,20}/)+''));await p.evaluate(()=>mfRmClose());
await sc('BV7');await T(500);await p.evaluate(()=>mfPfUse(-1));await T();console.log('PF',await p.evaluate(()=>JSON.stringify(mfPfNow())+' '+curScen().dt));await p.screenshot({path:OUT+'sample-ui39-6.png'});
console.log('ERR',E.length,E.slice(0,5).join('\n'));await b.close();})();
