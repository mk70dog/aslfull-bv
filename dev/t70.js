// v583 sample-ui48 建物の階: 記録・メニュー・移動の昇り降り・突撃・LOS・射撃・階段ごし・白兵戦/士気の Location・合流・隠蔽・残留火力・潰走
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));p.on('console',m=>{const t=m.text();if(/^(grpStack|flBar|fg |ma |con|onl|ujList|umEd)/.test(t))E.push('log '+t.slice(0,300));});let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||600),shot=n=>p.screenshot({path:OUT+n+'.png'});
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{MF_SSRT.off=1;localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV126');});await T(2500);
 await V(async()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));S.turn.phase='mph';
  window.E1=g=>['f','e'].map(s=>nmSideList(s)).flat().filter(x=>x.grp===g)[0];window.HN=n=>{var c=losHexNameToColRow(n);return {bd:'1',col:c.col,row:c.row};};});
 console.log(await V(()=>['X3','X4','X5','AA5','AA4','BB4','Z7','AA7','U3','Y8','DD7','DD3','W4'].map(n=>n+':'+MF_FL.max(HN(n))+'/'+MF_FL.stair(HN(n))).join(' ')));
 const G=(nat,L,hex,fl,x)=>V(([nat,L,hex,fl,x])=>{var h=HN(hex),s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);var e={boardId:S_LOS.boards[0].id,col:h.col,row:h.row,st:{},grp:s};MF_FL.put(e,fl);nmSideList(nmSuSide(nat)).push(e);saveState();Draw();return s;},[nat,L,hex,fl,x]);
 const loc=g=>V(g=>{var e=E1(g);return losHexNameFromColRow(e.col,e.row)+'/'+MF_FL.of(e);},g);
 const a=await G('GER',[['smc','9-1'],['mmc','4-6-7[1]']],'AA7',0),s=await G('SOV',[['mmc','4-4-7[1]']],'AA7',1);
 // メニュー
 const menu=g=>V(g=>{var e=E1(g);return MF_FL.row(nmSuSide(nmGeList(g).nat),e).replace(/<[^>]+>/g,'|').replace(/\|+/g,'|');},g);console.log(await menu(a));Q('メニューに階',/1階\|2階\|3階/.test(await menu(a)),true);Q('階段ごしに撃つ',/階段ごしに 2階を撃つ/.test(await menu(a)),true);
 // Location: 同じヘクスでも階が違えば白兵戦なし
 const uj=g=>V(g=>{var e=E1(g),sd=nmSuSide(nmGeList(g).nat);MF_RM.u=[{sd,eh:e}];return mfUjList(MF_RM.u[0],0).map(q=>q.t);},g);
 Q('階が違う: 白兵戦なし',(await uj(a)).some(t=>/白兵戦/.test(t)),false);await V(s=>{MF_FL.put(E1(s),0);},s);console.log('uj',await uj(a),await V(([a,s])=>[JSON.stringify(E1(a)),JSON.stringify(E1(s)),nmSuSide('GER'),nmSuSide('SOV')],[a,s]));Q('同じ階: 白兵戦あり',(await uj(a)).some(t=>/白兵戦/.test(t)),true);await V(s=>{MF_FL.put(E1(s),1);Draw();},s);
 await p.evaluate(()=>{});await V(()=>{var h=HN('AA7');var g=losColRowToGlobalCanon('1',h.col,h.row);});await T();await shot('sample-ui48-1');
 // 階段ごしの射撃 = PBF(TPBF でない)
 await V(a=>mfFlSt(a,1),a);await T();await shot('sample-ui48-2');await V(()=>mfIjStep2());await T(900);Q('A・B',await V(()=>document.querySelector('.ij2Sum')?[/距離 0/.test(document.querySelector('.ij2Sum').innerText),MF_FL.cur('A'),MF_FL.cur('B')]:document.body.innerText.match(/LOS が.{0,30}/)),[true,0,1]);console.log(await V(()=>document.querySelector('.ij2Sum')&&document.querySelector('.ij2Sum').innerText));Q('PBF(×2)',await V(()=>getFireState().grps[0].aslPbf),{b:'mf',stair:true,no:false});await shot('sample-ui48-3');
 await V(()=>{mfIjClose();S_LOS.pxA=S_LOS.pxB=null;Draw();});
 // 2 階違いは撃てない
 await V(s=>MF_FL.put(E1(s),2),s);Q('2 階違いは撃てない',await V(()=>[MF_FL.adj({bd:'1',...HN('AA7'),lv:0},{lv:2}),MF_FL.adj({...HN('AA7'),lv:1},{lv:2})]),[false,true]);
 // 移動: 昇る
 const start=g=>V(g=>{var e=E1(g);mfMvStart(nmSuSide(nmGeList(g).nat),e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:String(e.boardId),col:e.col,row:e.row,cost:0,moveCum:0,cum:0,terrain:'MultipleStone'}],totalCost:0};Draw();},g);
 await start(a);await T();Q('小窓に昇る',await V(()=>[...document.querySelectorAll('#mfMvBar .mvB')].map(b=>b.innerText.split('\n')[0]).filter(t=>/階へ/.test(t))),['▲ 2階へ昇る']);await V(()=>ASLFULL_ROUTE_STAIR(1));await T();Q('昇った',[await loc(a),await V(()=>MF_MVU())],['AA7/1',1]);await shot('sample-ui48-4');
 // 上の階から隣の同じ建物へ
 const tap=n=>V(n=>{var h=HN(n);var R=S_LOS.route,L=R.hexes[R.hexes.length-1];return ASLFULL_ROUTE_FLOOR_OK(L,{boardId:'1',col:h.col,row:h.row},L.floor||0);},n);console.log('隣',await tap('Z7'),'/',await tap('Z6'),'/',await tap('BB6'));
 await V(()=>mfMvUndo1());await T();Q('戻す',await loc(a),'AA7/0');await V(()=>ASLFULL_ROUTE_STAIR(1));await T();await V(()=>mfMvCancel());Q('取り消す',await loc(a),'AA7/0');await start(a);await V(()=>ASLFULL_ROUTE_STAIR(1));await T();await V(()=>mfMvEnd());Q('終わり',await loc(a),'AA7/1');
 await start(a);await T();Q('上の階から始まる',await V(()=>S_LOS.route.hexes[0].floor),1);await V(()=>mfMvCancel());Q('上の階のまま',await loc(a),'AA7/1');
 // 突撃: 上へ → 敵と同じ Location → 白兵戦
 await V(()=>{S.turn.phase='aph';});await V(a=>{var e=E1(a),sd=nmSuSide('GER');MF_RM.u=[{sd,eh:e}];MF_RM.h={bd:'1',col:e.col,row:e.row};mfUj('adv',0);},a);await T();Q('突撃の階',await V(()=>[...document.querySelectorAll('#mfAdvB button')].map(b=>b.innerText).filter(t=>/階/.test(t))),['▲ 3階へ','▼ 1階へ']);await shot('sample-ui48-5');await V(()=>mfAdvFl(2));await T();Q('敵の階へ突撃→白兵戦',[await loc(a),await V(()=>/白兵戦/.test(document.body.innerText))],['AA7/2',true]);await V(()=>mfRyClose());
 // LOS: 上の階を自動で拾う
 const t=await G('SOV',[['mmc','4-4-7[1]']],'DD5',0);await V(s=>{MF_FL.put(E1(s),0);var e=E1(s),h=HN('Z7');e.col=h.col;e.row=h.row;},s);
 const ab=(x,y)=>V(([x,y])=>{var i=S_LOS.boards[0].id,h=HN(x),k=HN(y),A=losColRowToGlobalCanon(i,h.col,h.row),B=losColRowToGlobalCanon(i,k.col,k.row);S_LOS.pxA={x:A.x,y:A.y};S_LOS.pxB={x:B.x,y:B.y};LosRunPixel();Draw();return new Promise(R=>setTimeout(R,700)).then(()=>{var r=S_LOS.result;return [MF_FL.cur('A'),MF_FL.cur('B'),r.elevA,r.elevB];});},[x,y]);
 const r1=await ab('AA7','DD5');Q('A は 3 階',r1.slice(0,2),[2,0]);Q('高さに入る',r1[2]-r1[3],2);await T();await V(()=>mfIjClose());await T();Q('小窓に階',await V(()=>/A 3階 → B 1階/.test((document.getElementById('mfAbBd')||{}).innerText||'')),true);await V(()=>mfIjOpen());await T();await shot('sample-ui48-6');Q('A のカウンター',await V(()=>document.querySelector('.ijFsA').innerText.includes('部隊')),true);await V(()=>mfIjFl('A',0));await T();Q('1 階に変えると空',await V(()=>!!document.querySelector('.ijFsA .ijStk')),false);await V(()=>{mfIjClose();S_LOS.pxA=S_LOS.pxB=null;Draw();});
 // ヘクスが変わったら 1 階に戻る
 Q('ヘクスが変わると 1 階',await V(a=>{var e=E1(a),r=e.row;e.row=r+1;var v=MF_FL.of(e);e.row=r;return [v,MF_FL.of(e)];},a),[0,2]);
 // 合流は同じ階だけ・残留火力
 const c=await G('GER',[['mmc','4-6-7[1]']],'AA7',0);Q('合流は同じ階だけ',await V(([a,c])=>{var f=g=>{var e=E1(g);MF_RM.h={bd:'1',col:e.col,row:e.row};MF_RM.u=null;return 0;};return nmAllAt(E1(a),nmSuSide('GER')).length;},[a,c]),2);
 await V(()=>{var h=HN('AA7');mfResPut('1',h.col,h.row,4,2);});Q('残留火力の階',await V(()=>Object.keys(S_LOS.residFP).map(k=>k.split(':')[3])),['2']);await T();await shot('sample-ui48-7');await V(()=>{S_LOS.residFP={};});
 // 隠蔽: 見ている敵の階
 Q('隠蔽の得失に階',await V(a=>{var e=E1(a),h=MF_FL.hOf(e),x=MF_CON.eyes(h,nmSuSide('GER'));return [h.lv,Array.isArray(x.un)];},a),[2,true]);
 // 潰走
 await V(()=>{S.turn.phase='rtph';});await V(a=>{nmGeList(a).items.forEach(x=>{if(x.kind==='mmc'){x.broken=true;x.dm=true;}});nmStSave(a);MF_FL.put(E1(a),1);var e=E1(a);MF_RM.u=[{sd:nmSuSide('GER'),eh:e}];MF_RM.h={bd:'1',col:e.col,row:e.row};mfUj('rout',0);},a);await T(2500);const R=await V(()=>{var RT=MF_RT.s(),R=RT.R;return R?[RT.h0.lv,R.dests.map(d=>ASLFULL_RT_API.name(d.to)+'/'+(d.to.lv||0))]:null;}).catch(e=>String(e).slice(0,100));console.log('潰走',JSON.stringify(R));Q('潰走は上の階から',R&&R[0],1);await shot('sample-ui48-8');
 const d=await V(()=>{var RT=MF_RT.s(),q=RT.R.dests.filter(d=>(d.to.lv||0)>0)[0]||RT.R.dests[0];return [q.to.col,q.to.row,q.to.lv||0,RT.R.dests.filter(d=>d.to.col===q.to.col&&d.to.row===q.to.row).length];});console.log('行き先',d);
 console.log('OK',ok,'NG',ng,'ERR',E.length,E.slice(0,6).join('\n'));await b.close();})();
