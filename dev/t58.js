// v572 sample-ui37 同期(SK3 と同じ設定・Firebase・ライト・オール)。Firebase は偽物(このスクリプトの中)、2 台=2 ページ(BV126)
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
  await p.evaluate(()=>{localStorage.setItem('aslfull_nmMode','judge');SSEL('BV126');});await p.waitForTimeout(2500);
  await p.evaluate(()=>document.querySelectorAll('.modal-popup,#scnModal').forEach(e=>e.remove()));return {p,E,name,role};};
 const A=await mk('1P','p1'),B=await mk('2P','p2');const T=(X,t)=>X.p.waitForTimeout(t||900);
 // 0 メニュー・設定(未設定)
 await A.p.evaluate(()=>mfMenuOpen());await T(A);await A.p.screenshot({path:OUT+'sample-ui37-1.png'});
 await A.p.evaluate(()=>mfMnTab('sys'));await T(A,400);await A.p.screenshot({path:OUT+'sample-ui37-1b.png'});
 // 1 Firebase の設定は画面の欄に入れて「保存してつなぐ」
 for(const X of [A,B]){await X.p.evaluate((r)=>{document.getElementById('mfMn')&&document.getElementById('mfMn').remove();nmFbOpen();document.getElementById('nmFbI_url').value='https://fake-rtdb.example.com';document.getElementById('nmFbI_key').value='AIzaTEST';document.getElementById('nmFbI_room').value=r;},ROOM);
  if(X===A)await A.p.screenshot({path:OUT+'sample-ui37-3.png'});
  await X.p.evaluate(()=>nmFbTest());await T(X,1500);console.log(X.name,'test:',await X.p.evaluate(()=>document.getElementById('nmFbMsg').innerText));
  await X.p.evaluate(()=>{nmFbSave();document.getElementById('nmFb').remove();});await T(X,1500);
  await X.p.evaluate((r)=>{nmSyRole(r);nmMyNatSet(r==='p1'?'GER':'SOV');nmJsSet('lite');},X.role);}
 await A.p.evaluate(()=>nmSyCfgOpen());await T(A,1500);await A.p.screenshot({path:OUT+'sample-ui37-2.png'});await A.p.evaluate(()=>nmSyCfgClose());
 const st=X=>X.p.evaluate(()=>JSON.stringify({role:nmsRole(),nat:nmMyNatNow(),lv:nmJsLv(),mode:nmsMode(),fb:nmFbStat(),err:NM_FB.err,turn:nmAsTurnLbl(S.turn),grp:Object.keys((S.savedGroups||{})[S.scen.sel]||{}).join(','),f:(S_LOS.friendHexes||[]).map(e=>(e.grp||e.veh)+'@'+e.col+','+e.row+(e.st&&e.st.mv?'m':'')+(e.veh?'f'+e.facing+'t'+e.tca+JSON.stringify(e.st):'')).join(' '),e:(S_LOS.enemyHexes||[]).map(e=>(e.grp||e.veh)+'@'+e.col+','+e.row).join(' '),smoke:Object.keys(S_LOS.smoke||{}).length,res:JSON.stringify(S_LOS.residFP||{}),wr:Object.keys(S_LOS.wreckHexes||{}).length}));
 // 2 ライト: 編成とターン
 const mkG=(X,nat,lab,col,row)=>X.p.evaluate(([nat,lab,col,row])=>{var slot=nmGeFreeSlot();nmGeAddCore(slot,nat,'mmc',lab);nmGeSync(slot);nmSideList(nmSuSide(nat)).push({boardId:'1',col:col,row:row,st:{},grp:slot});saveState();Draw();nmAsKick();return slot+' '+JSON.stringify((S.savedGroups[S.scen.sel][slot]||{}).pickerItems||[]).slice(0,120);},[nat,lab,col,row]);
 console.log('A grp',await mkG(A,'GER','4-6-7[1]',29,5));console.log('B grp',await mkG(B,'SOV','4-4-7[1]',31,5));
 await T(A,7000);console.log('LITE A',await st(A));console.log('LITE B',await st(B));
 await A.p.evaluate(()=>mfTurn(1));await T(A,7000);console.log('TURN B',JSON.parse(await st(B)).turn,'/ A',JSON.parse(await st(A)).turn);
 // 3 オール
 for(const X of [A,B])await X.p.evaluate(()=>nmJsSet('all'));await T(A,8000);console.log('ALL A',await st(A));console.log('ALL B',await st(B));
 await A.p.evaluate(()=>{S_LOS.wreckHexes['1:32:6']=1;mfResPut('1',30,5,8);S_LOS.friendHexes.push({boardId:'1',col:28,row:6,veh:'afv_pz4f1_ge',facing:1,tca:2,ce:true,st:{stun:1}});S_LOS.friendHexes.concat(S_LOS.enemyHexes).forEach(e=>{if(e.grp&&!/^相手/.test(e.grp)){e.col=30;e.row=7;(e.st=e.st||{}).mv=1;}});saveState();Draw();});await T(A,7000);console.log('MOVE B',await st(B));
 // 相手のカウンターは動かせない
 await B.p.evaluate(()=>{S_LOS.friendHexes.concat(S_LOS.enemyHexes).forEach(e=>{if(/^相手/.test(e.grp))e.col=1;});saveState();});console.log('LOCK B',await st(B),await B.p.evaluate(()=>(document.getElementById('btToast')||{}).textContent));
 await A.p.evaluate(()=>mfSync());await T(A);await A.p.screenshot({path:OUT+'sample-ui37-4.png'});await B.p.evaluate(()=>{Draw();});await T(B);await B.p.screenshot({path:OUT+'sample-ui37-5.png'});
 // 相手の部隊の判定結果(混乱)が相手の iPad に届く
 await B.p.evaluate(()=>{var g=S.savedGroups[S.scen.sel]['相手A'];g.pickerItems[0].broken=true;saveState();nmAsKick();});await T(B,9000);console.log('EDIT A',await A.p.evaluate(()=>JSON.stringify(S.savedGroups[S.scen.sel].A.pickerItems)),'/ B',await B.p.evaluate(()=>JSON.stringify(S.savedGroups[S.scen.sel]['相手A'].pickerItems)));
 // 対戦記録: 部隊のファイルを壊さない
 console.log('REC',await A.p.evaluate(async()=>{S.scen.records=[{id:'r1',scenId:'BV126',p1:'x',p2:'y',result:'p1',updatedAt:1}];GIST_SYNC(true);await new Promise(r=>setTimeout(r,2500));return S.scen.gistSyncStatus;}),Object.keys(DB.aslfull[ROOM]).map(k=>k+':'+String(DB.aslfull[ROOM][k].c).slice(0,28)).join(' | '));
 // 4 開き直し(残るか)・シナリオ切替と戻り
 await A.p.reload();await T(A,8000);console.log('RELOAD A',await st(A));
 await A.p.evaluate(()=>{nmJsSet('none');SSEL('BV131');});await T(A,3000);console.log('SWAP A',await st(A));await A.p.evaluate(()=>SSEL('BV126'));await T(A,3500);console.log('BACK A',await st(A));
 // 引き継ぎ: 3 台目が 1P を引き継ぐ
 const C=await mk('3','p1');await C.p.evaluate((r)=>{nmFbSet('url','https://fake-rtdb.example.com');nmFbSet('key','AIzaTEST');nmFbSet('room',r);nmFbSet('on','1');nmGsTakeover('p1');},ROOM);await T(C,4000);console.log('TAKE C',await st(C),await C.p.evaluate(()=>(document.getElementById('btToast')||{}).textContent));A.E.push(...C.E);
 console.log('DB',Object.keys((DB.aslfull||{})[ROOM]||{}).join(' '),'root',Object.keys(DB).join(','),'writes',wr);
 console.log('LOG',await B.p.evaluate(()=>OpLogBuildText().split('同期のログ')[1].slice(0,1500)));
 console.log('ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,6).join('\n'));await b.close();})();
