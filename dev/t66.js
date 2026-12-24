// v579 sample-ui44 オンライン対戦 1〜3(2 台・偽 Firebase): 初期配置・手番とフェイズ・制限・戻す・最初から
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
 // 初期配置: ソ連(BV126 は守備側が先)
 Q('先に置く側',await V(A,()=>MF_ON.s().fs),'SOV');
 await G(B,'SOV',[['mmc','4-4-7[1]'],['smc','8-0']],31,5);await G(B,'SOV',[['mmc','4-4-7[1]']],32,8,{conc:true});
 Q('つながる',await wait(()=>V(A,()=>!!MF_ON.opp())),true);await T(A,3000);
 Q('置いている間は見えない',[await cnt(A),await V(A,()=>MF_ON.opp().pos),await V(A,()=>Object.keys((S.savedGroups[S.scen.sel])||{}).filter(k=>/^相手/.test(k)).length)],[[0,0],null,0]);
 Q('独軍はまだ完了できない',await V(A,()=>{mfOnl('done');return MF_ON.s().dn;}),-1);await V(B,()=>mfOnl('done'));Q('1→2',await wait(async()=>(await st(A)).k===1&&(await st(B)).k===1),true);await T(A,2500);
 Q('相手は一番上だけ',await V(A,()=>[MF_ON.opp().pos.map(q=>q[4]),document.querySelectorAll('.onPos').length,S_LOS.friendHexes.length+S_LOS.enemyHexes.length]),[['u:8-0','?'],2,0]);await shot(A,'sample-ui44-2');
 Q('先の側は動かせない',await V(B,()=>!!MF_ON.mv(nmSuSide('SOV'))),true);
 Q('空の確認',await V(A,()=>{mfOnl('done');return [MF_ON.s().dn,/まだ 1 つも/.test(document.getElementById('mfOnl').innerText)];}),[-1,true]);await V(A,()=>mfOnl('ask','x'));
 const g1=await G(A,'GER',[['smc','9-1'],['mmc','4-6-7[1]'],['mmc','4-6-7[1]']],29,5);await T(A,2500);Q('まだ見えない',await V(B,()=>document.querySelectorAll('.onPos').length),0);await done(A);
 Q('2→3',await wait(async()=>(await st(A)).k===2&&(await st(B)).k===2),true);await T(B,2500);Q('両方見える',await V(B,()=>document.querySelectorAll('.onPos').length),1);await shot(B,'sample-ui44-3');
 await done(A);await T(A,2500);Q('片方では始まらない',(await st(A)).k,2);await done(B);Q('開始',await wait(async()=>(await st(A)).k===3&&(await st(B)).k===3),true);
 Q('部隊が届く',await wait(async()=>{const a=await cnt(A),b=await cnt(B);return a[0]+a[1]===3&&b[0]+b[1]===3&&await V(A,()=>Object.keys(S.savedGroups[S.scen.sel]).filter(k=>/^相手/.test(k)).length===2);}),true);await T(A,1500);await V(A,()=>Draw());await T(A,500);await shot(A,'sample-ui44-4');Q('t1',(await st(A)).t,'1/0/rph');
 // フェイズ
 const go=async(who,t)=>{for(const X of who){await done(X);}const r=await wait(async()=>(await st(A)).t===t&&(await st(B)).t===t);Q('→'+t,r?t:JSON.stringify([await st(A),await st(B)]),t);};
 await done(A);await T(A,3000);Q('RPh は両方',(await st(A)).t,'1/0/rph');await go([B],'1/0/pfph');
 Q('PFPh 制限',await V(B,()=>[!!MF_ON.fire(),!!MF_ON.mv(nmSuSide('SOV')),!!MF_ON.uj('rally')]),[true,true,true]);Q('PFPh 独',await V(A,()=>[!!MF_ON.fire(),!!MF_ON.mv(nmSuSide('GER'))]),[false,true]);
 await V(A,()=>{var e=nmSideList(nmSuSide('GER'))[0];e.st.fired='準備';saveState();});
 Q('射撃の画面',await V(A,()=>{var f=nmSideList(nmSuSide('GER'))[0],b=S_LOS.boards[0].id,x=losColRowToGlobalCanon(b,29,5),y=losColRowToGlobalCanon(b,31,5);S_LOS.pxA={x:x.x,y:x.y};S_LOS.pxB={x:y.x,y:y.y};LosRunPixel();Draw();mfIjOpen();return !!document.getElementById('mfIj')||!!document.querySelector('[id^=mfIj]');}),true);await T(A,800);await shot(A,'ui44-ij');await V(A,()=>{mfIjClose();S_LOS.pxA=S_LOS.pxB=null;Draw();});
 Q('画面がフェイズを変えても戻る',await V(A,()=>{S.turn.phase='afph';MF_ON.ord();return S.turn.phase;}),'pfph');
 await go([A],'1/0/mph');Q('移動できる',await V(A,()=>[MF_ON.mv(nmSuSide('GER')),!!MF_ON.fire()]),['',true]);Q('ソ連は撃てる',await V(B,()=>[MF_ON.fire(),MF_ON.need().r]),['',false]);await shot(B,'sample-ui44-5');
 await V(A,()=>{var e=nmSideList(nmSuSide('GER'))[0];e.col=30;e.st.mv=1;saveState();Draw();});await done(A);Q('移動が届く',await wait(()=>V(B,()=>nmSideList(nmSuSide('GER'))[0].col===30)),true);Q('First Fire 済みが押せる',await wait(()=>V(B,()=>MF_ON.need().r)),true);await V(B,()=>{nmSideList(nmSuSide('SOV'))[0].st.fired='防御';saveState();});await go([B],'1/0/dfph');await go([B],'1/0/afph');Q('DFPh の印を外す',await V(B,()=>!nmSideList(nmSuSide('SOV'))[0].st.fired),true);
 Q('準備射撃の印は残る',await V(A,()=>nmSideList(nmSuSide('GER'))[0].st.fired),'準備');await go([A],'1/0/rtph');Q('AFPh の印を外す',await V(A,()=>!nmSideList(nmSuSide('GER'))[0].st.fired),true);
 Q('潰走は手番の側から',await V(B,()=>MF_ON.need().r),false);await done(A);await wait(()=>V(B,()=>MF_ON.need().r));await go([B],'1/0/aph');await go([A],'1/0/ccph');await go([B,A],'1/1/rph');
 // 戻す
 await V(A,()=>mfOnl('req','back'));Q('お願いが届く',await wait(()=>V(B,()=>/戻したい/.test(document.getElementById('mfOnl').innerText))),true);await shot(B,'sample-ui44-6');await V(B,()=>mfOnl('deny'));Q('断る',await wait(()=>V(A,()=>!MF_ON.s().rq)),true);
 await V(A,()=>mfOnl('req','back'));await wait(()=>V(B,()=>/戻したい/.test(document.getElementById('mfOnl').innerText)));await V(B,()=>mfOnl('agree'));Q('戻る',await wait(async()=>(await st(A)).t==='1/0/ccph'&&(await st(B)).t==='1/0/ccph'),true);await go([A,B],'1/1/rph');
 // DM・手直し
 await V(B,()=>{var g=nmSideList(nmSuSide('SOV'))[0].grp,x=nmGeList(g).items[0];x.broken=true;x.dm=true;nmGeSync(g);nmStSave(g);});await go([A,B],'1/1/pfph');Q('DM を外す',await V(B,()=>{var x=nmGeList(nmSideList(nmSuSide('SOV'))[0].grp).items[0];return [!!x.broken,!!x.dm];}),[true,false]);
 Q('手番が替わる',await V(A,()=>!!MF_ON.fire()),true);await V(A,()=>mfOnl('fix'));Q('手直し',await V(A,()=>MF_ON.fire()+MF_ON.mv(nmSuSide('GER'))),'');Q('手直しが見える',await wait(()=>V(B,()=>/相手が手直し中/.test(document.getElementById('mfOnl').innerText))),true);await V(A,()=>mfOnl('fix'));
 // 開き直し
 await A.p.reload();await T(A,8000);Q('開き直し',await st(A),{...(await st(B)),dn:(await st(A)).dn});
 // 最初から
 await V(A,()=>mfOnl('ask','more'));await T(A,400);await shot(A,'sample-ui44-7');await V(A,()=>mfOnl('req','new'));await wait(()=>V(B,()=>/最初からやり直したい/.test(document.getElementById('mfOnl').innerText)));await V(B,()=>mfOnl('agree'));Q('最初から',await wait(async()=>(await st(A)).k===0&&(await st(B)).k===0),true);await T(A,3000);Q('片付く',[await cnt(A),await cnt(B)],[[0,0],[0,0]]);
 // 判定モードに戻る
 await V(A,()=>mfModeSet('judge'));await T(A,600);Q('判定に戻る',await V(A,()=>[!!document.getElementById('mfOnl'),nmJsLv(),MF_ON.fire()]),[false,'lite','']);
 await B.p.setViewportSize({width:390,height:844});await T(B,900);await shot(B,'ui44-phone');
 console.log('OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,6).join('\n'));await b.close();})();