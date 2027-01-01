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
 console.log('表の結果',await V(B,()=>[5,6,7,8,9].map(m=>IFT[m][5]).join()));
 const r0=await ord(5,6,0);await wait(async()=>/相手の射撃/.test(await card()));const c0=await card();console.log(r0,c0);Q('カードに壕の選択',/壕の \+2 を使う/.test(c0)&&/使わずに判定/.test(c0),true);await shot(A,'01');
 const before=await V(B,k=>!!(S_LOS.entHexes||{})[k],K(W.c2));Q('使うまでは見えない',before,false);
 await V(A,()=>{[...document.querySelectorAll('#mfOnEv button')].filter(b=>/を使う/.test(b.textContent))[0].click();});await T(A,1200);await shot(A,'02');
 const r8=await V(B,()=>IFT[8][5]);console.log('8 の結果',r8,await card());console.log(await V(A,()=>MCU()).catch(()=>''));
 Q('判定の画面',await V(A,()=>(document.body.innerText.match(/対象[^\n]{0,30}/)||[''])[0]!==null),true);
 Q('相手にも壕が見える',await wait(async()=>V(B,k=>!!(S_LOS.entHexes||{})[k],K(W.c2))),true);await shot(B,'03');
 await V(A,()=>{try{mfMcClose();}catch(e){}});await T(A,600);const c1=await card();console.log('残り',c1);Q('壕の上の部隊の分は元の結果で残る',c1.indexOf(r0==='MC'?'NMC':r0)>=0&&!/を使う/.test(c1),true);await V(A,()=>{[...document.querySelectorAll('#mfOnEv button')].filter(b=>/自分で判定/.test(b.textContent))[0].click();});await T(A,900);await shot(A,'04');
 // 隠れた鉄条網: 自分の部隊の出入りは 0(A12.33)
 {const q=await V(A,k=>{var p=k.split(':'),h={bd:p[0],col:+p[1],row:+p[2]};S_LOS.wireHexes=S_LOS.wireHexes||{};S_LOS.wireHexes[k]=S_LOS.wireHexes[k]||1;return [MF_FRT.hid('wire',h),!!(S_LOS.wireHexes||{})[k],losMoveNeighborsColRow(h.col,h.row).filter(Boolean).map(n=>[n.col,n.row])];},K(W.p1));console.log('鉄条網',JSON.stringify(q));
 Q('隠れている',q[0],true);
 const wk=async(on,from,to)=>V(A,async([h,on,from,to])=>{var k=h.bd+':'+h.col+':'+h.row;if(on)mfFrKn('wire:'+k,1);try{mfMvDrop();}catch(e){}S.turn.phase='mph';var L0=nmSideList(nmSuSide('GER'));for(var i=L0.length-1;i>=0;i--)if(L0[i].grp==='ZZ'||L0[i]._w)L0.splice(i,1);var s=nmGeFreeSlot();nmGeAddCore(s,'GER','mmc','4-6-7[1]');nmGeSync(s);nmStSave(s);var e={boardId:h.bd,col:from[0],row:from[1],st:{},grp:s,_w:1};L0.push(e);MF_RM.h={bd:String(h.bd),bi:0,col:from[0],row:from[1],x:1,y:1};mfRmClose();mfMvStart(nmSuSide('GER'),e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route=null;Draw();
  var tp=async(c,w)=>{var L=losComputeDisplayLayout(),el=document.querySelector('[onclick*="LosMapClick"]'),r=el.getBoundingClientRect(),g=losColRowToGlobalCanon(h.bd,c,w),d=losCanonicalToDisplay(g.x,g.y,L);S_LOS._routeLastTapKey=null;LosMapClick({currentTarget:el,clientX:r.left+d.x/L.totalW*r.width,clientY:r.top+d.y/L.totalH*r.height,preventDefault(){},stopPropagation(){}});await new Promise(z=>setTimeout(z,400));};
  await tp(from[0],from[1]);await tp(to[0],to[1]);var R=S_LOS.route&&S_LOS.route.hexes.map(x=>[x.cost,x.wire||'']);try{mfMvDrop();}catch(e){}return [R,S_LOS.routeError||''];},[W.p1,on,from,to]);
 const P=[W.p1.col,W.p1.row],N=q[2].filter(n=>!(n[0]===W.e.col&&n[1]===W.e.row))[0];const a1=await wk(0,N,P),a2=await wk(0,P,N);console.log('隠れた鉄条網',JSON.stringify([a1,a2]));Q('隠れている間は「上」に止まらない',a1[0]&&a1[0][1][1],'');
 const a3=await wk(1,N,P);console.log('見えた鉄条網',JSON.stringify(a3));Q('見えたら上に乗る',a3[0]&&a3[0][1][1],'on');Q('MF は同じ(入るのは COT)',a1[0]&&a1[0][1][0],a3[0]&&a3[0][1][0]);}
 console.log('結果 OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
