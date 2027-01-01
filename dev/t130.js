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
 const H='22L2',SC='BV6';p.on('console',m=>{const t=m.text();if(/^zn|^sx|^ub|^rcs|^mixv|Error/.test(t))console.log('C>',t.slice(0,300));});



 const los=(a,b,fa,fb)=>V(([a,b,fa,fb])=>{var x=HX(a),y=HX(b),p=losColRowToGlobalCanon(x.bd,x.col,x.row),q=losColRowToGlobalCanon(y.bd,y.col,y.row),r=losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason,S_LOS.grainSeason,fa||fb?{floorA:fa,floorB:fb,soloFl:true}:undefined);return r.blocked?'X':r.hindranceDrm||0;},[a,b,fa||0,fb||0]);
 const lvl=g=>V(g=>MF_FL.of(nmSideList('f').concat(nmSideList('e')).filter(e=>e.grp===g)[0]),g),px=()=>V(()=>{var n=0;['5','23','8','20','22'].forEach(b=>{var d=LOS_BOARD_DATA[b];if(d)for(var i=0;i<d.terrain.length;i+=1)n=(n*31+d.terrain[i]+d.elevation[i]*7)%1000003;});return n;});

 let g,g2,r;
 const L0=()=>V(()=>{try{mfMvDrop();}catch(e){}nmSideList('f').splice(0);nmSideList('e').splice(0);S.rlD=null;Draw();});
 const set=(g,x)=>V(([g,x])=>{nmGeList(g).items.forEach(q=>Object.assign(q,x));nmStSave(g);},[g,x]);
 const rows=async()=>{await T(700);for(let i=0;i<60;i++){await V(()=>MF_RL.run());if(!await V(()=>MF_RL.busy()))break;await T(300);}await T(900);return V(()=>MF_RL.rows().map(r=>[losHexNameFromColRow(r.h.col,r.h.row),r.st,r.t,r.why]));};
 const BR={broken:true,dm:true};
 await sel('BV6','rtph');
 // 1) 統制の敵に隣接・行ける所あり
 g=await G('GER',S1,'22L2',BR);g2=await G('SOV',E1,'22M2');r=await rows();console.log('a',JSON.stringify(r));await shot('01');
 await V(()=>mfRlOpen());await T(1500);await shot('02');await V(()=>mfRyClose());
 // 2) 隠蔽の敵だけ
 await set(g2,{conc:true});r=await rows();console.log('conc',JSON.stringify(r));Q('隠蔽の敵: 必要なし',r.filter(x=>x[1]!=='may').length,0);
 await set(g2,{conc:false});
 // 3) 壊乱 → 必ず降伏
 await set(g,{disr:true});r=await rows();console.log('dis',JSON.stringify(r));Q('壊乱: 降伏',r[0]&&r[0][1],'sur');
 // 4) 狂乱の敵だけ → 降伏せず潰走
 await set(g2,{berserk:true});r=await rows();console.log('bsk',JSON.stringify(r));Q('敵が狂乱だけ: 降伏しない',r.length&&r[0][1]!=='sur',true);await set(g2,{berserk:false});await set(g,{disr:false});
 // 5) PIN
 await set(g,{pinned:true});r=await rows();Q('PIN で隣接: 除去',[r[0][1],/A10.53/.test(r[0][3])],['elim',true]);await set(g,{pinned:false});
 // 6) 囲む
 const nb=await V(()=>{var h=HX('22L2');return ASLFULL_RT_API&&losMoveNeighborsColRow(h.col,h.row).filter(Boolean).map(n=>'22'+losHexNameFromColRow(n.col,n.row));});console.log(nb.join());
 for(const x of nb)if(x!=='22M2')await G('SOV',E1,x);r=await rows();console.log('囲む',JSON.stringify(r));Q('逃げ道なし: 降伏',r[0][1],'sur');
 await V(()=>mfRlOpen());r=await rows();await shot('03');const n0=await V(()=>nmSideList(nmSuSide('GER')).filter(e=>e.grp).length);await V(()=>mfRlSur(0));await T(900);await shot('04');
 console.log(await V(()=>JSON.stringify(Object.values(MF_VC.st().p).map(r=>[r.s,r.l,r.k,r._g]))));await V(()=>{var b=[...document.querySelectorAll('#mfPw button')].filter(b=>/受け入れる/.test(b.textContent))[0];b&&b.click();});await T(600);
 Q('捕虜になり、地図から消える',await V(()=>[Object.values(MF_VC.st().p).map(r=>r.s),nmSideList(nmSuSide('GER')).filter(e=>e.grp&&(nmGeList(e.grp).items||[]).length).length]),[['pris'],0]);r=await rows();Q('一覧から消える',r.length,0);
 // 7) No Quarter
 await L0();await V(()=>{MF_VC.setV('nq:GER',1);});g=await G('GER',S1,'22L2',BR);for(const x of nb)await G('SOV',E1,x);r=await rows();console.log('NQ',JSON.stringify(r));Q('No Quarter: 除去',[r[0][1],/No Quarter/.test(r[0][3])],['elim',true]);
 await V(()=>mfRlOpen());await rows();await V(()=>mfRlEl(0));await T(500);Q('除去した',await V(()=>nmSideList(nmSuSide('GER')).filter(e=>e.grp&&(nmGeList(e.grp).items||[]).length).length),0);await V(()=>{mfRyClose();MF_VC.setV('nq:GER',0);});
 // 8) 阻止・匍匐だけ
 await L0();g=await G('GER',S1,'22L2',BR);await G('SOV',E1,'22M2');const o=await rows();
 // 9) 潰走して、もう一度は潰走できない
 if(o[0]&&o[0][1]==='must'){await V(()=>mfRlGo(0));await T(1200);console.log(await V(()=>JSON.stringify([MF_RT.s().on,MF_RT.R().dests.map(d=>[ASLFULL_RT_API.name(d.to),d.inter.length])])));
  await V(()=>{var d=MF_RT.R().dests.filter(d=>!d.inter.length)[0];MF_RT_TAP(d.to.bd,d.to.col,d.to.row,d.to.lv);});await T(500);await V(()=>mfRtCommit());await T(900);console.log(await V(()=>JSON.stringify(S.rlD)));
  const at=await V(()=>{var e=nmSideList(nmSuSide('GER')).filter(e=>e.grp)[0];return e.boardId+losHexNameFromColRow(e.col,e.row);});console.log('着いた',at);r=await rows();Q('潰走のあとは出ない',r.length,0);
  const n2=await V(a=>{var h=HX(a);return losMoveNeighborsColRow(h.col,h.row).filter(Boolean).map(n=>h.bd+losHexNameFromColRow(n.col,n.row))[0];},at);await G('SOV',E1,n2);r=await rows();console.log(JSON.stringify(r));Q('潰走を終えて隣接: 除去',r[0]&&r[0][1],'elim');
  await V(()=>{S.turn.phase='aph';Draw();});await T(1500);await V(()=>MF_RL.run());Q('次のフェイズでも残る',await V(()=>[MF_RL.rows().length,(document.getElementById('mfRlC')||{}).textContent||'']),[1,'● 潰走・降伏 1']);await shot('05');await V(()=>{S.turn.phase='ccph';Draw();});await T(900);Q('CCPh で消える',await V(()=>!!document.getElementById('mfRlC')),false);}
 // 10) 速さ
 await sel('BV6','rtph');await L0();for(const x of ['22L2','22F5','22H6','22J4','22D4','22N5','22P3','22Q6'])await G('GER',S1,x,BR);for(const x of ['22M6','22G2','22K7','22R2'])await G('SOV',E1,x);const t0=Date.now();r=await rows();console.log('速さ',Date.now()-t0,r.length,JSON.stringify(r).slice(0,900));await V(()=>mfRlOpen());await rows();await shot('06');await V(()=>mfRyClose());
 // ---- 橋の上の瓦礫
 const kk=x=>V(x=>{var h=HX(x);return h.bd+':'+h.col+':'+h.row;},x);
 await sel('ASLG','pfph');const K=await kk('5EE2');const s0=await V(k=>{var b=MF_BR.at({boardId:'5',col:+k.split(':')[1],row:+k.split(':')[2]});return JSON.stringify([b.w,b.sd,b.px.length]);},K),l0=[await los('5FF2','5DD2',0,0),await los('5EE2','5DD2',-1,0)],px0=await px();
 const lu=await V(()=>{var o=[];return o;});
 await V(k=>mfRubSet(k,'s'),K);await T(500);Q('瓦礫が乗る(br)',await V(k=>[S_LOS.rubHex[k].br,losHexTerrainInfoGlobal({boardId:k.split(':')[0],col:+k.split(':')[1],row:+k.split(':')[2]}).name],K),[1,'Stone Rubble']);await V(()=>{window.SSTV='zz'+(window.SSTV||'');});Q('橋の表は作り直しても同じ',await V(k=>{var b=MF_BR.at({boardId:'5',col:+k.split(':')[1],row:+k.split(':')[2]});return b&&JSON.stringify([b.w,b.sd,b.px.length]);},K),s0);
 const l1=[await los('5FF2','5DD2',0,0),await los('5EE2','5DD2',-1,0)];console.log('LOS',JSON.stringify([l0,l1]));Q('橋の下からの LOS は変わらない',l1[1],l0[1]);Q('画素が戻る',await px(),px0);Q('瓦礫の記録が戻る',await V(k=>!!S_LOS.rubHex[k],K),true);
 const ne=await V(()=>{var h=HX('5EE2'),o=[],_r=S_LOS.rubHex;S_LOS.rubHex={};losMoveNeighborsColRow(h.col,h.row).forEach(n=>{if(n){var q={boardId:'5',col:n.col,row:n.row};o.push([losHexNameFromColRow(n.col,n.row),!!losRoadHexsideType({boardId:'5',col:h.col,row:h.row},q)]);}});S_LOS.rubHex=_r;return o;});console.log(JSON.stringify(ne));const rd='5'+ne.filter(x=>x[1])[0][0];
 await V(()=>{S.turn.phase='mph';});g=await G('GER',S1,rd);await go('GER',g);await tap(rd);await tap('5EE2');console.log('道路から',await rt(),await err());r=await V(()=>S_LOS.route.hexes.slice(-1)[0]);Q('橋の上の瓦礫に入る MF',[r.cost,r.brU||0],[3,0]);await shot('07');await V(()=>mfMvDrop());
 await L0();g=await G('GER',S1,'5FF2');await go('GER',g);await tap('5FF2');await tap('5EE2');console.log('橋の下へ',await rt(),await err());Q('橋の下の MF は変わらない',await V(()=>{var h=S_LOS.route.hexes.slice(-1)[0];return h.brU;}),1);await V(()=>mfMvDrop());
 await L0();await V(()=>{S.turn.phase='pfph';});await G('SOV',E1,'5EE2');await G('GER',S1,rd);await AB(rd,'5EE2');r=await tem();console.log('TEM',JSON.stringify(r));Q('TEM は石造瓦礫',r[0],3);await shot('08');
 // 瓦礫に覆われた道路(B3.43)
 {const rr=await V(async()=>{await btEnsureGraph();var o=null;BTG.nodes.some(N=>{var A={boardId:String(N.b),col:N.c,row:N.r};if(A.boardId!=='5'||/Bridge|Build/.test(losHexTerrainInfoGlobal(A).name))return false;var L=losMoveNeighborsColRow(N.c,N.r).filter(Boolean).filter(n=>losRoadHexsideType(A,{boardId:'5',col:n.col,row:n.row})&&!/Bridge|Build/.test(losHexTerrainInfoGlobal({boardId:'5',col:n.col,row:n.row}).name));if(L.length>1){o=[L[0],{col:N.c,row:N.r},L[1]];return true;}return false;});return o&&o.map(h=>'5'+losHexNameFromColRow(h.col,h.row));}).catch(e=>e.message);console.log('道',JSON.stringify(rr));if(Array.isArray(rr)){
 const k2=await kk(rr[1]),mv=async()=>{await L0();await V(()=>{S.turn.phase='mph';});const q=await G('GER',S1,rr[0]);await go('GER',q);for(const x of rr)await tap(x);const c=await rt();await V(()=>mfMvDrop());return c.slice(1);};Q('道路',await mv(),[1,1]);await V(k=>mfRubSet(k,'w'),k2);const c=await mv();console.log(JSON.stringify(c));Q('瓦礫の道路に入る',c[0],3);
 const ds=await V(([k,a,b])=>{mfMnSet(k,'tb+',0);return 0;},[k2,rr[0],rr[2]]).catch(()=>0);await V(k=>{S_LOS.tbHexes={};S_LOS.tbHexes[k]=[[0,1],[2,3],[4,5]];},k2);const c2=await mv();console.log('TB',JSON.stringify(c2));Q('TB があれば道路',c2[0],1);await V(k=>{S_LOS.tbHexes={};mfRubSet(k,'');},k2);}}
 // 落ちる瓦礫: 上の歩兵・下の歩兵・装甲車両
 await L0();await V(()=>mfRubSet(HX('5EE2').bd+':'+HX('5EE2').col+':'+HX('5EE2').row,''));g=await G('SOV',E1,'5EE2');g2=await G('SOV',E1,'5EE2');await V(g=>{var e=nmSideList('f').concat(nmSideList('e')).filter(x=>x.grp===g)[0];MF_FL.put(e,-1);},g2);
 Q('除去する物: 橋の上も下も',await V(k=>[MF_RUBVIC(k,0,1).filter(x=>x.die).length,MF_RUBVIC(k,0,0).length],K),[2,1]);
 // 橋が壊れると瓦礫もなくなる
 await V(k=>{mfRubSet(k,'s');mfBrKill(k,1);},K);Q('橋が壊れると瓦礫も消える',await V(k=>!!(S_LOS.rubHex||{})[k],K),false);await V(k=>mfBrKill(k,0),K);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
