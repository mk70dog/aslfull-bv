// v639 sample-ui104 オンライン対戦: 要塞の隠し配置(A12.33)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const DB={};let wr=0;const ROOM='testroom1234567890abcdef';
 const seg=p=>p.split('/').filter(Boolean),setP=(p,v)=>{const s=seg(p);let o=DB;for(let i=0;i<s.length-1;i++){o[s[i]]=o[s[i]]||{};o=o[s[i]];}if(v==null)delete o[s[s.length-1]];else o[s[s.length-1]]=v;},getP=p=>{let o=DB;for(const s of seg(p)){if(!o||typeof o!=='object')return null;o=o[s];}return o===undefined?null:o;};
 const mk=async(name,role)=>{const ctx=await b.newContext({viewport:{width:1180,height:820}});const p=await ctx.newPage();const E=[];p.on('console',m=>/:(I|J|K|M|1)/.test(m.text())&&console.log('cand',m.text()));p.on('pageerror',x=>E.push(name+' '+String(x&&x.stack||x).slice(0,400)));const CO={'Access-Control-Allow-Origin':'*'};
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
 
 Q('始める前に',await V(A,()=>/始める前に/.test(document.getElementById('mfOnl').innerText)),true);
 for(const X of [A,B]){await V(X,r=>{nmFbSet('url','https://fake-rtdb.example.com');nmFbSet('key','AIzaTEST');nmFbSet('room',r);nmFbSet('on','1');},ROOM);await V(X,r=>{nmSyRole(r);nmMyNatSet(r==='p1'?'GER':'SOV');nmsStart();mfSync();},X.role);await V(X,()=>Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id))));}
 const st=X=>V(X,()=>{var s=MF_ON.s();return {k:s.k,dn:s.dn,ep:s.ep,t:s.k<3?'':S.turn.cur+'/'+S.turn.half+'/'+S.turn.phase+(S.turn.ended?'/END':''),lv:nmJsLv(),m:nmsMode()};});
 const cnt=X=>V(X,()=>[S_LOS.friendHexes.length,S_LOS.enemyHexes.length]);
 const wait=async(f,ms)=>{const t0=Date.now();while(Date.now()-t0<(ms||20000)){if(await f())return true;await T(A,400);}return false;};
 const G=(X,nat,L,col,row,x)=>V(X,([nat,L,col,row,x])=>{var s=nmGeFreeSlot();L.forEach(u=>nmGeAddCore(s,nat,u[0],u[1]));nmGeSync(s);var it=nmGeList(s).items;if(x)it.forEach(q=>Object.assign(q,x));nmStSave(s);nmSideList(nmSuSide(nat)).push({boardId:S_LOS.boards[0].id,col,row,st:{},grp:s});saveState();Draw();return s;},[nat,L,col,row,x]);
 const done=X=>V(X,()=>mfOnl('done'));
 Q('同期オール',(await st(A)).lv+(await st(A)).m,'allauto');
 const k=n=>wait(async()=>(await st(A)).k===n&&(await st(B)).k===n);
 const dbt=()=>JSON.stringify(DB,(k,v)=>k==='prv'?undefined:v).replace(/\\"/g,'"');
 const no=(n,re)=>{const m=dbt().match(re);Q('DB に出ない: '+n,m&&m[0],null);};
 const opE=(X,c,r)=>V(X,([c,r])=>{var s=nmSuSide(nmMyNatNow())==='f'?'e':'f';return nmSideList(s).filter(e=>e.col===c&&e.row===r).map(e=>e.veh||nmGeList(e.grp).items.map(x=>x.label).join('+')+'/'+(nmGeList(e.grp).sw||[]).length);},[c,r]);
 const rm=(X,g)=>V(X,g=>{var e=MF_ON3.mine().filter(x=>x.grp===g||x.veh===g)[0];return MF_ON.hipRow(nmSuSide(nmMyNatNow()),e).replace(/<[^>]+>/g,'|').replace(/\|+/g,'|');},g);
 const hip=(X,g,a)=>V(X,([g,a])=>{var sd=nmSuSide(nmMyNatNow()),e=MF_ON3.mine().filter(x=>x.grp===g||x.veh===g)[0],h=MF_ON.hipRow(sd,e),m=new RegExp("mfHip\\('"+a+"',(\\d+)\\)").exec(h);if(!m)return h;mfHip(a,+m[1]);return 'ok';},[g,a]);

 const bd=await V(A,()=>String(S_LOS.boards[0].id)),nm=(X)=>V(X,()=>[Object.keys(S_LOS.entHexes||{}).length,Object.keys(S_LOS.wireHexes||{}).length,Object.keys(S_LOS.pillHexes||{}).length,Object.keys(S_LOS.mineHexes||{}).length]);
 // 隠蔽地形・開けた地形のヘクスと、見える・見えない組を探す
 const W=await V(A,async()=>{await btEnsureGraph();var b=String(S_LOS.boards[0].id),con=[],opn=[];BTG.nodes.forEach(N=>{if(String(N.b)!==b||N.c<3||N.c>30||N.r<2||N.r>8)return;var h={bd:b,col:N.c,row:N.r,lv:0};(MF_CON.conT(h)?con:N.terr==='Open Ground'?opn:[]).push(h);});
  var d=(x,y)=>MF_FL.los(x,y),o={};for(const e of opn){var c1=con.filter(h=>{var r=d(e,h);return r&&!r.blocked&&r.range>1&&r.range<8;})[0],c2=con.filter(h=>{var r=d(e,h);return r&&r.blocked;})[0],p1=opn.filter(h=>{var r=d(e,h);return h!==e&&r&&r.blocked;})[0],e2=opn.filter(h=>{var r=d(h,c2||e),q=d(h,p1||e);return c2&&r&&!r.blocked&&r.range<14&&(!q||q.blocked);})[0];if(c1&&c2&&p1&&e2)return {e:e,c1:c1,c2:c2,p1:p1,e2:e2};}return null;});console.log(JSON.stringify(W));
 const K=h=>h.bd+':'+h.col+':'+h.row;
 await V(A,([a,b,c,d])=>{S_LOS.entHexes={[a]:'trn',[b]:'fox'};S_LOS.entCap={[b]:1};S_LOS.wireHexes={[c]:1};S_LOS.mineHexes={[d]:8};saveState();Draw();},[K(W.c1),K(W.c2),K(W.p1),K(W.p1)]);
 const ga=await G(A,'GER',[['mmc','4-6-7[1]']],W.c2.col,W.c2.row,{conc:true});const gs=await G(B,'SOV',[['mmc','4-4-7[1]']],W.e.col,W.e.row);
 await done(B);await k(1);await done(A);await k(2);await T(A,1500);Q('配置中は届かない',await nm(B),[0,0,0,0]);await done(A);await done(B);Q('開始',await k(3),true);
 Q('見えている塹壕だけ届く(隠蔽地形・16 ヘクス以内)',await wait(async()=>(await nm(B))[0]===1),true);await T(B,2500);Q('ほかは届かない',await nm(B),[1,0,0,0]);const db=()=>JSON.stringify(DB,(k,v)=>k==='prv'?undefined:v);Q('DB に隠れた物が出ない',[db().includes('wire:'),db().includes('mine:'),db().includes(K(W.c2)+'":')],[false,false,false]);
 // 壕の上の部隊も 1 つ
 const gb=await G(A,'GER',[['mmc','2-4-7[1]']],W.c2.col,W.c2.row,{conc:true}).catch(e=>e.message);await V(A,g=>{var e=nmSideList(nmSuSide('GER')).filter(x=>x.grp===g)[0];if(e){e.st=e.st||{};nmStOf(e).abvEnt=1;Draw();}},gb);await T(A,2500);
 Q('壕は隠れている',await V(A,k=>{var p=k.split(':');return MF_FRT.hid('ent',{bd:p[0],col:+p[1],row:+p[2]});},K(W.c2)),true);Q('相手には壕がない',await V(B,k=>!!(S_LOS.entHexes||{})[k],K(W.c2)),false);
 const ord=(ci,mod,tem,x)=>V(B,([h,e,ci,mod,tem,x])=>{var f=q=>losColRowToGlobalCanon(q.bd,q.col,q.row),a=f(e),b=f(h);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:b.x,y:b.y};var F=S.fire;F.tem=tem;F.ffmo=false;F.rofActiveUid=null;var r=IFT[mod][ci];F.res=Object.assign({raw:7,mod:mod,drm:0,ift:{r:r,ci:ci,col:''}},x||{});var k=/KIA|K/.test(r)?r:r==='MC'?'NMC':r;mfOnOrder(k,ci);return r;},[W.c2,W.e2,ci,mod,tem,x]);
 const card=()=>V(A,()=>(document.getElementById('mfOnEv')||{}).textContent||'');
 const ordG=(o,rc)=>V(B,([h,e,o,rc])=>{var f=q=>losColRowToGlobalCanon(q.bd,q.col,q.row),a=f(e),b=f(h);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:b.x,y:b.y};window.MF_ORG=o;mfOnOrder('1MC',5,rc);window.MF_ORG=null;},[W.c2,W.e2,o,rc||{cl:'f',v:null}]);
 const clr=()=>V(A,()=>{MF_ON.pendSet(()=>[]);});const use=(re)=>V(A,re=>{var b=[...document.querySelectorAll('#mfOnEv button')].filter(b=>new RegExp(re).test(b.textContent))[0];if(b)b.click();return !!b;},re);
 const t0=()=>V(A,()=>{window.__t='';if(!window.__tw){window.__tw=1;var o=btToast;window.btToast=btToast=function(x){window.__t+=x+'|';return o.apply(this,arguments);};}});await t0();

 const tx=async(o,rc)=>{await ordG(o,rc);await wait(async()=>/相手の射撃/.test(await card()));const c=await card();await clr();return c;};
 // --- hfTh・hfOut の表(C3.6・C3.7)
 const th=(x,m)=>V(A,([x,m])=>MF_HF.th(x,m),[x,m]);
 Q('ITT 原 DR≠2: 半分より小さければ CH のまま',await th({n:10,c:1},4),'ch');Q('半分以上なら ふつうの命中',await th({n:10,c:1},5),'hit');Q('TH# を超えれば外れ',await th({n:8,c:1},9),'miss');
 Q('ITT 原 2・追加 4(TH# 8 の半分)',await th({n:8,d2:1,s:4},6),'ch');Q('原 2・追加 5',await th({n:8,d2:1,s:5},6),'hit');Q('原 2・TH# 超え・追加 3 は命中(C3.6)',await th({n:5,d2:1,s:3},6),'hit');Q('追加 4 は外れ',await th({n:5,d2:1,s:4},6),'miss');Q('追加の dr がなければ手で',await th({n:5,d2:1},6),'');
 Q('軽対戦車: 原 2 で TH# 未満なら CH のまま',await th({l:1,n:10,d2:1},6),'ch');Q('軽対戦車: ちょうどなら追加の dr 1 だけ CH',[await th({l:1,n:6,d2:1,s:1},6),await th({l:1,n:6,d2:1,s:2},6),await th({l:1,n:6,d2:1},6)],['ch','hit','']);
 // --- CH の札
 let c=await tx({ci:5,cn:3,cx:{g:1,c:1,m:3,n:8,t:0,k:3,r:5},x:{g:1,m:3,n:8,t:0}});console.log(c);Q('CH → ふつうの命中',/CH 1MC → ふつうの命中 /.test(c),true);await ordG({ci:5,cn:3,cx:{g:1,c:1,m:3,n:8,t:0,k:3,r:5},x:{}});await wait(async()=>/相手の射撃/.test(await card()));await shot(A,'01');await clr();
 c=await tx({ci:5,cn:3,cx:{g:1,c:1,m:1,n:8,t:0,k:3,r:5},x:{}});Q('使っても CH のままなら選ばせない',/を使う|公開する/.test(c),false);
 c=await tx({ci:5,cn:3,cx:{g:1,c:1,m:3,n:4,t:0,k:3,r:5},x:{}});Q('CH → 外れ',/CH 1MC → 外れ/.test(c),true);
 c=await tx({ci:5,cn:5,cx:{g:1,c:1,m:3,n:8,t:0,k:3,r:5},x:{g:1,m:7,n:8,t:0}},{cl:'f',v:null,hc:0});Q('CH を受けなかった組は ふつうの命中として',/1MC → 外れ/.test(c)&&!/CH 1MC/.test(c),true);
 c=await tx({ci:5,cn:5,cx:{z:1},x:{}});Q('ATT の CH: 守りは出さない',/を使う|公開する/.test(c),false);
 // --- FFMO
 c=await tx({ci:5,x:{m:6,t:0,v:-1,a:undefined}});console.log(c);Q('FFMO も消える',/壕の \+2\(FFMO もなし\) を使う/.test(c),true);Q('6 + 2 + 1 = 9 の結果',await V(A,()=>{var o=MF_HF.out({ci:5,t:'1MC',x:{m:6,t:0,v:-1}},{f:2});return [o.m,o.r===IFT[9][5]];}),[9,true]);
 // --- 小火器の本物の道: FFMO・火炎放射器
 const ordS=(f)=>V(B,([h,e,f])=>{var g=q=>losColRowToGlobalCanon(q.bd,q.col,q.row),a=g(e),b=g(h);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:b.x,y:b.y};window.MF_ORG=null;var F=S.fire;F.tem=0;F.temId='open';F.ffmo=f;F.rofActiveUid=null;var r=IFT[6][5];F.res={raw:7,mod:6,drm:-1,ift:{r:r,ci:5,col:''}};var k=/KIA|K/.test(r)?r:r==='MC'?'NMC':r;var x=MF_ORX(k,5);mfOnOrder(k,5);F.ffmo=false;return x;},[W.c2,W.e2,f]);
 const r=await ordS(true);console.log(JSON.stringify(r));Q('小火器: FFMO を送る',[r.m,r.t,r.v],[6,0,-1]);await wait(async()=>/相手の射撃/.test(await card()));c=await card();console.log(c);Q('小火器の札',/FFMO もなし/.test(c),true);await shot(A,'02');
 Q('使う',await use('壕の \\+2'),true);await T(A,1500);console.log(await V(A,()=>window.__t));Q('知らせ',/6\+2\+1\(FFMO なし\)=9/.test(await V(A,()=>window.__t)),true);Q('壕が見えた',await V(A,k=>{var p=k.split(':');return MF_FRT.hid('ent',{bd:p[0],col:+p[1],row:+p[2]});},K(W.c2)),false);await clr();
 console.log('結果 OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.slice(0,3),B.E.slice(0,3));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
