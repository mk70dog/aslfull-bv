/* ---------- v635(sample-ui100): 配置・進入の範囲(32 本)と「配置の確かめ」(A2.3・A2.5・A2.9・A5・A12.12・A12.3) ----------
   OB の【…】の文ごとに、置けるヘクスを決める表 ZT。範囲は BTG(ヘクスの網)の番号で答える。作り方 dev/a2_build100.py */
var ZG=null;
function znG(){if(ZG&&ZG.g===BTG)return ZG;var bs=BTG.nodes.map(function(){return {};});Object.keys(BTG.byKey).forEach(function(k){var p=k.split(':'),i=BTG.byKey[k];if(bs[i])bs[i][p[0]]=[+p[1],+p[2]];});return ZG={g:BTG,on:bs,m:{}};}
function znId(){try{return btScId();}catch(e){return null;}}
function znH(n){var m=/^(\d+)([A-Z]+\d+)$/.exec(n),c=m&&losHexNameToColRow(m[2]);var i=c?btNodeOf(m[1],c.col,c.row):null;return i==null?-1:i;}
function znNm(i){var N=BTG.nodes[i];return N.b+losHexNameFromColRow(N.c,N.r);}
function znHx(i){var N=BTG.nodes[i];return {boardId:String(N.b),col:N.c,row:N.r,bd:String(N.b),lv:0,id:N.b+':'+N.c+':'+N.r};}
function znP(i,d){return nmZoneProj(i,d);}
function znNum(i,b){var q=znG().on[i][b];if(!q)return null;var m=/(\d+)$/.exec(losHexNameFromColRow(q[0],q[1]));return m?+m[1]:null;}
/* 部品。どれも (ヘクス番号)→置けるか */
var Z={
  /* 盤。ほかの盤と合わさる半ヘクスは、その盤にも置ける時だけ(A2.3) */
  B:function(){var a=[].slice.call(arguments);return function(i){var k=Object.keys(znG().on[i]);return k.length>0&&k.every(function(b){return a.indexOf(b)>=0;});};},
  /* 列 L の上か、その d 側 */
  C:function(b,L,d){var ci=losHexNameToColRow(L+'1').col,s=0,n=0;znG().on.forEach(function(q,i){if(q[b]&&q[b][0]===ci){s+=znP(i,d);n++;}});if(!n)return function(){return false;};var ref=s/n-nmZoneGeo().hs*0.3;return function(i){return znP(i,d)>=ref;};},
  /* 列の間(両端を含む) */
  CC:function(a,z){var x=losHexNameToColRow(a+'1').col,y=losHexNameToColRow(z+'1').col;return function(i){var c=BTG.nodes[i].c;return c>=x&&c<=y;};},
  R:function(b,lo,hi){return function(i){var n=znNum(i,b);return n!=null&&n>=lo&&n<=hi;};},
  H:function(){var s={};[].slice.call(arguments).forEach(function(n){s[znH(n)]=1;});return function(i){return !!s[i];};},
  D:function(n,r){var h=znH(n);return function(i){return h>=0&&btDist(h,i)<=r;};},
  /* 建物の全部のヘクス */
  T:function(){var s={};[].slice.call(arguments).forEach(function(n){var m=/^(\d+)(.+)$/.exec(n),L=[];try{L=ASLFULL_BUILDING_HEXES(m[1],m[2])||[];}catch(e){}L.forEach(function(k){var p=k.split(':'),i=btNodeOf(p[0],+p[1],+p[2]);if(i!=null)s[i]=1;});s[znH(n)]=1;});return function(i){return !!s[i];};},
  E:function(d,b){return function(i){return nmZoneEdge(i,d)&&(!b||!!znG().on[i][b]);};},
  /* 盤の端へ続く道路のヘクス */
  RE:function(d,b){var e=Z.E(d,b);return function(i){return e(i)&&znOut(i,d);};},
  ter:function(rx){return function(i){return rx.test(BTG.nodes[i].terr);};},
  and:function(){var a=[].slice.call(arguments);return function(i){return a.every(function(f){return f(i);});};},
  or:function(){var a=[].slice.call(arguments);return function(i){return a.some(function(f){return f(i);});};},
  not:function(f){return function(i){return !f(i);};},
  all:function(){return true;},
  /* 運河(盤 23)の d 側。運河のヘクスは入らない */
  K:function(d){var W={},w=[];BTG.nodes.forEach(function(N,i){var q=znG().on[i]['23'];if(q&&(N.terr==='Water'||/Bridge/.test(N.terr)&&N.nb.some(function(m){return BTG.nodes[m].terr==='Water';}))){(W[q[0]]=W[q[0]]||[]).push(znP(i,d));w.push(i);}});
    return function(i){var q=znG().on[i]['23'];if(!q)return true;var L=W[q[0]];return !!L&&znP(i,d)>Math.max.apply(null,L)+1;};},
  /* 道路の輪: 'on' 輪の上、'in' 内側 */
  L:function(b,vs,w){var P={},A=vs.map(function(v){return znH(b+v);});for(var k=0;k+1<A.length;k++)znWay(A[k],A[k+1]).forEach(function(i){P[i]=1;});if(w==='on')return function(i){return !!P[i];};
    var o={},q=[];BTG.nodes.forEach(function(N,i){if(N.edge&&!P[i]){o[i]=1;q.push(i);}});while(q.length)BTG.nodes[q.pop()].nb.forEach(function(m){if(!P[m]&&!o[m]){o[m]=1;q.push(m);}});return function(i){return !P[i]&&!o[i];};},
  /* 道路の線で分けた、h のある側 */
  S:function(a,z,h){var P={},s=znH(h),o={},q=[s];znWay(znH(a),znH(z)).forEach(function(i){P[i]=1;});o[s]=1;while(q.length)BTG.nodes[q.pop()].nb.forEach(function(m){if(!P[m]&&!o[m]){o[m]=1;q.push(m);}});return function(i){return !!o[i];};}
};
/* 道路の辺をたどる、いちばん短い道 */
function znWay(a,z){if(a<0||z<0)return [];var p={},q=[a];p[a]=a;while(q.length){var i=q.shift();if(i===z)break;var A=znHx(i);BTG.nodes[i].nb.forEach(function(m){if(p[m]!=null)return;var r=null;try{r=losRoadHexsideType(A,znHx(m));}catch(e){}if(r){p[m]=i;q.push(m);}});}
  if(p[z]==null){console.log('znWay',znNm(a),znNm(z));return [];}var o=[z];while(z!==a){z=p[z];o.push(z);}return o;}
/* 盤の端の方向へ道路が出ているか */
function znOut(i,d){var N=BTG.nodes[i],g=nmZoneGeo(),v=(d==='北'||d==='南')?g.N:g.E,s=(d==='南'||d==='西')?-1:1,ux=v.x*s,uy=v.y*s;
  function at(t,w){var x=Math.round(N.x+ux*t-uy*w),y=Math.round(N.y+uy*t+ux*w),h=losHexIdentityAtGlobal(x,y);if(!h||btNodeOf(h.boardId,h.col,h.row)!==i)return null;try{return losTerrainInfoAtGlobal(x,y);}catch(e){return null;}}
  for(var w=-g.hs*0.6;w<=g.hs*0.6;w+=2){var z=-1;for(var t=0;t<=g.hs*0.7;t++)if(at(t,w))z=t;if(z<0)continue;for(var k=z;k>=Math.max(0,z-6);k--){var r=at(k,w);if(r&&/Road/.test(r.name))return true;}}
  return false;}
/* 敵のカウンター(HIP でない)に隣接しない: BV4・BV5 */
function znFree(nat){return function(i){var sd=nmSuSide(nat)==='f'?'e':'f';return !nmSideList(sd).some(function(e){if(!e||e.hip||e.off||e.rd)return false;var j=btNodeOf(e.boardId,e.col,e.row);return j!=null&&btDist(i,j)<=1;});};}
var CONT=/Building|Multiple|Woods|Orchard|Brush|Grain|Marsh|Swamp|Rubble|Debris|Vineyard/;
var bldT=/Building|Multiple|Fortified/;
/* 表: シナリオ → [文の正規表現, 範囲, 進入なら 1, メモ] */
var ZT={
  ASLA:[[/建物 N4/,function(){return Z.T('1N4');}],[/建物 J2/,function(){return Z.T('1J2');}],[/建物 M2/,function(){return Z.T('1M2');}],[/建物 N2/,function(){return Z.T('1N2');}],[/建物 F3/,function(){return Z.T('1F3');}],[/建物 F5/,function(){return Z.T('1F5');}],[/建物 K5/,function(){return Z.T('1K5');}],[/建物 I7/,function(){return Z.T('1I7');}],[/建物 M7/,function(){return Z.T('1M7');}],[/建物 M9/,function(){return Z.T('1M9');}]],
  ASLB:[[/建物 X3/,function(){return Z.T('1X3');}],[/建物 P8・P5/,function(){return Z.T('1P8','1P5','1Q4','1R1');}],[/建物 AA4・CC3/,function(){return Z.T('1AA4','1CC3','1Y8');}],[/建物 U3・T4/,function(){return Z.T('1U3','1T4','1R7','1T7');}],[/建物 Y8・CC7/,function(){return Z.T('1Y8','1CC7','1AA4');}]],
  ASLC:[[/ヘクス I1/,function(){return Z.H('1I1');},1],[/ヘクス Y10/,function(){return Z.H('1Y10','1GG5','1GG6');},1]],
  ASLD:[[/東端から11/,function(){var e=[];BTG.nodes.forEach(function(N,i){if(nmZoneEdge(i,'東'))e.push(i);});return Z.and(Z.ter(CONT),function(i){return e.every(function(j){return btDist(i,j)>=11;});});}]],
  ASLE:[[/盤面3の全ヘクス/,function(){return Z.B('3');}],[/盤面4の全ヘクス/,function(){return Z.B('4');}],[/盤面3の東端/,function(){return Z.RE('東','3');},1],[/盤面2の任意/,function(){return Z.or(Z.RE('北','2'),Z.RE('南','2'),Z.RE('西','2'));},1],[/盤面4の北端/,function(){return Z.or(Z.RE('北','4'),Z.RE('南','4'));},1],[/盤面2の西端の道路/,function(){return Z.RE('西','2');},1],[/盤面2の北・南・西/,function(){return Z.or(Z.RE('北','2'),Z.RE('南','2'),Z.RE('西','2'));},1],[/盤面2の西端から/,function(){return Z.E('西','2');},1]],
  ASLF:[[/5I10/,function(){return Z.H('5I10','5Q10','5Y10');},1],[/盤面2に/,function(){return Z.B('2');}]],
  ASLG:[[/盤面2\/5の西端/,function(){return Z.or(Z.E('西','2'),Z.E('西','5'));},1],[/SSR4/,function(){return Z.RE('東');},1]],
  ASLH:[[/盤面2\/3/,function(){return Z.B('2','3');}]],
  BV1:[[/V列/,function(){return Z.CC('V','AA');}],[/CC列/,function(){return Z.C('21','CC','北');}]],
  BV10:[[/6ヘクス以上/,function(){var L=['L2','L5','J6','E4','E3','I2','L2'],on=Z.L('20',L,'on'),inn=Z.L('20',L,'in'),n=znH('23BB5'),k=Z.K('北');return function(i){return k(i)&&btDist(i,n)>=6&&!on(i)&&!inn(i);};}],[/の内側/,function(){return Z.L('20',['L2','L5','J6','E4','E3','I2','L2'],'in');}],[/運河の南側/,function(){return Z.or(Z.and(function(i){return !!znG().on[i]['23'];},Z.K('南')),Z.D('23BB5',4));}]],
  BV123:[[/T列/,function(){return Z.C('2','T','東');}],[/B列/,function(){return Z.CC('B','Q');}]],
  BV124:[[/4X1/,function(){return Z.D('4X1',4);}],[/3N1/,function(){return Z.D('3N1',3);}],[/I列/,function(){return Z.and(Z.B('4'),Z.C('4','I','東'));}]],
  BV125:[[/Q列/,function(){return Z.C('4','Q','西');}]],
  BV126:[[/P列/,function(){return Z.C('1','P','北');},0,'MMC 6個以上は U列上かその南'],[/N列/,function(){return Z.and(Z.C('1','N','南'),Z.ter(/Woods|Building|Multiple|Fortified/));}]],
  BV127:[[/I列/,function(){return Z.and(Z.B('3'),Z.C('3','I','西'));}],[/2GG5/,function(){return Z.H('2GG5');},1],[/3GG5/,function(){return Z.H('3GG5');},1]],
  BV128:[[/4L0/,function(){return Z.C('4','L','南');}],[/北端/,function(){return Z.or(Z.E('北','3'),Z.E('北','4'));},1]],
  BV129:[[/番号3以上/,function(){return Z.and(Z.B('4'),Z.R('4',3,8));},0,'1ヘクスに MMC は1個まで(SSR3)'],[/盤面5に/,function(){return Z.B('5');}],[/5Y10/,function(){return Z.H('5Y10');},1],[/増援/,function(){return Z.or(Z.E('東'),Z.E('西'));},1]],
  BV130:[[/SSR2/,function(){return Z.B('3');},0,'HS の10ヘクスと MMC の間隔は SSR2'],[/盤面5に/,function(){return Z.B('5');},0,'独軍への LOS がないところだけ'],[/盤面4の北端/,function(){return Z.E('北','4');},1]],
  BV131:[[/BB列/,function(){return Z.and(Z.C('1','BB','南'),Z.ter(bldT));},0,'1建物に分隊2個まで'],[/北端/,function(){return Z.E('北');},1]],
  BV132:[[/の南/,function(){return Z.S('2Q1','2Y10','2A5');}],[/の北/,function(){return Z.S('2Q1','2Y10','2GG5');}]],
  BV133:[[/I列/,function(){return Z.and(Z.B('1'),Z.C('1','I','南'));}],[/J列/,function(){return Z.and(Z.B('1'),Z.C('1','J','北'));}],[/盤面1のどこ/,function(){return Z.B('1');}],[/盤面3に設置/,function(){return Z.B('3');}],[/盤面3の南端/,function(){return Z.E('南','3');},1]],
  BV134:[[/N列/,function(){return Z.C('4','N','東');}],[/5GG6/,function(){return Z.or(Z.and(Z.E('東','5'),Z.R('5',0,6)),Z.and(Z.E('北','5'),Z.C('5','Y','東')));},1]],
  BV135:[[/道路網/,function(){return Z.L('20',['T9','Z6','DD8','FF5','FF2','Y2','T4','T9'],'in');},0,'1建物に MMC は2個まで'],[/盤面21/,function(){return Z.B('21');}],[/ユーゲント/,function(){return Z.B('20');},0,'下水道のヘクスだけ(SSR4)'],[/23FF1/,function(){return Z.D('23FF1',1);}]],
  BV136:[[/Z列/,function(){return Z.and(Z.B('3'),Z.C('3','Z','西'));}],[/3P10/,function(){return Z.and(Z.E('南','3'),Z.CC('P','S'));},1],[/3A5/,function(){return Z.or(Z.and(Z.E('西','3'),Z.R('3',5,10)),Z.and(Z.E('南','3'),Z.CC('A','K')));},1]],
  BV2:[[/L列/,function(){return Z.CC('L','Y');}]],
  BV3:[[/東側/,function(){return Z.and(Z.B('23'),Z.K('東'));},0,'1ヘクスに MMC は1個まで'],[/盤面20\/8/,function(){return Z.B('20','8');}],[/西側/,function(){return Z.and(Z.B('23'),Z.K('西'));}]],
  BV4:[[/7以下/,function(){return Z.and(Z.B('20'),Z.R('20',0,7));}],[/8以上/,function(){var f=znFree('GER'),a=Z.B('1'),b=Z.R('20',8,10),m=Z.B('1','20');return function(i){return m(i)&&(a(i)||b(i)&&f(i));};}]],
  BV5:[[/Q列/,function(){return Z.C('20','Q','東');}],[/R列/,function(){return Z.and(Z.C('20','R','西'),znFree('GER'));}]],
  BV6:[[/東端の道路/,function(){return Z.RE('東');},1],[/西端の道路/,function(){return Z.RE('西');},1]],
  BV7:[[/Y列/,function(){return Z.C('20','Y','西');}]],
  BV8:[[/座標5/,function(){return Z.and(Z.B('20'),Z.R('20',0,5));}],[/西側/,function(){return Z.and(Z.B('23'),Z.K('西'));}],[/T1/,function(){return Z.and(Z.E('東'),Z.or(Z.D('20I10',1),Z.D('20Q10',1),Z.D('20Y10',1)));},1]],
  BV9:[[/盤面8/,function(){return Z.B('8');}],[/盤面20/,function(){return Z.B('20','21','1');}]]
};
function znLive(mk){var g=null,f=null;return function(i){if(g!==BTG){g=BTG;f=mk();}return !!f(i);};}
function znRule(t,sc){var L=ZT[sc||znId()]||[];for(var i=0;i<L.length;i++)if(L[i][0].test(t))return L[i];return null;}
window.MF_ZN={hook:function(){var o=window.nmZoneParse0,p=window.nmZoneParse,sc=null;
  window.nmZoneParse0=function(t){var r=znRule(String(t||''));if(r){return {f:znLive(r[1]),part:false,entry:!!r[2],note:r[3]||''};}return o.apply(this,arguments);};
  window.nmZoneParse=function(){var s=znId();if(s!==sc){sc=s;Object.keys(NM_ZC).forEach(function(k){delete NM_ZC[k];});}return p.apply(this,arguments);};
}};
/* ---- OB の文(車両・砲だけの組も) ---- */
function znObs(nat){var c=curScen(),o=[];((c&&c.f&&c.f[nat]||{}).u||[]).forEach(function(u){var m=/^【([^】]+)】(.*)$/.exec(u);if(!m)return;var t=m[1],z=null;try{z=nmZoneParse(t);}catch(e){}var tm=/T(\d+)/.exec(t),r=znRule(t);o.push({t:t,b:m[2],z:z,en:!!(z&&z.entry)||/進入/.test(t)&&!/設置|配置/.test(t),T:tm?+tm[1]:0,note:r&&r[3]||''});});return o;}
function znLbl(e){return String(e.veh?(rdV(e)||{}).lbl||'':e.gun?((typeof GUN_DATA!=='undefined'?GUN_DATA:[]).filter(function(g){return g.id===e.gun;})[0]||{}).lbl||'':'');}
/* このカウンターの組。分からない時は、その軍の全部 */
function znGrpOf(e,nat){var O=znObs(nat);if(e.grp&&!e.veh&&!e.gun){var i=null;try{i=nmSuSlotGrp(e.grp,nat);}catch(x){}if(i!=null&&i>=0){var g=nmSuObG(nat).filter(function(q){return q.i===i;})[0],h=g&&O.filter(function(q){return q.t===g.gl;});if(h&&h.length)return h;}return O;}
  var l=znLbl(e),k=O.filter(function(q){return l&&q.b.split('・').some(function(s){return s.replace(/×.*$/,'').trim()===l;});});return k.length?k:O;}
/* ---- 配置の確かめ ---- */
var ZNHIP={BV1:['SOV',2],BV3:['SOV',2],BV4:['SOV',3],BV5:['SOV',4],BV7:['GER',99],BV8:['SOV',2],BV9:['GER',2],BV10:['SOV',2],BV123:['FIN',6],BV124:['FIN',2],BV128:['GER',99],BV135:['GER',.5],ASLD:['GER',99]};
function znSq(U){var n=0;U.forEach(function(x){if(x.kind==='mmc')n+=osHalf(x)?.5:1;});return n;}
function znIt(e){return e.grp&&!e.veh&&!e.gun?rdItems(e.grp):[];}
function znSqN(t){var n=0,h=0;t.split('・').forEach(function(q){var m=/^(\d+-\d+-\d+)(\S*?)(?:×(\d+))?$/.exec(q.trim());if(!m)return;var c=m[3]?+m[3]:1;if(/HS/.test(q))h+=c;else if(!/乗員/.test(q))n+=c;});return {sq:n,hs:h};}
function znChk(){var R=[],c=curScen(),sc=znId();if(!c)return R;var P=[];rdAll().forEach(function(e){if(!e||e.off||e.rd)return;var i=btNodeOf(e.boardId,e.col,e.row);if(i==null)return;var sd=rdSd(e),nat=Object.keys(c.f).filter(function(n){return nmSuSide(n)===sd;})[0];if(!nat)return;P.push({e:e,i:i,sd:sd,nat:nat,U:znIt(e),h:znHx(i)});});
  var add=function(p,t,r){R.push({sd:p.sd,nat:p.nat,i:p.i,t:t,r:r});},cur=(S.turn&&S.turn.cur)||1,Hx={};
  P.forEach(function(p){var e=p.e,G=znGrpOf(e,p.nat),ok=false,un=false,late=[];
    G.forEach(function(q){if(!q.z){un=true;return;}if(q.en&&q.T>cur){late.push(q);return;}if(q.z.f(p.i))ok=true;});
    if(!ok&&!un){if(late.length===G.length)add(p,'T'+late[0].T+' に進入する部隊です','A2.5');else if(p.nat==='GER'&&(sc==='BV5'&&Z.C('20','R','西')(p.i)||sc==='BV4'&&znNum(p.i,'20')>=8)&&!znFree('GER')(p.i))add(p,'ソ連軍のカウンターの隣には置けません','OB・SSR');else add(p,'配置・進入の範囲の外です','OB');}
    /* 入れない地形(A2.9) */
    var inf={boardId:String(e.boardId),col:e.col,row:e.row},ti=losHexTerrainInfoGlobal(Object.assign({id:mnK(inf)},inf)),no=false,o=S_LOS.mfVehicleId,ty=S_LOS.mfEntityType;
    try{if(e.veh){S_LOS.mfVehicleId=e.veh;S_LOS.mfEntityType='vehicle';var w=/half|装甲車|トラック|truck|wheel/i.test((rdV(e)||{}).type||'');var r=losVehicleMoveCostForInfo(ti,w,true);no=!!r&&r.cost==null&&!r.unknown;}else if(!MF_FL.of(e)){var r2=losMoveCostForInfo(ti);no=!!r2&&r2.cost==null&&!r2.unknown;}}catch(x){}S_LOS.mfVehicleId=o;S_LOS.mfEntityType=ty;
    if(no&&!(sc==='BV10'&&ti.name==='Water'&&/Bridge/.test(clTer(mnK(inf)))))add(p,(ti.name==='Water'?'水のヘクス':'入れない地形('+esc(BTG.nodes[p.i].terr)+')')+'には置けません','A2.9');
    /* HIP・「?」は隠蔽地形だけ */
    var con=CONT.test((ti&&ti.name)||'')||e.veh&&CONT.test((BTG.nodes[p.i]||{}).terr);
    if(!con&&e.hip&&!e.gun)add(p,'HIP は隠蔽地形(地形表の赤字)だけです','A12.3');
    var k=p.sd+mnK(p.h)+':'+(e.veh?0:MF_FL.of(e));(Hx[k]=Hx[k]||{p:p,l:e.veh?0:MF_FL.of(e),L:[]}).L.push(p);});
  /* 積み過ぎ(A2.9・A5) */
  Object.keys(Hx).forEach(function(k){var q=Hx[k],h=Object.assign({},q.p.h,{lv:q.l}),a=0,b=0;try{a=osP(h,q.p.sd);b=q.l?0:osV(h,q.p.sd);}catch(e){}if(a||b)add(q.p,'積み過ぎです('+(a?'分隊 3 個分より '+a+' 多い':'')+(a&&b?'、':'')+(b?'車両が '+(b+1)+' 台':'')+')','A2.9・A5.1');});
  /* HIP の数 */
  var H=ZNHIP[sc],hp={};P.forEach(function(p){if(p.e.hip&&!p.e.gun){hp[p.nat]=hp[p.nat]||{n:0,p:p,gun:0};hp[p.nat].n+=znSq(p.U);}});
  Object.keys(hp).forEach(function(n){var L=H&&H[0]===n?H[1]:0,q=hp[n];if(!L)add(q.p,'このシナリオに、この軍の HIP の特別ルールはありません(据えつけた砲だけ使えます)','A12.3・A12.34');else if(q.n>L)add(q.p,'HIP は分隊 '+L+' 個分までです(今 '+q.n+' 個分)','SSR');});
  /* 配置前の自由な分割: 10%(端数切り上げ)まで(A2.9) */
  Object.keys(c.f).forEach(function(n){var O=znObs(n),st={sq:0,hs:0};O.forEach(function(q){if(q.en&&q.T>cur)return;var a=znSqN(q.b);st.sq+=a.sq;st.hs+=a.hs;});var nh=0,f=null;P.forEach(function(p){if(p.nat!==n)return;p.U.forEach(function(x){if(x.kind==='mmc'&&osHalf(x)&&!/乗員|[Cc]rew/.test(x.lbl)){nh++;f=f||p;}});});
    var d=Math.ceil((nh-st.hs)/2);if(d<=0)return;if(n==='SOV')add(f,'ソ連軍の分隊は HS に分けられません(OB より HS が '+(nh-st.hs)+' 個多い)','A25.2');else{var mx=Math.ceil(st.sq*.1);if(d>mx)add(f,'開始前に分けられる分隊は '+mx+' 個までです(今 '+d+' 個)','A2.9');}});
  znSsr(sc,P,add);return R;}
/* シナリオごとの決まり */
function znSsr(sc,P,add){var mm=function(p){return p.U.filter(function(x){return x.kind==='mmc';});},by=function(L){var o={};L.forEach(function(p){(o[p.i]=o[p.i]||[]).push(p);});return o;},cnt=function(L,f){return L.reduce(function(a,p){return a+(f?f(p):mm(p).length);},0);};
  var one=function(L,m){var o=by(L);Object.keys(o).forEach(function(k){if(cnt(o[k])>1)add(o[k][0],'1 ヘクスに MMC は 1 個までです',m);});};
  var bldg=function(L,mx,f,t,m){var o={};L.forEach(function(p){if(!bldT.test(BTG.nodes[p.i].terr))return;var N=BTG.nodes[p.i],A=[];try{A=ASLFULL_BUILDING_HEXES(String(N.b),losHexNameFromColRow(N.c,N.r))||[];}catch(e){}var k=A.slice().sort()[0]||N.b+':'+N.c+':'+N.r;(o[k]=o[k]||[]).push(p);});Object.keys(o).forEach(function(k){var n=cnt(o[k],f);if(n>mx)add(o[k][0],'1 建物に'+t+' '+mx+' 個までです(今 '+n+' 個)',m);});};
  if(sc==='BV3')one(P.filter(function(p){return p.nat==='SOV'&&mm(p).some(function(x){return /^4-4-7|^2-3-7/.test(x.lbl);});}),'OB');
  if(sc==='BV129')one(P.filter(function(p){return p.nat==='GER';}),'SSR3');
  if(sc==='BV131')bldg(P.filter(function(p){return p.nat==='SOV';}),2,function(p){return znSq(p.U);},'分隊','OB');
  if(sc==='BV135')bldg(P.filter(function(p){return p.nat==='SOV';}),2,null,' MMC は','OB');
  if(sc==='BV126'){var S1=P.filter(function(p){return p.nat==='SOV'&&mm(p).length;}),s=Z.C('1','U','南'),a=cnt(S1.filter(function(p){return s(p.i);}));if(S1.length&&cnt(S1)>=6&&a<6)add(S1[0],'U列上かその南に MMC が 6 個以上いります(今 '+a+' 個)','OB');
    var g=by(P.filter(function(p){return p.nat==='GER';}));Object.keys(g).forEach(function(k){var e8=0,o8=0;g[k].forEach(function(p){mm(p).forEach(function(x){if(/^8-3-8|^3-3-8/.test(x.lbl))e8=1;else o8=1;});});if(e8&&o8)add(g[k][0],'第530突撃分遣隊と第505歩兵連隊は同じ Location に置けません','SSR4');});}
  if(sc==='BV130'){var G=P.filter(function(p){return p.nat==='GER'&&znG().on[p.i]['3'];}),M=G.filter(function(p){return mm(p).length;});
    if(M.length)['M2','M4','M7','N2','O5','P3','R6','S3','V5','X3'].forEach(function(n){var i=znH('3'+n);if(!M.some(function(p){return p.i===i&&mm(p).some(osHalf);}))add({sd:M[0].sd,nat:'GER',i:i},'ここに HS を 1 個置きます','SSR2');});
    M.forEach(function(p,x){if(mm(p).length>1)add(p,'MMC は、ほかの MMC と同じヘクスに置けません','SSR2');var z=M.filter(function(q,y){return y<x&&btDist(p.i,q.i)<=1;})[0];if(z)add(p,'MMC が '+znNm(z.i)+' の MMC と同じか隣です','SSR2');});
    var K=G.filter(function(p){return mm(p).length||p.U.length||p.e.veh;});P.filter(function(p){return p.nat==='SOV';}).forEach(function(p){var e=K.filter(function(q){return znSee(p.i,q.i);})[0];if(e)add(p,'独軍('+znNm(e.i)+')から見えています','OB');});
    G.forEach(function(p){var l=p.e.veh?znLbl(p.e):'';if(/Blitz/.test(l)&&[znH('3R7'),znH('3K4')].indexOf(p.i)<0)add(p,'Opel Blitz は 3R7 と 3K4 です','SSR2');if(/PSW ?231/.test(l)&&btDist(p.i,znH('3Q5'))>4)add(p,'PSW 231 は 3Q5 から 4 ヘクス以内です','SSR2');});}
  if(sc==='BV133')P.forEach(function(p){if(p.e.veh&&/Woods|Building|Multiple/.test(BTG.nodes[p.i].terr))add(p,'車両は林・建物に置けません','SSR2');});
  if(sc==='BV7'){var I=P.filter(function(p){return p.nat==='GER'&&znG().on[p.i]['20'];}),n=cnt(I,function(p){return znSq(p.U);});if(n>4.5)add(I[0],'盤 20 に置ける歩兵は OB の半分(分隊 4½ 個分)までです(今 '+n+')','SSR2');}
  if(sc==='BV1')P.forEach(function(p){if(p.nat==='SOV'&&p.e.hip&&!Z.C('21','AA','南')(p.i))add(p,'HIP は AA列上かその南です','SSR4');});
}
function znSee(i,j){var a=BTG.nodes[i],b=BTG.nodes[j];try{var r=losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason,{});return !!(r&&!r.error&&!r.blocked);}catch(e){return false;}}
/* 結果の画面 */
var ZNR=null;
window.mfZnChk=function(){var go=function(){try{ZNR=znChk();}catch(e){console.log('znChk',e);ZNR=[];btToast('確かめられませんでした');return;}znDraw();Draw();};try{btEnsureGraph().then(go);}catch(e){go();}};
window.mfZnX=function(){ZNR=null;znDraw();try{if(typeof NM_SU!=='undefined'&&NM_SU)nmSuDraw();}catch(e){}Draw();};
window.mfZnGo=function(){ZNR=ZNR||[];var d=document.getElementById('mfZn');if(d)d.classList.toggle('mini');Draw();};
function znDraw(){var d=document.getElementById('mfZn');if(!ZNR){if(d)d.remove();return;}if(!d){d=document.createElement('div');d.id='mfZn';document.body.appendChild(d);}d.className='';
  var c=curScen(),h='<style>#mfZn{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,94vw);max-height:86vh;overflow:auto;z-index:9600;background:#1c1f27;border:1px solid #39414f;border-radius:14px;color:#e8eef4;padding:14px 16px;font-family:AppFont,AppJP,monospace;box-shadow:0 10px 40px #000}#mfZn.mini{top:auto;bottom:12px;transform:translateX(-50%);max-height:none;padding:8px 12px}#mfZn.mini .zb{display:none}#mfZn .zh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;font-size:17px}#mfZn .zi{padding:8px 10px;border-left:3px solid #ffb347;background:#12151c;border-radius:6px;margin-top:6px;font-size:14px;line-height:1.5}#mfZn .zi b{color:#ffd060}#mfZn small{color:#8899aa}#mfZn button{font:700 13px AppFont,AppJP,monospace;color:#e8eef4;background:#262d38;border:1px solid #39414f;border-radius:8px;padding:8px 14px}</style><div class="zh"><span>配置の確かめ'+(ZNR.length?' <span style="color:#ffb347">'+ZNR.length+' 件</span>':'')+'</span><span style="display:flex;gap:6px"><button onclick="event.stopPropagation();mfZnGo()">地図</button><button onclick="event.stopPropagation();mfZnX()">閉じる</button></span></div><div class="zb">';
  if(!ZNR.length)h+='<div class="zi" style="border-color:#40c080">決まりに反する所は見つかりませんでした。</div>';
  Object.keys(c.f).forEach(function(n){var L=ZNR.filter(function(r){return r.nat===n;});if(!L.length)return;h+='<div style="margin-top:10px;font-weight:700;color:#9ab">'+esc(({GER:'独軍',SOV:'ソ連軍',FIN:'芬蘭軍'})[n]||n)+'</div>';L.forEach(function(r){h+='<div class="zi"><b>'+znNm(r.i)+'</b> '+r.t+' <small>('+r.r+')</small></div>';});});
  h+='<div style="margin-top:10px"><small>見る物: 範囲・入れない地形(A2.9)・積み過ぎ(A5)・HIP の数と地形(A12.3)・開始前の分割(A2.9)・シナリオの決まり。配置を終えた時に使います。</small></div></div>';d.innerHTML=h;}
/* 地図の印 */
(function(){var o=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=o.apply(this,arguments);if(ZNR&&ZNR.length&&BTG)try{var s={};ZNR.forEach(function(r){if(s[r.i])return;s[r.i]=1;h+='<polygon class="znB" pointer-events="none" points="'+btHexPoly(r.i,dl,0.92)+'" fill="#ff9020" fill-opacity=".22" stroke="#ffb347" stroke-width="4"/>';});}catch(e){console.log('znSVG',e);}return h;};})();
/* 部隊の準備に入口を足す */
window.MF_ZN.ui=function(){var o=window.nmSuDraw;window.nmSuDraw=function(){var r=o.apply(this,arguments);try{var t=document.querySelector('#nmSu .tabs');if(t&&!t.querySelector('.znT')){var b=document.createElement('span');b.className='tb znT';b.textContent='配置の確かめ';b.onclick=function(e){e.stopPropagation();mfZnChk();};t.appendChild(b);}}catch(e){}return r;};
  var p=window.nmSuPlaceTap;window.nmSuPlaceTap=function(cx,cy){var P=NM_SUPL,z=null;try{z=P&&nmSuZoneOf(P.slot);}catch(e){}var r=p.apply(this,arguments);if(z&&z.note&&!NM_SUPL)btToast('配置の決まり: '+z.note);return r;};};
/* ---- 盤外からの進入(A2.5・A2.51) ---- */
function znOffC(){var c=1;try{c=losMoveCostForInfo({name:'Open Ground'}).cost||1;c+=ASLFULL_SNOW_STEP(false,false,0,0,null)||0;}catch(e){}return c;}
window.mfZnOff=function(d){var R=S_LOS.route,h=R&&R.hexes&&R.hexes[0],o=R&&R.offEntry;if(!o||R.hexes.length!==1)return;var n=Math.max(0,(o.zn||0)+d),k=(n-(o.zn||0))*znOffC();if(!k)return;var cap=losCurrentUnitMF()||0;if(k>0&&cap&&h.cost+k>cap+1e-9){btToast('MF が足りません');return;}o.zn=n;h.cost+=k;h.moveCum+=k;h.cum+=k;R.totalCost+=k;Draw();};
function znEntry(e){var c=curScen(),sd=rdSd(e),nat=c&&Object.keys(c.f).filter(function(n){return nmSuSide(n)===sd;})[0];if(!nat||!BTG)return null;var G=znGrpOf(e,nat).filter(function(q){return q.en;}),i=btNodeOf(e.boardId,e.col,e.row),cur=(S.turn&&S.turn.cur)||1;if(!G.length||i==null)return null;var Y=G.filter(function(q){return q.T<=cur;});if(!Y.length)return {bad:'この部隊は T'+Math.min.apply(null,G.map(function(q){return q.T;}))+' に進入します(A2.5)'};
  if(Y.some(function(q){return !q.z;}))return null;return Y.some(function(q){return q.z.f(i);})?{ok:1}:{bad:'進入の範囲の外です。塞がれて入れない時だけ、1 ターン遅れて 4 ヘクス以内から入れます(A2.5)'};}
function znBar(M,rh,B){var o=S_LOS.route&&S_LOS.route.offEntry;if(!o||!rh||rh.length!==1||M.atk)return '';var q=null;if(!btGraphReady())try{btEnsureGraph().then(function(){Draw();});}catch(e){}else try{q=znEntry(M.eh);}catch(e){console.log('znEntry',e);}var n=o.zn||0;
  return (q?'<div class="mvH" style="color:'+(q.ok?'#8fd0a8':'#ffb347')+'">'+(q.ok?'進入の範囲の中です':q.bad)+'</div>':'')+(M.veh?'':'<div class="mvH">盤外で通るヘクス(開豁地、A2.51): <b>'+n+'</b></div><div style="display:flex;gap:4px">'+(n?'<button class="mvB" style="flex:1" onclick="event.stopPropagation();mfZnOff(-1)">−1</button>':'')+'<button class="mvB" style="flex:1" onclick="event.stopPropagation();mfZnOff(1)">+1 ヘクス<small>+'+znOffC()+' MF</small></button></div>');}
/* 車両: 盤外の車両は Motion 中なので始動の MP はいらない(A2.52・D2.4)。シナリオで先に使った MP も足す */
function znPre(e){var sc=znId(),v=rdV(e)||{},G=e.grp?null:znEntry(e);if(sc==='BV6'&&(e.nat||'')!=='SOV'&&rdSd(e)===nmSuSide('GER'))return {n:Math.ceil((v.mp||0)/2),t:'OB: MP の半分を使った状態'};if(sc==='BV134'&&rdSd(e)===nmSuSide('SOV')&&/IS-2/.test(v.lbl||''))return {n:6,t:'OB: 6 MP を使った状態'};return {n:0,t:''};}
function znVC(M,nm){try{var r=losVehicleMoveCostForInfo({name:nm},losIsWheeledVehicle(M.eh.veh),!!M.eh.ce);return r&&r.cost!=null?r.cost:null;}catch(e){return null;}}
function znVRe(M){var R=S_LOS.route,o=R.offEntry,h=R.hexes[0],ti=losHexTerrainInfoGlobal({boardId:h.boardId,col:h.col,row:h.row,id:h.boardId+':'+h.col+':'+h.row}),c=o.rd?znVC(M,o.rd):znVC(M,ti&&ti.name);if(c==null)return false;var n=c+(o.zn||0)*(znVC(M,'Open Ground')||1)+(o.zr||0)*(znVC(M,'Dirt Road')||1)+znPre(M.eh).n;h.cost=h.moveCum=h.cum=R.totalCost=n;return true;}
window.mfZnV=function(k){var M=MF_MVA(),R=S_LOS.route,h=R&&R.hexes&&R.hexes[0];if(!M||!M.veh||!h||R.hexes.length!==1)return;var o=R.offEntry,st=nmStOf(M.eh);
  if(k==='on'){if(o){h.cost=o.c0;h.moveCum=o.m0;h.cum=o.u0;R.totalCost=o.t0;R.offEntry=null;if(o.mv==null)delete st.mv;else st.mv=o.mv;if(o.chk)M.chk=o.chk;}
    else{var i=btNodeOf(h.boardId,h.col,h.row),rd=null;if(i!=null&&['北','南','東','西'].some(function(d){return nmZoneEdge(i,d)&&znOut(i,d);}))rd='Dirt Road';R.offEntry={c0:h.cost,m0:h.moveCum,u0:h.cum,t0:R.totalCost,mv:st.mv,rd:rd,chk:M.chk&&M.chk.k==='mr'?M.chk:null,veh:1};if(M.chk&&M.chk.k==='mr')M.chk=null;st.mv='mot';if(!znVRe(M)){mfZnV('on');btToast('この車両が入れない地形です');return;}}}
  else if(!o)return;
  else{var b={rd:o.rd,zn:o.zn,zr:o.zr};if(k==='rd')o.rd=o.rd?null:'Dirt Road';else if(k==='g')o.zn=(o.zn||0)+1;else if(k==='r')o.zr=(o.zr||0)+1;else if(k==='0')o.zn=o.zr=0;var mp=(rdV(M.eh)||{}).mp||0;if(!znVRe(M)||mp&&h.cost>mp+1e-9){o.rd=b.rd;o.zn=b.zn;o.zr=b.zr;znVRe(M);btToast(mp?'入れない地形か、MP が足りません':'入れない地形です');}}
  Draw();};
window.MF_ZN.vbar=function(M){try{var R=S_LOS.route,rh=R&&R.hexes;if(!rh||rh.length!==1||M.atk||M.test)return '';if(!btGraphReady()){btEnsureGraph().then(function(){Draw();});return '';}var o=R.offEntry,b=function(t,k,on,s){return '<button class="mvB" style="flex:1;padding:8px 4px'+(on?';border-color:#ffd060;color:#ffd060':'')+'" onclick="event.stopPropagation();mfZnV(\''+k+'\')">'+t+(s?'<small>'+s+'</small>':'')+'</button>';},h='<div style="display:flex">'+b((o?'✓ ':'')+'盤外から進入','on',!!o,o?'このヘクスまで '+rh[0].cost+'MP':'Motion 中なので始動の MP なし(D2.4)')+'</div>';if(!o)return h;
  var q=null,p=znPre(M.eh);try{q=znEntry(M.eh);}catch(e){}if(q)h+='<div class="mvH" style="color:'+(q.ok?'#8fd0a8':'#ffb347')+'">'+(q.ok?'進入の範囲の中です':q.bad)+'</div>';if(p.n)h+='<div class="mvH">'+p.t+' +'+p.n+'MP</div>';
  return h+'<div style="display:flex;gap:4px">'+b('道路から','rd',!!o.rd)+'</div><div class="mvH">盤外で通るヘクス(A2.51): 開豁地 <b>'+(o.zn||0)+'</b>・道路 <b>'+(o.zr||0)+'</b></div><div style="display:flex;gap:4px">'+b('開豁地','g',0,'+1')+b('道路','r',0,'+1')+b('0 に','0')+'</div>';}catch(e){console.log('znV',e);return '';}};

