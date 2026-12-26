/* ---------- v607(sample-ui72): 瓦礫(B24.1〜B24.121・B24.6)。DC・砲・軽対戦車兵器・OBA の KIA から判定し、地図の地形も瓦礫にする。軽対戦車兵器で道路封鎖を撃つ(B29.5) ----------
   S_LOS.rubHex[k]={m:'w'|'s',lv}。lv=瓦礫がある階(0=地上、ヘクス全体)。lv 0 は losHexOverrideAt で地形そのものを瓦礫にするので、LOS(半レベル)・TEM・移動が全部つながる。
   lv 1 以上は、その階より上に入れなくする(LOS の高さは手で)。 */
var RBG=null;
function rubAt(k){return (S_LOS.rubHex||{})[k]||null;}
function rubBld(k){return /Building|Rowhouse/i.test(clTer(k))&&!(rubAt(k)&&!rubAt(k).lv);}
function rubMax(k){var p=k.split(':');try{return +ASLFULL_UPPER_MAXFLOOR({id:'rub'+k,boardId:p[0],col:+p[1],row:+p[2]})||0;}catch(e){return 0;}}
function rubTn(t){try{return LOS_TERRAIN_NAME_JP[t]||t;}catch(e){return t;}}
function rubMat(k){return /Wood/i.test(clTer(k))?'w':'s';}
function rubSig(){var s=JSON.stringify(S_LOS.rubHex||{});if(window.RUBV!==s)window.RUBV=s;}
function rubLos(){rubSig();rdSave();Draw();if(S_LOS.pxA&&S_LOS.pxB)setTimeout(function(){try{LosRunPixel();}catch(e){}},0);}
function rubPut(k,lv,m){if(!S_LOS.rubHex)S_LOS.rubHex={};var o=rubAt(k);S_LOS.rubHex[k]={m:m,lv:o?Math.min(o.lv,lv):lv};if((S_LOS.fireHexes||{})[k]===1){delete S_LOS.fireHexes[k];if(S_LOS.fireStamp)delete S_LOS.fireStamp[k];}} /* Flame は瓦礫で消える(B24.6) */
window.mfRubSet=function(k,m){if(!S_LOS.rubHex)S_LOS.rubHex={};if(m)S_LOS.rubHex[k]={m:m,lv:0};else delete S_LOS.rubHex[k];rubLos();try{mfRmRe();}catch(e){}};
(function(){var o=window.losHexOverrideAt;window.losHexOverrideAt=function(b,c,r){var R=S_LOS.rubHex;if(R){var q=R[b+':'+c+':'+r];if(q&&!q.lv)return q.m==='w'?'Wooden Rubble':'Stone Rubble';}return o.apply(this,arguments);};try{losHexOverrideAt=window.losHexOverrideAt;}catch(e){}})();
function rubSvg(lab){return Object.keys(S_LOS.rubHex||{}).map(function(k){var q=S_LOS.rubHex[k];return lab(k,-18,(q.m==='w'?'木造':'石造')+'瓦礫'+(q.lv?' '+q.lv+'階':''),q.m==='w'?'#d9a066':'#c9ced6');}).join('');}
/* k のヘクスの、階 lv 以上にいる物。装甲のある車両(AFV)は除去しない(B24.121)。fall=落ちてきた瓦礫(OT の AFV も除去) */
function rubVic(k,lv,fall){var o=[];rdAll().forEach(function(e){if(!e||mnK(e)!==k||e.rd&&!e.veh)return;var sd=rdSd(e);if(!sd)return;if(e.veh){if(lv>0)return;var v=rdV(e),die=v.unarmored||fall&&v.ot;o.push({e:e,sd:sd,t:v.lbl||e.veh,die:die,v:1,ce:!!e.ce&&!v.ot});return;}
  var f=window.MF_FL&&!e.gun?MF_FL.of(e):0;if(f<lv)return;if(e.gun){if(!e.tow)o.push({e:e,sd:sd,t:gnNm(e),die:true,g:1});return;}var U=lkUnits({bd:String(e.boardId),col:e.col,row:e.row,lv:f},sd,0,1).filter(function(u){return u.lk.g===e.grp;});if(U.length)o.push({e:e,sd:sd,t:U.map(function(u){return u.lbl;}).join('・'),die:true,u:1,f:f});});return o;}
function rubOp(sd){try{return cvOpp(sd);}catch(e){return false;}}
window.mfRubEl=function(i){var L=rubList(i),n=0;try{nmBkSnap('瓦礫で除去');}catch(e){}L.forEach(function(x){if(!x.die||rubOp(x.sd))return;n++;if(x.v){mfRfV(rdId(x.e),'ELIM');return;}if(x.g){if(window.MF_VCV)MF_VCV(x.sd,x.e);gnRm(x.e);return;}
    var e=x.e,U=lkUnits({bd:String(e.boardId),col:e.col,row:e.row,lv:x.f},x.sd,0,1).filter(function(u){return u.lk.g===e.grp;});U.forEach(function(u){rdOwn(e.grp,u.lk.pid).reverse().forEach(function(c){rdDrop(e.grp,c.c);});u.gone=true;});lkSync({lk:1,_bk:1},U);});rdSave();RY.open=true;RY.mode='rub';ryDraw();btToast('瓦礫で '+n+' 個を除去した(B24.11・B24.121)');};
function rubList(i){var G=RBG;return i<0?rubVic(G.k,G.lv2!=null?G.lv2:G.lv,0):rubVic(G.falls[i].to,0,1);}
function rubVicH(i){var L=rubList(i),D=L.filter(function(x){return x.die;}),A=L.filter(function(x){return !x.die;}),op=D.filter(function(x){return rubOp(x.sd);}),h='';if(!L.length)return '<div class="rmNote">除去する部隊・砲・車両はいない。</div>';
  if(D.length>op.length)h+=it('除去する物',D.filter(function(x){return !rubOp(x.sd);}).map(function(x){return esc(x.t);}).join('、')+'(SW も)',obBtn('mfRubEl('+i+')','除去する'));if(op.length)h+='<div class="rmNote">相手の iPad で除去してもらう: '+op.map(function(x){return esc(x.t);}).join('、')+'</div>';
  if(A.length)h+='<div class="rmNote" style="color:#ffcc66">'+A.map(function(x){return esc(x.t)+(x.ce?'(CE: スタンも、D5.34)':'');}).join('、')+': 残る。すぐにボグ判定をする(B24.121)</div>';return h;}
/* src={n:説明, rs:複数の階に当たる攻撃(階は Random Selection), auto:Set DC の Final KIA} */
window.mfRubOpen=function(k,lv,kia,src){var mx=rubMax(k);RBG={k:k,lv:Math.min(lv||0,mx),max:mx,m:rubMat(k),kia:kia,src:src||{},d1:0,d2:0,falls:[],st:src&&src.auto?1:0};try{nmBkSnap('瓦礫の判定');}catch(e){}if(src&&src.auto)rubDone();RY.open=true;RY.mode='rub';RY.miss=null;try{mfIjClose();}catch(e){}ryDraw();};
function rubDone(){var G=RBG;G.st=1;rubPut(G.k,G.lv,G.m);if(!G.lv||G.lv>=0&&G.max===0)G.lv2=0;if(!G.lv)rubFall0(G.k,G.max);rubLos();try{logResult(function(){return {tabLbl:'瓦礫',text:mnNm(G.k)+(G.lv?' 階 '+G.lv+' から上':'')+' : 瓦礫になった',color:'#cc8844',detail:null};});}catch(e){}}
/* 上の階も瓦礫になったら、落ちるかを見る(B24.12)。n=瓦礫になった地上より上の階の数(屋上は除く) */
function rubFall0(k,n){if(n>0&&!RBG.falls.some(function(f){return f.k===k;}))RBG.falls.push({k:k,n:n,cd:0,wd:0});}
window.mfRubS=function(a,v){var G=RBG;if(a==='lv')G.lv=v<0?Math.floor(Math.random()*(G.max+1)):v;else if(a==='m')G.m=v;ryDraw();};
window.mfRub1=function(v){var G=RBG;G.d1=ryRoll(v);if(G.d1+(G.m==='s'?1:0)<=G.kia)rubDone();else G.st=-1;ryDraw();};
window.mfRub2=function(v){var G=RBG;G.d2=ryRoll(v);var all=G.d2+(G.max-G.lv)>=6;if(all){rubPut(G.k,0,G.m);G.lv2=0;}rubFall0(G.k,all?G.max:G.max-G.lv+1);rubLos();ryDraw();};
function rubNb(k,d){var p=k.split(':'),a=wdAll().dirFromDr(d);if(a==null)return null;var c=hexC(p[0],+p[1],+p[2]),b=null,m=31,L=[];try{L=ASLFULL_FIRE_NB(p[0],+p[1],+p[2])||[];}catch(e){}L.forEach(function(n){var q=hexC(n.bd,n.col,n.row),g=Math.atan2(q.y-c.y,q.x-c.x)*180/Math.PI,x=Math.abs(((g-a)%360+540)%360-180);if(x<m){m=x;b=n;}});return b?String(b.bd)+':'+b.col+':'+b.row:null;}
window.mfRubF=function(i,w,v){var G=RBG,f=G.falls[i];f[w]=ryRoll(v);if(!f.cd||!f.wd||f.done){ryDraw();return;}f.done=1;f.fall=f.cd+f.n>=7;if(f.fall){f.to=rubNb(f.k,f.wd);if(f.to){var t=clTer(f.to),n=f.to;f.ter=t;if(/Water|River|Canal|Lake|Pond/i.test(t))f.wat=1;else{f.had=/Rubble/.test(t);var b=rubBld(n),mx=b?rubMax(n):0,sm=b?rubMat(n):G.m;
    if((S_LOS.fireHexes||{})[f.k]>=2||(S_LOS.fireHexes||{})[n]>=2)f.fire=1;if(!f.had)rubPut(n,0,sm);if(f.fire){if(!S_LOS.fireHexes)S_LOS.fireHexes={};S_LOS.fireHexes[n]=Math.max(2,S_LOS.fireHexes[n]||0);}
    var g=[];if(wrAt(n)){obDel('w',n);g.push('鉄条網');}['setDc','setDcM','pillHexes','entHexes'].forEach(function(x){if((S_LOS[x]||{})[n]){delete S_LOS[x][n];g.push({setDc:'Set DC',pillHexes:'トーチカ',entHexes:'壕'}[x]);}});if(mnHas(n)||mnTbs(n).length){mnDel(n);g.push('地雷・TB');}rbSides().forEach(function(r){if(r.a===n){delete S_LOS.rbHexes[r.id];g.push('道路封鎖');}});if((S_LOS.wreckHexes||{})[n])f.wk=1;f.g=g.filter(Boolean);
    if(b)rubFall0(n,mx);}}rubLos();}ryDraw();};
function rubHTML(){var G=RBG;if(!G)return '';var L=ryHead('瓦礫(B24.1)','マルチ判定に戻る'),R='',fl=function(v){return v?'階 '+v:'地上';},mj={w:'木造',s:'石造'}[G.m];
  L+='<div class="rmIt ij2Sum"><span class="rmTx"><span class="rmT">'+esc(mnNm(G.k))+'　'+esc(rubTn(clTer(G.k)))+'</span><span class="rmSub">'+esc(G.src.n||'')+(G.src.auto?'':'・原 DR が '+G.kia+'KIA')+'</span></span></div>';
  if(!G.st&&!G.d1){L+=it('建物','石造は dr に +1',bt(G.m==='w','木造',"mfRubS('m','w')")+bt(G.m==='s','石造 +1',"mfRubS('m','s')"));if(G.max)L+=it('当たった階',G.src.rs?'地域射撃・OBA は当たった階から Random Selection(B24.11)':'攻撃した Location の階',Array.apply(null,{length:G.max+1}).map(function(x,i){return bt(G.lv===i,fl(i),"mfRubS('lv',"+i+")");}).join('')+(G.src.rs?bt(false,'🎲',"mfRubS('lv',-1)"):''));}
  if(!G.src.auto){if(!G.d1)L+=it('<b class="mgNo">①</b> 瓦礫の dr','dr'+(G.m==='s'?' + 1(石造)':'')+' ≤ '+G.kia+' で瓦礫',ryD6(0,'mfRub1',G.kia-(G.m==='s'?1:0),null),'ij2W');
    else L+=okBox(G.st!==1,G.st===1?'瓦礫になった: '+(G.lv?'階 '+G.lv+' から上':'ヘクス全体'):'瓦礫にならない','dr '+G.d1+(G.m==='s'?'+1='+(G.d1+1):'')+(G.st===1?' ≤ ':' > ')+G.kia+(G.st===1?'':'。同じ原 DR で、ふつうに攻撃の結果を出す(B24.11)'));}
  else L+=okBox(false,'瓦礫になった: '+(G.lv?'階 '+G.lv+' から上':'ヘクス全体'),'Set DC の Final KIA(A23.71)');
  if(G.st===1){if(G.lv){var d=G.max-G.lv;if(!G.d2)L+=it('<b class="mgNo">②</b> 建物全体の崩壊の dr','dr'+(d?' + '+d+'(上の階の数)':'')+' ≥ 6 でヘクス全体が瓦礫',ryD6(0,'mfRub2',null,6-d),'ij2W mcNeed');else L+=okBox(G.lv2!==0,G.lv2===0?'ヘクス全体が瓦礫になった':'下の階は残る','dr '+G.d2+(d?'+'+d+'='+(G.d2+d):''));}
    if(!G.lv||G.d2){L+=hd2(esc(mnNm(G.k))+' にいた部隊','瓦礫になった階の、装甲のない物は全部除去(B24.11)')+rubVicH(-1);
      if(!G.falls.length)R+='<div class="rmNote">瓦礫になった上の階がないので、隣へは落ちない(B24.12)。</div>';}}
  G.falls.forEach(function(f,i){R+=hd2('落ちる瓦礫: '+esc(mnNm(f.k)),'色付き dr + '+f.n+'(瓦礫になった上の階の数)が 7 以上で落ちる。白 dr が方向(B24.12)');
    if(!f.done){R+=it('<span style="color:#ff6a5a">色付き dr</span>','',ryD6(f.cd,'mfRubF('+i+",'cd',",null,7-f.n),'ij2W')+it('白 dr','1 はヘクスの座標の辺、2 から時計回り(B.8)',ryD6(f.wd,'mfRubF('+i+",'wd',",null,null),'ij2W');return;}
    if(!f.fall){R+=okBox(true,'落ちない','色付き '+f.cd+'+'+f.n+'='+(f.cd+f.n));return;}if(!f.to){R+=okBox(false,'盤の外へ落ちた','方向 '+f.wd);return;}
    R+=okBox(false,esc(mnNm(f.to))+' へ落ちた','色付き '+f.cd+'+'+f.n+'='+(f.cd+f.n)+'・方向 '+f.wd+'。'+(f.wat?'水の障害なので瓦礫は置かない(B24.121)':f.had?'もう瓦礫があるので地形は同じ(B24.2)':esc(rubTn(f.ter))+' → 瓦礫(B24.121)')+(f.g&&f.g.length?'。なくなった物: '+esc(f.g.join('・')):'')+(f.fire?'。Blaze になる(B24.6)':''));
    R+=rubVicH(i);if(f.wk)R+='<div class="rmNote">残骸: AFV 以外の残骸は取り除く(手で、B24.121)。</div>';if(/Bridge/i.test(f.ter||''))R+='<div class="rmNote">橋は壊れず、上に瓦礫が乗る(B24.121)。</div>';});
  if(G.st===1&&G.lv2!==0&&G.lv)R+='<div class="rmNote">上の階だけの瓦礫は、LOS の高さ(残った階 + 半レベル、B24.2)を手で見てください。</div>';
  return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
window.MF_RUB={html:rubHTML,svg:rubSvg,at:rubAt,sig:rubSig};
/* 攻撃の結果に出す行。t=原 DR で出た IFT の結果 */
function rubRow(k,lv,t,src){var m=/(\d+)KIA/.exec(t||'');if(!m||!rubBld(k))return '';return it('建物が瓦礫になるか','原 DR が '+m[0]+'。部隊の結果より先に dr(B24.11)',obBtn("mfRubOpen('"+k+"',"+(lv||0)+','+m[1]+','+JSON.stringify(src).replace(/"/g,'&quot;')+')','瓦礫の dr →'));}
function rubGun(){var g=S.gun,gd=gunData(),ir=g.ift_result,th=g.th_result,B=hexOfPx(S_LOS.pxB);if(!gd||!ir||ir.type||ir.ci==null||!th||!th.hit||g.ife_mode||!B)return '';var a=g.ammoType;if(!(a==='HEAT'||a==='HE'&&parseFloat(gd.cal)>=70))return '';var at=(g.tgtType||gd.thType)==='area';return rubRow(dcHk(B),at?0:B.lv,cvLook(ir.dr,ir.ci),{n:(gd.lbl||'砲')+' '+a,rs:at?1:0});}
/* ---- 軽対戦車兵器(SCW): 瓦礫(HEAT、B24.11)と道路封鎖(B29.5) ---- */
function lwDrm(ch){var L=S.latw,d0=L.drm,w=latwData();L.drm=Object.assign({},d0,ch||{});try{return (L.drm.tem||0)+(latwHeightAdvActive(L)?1:0)+latwHindTotal()+((L.inBuilding&&w.backblast&&L.drm.backblast&&!L.drm.pinned)?2:0)+(w.id==='piat'&&L.piatLoneSMC?0:(L.drm.leader||0))+latwStatusDRM()+latwVehTgtDrm(w,L)+latwTgtSizeDrm(L);}finally{L.drm=d0;}}
function lwHeat(){var w=latwData(),a=w&&(latwAmmo(w)||{});return !!(w&&w.scw&&(a.type||'HEAT')==='HEAT');}
function rubLw(){var L=S.latw,w=latwData(),ir=L.ift_result,B=hexOfPx(S_LOS.pxB);if(!w||!lwHeat()||!ir||ir.type!=='IFT'||!B)return '';return rubRow(dcHk(B),B.lv,cvLook(ir.dr,iftR(ir.fp,7).ci),{n:w.lbl});}
function lwRb(){var L=S.latw,w=latwData(),th=L.th_result,A=hexOfPx(S_LOS.pxA),B=hexOfPx(S_LOS.pxB);if(!w||!lwHeat()||!A||!B||L.tgtType!=='infantry')return '';var k=dcHk(B);if(IJ.rbD&&IJ.rbD.th===th&&IJ.rbD.t)return okBox(true,IJ.rbD.t);
  var aim=IJ.rbAim===k&&(IJ.gx||{}).tem&&IJ.gx.tem.id==='wall'?'<div class="rmNote" style="color:#ffcc66">道路封鎖だけを狙っている(TEM +2)。上の歩兵への結果は使わない(C8.31)</div>':'';
  return aim+rbSides().map(function(r){if(r.a!==k)return r.b===k?'<div class="rmNote">道路封鎖を撃つには、カウンターのある '+esc(mnNm(r.a))+' を狙う(B29.5)</div>':'';var nm='道路封鎖('+esc(mnNm(r.a))+(r.b?'–'+esc(mnNm(r.b)):'')+')';if(!rbCross(r,A))return it(nm,'LOS がこのヘクス辺を通らない(B29.5)','壊せない');
    if(!th){return aslHeatTem(L.drm.temId)?'':it(nm,'歩兵が建物・壁などの TEM を受けていないので、道路封鎖だけを狙う(TEM +2、C8.31・B29.5)',bt(false,'道路封鎖を狙う',"mfRbAim()"));}
    if(th.pfSelfHit)return '';var x=lwDrm({tem:2,temId:'wall',ffmo:false,ffnam:false,hazardous:false,tgtConc:false,tgtHIP:false,mfTb:0,ftTargetCarrier:0,elev:'same'})-lwDrm(),f=th.dr+(th.drm||0)+x,tx='TEM +2: '+th.dr+(th.drm+x?sg(th.drm+x):'')+'='+f+' 対 TH# '+th.thNum;if(!(th.thNum>0&&f<=th.thNum))return it(nm,tx,'外れ');
    var ir=L.ift_result&&L.ift_result.type==='IFT'?L.ift_result:null,dud=L.ift_result&&L.ift_result.type==='DUD';if(dud)return it(nm,'不発','残る');var dr=ir?ir.dr:IJ.rbD&&IJ.rbD.th===th?IJ.rbD.dr:0,ch=!!th.isCH,ci=iftR((w.infantryBuilding||0)*(ch?2:1),7).ci;
    if(!dr)return it(nm,'命中('+tx+')。IFT の DR(歩兵にも命中なら、先に ② を振って同じ DR を使う)',drRow(0,'mfRbDrL('),'ij2W');if(w.oneShot&&dr===12)return it(nm,'原 DR 12: 不発','残る');
    var m=dr+(ch?-2:0),q=cvLook(m,ci);return it(nm,'命中('+tx+')。IFT DR '+m+(ch?'(CH −2)':'')+' → '+esc(q||'効果なし'),/KIA/.test(q)?obBtn("mfRbShL('"+r.id+"')",'取り除く'):'残る');}).join('');}
window.mfRbDrL=function(v){IJ.rbD={th:S.latw.th_result,dr:v||2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6)};draw();};
window.mfRbShL=function(id){obDel('r',id);IJ.rbD={th:S.latw.th_result,t:'道路封鎖を取り除いた(B29.5)'};btToast('道路封鎖を取り除いた');draw();};
window.mfRbAim=function(){IJ.rbAim=dcHk(hexOfPx(S_LOS.pxB));mfIjGx('tem',{id:'wall',v:2});};
