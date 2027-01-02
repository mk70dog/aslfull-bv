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
  await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');localStorage.setItem('aslfull_mmhint','1');SSEL('ASLH');});await p.waitForTimeout(2500);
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
 await V(B,()=>btEnsureGraph());await G(B,'SOV',[['mmc','4-4-7[1]']],26,4);await done(B);await T(B,1500);await done(A);await T(A,1500);await G(A,'GER',[['mmc','4-6-7[1]']],22,4,{conc:true});await done(A);await T(A,2000);await done(B);await T(B,1500);await done(A);await T(A,2500);for(let i=0;i<4&&(await st(A)).k<3;i++){await done(B);await T(B,1500);await done(A);await T(A,1500);}Q('開始',[(await st(A)).k,(await st(B)).k],[3,3]);console.log(JSON.stringify(await st(A)));


 const S=(X,nat)=>V(X,nat=>nmSideList(nmSuSide(nat)).map(e=>({h:losHexNameFromColRow(e.col,e.row),clk:!!(e.st||{}).clk,fm:!!(e.st||{}).fm,f:(e.st||{}).fired||'',c:e.grp?nmGeList(e.grp).items.map(x=>x.conc||x.msk?1:0).join(''):'',ck:MF_NV.ck(e)})),nat);
 await T(A,2500);await V(A,()=>{mfNt('open');mfNv('ck');mfNt('close');});await T(A,800);console.log('A',JSON.stringify(await S(A,'GER')));Q('独の端末で Cloaking',(await S(A,'GER'))[0].ck,true);
 await wait(async()=>{const r=await S(B,'GER');return r[0]&&r[0].ck;},20000);console.log('B から見た独',JSON.stringify(await S(B,'GER')));Q('ソ連の端末でも Cloaking と分かる',((await S(B,'GER'))[0]||{}).ck,true);no('Cloaking の中身',/4-6-7/);
 Q('ソ連はまだ動けない(Cloaking は既知でない)',(await S(B,'SOV'))[0].fm,false);
 // Jitter: 独の端末から、ソ連の部隊が撃つ
 await V(A,()=>{MF_NT.s().ga=1;var e=nmSideList(nmSuSide('SOV'))[0];MF_NT.s().jf={k:String(e.boardId)+':'+e.col+':'+e.row,sd:nmSuSide('SOV'),d:2,h:'4:22:4',id:'t'};saveState();nmAsKick();MF_ON.push();});
 await wait(async()=>(await S(B,'SOV'))[0].f==='臨機',20000);Q('ソ連の端末で撃った印',(await S(B,'SOV'))[0].f,'臨機');await wait(async()=>(await S(A,'SOV'))[0].f==='臨機',20000);Q('独の端末にも',(await S(A,'SOV'))[0].f,'臨機');Q('済みの印も届く',await (async()=>{await wait(async()=>await V(A,()=>!!(MF_NT.s().jf||{}).ok),15000);return V(A,()=>!!(MF_NT.s().jf||{}).ok);})(),true);
 // 攻撃された所は、ソ連の端末が読む
 await V(A,()=>{var e=nmSideList(nmSuSide('SOV'))[0];MF_NTA({bd:String(S_LOS.boards[0].id),col:nmSideList(nmSuSide('GER'))[0].col,row:nmSideList(nmSuSide('GER'))[0].row,lv:0},{bd:String(e.boardId),col:e.col,row:e.row,lv:0});saveState();nmAsKick();MF_ON.push();});
 await wait(async()=>(await S(B,'SOV'))[0].fm,20000);Q('攻撃されて動ける',(await S(B,'SOV'))[0].fm,true);await wait(async()=>!(await V(A,()=>Object.keys(MF_NT.s().at||{}).length)),20000);Q('攻撃の記録は消える',await V(A,()=>Object.keys(MF_NT.s().at||{}).length),0);Q('独が攻撃した印',await V(B,()=>MF_NT.s().atk),1);
 console.log('結果 OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.slice(0,3),B.E.slice(0,3));await b.close();})().catch(e=>{console.log("STK",String(e.stack).slice(0,900));process.exit(1);});
