/* ---------- v619(sample-ui84): WP(白リン)の NMC(A24.31)と火つけ(A24.32) ----------
   WPG: h=ヘクス, id=煙のカウンター, src=gren|gun|mtr|oba, lv=手榴弾の階, by=置いた側, tem, ch, mv=動いている部隊だけ, dr=OBA の特別な DR(C3.76), done
   修正は TEM・CE とも「負」。CH と間接射撃の空中炸裂は TEM だけ正(C 列)。手榴弾の CH は MC の色付きの目が 6 の時、ユニットごと。 */
var WPG=null;
function wpAll(h){return ASLFULL_SMK_API.list().filter(function(c){return c.wp&&!c.drift&&String(c.bd)===String(h.bd)&&+c.col===+h.col&&+c.row===+h.row;});}
function wpCt(){return WPG&&ASLFULL_SMK_API.list().filter(function(c){return c.id===WPG.id;})[0]||null;}
function wpEnt(h,ind){var n=null;try{n=ASLFULL_ENT_AT(h.bd,h.col,h.row);}catch(e){}return n?ind?4:2:0;}
function wpAir(){return /^(mtr|oba)$/.test(WPG.src)&&(clTer(dcHk(WPG.h))||'').indexOf('Woods')>=0&&!/Road/.test(clTer(dcHk(WPG.h))||'');}
function wpTem(){var G=WPG;return G.tem!=null?G.tem:Math.max(cvTem(G.h)||0,wpEnt(G.h,/^(mtr|oba)$/.test(G.src)));}
function wpCh(){var G=WPG;return !!(G.src==='oba'?G.dr===2:G.src!=='gren'&&G.ch);}
function wpMv(){var M=null;try{M=MF_MVA();}catch(e){}return M&&!M.test&&rdPh()==='mph'&&rdHere(M.eh,{boardId:WPG.h.bd,col:WPG.h.col,row:WPG.h.row})?M:null;}
function wpOnly(){return WPG.mv!=null?WPG.mv:rdPh()==='mph'&&WPG.by!==nmSuSide(smPhs(smOrd()));} /* First Fire: 動いていない部隊は受けない(A24.31 EXC) */
window.mfWpOpen=function(o){var h={bd:String(o.bd),col:+o.col,row:+o.row},L=wpAll(h),c=o.id?L.filter(function(x){return x.id===o.id;})[0]:L[L.length-1];if(!c&&!o.src)return;if(c&&window.MF_SM)MF_SM.sub(c);
  WPG={h:h,id:c&&c.id,src:o.src||(c.typ==='gren'?'gren':c.src||'gun'),lv:o.lv||c&&c.lv0||0,by:o.by||nmSuSide(c&&c.own||smPhs(smOrd())),tem:o.tem!=null?o.tem:null,ch:!!o.ch,mv:null,dr:0,done:{}};
  try{mfRmClose();mfIjClose();}catch(e){}RY.open=true;RY.mode='wp';RY.miss=null;ryDraw();};
window.mfWpId=function(id){var c=ASLFULL_SMK_API.list().filter(function(z){return z.id===id;})[0];if(c)mfWpOpen({bd:c.bd,col:c.col,row:c.row,id:id});};
window.mfWp=function(k,v){var G=WPG;if(!G)return;if(k==='tem')G.tem=Math.max(-2,Math.min(6,wpTem()+v));else if(k==='dr'){G.dr=v||r2();G.f=null;}else{G[k]=v;if(k==='src'){G.tem=null;G.dr=0;var c=wpCt();if(c)c.src=v;}}ryDraw();};
/* 修正: n=普通, c=CH・空中炸裂。どちらも DR に足す数 */
function wpDm(cl,T){return cl==='ce'?T>2?{n:-T,c:T}:{n:-2,c:-2}:{n:-T,c:T};}
function wpAdj(D){var x=wpCh()||wpAir()&&WPG.src!=='gren';return {n:D.n,c:D.c,on:x?1:0,gr:WPG.src==='gren'?1:0};}
function wpSg(D){var a=wpAdj(D),v=a.on?a.c:a.n;return (v?sg(v):'±0')+(a.gr&&a.n!==a.c?'(色付きの目 6 なら '+sg(a.c)+')':'');}
function wpBtn(key,f,op){return op&&!f?'相手が判定する':(WPG.done[key]?'<b style="color:#5fd08a">✓ </b>':'')+obBtn(f,'NMC を判定 →');}
function wpRows(){var G=WPG,h0=G.h,out='',n=0,M=wpMv(),only=wpOnly(),mvi=function(g){return !only||M&&(M.veh?rfVid(g)===M.eh.vid:M.eh.grp===g);},lvs={};
  ['f','e'].forEach(function(s){lkGrps(h0,s).forEach(function(e){lvs[window.MF_FL?MF_FL.of(e):0]=1;});if(lkVehs({bd:h0.bd,col:h0.col,row:h0.row,lv:0},s).length)lvs[0]=1;});
  if(G.src==='gren')lvs=(function(o){if(lvs[G.lv])o[G.lv]=1;return o;})({});
  Object.keys(lvs).map(Number).filter(function(l){return l>=0&&l<=4;}).sort().forEach(function(l){var h={bd:h0.bd,col:h0.col,row:h0.row,lv:l};['f','e'].forEach(function(sd){var op=cvOpp(sd),T=wpTem(),U=lkUnits(h,sd,0,1).filter(function(u){return u.lk&&mvi(u.lk.g);}),r='',
      row=function(u,cl,D,t,x){if(!u||!u.length)return;n++;var key=[l,sd,cl,x&&x.v||''].join('|'),rc=cvRc(h,sd,Object.assign({cl:cl,one:1,wp:wpAdj(D)},G.src==='oba'?{oba:1,fs:G.by}:{},x||{}));if(only&&M)rc[M.veh?'v':'g']=M.veh?M.eh.vid:M.eh.grp;
        r+=it(t+'　DRM '+wpSg(D),cvNm(u),(G.done[key]?'<b style="color:#5fd08a">✓ </b>':'')+'<button class="rmB on" style="width:auto" onclick="event.stopPropagation();mfWpGo(\''+key+'\','+JSON.stringify(rc).replace(/"/g,'&quot;')+')">'+(op?'NMC を相手に送る →':'NMC を判定 →')+'</button>','ij2W');};
      var ft=U.filter(function(u){return rfCl(u.lk.g,u)==='f';}),t1=!T&&!l&&acCov(h,sd)?1:T;row(ft,'f',wpDm('f',t1),'徒歩'+(t1!==T?'(AFV・残骸 +1)':''));
      if(!l)lkVehs(h,sd).forEach(function(V){if(only&&!(M&&M.veh&&M.eh===V))return;var v=rdV(V),st=nmStOf(V),id=rdId(V),by=cvPrc(V,h,sd),ce=cvCeV(V),open=v.unarmored||v.ot,nm=esc(v.lbl||V.veh),Tv=bpOf(V)?0:T;
        if(!st.aband&&rdHasCrew(V)&&!st.uk){if(open||ce){n++;var D=wpDm(ce&&!v.unarmored?'ce':'v',Tv),key='c|'+id;r+=it('乗員 '+nm+'　DRM '+wpSg(D),(v.unarmored?'装甲のない車両':ce?'CE(−2)。失敗はスタン(D5.34)':'BU でも OT なので受ける(A24.31)'),op?'相手が判定する':(G.done[key]?'<b style="color:#5fd08a">✓ </b>':'')+obBtn("mfWpCr('"+id+"',"+(ce&&!v.unarmored?1:0)+','+JSON.stringify(wpAdj(D)).replace(/"/g,"&quot;")+')','NMC を判定 →'),'ij2W');}
          else r+=it('乗員 '+nm+': 受けない','CE でない CT の AFV(A24.31)','');}
        if(by.o)row(by.o,'o',wpDm('o',Tv),'乗っている部隊',{v:id});if(by.ce)row(by.ce,'ce',wpDm('ce',Tv),'CE の乗客',{v:id});
        if(by.bu){if(v.ot)row(by.bu,'ce',wpDm('v',Tv),'BU の乗客(OT)',{v:id,bv:1});else r+=it('BU の乗客: 受けない',cvNm(by.bu)+'(CT)','');}});
      if(r)out+='<div class="ij2Hd"><b>'+(sd===G.by?'置いた側の部隊(味方も受ける)':'敵の部隊')+(l&&window.MF_FL?' '+MF_FL.nm(l):'')+'</b></div>'+r;});});
  return {h:out,n:n};}
/* 火つけ */
function wpEc(){var e='';try{e=ASLFULL_FIRE_ENV().ec;}catch(x){}return e;}
function wpFireQ(k){var q=kiN(k);if(!q)return null;var L=q.L.filter(function(x){return !/^EC /.test(x[1]);});if(q.b.b&&!rubAt(k))L.push([-2,'建物(A24.32)']);if(wpEc()!=='verydry')L.push([-1,'Very Dry でない(A24.32)']);return {j:q.j,n:q.n,L:L,d:L.reduce(function(s,x){return s+x[0];},0)};}
function wpFireNo(c,oba){var k=dcHk(c);if(!/^(dry|verydry)$/.test(wpEc()))return 'EC が Dry・Very Dry の時だけ';if(!kiN(k))return '燃えない地形';if(ASLFULL_FIRE_ST(k,0))return 'もう火がある';if(c.wf)return '済み: '+c.wf;if(oba)return '';if(rdPh()!=='mph'||nmSuSide(c.own||smPhs(smOrd()))!==nmSuSide(smPhs(smOrd())))return '置いた側の MPh に 1 回 DR を振る';return '';}
function wpFire(dr,c){var k=dcHk(c),q=wpFireQ(k),f=dr+q.d,ok=f>=q.n;c.wf='DR '+dr+(q.d?sg(q.d)+'='+f:'')+(ok?' ≥ ':' < ')+q.n+(ok?'、Flame':'、つかない');c.wfo=ok?1:0;if(ok)kiPut(k,0,'WP(A24.32) '+c.wf);else rdSave();return ok;}
window.mfWpFire=function(dr){var c=wpCt();if(!c||wpFireNo(c,WPG.src==='oba'&&/^(pfph|dfph)$/.test(rdPh())))return;try{nmBkSnap('WP の火の DR');}catch(e){}wpFire(dr||r2(),c);ryDraw();};
function wpFireHTML(){var c=wpCt(),G=WPG,h='<div class="ij2Hd"><b>火つけ(A24.32)</b><small>DR ≥ 着火の数 で Flame</small></div>';if(!c)return '';var ob=G.src==='oba'&&/^(pfph|dfph)$/.test(rdPh()),no=wpFireNo(c,ob);
  if(c.wf)return h+okBox(!c.wfo,c.wfo?'Flame がついた':'火はつかない',esc(c.wf));if(no)return h+'<div class="rmNote">'+no+'。'+(/^(dry|verydry)$/.test(wpEc())?'':'いまは '+esc(kiEc()[0])+'。')+'</div>';
  var q=wpFireQ(dcHk(c));h+=it(esc(q.j)+'　着火の数 <b style="color:#ffd24a">'+q.n+'</b>',q.L.map(function(x){return sg(x[0])+' '+esc(x[1]);}).join('・')||'修正なし','');if(ob&&!G.dr)return h+'<div class="rmNote">OBA は左の特別な DR をそのまま使う(C3.76)。</div>';
  return h+it('DR','',ob?obBtn('mfWpFire('+G.dr+')','DR '+G.dr+' を使う'):drRow(0,'mfWpFire(',null,q.n-q.d),'ij2W');}
function wpHTML(){var G=WPG;if(!G)return ryHead('WP','マルチ判定に戻る');var L=ryHead('WP(白リン)の NMC と火(A24.31・A24.32)','マルチ判定に戻る'),k=dcHk(G.h),T=wpTem(),air=wpAir()&&G.src!=='gren',ch=wpCh(),R='';
  L+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">'+esc(mnNm(k))+'　TEM <b style="color:#ffd24a">'+(T?sg(T):'0')+'</b> → '+(!T?'修正なし':ch||air?'正の修正(不利)':'負の修正(有利)')+'</span><span class="rmSub">WP が置かれた Location の全員(味方も)が NMC。混乱中なら DM。Good Order の敵の LOS にいれば「?」を失う</span></span></div>';
  L+=it('置き方','',[['gren','手榴弾'],['gun','砲(直接)'],['mtr','迫撃砲'],['oba','OBA']].map(function(x){return bt(G.src===x[0],x[1],"mfWp('src','"+x[0]+"')");}).join(''),'ij2W');
  L+=it('TEM','壁・塹壕など、当てはまる一番良いもの。地図の値から直せる',bt(false,'−',"mfWp('tem',-1)")+'<b style="min-width:26px;text-align:center">'+(T?sg(T):0)+'</b>'+bt(false,'＋',"mfWp('tem',1)"));
  if(G.src==='gren'){L+='<div class="rmNote">CH は、ユニットごとの MC の色付きの目が 6 の時(A24.31)。TEM が不利になる。</div>';if(window.MF_FL&&['f','e'].some(function(s){return lkGrps(G.h,s).some(function(e){return MF_FL.of(e);});}))L+=it('置いた Location','手榴弾はその Location だけ',[0,1,2,3].map(function(x){return bt(G.lv===x,x?MF_FL.nm(x):'地上',"mfWp('lv',"+x+")");}).join(''),'ij2W');}
  else if(G.src==='oba')L+=it('特別な DR(C3.76)',G.dr?'DR '+G.dr+(G.dr===2?': CH':': CH ではない'):'NMC の前に振る。原 DR2 で CH',drRow(G.dr,"mfWp('dr',",null,null),'ij2W'+(G.dr?'':' mcNeed'));
  else L+=it('Critical Hit','TH の DR で決まる(C3.7)',bt(!G.ch,'なし',"mfWp('ch',false)")+bt(G.ch,'CH',"mfWp('ch',true)"));
  if(air)L+='<div class="rmNote">林に間接射撃: 空中炸裂なので TEM は不利(A24.31)。</div>';
  if(rdPh()==='mph')L+=it('受ける部隊','相手の First Fire なら、動いている部隊だけ(A24.31)',bt(!wpOnly(),'全員',"mfWp('mv',false)")+bt(wpOnly(),'動いている部隊だけ',"mfWp('mv',true)"));
  L+=wpFireHTML();var W=wpRows();R=G.src==='oba'&&!G.dr?'<div class="rmNote">先に左の特別な DR を振ってください。</div>':W.h||'<div class="rmNote">NMC を受ける部隊はいない。</div>';
  R+='<div class="rmNote">漂って来た WP や、後から WP に入った部隊は受けない(A24.31)。トーチカの中・下水道は対象にならない(トーチカは直接射撃の CH だけ、B30.34)。</div>';return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
window.MF_WP={html:wpHTML,g:function(){return WPG;},q:wpFireQ};
window.mfWpGo=function(key,rc){if(!WPG)return;WPG.done[key]=1;if(!cvOpp(rc.sd))WPG.rt=1;mfCvGo('NMC',null,rc);};
window.mfWpCr=function(id,nm,a){var V=rdAll().filter(function(x){return x&&x.vid===id;})[0];if(!V||!WPG)return;WPG.done['c|'+id]=1;WPG.rt=1;wpCn([V],WPG.h,rdSd(V));var by=WPG.src==='oba'?WPG.by:null;mfRyClose();mfShMc(id,'NMC',0,nm,by);MCG.wp=a;MCG.nt=(MCG.nt||[]).concat(wpNt(a));mfMcDraw();};
function wpNt(a){return ['WP の NMC(A24.31): 修正 '+(a.on?sg(a.c):a.n?sg(a.n):'±0')+(a.gr&&a.n!==a.c?'。色付きの目が 6 なら CH で '+sg(a.c):'')];}
/* NMC を受けた時の「?」(A24.31): 距離に関係なく、Good Order の敵の地上部隊の LOS にいれば失う */
function wpCn(E,h,sd){if(window.MF_CNW)E.forEach(function(e){try{MF_CNW(e,h,sd);}catch(x){console.log('wpCn',x);}});}
function wpCnRc(h,sd,rc){wpCn(lkGrps(h,sd).filter(function(e){return lkUnits(h,sd,0,1).some(function(u){return u.lk&&u.lk.g===e.grp&&rfIn(u,rc);});}),h,sd);}
/* MC の中: この unit の修正(DR に足す数) */
function wpOf(x){var w=MCG&&MCG.wp;return w?w.on||w.gr&&x.r6?w.c:w.n:0;}
/* 判定を閉じたら WP の画面に戻る */
(function(){var o=window.mfMcClose;window.mfMcClose=function(b){var r=o.apply(this,arguments);if(WPG&&WPG.rt){WPG.rt=0;if(!b){RY.open=true;RY.mode='wp';ryDraw();}}return r;};})();
/* 砲の命中(C8.5・C8.51・C8.52・C8.6): 煙を目標のヘクスに置く */
function wpGun(){var B=hexOfPx(S_LOS.pxB),A=hexOfPx(S_LOS.pxA),wp=IJ.ammo==='WP',pf=rdPh()==='pfph',k=wp?pf?'wp2':'wp1':pf?'ord3':'ord2',t=ASLFULL_SMK_API.types.filter(function(x){return x.k===k;})[0],th=S.gun.th_result;if(!B||!t)return '<div class="rmNote">煙を置く: ヘクスメニューの「煙幕の配置」で種類を選んでください。</div>';
  var c=IJ.wpT===th&&th?IJ.wpId:null;if(c&&ASLFULL_SMK_API.list().some(function(z){return z.id===c;}))return it('✓ '+esc(mnNm(dcHk(B)))+' に置いた',esc(t.lab),wp?obBtn("mfWpId('"+c+"')",'WP の NMC(A24.31)→'):'','ij2W');
  if(A&&dcHk(A)===dcHk(B))return '<div class="rmNote">自分のヘクスには煙を撃てない(C8.52)。</div>';
  return it('煙を置く',esc(t.lab)+'。'+(pf?'表は PFPh の始め、煙以外を撃つ前だけ(C8.51)':'PFPh でないので Dispersed')+'。建物の内側のヘクスには置けない(C8.52)',obBtn("mfWpGun('"+k+"')",wp?'置いて NMC へ →':'置く'),'ij2W');}
window.mfWpGun=function(k){var A=ASLFULL_SMK_API,B=hexOfPx(S_LOS.pxB),H=hexOfPx(S_LOS.pxA),t=A.types.filter(function(x){return x.k===k;})[0],ev=A.env(),th=S.gun.th_result;if(!B||!t||!th)return;if(ev.force==='heavy'){btToast('Heavy Winds: 煙は取り除かれる(A24.6)');return;}
  var own=null,sf=null;['f','e'].forEach(function(s){if(H&&(lkGrps({bd:H.bd,col:H.col,row:H.row},s).length||rdAll().some(function(e){return e&&(e.veh||e.gun)&&rdSd(e)===s&&mnK(e)===dcHk(H);})))sf=sf||s;});smNats().forEach(function(n){if(sf&&nmSuSide(n)===sf)own=n;});try{nmBkSnap('煙を置く');}catch(e){}
  var gd=gunData()||{},id='g'+Date.now().toString(36),mt=gd.gsType==='MTR',d=S.gun.drm||{},tm=(d.tem||0)+(gunHeightAdvActive(d,gd)?1:0);A.list().push({id:id,k:t.k,bd:B.bd,col:B.col,row:B.row,hid:A.hid(B.bd,B.col,B.row),level:t.lv,typ:t.typ,wp:!!t.wp,disp:!!t.disp,own:own,t:'',ph:rdPh(),inBld:false,src:mt?'mtr':'gun'});
  IJ.wpT=th;IJ.wpId=id;A.rebuild();rdSave();try{Draw();}catch(e){}if(t.wp)mfWpOpen({bd:B.bd,col:B.col,row:B.row,id:id,ch:!!th.isCH,tem:tm>0?Math.max(tm,cvTem(B)||0):null});else{btToast(mnNm(dcHk(B))+' に煙を置いた');draw();}};
/* 置いた側の MPh の始めに、火の DR が残っている WP を知らせる */
var WPK='';function wpTick(){if(!S.turn||rdPh()!=='mph'||!/^(dry|verydry)$/.test(wpEc()))return;var k=rdTk()+(S.scen&&S.scen.sel);if(WPK===k)return;WPK=k;var L=ASLFULL_SMK_API.list().filter(function(c){return c.wp&&!c.drift&&!wpFireNo(c);});if(L.length)setTimeout(function(){btToast('WP の火つけの DR ができる: '+L.map(function(c){return mnNm(dcHk(c));}).join('・')+'(ヘクスメニューの煙、A24.32)');},300);}
(function(){var o=window.Draw;if(o)window.Draw=Draw=function(){var r=o.apply(this,arguments);try{wpTick();}catch(e){}return r;};var S0=MF_SM.own;MF_SM.own=function(c){return (c.wp&&!c.drift?obBtn("mfWpId('"+c.id+"')",'NMC・火'):'')+S0(c);};})();
