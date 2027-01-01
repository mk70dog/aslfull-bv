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
 // ITT: +2 で外れる
 await ordG({ci:5,x:{g:1,m:7,n:8,t:0}});await wait(async()=>/相手の射撃/.test(await card()));let c=await card();console.log(c);Q('ITT: 使えば外れ',/壕の \+2 を使う: 1MC → 外れ/.test(c),true);await shot(A,'01');await clr();
 // ITT: 使っても当たる → ふつうの札
 await ordG({ci:5,x:{g:1,m:5,n:8,t:0}});await wait(async()=>/相手の射撃/.test(await card()));c=await card();console.log(c);Q('ITT: 当たったままなら選ばせない',/を使う/.test(c),false);await clr();
 // ITT: もとの TEM 2 以上なら増えない
 await ordG({ci:5,x:{g:1,m:8,n:8,t:3}});await wait(async()=>/相手の射撃/.test(await card()));Q('TEM 3 なら増えない',/を使う/.test(await card()),false);await clr();
 // CH など: 手で
 await ordG({no:1});await wait(async()=>/相手の射撃/.test(await card()));c=await card();Q('計算できない時は公開のボタンだけ',/壕を公開する/.test(c)&&!/\+2 を使う/.test(c),true);await clr();
 // 乗客の分には出さない
 await ordG({ci:5,x:{g:1,m:7,n:8,t:0}},{cl:'ce',v:'q'});await wait(async()=>/相手の射撃/.test(await card()));Q('乗客の分には出さない',/壕/.test(await card()),false);await clr();
 // ATT で使う
 await ordG({ci:5,x:{m:7,t:0,i:1}});await wait(async()=>/相手の射撃/.test(await card()));c=await card();console.log(c);Q('ATT: 表で出し直す',/壕の \+2 を使う: 1MC → /.test(c),true);await use('を使う');await T(A,900);console.log(await V(A,()=>__t));Q('相手に見える',await wait(async()=>V(B,k=>!!(S_LOS.entHexes||{})[k],K(W.c2))),true);await V(A,()=>{try{mfMcClose();}catch(e){}});await clr();
 // 隠れた道路封鎖: 開けた道路のヘクスに置き、越える方と越えない方から
 const Z=await V(A,()=>{var o=null;BTG.nodes.forEach(N=>{if(o||String(N.b)!==String(S_LOS.boards[0].id)||N.c<4||N.r<3||N.c>28||N.r>7)return;var H={boardId:String(N.b),col:N.c,row:N.r};if(losTemForTerrain(losHexTerrainInfoGlobal(H).name)>0||rdN(H))return;losMoveNeighborsColRow(N.c,N.r).forEach((n,d)=>{if(o||!n||!losRoadHexsideType(H,{boardId:H.boardId,col:n.col,row:n.row}))return;var h={bd:H.boardId,col:N.c,row:N.r,lv:0};if(losHexElevAt(h.bd,h.col,h.row)!==losHexElevAt(h.bd,n.col,n.row))return;var f=d2=>{var q=h,i=0,m=null;for(i=0;i<3;i++){q=losMoveNeighborsColRow(q.col,q.row)[d2];if(!q)return null;}q={bd:h.bd,col:q.col,row:q.row,lv:0};var r=MF_FL.los(q,h);return r&&!r.blocked?q:null;},a=f(d),b=f((d+3)%6);if(a&&b)o={h:h,d:d,a:a,b:b};});});return o;function rdN(H){return nmSideList('f').concat(nmSideList('e')).some(e=>e.col===H.col&&e.row===H.row);}});console.log('Z',JSON.stringify(Z));
 await V(B,()=>{nmSideList(nmSuSide('SOV')).splice(0);saveState();Draw();});await T(B,4000);
 const gr=await G(A,'GER',[['mmc','4-6-7[1]']],Z.h.col,Z.h.row,{conc:true});await V(A,([k,d])=>{S_LOS.rbHexes=S_LOS.rbHexes||{};S_LOS.fSt['rb:'+k]=1;S_LOS.rbHexes[k]=d;saveState();Draw();},[K(Z.h),Z.d]);await T(A,2500);
 const wa=()=>V(A,g=>{var e=nmSideList(nmSuSide('GER')).filter(x=>x.grp===g)[0];return e.st&&e.st.wa||null;},gr);Q('隠れた道路封鎖だけなら、主張を出さない',await wa(),null);Q('相手に道路封鎖がない',await V(B,k=>(S_LOS.rbHexes||{})[k]===undefined,K(Z.h)),true);
 const ordR=(from,x)=>V(B,([h,e,x])=>{var f=q=>losColRowToGlobalCanon(q.bd,q.col,q.row),a=f(e),b=f(h);S_LOS.pxA={x:a.x,y:a.y};S_LOS.pxB={x:b.x,y:b.y};window.MF_ORG={ci:5,x:Object.assign({a:[e.bd,e.col,e.row,0]},x)};mfOnOrder('1MC',5,{cl:'f',v:null});window.MF_ORG=null;},[Z.h,from,x]);
 await ordR(Z.b,{m:7,t:0});await wait(async()=>/相手の射撃/.test(await card()));Q('越えない方から: 守りなし',/道路封鎖/.test(await card()),false);await clr();
 await ordR(Z.b,{m:7,t:0,i:1});await wait(async()=>/相手の射撃/.test(await card()));c=await card();console.log(c);Q('間接射撃は +1',!/道路封鎖の \+2/.test(c),true);await clr();
 await ordR(Z.a,{m:7,t:0});await wait(async()=>/相手の射撃/.test(await card()));c=await card();console.log(c);Q('越える方から: +2',/道路封鎖の \+2 を使う/.test(c),true);await shot(A,'02');await t0();await use('道路封鎖の');await T(A,1500);console.log(await V(A,()=>__t));
 Q('道路封鎖が相手に見える',await wait(async()=>V(B,k=>(S_LOS.rbHexes||{})[k]!==undefined,K(Z.h))),true);const w1=await wa();Q('Wall Advantage を主張',!!w1,true);Q('主張も相手に届く',await wait(async()=>V(B,([c,r])=>nmSideList(nmSuSide('GER')).some(e=>e.col===c&&e.row===r&&e.st&&e.st.wa),[Z.h.col,Z.h.row])),true);await V(A,()=>{try{mfMcClose();}catch(e){}});await clr();
 // 隣のソ連: 分け合う辺はもう取られているので、主張しない
 const nb=await V(A,([h,d])=>{var n=losMoveNeighborsColRow(h.col,h.row)[d];return [n.col,n.row];},[Z.h,Z.d]);const g5=await G(B,'SOV',[['mmc','4-4-7[1]']],nb[0],nb[1]);await T(B,3500);Q('向かいの敵は取れない',await V(B,g=>{var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];return !!(e.st&&e.st.wa);},g5),false);Q('独軍の主張は残る',!!await wa(),true);
 console.log('結果 OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
