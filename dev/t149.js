// v639 sample-ui104 遅れた進入・突撃での進入・砲と要塞の HIP
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||500),shot=async n=>{await T(3000);await V(()=>document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove()));await p.screenshot({path:OUT+n+'.png'});};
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
 const go=(nat,g)=>V(([nat,g])=>{var sd=nmSuSide(nat),e=nmSideList(sd).filter(x=>x.grp===g)[0];MF_RM.h={bd:String(e.boardId),bi:0,col:e.col,row:e.row,x:1,y:1};mfRmClose();mfMvStart(sd,e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route=null;Draw();},[nat,g]);
 const S1=[['mmc','4-6-7[1]']],E1=[['mmc','4-5-8[E]']],entx=(hex,v)=>V(([hex,v])=>{var h=HX(hex);mfEnSet(h.bd+':'+h.col+':'+h.row,v);},[hex,v]),ab=g=>V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return [losHexNameFromColRow(e.col,e.row),e.st.abvEnt?'上':'中'];},g),up=(g,v)=>V(([g,v])=>mfEnSt(g,v),[g,v]),clr=()=>V(()=>{S_LOS.entHexes={};S_LOS.entCap={};});
 const tem=()=>V(()=>[S.fire.tem||0,S.fire.temId]);

 const rout=async(g)=>{await V(a=>{nmGeList(a).items.forEach(x=>{x.broken=true;x.dm=true;});nmStSave(a);var e=nmSideList(nmSuSide('GER')).filter(x=>x.grp===a)[0];MF_RM.u=[{sd:nmSuSide('GER'),eh:e}];MF_RM.h={bd:String(e.boardId),col:e.col,row:e.row};mfUj('rout',0);},g);await T(1200);},R=()=>V(()=>{var R=MF_RT.s().R,N=ASLFULL_RT_API.name;return R&&{must:R.must,expo:R.expo,d:R.dests.map(d=>[d.path.map(h=>N(h)+(h.en?'*':'')).join('>'),d.mf,d.inter.length]),c:R.crawl.map(d=>N(d.to))};});


 const mu=(g,a)=>V(([g,a])=>{var L=nmSideList('f').concat(nmSideList('e')),e=L.filter(x=>x.grp===g)[0],sd=nmSideList('f').includes(e)?'f':'e';MF_RM.u=[{sd:sd,eh:e}];MF_RM.h={bd:String(e.boardId),bi:0,col:e.col,row:e.row,x:1,y:1};if(a)mfUj(a,0);},[g,a]),cr=(g,k)=>V(([g,k])=>mfCrSt(g,k),[g,k]),cs=g=>V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];return [losHexNameFromColRow(e.col,e.row),MF_CR.of(e)];},g);
 const H='22L2',SC='BV6';p.on('console',m=>{const t=m.text();if(/^nt|^zn|^sx|^ub|^rcs|^mixv|Error/.test(t))console.log('C>',t.slice(0,300));});



 const los=(a,b,fa,fb)=>V(([a,b,fa,fb])=>{var x=HX(a),y=HX(b),p=losColRowToGlobalCanon(x.bd,x.col,x.row),q=losColRowToGlobalCanon(y.bd,y.col,y.row),r=losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason,fa||fb?{floorA:fa,floorB:fb,soloFl:true}:undefined);return r.blocked?'X':r.hindranceDrm||0;},[a,b,fa||0,fb||0]);
 const lvl=g=>V(g=>MF_FL.of(nmSideList('f').concat(nmSideList('e')).filter(e=>e.grp===g)[0]),g),px=()=>V(()=>{var n=0;['5','23','8','20','22'].forEach(b=>{var d=LOS_BOARD_DATA[b];if(d)for(var i=0;i<d.terrain.length;i+=1)n=(n*31+d.terrain[i]+d.elevation[i]*7)%1000003;});return n;});

 let g,g2,r;
 const L0=()=>V(()=>{try{mfMvDrop();}catch(e){}nmSideList('f').splice(0);nmSideList('e').splice(0);S.rlD=null;Draw();});
 const set=(g,x)=>V(([g,x])=>{nmGeList(g).items.forEach(q=>Object.assign(q,x));nmStSave(g);},[g,x]);
 const rows=async()=>{await T(700);for(let i=0;i<60;i++){await V(()=>MF_RL.run());if(!await V(()=>MF_RL.busy()))break;await T(300);}await T(900);return V(()=>MF_RL.rows().map(r=>[losHexNameFromColRow(r.h.col,r.h.row),r.st,r.t,r.why]));};
 const BR={broken:true,dm:true};

 const D=()=>V(()=>(document.getElementById('mfSx')||{}).innerText||''),Lq=()=>V(()=>MF_SW.l().map(q=>({id:q.id,h:q.b+losHexNameFromColRow(q.c,q.r),lost:q.lost||0,em:MF_SW.em(q),drm:q.drm,dr:q.dr,out:q.out||0,n:q.E.length,go:!!q.go,o:q.o})));
 const ok0=()=>V(()=>{[...document.querySelectorAll('button')].filter(b=>b.innerText.trim()==='OK').forEach(b=>b.click());});
 const turn=(h,ph,c)=>V(([h,ph,c])=>{S.turn={cur:c||1,half:h,phase:ph,ended:false};saveState();Draw();},[h,ph,c]);
 const mhN=(bd)=>V(bd=>{var o=[];for(var c=0;c<33;c++)for(var r=0;r<11;r++){var n;try{n=losHexNameFromColRow(c,r);}catch(e){continue;}var x=btNodeOfT(bd,c,r);if(x&&MF_SEWH.at(bd,c,r))o.push(n+':'+MF_SEWH.at(bd,c,r));}return o;},bd);
 await V(()=>{window.btNodeOfT=(b,c,r)=>BTG.byKey[b+':'+c+':'+r]!=null;});

 const bar=()=>V(()=>document.body.innerText.replace(/\n+/g,'|'));
 await sel('ASLH','pfph');await V(async()=>{await btEnsureGraph();});await L0();await V(()=>{S_LOS.nt=null;});
 Q('札',await V(()=>{Draw();return (document.getElementById('mfNtC')||{}).textContent;}),'夜 NVR 6');
 // 開けた所で 6 ヘクス・8 ヘクスの LOS
 const P=await V(()=>{var N=BTG.nodes.filter(n=>n.terr==='Open Ground'&&String(n.b)==='4'||n.terr==='Open Ground'&&String(n.b)==='2'),o={};MF_NT.s().nvr=9;for(var a of N){var A=losColRowToGlobalCanon(a.b,a.c,a.r);for(var b of N){var B=losColRowToGlobalCanon(b.b,b.c,b.r),d=MF_NT.dist(A,B);if(d!==4&&d!==8)continue;var r=losCheckLOSGlobal(A.x,A.y,B.x,B.y,S_LOS.orchardSeason,S_LOS.grainSeason);if(r.blocked||r.hindranceDrm||r.range!==d)continue;(o[a.b+losHexNameFromColRow(a.c,a.r)]=o[a.b+losHexNameFromColRow(a.c,a.r)]||{})['d'+d]=b.b+losHexNameFromColRow(b.c,b.r);}}MF_NT.s().nvr=6;return Object.keys(o).filter(k=>o[k].d4&&o[k].d8).map(k=>[k,o[k].d4,o[k].d8])[0];});console.log('A・4・8',P);
 const [A,N4,F8]=P,L9=(a,b)=>V(([a,b])=>{var x=HX(a),y=HX(b),p=losColRowToGlobalCanon(x.bd,x.col,x.row),q=losColRowToGlobalCanon(y.bd,y.col,y.row),r=losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason);return r.blocked?r.blockingTerrain:'OK';},[a,b]);
 Q('4 は見える・8 は NVR の外',[await L9(A,N4),/NVR 6 の外/.test(await L9(A,F8))],['OK',true]);
 // 射撃
 let hf=0;g=await G('SOV',[['mmc','4-4-7[1]']],A);g2=await G('GER',[['mmc','4-6-7[1]']],N4);for(const h of [0,1]){await turn(h,'pfph');if(await V(()=>nmSuSide(Object.keys(curScen().f).filter(n=>n==='SOV')[0])===nmSuSide('SOV')&&true))break;}
 await turn(1,'pfph',2);await AB(A,N4);r=await bar();console.log((r.match(/FP [\d.]+ →[^|]*\|[^|]*\|[^|]*/)||[])[0],(r.match(/夜\(NVR[^|]*/)||[])[0]);Q('LV +1',/夜\(NVR 6\): LV \+1/.test(r)&&/DRM \+1/.test(r),true);await shot('01');
 await V(()=>{mfIjDie('rd',3);mfIjDie('wd',4);});await T(500);Q('Gunflash',await V(a=>{var h=HX(a);return [!!MF_NT.s().gf[h.bd+':'+h.col+':'+h.row],MF_NT.s().ga];},A),[true,1]);await V(()=>mfIjClose());
 Q('8 ヘクス先からも Gunflash は見える',[await L9(F8,A),/外/.test(await L9(A,F8))],['OK',true]);
 const g3=await G('GER',[['mmc','4-6-7[1]']],F8);await AB(F8,A);r=await bar();console.log((r.match(/FP [\d.]+ →[^|]*\|[^|]*/)||[])[0]);Q('隠蔽と同じ ½',/隠蔽\/HIP ×½/.test(r)&&/NVR の外の Gunflash/.test(r),true);await shot('02');await V(()=>mfIjClose());
 // LV が付かない地形
 const W=await V(A=>{var h=HX(A),a=losColRowToGlobalCanon(h.bd,h.col,h.row),o=null;BTG.nodes.forEach(n=>{if(o||!/Woods/.test(n.terr||''))return;var b=losColRowToGlobalCanon(n.b,n.c,n.r),d=MF_NT.dist(a,b);if(d<2||d>6)return;var r=losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason);if(!r.blocked&&!r.hindranceDrm)o=n.b+losHexNameFromColRow(n.c,n.r);});return o;},A);console.log('林',W);if(W){await G('GER',[['mmc','4-6-7[1]']],W);await AB(A,W);r=await bar();console.log((r.match(/夜\(NVR[^|]*/)||[])[0]);Q('林の目標は LV なし',/LV \+1 なし/.test(r)&&/DRM \+1/.test(r),true);await V(()=>mfIjClose());}
 // フェイズで外れる
 await turn(1,'rtph',2);await T(300);Q('AFPh の後に Gunflash が外れる',await V(()=>Object.keys(MF_NT.s().gf).length),0);
 // 照明弾
 await L0();g=await G('SOV',[['smc','9-1'],['mmc','4-4-7[1]']],A);await G('GER',[['mmc','4-6-7[1]']],N4);await V(()=>{var n=MF_NT.s();n.f=0;n.ga=0;n.st=[];});for(const h of [0,1]){await turn(h,'pfph',2);if(await V(()=>MF_NT.us().some(u=>/9-1/.test(u.lbl)))){hf=h;break;}}
 console.log(JSON.stringify(await V(()=>MF_NT.us().map(u=>[u.lbl,u.w]))));await V(()=>{var i=MF_NT.us().findIndex(u=>/9-1/.test(u.lbl));mfNt('open');mfNt('u',i);mfNt('use',4);});await T(300);Q('指揮官 4 で撃てる',await V(()=>MF_NT.q().ok),true);await shot('03');
 await V(()=>mfNt('m',2));await T(700);await shot('04');await tap(N4);await T(400);Q('置き始めは目標',await V(()=>MF_NT.px(MF_NT.q().c0)),N4);await V(()=>mfNt('pl',1,2));await T(500);const fall=await V(()=>{var n=MF_NT.s();return [n.st.length,n.f,MF_NT.dist(n.st[0],MF_NT.q().c0)];});Q('白 2 の半分 = 1 ヘクスずれる',fall,[1,1,1]);await V(()=>mfNt('close'));await T(300);await shot('05');
 Q('敵のヘクスが照明',await V(n=>{var h=HX(n);return MF_NT.lit({boardId:h.bd,col:h.col,row:h.row});},N4),true);Q('もう一度は撃てない',await V(()=>MF_NT.us().filter(u=>!u.w).length),0);Q('照明の中からは外が見えない',/照明の中から/.test(await L9(N4,A))||await V(n=>{var h=HX(n);return MF_NT.lit({boardId:h.bd,col:h.col,row:h.row});},A),true);
 await turn(hf?0:1,'rph',hf?3:2);await T(400);Q('次のターンに消える',await V(()=>MF_NT.s().st.length),0);
 // NVR
 await T(1000);await shot('06');await V(()=>mfNt('wc',6,2));await T(400);Q('6・2 で −1',[await V(()=>MF_NT.s().nvr),await V(()=>ASLFULL_NIGHT_NVR())],[5,5]);await V(()=>{mfNt('adj',1);mfNt('close');});
 // 潰走
 await L0();await turn(hf,'rtph',2);g=await G('GER',[['mmc','4-6-7[1]']],A,BR);await G('SOV',[['mmc','4-4-7[1]']],N4);
 const routN=async g=>{await V(a=>{var sd=nmSuSide('GER'),e=nmSideList(sd).filter(x=>x.grp===a)[0];MF_RM.u=[{sd:sd,eh:e}];MF_RM.h={bd:String(e.boardId),col:e.col,row:e.row};mfUj('rout',0);},g);await T(1500);return V(()=>{var R=MF_RT.s().R;return R&&{n:R.night,must:R.must,d:R.dests.length,c:R.crawl.map(c=>[c.path.length,ASLFULL_RT_API.name(c.to)])};});};
 r=await routN(g);console.log(JSON.stringify(r));Q('匍匐だけ・1 ヘクス',[r.n,r.must,r.d,r.c.length>0,r.c.every(c=>c[0]===2)],[true,false,0,true,true]);Q('既知の敵へ近づかない',await V(([A,N])=>{var a=HX(A),n=HX(N),p=losColRowToGlobalCanon(n.bd,n.col,n.row),d0=MF_NT.dist(p,losColRowToGlobalCanon(a.bd,a.col,a.row));return MF_RT.s().R.crawl.every(c=>MF_NT.dist(p,losColRowToGlobalCanon(c.to.bd,c.to.col,c.to.row))>=d0);},[A,N4]),true);await shot('07');await V(()=>{try{mfRtEnd();}catch(e){}});
 r=await rows();console.log(JSON.stringify(r));Q('一覧: してよいだけ',r.map(x=>x[1]),['may']);
 // 回復
 await turn(hf,'rph',3);await L0();g=await G('GER',[['mmc','4-6-7[1]'],['smc','9-1']],A);await V(g=>{var x=nmGeList(g).items[0];x.broken=true;x.dm=true;nmStSave(g);Draw();},g);await V(g=>{var sd=nmSuSide('GER'),e=nmSideList(sd).filter(x=>x.grp===g)[0];MF_RM.u=[{sd:sd,eh:e}];MF_RM.h={bd:String(e.boardId),col:e.col,row:e.row};mfUj('rally',0);},g);await T(800);
 const ryN=async d=>V(d=>{var u=MF_RY.g().units.filter(u=>u.kind==='mmc')[0];mfRyDr(u.pid,d);var z=MF_RY.g().units.filter(x=>x.pid===u.pid)[0];return JSON.stringify([z.res,z.dm,z.brk]);},d);console.log('ry',await ryN(7));await T(500);r=await bar();console.log((r.match(/夜: 原 DR[^|]*/)||[])[0]);Q('原 DR 7 ≤ 混乱士気で DM が外れる',/DM が外れた/.test(r),true);await shot('08');await V(()=>mfRyClose());
 // 隠蔽
 Q('移動で隠蔽を失わない',await V(n=>{var h=HX(n);return MF_NTD({bd:h.bd,col:h.col,row:h.row,lv:0});},A),true);
 // 昼のシナリオは変わらない
 await sel('BV6','pfph');Q('昼は札なし・LV なし',[await V(()=>!!document.getElementById('mfNtC')),await V(()=>aslLvHind(5)),await V(()=>MF_NTFG())],[false,0,false]);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
