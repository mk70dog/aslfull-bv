// v628 sample-ui93 スタック超過(A5.11・A5.12・A5.131・D2.14)、CH の無作為(C3.74)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500),shot=async n=>{await T(3000);await p.screenshot({path:OUT+n+'.png'});};
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');
  window.HX=n=>{var m=/^(\d+)([A-Z]+\d+)$/.exec(n),c=losHexNameToColRow(m[2]);return {bd:m[1],col:c.col,row:c.row,lv:0};};});
 const sel=async(s,ph)=>{await V(async([s,ph])=>{try{mfRyClose();mfMcClose();mfIjClose();}catch(e){}SSEL(s);await new Promise(r=>setTimeout(r,1300));document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));['f','e'].forEach(s=>nmSideList(s).splice(0));if(S.savedGroups)S.savedGroups[S.scen.sel]={};S.turn={cur:1,half:0,phase:ph||'mph',ended:false};S.oba=null;Draw();},[s,ph]);await T(300);};
 const G=(nat,L,hex,x)=>V(([nat,L,hex,x])=>{var h=HX(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:h.bd,col:h.col,row:h.row,st:{},grp:s};if(h.lv)MF_FL.put(e,h.lv);nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,hex,x]);
 const VH=(n,id,hex,x)=>V(([n,id,hex,x])=>{var h=HX(hex);nmSideList(nmSuSide(n)).push(Object.assign({boardId:h.bd,col:h.col,row:h.row,veh:id,gun:null,tca:null,facing:0,grp:null,ce:false,st:{}},x||{}));Draw();},[n,id,hex,x]);
 const tap=hex=>V(hex=>{var h=HX(hex),g=losColRowToGlobalCanon(h.bd,h.col,h.row),L=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,L);var el=document.querySelector('[onclick*="LosMapClick"]'),r=el.getBoundingClientRect();S_LOS._routeLastTapKey=null;LosMapClick({currentTarget:el,clientX:r.left+d.x/L.totalW*r.width,clientY:r.top+d.y/L.totalH*r.height,preventDefault(){},stopPropagation(){}});},hex).then(()=>T(300));
 const rt=()=>V(()=>S_LOS.route&&S_LOS.route.hexes.map(h=>h.cost)),err=()=>V(()=>S_LOS.routeError||'');
 const GS=(nat,L,sw,hex,x)=>V(([nat,L,sw,hex,x])=>{var h=HX(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);var g=nmGeActive(s)||nmGeSaved(s);g.sw=sw.map(u=>u+'_1');g.swOwner={};g.sw.forEach(u=>g.swOwner[u]=g.pickerItems[0].pid);nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:h.bd,col:h.col,row:h.row,st:{},grp:s};nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,sw,hex,x]);
 const AB=(a,c)=>V(async([a,c])=>{var f=x=>{var h=HX(x);return losColRowToGlobalCanon(h.bd,h.col,h.row);},A=f(a),B=f(c);try{mfIjClose()}catch(e){}S_LOS.pxA={x:A.x,y:A.y};S_LOS.pxB={x:B.x,y:B.y};LosRunPixel();await new Promise(r=>setTimeout(r,600));mfIjOpen();mfIjStep2();await new Promise(r=>setTimeout(r,500));},[a,c]);
 const SH=()=>V(()=>[...document.querySelectorAll('[onclick*=mfIjSh]')].map(b=>(b.getAttribute('onclick').match(/mfIjSh\((.*?)\)/)||[])[1].replace(/'/g,''))),sh=(k,id)=>V(([k,id])=>mfIjSh(k,id),[k,id]).then(()=>T(400)),die=(w,r,x)=>V(([w,r,x])=>{mfIjDie2(w,'r',r);mfIjDie2(w,'w',x);},[w,r,x]).then(()=>T(300)),txt=re=>V(re=>(document.body.innerText.replace(/\n/g,' ').match(new RegExp(re))||[''])[0],re);
 const tk=L=>V(L=>{var r=(L?S.latw:S.gun).ift_result;return r&&[r.tkNum,r.afv&&r.afv.result];},L),th=L=>V(L=>{var t=(L?S.latw:S.gun).th_result;return t&&[t.thNum,!!t.hit,!!t.isCH];},L),toast=()=>V(()=>{var t=document.getElementById('toast')||document.querySelector('.toast');return window.__t||'';});
 await V(()=>{var o=btToast;window.btToast=btToast=function(x){window.__t=x;return o.apply(this,arguments);};});
 await V(()=>{window.__X=0;var o=gunTotalDRM;window.gunTotalDRM=function(){return o.apply(this,arguments)+window.__X;};});
 const fix=(fv)=>V(v=>{window.__X=0;var b=gunTotalDRM(),t=gunTH(gunData(),S.gun.range,false,S.gun.tgtType==='area',S.gun.tgtType);window.__X=v+t-2-b;return [t,b];},fv);
 const st=L=>V(L=>{var G=L?S.latw:S.gun,t=G.th_result;return t&&[t.subP||'',!!t.hit,!!t.isCH,t.hit?(MF_HDL(G)?'T':'H'):''];},L),sub=v=>V(v=>mfHiSub(v),v).then(()=>T(300));
 const TK=async(x)=>{await sel('BV134','pfph');await VH('SOV','afv_t34m43_sov','5T5',{facing:3});await VH('GER','afv_pz4h_ge','5T7',Object.assign({facing:0},x||{}));await AB('5T5','5T7');await sh('ma','afv_t34m43_sov');};
 const S4=[['mmc','4-6-7[1]'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]']],R4=S4.map(()=>['mmc','4-5-8[E]']);
 const F0=()=>V(()=>[S.fire.ovrAtkAdd+fireOvrAuto(S.fire),S.fire.ovrTgt]);
 // --- 数え方
 await sel('BV134','pfph');await G('GER',S4,'5T7');await VH('GER','afv_pz4h_ge','5T7');await VH('GER','afv_pz4h_ge','5T7');
 Q('4 個分隊 → 1、車両 2 台 → 1',await V(()=>{var h=HX('5T7'),s=nmSuSide('GER');return [MF_OSTT.p(h,s),MF_OSTT.v(h,s)];}),[1,1]);
 Q('数え方',await V(()=>{var u=(k,l)=>({kind:k,lbl:l,nat:'GER'}),r=(n,k,l)=>Array.from({length:n},()=>u(k,l)),H=UNITS.GER.mmc.find(x=>x.hs).lbl;return [MF_OSTT.fru(r(2,'mmc',H)),MF_OSTT.fru(r(1,'mmc',H),1),MF_OSTT.fru(r(4,'smc','8-1')),MF_OSTT.fru(r(5,'smc','8-1'))];}),[1,1,0,0.5]);
 // --- 射撃
 await sel('BV134','pfph');await G('SOV',R4,'5T5');await G('GER',S4,'5T7');await AB('5T5','5T7');await sh('inf','');await T(400);console.log(JSON.stringify(await SH()),JSON.stringify(await F0()));
 Q('射撃: 撃つ側 +1、目標 −1',await F0(),[1,1]);await shot('01');
 await V(()=>mfIjFx('ovrT',-1));await T(300);Q('手で目標を 0 に',(await F0())[1],0);
 await sel('BV134','mph');await G('SOV',R4,'5T5');await G('GER',S4,'5T7');await AB('5T5','5T7');await sh('inf','');Q('MPh の動いていない目標は 0(A5.13)',await V(()=>{var a=MF_OSX('t'),e=nmSideList(nmSuSide('GER'))[0],o=S.turn.phase;S.turn.phase='dfph';var b=MF_OSX('t');S.turn.phase=o;return [a,b];}),[0,1]);
 // --- 残留火力
 const rz=()=>V(()=>{mfIjRs('rfp',4);mfIjRs('tem',['open',0]);mfIjRs('rd',3);mfIjRs('wd',4);return S.resid.res&&S.resid.res.drm;});
 await V(()=>{S.resid=null;MF_OSX.o=1;var e=nmSideList(nmSuSide('GER'))[0];window.__w=wlMovT=e;}).catch(()=>{});const z0=await rz();await V(()=>{S.turn.phase='dfph';S.resid.res=null;});const z1=await V(()=>{mfIjRs('rd',3);mfIjRs('wd',4);return [MF_OSR(S.resid),S.resid.res&&S.resid.res.drm];});await V(()=>{S.turn.phase='mph';});console.log(z0,JSON.stringify(z1));Q('残留火力: 動いていない → 0、対象なら −1',[z0,z1],[0,[1,-1]]);
 await V(()=>{S.resid=null;});await sel('BV134','mph');await G('SOV',R4,'5T5');await G('GER',S4.slice(0,1),'5T7');await AB('5T5','5T7');await sh('inf','');await T(500);const R1=await V(()=>{var f=getFireState();f.rd=6;f.wd=5;try{FJUDGE();}catch(e){return String(e);}var g=getFireState();return g.res&&g.res.res;});console.log(JSON.stringify(R1));Q('撃つ側 +1 で残留 FP 1 列減(A8.26)',R1&&R1.plusDRM,1);
 // --- 砲
 const GN=async(n)=>{await sel('BV134','pfph');await V(()=>{window.__X=0;});await VH('SOV','afv_t34m43_sov','5T5',{facing:3});await G('GER',S4.slice(0,n),'5T7');await AB('5T5','5T7');await sh('ma','afv_t34m43_sov');};
 await GN(3);const d3=await V(()=>gunTotalDRM());await GN(4);const d4=await V(()=>gunTotalDRM());Q('砲: 3 個 → 4 個で TH −1',d4-d3,-1);await shot('02');
 await V(()=>{window.__X=-6;});await die('th',3,4);Q('命中の後の IFT には入れない',await V(()=>S.gun.th_result.hit),true);await die('ift',3,4);
 await GN(4);const d5=await V(()=>gunTotalDRM());await VH('SOV','afv_t34m43_sov','5T5',{facing:3});await AB('5T5','5T7');await sh('ma','afv_t34m43_sov');Q('同じ',d5,d4);Q('撃つ側の車両 2 台 → TH +1',await V(()=>gunTotalDRM())-d4,1);
 // --- 車両目標には目標側の −1 なし
 await sel('BV134','pfph');await VH('SOV','afv_t34m43_sov','5T5',{facing:3});await VH('GER','afv_pz4h_ge','5T7',{facing:0});await G('GER',S4,'5T7');await AB('5T5','5T7');await sh('ma','afv_t34m43_sov');Q('車両目標: 目標の人員の超過は入らない',await V(()=>[S.gun.tgtType,MF_OSG(S.gun.drm,S.gun.tgtType!=='ve')]),['ve',0]);
 // --- CH の無作為
 const CH=async()=>{await GN(3);await fix(-1);await die('th',1,1);await sub(1);};const O=()=>V(()=>{var G=window.MF_ORG;return G&&JSON.parse(JSON.stringify(G));});
await CH();await die('ift',3,4);await T(300);let o=await O();console.log('砲 CH',JSON.stringify(o));Q('CH の組とふつうの組',[!!o.cx,!!o.x,o.cx&&o.cx.c,o.cx&&o.cx.d2,o.cx&&o.cx.s],[true,true,1,1,1]);Q('ふつうの列は CH の列より低い',o.cx.k<o.ci&&o.cn===o.cx.k,true);const n0=await V(()=>[S.gun.th_result.thNum,S.gun.ift_result.dr]);Q('TH# と IFT の DR',[o.cx.n,o.cx.r],[n0[0],n0[1]]);
 await GN(3);await fix(-1);await die('th',2,2);await T(200);const s1=await V(()=>[S.gun.th_result.hit,S.gun.th_result.isCH,S.gun.th_result.modDr]);console.log(JSON.stringify(s1));if(s1[0]){await die('ift',3,4);await T(300);o=await O();console.log('砲',JSON.stringify(o));Q('命中の値',(o.cx||o.x).m,s1[2]);}
 // FFMO 付きの砲
 await GN(1);await fix(-1);await V(()=>{mfIjGmv('ffmo');});await T(200);await die('th',1,2);await T(200);console.log('砲 th',JSON.stringify(await V(()=>[S.gun.drm.ffmo,S.gun.th_result])));if(await V(()=>S.gun.th_result&&S.gun.th_result.hit)){await die('ift',3,4);await T(300);o=await O();console.log('砲 FFMO',JSON.stringify(o));Q('FFMO −1 を送る',(o.cx||o.x).v,-1);}
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
