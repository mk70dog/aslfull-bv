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
 const H='22L2',SC='BV6';p.on('console',m=>{const t=m.text();if(/^fln|^nt|^nv|^zn|^sx|^ub|^rcs|^mixv|Error/.test(t))console.log('C>',t.slice(0,300));});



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


 const zm=async(h,n)=>{await V(async h=>{S_LOS.zoom=2;Draw();await new Promise(r=>setTimeout(r,500));var x=HX(h),g=losColRowToGlobalCanon(x.bd,x.col,x.row),L=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,L),el=document.querySelector('[onclick*="LosMapClick"]'),r=el.getBoundingClientRect(),w=document.getElementById('losScrollWrap');w.scrollLeft+=r.left+d.x/L.totalW*r.width-480;w.scrollTop+=r.top+d.y/L.totalH*r.height-400;},h);await T(600);await shot(n);};
 const OP=(a,b,R)=>V(([a,b,R])=>MF_FLN.opts(HX(a),HX(b),R).map(g=>{var n=x=>x.bd+losHexNameFromColRow(x.col,x.row);return {k:g.k,s:g.s,E:g.E.map(x=>n(x.h)),c:g.E.length?Object.entries(MF_FLN.cells(g,g.E[g.E.length-1].r,2)).map(([k,v])=>{var p=k.split(':');return p[0]+losHexNameFromColRow(+p[1],+p[2])+(p[3]?':'+p[3]:'')+'='+v;}).join(' '):''};}),[a,b,R]),FL=()=>V(()=>Object.values(S_LOS.fl||{}).map(l=>({id:l.id,H:l.H,hit:l.hit,e:l.e})));
 await sel('BV1','mph');await V(async()=>{await btEnsureGraph();});await L0();
 console.log('例 L8→K7',JSON.stringify(await OP('21L8','21K7',8)));
 console.log('例 L8→J6',JSON.stringify(await OP('21L8','21J6',8)));console.log('例 L8→K6',JSON.stringify(await OP('21L8','21K6',8)));
 const ex=await OP('21L8','21J6',8);Q('A9.22 の例(左)',ex.map(g=>g.c),['21K8=4 21K7=2 21J6=2']);const ex2=await OP('21L8','21K6',8);Q('A9.22 の例(右)',ex2.map(g=>g.c),['21L7=4 21K7=2 21K6=2']);
 // 実際の流れ: 判定 → 置く → 動く → 攻撃

 await sel('BV7','mph');await V(async()=>{await btEnsureGraph();});await L0();
 const FS=[['mmc','4-6-7[1]']];
 const half=await V(()=>{for(var h of [0,1]){S.turn.half=h;if(nmSuSide(MF_PW.phn())===nmSuSide('GER'))return h;}return 0;});await turn(half,'mph',2);
 const nv=(...a)=>V(a=>mfFln.apply(null,a),a).then(()=>T(400)),rs=()=>V(()=>{var r=S.resid;return r&&{fp:r.rfp,tem:r.temId+r.tem,h:r.flH||0,ffmo:r.ffmo,nam:r.ffnam,haz:!!r.haz,fl:r.fl&&r.fl.sn,drm:r.res&&r.res.drm,res:r.res&&r.res.ift.r};}),ij=()=>V(()=>(document.getElementById('mfIj2')||{}).innerText||''),barT=()=>V(()=>(document.getElementById('mfMvBar')||{}).innerText||'');
 const gM=await GS('SOV',[['mmc','4-4-7[1]']],['mmg410_so'],'21L8');g=await G('GER',FS,'21K6');
 await go('GER',g);await tap('21K6');await tap('21K7');console.log('rt',await rt(),await err());
 await AB('21L8','21K7');await V(()=>mfIjPh('dff'));await T(500);const inf=await V(()=>ASLFULL_FIRE.fireLaneInfo(getFireState()));console.log('info',JSON.stringify(inf));
 const uid=inf[0].uid;await V(u=>mfIjFxIn('lane',u,true),uid);await V(()=>{mfIjDie('rd',5);mfIjDie('wd',4);});await T(900);console.log((await ij()).replace(/\n+/g,'|').slice(0,1800));
 await shot('01');await nv('op',uid);await nv('g',0);await nv('e',4);await V(()=>{var e=[...document.querySelectorAll('#mfIj2 button')].filter(b=>/mfFln\('put'/.test(b.getAttribute('onclick')||''))[0];e&&e.scrollIntoView({block:'center'});});console.log((await ij()).replace(/\n+/g,'|').split('ROF なし。')[1]);await shot('02');await nv('put');console.log(JSON.stringify(await FL()));Q('置いた',Object.entries((await FL())[0].H).map(([k,v])=>k+'='+v).sort(),await V(()=>[['K8',4],['K7',2],['J6',2]].map(([n,v])=>{var h=HX('21'+n);return h.bd+':'+h.col+':'+h.row+'='+v;}).sort()));
 await V(()=>mfIjClose());await T(500);await zm('21K7','03');
 console.log('BAR',(await barT()).replace(/\n+/g,'|'));await nv('atk','A');console.log(JSON.stringify(await rs()));await shot('04');r=await rs();console.log('ter',await V(()=>S_LOS.route.hexes.map(h=>h.terrain).join()));Q('K7 の攻撃 2FP・FFMO・FFNAM',[r.fp,r.h,r.ffmo,r.nam],[2,0,true,true]);
 await V(()=>{mfIjRs('rd',3);mfIjRs('wd',4);});await T(500);console.log(JSON.stringify(await rs()));await V(()=>mfIjClose());await T(600);console.log('BAR2',(await barT()).replace(/\n+/g,'|'));Q('攻撃した印',/Fire Lane A: 攻撃した/.test(await barT()),true);
 // Snap Shot: K6→J6 の辺
 await V(()=>{try{mfMvDrop();}catch(e){}});await V(g=>{var L=nmSideList(nmSuSide('GER')),e=L.filter(x=>x.grp===g)[0],h=HX('21K6');e.col=h.col;e.row=h.row;e.st={};S_LOS.fl.A.hit={};Draw();},g);await go('GER',g);await tap('21K6');await tap('21J6');console.log('BAR3',(await barT()).replace(/\n+/g,'|'),await err());Q('攻撃と Snap Shot の両方',[/Fire Lane A 2FP の攻撃/.test(await barT()),/Snap Shot 2FP/.test(await barT())],[true,true]);
 await nv('atk','A',1);r=await rs();console.log(JSON.stringify(r));Q('Snap Shot は壁 TEM・FFMO なし',[r.fp,r.tem,r.ffmo,r.nam],[2,'wall2',false,false]);await shot('05');await V(()=>{mfIjRs('rd',6);mfIjRs('wd',5);});await T(500);r=await ij();Q('B11 で故障の知らせ',/故障/.test(r),true);await V(()=>mfIjClose());await T(1200);Q('故障で Fire Lane がなくなる',[(await FL()).length,await V(g=>{var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];return [(e.swMal||[]).length,(nmGeSaved(g).sw||[]).length];},gM)],[0,[1,0]]);

 // 続ける → なくなる時
 const LP=async(mk,a,b,o)=>V(([g,a,b,o])=>{var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];return MF_FLN.add(e,HX(a),HX(b),o);},[mk,a,b,o||{}]);
 const gN=await GS('SOV',[['mmc','4-4-7[1]']],['mmg410_so'],'21L8');
 Q('置き直し',!!(await LP(gN,'21L8','21K7')),true);await V(()=>{try{mfMvDrop();}catch(e){}});await set(gN,{pinned:true});await V(()=>Draw());await T(800);Q('PIN でなくなる',[(await FL()).length,/PIN/.test(await toast())],[0,true]);await set(gN,{pinned:false});
 await LP(gN,'21L8','21K7');await turn(half,'dfph',2);await T(500);Q('MPh の終わりでなくなる',(await FL()).length,0);await turn(half,'mph',2);
 await LP(gN,'21L8','21K7');const gE=await G('GER',FS,'21L8');await T(900);Q('敵が MG の所に入るとなくなる',(await FL()).length,0);await V(g=>{var L=nmSideList(nmSuSide('GER'));L.splice(L.findIndex(e=>e.grp===g),1);Draw();},gE);
 // 妨害: 残骸(硬い)と煙幕(柔らかい)
 await sel('ASLH','mph');await V(async()=>{await btEnsureGraph();});await L0();await V(()=>{S_LOS.nt=null;MF_NT.s().nvr=2;Draw();});await turn(await V(()=>{for(var h of [0,1]){S.turn.half=h;if(nmSuSide(MF_PW.phn())===nmSuSide('GER'))return h;}return 0;}),'mph',2);
 const open1=await V(()=>{var o=null;BTG.nodes.forEach(n=>{if(o||n.terr!=='Open Ground'||n.c<4||n.c>26)return;var h={bd:String(n.b),col:n.c,row:n.r,lv:0};MF_FLN.grains(h,5).forEach(G=>{if(o||G.k!=='g')return;if(G.Q.length===5&&G.Q.every(q=>q.h&&q.lv===0&&/Open/.test((BTG.nodes[BTG.byKey[q.h.bd+':'+q.h.col+':'+q.h.row]]||{}).terr||''))){var L=G.Q.map(q=>MF_FLN.los(h,q.h));if(L.every(l=>l&&l.ok&&!l.hard&&!l.soft))o=[h].concat(G.Q.map(q=>q.h)).map(x=>x.bd+losHexNameFromColRow(x.col,x.row));}});});return o;});console.log('開けた並び',JSON.stringify(open1));
 const lo=(a,b)=>V(([a,b])=>{var r=MF_FLN.los(HX(a),HX(b));return r&&[r.ok,r.hard,r.soft];},[a,b]),kk=h=>V(h=>{var x=HX(h);return x.bd+':'+x.col+':'+x.row;},h);
 await V(k=>{S_LOS.wreckHexes={[k]:1};Draw();},await kk(open1[2]));Q('残骸の向こう: 妨害 +1',await lo(open1[0],open1[4]),[true,1,0]);Q('残骸のヘクスには妨害なし(TEM)',await lo(open1[0],open1[2]),[true,0,0]);
 await V(k=>{S_LOS.fireWk={[k]:{n:1,t:null}};Draw();},await kk(open1[2]));console.log('燃える残骸',JSON.stringify(await lo(open1[0],open1[4])));r=await lo(open1[0],open1[4]);Q('燃える残骸: DRM なし・FFMO なし',[r[0],r[1],r[2]>=0],[true,0,true]);
 await V(k=>{S_LOS.wreckHexes={[k]:1};S_LOS.fireWk={};Draw();},await kk(open1[2]));
 await L0();const gA=await GS('SOV',[['mmc','4-4-7[1]']],['mmg410_so'],open1[0]);g=await G('GER',FS,open1[4]);await LP(gA,open1[0],open1[4],{r:5});await go('GER',g);await tap(open1[4]);await tap(open1[5]);r=(await FL())[0];console.log(JSON.stringify(r));Q('5 ヘクスに残る',Object.values(r.H),[4,2,2,2,2]);
 await nv('atk','A');r=await rs();console.log(JSON.stringify(r));Q('残骸 +1・FFMO なし・FFNAM',[r.fp,r.h,r.ffmo,r.nam],[2,1,false,true]);await V(()=>{mfIjRs('rd',3);mfIjRs('wd',4);});await T(400);Q('DRM = +1 −1',(await rs()).drm,0);await shot('06');await V(()=>mfIjClose());await T(400);
 await V(()=>mfMaGo());await T(700);console.log('CAP',(await barT()).replace(/\n+/g,'|').slice(0,160));Q('判定のあとも動く部隊の MF',/1\/4MF/.test(await barT()),true);
 // 煙幕だけ
 await V(()=>{S_LOS.wreckHexes={};Draw();});await V(h=>{var x=HX(h),c=losColRowToGlobalCanon(x.bd,x.col,x.row),i=losHexIdentityAtGlobal(Math.round(c.x),Math.round(c.y));S_LOS.smoke[i.id]={level:3,boardId:i.boardId,col:i.col,row:i.row};Draw();},open1[1]);Q('煙幕は DRM なし・FFMO だけなくす',await lo(open1[0],open1[4]),[true,0,3]);await V(()=>{S_LOS.smoke={};Draw();});
 await V(()=>{MF_NT.s().nvr=6;});
 // 同じヘクスの 2 スタック・2 丁目の対応
 await L0();const g1=await GS('SOV',[['mmc','4-4-7[1]']],['mmg410_so'],open1[0]);g2=await GS('SOV',[['mmc','4-4-7[1]']],['mmg410_so'],open1[0]);g=await G('GER',FS,open1[3]);await AB(open1[0],open1[3]);await V(()=>mfIjPh('dff'));await T(400);console.log('2丁',JSON.stringify(await V(()=>ASLFULL_FIRE.fireLaneInfo(getFireState()).map(x=>{var w=MF_FLN.sw(x.uid);return [x.uid,x.why,w.o&&w.o.e.grp,w.u];}))),g1,g2);
 r=await V(()=>ASLFULL_FIRE.fireLaneInfo(getFireState()).map(x=>MF_FLN.sw(x.uid).o.e.grp));Q('2 丁は別の編成',r.sort(),[g1,g2].sort());await V(()=>mfIjClose());
 // Hex Grain の外
 const off=await V(a=>{var h=HX(a),o=null;BTG.nodes.forEach(n=>{if(o||n.terr!=='Open Ground')return;var q={bd:String(n.b),col:n.c,row:n.r,lv:0},d=MF_NT.dist(MF_NT.c(h),MF_NT.c(q));if(d>2&&d<6&&!MF_FLN.opts(h,q,10).length&&(MF_FLN.los(h,q)||{}).ok&&losHexElevAt(q.bd,q.col,q.row)===losHexElevAt(h.bd,h.col,h.row))o=q.bd+losHexNameFromColRow(q.col,q.row);});return o;},open1[0]);console.log('外',off);await G('GER',FS,off);await AB(open1[0],off);await V(()=>mfIjPh('dff'));await T(400);Q('並びの外は宣言できない',await V(()=>/Hex Grain/.test((ASLFULL_FIRE.fireLaneInfo(getFireState())[0]||{}).why||'')),true);await shot('07');await V(()=>mfIjClose());

 // 夜: Bore Sight した Location(E1.71)
 await L0();await V(()=>{S_LOS.nt=null;MF_NT.s().f=1;S_LOS.fl={};});const gB=await GS('SOV',[['mmc','4-4-7[1]']],['mmg410_so'],open1[0],{conc:true});await turn(await V(()=>S.turn.half),'mph',3);await AB(open1[0],open1[5]);await V(()=>{mfIjClose();mfNt('open');});await T(500);await ok0();
 console.log('BS',JSON.stringify(await V(()=>MF_FLN.bs().map(q=>[q.u,q.w]))));await V(()=>{var e=[...document.querySelectorAll('button')].filter(b=>/mfFln\('bs'/.test(b.getAttribute('onclick')||''));window.__n=e.length;if(e[0])e[0].scrollIntoView();});Q('札にボタン',await V(()=>__n),1);await shot('08');
 await V(()=>{window.MF_FLND=[3,3];mfFln('bs',0,0);});await T(500);console.log(await toast());Q('ゾロ目は畏縮で置けない',[(await FL()).length,/畏縮/.test(await toast())],[0,true]);
 await turn(await V(()=>S.turn.half),'mph',4);await V(()=>{window.MF_FLND=[3,4];mfFln('bs',0,0);});await T(600);r=await FL();console.log(await toast());Q('Bore Sight の Fire Lane(NVR の外でも)',[r.length,Object.keys(r[0].H).length],[1,5]);
 await V(()=>mfNt('close'));await turn(await V(()=>S.turn.half),'mph',5);await G('GER',FS,open1[3]);await T(600);r=await V(()=>MF_FLN.bs().map(q=>q.w));Q('既知の敵が見えたら終わり',/既知の敵/.test(r[0]),true);
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
