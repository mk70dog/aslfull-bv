// v582 sample-ui47 隠蔽の得失(A12.121): 判定モードで 移動・突撃・射撃・車両・取る
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const E=[];p.on('pageerror',x=>E.push(String(x&&x.stack||x).slice(0,400)));let ok=0,ng=0;
 const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));},V=(f,a)=>p.evaluate(f,a),T=t=>p.waitForTimeout(t||700),shot=n=>p.screenshot({path:OUT+n+'.png'});
 await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await T(5000);await V(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV126');});await T(2500);
 await V(async()=>{document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove());NAVTAB('los');await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));S.turn.phase='mph';});
 const G=(nat,L,col,row,x)=>V(([nat,L,col,row,x])=>{var s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);nmGeList(s).items.forEach(q=>Object.assign(q,x||{}));nmStSave(s);nmSideList(nmSuSide(nat)).push({boardId:S_LOS.boards[0].id,col,row,st:{},grp:s});saveState();Draw();return s;},[nat,L,col,row,x]);
 const ent=`(g=>['f','e'].map(s=>nmSideList(s)).flat().filter(x=>x.grp===g||x.veh===g)[0])`;
 const set=(g,c,r,cc)=>V(([E,g,c,r,cc])=>{var e=eval(E)(g);e.col=c;e.row=r;e.st={};nmGeList(g).items.forEach(x=>{x.conc=cc;x.broken=false;});nmStSave(g);MF_CON.q().length=0;saveState();Draw();},[ent,g,c,r,cc!==false]);
 const con=g=>V(g=>nmGeList(g).items.map(x=>x.conc?1:0).join(''),g);const card=()=>V(()=>[...document.querySelectorAll('#mfCon .cnC')].map(e=>e.innerText.replace(/\s+/g,' ')));
 const go=async(g,path,end)=>{await V(([E,g])=>{var e=eval(E)(g);mfMvStart(nmSuSide('GER'),e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:String(e.boardId),col:e.col,row:e.row,cost:0,moveCum:0,cum:0,terrain:'OpenGround'}],totalCost:0};Draw();},[ent,g]);
  for(const [c,r,k] of path){await V(([c,r,k])=>{var R=S_LOS.route,L=R.hexes[R.hexes.length-1];R.hexes.push({boardId:L.boardId,col:c,row:r,cost:k||1,moveCum:L.moveCum+(k||1),cum:L.moveCum+(k||1),terrain:'x'});R.totalCost=L.moveCum+(k||1);Draw();},[c,r,k]);await T(700);}
  if(end)await V(()=>mfMvEnd());await T(700);};
 const a=await G('GER',[['smc','9-1'],['mmc','4-6-7[1]']],27,4,{conc:true}),s=await G('SOV',[['mmc','4-4-7[1]']],31,5);
 // 移動
 await go(a,[[28,4,2]],1);Q('林へ 1 ヘクス: 尋ねる',[await con(a),(await card())[0].includes('Assault Movement')],['11',true]);await shot('sample-ui47-1');await V(()=>mfConC(MF_CON.q()[0].id));Q('そのまま',await con(a),'11');
 await V(E=>0,0);await set(a,27,4);await go(a,[[27,5,1]],1);Q('開豁地: 失う',[await con(a),/B: 開豁地に入った/.test((await card())[0])],['00',true]);await T(300);await shot('sample-ui47-2');await V(()=>mfConC(MF_CON.q()[0].id,'back'));Q('元に戻す',await con(a),'11');
 await set(a,27,4);await go(a,[[28,4,2],[29,5,1]],1);Q('2 ヘクス: 失う',await con(a),'00');
 await set(a,20,7);await go(a,[[20,8,1],[21,8,1]],1);Q('LOS の外: 残る',[await con(a),(await card()).length],['11',0]);
 await V(s=>{nmGeList(s).items[0].broken=true;nmStSave(s);},s);await set(a,27,4);await go(a,[[27,5,1],[28,5,1]],1);Q('敵が混乱: 残る',await con(a),'11');
 await V(s=>{var x=nmGeList(s).items[0];x.broken=false;x.conc=true;nmStSave(s);},s);await set(a,27,4);await go(a,[[27,5,1]],1);Q('敵が「?」だけ: 尋ねる',[await con(a),/「\?」だけです/.test((await card())[0]||'')],['11',true]);await V(()=>mfConC(MF_CON.q()[0].id,'off'));Q('失う',await con(a),'00');await V(s=>{nmGeList(s).items[0].conc=false;nmStSave(s);},s);
 await V(()=>mfMvStart&&0);await set(a,27,4);await go(a,[[27,5,1]],0);await V(()=>mfMvCancel());
 // 射撃(撃ったユニットだけ)
 await set(a,28,4);const fire=(c,r,pick)=>V(([c,r,pick,g])=>{var i=S_LOS.boards[0].id,x=losColRowToGlobalCanon(i,c,r),y=losColRowToGlobalCanon(i,31,5);S_LOS.pxA={x:x.x,y:x.y};S_LOS.pxB={x:y.x,y:y.y};var F=getFireState(),k=F.grps[0].pickerItems;F.grps[0].activeGroupSlot=null;F.grps[0].pickerItems=pick.map(l=>({kind:'mmc',nat:'GER',label:l}));logResult(()=>({tabLbl:'射撃(PFPh)',text:'FP4',color:'#888'}));F.grps[0].pickerItems=k;S_LOS.pxA=S_LOS.pxB=null;},[c,r,pick]);
 await fire(28,4,['4-6-7[1]']);await T();Q('撃った分隊だけ失う',await con(a),'10');await set(a,20,7);await fire(20,7,['4-6-7[1]']);await T();Q('LOS の外の射撃は残る',await con(a),'11');
 // 突撃
 await V(()=>{S.turn.phase='aph';});await set(a,27,4);const adv=async(c,r)=>{await V(([E,g])=>{var e=eval(E)(g),sd=nmSuSide('GER');MF_RM.u=[{sd,eh:e}];MF_RM.h={bd:String(e.boardId),col:e.col,row:e.row};mfUj('adv',0);},[ent,a]);await T(300);await V(([E,g,c,r])=>{mfAdvX();var e=eval(E)(g);e.col=c;e.row=r;saveState();Draw();},[ent,a,c,r]);await T(1100);};
 await adv(28,4);Q('林へ突撃: 残る',await con(a),'11');await set(a,27,4);await adv(27,5);Q('開豁地へ突撃: 失う',await con(a),'00');
 // 車両(H・B)
 await V(()=>{S.turn.phase='mph';var id=AFV_DATA.filter(v=>v.nat==='GER')[0].id;window.__v=id;});const vh=(c,r)=>V(([c,r])=>{var L=nmSideList(nmSuSide('GER')),e=L.filter(x=>x.veh)[0];if(!e){e={boardId:S_LOS.boards[0].id,veh:__v,gun:null,tca:0,facing:2,grp:null};L.push(e);}e.col=c;e.row=r;e.st={conc:1};saveState();Draw();var o=MF_CON.lose(e,{bd:String(e.boardId),col:c,row:r},nmSuSide('GER'),{});return o&&o.why;},[c,r]);
 Q('車両: 道路で見える=H',/^H/.test(await vh(29,5)||''),true);Q('車両: 林で動かない=残る',await vh(28,4),null);Q('車両: 林で MP=失う',await V(()=>{var e=nmSideList(nmSuSide('GER')).filter(x=>x.veh)[0];return /MP を使った/.test((MF_CON.lose(e,{bd:'1',col:28,row:4},nmSuSide('GER'),{mp:1})||{}).why);}),true);
 await V(()=>{var L=nmSideList(nmSuSide('GER')),i=L.findIndex(x=>x.veh);L[i].st={};L[i].col=20;L[i].row=1;Draw();});
 // 取る
 await set(a,20,7,false);const c1=await G('GER',[['mmc','4-6-7[1]'],['mmc','2-4-7[1](HS)']],20,6),c2=await G('GER',[['mmc','4-4-7[2]']],28,4),c3=await G('GER',[['mmc','4-4-7[2]']],20,8,{broken:true});await V(()=>{S.turn.phase='ccph';});
 const cd=await V(()=>MF_CON.cand(nmSuSide('GER')).map(o=>[o.h.col+','+o.h.row,o.n,o.c||'×',o.auto?'自動':(o.P||[]).map(q=>q.join('')).join(' '),o.no||'']));cd.forEach(x=>console.log('  ',x.join(' | ')));
 const by=k=>cd.filter(x=>x[0]===k);Q('J 自動(石造)',by('20,7').map(x=>x[2]+x[3]),['J自動','J自動']);Q('K dr(16 以内に敵)',by('20,6').map(x=>x[2]+x[3]),['KUS#3','KUS#2']);Q('16 以内の LOS は取れない',/から LOS/.test(by('28,4')[0][4]),true);Q('混乱は取れない',by('20,8')[0][4],'Good Order でない');
 await V(()=>mfConG(nmSuSide('GER')));await T(400);await shot('sample-ui47-3');
 await V(()=>{var i=[...document.querySelectorAll('#mfConG .cnR')].findIndex(e=>/US#/.test(e.innerText));window.__i=i;var L=MF_CON.cand(nmSuSide('GER'));var r=L.map((o,k)=>k).filter(k=>L[k].h.row===6&&L[k].h.col===20);mfConGa('one',r[0],2);mfConGa('one',r[1],4);});Q('dr 2+3=5 取る・4+2=6 取れない',await con(c1),'10');
 await V(()=>mfConGa('all'));Q('まとめて',await con(a),'11');await T(300);await shot('sample-ui47-4');await V(()=>mfConGa('x'));
 // Case I(17 以上の LOS、隠蔽地形)
 const far=await V(()=>{var bd=String(S_LOS.boards[0].id);for(var c=0;c<12;c++)for(var r=0;r<10;r++){if(!MF_CON.conT({bd,col:c,row:r}))continue;for(var d=c+17;d<33;d++)for(var q=0;q<10;q++){var a=losColRowToGlobalCanon(bd,c,r),z=losColRowToGlobalCanon(bd,d,q),x=null;try{x=losCheckLOSGlobal(z.x,z.y,a.x,a.y,S_LOS.orchardSeason,S_LOS.grainSeason);}catch(e){}if(x&&!x.error&&!x.blocked&&x.range>=17&&(x.hindranceDrm||0)<6)return [c,r,d,q,x.range];}}return null;});console.log('遠い組',far);
 if(far){await V(([E,s,far])=>{var e=eval(E)(s);e.col=far[2];e.row=far[3];},[ent,s,far]);await set(c2,far[0],far[1],false);const o=await V(f=>MF_CON.cand(nmSuSide('GER')).filter(o=>o.h.col===f[0]&&o.h.row===f[1]).map(o=>o.c+(o.P||[]).map(q=>q.join('')).join(' ')),far);console.log(o);Q('Case I',/^IUS#3/.test(o[0]),true);}
 // メニュー
 Q('メニュー',await V(([E,g])=>/ターンの終わりに/.test(MF_CON.row(nmSuSide('GER'),eval(E)(g))),[ent,a]),true);
 console.log('OK',ok,'NG',ng,'ERR',E.length,E.slice(0,5).join('\n'));await b.close();})();
