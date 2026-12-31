/* ---------- v636(sample-ui101): シナリオ別の判定(増援の DR・dr、開始時の NMC・TC、動ける数、進入の記録、入れない範囲) ----------
   状態 S.sxr={sc,r:{}}。左上の札 #mfSxC(しなければならない時は橙)→ 画面 #mfSx。作り方 dev/a2_build101.py */
var SXO=false,SXD={};
function sxR(){var s=znId();if(!S.sxr||S.sxr.sc!==s)S.sxr={sc:s,r:{}};return S.sxr.r;}
function sxN(){return (S.turn&&S.turn.cur)||1;}
function sxSide(){try{return smPhs(smOrd());}catch(e){return '';}}
function sxOn(n,p){return sxSide()===n&&(!p||rdPh()===p);}
function sxL(n){return nmSideList(nmSuSide(n)).filter(function(e){return e&&!e.off;});}
function sxFoot(e){return !!(e.grp&&!e.veh&&!e.gun);}
function sxMmc(e){return rdItems(e.grp).filter(function(u){return u.kind==='mmc'&&!u.x.berserk;}).length;}
function sxSave(){try{saveState();}catch(e){}sxDraw();Draw();}
function sxD6(){return 1+Math.floor(Math.random()*6);}
function sxDice(k,c){return '<div class="sxR"><span'+(c?' style="color:'+c+'"':'')+'>'+(c?'赤 dr':k==='w'?'白 dr':'dr')+'</span>'+[1,2,3,4,5,6].map(function(i){return '<button class="'+(SXD[k]===i?'on':'')+'" onclick="event.stopPropagation();mfSxD(\''+k+'\','+i+')">'+i+'</button>';}).join('')+'</div>';}
function sxB(t,f,on,go){return '<button class="'+(on?'on ':'')+(go?'go':'')+'" onclick="event.stopPropagation();'+f+'">'+t+'</button>';}
function sxP(t){return '<div class="sxP">'+t+'</div>';}
/* 端の道路のヘクス。隣り合う 2 つは 1 つの入口。[[番号..]..] を東から西へ */
function sxRoads(d){var f=Z.RE(d),L=[];BTG.nodes.forEach(function(N,i){if(f(i))L.push(i);});L.sort(function(a,b){return znP(a,'西')-znP(b,'西');});var o=[];L.forEach(function(i){var q=o[o.length-1];if(q&&btDist(q[q.length-1],i)<=1)q.push(i);else o.push([i]);});return o;}
/* 建物を nat だけが占めているか: MMC(混乱なし)がいて、敵の部隊がいない */
function sxHold(n,b,h){var f=Z.T(b+h),a=false,x=false;Object.keys((curScen()||{}).f||{}).forEach(function(m){sxL(m).forEach(function(e){if(!sxFoot(e)||e.rd)return;var i=btNodeOf(e.boardId,e.col,e.row);if(i==null||!f(i))return;var U=rdItems(e.grp);if(m===n){if(U.some(function(u){return u.kind==='mmc'&&!u.x.broken;}))a=true;}else if(U.some(function(u){return !u.x.broken;}))x=true;});});return a&&!x;}
function sxMor(u){var D=(UNITS[u.nat]||{})[u.kind==='smc'?'smc':'mmc']||[],q=D.filter(function(x){return x.lbl===u.lbl;})[0];return q?q.mor:null;}
var SX={
 BV3:{t:'開始時の NMC(SSR2)',due:function(r){return sxN()===1&&sxOn('GER','rph')&&this.L(r).length>0;},see:function(r){return sxN()===1&&sxSide()==='GER';},
  L:function(r){return sxL('SOV').filter(function(e){return sxFoot(e)&&!(r.nmc||{})[e.grp]&&rdItems(e.grp).some(function(u){return /^4-4-7/.test(u.lbl)&&!u.x.broken;});});},
  h:function(r){var L=this.L(r);return sxP('最初の独軍の RPh の終わりに、ソ連軍の 4-4-7 は全部 NMC を受けます。失敗は混乱と DM。ELR・HoB・PIN もふつうどおり。指揮官は受けません。判定の画面では 4-4-7 を押して、1 個ずつ振ってください(「残りを全部振る」は使わない)。')+(L.length?L.map(function(e){return '<div class="sxR"><span>'+znNm(btNodeOf(e.boardId,e.col,e.row))+'　4-4-7 ×'+rdItems(e.grp).filter(function(u){return /^4-4-7/.test(u.lbl)&&!u.x.broken;}).length+'</span>'+sxB('NMC を判定','mfSxA(\'nmc\',\''+e.grp+'\')',0,1)+sxB('済み','mfSxA(\'nmcx\',\''+e.grp+'\')')+'</div>';}).join(''):sxP('<b>全部済みました。</b>'));}},
 ASLE:{t:'開始時の TC(SSR2)',due:function(r){return sxN()===1&&sxOn('GER','rph')&&!r.tc;},see:function(){return sxN()===1;},
  h:function(r){return sxP('最初の配置の後、独軍の歩兵はそれぞれ TC を受けます。失敗すると混乱で始まりますが、最初の独軍の RPh では DM になりません。指揮官が先に受け、混乱しなければ同じ Location の部隊に指揮修正が付きます。')+(r.tc?r.tc.map(function(q){return '<div class="sxR"><span>'+q.h+' '+esc(q.l)+'　DR '+q.d+(q.m?(q.m>0?'+':'−')+Math.abs(q.m):'')+' / 士気 '+q.mo+'</span><b style="color:'+(q.ok?'#40c080':'#ff8a70')+'">'+(q.ok?'成功':'混乱')+'</b></div>';}).join('')||sxP('独軍の歩兵がいません'):sxB('🎲 全部の TC を振る','mfSxA(\'tc\')',0,1));}},
 BV5:{t:'増援の DR(SSR4・5)',k:function(){return 'd'+sxN();},due:function(r){return sxOn('SOV','rph')&&!r[this.k()]&&!sxHold('GER','20','C7');},see:function(){return true;},
  h:function(r){var q=r[this.k()],g=sxHold('GER','20','C7'),c=r.can||0,h=sxP('独軍の離脱による打ち消し(SSR5): 東端から出た分隊相当 1 個ごとに 1、MMC と一緒に出た指揮官・HMG・MMG 1 個ごとに 1。残り <b>'+c+'</b>')+'<div class="sxR"><span></span>'+sxB('−','mfSxA(\'can\',-1)')+sxB('+','mfSxA(\'can\',1)')+'</div>';
   if(!sxOn('SOV','rph')&&!q)h+=sxP('ソ連軍の RPh の開始時に振ります。');else if(q)h+=sxP('T'+sxN()+': 赤 '+q.c+'・白 '+q.w+' → <b style="color:'+(q.n?'#40c080':'#ff8a70')+'">'+(q.n?'6-2-8 が '+q.n+' 個'+(q.l?'と '+q.l:'')+'、東端のどこからでも進入':q.c<sxN()?'打ち消しで増援なし':'増援なし(赤 dr がターン数より小さくない)')+'</b>'+(q.b?'<br>ゾロ目: 弾薬ボートが着きました。次のソ連軍のターンから弾薬不足が解けます。':q.bl?'<br>ゾロ目でしたが、打ち消しで弾薬ボートも失いました。':''))+(q.n?sxP('「部隊の準備」のソ連軍の増援の組から、この数だけ編成に入れてください。'):'');
   else if(g)h+=sxP('<b>独軍が建物 20C7 を単独で占めているので、増援の DR はしません。</b>');else h+=sxDice('c','#ff7a70')+sxDice('w')+sxB('🎲 判定する','mfSxA(\'bv5\')',0,1);
   return h+sxP(r.boat?(sxN()>=r.boat?'弾薬不足は解けています。ただし、東端まで敵のいないヘクスの列をたどれない部隊・包囲された部隊は弾薬不足のままです(SSR3、手で)。':'弾薬は T'+r.boat+' のソ連軍のターンから。'):'弾薬ボートはまだ着いていません(弾薬不足)。');}},
 BV7:{t:'戦車の離脱と再登場(SSR4)',due:function(r){return !!(r.ex&&r.ex.t===sxN()&&sxSide()==='SOV'&&/^(rph|mph)$/.test(rdPh())&&!r.ex.done);},see:function(){return true;},
  h:function(r){var x=r.ex;if(x){var L=sxRoads(x.s),k=x.i+x.f,out=k>=L.length,T='T'+x.t;return sxP(znNm(L[x.i][0])+' から離脱。dr '+x.d+(x.g?'(−'+x.g+' = '+x.f+')':'')+' → <b>'+T+' に再登場</b>')+sxP(out?(x.t<=11?'<b style="color:#40c080">最後の入口を過ぎるので、西端から離脱した扱いです(勝利条件)。</b>':'<b style="color:#ff8a70">T12 以降なので、勝利条件にはなりません。</b>'):'入口: <b>'+L[k].map(znNm).join('・')+'</b>。通常の MP の半分だけで進入します。')+(x.t>11&&!out?sxP('ゲームは T11 までなので再登場できません。'):'')+'<div class="sxR"><span>独軍が盤外に残した分隊・乗員付きの砲(道路だけに −1 ずつ)</span>'+sxB('−','mfSxA(\'bv7g\',-1)')+'<b>'+x.g+'</b>'+sxB('+','mfSxA(\'bv7g\',1)')+'</div>'+(x.g?sxP('独軍の指揮官も '+Math.ceil(x.g/2.5)+' 人、盤外に残っている必要があります。'):'')+sxB('取り消す','mfSxA(\'bv7x\')');}
   var s=SXD.s||'北',L2=sxRoads(s);return sxP('ゲーム中 1 回、ソ連軍は戦車を北端か南端の道路から離脱させ、そのターンの終わりに秘密の dr を振ります。結果は相手に見せないでください。')+'<div class="sxR"><span>離脱した側</span>'+sxB('北端','mfSxA(\'s\',\'北\')',s==='北')+sxB('南端','mfSxA(\'s\',\'南\')',s==='南')+'</div><div class="sxR sxW"><span>離脱したヘクス</span>'+L2.map(function(q,i){return sxB(q.map(znNm).join('・'),'mfSxA(\'hx\','+i+')',SXD.i===i);}).join('')+'</div>'+sxDice('d')+sxB('🎲 再登場の dr','mfSxA(\'bv7\')',0,1);}},
 BV8:{t:'進入の記録(SSR1)と移動の禁止(SSR6)',due:function(r){return sxN()===1&&rdPh()==='rph'&&!this.ok(r);},see:function(){return true;},ok:function(r){var g=r.g||{},s={};return [1,2,3].every(function(i){var q=g[i];if(!q||!q.t||!q.h||s[q.t])return false;s[q.t]=1;return true;});},
  h:function(r){var g=r.g||{},h=sxP('配置の前に、独軍は組ごとに進入するターンと道路のヘクスを秘密に決めます。1 ターンに 1 組だけ、そのヘクスか隣から全部が進入します。同じ入口を何回使ってもかまいません。');[1,2,3].forEach(function(i){var q=g[i]||{},dup=q.t&&[1,2,3].some(function(j){return j!==i&&(g[j]||{}).t===q.t;});h+='<div class="sxR sxW"><span>グループ'+i+(dup?' <b style="color:#ff8a70">同じターン</b>':'')+'</span>'+[1,2,3].map(function(t){return sxB('T'+t,'mfSxA(\'g8\','+i+',\'t\','+t+')',q.t===t);}).join('')+['20I10','20Q10','20Y10'].map(function(x){return sxB(x,'mfSxA(\'g8\','+i+',\'h\',\''+x+'\')',q.h===x);}).join('')+'</div>';});
   return h+sxP('盤 23 のソ連軍: <b>'+(sx8No(r)?'T3 まで移動・突撃できません(敗走はできます)':'動けます')+'</b>');}},
 BV10:{t:'動ける MMC の数(SSR6)',k:function(){return 'd'+sxN();},due:function(r){return sxOn('SOV','rph')&&!r[this.k()];},see:function(){return sxSide()==='SOV';},
  h:function(r){var q=r[this.k()];return sxP('ソ連軍の RPh の開始時に dr を振り、ターン数 '+sxN()+' を足した数だけ、その MPh に MMC が動けます。SMC・突撃・敗走は自由。狂乱は数えません。「?」のスタックは、SW・SMC と見せない限り、下のカウンターも 1 個ずつ MMC と数えます(手で)。')+(q?sxP('T'+sxN()+': dr '+q+' + '+sxN()+' = <b style="color:#ffd060">'+(q+sxN())+' 個</b>、動いた '+sx10(r)+' 個')+sxB('振り直す(直し)','mfSxA(\'del\')'):sxDice('d')+sxB('🎲 判定する','mfSxA(\'dr\')',0,1));}},
 BV129:{t:'増援の dr(SSR4)',C:{2:2,3:4,4:6},k:function(){return 'd'+sxN();},due:function(r){return sxOn('GER','rph')&&!r.in&&!r[this.k()]&&!!this.C[sxN()];},see:function(){return true;},
  h:function(r){var c=this.C[sxN()],q=r[this.k()];return sxP('独軍の RPh の開始時に dr。手番表の丸数字(T2=2・T3=4・T4=6)以下なら、次の MPh に AFV 全部が、どれか 1 枚の盤の東端か西端から進入しなければなりません。勝利に必要な CVP は、進入したターンの丸数字だけ増えます。')+(r.in?sxP('<b style="color:#40c080">T'+r.in+' に進入</b>(必要な CVP +'+this.C[r.in]+'、勝利条件に入れました)')+sxB('取り消す(直し)','mfSxA(\'del\')'):q?sxP('T'+sxN()+': dr '+q+' → <b style="color:#ff8a70">まだ来ません</b>'):!c?sxP('このターンは振りません。'):sxDice('d')+sxB('🎲 判定する('+c+' 以下)','mfSxA(\'dr\')',0,1));}},
 BV131:{t:'戦車の進入の dr(SSR3)',k:function(){return 'd'+sxN();},due:function(r){return sxOn('GER','rph')&&!r.in&&!r[this.k()];},see:function(){return true;},
  h:function(r){var q=r[this.k()];return sxP('独軍の RPh に dr が 1 の時だけ、戦車が進入できます。')+'<div class="sxR"><span>バランス(独): dr が現在のターン数以下で進入</span>'+sxB(r.bal?'✓ 使う':'使わない','mfSxA(\'bal\')',r.bal)+'</div>'+(r.in?sxP('<b style="color:#40c080">T'+r.in+' から北端に進入できます。</b>')+sxB('取り消す(直し)','mfSxA(\'del\')'):q?sxP('T'+sxN()+': dr '+q+' → <b style="color:#ff8a70">まだ進入できません</b>'):sxDice('d')+sxB('🎲 判定する('+(r.bal?sxN()+' 以下':'1 だけ')+')','mfSxA(\'dr\')',0,1));}},
 BV124:{t:'国境(SSR3)',due:function(){return false;},see:function(){return true;},h:function(){return sxP('芬蘭軍は盤 4 の N列より東に入れません(射撃はできます)。移動・突撃・敗走で止めます。');}},
 BV130:{t:'独軍の車両(SSR4)',due:function(){return false;},see:function(){return sxN()===1;},h:function(){return sxP('T1 は、独軍の車両は移動も Motion Status Attempt もできません。移動は止めます。Motion Status Attempt は手で守ってください。');}},
 ASLG:{t:'盤 4 と Convoy(SSR3・4)',due:function(){return false;},see:function(){return sxN()<=1||sxSide()==='GER';},h:function(){return sxP('独軍は T2 より前に盤 4 へ入れません(移動・突撃・敗走で止めます)。第1装甲軍は T5 から、Convoy で東端の道路ヘクス 1 か所から進入します(Convoy の動き E11 は手で)。');}}
};
function sx8No(r){if(sxN()>=3||r.g23)return false;if(sxL('GER').some(function(e){return String(e.boardId)==='23';})){r.g23=1;return false;}return true;}
/* BV10: この MPh に動いた MMC */
function sx10(r){return (r['m'+sxN()]||[]).reduce(function(a,q){return a+q.n;},0);}
/* 動く前の確かめ。'' なら動ける */
function sxNo(sd,e,adv){var s=znId();if(!SX[s]||!e)return '';var r=sxR(),nat=Object.keys((curScen()||{}).f||{}).filter(function(n){return nmSuSide(n)===sd;})[0];
  if(s==='BV8'&&nat==='SOV'&&String(e.boardId)==='23'&&sx8No(r))return '盤 23 のソ連軍は、独軍が盤 23 に入るまで T3 より前に動けません(SSR6)';
  if(s==='BV130'&&nat==='GER'&&e.veh&&sxN()===1)return '独軍の車両は T1 に動けません(SSR4)';
  if(s==='BV10'&&!adv&&nat==='SOV'&&sxFoot(e)&&rdPh()==='mph'){var q=r['d'+sxN()];if(!q)return '';var n=sxMmc(e),L=r['m'+sxN()]||[];if(n&&!L.some(function(z){return z.g===e.grp;})&&sx10(r)+n>q+sxN())return 'このターンに動ける MMC は '+(q+sxN())+' 個です。もう '+sx10(r)+' 個動きました(SSR6)';}
  return '';}
/* 入れないヘクス(MPh・APh・RtPh) */
window.MF_SXNO=function(bd,c){var s=znId();if(s!=='BV124'&&s!=='ASLG')return '';var M=null;try{M=MF_MVA();}catch(e){}var sd=M&&(M.sd||M.eh&&(M.eh.grp||M.eh.veh)&&rdSd(M.eh));if(!sd)return '';if(s==='BV124'&&sd===nmSuSide('FIN')&&String(bd)==='4'&&c<losHexNameToColRow('N1').col)return '芬蘭軍は国境(盤 4 の N列)より東に入れません(SSR3)';if(s==='ASLG'&&sd===nmSuSide('GER')&&String(bd)==='4'&&sxN()<2)return '独軍は T2 より前に盤 4 へ入れません(SSR3)';return '';};
(function(){var o=window.ASLFULL_ROUTE_MF;window.ASLFULL_ROUTE_MF=function(last,bd,c){var m='';try{m=MF_SXNO(bd,c);}catch(e){}return m?{err:m}:o.apply(this,arguments);};})();
window.mfSxD=function(k,i){SXD[k]=SXD[k]===i?null:i;sxDraw();};
window.mfSx=function(v){SXO=v==null?!SXO:!!v;if(SXO)try{btEnsureGraph().then(function(){sxDraw();});}catch(e){}sxDraw();};
window.mfSxA=function(a,x,y,z){var r=sxR(),s=znId(),n=sxN(),q=SX[s];if(!q)return;try{if(!/^(s|hx)$/.test(a))nmBkSnap('シナリオの判定');}catch(e){}
  if(a==='s'){SXD.s=x;SXD.i=null;sxDraw();return;}if(a==='hx'){SXD.i=x;sxDraw();return;}
  if(a==='nmc'||a==='nmcx'){r.nmc=r.nmc||{};r.nmc[x]=1;if(a==='nmc'){var e=enE(x),sd=rdSd(e),h={bd:String(e.boardId),col:e.col,row:e.row,lv:MF_FL.of(e)};SXO=false;sxSave();mfMcFromB('NMC',null,h,sd);return;}}
  else if(a==='can')r.can=Math.max(0,(r.can||0)+x);
  else if(a==='bal')r.bal=r.bal?0:1;
  else if(a==='del'){if(r.in){if(s==='BV129'&&window.MF_VCSET)MF_VCSET('n:plus',0);delete r['d'+r.in];delete r.in;}else delete r[q.k()];}
  else if(a==='g8'){r.g=r.g||{};var g=r.g[x]=r.g[x]||{};g[y]=g[y]===z?null:z;}
  else if(a==='tc'){r.tc=[];var H={};sxL('GER').forEach(function(e){if(!sxFoot(e))return;rdItems(e.grp).forEach(function(u){if(u.kind!=='mmc'&&u.kind!=='smc'||u.x.dmy)return;var k=mnK(e)+':'+MF_FL.of(e)+(e.rd?'r'+e.rd.v:'');(H[k]=H[k]||[]).push({e:e,u:u});});});
    Object.keys(H).forEach(function(k){var ld=0;H[k].sort(function(a,b){return (a.u.kind==='smc'?0:1)-(b.u.kind==='smc'?0:1);});H[k].forEach(function(p){var mo=sxMor(p.u);if(mo==null)return;var d=sxD6()+sxD6(),m=ld,ok=d+m<=mo;r.tc.push({h:znNm(btNodeOf(p.e.boardId,p.e.col,p.e.row)),l:p.u.lbl.replace(/\[.*$/,''),d:d,m:m,mo:mo,ok:ok});if(!ok){p.u.x.broken=true;p.u.x.dm=false;nmGeSync(p.e.grp);}else if(p.u.kind==='smc'){var t=/^\d+([-+]\d+)$/.exec(p.u.lbl.replace(/\[.*$/,''));if(t&&+t[1]<ld)ld=+t[1];}});});}
  else if(a==='dr'){var d=SXD.d||sxD6();r[q.k()]=d;if(s==='BV129'&&d<=q.C[n]){r.in=n;if(window.MF_VCSET)MF_VCSET('n:plus',q.C[n]);}if(s==='BV131'&&(r.bal?d<=n:d===1))r.in=n;}
  else if(a==='bv5'){var c=SXD.c||sxD6(),w=SXD.w||sxD6(),ok=c<n,can=r.can||0,k=ok?Math.max(0,c-can):0,l=null;if(k>0)[[12,'10-2'],[11,'9-2'],[10,'9-1'],[9,'8-1'],[8,'8-0'],[7,'7-0']].some(function(t){if(c+w>=t[0]){l=t[1];return true;}});if(ok)r.can=Math.max(0,can-c);r[q.k()]={c:c,w:w,n:k,l:l,b:ok&&c===w&&k>0?1:0,bl:ok&&c===w&&!k?1:0};if(ok&&c===w&&k>0&&!r.boat)r.boat=n+1;}
  else if(a==='bv7'){if(SXD.i==null){btToast('離脱したヘクスを選んでください');return;}var d7=SXD.d||sxD6(),g7=r.off7||0;r.ex={s:SXD.s||'北',i:SXD.i,n:n,d:d7,g:g7,f:Math.max(0,d7-g7),t:n+d7};}
  else if(a==='bv7g'&&r.ex){r.ex.g=Math.max(0,r.ex.g+x);r.ex.f=Math.max(0,r.ex.d-r.ex.g);r.off7=r.ex.g;}
  else if(a==='bv7x')delete r.ex;
  SXD.d=SXD.c=SXD.w=null;sxSave();};
/* 進入の範囲を、判定の結果で変える */
function sxEntry(e,G,i){var s=znId(),r=sxR(),n=sxN(),nat=null;if(!SX[s]&&s!=='ASLC')return null;var sd=rdSd(e);
  if(s==='BV129'&&sd===nmSuSide('GER')&&e.veh)return r.in?(n===r.in?(Z.E('東')(i)||Z.E('西')(i)?{ok:1}:{bad:'東端か西端から進入します(SSR4)'}):{bad:'増援は T'+r.in+' に全部進入します(SSR4)'}):{bad:'増援の dr がまだ成功していません(SSR4)'};
  if(s==='BV131'&&sd===nmSuSide('GER')&&e.veh&&!r.in)return {bad:'戦車の進入の dr がまだ成功していません(SSR3)'};
  if(s==='BV8'&&sd===nmSuSide('GER')){var L=G.map(function(q){return +((/グループ(\d)/.exec(q.t)||[])[1]);}).filter(Boolean);if(L.length!==1)return null;var q=(r.g||{})[L[0]];if(!q||!q.t||!q.h)return {bad:'グループ'+L[0]+' の進入の記録がまだです(SSR1)'};if(q.t!==n)return {bad:'グループ'+L[0]+' は T'+q.t+' に進入します(SSR1)'};return Z.and(Z.E('東'),Z.D(q.h,1))(i)?{ok:1}:{bad:'グループ'+L[0]+' は '+q.h+' か、その隣から進入します(SSR1)'};}
  if(s==='BV7'&&sd===nmSuSide('SOV')&&e.veh&&r.ex&&(nmZoneEdge(i,'北')||nmZoneEdge(i,'南'))){var R=sxRoads(r.ex.s)[r.ex.i+r.ex.f];if(n!==r.ex.t)return {bad:'再登場は T'+r.ex.t+' です(SSR4)'};return R&&R.indexOf(i)>=0?{ok:1}:{bad:'再登場する入口は '+(R?R.map(znNm).join('・'):'ありません')+'(SSR4)'};}
  if(s==='ASLC'&&sd===nmSuSide('GER')&&e.veh&&n>=4)return Z.or(Z.E('南'),Z.E('東'))(i)?{ok:1}:{bad:'1 ターン遅らせた時は、南端か東端から進入します(SSR5)'};
  return null;}
function sxHalf(e){var r=sxR();return znId()==='BV7'&&r.ex&&r.ex.t===sxN()&&rdSd(e)===nmSuSide('SOV')&&e.veh&&(function(){var i=btNodeOf(e.boardId,e.col,e.row);return i!=null&&(nmZoneEdge(i,'北')||nmZoneEdge(i,'南'));})();}
function sxCss(){return '<style>#mfSx{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,94vw);max-height:86vh;overflow:auto;z-index:9600;background:#1c1f27;border:1px solid #39414f;border-radius:14px;color:#e8eef4;padding:14px 16px;font-family:AppFont,AppJP,monospace;box-shadow:0 10px 40px #000}#mfSx .zh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;font-size:17px;margin-bottom:6px}#mfSx .sxP{font-size:14px;line-height:1.6;padding:6px 0;color:#c9d3df}#mfSx .sxR{display:flex;align-items:center;gap:6px;padding:5px 0;font-size:14px}#mfSx .sxR>span{flex:1;min-width:0}#mfSx .sxW{flex-wrap:wrap}#mfSx .sxW>span{flex:1 0 100%}#mfSx button{font:700 14px AppFont,AppJP,monospace;color:#e8eef4;background:#262d38;border:1px solid #39414f;border-radius:8px;padding:9px 13px}#mfSx button.on{border-color:#ffd060;color:#ffd060;background:#2a2416}#mfSx button.go{background:#2f7fa8;border-color:#5ab4de;margin-top:4px}</style>';}
function sxDraw(){var s=znId(),q=SX[s],d=document.getElementById('mfSx');if(!q||!SXO){if(d)d.remove();sxChip();return;}if(!d){d=document.createElement('div');d.id='mfSx';d.onclick=function(e){e.stopPropagation();};document.body.appendChild(d);}
  var b='';if(!btGraphReady())b=sxP('地図を読んでいます…');else try{b=q.h(sxR());}catch(e){console.log('sx',e);}d.innerHTML=sxCss()+'<div class="zh"><span>'+q.t+'</span><button onclick="event.stopPropagation();mfSx(0)">閉じる</button></div>'+b;sxChip();}
function sxChip(){var s=znId(),q=SX[s],c=document.getElementById('mfSxC'),r=null,due=false,see=false,map=document.querySelector('[onclick*="LosMapClick"]');if(q&&map)try{r=sxR();if(btGraphReady()){due=q.due(r);see=due||q.see(r);}}catch(e){}
  if(!q||!map||!see||SXO){if(c)c.remove();return;}if(!c){c=document.createElement('button');c.id='mfSxC';c.onclick=function(e){e.stopPropagation();mfSx(1);};document.body.appendChild(c);}
  c.style.cssText='position:fixed;left:12px;top:92px;z-index:60;font:700 13px AppFont,AppJP,monospace;padding:8px 12px;border-radius:10px;border:1px solid '+(due?'#ffb347':'#39414f')+';background:'+(due?'#3a2a10':'#1c1f27ee')+';color:'+(due?'#ffd060':'#b8c4d2')+';box-shadow:0 3px 10px #0008;max-width:46vw;text-align:left';var t=(due?'● ':'')+q.t;if(c.textContent!==t)c.textContent=t;}
/* フェイズごとの片付けと知らせ */
var SXT='';function sxTick(){var s=znId(),q=SX[s];if(q){if(!btGraphReady()){try{btEnsureGraph().then(function(){sxChip();});}catch(e){}}var r=sxR();if(s==='BV8')sx8No(r);
  if(s==='BV5'&&r.boat&&sxN()>=r.boat&&!r.rel&&(sxN()>r.boat||sxSide()==='SOV')){r.rel=1;var a=S.aslAmmo;if(!(a&&a.rel&&a.rel.BV5))try{setTimeout(function(){ASLFULL_AMMO_SET('rel');btToast('BV5 SSR3: ソ連軍の弾薬不足が解けました');},50);}catch(e){}}
  if(btGraphReady()){var due=false;try{due=q.due(r);}catch(e){}var k=s+rdTk()+rdPh();if(due&&SXT!==k){SXT=k;setTimeout(function(){btToast(q.t+' をしてください(左上の札)');},700);}}}sxChip();}
(function(){var D0=window.Draw;window.Draw=Draw=function(){var x=D0.apply(this,arguments);try{sxTick();}catch(e){console.log('sxTick',e);}return x;};})();
window.MF_SX={hook:function(){['mfMvStart','mfVMvStart'].forEach(function(n){var o=window[n];window[n]=function(sd,eh){var m='';try{m=sxNo(sd,eh,0);}catch(e){console.log('sxNo',e);}if(m){btToast(m);return;}return o.apply(this,arguments);};});
  /* BV10: 動き終わった MMC を数える */
  var e0=window.mfMvEnd;window.mfMvEnd=function(){var M=MF_MVA(),g=null;try{if(M&&!M.test&&!M.veh&&znId()==='BV10'&&M.sd===nmSuSide('SOV')&&sxFoot(M.eh)&&rdPh()==='mph')g={g:M.eh.grp,n:sxMmc(M.eh)};}catch(e){}var x=e0.apply(this,arguments);if(g&&g.n&&!MF_MVA()){var r=sxR(),k='m'+sxN(),L=r[k]=r[k]||[];if(!L.some(function(z){return z.g===g.g;}))L.push(g);sxSave();}return x;};},no:sxNo,r:sxR,on:function(){return SXO;}};
