// v573 sample-ui38 セーブ・バックアップ・元に戻す・部隊のセーブ/ロード。Firebase は偽物(このスクリプトの中)、2 台=2 ページ(BV126)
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

 for(const X of [A,B])X.p.on('dialog',d=>d.accept());
 const st=X=>X.p.evaluate(()=>JSON.stringify({sc:S.scen.sel,turn:nmAsTurnLbl(S.turn),grp:Object.keys((S.savedGroups||{})[S.scen.sel]||{}).join(','),f:(S_LOS.friendHexes||[]).map(e=>(e.grp||e.veh)+'@'+e.col+','+e.row).join(' '),e:(S_LOS.enemyHexes||[]).map(e=>(e.grp||e.veh)+'@'+e.col+','+e.row).join(' '),res:Object.keys(S_LOS.residFP||{}).length,ent:Object.keys(S_LOS.entHexes||{}).length,sn:S.scenSnow,saves:nmJsvList().length,t:(document.getElementById('btToast')||{}).textContent}));
 const mkG=(X,nat,lab,col,row)=>X.p.evaluate(([nat,lab,col,row])=>{var slot=nmGeFreeSlot();nmGeAddCore(slot,nat,'mmc',lab);nmGeSync(slot);nmSideList(nmSuSide(nat)).push({boardId:'1',col:col,row:row,st:{},grp:slot});saveState();Draw();},[nat,lab,col,row]);
 await mkG(A,'GER','4-6-7[1]',29,5);await A.p.evaluate(()=>{S_LOS.friendHexes.push({boardId:'1',col:28,row:6,veh:'afv_pz4f1_ge',facing:1,ce:true,st:{}});mfTurn(1);mfResPut('1',30,5,8);S_LOS.entHexes={'1:29:5':{t:'foxhole'}};S.scenSnow=true;saveState();Draw();});await T(A);
 // 1 この iPad にセーブ → 変える → 再開(同じシナリオ・別のシナリオから)
 await A.p.evaluate(()=>{nmJsvOpen();nmJsvSave('local');});await T(A);await A.p.screenshot({path:OUT+'sample-ui38-1.png'});console.log('SAVE',await st(A));
 await A.p.evaluate(()=>{document.getElementById('nmJsv').remove();S.scenSnow=false;LosClearMapAll();mfTurn(1);});await T(A);console.log('CLR',await st(A));
 await A.p.evaluate(()=>nmDmOpen());await T(A);await A.p.screenshot({path:OUT+'sample-ui38-2.png'});await A.p.evaluate(()=>nmDmOpen('bk'));await T(A);await A.p.screenshot({path:OUT+'sample-ui38-3.png'});
 await A.p.evaluate(()=>nmBkRestore(0,0));await T(A);console.log('UNDO',await st(A));
 await A.p.evaluate(()=>{LosClearMapAll();SSEL('BV131');});await T(A,3000);console.log('131',await st(A));await A.p.evaluate(()=>nmJsvLoad(0));await T(A,4000);console.log('LOAD',await st(A));
 // 2 部隊のセーブ/ロード
 await A.p.evaluate(()=>{nmSuOpen('GER');NM_SU.svOpen=1;nmSuDraw();document.getElementById('nmSvName').value='防御案A';nmSvSave();});await T(A);await A.p.screenshot({path:OUT+'sample-ui38-4.png'});
 await A.p.evaluate(()=>{S.savedGroups[S.scen.sel]={};S_LOS.friendHexes=S_LOS.friendHexes.filter(e=>e.veh);nmSvLoad(0,1);nmSuClose();});await T(A);console.log('SV',await st(A));
 // 3 バックアップのファイル: 書き出し → 別の端末(B)で読む
 const [dl]=await Promise.all([A.p.waitForEvent('download'),A.p.evaluate(()=>nmBuExport(true))]);await dl.saveAs('/tmp/bu.json');console.log('FILE',dl.suggestedFilename());
 await B.p.evaluate(()=>nmBuOpen());await T(B);await B.p.setInputFiles('#nmBuFile','/tmp/bu.json');await T(B);await B.p.screenshot({path:OUT+'sample-ui38-5.png'});
 await B.p.evaluate(()=>nmBuRestore('replace'));await T(B,9000);console.log('BU B',await st(B));
 const [d2]=await Promise.all([A.p.waitForEvent('download'),A.p.evaluate(()=>nmJsvFileOut(nmJsvList()[0]))]);console.log('FILE',d2.suggestedFilename());
 // 4 2 台(同期オール): そろってセーブ・相手の OK で再開
 for(const X of [A,B])await X.p.evaluate(([r,role])=>{nmJsvPut([]);nmFbSet('url','https://fake-rtdb.example.com');nmFbSet('key','AIzaTEST');nmFbSet('room',r);nmFbSet('on','1');nmSyRole(role);nmMyNatSet(role==='p1'?'GER':'SOV');if(role==='p2'){S.savedGroups[S.scen.sel]={};S_LOS.friendHexes=[];S_LOS.enemyHexes=[];}nmJsSet('all');},[ROOM,X.role]);
 await mkG(B,'SOV','4-4-7[1]',31,5);await T(A,9000);console.log('2A',await st(A));console.log('2B',await st(B));
 await A.p.evaluate(()=>nmJsvSave('gh'));await T(A,6000);console.log('2SAVE A',await st(A),'B',await B.p.evaluate(()=>nmJsvList().map(x=>x.name+'/'+x.nat+'/'+(x.gh||0)).join()));
 await A.p.evaluate(()=>{S_LOS.friendHexes[0].col=27;saveState();});await B.p.evaluate(()=>{S_LOS.enemyHexes[0].col=33;saveState();});await T(A,7000);console.log('MOVED A',await st(A));
 await A.p.evaluate(()=>{nmJsvOpen();nmJsvLoad(0);});await T(A,6000);await B.p.screenshot({path:OUT+'sample-ui38-6.png'});await B.p.evaluate(()=>nmJsvAskOk());await T(A,9000);console.log('2LOAD A',await st(A));console.log('2LOAD B',await st(B));
 await A.p.evaluate(()=>{nmJsvPut([]);nmJsvGhLoad();});await T(A,3000);console.log('CLOUD A',await st(A));
 // 5 容量不足
 console.log('QUOTA',await A.p.evaluate(()=>{var L=[];for(var i=0;i<10;i++)L.push({at:i,scen:'BV126',reason:'t',map:{pad:'z'.repeat(10000)}});localStorage.setItem(NM_BK_KEY,JSON.stringify(L));var x='x'.repeat(20000),n=0;try{for(;;n++)localStorage.setItem('zz'+n,x);}catch(e){}S.zzPad='y'.repeat(60000);saveState();var r=JSON.stringify(NM_SAVE_ST);delete S.zzPad;for(;n>=0;n--)localStorage.removeItem('zz'+n);return r;}));
 console.log('ERR',A.E.length+B.E.length,A.E.concat(B.E).slice(0,6).join('\n'));await b.close();})();
