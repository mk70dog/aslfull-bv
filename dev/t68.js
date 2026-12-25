// v581 sample-ui46 オンライン対戦 6(2 台・偽 Firebase): 隠蔽・HIP・ダミーの中身が相手にも DB にも出ない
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
 const gs=await G(B,'SOV',[['mmc','4-4-7[1]'],['mmc','4-4-7[1]']],31,5);await done(B);await k(1);
 // A(独): 混ざったスタック・全部隠蔽・HIP・ダミー・隠蔽した車両
 const gm=await G(A,'GER',[['smc','9-1'],['mmc','4-6-7[1]'],['mmc','5-4-8[1]']],29,5);await V(A,g=>{var L=nmGeList(g).items;L[2].conc=true;var a=nmGeActive(g);var sv=nmGeSaved(g);sv.sw=['mmg_0','lmg_0'];sv.swOwner={mmg_0:L[2].pid,lmg_0:L[1].pid};if(a){a.sw=sv.sw.slice();a.swOwner=Object.assign({},sv.swOwner);}saveState();},gm);
 const gc=await G(A,'GER',[['smc','8-1'],['mmc','4-4-7[2]']],27,7,{conc:true});const gh=await G(A,'GER',[['mmc','2-4-7[1]']],30,8);
 await V(A,()=>{var id=AFV_DATA.filter(v=>v.nat==='GER')[0].id;window.__v=id;nmSideList(nmSuSide('GER')).push({boardId:S_LOS.boards[0].id,col:26,row:3,veh:id,gun:null,tca:0,facing:2,grp:null,ce:true,st:{conc:1}});saveState();Draw();});const vid=await V(A,()=>window.__v);
 console.log('行',await rm(A,gh),'/',await rm(A,gc),'/',await rm(A,vid));Q('HIP にする',await hip(A,gh,'hip'),'ok');Q('HIP の行',/HIP をやめる/.test(await rm(A,gh)),true);
 Q('ダミーの行',await V(A,()=>/ダミーの「\?」を置く/.test(document.getElementById('mfOnl').innerText)||(MF_ON.ui(),/ダミーの「\?」を置く/.test(document.getElementById('mfOnl').innerText))),true);
 await V(A,()=>mfDmy());await T(A,700);await shot(A,'sample-ui46-1');const gd=await V(A,()=>{var k=NM_SUPL&&NM_SUPL.slot;nmSideList(nmSuSide('GER')).push({boardId:S_LOS.boards[0].id,col:30,row:2,grp:k,st:{}});nmSuPlaceEnd();var s=document.getElementById('nmSu');if(s)s.remove();NM_SU=null;saveState();Draw();return k;});Q('ダミー',!!gd,true);
 await T(A,800);await V(A,()=>{NM_SU=null;Draw();});await shot(A,'sample-ui46-2');
await T(A,5000);no('配置中の中身',/"(8-1|5-4-8\[1\]|2-4-7\[1\]|4-6-7\[1\]|9-1)"/);no('配置中の地図',/friendHexes":\[\{/);
 await done(A);await k(2);await T(B,2500);Q('開始前の一番上',await V(B,()=>(MF_ON.opp().pos||[]).map(q=>q[4]).sort().join()),'?,?,?,u:9-1');no('HIP のヘクス',/"2-4-7/);await shot(B,'sample-ui46-3');
 await done(A);await done(B);Q('開始',await k(3),true);
 Q('届く',await wait(async()=>(await opE(B,29,5))[0]==='9-1+4-6-7[1]+?/1'&&(await opE(B,27,7))[0]==='?/0'),true);console.log(await opE(B,29,5),await opE(B,27,7),await opE(B,26,3));
 Q('車両は「?」',await opE(B,26,3),['?/0']);Q('ダミーは「?」',await opE(B,30,2),['?/0']);Q('HIP は無い',await opE(B,30,8),[]);await T(A,3500);
 no('隠した名前',/"(8-1|5-4-8\[1\]|4-4-7\[2\]|2-4-7\[1\]|ダミー)"|mmg_0|"dmy"|"hip"/);Q('DB に車両が出ない',dbt().indexOf(vid)<0,true);
 await V(B,()=>Draw());await T(B,600);await shot(B,'sample-ui46-4');await V(A,()=>Draw());await T(A,500);await shot(A,'sample-ui46-5');
 // 相手の「?」のメニュー・こちらで変えても戻る
 await V(B,()=>{var s=nmSuSide('SOV')==='f'?'e':'f',e=nmSideList(s).filter(x=>x.col===27&&x.row===7)[0];nmGeList(e.grp).items[0].conc=false;nmGeList(e.grp).items.push({kind:'mmc',label:'X',pid:3});saveState();nmGsSync({auto:1});});await T(B,4500);Q('相手が「?」を変えても戻る',[(await opE(B,27,7))[0],await V(A,g=>nmGeList(g).items.map(x=>x.label+(x.conc?'?':'')).join(),gc)],['?/0','8-1?,4-4-7[2]?']);
 Q('「?」のメニュー',await V(B,()=>{var s=nmSuSide('SOV')==='f'?'e':'f',e=nmSideList(s).filter(x=>x.col===27&&x.row===7)[0];return /中は見られません/.test(MF_ON.mskMenu({eh:e,sd:s},0));}),true);
 const ph=async(who,t)=>{for(const X of who)await done(X);Q('→'+t,await wait(async()=>(await st(A)).t===t&&(await st(B)).t===t),true);};
 const ab=(X,a,b)=>V(X,([a,b])=>{var i=S_LOS.boards[0].id,x=losColRowToGlobalCanon(i,a[0],a[1]),y=losColRowToGlobalCanon(i,b[0],b[1]);S_LOS.pxA={x:x.x,y:x.y};S_LOS.pxB={x:y.x,y:y.y};LosRunPixel();Draw();},[a,b]);
 await ph([A,B],'1/0/pfph');await ph([A],'1/0/mph');
 // 隠蔽した部隊の移動・HIP の移動
 const mvS=(X,g)=>V(X,g=>{var sd=nmSuSide('GER'),e=nmSideList(sd).filter(x=>x.grp===g)[0];mfMvStart(sd,e);if(!S_LOS.routeMode)LosToggleRouteMode();S_LOS.route={hexes:[{boardId:String(e.boardId),col:e.col,row:e.row,cost:0,moveCum:0,cum:0,terrain:'OpenGround'}],totalCost:0};Draw();return !!MF_MVA();},g);
 const stp=(c,r)=>V(A,([c,r])=>{var R=S_LOS.route,L=R.hexes[R.hexes.length-1];R.hexes.push({boardId:L.boardId,col:c,row:r,cost:1,moveCum:L.moveCum+1,cum:L.moveCum+1,terrain:'OpenGround'});R.totalCost=L.moveCum+1;Draw();return S_LOS.route.hexes.length;},[c,r]);
 Q('HIP の移動は「?」で出る',[await mvS(A,gh),await V(A,g=>{var e=MF_ON3.mine().filter(x=>x.grp===g)[0];return [!!e.hip,nmGeList(g).items[0].conc];},gh)],[true,[false,true]]);await V(A,()=>mfMvCancel());Q('「?」が現れる',await wait(async()=>(await opE(B,30,8))[0]==='?/0'),true);
 await V(A,g=>{var e=MF_ON3.mine().filter(x=>x.grp===g)[0];e.hip=1;e.hipAt=String(e.boardId)+':'+e.col+':'+e.row;saveState();Draw();},gh);Q('(戻す)',await wait(async()=>!(await opE(B,30,8)).length),true);
 await mvS(A,gc);await stp(28,7);Q('動く「?」の名前',await wait(()=>V(B,()=>{MF_ON.ui();var x=MF_ON.opp().x;return !!(x&&x.mv&&x.mv.q>0&&x.mv.n==='「?」'&&!x.mv.cap);})),true);await T(B,500);await shot(B,'sample-ui46-6');
 await V(B,()=>mfOnFf('pass'));await wait(()=>V(A,()=>MF_ON2.acked()));await V(A,()=>mfMvEnd());await wait(()=>V(B,()=>{var x=MF_ON.opp().x;return x.mv&&x.mv.st===2;}));await V(B,()=>mfOnFf('pass'));await wait(()=>V(A,()=>MF_ON2.acked()));
 await ph([A],'1/0/mph');await wait(()=>V(B,()=>MF_ON.need().r));await ph([B],'1/0/dfph');
 // 「?」・何もいないヘクス・ダミーを撃つ
 const fire=async(b)=>{await ab(B,[31,5],b);await V(B,()=>{mfIjOpen();mfIjStep2();});await T(B,900);const hf=await V(B,()=>(document.body.innerText.match(/隠蔽\/HIP ×½/g)||[]));await V(B,()=>{var q=[...document.querySelectorAll('.rmB')].filter(b=>/臨機射撃していない/.test(b.innerText))[0];if(q)q.click();});await T(B,300);await V(B,()=>{mfIjDie('rd',1);mfIjDie('wd',2);});await T(B,900);const s=await V(B,()=>{var b=[...document.querySelectorAll('button')].filter(x=>/を相手に送る/.test(x.innerText))[0];if(!b)return null;var t=b.innerText;b.click();return t;});return [hf,s];};
 const los=await V(B,async()=>{var i=S_LOS.boards[0].id,a=losColRowToGlobalCanon(i,31,5),o={};await Promise.all(S_LOS.boards.map(b=>losLoadBoard(b.id)));[[28,7],[30,8],[30,2],[29,5],[28,4],[29,4],[28,5]].forEach(h=>{var b=losColRowToGlobalCanon(i,h[0],h[1]),r=losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason);o[h.join()]=r&&!r.blocked;});return o;});console.log('LOS',JSON.stringify(los));
 await V(A,g=>{var e=MF_ON3.mine().filter(x=>x.grp===g)[0];e.col=28;e.row=4;saveState();Draw();MF_ON.push();},gc);Q('「?」が動いた先',await wait(async()=>(await opE(B,28,4))[0]==='?/0'),true);
 const f1=await fire([28,4]);console.log('?を撃つ',f1);await T(B,300);const f1b=await V(B,()=>MF_ON2.x().od.length);console.log('od',f1b);
 if(f1[1]){Q('½ が入る',f1[0].length>0,true);Q('頼みが届く',await wait(()=>V(A,()=>MF_ON2.x().pend.length===1)),true);await T(A,500);await shot(A,'sample-ui46-7');await V(A,()=>mfOnPend(MF_ON2.x().pend[0].id));await T(A,900);await V(A,()=>{var G=MF_MG.g();if(G.kia&&!G.kia.done){G.units.forEach((u,i)=>mfKiaDr(u.pid,i?6:2));mfKiaGo();}MF_MG.g().units.filter(u=>!u.gone&&!u.res).forEach(u=>mfMgDr(u.pid,4));mfMcClose();});Q('PTC 以上で「?」が外れて見える',await wait(async()=>/4|8-1/.test((await opE(B,28,4))[0]||'')&&!/\?/.test((await opE(B,28,4))[0])),true);console.log(await opE(B,28,4));}
 await V(B,h=>{var b=S_LOS.boards[0].id;MF_ON2.x().od.push({id:'t1',t:'NMC',ci:3,h:[String(b),20,2],n:'x'},{id:'t2',t:'NMC',ci:3,h:[String(b),30,8],n:'x'},{id:'t3',t:'1MC',ci:3,h:[String(b),30,2],n:'x'});MF_ON.push();},0);
 Q('いないヘクスは黙って済む',await wait(()=>V(A,()=>MF_ON2.x().pend.map(q=>q.id).sort().join()==='t2,t3')),true);Q('ダミーの札',await wait(()=>V(A,()=>/士気 7 で振る/.test((document.getElementById('mfOnEv')||{}).innerText||''))),true);await T(A,300);await shot(A,'sample-ui46-8');
 await V(A,()=>mfDmyR('t3','rm'));Q('ダミーが消える',await wait(async()=>!(await opE(B,30,2)).length),true);await V(A,()=>mfOnPend('t2',1));
 const f2=await fire([29,4]);console.log('何もいないヘクス',f2);Q('空は ½・送れる',[f2[0].length>0,/を相手に送る/.test(f2[1]||'')],[true,true]);await V(B,()=>{try{mfIjClose();}catch(e){}S_LOS.pxA=S_LOS.pxB=null;Draw();});
 // 撃った HIP
 await ph([B],'1/0/afph');await ab(A,[30,8],[31,5]);await V(A,()=>logResult(()=>({tabLbl:'射撃(AFPh)',text:'2-4-7 FP2 '+diceEmojiStr(3,4)+'→7 : 効果なし',color:'#8899aa'})));Q('LOS の外で撃った HIP は残る(v582 から自動)',await V(A,g=>!!MF_ON3.mine().filter(x=>x.grp===g)[0].hip,gh),true);await V(A,()=>{S_LOS.pxA=S_LOS.pxB=null;Draw();});await T(A,400);await shot(A,'sample-ui46-9');
 Q('知らせに名前と位置が出ない',await wait(()=>V(B,()=>{var e=MF_ON2.x().log[0]||{};return /「\?」 FP2/.test(e.x)&&/^\? →/.test(e.h);})),true);await hip(A,gh,'all');Q('全部見せる',await wait(async()=>(await opE(B,30,8))[0]==='2-4-7[1]/0'),true);
 // 白兵戦(A11.19)
 await ph([A],'1/0/rtph');await done(A);await wait(()=>V(B,()=>MF_ON.need().r));await ph([B],'1/0/aph');Q('突撃前はまだ「?」',(await opE(B,29,5))[0],'9-1+4-6-7[1]+?/1');await V(B,g=>{var e=MF_ON3.mine().filter(x=>x.grp===g)[0];e.col=29;e.row=5;saveState();Draw();MF_ON.push();},gs);await wait(async()=>(await opE(A,29,5)).length===1);await ph([A],'1/0/ccph');
 Q('白兵戦では中身を見せる',await wait(async()=>(await opE(B,29,5))[0]==='9-1+4-6-7[1]+5-4-8[1]/2'),true);Q('隠蔽は残る',await V(B,()=>{var s=nmSuSide('SOV')==='f'?'e':'f',e=nmSideList(s).filter(x=>x.col===29&&x.row===5)[0];return nmGeList(e.grp).items.map(x=>!!x.conc);}),[false,false,true]);
 // Melee への射撃(A7.212): 頼まれた側が両方の部隊を判定し、相手の部隊にも入る(v589)
 await V(B,()=>{MF_ON2.x().od.push({id:'m1',t:'NMC',ci:3,h:[String(S_LOS.boards[0].id),29,5],n:'x',i:0});MF_ON.push();});await wait(()=>V(A,()=>MF_ON2.x().pend.some(q=>q.id==='m1')));await V(A,()=>mfOnPend('m1'));await T(A,700);const mu=await V(A,()=>MF_MG.g().units.map(u=>u.nat));console.log('Melee',mu.join());Q('両方の部隊',new Set(mu).size,2);await V(A,()=>{var G=MF_MG.g(),o=[0,1].flatMap(k=>G.units.filter(u=>(u.kind==='smc'?0:1)===k));o.forEach(u=>mfMgDr(u.pid,u.nat==='SOV'?11:3));mfMcClose();});Q('相手の部隊に混乱が届く',await wait(()=>V(B,g=>nmGeList(g).items.some(x=>x.broken),gs)),true);
 await V(B,()=>mfOnOrdO('NMC',3,[String(S_LOS.boards[0].id),29,5,0]));Q('砲撃の頼みが届く',await wait(()=>V(A,()=>MF_ON2.x().pend.some(q=>q.o===1))),true);await V(A,()=>mfOnPend(MF_ON2.x().pend.filter(q=>q.o===1)[0].id));await T(A,700);Q('撃った側(ソ連)だけ士気 −1',await V(A,()=>MF_MG.g().fr===nmSuSide('SOV')&&new Set(MF_MG.g().units.map(u=>u.nat)).size===2),true);await V(A,()=>mfMcClose());
 await V(A,()=>{MF_WDT.m()['1:29:5:0']={on:1,g:{GER:['A']},v:0,t:'x',at:Date.now()};MF_ON.push();});Q('混戦の印が届く',await wait(()=>V(B,()=>!!(MF_WDT.m()['1:29:5:0']||{}).on)),true);
 Q('ターンの終わりに取る',await V(A,()=>{MF_ON.ui();var b=/隠蔽「\?」を取る/.test(document.getElementById('mfOnl').innerText);mfConG();var n=!!document.getElementById('mfConG'),R=MF_CON.cand(nmSuSide('GER')).map(o=>o.n+':'+(o.c||o.no));mfConGa('x');console.log(R.join(' | '));return [b,n,R.length>0&&R.every(x=>!/undefined/.test(x))];}),[true,true,true]);Q('相手には出ない',await V(B,()=>{MF_ON.ui();return /を取る/.test(document.getElementById('mfOnl').innerText);}),false);
 await V(A,()=>{MF_ON3.mine().filter(e=>e.grp&&!e.hip).forEach(e=>{if(e.col===28)MF_FL.put(e,1);});saveState();Draw();MF_ON.push();});Q('階が届く',await wait(()=>V(B,()=>{var s=nmSuSide('SOV')==='f'?'e':'f',e=nmSideList(s).filter(x=>x.col===28)[0];return !!e&&MF_FL.of(e)===1&&[...document.querySelectorAll('.flB')].some(q=>q.textContent==='2階');})),true);
 const gv=await G(A,'GER',[['mmc','4-6-7[1]']],0,0,{conc:true});await V(A,g=>{var c=losHexNameToColRow('X4'),e=MF_ON3.mine().filter(x=>x.grp===g)[0];e.col=c.col;e.row=c.row;saveState();Draw();MF_ON.push();},gv);const ow=X=>V(X,()=>MF_VC.owner(MF_VC.tg()[0]));Q('隠蔽の Control は自分だけ(未宣言)',await wait(async()=>(await ow(A))==='GER'),true);await T(A,4000);Q('相手には出ない',await ow(B),'SOV');
 await V(A,g=>{nmGeList(g).items.forEach(x=>{x.conc=false;});nmStSave(g);Draw();MF_ON.push();},gv);Q('見せたら相手にも',await wait(async()=>(await ow(B))==='GER'),true);await V(B,()=>mfVcV('n:t',3));Q('数も届く',await wait(()=>V(A,()=>MF_VC.cv('n:t')===3)),true);
 // 捕虜(A20): 降伏は捕まえる側の iPad が決める
 await V(A,()=>{var e=MF_ON3.mine().filter(x=>x.grp)[0],f=nmSideList(nmSuSide('SOV'))[0],h=MF_FL.hOf(f);MF_PW.take([MF_PW.rec(MF_PW.mk('GER','mmc','4-6-7[1]','SOV',h))],null,{nr:1,k:'cc'});});Q('相手に護衛の画面',await wait(()=>V(B,()=>/捕虜を取った/.test((document.getElementById('mfPw')||{}).innerText||''))),true);Q('自分には出ない',await V(A,()=>!document.getElementById('mfPw')),true);await V(B,()=>mfPwOk());Q('捕虜が届く',await wait(()=>V(A,()=>MF_PW.all().map(r=>r.s).join()==='pris'&&document.querySelectorAll('.pwB').length===1)),true);await V(B,()=>{var r=MF_PW.all()[0];r.s='free';r.pl=0;r.at=Date.now();MF_ON.push();});Q('放したら自分の側に出る',await wait(()=>V(A,()=>MF_ON3.mine().some(e=>e.grp&&nmGeList(e.grp).items.some(x=>x.kind==='una')))),true);
 // 包囲(A7.7): 撃った側の iPad が印を置き、持ち主が離れたら両方で消える
 const eh=await V(A,()=>{var e=MF_ON3.mine().filter(x=>x.grp&&!x.hip)[0];return [e.grp,MF_FL.hOf(e)];});await V(B,h=>{MF_ENC.set(h,'GER',1);MF_ON.push();},eh[1]);Q('包囲が届く',await wait(()=>V(A,h=>MF_ENC.at(h,'GER')==='fire',eh[1])),true);await V(A,g=>{var e=MF_ON3.mine().filter(x=>x.grp===g)[0],h=MF_FL.hOf(e);MF_ON3.mine().filter(x=>x.grp&&x.col===h.col&&x.row===h.row).forEach(x=>{x.row=x.row>4?x.row-3:x.row+3;});saveState();Draw();},eh[0]);Q('離れたら相手でも消える',await wait(()=>V(B,h=>{var r=S_LOS.vcCtl.q[h.bd+':'+h.col+':'+h.row+':'+(h.lv||0)];return !!r&&!r.on;},eh[1])),true);
 // 引き継ぎ
 await T(A,3500);await V(A,()=>{var s=S.scen.sel;S.savedGroups[s]={};S_LOS.friendHexes=[];S_LOS.enemyHexes=[];nmGsTakeover('p1');});Q('引き継ぎで中身が戻る',await wait(()=>V(A,([g,v])=>nmGeList(g).items.map(x=>x.label).join()+'/'+MF_ON3.mine().filter(e=>e.veh===v).length==='9-1,4-6-7[1],5-4-8[1]/1',[gm,vid])),true);
 console.log('OK',ok,'NG',ng,'ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,6).join('\n'));await b.close();})();
