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
 const H='22L2';p.on('console',m=>{const t=m.text();if(/^zn|^sx|^ub|^rcs|^mixv|Error/.test(t))console.log('C>',t.slice(0,300));});



 const los=(a,b,fa,fb)=>V(([a,b,fa,fb])=>{var x=HX(a),y=HX(b),p=losColRowToGlobalCanon(x.bd,x.col,x.row),q=losColRowToGlobalCanon(y.bd,y.col,y.row),r=losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason,fa||fb?{floorA:fa,floorB:fb,soloFl:true}:undefined);return r.blocked?'X':r.hindranceDrm||0;},[a,b,fa||0,fb||0]);
 const lvl=g=>V(g=>MF_FL.of(nmSideList('f').concat(nmSideList('e')).filter(e=>e.grp===g)[0]),g),px=()=>V(()=>{var n=0;['5','23','8','20','22'].forEach(b=>{var d=LOS_BOARD_DATA[b];if(d)for(var i=0;i<d.terrain.length;i+=1)n=(n*31+d.terrain[i]+d.elevation[i]*7)%1000003;});return n;});

 let g,g2,r;
 const L0=()=>V(()=>{try{mfMvDrop();}catch(e){}nmSideList('f').splice(0);nmSideList('e').splice(0);S.rlD=null;Draw();});
 const set=(g,x)=>V(([g,x])=>{nmGeList(g).items.forEach(q=>Object.assign(q,x));nmStSave(g);},[g,x]);
 const rows=async()=>{await T(700);for(let i=0;i<60;i++){await V(()=>MF_RL.run());if(!await V(()=>MF_RL.busy()))break;await T(300);}await T(900);return V(()=>MF_RL.rows().map(r=>[losHexNameFromColRow(r.h.col,r.h.row),r.st,r.t,r.why]));};
 const BR={broken:true,dm:true};

 const bar=()=>V(()=>(document.getElementById('mfMvBar')||{}).innerText||''),pan=()=>V(()=>(document.getElementById('mfSmG')||{}).innerText||'');
 // 煙幕手榴弾: 建物の階
 const bl=async sc=>{await sel(sc,'mph');return V(async()=>{await btEnsureGraph();var o=[];BTG.nodes.forEach(N=>{var h={bd:String(N.b),col:N.c,row:N.r,lv:0};if(MF_FL.max(h)>=1&&MF_FL.stair(h)===true)o.push(h.bd+losHexNameFromColRow(h.col,h.row));});return o;});};
 let SC2,BL,NT,LB;for(SC2 of ['BV126','BV3','BV7','BV5','BV8','BV130','ASLG','ASLA']){BL=await bl(SC2).catch(()=>[]);const N=await V(()=>Object.keys(curScen().f));const sq=await V(N=>N.map(n=>[n,(scenarioMmcListForNat(n)||[]).filter(u=>u.smk>0&&!u.hs).map(u=>u.lbl)[0]]),N);console.log(SC2,BL.length,BL.slice(0,4).join(),JSON.stringify(sq));const q=sq.filter(x=>x[1])[0];if(BL.length&&q){[NT,LB]=q;break;}}
 const U1=[['mmc',LB]];
 const b0=BL[0];g=await G(NT,U1,b0);await go(NT,g);await tap(b0);await T(300);console.log(await bar());Q('小窓にボタン',/煙幕手榴弾/.test(await bar()),true);await V(()=>mfSmG(1));console.log(await pan());await shot('01');
 await V(()=>mfSmG(0));await V(()=>mfMvDrop());
 // 原 6: 2 個の分隊と指揮官なら、振った分隊だけ残る
 await sel(SC2,'mph');const LD=await V(n=>{var l=(typeof scenarioLeaderListForNat==='function'?scenarioLeaderListForNat(n):[])||[];return l[0]&&(l[0].lbl||l[0]);},NT).catch(()=>null);g=await G(NT,[['mmc',LB],['mmc',LB]],b0);await go(NT,g);await tap(b0);await V(()=>{mfSmG(1);mfSmGS('u',1);mfSmGS('t',0);mfSmGD('d',6);});await shot('01');await V(()=>mfSmGX());await T(500);
 const s5=await V(n=>nmSideList(nmSuSide(n)).filter(e=>e.grp).map(e=>[nmGeList(e.grp).items.length,(e.st||{}).mv||0]),NT);console.log(JSON.stringify(s5),await V(()=>!!MF_MVA()));Q('1 個ずつに分かれ、移動は続く',[s5.length,s5.map(x=>x[0]).join(),await V(()=>!!MF_MVA())],[2,'1,1',true]);Q('残った分隊は移動済み',s5[1][1],1);
 console.log(await bar());Q('残りの分隊はまだ煙幕を試せる',/煙幕手榴弾/.test(await bar()),true);await shot('02');
 const nb=await V(b=>{var h=HX(b);return losMoveNeighborsColRow(h.col,h.row).filter(Boolean).map(n=>h.bd+losHexNameFromColRow(n.col,n.row));},b0);await tap(nb[0]);console.log(await rt(),await err());await V(()=>mfMvEnd());const ps=await V(n=>nmSideList(nmSuSide(n)).filter(e=>e.grp).map(e=>e.boardId+losHexNameFromColRow(e.col,e.row)),NT);console.log(ps.join());Q('片方だけ進んだ',[ps[1],ps[0]!==ps[1]],[b0,true]);
 // 放棄された車両は武装した敵ではない(潰走の一覧)
 const rw5=async()=>{await T(700);for(let i=0;i<60;i++){await V(()=>MF_RL.run());if(!await V(()=>MF_RL.busy()))break;await T(300);}await T(900);return V(()=>MF_RL.rows().map(r=>[r.st,r.why]));};
 await sel('BV6','rtph');g=await G('GER',[['mmc','4-6-7[1]']],'22L2',{broken:true,dm:true});await V(()=>{var h=HX('22M2');nmSideList(nmSuSide('SOV')).push({boardId:h.bd,col:h.col,row:h.row,veh:'afv_t3476_sov',gun:null,tca:null,facing:0,vid:'vx',grp:null,ce:false,st:{}});Draw();});r=await rw5();console.log(JSON.stringify(r));Q('動ける戦車に隣接: 潰走しなければならない',r[0]&&r[0][0],'must');
 await V(()=>{nmSideList(nmSuSide('SOV')).filter(e=>e.veh)[0].st.aband=1;Draw();});r=await rw5();console.log(JSON.stringify(r));Q('放棄された戦車なら必要なし',r.filter(x=>x[0]!=='may').length,0);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
