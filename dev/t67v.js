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
 await V(A,()=>{nmSideList(nmSuSide('GER')).push({boardId:S_LOS.boards[0].id,col:28,row:4,veh:'afv_pz4f1_ge',facing:1,tca:1,ce:true,st:{}});saveState();Draw();});await T(A,2500);
 await V(A,()=>{window.M=(col,row)=>{var g=losColRowToGlobalCanon(S_LOS.boards[0].id,col,row),dl=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,dl),m=document.getElementById('losMapWrap').getBoundingClientRect(),r=((S_LOS.viewRot||0)%360+360)%360,x=d.x/dl.totalW,y=d.y/dl.totalH;var q=r===0?[m.left+x*m.width,m.top+y*m.height]:r===90?[m.left+(1-y)*m.width,m.top+x*m.height]:r===270?[m.left+y*m.width,m.top+(1-x)*m.height]:[m.left+(1-x)*m.width,m.top+(1-y)*m.height];return mfRmOpen(q[0],q[1]);};M(28,4);var e=nmSideList(nmSuSide('GER')).filter(x=>x.veh)[0];mfVMvStart(nmSuSide('GER'),e);});await T(A,1500);
 const s=()=>V(A,()=>{var M=MF_MVA();return JSON.stringify({m:!!M,chk:M&&M.chk,on:M&&M.on,extra:M&&M.extra,mv:MF_ON2.x().mv,rt:S_LOS.route&&S_LOS.route.hexes.length,rm:S_LOS.routeMode});});console.log('v0',await s());
 const tap=(c,r)=>V(A,([c,r])=>{var R=S_LOS.route;if(!R||!R.hexes.length){var e=MF_MVA().eh;S_LOS.routeMode=true;S_LOS.route=R={hexes:[{boardId:String(e.boardId),col:e.col,row:e.row,cost:0,moveCum:0,cum:0,vca:1,terrain:'OpenGround'}],totalCost:0};Draw();}if(c==null)return;var L=R.hexes[R.hexes.length-1];R.hexes.push({boardId:L.boardId,col:c,row:r,cost:2,moveCum:L.moveCum+2,cum:L.moveCum+3,vca:1,terrain:'OpenGround'});R.totalCost=L.moveCum+3;Draw();},[c,r]);
 await tap();await tap(28,3);console.log('v1',await s());await tap(28,2);console.log('v2',await s());await T(B,3500);console.log('B',await V(B,()=>document.getElementById('mfOnl').innerText.replace(/\n/g,' ')));
 await V(B,()=>mfOnFf('hold'));await T(A,4000);console.log('atk',await V(A,()=>!!(MF_MVA()||{}).atk));await V(B,()=>mfOnFf('pass'));await T(A,3500);await V(A,()=>{mfVAtk('go');mfVEnd(0);});await T(A,3500);console.log('v3',await s());console.log('B',await V(B,()=>document.getElementById('mfOnl').innerText.replace(/\n/g,' ').slice(0,200)));
 console.log('ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,3).join('\n'));await b.close();})();