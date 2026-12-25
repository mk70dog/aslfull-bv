/* ---------- v595(sample-ui60): 同じヘクスの射撃(A7.21・A7.211・A7.212)・撃ち下ろし(D6.61・D5.311)・Unlikely Kill(A7.309) ----------
   同じ Location の撃つ側は IJ.sA={h,sd}(⇄ で入れ替え)。hexOfPx が付ける ab で grpAt が撃つ側・目標の軍を分ける。階が違う時は今までどおり階で分かれる */
function shPx(){var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);return a&&b&&hk(a)===hk(b)?{a:a,b:b}:null;}
function shRaw(h,sd){return ((sd==='f'?S_LOS.friendHexes:S_LOS.enemyHexes)||[]).filter(function(e){return e&&(e.grp||e.veh||e.gun)&&String(e.boardId)===String(h.bd)&&e.col===h.col&&e.row===h.row&&(h.lv==null||!window.MF_FL||MF_FL.of(e)===h.lv);});}
function shOn(){var p=shPx();return p&&(p.a.lv||0)===(p.b.lv||0)&&shRaw(p.a,'f').length&&shRaw(p.a,'e').length?p:null;}
function shSd(ab){var p=shPx(),s=p&&IJ.sA&&IJ.sA.h===hk(p.a)?IJ.sA.sd:null;if(!s){var at='f';try{at=nmSuSide(MF_PW.phn())||'f';}catch(e){}s=/^(dfph|dff)$/.test(phNow())?lkOpp(at):at;}return ab==='B'?lkOpp(s):s;}
function shSkip(h,e){return !!(h.ab&&shOn()&&rdSd(e)!==shSd(h.ab));}
function shSwap(){var p=shOn();if(!p)return false;IJ.sA={h:hk(p.a),sd:lkOpp(shSd('A'))};return true;}
/* 高い所から: 高さの差と距離 */
function shAdv(){var p=shPx(),R=S_LOS.result;if(p)return {d:Math.floor((p.a.lv||0)-(p.b.lv||0)),r:0};if(!R||R.elevA==null||R.elevB==null||R.range==null)return {d:0,r:99};var x=(+R.elevA)-(+R.elevB);return {d:x<0?-Math.floor(-x):Math.floor(x),r:+R.range};}
function shRed(){var q=shAdv();return Math.max(0,q.d-q.r);}
function shPrc(h,sd){return shRaw(h,sd).some(function(e){return e.rd&&rdCar(e)||e.veh;});}
/* 同じヘクスの射撃ができるか(mfIjStep2) */
function shOk(a,b){if(shOn())return true;var la=a.lv||0,lb=b.lv||0;if(la>lb)return ['f','e'].some(function(s){return shRaw(a,s).length&&shPrc(b,lkOpp(s));});if(lb-la===1)return ['f','e'].some(function(s){return shRaw(b,s).length&&shPrc(a,lkOpp(s));});return false;}
/* BU の装甲 HT の乗客・OT の乗員に当たるか: 同じヘクスの同じ階か上から(A7.211)、または高さの差が距離より大きい(D6.61) */
function shHit(){return !!(shPx()&&shAdv().d>=0)||shRed()>0;}
function shCeK(){var T=rfB();return T?hk(T.h)+'|'+lkVehs(T.h,T.sd).map(function(V){return V.vid||V.veh;}).join():'';}
function shCeV(){var q=IJ.ceV;return q&&q.k===shCeK()?q.n:null;}
window.mfShCe=function(n){IJ.ceV=n==null?null:{k:shCeK(),n:n};draw();};
function shCe(){var v=shCeV();return v!=null?v:Math.max(0,2-shRed());}
/* 上の階から同じヘクス: 乗っている部隊には TPBF、徒歩には PBF(階段の 1 階違いだけ) */
function shUp(){var p=shPx();return !!(p&&(p.a.lv||0)>(p.b.lv||0));}
function shFoot(){var T=rfB();return !!(T&&rfList(T).some(function(x){return x.cl==='f';}));}
function shFootOk(){var p=shPx();return !!(p&&MF_FL.adj(p.a,p.b));}
function shT(){if(!shUp())return false;var x=fx().tpb;return !(shFoot()&&shFootOk())||x!==false;}
function shPb(g){if(shT())g.aslPbf=null;}
function shRow(){var h='',T=rfB();if(!T)return '';var L=rfList(T),q=shAdv();
  if(shOn())h+='<div class="rmNote" style="color:#ffd24a">同じ Location の射撃: FP 3 倍(TPBF、A7.21・A7.211)。Melee の中の部隊は撃てない</div>';
  if(shUp()){if(shFoot()&&shFootOk())h+=it('上の階から','乗っている部隊には 3 倍、徒歩には 2 倍(A7.211・A7.21)',bt(shT(),'乗っている部隊(TPBF)',"mfIjFx('tpb',true)")+bt(!shT(),'徒歩(PBF)',"mfIjFx('tpb',false)"),'ij2W');else h+='<div class="rmNote" style="color:#ffd24a">上の階から乗っている部隊へ: FP 3 倍(A7.211)</div>';}
  if(shRed()>0)h+='<div class="rmNote" style="color:#ffd24a">撃ち下ろし: 高さの差 '+q.d+' > 距離 '+q.r+'。BU の装甲 HT の乗客・OT の乗員にも当たり、CE の修正は −'+shRed()+'(D6.61)</div>';
  if(L.some(function(x){return x.cl==='ce';})||shCrew(T).some(function(c){return !c.un;})){var v=shCeV();h+=it('CE の修正','普通は +2。H 章の車両の注で違う時は変える(D5.31)',bt(v==null,'自動 +'+Math.max(0,2-shRed()),"mfShCe(null)")+[0,1,2,3].map(function(n){return bt(v===n,n?'+'+n:'0',"mfShCe("+n+")");}).join(''),'ij2W');}
  var a=hexOfPx(S_LOS.pxA);if(a&&!shPx()){var s=rfRole(a)==='A'?rfSel(a):null,me=rfAt(a)[0],sd=me?rdSd(me):null,E=sd?shRaw({bd:a.bd,col:a.col,row:a.row,lv:a.lv||0},lkOpp(sd)).filter(function(e){if(e.grp&&!e.veh&&!e.gun)return rdItems(e.grp).some(function(u){return !u.x.conc&&u.kind!=='una';});if(e.veh){var v2=rdV(e);return !(v2.unarmored&&!vcpArm({v:v2}));}return false;}):[];if(E.length)h+='<div class="rmNote" style="color:#ff8a70">同じ Location に既知の敵がいる間は、ほかの Location を撃てません(A7.212)</div>';}
  return h;}
/* 目標のヘクスの、当たる乗員: CE の乗員、装甲のない武装車両の乗員、上から・同じヘクスからの OT の乗員 */
function shCrew(T){var mv=rfMovV(T);return lkVehs(T.h,T.sd).filter(function(V){if(mv&&V!==mv)return false;var v=rdV(V),st=nmStOf(V);if(st.aband||!rdHasCrew(V)||st.stun||st.shock||st.uk)return false;return v.unarmored||V.ce||rdCarr(v)||v.ot&&shHit();}).map(function(V){var v=rdV(V);return {V:V,un:!!v.unarmored,nm:!v.unarmored&&shCe()>=2&&(V.ce||rdCarr(v)||shRed()===0)};});}
window.mfShCr=function(id,k){var V=rdAll().filter(function(x){return x&&x.vid===id;})[0];if(!V)return;var M=rfLive(V),nm=rdV(V).lbl||V.veh;mfIjClose();if(M){M.atk=M.atk||{hx:''};mfVAtk(k);return;}try{nmBkSnap('乗員の結果');}catch(e){}var st=nmStOf(V);st.stun=1;if(k==='recall')st.recall=1;if(st.mv==='mot')st.mv=1;V.ce=false;rdSave();btToast(nm+': '+(k==='recall'?'スタン・リコール(D5.341)':'スタン(D5.34)')+'。BU になる');};
/* Unlikely Kill(A7.309): 原 DR2 の追加の dr。元の結果と比べて良い方 */
var SH_O={NONE:0,IMMOB:1,ELIM:2,BURN:3};
function shUk(res,V,k,hd){var d=res.uk&&res.uk[V.vid],a=d===1?'BURN':d===2?'ELIM':d===3&&!hd?'IMMOB':'NONE';return {d:d,k:d&&SH_O[a]>SH_O[k||'NONE']?a:k||'NONE'};}
window.mfShUk=function(id,n){var F=f();if(!F.res)return;if(!F.res.uk)F.res.uk={};F.res.uk[id]=n||mfDie();try{saveState();}catch(e){}draw();};
function shUkRow(res,V){var d=res.uk&&res.uk[V.vid];return it('Unlikely Kill の dr(A7.309)','原 DR2。1 炎上・2 撃破・3 走行不能(HD を除く)・4〜6 なし。元の結果の方が良ければ元のまま',[1,2,3,4,5,6].map(function(n){return bt(d===n,String(n),"mfShUk('"+V.vid+"',"+n+")",'min-width:34px');}).join('')+bt(false,'🎲',"mfShUk('"+V.vid+"',0)"),'ij2W');}
/* 部隊のメニューから */
function shMenu(sd,e){if(e.rd&&e.rd.k==='p'&&rfAfv(rdV(rdCar(e)||{}))&&!(rdCar(e)||{}).ce)return '';var h={bd:String(e.boardId),col:e.col,row:e.row,lv:window.MF_FL?MF_FL.of(e):0};if(!shRaw(h,lkOpp(sd)).length)return '';return rdRow('同じ Location の敵',rdB('撃つ(FP 3 倍、A7.21)',"mfShHere('"+sd+"','"+e.grp+"')"));}
window.mfShHere=function(sd,g){var e=nmSideList(sd).filter(function(x){return x&&x.grp===g;})[0];if(!e)return;var c=losColRowToGlobalCanon(e.boardId,e.col,e.row);if(!c)return;try{mfRmClose();}catch(z){}S_LOS.fg=[];S_LOS.pxA={x:c.x,y:c.y};S_LOS.pxB={x:c.x,y:c.y};if(window.MF_FL){try{ASLFULL_SET_FLOOR('A',MF_FL.of(e));ASLFULL_SET_FLOOR('B',MF_FL.of(e));}catch(z){}}IJ.sA={h:String(e.boardId)+':'+e.col+':'+e.row,sd:sd};if(e.rd)IJ.rs={h:IJ.sA.h,k:e.rd.v+e.rd.k};IJ.fx={};IJ.sh=null;LosRunPixel();setTimeout(function(){mfIjOpen();mfIjStep2();},350);};
window.MF_SHM=shMenu;
