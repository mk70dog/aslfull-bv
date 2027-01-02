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

 const D=()=>V(()=>(document.getElementById('mfSx')||{}).innerText||''),Lq=()=>V(()=>MF_SW.l().map(q=>({id:q.id,h:q.b+losHexNameFromColRow(q.c,q.r),lost:q.lost||0,em:MF_SW.em(q),drm:q.drm,dr:q.dr,out:q.out||0,n:q.E.length,go:!!q.go,o:q.o})));
 const ok0=()=>V(()=>{[...document.querySelectorAll('button')].filter(b=>b.innerText.trim()==='OK').forEach(b=>b.click());});
 const turn=(h,ph,c)=>V(([h,ph,c])=>{S.turn={cur:c||1,half:h,phase:ph,ended:false};saveState();Draw();},[h,ph,c]);
 const mhN=(bd)=>V(bd=>{var o=[];for(var c=0;c<33;c++)for(var r=0;r<11;r++){var n;try{n=losHexNameFromColRow(c,r);}catch(e){continue;}var x=btNodeOfT(bd,c,r);if(x&&MF_SEWH.at(bd,c,r))o.push(n+':'+MF_SEWH.at(bd,c,r));}return o;},bd);
 await V(()=>{window.btNodeOfT=(b,c,r)=>BTG.byKey[b+':'+c+':'+r]!=null;});

 const gos=async(nat,g)=>{await V(([nat,g])=>{var sd=nmSuSide(nat),e=nmSideList(sd).filter(x=>x.grp===g)[0];MF_SWGO(null,sd,e);},[nat,g]);await T(500);};
 const bar=()=>V(()=>document.body.innerText.replace(/\n+/g,'|'));
 const tt=n=>V(n=>{var q=MF_SW.l().filter(q=>q.go)[0],h=HX(n);mfSw('to',q.id,BTG.byKey[h.bd+':'+h.col+':'+h.row]);},n);
 const DC=(g)=>V(g=>{var I=nmGeList(g).items.filter(x=>x.kind==='mmc');nmSuDcAdd(g,I[0].pid);nmStSave(g);saveState();return (S.savedGroups[S.scen.sel][g]||{}).dc;},g);
 await sel('BV4','mph');await V(async()=>{await btEnsureGraph();});
 let hf=0;g=await G('SOV',[['mmc','6-2-8[E]']],'1AA5');for(const h of [0,1]){await turn(h,'mph');const x=await V(g=>{var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];return MF_SWROW(e,nmSuSide('SOV'))[3];},g);if(x)hf=h;}await turn(hf,'mph');
 const both=async(su,gu,dcS,dcG,sx)=>{await turn(hf,'mph');await L0();await V(()=>{S_LOS.swr={};S_LOS.rubHex={};});g=await G('SOV',su,'1AA5');if(dcS)console.log('DC',JSON.stringify(await DC(g)));if(sx)await set(g,sx);await gos('SOV',g);await V(()=>{mfSw('d',1);mfSw('decl','');});await T(300);
  const pr=await V(()=>{var q=MF_SW.l().filter(q=>q.go)[0],d=MF_SW.dest(q),o=null;d.forEach(i=>BTG.nodes.forEach((N,j)=>{var M=BTG.nodes[i];if(!o&&j!==i&&String(N.b)==='1'&&String(M.b)==='1'&&MF_SEWH.at(N.b,N.c,N.r)&&btDist(i,j)===1&&!/Rubble/.test(N.terr||''))o=[M.b+losHexNameFromColRow(M.c,M.r),N.b+losHexNameFromColRow(N.c,N.r)];}));return o;});
  await tt(pr[0]);g2=await G('GER',gu,pr[1]);if(dcG)await DC(g2);
  await V(([g,b])=>{var sd=nmSuSide('GER'),L=nmSideList(sd),e=L.filter(x=>x.grp===g)[0],q0=MF_SW.l()[0];L.splice(L.indexOf(e),1);nmGeList(g).items.forEach(x=>x.conc=true);nmStSave(g);e.st={};S_LOS.swr.wG={id:'wG',sc:q0.sc,nat:'GER',v:1,b:String(e.boardId),c:e.col,r:e.row,E:[e],o:'x',dr:6,drm:[],sz:{n:1,s:0}};saveState();Draw();},[g2,pr[1]]);return pr;};
 const sid=()=>V(()=>MF_SW.l().filter(q=>q.nat==='SOV').map(q=>q.id)[0]);
 // --- 隣どうしの射撃
 let P=await both([['mmc','6-2-8[E]']],[['mmc','4-6-7[1]']]);console.log('隣の組',P);let s=await sid();await V(s=>{mfSw('d',6);mfSw('em',s);},s);Q('隣の下水道に敵 +1',(await Lq())[0].drm.some(d=>d[0]===1&&/隣の下水道/.test(d[1])),true);
 await V(()=>mfSw('open'));Q('MPh は撃てない',/の下を撃つ/.test(await D()),false);await turn(hf,'dfph');await V(()=>mfSw('open'));await T(300);r=await D();Q('DFPh: 独軍だけが撃てる',(r.match(/の下を撃つ/g)||[]).length,1);await shot('01');
 const ij=()=>bar();
 await V(s=>mfSw('fa','wG',s),s);await T(1500);await ok0();await V(()=>mfIjStep2());await T(900);r=await ij();console.log((r.match(/FP [\d.]+ →[^|]*\|[^|]*\|[^|]*\|/)||[])[0],(r.match(/隣の下水道の目標[^|]*/)||[])[0]);Q('4-6-7: PBF ×2・隠蔽 ½ = 4、−2',/FP 4 → 4列\s*DRM -2/.test(r),true);Q('LOS',await V(()=>[S_LOS.result.blocked,S_LOS.result.range]),[false,1]);await shot('02');
 await V(()=>mfIjClose());await T(3500);Q('両方とも下水道へ戻る',(await Lq()).map(q=>[q.out,q.n]),[[0,1],[0,1]]);
 await turn(hf,'afph');await V(()=>mfSw('open'));await T(300);Q('AFPh: ソ連軍だけ',(await D()).split('の下を撃つ').length,2);await V(s=>mfSw('fa',s,'wG'),s);await T(1500);await ok0();await V(()=>mfIjStep2());await T(900);r=await ij();console.log((r.match(/FP [\d.]+ →[^|]*\|[^|]*\|[^|]*\|/)||[])[0]);Q('AFPh ½',/FP \d+(\.\d)? → \d列\s*DRM -2/.test(r),true);
 // 目標が混乱したら除去
 await V(g=>{nmGeList(g).items[0].broken=true;nmStSave(g);},g2);await V(()=>mfIjClose());await T(3500);Q('混乱した目標は除去(B8.45)',(await Lq()).map(q=>q.n),[1]);
 // --- 突撃と白兵戦
 P=await both([['mmc','6-2-8[E]'],['mmc','6-2-8[E]']],[['mmc','4-6-7[1]']]);s=await sid();await V(s=>{mfSw('d',6);mfSw('em',s);},s);await turn(hf,'aph');await V(()=>mfSw('open'));await T(300);r=await D();Q('突撃のボタン',/の下へ突撃/.test(r),true);await shot('03');await V(s=>mfSw('adv',s,'wG'),s);await T(1500);r=await bar();Q('白兵戦が開く',/白兵戦: ソ連 → 独軍|白兵戦: ソ連/.test(r),true);console.log((r.match(/白兵戦: [^|]*\|[^|]*\|[^|]*/)||[])[0]);Q('同じヘクス',(await Lq()).map(q=>q.h),[P[1],P[1]]);await shot('04');
 await V(()=>mfRyClose());await T(3500);Q('終わると下水道へ',(await Lq()).map(q=>[q.out,q.n]),[[0,1],[0,1]]);await turn(hf,'ccph');await V(()=>mfSw('open'));await T(300);Q('CCPh にもう一度開ける',/もう一度開く/.test(await D()),true);
 await turn(1-hf,'mph');await turn(hf,'mph',2);await V(s=>{mfSw('d',1);mfSw('dr',s);},s);r=await V(()=>{var q=MF_SW.l().filter(q=>q.go)[0];return MF_SW.dest(q).length;});Q('次の MPh に動ける',r>0,true);
 // --- PIN が混ざる突撃
 P=await both([['mmc','6-2-8[E]'],['mmc','6-2-8[E]']],[['mmc','4-6-7[1]']]);s=await sid();await V(g=>{nmGeList(g).items[0].pinned=true;nmStSave(g);},g);await turn(hf,'aph');await V(s=>mfSw('adv',s,'wG'),s);await T(1200);await V(()=>mfRyClose());await T(3500);r=(await Lq()).map(q=>[q.h===P[1]?'敵':'元',q.n]);console.log(JSON.stringify(r));Q('PIN は残り、ほかが進む',r.filter(x=>x[0]==='元').length+'/'+r.filter(x=>x[0]==='敵').length,'1/2');
 await turn(1-hf,'rph');await T(300);Q('RPh に PIN が取れる',await V(()=>MF_SW.l().every(q=>q.E.every(e=>nmGeList(e.grp).items.every(x=>!x.pinned)))),true);
 // --- 爆薬
 P=await both([['mmc','6-2-8[E]']],[['mmc','4-6-7[1]']],1,1);s=await sid();await turn(hf,'dfph');await V(()=>mfSw('open'));await T(300);Q('爆薬のボタン',/爆薬を投げる/.test(await D()),true);await V(s=>mfSw('dca','wG',s),s);await T(900);r=await bar();console.log((r.match(/15 FP[^|]*|30 FP　TEM[^|]*\|[^|]*/)||[])[0]);Q('15FP・−2+2 = 0',/15 FP　TEM 0　DRM 0/.test(r),true);await shot('05');
 await V(()=>mfDcDr('dr',2));await T(300);r=await bar();Q('瓦礫の dr が出る',/下水道が瓦礫になるか/.test(r),true);await V(()=>mfSwRb('t',+(document.body.innerHTML.match(/mfSwRb\('t',(\d+)/)||[0,0])[1],1));await T(500);r=await bar();Q('瓦礫: 全部除去',/下水道が瓦礫になった: 中の部隊・SW は全部除去/.test(r),true);await shot('06');await V(()=>mfRyClose());await T(3500);Q('目標が消えた',(await Lq()).map(q=>q.h),[P[1]]);
 await turn(hf,'mph',2);g=await G('SOV',[['mmc','6-2-8[E]']],'1AA5');Q('瓦礫の下水道へは入れない',await V(g=>{var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];return MF_SWROW(e,nmSuSide('SOV')).slice(2);},g),['下の下水道が瓦礫(B8.5)',null]);await V(()=>mfSw('close'));await shot('07');
 // --- 真上から爆薬
 P=await both([['mmc','6-2-8[E]']],[['mmc','4-6-7[1]']]);await V(()=>{delete S_LOS.swr.wG;});s=await sid();g2=await G('GER',[['mmc','4-6-7[1]'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]']],P[0]);await DC(g2);await V(s=>{mfSw('d',6);mfSw('em',s);},s);Q('発見',(await Lq())[0].em,'dis');await turn(hf,'dfph');await V(s=>mfSw('dcu',s),s);await T(900);r=await bar();console.log((r.match(/\d\d FP　TEM[^|]*\|[^|]*/)||[])[0]);Q('真上から 30FP・TEM 0・DRM 0',/30 FP　TEM 0　DRM 0/.test(r),true);await V(()=>mfDcDr('dr',7));await V(()=>mfDcDr('dr2',7));await T(300);await shot('08');await V(()=>mfRyClose());await T(3000);
 // --- BV5 弾薬不足
 await sel('BV5','pfph');await V(async()=>{await btEnsureGraph();});await V(()=>{S_LOS.swr={};});
 for(const x of ['20H1','20H3','20H5','20H7','20H9','1H1','1H3','1H5','1H7','1H9'])await G('GER',[['mmc','4-6-7[1]']],x);
 const near=await V(()=>{var G0=x=>MF_SP5.why(HX(x),0),o={};BTG.nodes.forEach(N=>{var n=N.b+losHexNameFromColRow(N.c,N.r);if(String(N.b)==='20'){var w=G0(n);if(w&&!o.a&&/^20[JK]/.test(n))o.a=n;if(!w&&!o.b&&/^20[FE]/.test(n))o.b=n;}});return o;});console.log('孤立・通常',JSON.stringify(near));
 await V(()=>{ASLFULL_AMMO_SET('rel');S.sxr={sc:'BV5',r:{boat:1,rel:1},at:1};});
 const ga=await GS('SOV',[['mmc','5-2-7[1]']],['lmg26_so'],'20J5').catch(e=>null)||await G('SOV',[['mmc','5-2-7[1]']],'20J5');const gb=await GS('SOV',[['mmc','5-2-7[1]']],['lmg26_so'],'20I4').catch(e=>null);
 console.log(await V(([a,b])=>JSON.stringify([MF_SP5.why(HX('20J5'),0),MF_SP5.why(HX('20I4'),0),nmGeList(a).sw,nmGeList(b).sw,SWT.filter(s=>/lmg/.test(s.id)).map(s=>s.id+':'+s.b).join()]),[ga,gb]));
 // 計算の部分だけ: 2 組の射撃グループを作って B# を見る
 const mx=await V(()=>{var h1=HX('20J5'),p=losColRowToGlobalCanon(h1.bd,h1.col,h1.row);S_LOS.pxA={x:p.x,y:p.y};var h2=HX('20E5'),p2=losColRowToGlobalCanon(h2.bd,h2.col,h2.row);S_LOS.fg=[{x:p2.x,y:p2.y,boardId:h2.bd,col:h2.col,row:h2.row}];var f=getFireState();f.swc={lmg26_so:2};f.grps=[Object.assign({},f.grps[0],{sw:['lmg26_so_0']}),Object.assign({},f.grps[0],{sw:['lmg26_so_1'],mfHx:{bd:'20',col:HX('20E5').col,row:HX('20E5').row,lv:0}})];f.grps.forEach(g=>{g.pickerItems=[{pid:1,nat:'SOV',kind:'mmc',label:'5-2-7[1]'}];});return [MF_SP5.grp(f.grps[0]),MF_SP5.grp(f.grps[1]),exSW().map(s=>[s.uid,s.b,!!s.ammoShort]),aslSwB0('lmg26_so_0').cap,aslSwB0('lmg26_so_1').cap];});console.log(JSON.stringify(mx));Q('孤立した側の SW だけ B# −1',[mx[0]!==mx[1],mx[2][0][1]-mx[2][1][1],mx[3]!==mx[4]],[true,mx[0]?-1:1,true]);
 // --- 原 DR 12 の交代(BV8 の独軍)
 await sel('BV8','pfph');const two=await V(async()=>{await btEnsureGraph();var nb=null,o=null;BTG.nodes.forEach((N,i)=>{if(o||N.terr!=='Open Ground')return;BTG.nodes.forEach((M,j)=>{if(o||M.terr!=='Open Ground'||btDist(i,j)!==1)return;o=[N.b+losHexNameFromColRow(N.c,N.r),M.b+losHexNameFromColRow(M.c,M.r)];});});return o;});console.log(two);
 const gl=await V(()=>scenarioMmcListForNat('GER').map(u=>u.lbl+(u.ei?'*':'')).join());console.log('BV8 独',gl);
 const shoot=async(units,x)=>{await sel('BV8','pfph');g=await G('GER',units,two[0],x);g2=await G('SOV',[['mmc','4-4-7[1]']],two[1]);for(const h of [0,1]){await turn(h,'pfph');}await AB(two[0],two[1]);await V(()=>{mfIjDie('rd',6);mfIjDie('wd',6);});await T(700);return bar();};
 const gi=()=>V(g=>nmGeList(g).items.map(x=>[x.label,!!x.broken]),g);
 r=await shoot([['mmc','4-6-7[1]'],['mmc','4-6-7[1]']]);Q('12: 交代の行',/弾薬不足: 原 DR 12/.test(r),true);await shot('09');await V(()=>mfUr(0));await T(500);r=await bar();Q('1 個だけ 4-4-7 に',await gi(),[['4-4-7[2]',false],['4-6-7[1]',false]]);Q('結果は残る',/弾薬不足の交代/.test(r),true);
 const low=await V(()=>{var L=Object.keys(ELR_MAP.GER);return ['4-3-6[C]'].filter(x=>!ELR_MAP.GER[x]);});r=await shoot([['mmc','4-3-6[C]']]);await V(()=>mfUr(0));await T(400);Q('これ以上下がらない: 混乱',await gi(),[['4-3-6[C]',true]]);
 const ei=await V(()=>UNITS.GER.mmc.filter(u=>u.ei&&!u.hs&&!u.crew).map(u=>u.lbl));console.log('下線',ei.join());if(ei[0]){r=await shoot([['mmc',ei[0]]]);await V(()=>mfUr(0));await T(400);r=await gi();console.log(JSON.stringify(r));Q('下線: HS 2 個',r.length,2);}
 await sel('BV6','pfph');
 console.log('結果 OK',ok,'NG',ng,'ERR',E.length,E.slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
