/* ---------- v608(sample-ui73): 火災の判定(B25.15〜.151・B25.6〜.66)。AFPh の終わりに Flame → Blaze と延焼、Gusts、建物の崩壊 ----------
   済んだ判定は S_LOS.wx.fr={o:プレイヤーターン, r:{id:{h,t,c}}, gd:無風の Gusts の向き, two:2 ヘクス先, col:崩壊} に残す(2 台で同期)。計算は ASLFULL_FIRE_SPREAD ほか(火災カードと共通)。 */
var FIG={sel:null};
function frX(){var x=wdX(),o=smOrd();if(!x.fr||x.fr.o!==o)x.fr={o:o,r:{}};return x.fr;}
function frGu(){return wdX().gu===smOrd();}
function frAng(){if(!frGu())return null;var e=wdE(),f=frX();return e.force!=='none'&&e.ang!=null?e.ang:f.gd!=null?f.gd:null;}
function frRows(){var r=frX().r,L=[];try{ASLFULL_FIRE_FLAMES().forEach(function(x){if(!x.pin&&x.num!=null&&!r['f'+x.id])L.push({w:'f',id:'f'+x.id,x:x,need:x.blaze});});ASLFULL_FIRE_SPREAD(frAng()).forEach(function(x){if(!x.no&&!r['s'+x.id])L.push({w:'s',id:'s'+x.id,x:x,need:x.need});});}catch(e){console.log('rf fr',e);}return L;}
function frLog(t,c){try{logResult(function(){return {tabLbl:'火災',text:t,color:c,detail:null};});}catch(e){}}
function frDo(q,d){var x=q.x,f=frX(),t,c=0,ok;if(q.w==='f'){var fin=d+x.drm;ok=fin>=x.num;var out=!ok&&fin<=2;ASLFULL_FIRE_PUT(x.k,x.lv,ok?2:out?0:1);t='DR '+d+(x.drm?sg(x.drm)+'='+fin:'')+(ok?' ≥ ':out?' ≤ 2':' < ')+(out?'':x.num)+' → '+(ok?'Blaze になった':out?'消えた':'Flame のまま');c=ok?2:out?0:1;}
  else{var k=x.bd+':'+x.col+':'+x.row;ok=x.auto||d>=x.need;if(ok)ASLFULL_FIRE_PUT(k,x.lv,1);t=(x.auto?'自動':'DR '+d+(ok?' ≥ ':' < ')+x.need)+' → '+(ok?'燃え移った(Flame)':'燃え移らない')+'。火元 '+x.from;c=ok?1:0;}
  f.r[q.id]={h:x.hex+(q.w==='f'?' の Flame':''),t:t,c:c};if(c)frLog(x.hex+' : '+t,c===2?'#ff5030':'#ffb020');}
function frD2(){return 2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);}
function frEnd(){FIG.sel=null;rubLos();ryDraw();}
window.mfFrOpen=function(){FIG.sel=null;RY.open=true;RY.mode='fire';RY.miss=null;ryDraw();};
window.mfFrSel=function(id){FIG.sel=FIG.sel===id?null:id;ryDraw();};
window.mfFrD=function(id,v){var q=frRows().filter(function(z){return z.id===id;})[0];if(!q)return;try{nmBkSnap('火災の判定');}catch(e){}frDo(q,v||frD2());frEnd();};
window.mfFrAll=function(){var L=frRows();if(!L.length)return;try{nmBkSnap('火災の判定');}catch(e){}L.forEach(function(q){frDo(q,frD2());});frEnd();};
window.mfFrG=function(n){n=n||1+Math.floor(Math.random()*6);var a=wdAll().dirFromDr(n);if(a==null){btToast('盤の向きが分かりません');return;}var f=frX();f.gd=a;f.gdr=n;rdSave();ryDraw();};
/* Random Selection(A.9): それぞれ dr、いちばん大きい目。同じ目は全部 */
function frRs(L){if(L.length<2)return L.map(function(x){return {x:x,r:0};});var o=L.map(function(x){return {x:x,r:1+Math.floor(Math.random()*6)};}),m=Math.max.apply(null,o.map(function(q){return q.r;}));return o.filter(function(q){return q.r===m;});}
window.mfFr2=function(){var f=frX(),a=frAng();if(a==null||f.two)return;try{nmBkSnap('火災の判定');}catch(e){}f.two=frRs(ASLFULL_FIRE_TWO(a)).map(function(q){ASLFULL_FIRE_PUT(q.x.k2,0,1);var t=q.x.from+' → '+q.x.hex;frLog('Gusts '+t+' : Flame','#ffb020');return t+(q.r?'(dr '+q.r+')':'');});frEnd();};
window.mfFrC=function(){var f=frX();if(f.col)return;f.col=frRs(ASLFULL_FIRE_BLD()).map(function(q){return {k:q.x.k,lv:q.x.lv,h:q.x.hex,r:q.r,d:0};});rdSave();ryDraw();};
window.mfFrC1=function(i){var c=(frX().col||[])[i];if(!c||c.d)return;c.d=1;mfRubOpen(c.k,c.lv,0,{n:'Blaze の建物の崩壊',auto:1,burn:1});};
function frColH(){if(!frGu())return '';var f=frX(),L=f.col?[]:ASLFULL_FIRE_BLD(),h=hd2('建物の崩壊(B25.66)','Wind Change DR 12。Blaze のある建物の Location を Random Selection で');
  if(!f.col)return h+(L.length?it(L.map(function(x){return esc(x.hex);}).join('・'),L.length>1?'それぞれ dr。いちばん大きい目(同じ目は全部)が、上の階ごと崩れる':'この Location と上の階が崩れる',obBtn('mfFrC()',L.length>1?'🎲 選ぶ':'決める'),'mcNeed'):'<div class="rmNote">Blaze のある建物はない。</div>');
  return h+f.col.map(function(c,i){return it(esc(c.h),(c.r?'dr '+c.r+'。':'')+'燃える瓦礫になる',c.d?'<b style="color:#8899aa">済み</b>':obBtn('mfFrC1('+i+')','崩す →'));}).join('');}
/* Blaze の中の部隊・車両(B25.4) */
function frIn(){return rdAll().filter(function(e){if(!e||e.rd&&!e.veh)return false;var lv=!e.veh&&!e.gun&&window.MF_FL?MF_FL.of(e):0;return ASLFULL_FIRE_ST(mnK(e),Math.floor(lv))===2;}).map(function(e){var n=e.veh?(rdV(e).lbl||e.veh):e.gun?gnNm(e):(nmGeList(e.grp).items||[]).map(function(i){return i.label;}).join('・');return {e:e,v:!!e.veh,t:mnNm(mnK(e))+' '+n};});}
function frHTML(){var f=frX(),L=ryHead('火災の判定(B25.6・B25.151)','マルチ判定に戻る'),R='',Q=frRows(),g=frGu(),a=frAng(),e=wdE(),ph=rdPh(),D=Object.keys(f.r),nw=0;
  L+='<div class="rmNote">AFPh の終わりごとに 1 回。EC '+esc(({snow:'Snow',mud:'Mud',wet:'Wet',moist:'Moist',moderate:'Moderate',dry:'Dry',verydry:'Very Dry'})[e.ec]||String(e.ec||''))+'・'+WDN[e.force]+(e.force!=='none'&&e.ang!=null?' '+wdArr(e.ang):'')+'。このプレイヤーターンに現れた Flame・Blaze はまだ判定しない。</div>';
  if(!/^(afph|rtph)$/.test(ph))L+=okBox(false,'今は AFPh ではありません','AFPh の終わりに行う');
  if(e.force!=='none'&&e.ang==null)L+=it('風下の向きが決まっていない','',obBtn('mfWndOpen()','風を決める'),'mcNeed');
  if(g&&a==null)L+=it('Gusts の向きの dr','無風なので向きを dr で決める(B25.651)',ryD6(0,'mfFrG',null,null),'ij2W mcNeed');
  if(Q.length)L+=it('<b>残り '+Q.length+' か所</b>','1 か所ずつ DR を入れてもよい',obBtn('mfFrAll()','🎲 全部振る'));else L+='<div class="rmNote">'+(D.length?'判定は全部済みました。':'判定する火はありません。')+'</div>';
  var row=function(q){var x=q.x,w=q.w==='f',nd=x.auto?esc(x.auto):q.need>12?'13 以上が要る: 燃え移らない':q.need<=2?'必ず'+(w?' Blaze':'燃え移る'):'DR ≥ '+q.need+(w?' で Blaze'+(x.out>=2?'、≤ '+x.out+' で消える':''):' で燃え移る');
    return it('<b>'+esc(x.hex)+'</b> '+esc(x.terr)+(w?' の Flame':''),'<b style="color:#ff9a5a">'+nd+'</b>'+(w?(x.drm?'　EC・要塞化 '+sg(x.drm):''):'<br>火元 '+esc(x.from)+'　'+esc(x.drm.join('、'))),(x.auto?'':bt(FIG.sel===q.id,'DR',"mfFrSel('"+q.id+"')"))+bt(false,x.auto?'置く':'🎲',"mfFrD('"+q.id+"')"))+(FIG.sel===q.id?it('','',drRow(0,"mfFrD('"+q.id+"',",null,q.need),'ij2W'):'');};
  var fl=Q.filter(function(q){return q.w==='f';}),sp=Q.filter(function(q){return q.w==='s';});if(fl.length)L+=hd2('Flame → Blaze','B25.151')+fl.map(row).join('');if(sp.length)L+=hd2('延焼','1 つの Location に 1 回、いちばん燃え移りやすい火元で(B25.6)')+sp.map(row).join('');
  if(g){R+=hd2('Gusts(突風)','風下の隣へは自動。さらに 1 つ以上の Blaze が 2 ヘクス先へ(B25.651)');if(a!=null){var T=f.two?[]:ASLFULL_FIRE_TWO(a);R+=f.two?okBox(!f.two.length,f.two.length?'2 ヘクス先に Flame':'2 ヘクス先に燃える所はない',esc(f.two.join('、'))):T.length?it(T.map(function(x){return esc(x.from+' → '+x.hex);}).join('<br>'),'Random Selection',obBtn('mfFr2()','🎲 選ぶ'),'mcNeed'):'<div class="rmNote">2 ヘクス先に、燃えていない燃える地形はない。</div>';}R+=frColH();}
  if(D.length)R+=hd2('結果','')+D.map(function(k){var q=f.r[k];return okBox(q.c===0,esc(q.h),esc(q.t));}).join('');
  var I=frIn();if(I.length)R+=hd2('Blaze の中','B25.4')+I.map(function(z){return okBox(false,esc(z.t),z.v?'次の味方の MPh に出ないと除去':'次の RtPh の終わりまでに出ないと除去。潰走のために自分から混乱してもよい');}).join('');
  return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
/* ヘクスメニュー: 上の階の火と、炎上する残骸 */
window.mfFrSet=function(k,lv,s){ASLFULL_FIRE_PUT(k,lv,s);rubLos();try{mfRmRe();}catch(e){}};
window.mfFrWk=function(k,n,bp){if(!S_LOS.fireWk)S_LOS.fireWk={};var w=S_LOS.fireWk[k];if(!n)delete S_LOS.fireWk[k];else S_LOS.fireWk[k]={n:n,t:w?w.t:null,bp:bp!=null?bp:w&&w.bp||0};rubLos();try{mfRmRe();}catch(e){}};
function frMenu(k){var h='',m=rubMax(k),w=(S_LOS.wreckHexes||{})[k]||0,wk=S_LOS.fireWk&&S_LOS.fireWk[k],n=ASLFULL_FIRE_WK(k),b=function(on,t,f){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();'+f+'">'+t+'</button>';};
  if(rubBld(k))for(var i=1;i<=m;i++)h+=rdRow('火災 '+i+'階',['なし','Flame','Blaze'].map(function(t,s){return b(ASLFULL_FIRE_ST(k,i)===s,t,"mfFrSet('"+k+"',"+i+','+s+')');}).join(''));
  if(w)h+=rdRow('炎上する残骸(B25.14)',Array.apply(null,{length:w+1}).map(function(x,i){return b(n===i,i?i+'個':'なし',"mfFrWk('"+k+"',"+i+')');}).join('')+(n?b(!!wk.bp,'Bypass',"mfFrWk('"+k+"',"+n+','+(wk.bp?0:1)+')'):''));
  if(h||ASLFULL_FIRE_ST(k,0))h+=rdRow('火災の判定(AFPh)',b(false,'開く →','mfRmClose();mfFrOpen()'));return h;}
/* 煙の Location へ入る +1 MF/MP(A24.7・B25.141)。対戦の側は hexCost で足す */
window.MF_SMKMF=function(bd,c,r){if(!/^(mph|rtph)$/.test(rdPh())||window.ASLFULL_BATTLE&&ASLFULL_BATTLE())return 0;var k=bd+':'+c+':'+r,s=S_LOS.smoke||{};if(ASLFULL_FIRE_WK(k)&&wdE().force!=='heavy')return 1;for(var q in s){var e=s[q];if(e&&e.level>0&&String(e.boardId)===String(bd)&&+e.col===+c&&+e.row===+r)return 1;}return 0;};
function frTick(){var o=smOrd(),ph=rdPh(),m=[];if(ph==='afph'&&WDG.fa!==o){WDG.fa=o;var n=frRows().length;if(n)m.push('AFPh の終わりに火災の判定 '+n+' か所(マルチ判定の「火災の判定」、B25.6)');}
  if(ph==='rtph'&&WDG.fb!==o){WDG.fb=o;var l=frRows().length,I=frIn().filter(function(z){return !z.v;});if(l)m.push('AFPh の火災の判定がまだ '+l+' か所');if(I.length)m.push('Blaze の中: '+I.map(function(z){return z.t;}).join('、')+'。この RtPh の終わりまでに出ないと除去(B25.4)');}return m;}
window.MF_FRM={html:frHTML,menu:frMenu,col:frColH,rows:frRows};
