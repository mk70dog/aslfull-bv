// v623 sample-ui88 SSR の地形・建物の読み替え(BV3・4・9・10・124・126・127・129・130・134・135・136)、麦畑・墓地のヘクスの読み取り
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,300)));let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500);
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');
  window.HX=n=>{var m=/^(\d+)([A-Z]+\d+)$/.exec(n),c=losHexNameToColRow(m[2]);return {b:m[1],c:c.col,r:c.row};};
  window.TN=n=>{var h=HX(n),t=losHexTerrainInfoGlobal({boardId:h.b,col:h.c,row:h.r,id:h.b+':'+h.c+':'+h.r});return t&&t.name;};window.EL=n=>{var h=HX(n);return losHexElevAt(h.b,h.c,h.r);};window.MX=n=>{var h=HX(n);return MF_FL.max({bd:h.b,col:h.c,row:h.r});};
  window.LS=(a,b,fa,fb)=>{var x=HX(a),y=HX(b),P=losColRowToGlobalCanon(x.b,x.c,x.r),Q=losColRowToGlobalCanon(y.b,y.c,y.r),r=losCheckLOSGlobal(P.x,P.y,Q.x,Q.y,S_LOS.orchardSeason,S_LOS.grainSeason,{floorA:fa||0,floorB:fb||0});return [!!r.blocked,r.hindranceDrm||0];};
  window.SUM=()=>S_LOS.boards.map(b=>{var d=LOS_BOARD_DATA[b.id],s=0;for(var i=0;i<d.terrain.length;i+=7)s=(s*31+d.terrain[i]*7+d.elevation[i])%1000003;return b.id+':'+s;}).join();});
 const sel=async s=>{await V(async s=>{SSEL(s);await new Promise(r=>setTimeout(r,1200));document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));Draw();},s);await T(300);const e=await V(()=>MF_SSRT.err);if(e)Q('エラー '+s,e,'');};
 const N=(...a)=>V(a=>a.map(TN),a),M=(...a)=>V(a=>a.map(MX),a),L=(...a)=>V(a=>a.map(EL),a);
 // 元の値
 await sel('BV125');const g0=await V(()=>[TN('4K7'),LS('4I6','4M6'),SUM()]);console.log('BV125',JSON.stringify(g0));Q('BV125: 麦畑のまま',[g0[0],g0[1][1]>0],['Grain',true]);
 await sel('BV129');const g1=await V(()=>[TN('4K7'),TN('4J6'),LS('4I6','4M6')]);Q('BV129 SSR2: 麦畑は開豁地・妨害なし',g1,['Open Ground','Open Ground',[false,0]]);
 await V(()=>mfTxtPop('ssr'));await T();Q('SSR の小窓に印',await V(()=>(document.body.innerText.match(/地形は地図に反映/g)||[]).length),1);await p.screenshot({path:OUT+'0.png'});await V(()=>mfTxtPop('ssr'));
 await sel('BV125');Q('シナリオを変えると元に戻る',await V(()=>SUM()),g0[2]);
 await sel('BV3');Q('BV3 SSR5: 盤 8 は石造',await N('8AA6','8H3'),['Stone Building','Stone Building, 1 Level']);Q('BV3: 2 ヘクスの木造建物は瓦礫(階なし)',[await N('23J3','23K4','20B1','23M5','20V7'),await M('23J3')],[['Wooden Rubble','Wooden Rubble','Wooden Rubble','Stone Building, 1 Level','MultipleWooden'],[0]]);
 await sel('BV4');Q('BV4 SSR2: 1 ヘクスの木造だけ瓦礫',await N('20X4','20BB8','20B1','1C7'),['Wooden Rubble','MultipleWooden','MultipleWooden','Wooden Rubble']);
 await sel('BV9');Q('BV9 SSR3: 20H3 に Level 3',await M('20H3','20G3'),[3,2]);Q('BV9 SSR1: 石橋 8Y2-Y4',[await N('8Y2','8Y3','8Y4','8Z3'),await L('8Y3','8Z3')],[['Single Hex Stone Bridge','Single Hex Stone Bridge','Single Hex Stone Bridge','Water'],[0,-1]]);
 const mv=await V(()=>{const f=(a,b)=>{var x=HX(a),y=HX(b);try{return !!losHexsideRoadType?1:0;}catch(e){return null;}};const rd=(a,b)=>{var x=HX(a),y=HX(b),p=losHexCenterPx(x.c,x.r),q=losHexCenterPx(y.c,y.r),n=0;for(var i=0;i<=20;i++){var c=losTerrainCodeAt(x.b,Math.round(p.x+(q.x-p.x)*i/20)+3,Math.round(p.y+(q.y-p.y)*i/20));if(c===65||c===66)n++;}return n;};return [rd('8Y1','8Y2')>16,rd('8Y2','8Y3')>17,rd('8Y4','8Y5')>17];});Q('橋の上に道路が続く',mv,[true,true,true]);
 await p.screenshot({path:OUT+'1.png'});
 await sel('BV10');Q('BV10 SSR2: 橋は 23BB5 だけ',await N('23X3','23P7','23H4','23BB5'),['Water','Water','Water','Single Hex Stone Bridge']);Q('BV10: 20H3 の建物だけ Level 2',await M('20H3','20G3','20M7','23Y7','23S9','23M5'),[2,2,1,1,1,1]);
 await sel('BV124');Q('BV124 SSR2: 丘は林(レベル 0)',[await N('3E3','3I7','3DD2','3Q3','3F2'),await L('3E3','3I7','3DD2')],[['Woods','Woods','Woods','Open Ground','Woods'],[0,0,0]]);Q('林で LOS が通らない',(await V(()=>LS('3B3','3J3')))[0],true);await p.screenshot({path:OUT+'2.png'});
 await sel('BV126');Q('BV126 SSR2: 複数ヘクスは 2 階建て、1 ヘクスは平屋',await M('1X4','1M5','1F5','1C7'),[1,1,1,0]);
 await sel('BV127');Q('BV127 SSR2: 木造・レベル 3 なし',[await N('3N2','3O5'),await V(()=>{var m=0;LOS_BOARD_DATA['2'].elevation.forEach(x=>m=Math.max(m,x));return m;})],[['Wooden Building','Wooden Building'],2]);
 await sel('BV130');Q('BV130 SSR1: 木造の平屋',[await N('3N2','3R6'),await M('3N2','3L4','4P6')],[['Wooden Building','Wooden Building'],[0,0,0]]);
 await sel('BV134');Q('BV134 SSR2: 4P6 は石造・林をなくす',[(await N('4P6'))[0],await V(()=>['5W9','5X8','5Z8'].map(n=>!/Woods/.test(TN(n))))],['Stone Building, 1 Level',[true,true,true]]);
 await sel('BV135');Q('BV135 SSR2: 林は石造の瓦礫',await N('20V5','20AA9','23S3'),['Stone Rubble','Stone Rubble','Stone Rubble']);Q('BV135: 生垣は石壁',await V(()=>['20','21','23'].map(b=>{var d=LOS_BOARD_DATA[b].terrain,h=0,w=0;d.forEach(c=>{if(c===73)h++;if(c===72)w++;});return h===0&&w>0;})),[true,true,true]);Q('BV135 SSR3: 運河の北の複数ヘクスは 1½、南はそのまま',await M('20H3','23Y7','20Z7'),[1,2,2]);await p.screenshot({path:OUT+'3.png'});
 await sel('BV136');Q('BV136 SSR2: 547 は林・534 はレベル 0・ほかの丘はそのまま',[await N('3E3','3I7'),await L('3E3','3I7','3W6','3DD2')],[['Woods','Open Ground'],[0,0,2,2]]);await p.screenshot({path:OUT+'4.png'});
 console.log('橋の直し',JSON.stringify(await V(()=>MF_SSRT.fix)));Q('盤 23 の橋の中心は橋',[await V(async()=>{await losLoadBoard('23');return MF_SSRT.fix['23'];})],[['H4','X3','BB5','P7']]);
 // 麦畑(B15.1 の例 3Z4)・墓地(B18.1 の例 21L5)
 await sel('BV127');Q('B15.1: 3Z4 は麦畑',await N('3Z4','3BB4','4I8'),['Grain','Grain','Grain']);await sel('BV9');Q('B18.1: 21L5 は墓地',await N('21L5','21K6'),['Graveyard','Graveyard']);
 // 盤 3・4 の勝利条件(前の版と同じ数)
 for(const [s,n] of [['BV124',6],['BV128',30],['BV133',5],['BV136',5],['BV134',3],['ASLD',19]]){await sel(s);Q('目標の数 '+s,await V(()=>MF_VC.tg().length),n);}
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})();
