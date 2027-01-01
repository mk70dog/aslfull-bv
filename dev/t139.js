// v639 sample-ui104 オンライン対戦: 要塞の隠し配置(A12.33)
const {chromium}=require('playwright');const OUT=process.env.OUT||'/home/claude/aslfull-bv/samples/';
(async()=>{const b=await chromium.launch();const DB={};let wr=0;const ROOM='testroom1234567890abcdef';
 const seg=p=>p.split('/').filter(Boolean),setP=(p,v)=>{const s=seg(p);let o=DB;for(let i=0;i<s.length-1;i++){o[s[i]]=o[s[i]]||{};o=o[s[i]];}if(v==null)delete o[s[s.length-1]];else o[s[s.length-1]]=v;},getP=p=>{let o=DB;for(const s of seg(p)){if(!o||typeof o!=='object')return null;o=o[s];}return o===undefined?null:o;};
 const mk=async(name,role)=>{const ctx=await b.newContext({viewport:{width:1180,height:820}});const p=await ctx.newPage();const E=[];p.on('console',m=>false&&console.log('cand',m.text()));p.on('pageerror',x=>E.push(name+' '+String(x&&x.stack||x).slice(0,400)));const CO={'Access-Control-Allow-Origin':'*'};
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
  await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('BV4');});await p.waitForTimeout(2500);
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
 await V(B,()=>btEnsureGraph());await G(B,'SOV',[['mmc','6-2-8[E]']],26,4);await done(B);await T(B,1500);await done(A);await T(A,1500);await G(A,'GER',[['mmc','4-6-7[1]']],22,4);await done(A);await T(A,2000);await done(B);await T(B,1500);await done(A);await T(A,2500);for(let i=0;i<4&&(await st(A)).k<3;i++){await done(B);await T(B,1500);await done(A);await T(A,1500);}Q('開始',[(await st(A)).k,(await st(B)).k],[3,3]);console.log(JSON.stringify(await st(A)));
 const L=X=>V(X,()=>MF_SW.l().map(q=>({id:q.id,h:q.b+losHexNameFromColRow(q.c,q.r),lost:q.lost||0,go:q.go?q.go.lost+1:0,em:MF_SW.em(q),out:q.out||0,n:q.E.length})));const pan=X=>V(X,()=>(document.getElementById('mfSx')||{}).innerText||'');
 for(const X of [A,B])await V(X,()=>btEnsureGraph());
 // ソ連軍(B)の MPh まで進める
 for(let i=0;i<22;i++){const s=await st(A);const m=s.t.split('/');const nat=await V(B,()=>{var e=MF_ON3.mine()[0];var r=MF_SWROW(e,nmSuSide('SOV'));return r&&r[3];});if(nat==='sewer')break;await done(A);await T(A,700);await done(B);await T(B,900);}
 console.log(JSON.stringify(await st(A)),JSON.stringify(await st(B)));const g=await V(B,()=>MF_ON3.mine()[0].grp);Q('B は入れる',await V(B,()=>MF_SWROW(MF_ON3.mine()[0],nmSuSide('SOV'))[3]),'sewer');
 await V(B,()=>MF_SWGO(null,nmSuSide('SOV'),MF_ON3.mine()[0]));await T(B,500);await V(B,()=>{mfSw('d',6);mfSw('decl','');});await wait(async()=>(await L(A)).length===1,20000);let a=await L(A),bb=await L(B);console.log(JSON.stringify(a),JSON.stringify(bb));Q('A にも下水道の札',[a.length,a[0]&&a[0].go],[1,2]);Q('A の地図からソ連軍が消えた',await V(A,()=>nmSideList(nmSuSide('SOV')).length),0);
 await V(A,()=>mfSw('open'));await T(A,400);let t=await pan(A);console.log('A:',t.replace(/\n/g,'|'));Q('A には中身が出ない・行き先を選べる',/Sewer \?/.test(t)&&!/6-2-8/.test(t)&&/行き先を選ぶ/.test(t),true);await shot(A,'01');
 Q('B は選べない',await V(B,()=>{var q=MF_SW.l()[0],i=MF_SW.dest(q)[1];mfSw('to',q.id,i);return !!MF_SW.l()[0].go;}),true);
 const pick=await V(A,()=>{var q=MF_SW.l()[0],h=[].concat(MF_SW.dest(q)).filter(i=>BTG.nodes[i].b+losHexNameFromColRow(BTG.nodes[i].c,BTG.nodes[i].r)==='1Z7')[0];mfSw('pick',q.id);mfSw('to',q.id,h);return h;});await wait(async()=>(await L(B))[0].h==='1Z7',20000);Q('A が決めた行き先が B に',[(await L(B))[0].h,(await L(B))[0].lost,(await L(B))[0].n],['1Z7',1,1]);
 // A の部隊を 1Z7 に(3 個分隊)
 await V(A,()=>{var e=MF_ON3.mine()[0],h=losHexNameToColRow('Z7');e.col=h.col;e.row=h.row;var k=e.grp;nmGeAddCore(k,'GER','mmc','4-6-7[1]');nmGeAddCore(k,'GER','mmc','4-6-7[1]');nmGeSync(k);nmStSave(k);MF_ON.push();});await T(A,3500);
 await V(B,()=>{var q=MF_SW.l()[0];mfSw('d',6);mfSw('em',q.id);});await T(B,500);console.log(JSON.stringify(await L(B)),JSON.stringify(await V(B,()=>MF_SW.l()[0].drm)));Q('発見(B)',(await L(B))[0].em,'dis');
 await wait(async()=>(await V(A,()=>nmSideList(nmSuSide('SOV')).length))===1,20000);console.log('A の目標',JSON.stringify(await V(A,()=>nmSideList(nmSuSide('SOV')).map(e=>[e.grp,e.boardId,MF_FL.of(e),(e.st||{}).sw]))),JSON.stringify(await L(A)));
 Q('A の地図に目標が出る(階 −1)',await V(A,()=>nmSideList(nmSuSide('SOV')).map(e=>MF_FL.of(e))),[-1]);await V(A,()=>mfSw('open'));await T(A,400);Q('A に射撃のボタン',/Manhole から撃つ/.test(await pan(A)),true);await V(A,()=>mfSw('fire',MF_SW.l()[0].id,0));await T(A,1500);await V(A,()=>{[...document.querySelectorAll('button')].filter(b=>b.innerText.trim()==='OK').forEach(b=>b.click());});await V(A,()=>mfIjStep2());await T(A,900);t=await V(A,()=>document.body.innerText.replace(/\n+/g,'|'));console.log((t.match(/FP \d+ →[^|]*\|[^|]*\|/)||[])[0]);Q('24 FP −2',/FP 24 → 24列\s*DRM -2/.test(t),true);await shot(A,'02');
 // 振って混乱させる: B の部隊が除去される
 await V(A,()=>{mfIjFx;});await V(A,()=>mfIjClose());await V(A,()=>mfSw('close'));
 // DFPh を過ぎたら B が下水道へ戻す
 for(let i=0;i<6;i++){const s=await st(B);console.log('進む',JSON.stringify(s));if(/aph|afph|rtph/.test(s.t))break;await done(A);await T(A,800);await done(B);await T(B,1200);}console.log(JSON.stringify(await st(B)));await wait(async()=>(await L(B))[0]&&(await L(B))[0].out===0&&(await V(A,()=>nmSideList(nmSuSide('SOV')).length))===0,20000);Q('戻った',[(await L(B)).map(q=>[q.out,q.n]),await V(A,()=>nmSideList(nmSuSide('SOV')).length)],[[[0,1]],0]);
 console.log('q',JSON.stringify(await V(B,()=>MF_SW.l()[0])),JSON.stringify(await V(A,()=>MF_SW.l()[0])),JSON.stringify(await V(B,()=>nmSideList(nmSuSide('SOV')))),JSON.stringify(await st(B)));await V(B,()=>Draw());await T(B,1500);console.log('q2',JSON.stringify(await V(B,()=>MF_SW.l()[0])));
 console.log('結果 OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.slice(0,3),B.E.slice(0,3));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
