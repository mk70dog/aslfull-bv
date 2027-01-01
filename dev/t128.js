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
 Q('持ち主には全部ある',await nm(A),[2,1,0,1]);console.log(await V(B,()=>[JSON.stringify(S_LOS.fOp),JSON.stringify(S_LOS.entHexes)]));
 Q('相手のメニュー',await V(B,k=>/相手の物/.test(MF_FRT.row(k)),K(W.c1)),true);Q('持ち主のメニュー',await V(A,k=>/隠れている/.test(MF_FRT.row(k))&&/見えている/.test(MF_FRT.row(k)),K(W.c2)),true);
 // 隠れた壕の出入りは 0 MF
 Q('隠れているか',await V(A,([a,b])=>{var H=k=>{var p=k.split(':');return {bd:p[0],col:+p[1],row:+p[2]};};return [MF_FRT.hid('ent',H(a)),MF_FRT.hid('ent',H(b))];},[K(W.c1),K(W.c2)]),[false,true]);
 // 敵が動いて見えた → 届く
 await V(B,([g,h])=>{var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];e.col=h.col;e.row=h.row;nmStSave(g);saveState();Draw();},[gs,W.e2]);Q('敵から見えたら届く',await wait(async()=>(await nm(B))[0]===2),true);
 // 地雷は「既知」にした時、あることだけ
 await V(A,k=>{mfMnSet(k,'kn',1);},K(W.p1));Q('既知の地雷は強さなしで届く',await wait(async()=>(await V(B,k=>(S_LOS.mineHexes||{})[k],K(W.p1)))===0),true);
 // 持ち主が見せる・相手が壊す
 await V(A,k=>{mfFrKn('wire:'+k,1);},K(W.p1));Q('見せた鉄条網が届く',await wait(async()=>(await nm(B))[1]===1),true);
 await V(B,k=>{delete S_LOS.wireHexes[k];saveState();Draw();},K(W.p1));Q('相手が外したら持ち主からも消える',await wait(async()=>(await nm(A))[1]===0),true);await T(A,3000);Q('戻ってこない',(await nm(B))[1],0);
 await V(A,()=>Draw());await T(A,600);
 // 試合中に掘った壕はすぐ見える
 await V(A,k=>{mfEnSet(k,'f1');},K(W.p1));Q('試合中の壕は届く',await wait(async()=>(await nm(B))[0]===3),true);
 // 道路封鎖(A12.33): 隠れている間は届かない。相手の受信で消えない
 const rb=await V(A,([e,e2])=>{var o=null;BTG.nodes.forEach(N=>{if(o||String(N.b)!==e.bd||!/Road/.test(N.terr))return;var h={bd:e.bd,col:N.c,row:N.r,lv:0};losMoveNeighborsColRow(N.c,N.r).forEach((n,d)=>{if(o||!n||!losRoadHexsideType({boardId:e.bd,col:N.c,row:N.r},{boardId:e.bd,col:n.col,row:n.row}))return;var k={bd:e.bd,col:n.col,row:n.row,lv:0};if(MF_FL.los(e2,h).blocked&&MF_FL.los(e2,k).blocked)o={k:e.bd+':'+N.c+':'+N.r,d:d,h:h,n:k};});});if(!o)return null;S_LOS.rbHexes={[o.k]:o.d};S_LOS.fSt['rb:'+o.k]=1;saveState();Draw();return o;},[W.e,W.e2]);console.log(JSON.stringify(rb));
 await T(A,5000);const nr=X=>V(X,()=>Object.keys(S_LOS.rbHexes||{}).length);Q('隠れた道路封鎖は届かない',[await nr(A),await nr(B),db().includes(rb.k+'":'+rb.d)],[1,0,false]);
 await V(B,([g,h])=>{S_LOS.smoke=S_LOS.smoke||{};var e=nmSideList(nmSuSide('SOV')).filter(x=>x.grp===g)[0];e.st.x=1;nmStSave(g);saveState();Draw();},[gs,W.e]);await T(A,5000);Q('相手から受け取っても消えない',await nr(A),1);
 Q('歩兵は隠れた道路封鎖を 0 MF で越える',await V(A,o=>MF_FRT.rbh({boardId:o.h.bd,col:o.h.col,row:o.h.row},o.n.bd,o.n.col,o.n.row),rb),true);
 await V(A,k=>mfFrKn('rb:'+k,1),rb.k);Q('見せたら届く',await wait(async()=>(await nr(B))===1),true);await T(A,3000);Q('相手の物になっている',await V(B,k=>!!S_LOS.fOp['rb:'+k],rb.k),true);
 await V(B,k=>{delete S_LOS.rbHexes[k];saveState();Draw();},rb.k);Q('相手が取り除いたら消える',await wait(async()=>(await nr(A))===0),true);
 // 隠れた鉄条網: 上に乗らない
 await V(A,k=>{S_LOS.wireHexes={[k]:1};S_LOS.fSt['wire:'+k]=1;delete (S_LOS.fKn||{})['wire:'+k];saveState();Draw();},K(W.c2));
 // HIP の砲の向き(A12.32)
 await V(A,h=>{nmSideList(nmSuSide('GER')).push({boardId:h.bd,col:h.col,row:h.row,veh:null,gun:'g_75pak40_ge',tca:null,facing:2,grp:null,ce:false,st:{conc:1},hip:1,hipAt:h.bd+':'+h.col+':'+h.row+'@2'});saveState();Draw();},W.c2);await T(A,2500);const gh=()=>V(A,()=>nmSideList(nmSuSide('GER')).filter(e=>e.gun).map(e=>[e.hip?1:0,e.st.conc?1:0])[0]);Q('向きが同じなら HIP',await gh(),[1,1]);
 await V(A,()=>{nmSideList(nmSuSide('GER')).filter(e=>e.gun)[0].facing=3;Draw();});await T(A,2500);Q('向きを変えたら「?」',await gh(),[0,1]);
 // 中の部隊が見つかった時
 console.log('結果 OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,4));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});