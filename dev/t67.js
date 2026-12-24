// v580 sample-ui45 オンライン対戦 4〜5(2 台・偽 Firebase): 臨機射撃の宣言・判定の知らせ・結果を相手が判定
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const DB={};let wr=0;const ROOM='testroom1234567890abcdef';
 const seg=p=>p.split('/').filter(Boolean),setP=(p,v)=>{const s=seg(p);let o=DB;for(let i=0;i<s.length-1;i++){o[s[i]]=o[s[i]]||{};o=o[s[i]];}if(v==null)delete o[s[s.length-1]];else o[s[s.length-1]]=v;},getP=p=>{let o=DB;for(const s of seg(p)){if(!o||typeof o!=='object')return null;o=o[s];}return o===undefined?null:o;};
 const mk=async(name,role)=>{const ctx=await b.newContext({viewport:{width:1180,height:820}});const p=await ctx.newPage();const E=[];p.on('pageerror',x=>E.push(name+' '+String(x&&x.stack||x).slice(0,400)));const CO={'Access-Control-Allow-Origin':'*'};
  await p.route('https://identitytoolkit.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:CO,body:JSON.stringify({idToken:'tok',refreshToken:'rt',expiresIn:'3600'})}));
  await p.route('https://securetoken.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:CO,body:JSON.stringify({id_token:'tok',refresh_token:'rt',expires_in:'3600'})}));
  await p.route('https://fake-rtdb.example.com/**',async r=>{const u=new URL(r.request().url()),path=decodeURIComponent(u.pathname.replace(/\.json$/,'')),m=r.request().method(),h=r.request().headers();
   if(h.accept&&h.accept.indexOf('text/event-stream')>=0)return r.fulfill({status:200,headers:{...CO,'Content-Type':'text/event-stream'},body:'retry: 500\nevent: put\ndata: '+JSON.stringify({path:'/',data:getP(path)})+'\n\n'});
   if(m==='PATCH'){const up=JSON.parse(r.request().postData()||'{}');Object.keys(up).forEach(k=>setP(path+'/'+k,up[k]));wr++;return r.fulfill({status:200,contentType:'application/json',headers:CO,body:'{}'});}
   if(m==='PUT'){setP(path,JSON.parse(r.request().postData()||'null'));return r.fulfill({status:200,contentType:'application/json',headers:CO,body:'{}'});}
   if(m==='OPTIONS')return r.fulfill({status:204,headers:{...CO,'Access-Control-Allow-Methods':'GET,PUT,PATCH','Access-Control-Allow-Headers':'*'}});
   return r.fulfill({status:200,contentType:'application/json',headers:CO,body:JSON.stringify(getP(path))});});
  await p.route('https://api.github.com/**',r=>{console.log(name,'!! GitHub',r.request().method(),r.request().url());r.fulfill({status:500,body:'x'});});
  await p.goto('file:///home/claude/aslfull-bv/index.html',{timeout:240000});await p.waitForTimeout(5000);
  await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV126');});await p.waitForTimeout(2500);
  await p.evaluate(()=>document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove()));return {p,E,name,role};};
 const A=await mk('1P','p1'),B=await mk('2P','p2');const T=(X,t)=>X.p.waitForTimeout(t||900);let ok=0,ng=0;const Q=(n,v,x)=>{const g=JSON.stringify(v)===JSON.stringify(x);g?ok++:ng++;console.log(g?'ok':'NG',n,g?'':JSON.stringify(v)+' ≠ '+JSON.stringify(x));};
 const V=(X,f,a)=>X.p.evaluate(f,a);const shot=(X,n)=>X.p.screenshot({path:OUT+n+'.png'});
 for(const X of [A,B]){await V(X,()=>{NAVTAB('los');mfModeSet('online');});await T(X,800);}
 await A.p.evaluate(()=>mfMenuOpen());await T(A,500);await shot(A,'ui44-menu');await V(A,()=>document.getElementById('mfMn').remove());
 Q('始める前に',await V(A,()=>/始める前に/.test(document.getElementById('mfOnl').innerText)),true);await shot(A,'sample-ui44-1');
 for(const X of [A,B]){await V(X,r=>{nmFbSet('url','https://fake-rtdb.example.com');nmFbSet('key','AIzaTEST');nmFbSet('room',r);nmFbSet('on','1');},ROOM);await V(X,r=>{nmSyRole(r);nmMyNatSet(r==='p1'?'GER':'SOV');nmsStart();mfSync();},X.role);await V(X,()=>Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id))));}
 const st=X=>V(X,()=>{var s=MF_ON.s();return {k:s.k,dn:s.dn,ep:s.ep,t:s.k<3?'':S.turn.cur+'/'+S.turn.half+'/'+S.turn.phase+(S.turn.ended?'/END':''),lv:nmJsLv(),m:nmsMode()};});
 const cnt=X=>V(X,()=>[S_LOS.friendHexes.length,S_LOS.enemyHexes.length]);
 const wait=async(f,ms)=>{const t0=Date.now();while(Date.now()-t0<(ms||20000)){if(await f())return true;await T(A,400);}return false;};
 const G=(X,nat,L,col,row,x)=>V(X,([nat,L,col,row,x])=>{var s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);var it=nmGeList(s).items;if(x)it.forEach(q=>Object.assign(q,x));nmStSave(s);nmSideList(nmSuSide(nat)).push({boardId:S_LOS.boards[0].id,col,row,st:{},grp:s});saveState();Draw();return s;},[nat,L,col,row,x]);
 const done=X=>V(X,()=>mfOnl('done'));
 Q('同期オール',(await st(A)).lv+(await st(A)).m,'allauto');
 const g1=await G(A,'GER',[['smc','9-1'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]']],29,5);const g3=await G(A,'GER',[['mmc','4-4-7[2]']],27,7);const g2=await G(B,'SOV',[['mmc','4-4-7[1]'],['mmc','4-4-7[1]']],31,5);await T(A,2500);
 const k=n=>wait(async()=>(await st(A)).k===n&&(await st(B)).k===n);await done(B);await k(1);await done(A);await k(2);await done(A);await done(B);Q('開始',await k(3),true);
 const ph=async(who,t)=>{for(const X of who)await done(X);Q('→'+t,await wait(async()=>(await st(A)).t===t&&(await st(B)).t===t),true);};
 await wait(async()=>(await cnt(B)).reduce((a,b)=>a+b)===3&&(await cnt(A)).reduce((a,b)=>a+b)===3);await ph([A,B],'1/0/pfph');await ph([A],'1/0/mph');
 const mvS=(X,g)=>V(X,g=>{var sd=nmSuSide('GER'),e=nmSideList(sd).filter(x=>x.grp===g)[0];mfMvStart(sd,e);mfRmRoute&&0;if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route=null;var h={boardId:e.boardId,col:e.col,row:e.row};S_LOS.route={hexes:[{boardId:String(e.boardId),col:e.col,row:e.row,cost:0,moveCum:0,cum:0,terrain:'OpenGround'}],totalCost:0};Draw();return !!MF_MVA();},g);
 const stp=(c,r)=>V(A,([c,r])=>{var R=S_LOS.route,L=R.hexes[R.hexes.length-1];R.hexes.push({boardId:L.boardId,col:c,row:r,cost:1,moveCum:L.moveCum+1,cum:L.moveCum+1,terrain:'OpenGround'});R.totalCost=L.moveCum+1;Draw();return [S_LOS.route.hexes.length,nmSideList(nmSuSide('GER')).map(e=>e.col+','+e.row).join(' ')];},[c,r]);
 const txt=X=>V(X,()=>document.getElementById('mfOnl').innerText);const has=(X,re,ms)=>wait(async()=>re.test(await txt(X)),ms);
 Q('動いていない時は撃てない',await V(B,()=>/いま動いている部隊がありません/.test(MF_ON.fireX())),true);
 Q('移動開始',await mvS(A,g1),true);await T(A,1500);Q('Assault の案内',/Assault Movement を宣言/.test(await txt(A)),true);
 Q('1 歩',(await stp(30,4))[0],2);Q('2 歩目は待つ',(await stp(31,4))[0],2);Q('相手に出る',await has(B,/このヘクスで 1MF・合計 1/),true);await T(B,600);await shot(B,'sample-ui45-1');Q('待つ表示',await has(A,/相手の返事を待っています/),true);
 await V(B,()=>mfOnFf('pass'));Q('通す',await wait(()=>V(A,()=>MF_ON2.acked())),true);Q('2 歩',(await stp(31,4))[0],3);await stp(32,4);
 // 宣言
 await has(B,/合計 2/);await V(B,()=>mfOnFf('hold'));Q('止まる',await wait(()=>V(A,()=>MF_ON2.held()&&!!MF_MVA().atk)),true);await T(A,700);await shot(A,'sample-ui45-2');Q('進めない',(await stp(32,4))[0],3);Q('戻せない',await V(A,()=>{mfMvUndo1();mfMvCancel();return [S_LOS.route.hexes.length,!!MF_MVA()];}),[3,true]);
 // 撃つ
 const ab=(a,b)=>V(B,([a,b])=>{var i=S_LOS.boards[0].id,x=losColRowToGlobalCanon(i,a[0],a[1]),y=losColRowToGlobalCanon(i,b[0],b[1]);S_LOS.pxA={x:x.x,y:x.y};S_LOS.pxB={x:y.x,y:y.y};LosRunPixel();Draw();},[a,b]);
 await ab([31,5],[29,5]);await V(B,()=>mfIjOpen());Q('別のヘクスは撃てない',await V(B,()=>/だけです\(A8.1\)/.test(MF_ON.fireX())),true);
 await ab([31,5],[31,4]);await V(B,()=>{mfIjOpen();mfIjStep2();});await T(B,900);Q('FFNAM・FFMO が入る',await V(B,()=>[...document.querySelectorAll('.rmB.on')].map(b=>b.innerText).filter(x=>/^FF/.test(x))),['FFMO −1','FFNAM −1']);await V(B,()=>{mfIjDie('rd',3);mfIjDie('wd',4);});await T(B,900);await shot(B,'sample-ui45-3');
 const o=await V(B,()=>{var b=[...document.querySelectorAll('button')].filter(x=>/を相手に送る/.test(x.innerText))[0];if(!b)return null;var t=b.innerText;b.click();return t;});console.log('送る',o);Q('送るボタン',!!o,true);
 Q('射撃の知らせ',await wait(()=>V(A,()=>MF_ON2.x().log.length>0)),true);Q('頼みが届く',await wait(()=>V(A,()=>MF_ON2.x().pend.length===1)),true);await T(A,700);await shot(A,'sample-ui45-4');console.log('札',await V(A,()=>document.getElementById('mfOnEv').innerText));
 await V(A,()=>mfOnPend(MF_ON2.x().pend[0].id));await T(A,900);await shot(A,'sample-ui45-5');Q('自分の部隊で判定',await V(A,()=>MF_MG.g().units.map(u=>u.lbl).join()),'9-1,4-6-7[1],4-6-7[1]');
 await V(A,()=>{var G=MF_MG.g();if(G.kia&&!G.kia.done){G.units.forEach((u,i)=>mfKiaDr(u.pid,i===2?6:2));mfKiaGo();}MF_MG.g().units.filter(u=>!u.gone&&!u.res).forEach(u=>mfMgDr(u.pid,u.kind==='smc'?4:11));mfMcClose();});await T(A,800);
 Q('結果が相手に',await wait(()=>V(B,()=>{var e=nmSideList(nmSuSide('GER')).filter(x=>x.col===31&&x.row===4)[0];return !!e&&nmGeList(e.grp).items.some(x=>x.broken);})),true);Q('相手の判定の知らせ',await wait(()=>V(B,()=>MF_ON2.x().log.length>0)),true);await T(B,600);await V(B,()=>{S_LOS.pxA=S_LOS.pxB=null;Draw();});await shot(B,'sample-ui45-6');
 Q('頼みは消える',await wait(()=>V(B,()=>MF_ON2.x().od.length===0)),true);await V(B,()=>mfOnFf('pass'));await wait(()=>V(A,()=>!MF_ON2.held()));
 await V(A,()=>{mfMaGo();mfMvEnd();});Q('止まりが届く',await has(B,/で止まりました/),true);await V(A,g=>{var e=nmSideList(nmSuSide('GER')).filter(x=>x.grp===g)[0];mfMvStart(nmSuSide('GER'),e);},g3);Q('次の部隊は待つ',await V(A,()=>!MF_MVA()),true);await V(B,()=>mfOnFf('mode','5'));Q('5 秒で通る',await wait(()=>V(A,()=>MF_ON2.acked())),true);
 // Assault Movement・全部通す
 await mvS(A,g3);await T(A,600);await V(A,()=>mfOnAsl());await stp(28,7);Q('Assault が見える',await has(B,/Assault Movement\(FFNAM なし\)/),true);await wait(()=>V(A,()=>MF_ON2.acked()));Q('Assault は 1 歩',(await stp(29,7))[0],2);await V(A,()=>mfMvEnd());await wait(()=>V(A,()=>MF_ON2.acked()));
 await ph([A],'1/0/mph');await wait(()=>V(B,()=>MF_ON.need().r));await ph([B],'1/0/dfph');Q('片付く',await V(A,()=>[MF_ON2.x().mv,document.querySelectorAll('.onMv').length]),[null,0]);
 // ふつうの防御射撃の知らせ・一覧
 await V(B,()=>logResult(()=>({tabLbl:'射撃(DFPh)',text:'FP4 '+diceEmojiStr(3,4)+'→7 : 効果なし',color:'#8899aa'})));Q('知らせ',await wait(()=>V(A,()=>/赤3 x 白4→7/.test((MF_ON2.x().log[0]||{}).x))),true);await V(A,()=>mfOnLog());await T(A,400);await shot(A,'sample-ui45-7');await V(A,()=>mfOnLog());
 await A.p.reload();await T(A,8000);Q('開き直しで繰り返さない',await V(A,()=>[document.querySelectorAll('#mfOnEv .evC').length,MF_ON2.x().pend.length]),[0,0]);
 console.log('OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,6).join('\n'));await b.close();})();