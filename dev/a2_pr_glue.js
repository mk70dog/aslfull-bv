/* ---------- v592(sample-ui57): 乗っている兵(PRC)の白兵戦(A11.611・A11.62)と車両の捕獲(A11.52・A21.2) ----------
 * x.rd={k:'r' Rider|'p' Passenger,V 車両}。白兵戦の画面だけの印(地図の乗車はまだ無い)。
 * Rider: 歩兵として攻撃される(−1)・攻撃する(+1)。Passenger: 別には攻撃されない。装甲のない止まった車両の Passenger だけ、ほかの敵がいなくなってから捕獲できる(−2 と捕獲 +1、反撃は +2)。装甲 HT の Passenger は CE なら車両の攻撃に加わる。
 * 車両が白兵戦で撃破されたら乗っている全員を除去。Q.capq={s,V,P 乗る部隊の番号}=捕獲してだれが乗るか。e.capd={n 元の国,by}=捕獲した車両。作り方 dev/a2_build57.py */
function prdP(x){return !!(x.rd&&x.rd.k==='p');}
function prdHt(x){return prdP(x)&&!x.rd.V.v.unarmored;}
function prdBu(x){return prdHt(x)&&!x.rd.V.e.ce;}
function prdDel(x){return !x.rd?0:x.rd.k==='r'?-1:-2;}
function prdAtk(A){return (A.some(function(x){return x.rd&&x.rd.k==='r';})?1:0)+(A.some(prdP)?2:0);}
/* いま別の目標にできるか(A11.611・A11.52) */
function prdTgt(x){if(!prdP(x))return true;var V=x.rd.V;if(!V.v.unarmored||sqSt(V).mv==='mot'||V.gone)return false;return !ccSide(x.side).some(function(y){return !y.gone&&!prdP(y);});}
function prdOn(V){return CCG.A.concat(CCG.D).filter(function(x){return x.rd&&x.rd.V===V;});}
function prdYr(){try{var c=curScen();return parseInt(String(c.dt).split('/')[0],10)||0;}catch(e){return 0;}}
function prdCar(V){return /carrier|キャリア|キャリヤ/i.test(V.e.veh+' '+(V.v.lbl||''));}
/* 乗り方: 装甲なし・HT は中(PP があるもの)。戦車・TD・SPA・SPAA・突撃砲・Carrier は上(D6.2)。ほかの車両の上は SMC 1 人だけ */
function prdKinds(V){var t=String(V.v.vtype||''),un=!!V.v.unarmored,ht=/ht/.test(t),L=[];if((un||ht||prdCar(V))&&V.v.pp!==0)L.push('p');if(!un&&!ht)L.push('r');return L.length?L:['p'];}
function prdPp(x){return x.kind==='smc'?0:sqHs(x)?5:10;}
function prdWhy(x,V,k){var on=prdOn(V).filter(function(y){return y!==x&&y.rd.k===k&&!y.gone;}),pp=on.concat([x]).reduce(function(a,y){return a+prdPp(y);},0),t=String(V.v.vtype||''),y=prdYr();
  if(k==='r'){if(x.brk||x.pin)return 'PIN・混乱した部隊は Rider でいられない(Bail Out、D6.23)';if(y&&y<1942||y===1942&&x.nat!=='SOV')return y<1942?'1942 年より前は Rider を使えない(D6.2)':'1942 年の Rider はソ連だけ(D6.2)';
    var big=!t||/^(MT|HT|LT|AG|TD|SPA|SPAA)/.test(t)&&!/ht|tr/.test(t)||prdCar(V);if(!big&&(x.kind!=='smc'||on.length))return 'この車両の上は SMC 1 人だけ(D6.2)';if(pp>(prdCar(V)?8:14))return '上は '+(prdCar(V)?8:14)+' PP まで(分隊 10・HS 5、D6.2)';}
  else{var c=prdCar(V)?4:V.v.pp;if(c&&pp>c)return '中は '+c+' PP まで(分隊 10・HS 5、D6.1)';if(x.kind==='smc'&&on.filter(function(q){return q.kind==='smc';}).length>=4)return 'SMC は 4 人まで(D6.1)';}return '';}
window.mfPrd=function(pid,s,i){var x=ccU(pid),V=CCG.sq.V[s][i];if(!x||!V||CCG.applied)return;var K=prdKinds(V),j=x.rd&&x.rd.V===V?K.indexOf(x.rd.k)+1:0,w='';for(;j<K.length;j++){w=prdWhy(x,V,K[j]);if(!w)break;}if(w&&j>=K.length)btToast(w);x.rd=j<K.length?{k:K[j],V:V}:null;sqBlank();ryDraw();};
function prdRow(s,V){if(V.gone||CCG.applied)return '';var L=ccSide(s).filter(function(x){return !x.gone&&!x.una&&!x.esc;});if(!L.length)return '';return it('乗っている部隊','押すたびに '+prdKinds(V).map(function(k){return k==='r'?'上(Rider)':'中(Passenger)';}).join(' → ')+' → 降りている',L.map(function(x){var o=x.rd&&x.rd.V===V;return bt(!!o,esc(x.lbl)+(o?(x.rd.k==='r'?' 上':' 中'):''),"mfPrd("+x.pid+",'"+s+"',"+V.i+")");}).join(''),'ij2W');}
/* PIN・混乱した Rider は Bail Out(D6.23・D6.24) */
function prdBail(){CCG.A.concat(CCG.D).forEach(function(x){if(x.rd&&x.rd.k==='r'&&!x.gone&&(x.brk||x.pin)){x.rd=null;x.log.push('Bail Out(D6.24)');CCG.log.push(x.lbl+': PIN・混乱したので Bail Out。NMC と SW の故障(dr 4〜6)は手で(D6.24)');}});}
function prdKill(V){var L=prdOn(V).filter(function(x){return !x.gone;});if(!L.length)return;ccDoEff(L.map(function(x){return {x:x,gone:true,t:'車両と一緒に除去(A11.611)'};}));CCG.log.push(V.lbl+' に乗っていた '+L.map(function(x){return x.lbl;}).join('・')+' も除去(A11.611)');if(window.MF_PW)MF_PW.ccAfter(CCG);}
/* 装甲 HT の Passenger は CE のとき、FP を車両の FP に足せる(A11.62・D6.62)。PIN は半分 */
function prdMg(V){return V.v.unarmored?[]:prdOn(V).filter(function(x){return prdP(x)&&!x.gone&&!x.brk&&!x.una;}).map(function(x){return ['p'+x.pid,'乗客 '+x.lbl.replace(/\[.*$/,''),ccFP(x)*(x.pin?0.5:1),!V.e.ce];});}
function prdLd(V,mg){var L=prdOn(V).filter(function(x){return mg['p'+x.pid]&&!V.use['p'+x.pid]&&!x.gone;});if(!L.some(function(x){return x.kind!=='smc';}))return 0;return L.filter(function(x){return x.kind==='smc'&&!x.pin&&!isHr(x)&&!x.bsk;}).map(ccCmd).sort(function(a,b){return a-b;})[0]||0;}
/* ---- 車両の捕獲 ---- */
function vcpArm(V){var v=V.v,m=v.mg||{};return !!(v.ma||m.cmg||m.bmg||m.rmg||m.aamg);}
/* 攻撃しない捕獲は「any Infantry unit」(A21.2)・「opposing Infantry」(A11.52)。Infantry=徒歩の SMC・MMC 全部(索引)なので、混乱・狂乱・非武装も入る。乗っている兵と捕虜は入らない */
function vcpWho(s){return ccSide(s).filter(function(x){return !x.gone&&!x.esc&&!x.rd&&!x.wd&&!x.needWound;});}
/* 捕獲を試みる攻撃(A20.22 +1): 乗員のいる AFV と Motion 以外。乗客のいる車両は乗客を捕虜にする(A11.52)。狂乱は宣言できない */
function vcpTry(V,A){var st=sqSt(V);if(st.mv==='mot'||!(st.aband||V.v.unarmored)||prdOn(V).some(function(x){return !x.gone;}))return false;return !A.some(function(x){return x.bsk;});}
/* 攻撃しなくても捕獲できるか。un=武装も護衛もない、止まった装甲なしの車両はすぐ(A11.52)・ab=放棄された車両は、敵の兵がいなければフェイズの終わりに(A21.2) */
function vcpWhy(s,V,end){if(V.gone||V.noc||ccSide(ccOp(s)).some(function(x){return !x.gone;}))return '';var st=sqSt(V);if(st.aband)return end?'ab':'';if(V.v.unarmored&&st.mv!=='mot'&&(V.pcap||!vcpArm(V)))return 'un';return '';}
function vcpFind(end){var Q=CCG.sq,R=null;['A','D'].forEach(function(s){if(R||!vcpWho(s).length)return;Q.V[ccOp(s)].forEach(function(V){var w=R?'':vcpWhy(s,V,end);if(w)R={s:s,V:V,w:w,P:vcpWho(s).map(function(x){return x.pid;})};});});return R;}
/* 車両の Passenger が全部捕虜になったら車両も捕獲(A11.52) */
function vcpPas(T){var L=[];T.forEach(function(x){if(prdP(x)&&L.indexOf(x.rd.V)<0)L.push(x.rd.V);});L.forEach(function(V){var P=prdOn(V);if(P.length&&P.every(function(x){return x.gone;}))V.pcap=1;});}
function vcpHs(x){return x.kind==='mmc'&&!sqHs(x)?(CASUAL_MAP[x.nat]||{})[x.lbl]:null;}
window.mfVcp=function(pid,hs){var G=CCG,Q=G.sq,C=Q.capq;if(!C)return;var V=C.V,e=V.e,nm=ccNm(C.s);if(!pid){V.noc=1;Q.capq=null;G.log.push(nm+': '+V.lbl+' は捕獲しない');sqNext();return;}
  var x=ccU(pid),arm=vcpArm(V),sd=C.s==='A'?G.lk.sd:lkOpp(G.lk.sd),od=lkOpp(sd),L=nmSideList(od),j=L.indexOf(e),by,lb=x.lbl;try{if(!G._bk){G._bk=1;nmBkSnap('判定の結果');}}catch(z){}
  if(window.MF_VCV)MF_VCV(od,e);
  if(!arm&&x.kind!=='smc')by={k:'drv',lbl:'操縦手'};
  else if(arm&&hs&&vcpHs(x)){by={k:'hs',lbl:vcpHs(x),nat:x.nat};x.lbl=by.lbl;x.log.push('HS が '+V.lbl+' に乗った');x.inv=1;}
  else{by={k:x.kind==='smc'?'smc':/乗員/.test(x.lbl)?'crew':sqHs(x)?'hs':'sq',lbl:x.lbl,nat:x.nat};x.gone=true;x.log.push(V.lbl+' に乗った');x.inv=1;}
  if(x.inv){lkSync(G,[x]);x.inv=0;}
  var st=nmStOf(e);delete st.aband;delete st.mv;e.capd={n:V.nat,by:by};e.ce=false;if(j>=0)L.splice(j,1);nmSideList(sd).push(e);V.gone=true;V.out='捕獲された';Q.capq=null;
  G.log.push(nm+': '+V.lbl+' を捕獲。'+(by.k==='drv'?'操縦手はただ('+lb+' はそのまま、A21.21)':'乗員: '+by.lbl+'(A21.22)'));try{logResult(function(){return {tabLbl:T('白兵戦'),text:nm+' '+V.lbl+' を捕獲(乗員 '+by.lbl+')',color:'#c8a032',detail:null};});}catch(z){}
  try{saveState();Draw();}catch(z){}sqNext();};
function vcpHTML(){var C=CCG.sq.capq,V=C.V,arm=vcpArm(V),L=C.P.map(ccU).filter(function(x){return x&&!x.gone;}),h=okBox(true,esc(V.lbl)+' を捕獲',{un:V.pcap?'乗客が全部捕虜になった(A11.52)':'武装も護衛もない止まった車両なので、すぐに捕獲(A11.52)',ab:'放棄された車両だけが残った(A21.2)',at:'捕獲の攻撃に成功(A20.22・A21.2)'+(sqSt(V).aband||!arm?'':'。乗員も捕虜(カウンターは手で)')}[C.w]);
  h+=it('だれが乗るか',arm?'乗る部隊のカウンターは外れて、車両の乗員になる。分隊は HS だけ乗せてもよい(A21.22)':'分隊・HS・乗員なら操縦手がただで付き、部隊はそのまま。指揮官は車両に入る(A21.21)',L.map(function(x){return (arm&&vcpHs(x)?bt(false,esc(x.lbl)+' から HS',"mfVcp("+x.pid+",1)"):'')+bt(false,(x.una?'非武装 ':'')+esc(x.lbl)+(x.brk?'(混乱)':''),"mfVcp("+x.pid+")");}).join('')+(C.w==='ab'?bt(false,'捕獲しない',"mfVcp(0)"):''),'ij2W');
  return h+'<div class="rmNote">捕獲した車両(手で): '+(arm?'乗員が 車両の乗員なら 捕獲した火器の罰則と赤い MP(D2.51)、HS・分隊なら MP 半分・始動の前に dr 4 以下(5 動けない・6 以上ボグ、ソ連と日本は +1)で火器の罰則は 2 倍、歩兵の乗員なら MP の制限と普通の罰則。指揮官だけなら走行不能で、CE のとき AAMG だけ(A21.22)':'乗員が代わるまで操縦手だけ(A21.21)')+'。シナリオの終わりに持っていれば CVP は 2 倍(A26.222)</div>';}
(function(){var o=window.ASLFULL_CAP20_DRM;window.ASLFULL_CAP20_DRM=function(c){return (o?o.apply(this,arguments):0)+(c&&c.prd||0);};})();
window.MF_PRD={set:function(pid,s,i,k){ccU(pid).rd=k?{k:k,V:CCG.sq.V[s][i]}:null;},why:prdWhy,vp:function(e){var b=e.capd&&e.capd.by;if(!b)return 2;return {drv:0,hs:1,sq:2,crew:2}[b.k]!=null?{drv:0,hs:1,sq:2,crew:2}[b.k]:1+Math.max(0,-(parseInt((/([+-]\d)$/.exec(b.lbl)||[])[1],10)||0));}};
