/* ---------- v632(sample-ui97): トーチカ(ピルボックス、B30)を新しい画面で ----------
   S_LOS.pillHexes[k]={cap,ca,nca,sp(CA の頂点 0〜5、盤の向き),br(茶色)}。中は別の Location(B30.1)= MF_FL の階 -1。
   外は今までどおり(階 0)。LOS は中から CA の内だけ(B30.2)、TEM は CA / NCA(B30.112・30.113)。作り方 dev/a2_build97.py */
function pbK(h){return h?String(h.bd!=null?h.bd:h.boardId)+':'+h.col+':'+h.row:'';}
function pbAt(h){try{return h&&(S_LOS.pillHexes||{})[pbK(h)]||null;}catch(e){return null;}}
function pbV(p){return p.cap+'+'+p.ca+'+'+p.nca;}
/* g が k のトーチカの CA の内か(頂点を中心に 60 度、C3.2)。同じヘクスは false(B30.1) */
function pbCa(h,g){var p=pbAt(h);if(!p)return false;var o={boardId:String(h.bd!=null?h.bd:h.boardId),col:h.col,row:h.row},q={boardId:String(g.bd!=null?g.bd:g.boardId),col:g.col,row:g.row};if(pbK(o)===pbK(q))return false;var a=bpC(o),b=bpC(q);if(!a||!b)return false;var br=Math.atan2(b.x-a.x,-(b.y-a.y))*180/Math.PI,ce=((p.sp||0)+bpRot(o.boardId))*60+30,df=Math.abs(((br-ce)%360+540)%360-180);return df<=30.5;}
function pbIn(e){return !!(e&&!e.veh&&window.MF_FL&&MF_FL.of(e)===-1);}
function pbEnts(h,sd){return MF_FL.ents({bd:String(h.bd!=null?h.bd:h.boardId),col:h.col,row:h.row},sd).filter(pbIn);}
/* ヘクスの外側にいる敵の地上部隊(B30.42 の EXC: 壊乱・非武装・人のいない非装甲の車両) */
function pbFoe(h,sd){var od=lkOpp(sd),H={bd:String(h.bd!=null?h.bd:h.boardId),col:h.col,row:h.row,lv:0};return lkUnits(H,od).some(function(u){return !u.dis;})||lkVehs(H,od).some(function(V){var v=rdV(V);return !(V.st&&V.st.wk)&&(!v.unarmored||(V.ce||rdOf(V,'p').length||rdOf(V,'r').length));});}
function pbFit(h,sd,U,g,gun){var p=pbAt(h);if(!p)return false;var A=lkUnits({bd:String(h.bd!=null?h.bd:h.boardId),col:h.col,row:h.row,lv:-1},sd).filter(function(u){return u.lk.g!==g;}).concat(U||[]),gn=pbEnts(h,sd).filter(function(e){return e.gun;}).length+(gun?1:0);return gn<=1&&osFru(A,gn)<=p.cap;}
/* 中へ入れない理由(移動・突撃・潰走) */
function pbWhy(h,sd,U,g){var p=pbAt(h);if(!p)return 'トーチカがない';if(pbEnts(h,lkOpp(sd)).length)return '中に敵がいるので入れない(B30.44)';if(pbFoe(h,sd))return 'ヘクスの外側に敵がいるので入れない(B30.42)';if(!pbFit(h,sd,U,g))return '入りきらない(分隊 '+p.cap+' 個分まで、B30.111)';return '';}
/* ---- 射撃: 目標 B が中なら TEM ---- */
function pbT(){var b=hexOfPx(S_LOS.pxB),a=hexOfPx(S_LOS.pxA);if(!b||b.lv!==-1||!a)return null;var p=pbAt(b);if(!p)return null;var in_=pbCa(b,a),ind=!!(IJ.open&&IJ.sh&&(IJ.sh.k==='gun'||IJ.sh.k==='ma')&&(gunData()||{}).gsType==='MTR');return {p:p,h:b,ca:in_&&!ind,geo:in_,ind:ind,tem:in_&&!ind?p.ca:p.nca};}
function pbTk(){try{var s=IJ.sh;if(!s||!/^(gun|ma)$/.test(s.k)||S.gun.ife_mode)return null;var g=gunData(),a=S.gun.ammoType;if(!g||!/^(AP|APCR|APDS)$/.test(a||''))return null;var E=tkRowFor(g);if(!E)return null;var r=a!=='AP'&&E.apcr?E.apcr:E.ap;return r[3]!=null?r[3]:E.ap[3];}catch(e){return null;}} /* 基本 TK# = Case D のない射程(7〜12)の値(C7.24) */
/* B30.35: 徹甲弾の基本 TK# が TEM の 2 倍を超えれば TEM なし(手で選んだ地形はそのまま) */
function pbAp(){try{if(!IJ.open||(IJ.gx||{}).tem||!IJ.sh||!/^(gun|ma)$/.test(IJ.sh.k))return;var t=pbT();if(!t)return;var k=pbTk(),n=k!=null&&S.gun.tgtType!=='ve'&&k>2*t.tem?0:t.tem,d=S.gun.drm;if(d.temId==='pillbox'&&d.tem!==n)d.tem=n;}catch(e){console.log('pbAp',e);}}
window.MF_PBCH=function(d){try{if(IJ.open&&d.temId==='pillbox'){var t=pbT();if(t&&!t.ca)return 0;}}catch(e){}return d.tem||0;}; /* C3.71: NCA の TEM は CH で反対にしない */
(function(){var o=losComputeApplyData;window.losComputeApplyData=losComputeApplyData=function(){var d=o.apply(this,arguments);try{var t=d&&pbT();if(t){d.tem=t.tem;d.temId='pillbox';}}catch(e){console.log('pbTem',e);}return d;};
  var L=window.losCheckLOSGlobal;window.losCheckLOSGlobal=losCheckLOSGlobal=function(ax,ay,bx,by,q,g,opt){var fa=0,fb=0,ab=false;try{ab=!opt&&S_LOS.pxA&&S_LOS.pxB&&ax===S_LOS.pxA.x&&ay===S_LOS.pxA.y&&bx===S_LOS.pxB.x&&by===S_LOS.pxB.y;if(ab){fa=MF_FL.cur('A');fb=MF_FL.cur('B');}else if(opt){fa=opt.floorA||0;fb=opt.floorB||0;if(fa<0||fb<0)opt=Object.assign({},opt,{floorA:Math.max(0,fa),floorB:Math.max(0,fb)});}}catch(e){}
    var R=L.call(this,ax,ay,bx,by,q,g,opt);try{if(R&&!R.error&&(fa===-1||fb===-1)&&R.dataReady!==false){var A=losHexIdentityAtGlobal(Math.round(ax),Math.round(ay)),B=losHexIdentityAtGlobal(Math.round(bx),Math.round(by));if(fa===-1&&A&&B&&pbK(A)!==pbK(B)&&!pbCa(A,B)){R.blocked=true;R.blockingTerrain='トーチカの CA の外(B30.2)';R.blockingReason='pillbox';}}}catch(e){console.log('pbLos',e);}return R;};})();
/* 撃てない理由。true なら止める */
function pbSame(){var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);return !!(a&&b&&hk(a)===hk(b)&&(a.lv||0)!==(b.lv||0)&&(a.lv===-1||b.lv===-1));}
function pbNo(w){var a=hexOfPx(S_LOS.pxA),t=pbT(),s=IJ.sh,m='';if(pbSame())m='同じヘクスのトーチカの中と外は撃てません。白兵戦だけです(B30.2・B30.6)';
  else if(a&&a.lv===-1){var gd=null;try{gd=gunData();}catch(e){}if(s&&s.k==='gun'&&gd&&gd.gsType==='MTR')m='迫撃砲はトーチカの中から撃てません(B30.2)';else if(s&&s.k==='gun'&&gd&&/RCL/.test((gd.gsType||'')+(gd.lbl||'')))m='無反動砲はトーチカの中から撃てません(C12.23)';}
  if(!m&&t&&!t.ca){var g=(getFireState().grps||[])[0],ft=false;try{ft=isFTGroup(g,swMap());}catch(e){}if(!w&&!ft)m='CA の外からの小火器・機関銃は、トーチカに効きません(B30.113)';else if(w&&(s&&s.k==='vmg'||S.gun.ife_mode&&s&&s.k!=='latw'))m='CA の外からの機関銃・IFE は、トーチカに効きません(B30.113)';}
  if(m)btToast(m);return !!m;}
function pbNote(){var t=pbT(),h='';if(t){h='<div class="rmNote" style="color:#e8b45a">トーチカ '+pbV(t.p)+' の中: '+(t.ind?'間接射撃なので NCA':t.ca?'CA の内から':'CA の外から(NCA)')+' TEM +'+t.tem+'。ほかの TEM と重ねない(B30.3)。隠蔽でも半減・+2 なし(B30.7)。残留 FP・包囲なし。</div>';
    var k=pbTk();if(k!=null&&S.gun.tgtType!=='ve')h+='<div class="rmNote" style="color:#ffcc66">'+(k>2*t.tem?'徹甲弾: 基本 TK# '+k+' が TEM の 2 倍('+2*t.tem+')を超えるので、TEM なし(B30.35)':'徹甲弾: 基本 TK# '+k+' は TEM の 2 倍('+2*t.tem+')以下なので、TEM はそのまま(B30.35)')+'</div>';}
  var a=hexOfPx(S_LOS.pxA);if(a&&a.lv===-1)h+='<div class="rmNote" style="color:#e8b45a">トーチカの中から: CA の内だけ撃てる。外の部隊とは射撃グループを組めない(B30.2・A7.5)。撃った後は、16 ヘクス以内で LOS のある敵に中の全部隊が見える(B30.7)</div>';return h;}
/* ---- 置く(ヘクスのメニュー) ---- */
var PB_KD=[[1,3,5],[2,3,5],[3,3,5],[1,5,7],[2,5,7],[3,5,7]];
var PB_OK=/^(Open Ground|Dirt Road|Paved Road|PlowedFields|Shellhole\w*|Shellholes|Brush|Orchard|Grain|Woods|Path)$/;
function pbMenu(k){var p=(S_LOS.pillHexes||{})[k],tr=clTer(k)||'',b=function(on,l,f){return '<button class="umB'+(on?' umOn':'')+'" onclick="event.stopPropagation();'+f+'">'+l+'</button>';},h=rdRow('<span style="white-space:nowrap">トーチカ</span>',b(!p,'なし',"mfPbSet('"+k+"',-1)")+PB_KD.map(function(z,i){return b(p&&p.cap===z[0]&&p.ca===z[1]&&p.nca===z[2],z.join('+'),"mfPbSet('"+k+"',"+i+")");}).join(''));
  if(!PB_OK.test(tr))h+='<div class="rmNote" style="color:#ff9a3d">この地形にはトーチカを置けない(B30.1)</div>';
  if(p){var q=k.split(':'),nb=function(s){return [s,s+1].map(function(d){var n=bpNb({boardId:q[0],col:+q[1],row:+q[2]},d+bpRot(q[0]));return n?mnNm(n.boardId+':'+n.col+':'+n.row):'盤外';}).join('・');};
    h+=rdRow('CA(撃てる方)<br><small style="color:#8899aa">'+esc(nb(p.sp||0))+' の側</small>',b(false,'⟲',"mfPbSp('"+k+"',-1)")+b(false,'⟳',"mfPbSp('"+k+"',1)"));
    h+='<div class="rmNote">数字は 収容(分隊 '+p.cap+' 個分と砲 1 門)+ CA の TEM + NCA の TEM。中は外と別の Location。CA は途中で変えられない。相手の iPad には送らない(隠れている場合があるため)。</div>';}return h;}
window.mfPbSet=function(k,i){var P=S_LOS.pillHexes||(S_LOS.pillHexes={}),o=P[k],q=k.split(':'),H={bd:q[0],col:+q[1],row:+q[2]};if(i<0){if(pbEnts(H).length){btToast('中に部隊がいます。先に「外」にしてください');return;}delete P[k];}else{var z=PB_KD[i];P[k]={cap:z[0],ca:z[1],nca:z[2],sp:o&&o.sp||0};}rdSave();try{mfRmRe();}catch(e){}Draw();};
window.mfPbSp=function(k,d){var p=(S_LOS.pillHexes||{})[k];if(!p)return;p.sp=((p.sp||0)+d+6)%6;rdSave();try{mfRmRe();}catch(e){}Draw();if(S_LOS.pxA&&S_LOS.pxB)try{LosRunPixel();}catch(e){}};
/* 部隊・砲のメニュー: 中・外(配置と直し) */
function pbRow(key,e){if(!e||e.veh||e.rd||e.tow||!pbAt(e))return '';var i=pbIn(e);return rdRow('トーチカ '+pbV(pbAt(e))+'(B30)',[[1,'中'],[0,'外']].map(function(z){return '<button class="umB'+((i?1:0)===z[0]?' umOn':'')+'" onclick="event.stopPropagation();mfPbSt(\''+key+"',"+z[0]+')">'+z[1]+'</button>';}).join(''));}
window.mfPbSt=function(key,v){var e=enE(key)||gnGet(key);if(!e)return;try{if(window.nmOppLockSd&&nmOppLockSd()===rdSd(e)){nmOppLockMsg();return;}}catch(x){}
  if(v){var sd=rdSd(e);if(pbEnts(e,lkOpp(sd)).length){btToast('中に敵がいます(B30.44)');return;}if(!pbFit(e,sd,e.gun?[]:avU(e),e.gun?null:e.grp,!!e.gun&&!pbIn(e))){btToast('入りきりません: 分隊 '+pbAt(e).cap+' 個分と砲 1 門まで(B30.111)');return;}MF_FL.put(e,-1);if(e.st)delete e.st.abvEnt;}else MF_FL.put(e,0);rdSave();try{mfRmRe();}catch(x){}Draw();};
/* ---- 移動(B30.33・B30.4): 出入りは別々に 1 MF ---- */
function pbBar(M,rh,B){var L=rh&&rh[rh.length-1];if(!L||M.veh||M.atk||M.gp||!pbAt(L))return '';var H={bd:String(L.boardId),col:L.col,row:L.row};
  if(L.pill==='in')return '<div class="mvH" style="color:#e8b45a">トーチカの中</div>'+(pbFoe(H,M.sd)?'<div class="mvH">外側に敵がいるので、移動では出られない(B30.6)</div>':B('⬆ 外へ出る','mfPbMv(0)',0,'+1 MF(B30.4)'));
  var w=pbWhy(H,M.sd,avU(M.eh),M.eh.grp);return w?'<div class="mvH">トーチカ: '+esc(w)+'</div>':B('⬇ トーチカの中へ','mfPbMv(1)',0,'+1 MF(B30.4)。先にこのヘクスの臨機射撃');}
window.mfPbMv=function(v){var M=MF_MVA(),R=S_LOS.route,L=R&&R.hexes[R.hexes.length-1];if(!M||!L||M.atk)return;if(L.wire==='on'){btToast('鉄条網の上にいるので入れません(B26.4)');return;}var c=1;if(!v)try{c+=window.MF_SMKMF?MF_SMKMF(String(L.boardId),L.col,L.row)||0:0;}catch(e){}if(M.enc&&R.hexes.length===1)c*=2;
  var t=losCurrentUnitMF()||0;if(t&&MF_MVU()+c>t+1e-9){btToast('MF が足りません(+'+c+' MF、B30.4)');return;}
  var h={boardId:L.boardId,col:L.col,row:L.row,cost:c,moveCum:L.moveCum+c,cum:L.moveCum+c,terrain:L.terrain,onRoad:false,roadOk:false,elev:L.elev,climbing:false,bogRequired:false,wreckCnt:0,wreckAddCost:0,vcaChange:true,entStep:true};if(v){h.pill='in';h.pillStep=true;}else h.pillOut=true;
  R.hexes.push(h);R.totalCost=h.moveCum;S_LOS.routeError=null;Draw();};
/* ---- 突撃(A4.7): ヘクスの移動か、同じヘクスの出入りのどちらか 1 つ ---- */
function pbAdvB(M){if(!M||!pbAt(M.h))return '';var i=M.h.lv===-1,w=i?'':pbWhy(M.h,M.sd,M.avU||[],M.eh&&M.eh.grp);return '<div class="rtRow" style="margin-top:6px">'+(w?'<span style="font-size:12px;color:#8899aa">トーチカ: '+esc(w)+'</span>':'<button class="umB" onclick="event.stopPropagation();mfAdvFl('+(i?0:-1)+')">'+(i?'⬆ トーチカの外へ':'⬇ トーチカの中へ')+'</button><span style="font-size:12px;color:#8899aa">'+(i?'出るだけで、隣のヘクスへは進めない(A4.7・B30.6)':'入るだけの突撃(A4.7)')+'</span>')+'</div>';}
/* ---- 地図: CA の 2 辺とカウンターの値 ---- */
(function(){var o=window.losWreckHexOverlaySVG;window.losWreckHexOverlaySVG=function(dl){var h=o.apply(this,arguments);try{var P=S_LOS.pillHexes||{};Object.keys(P).forEach(function(k){var q=k.split(':'),H={boardId:q[0],col:+q[1],row:+q[2]},g=losColRowToGlobalCanon(q[0],+q[1],+q[2]);if(!g)return;var p=P[k],s=(p.sp||0)+bpRot(q[0]),R=LOS_GEO_HEX_H/Math.sqrt(3),v=[s-1,s,s+1].map(function(i){var z=bpAt(H,i*60+30,R*0.9);return losCanonicalToDisplay(z.x,z.y,dl);}),c=losCanonicalToDisplay(g.x,g.y,dl),ly=c.y+(((v[1].y-c.y)*Math.cos((S_LOS.viewRot||0)*Math.PI/180)+(v[1].x-c.x)*Math.sin((S_LOS.viewRot||0)*Math.PI/180))<0?54:-50),t=function(z,f){return (c.x+(z.x-c.x)*f)+','+(c.y+(z.y-c.y)*f);};
    h+='<g class="pbB" pointer-events="none"><path d="M'+t(v[0],1)+' L'+t(v[1],1)+' L'+t(v[2],1)+'" fill="none" stroke="#000" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".6"/><path d="M'+t(v[0],1)+' L'+t(v[1],1)+' L'+t(v[2],1)+'" fill="none" stroke="#ffb040" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g transform="rotate('+(-(S_LOS.viewRot||0))+' '+c.x+' '+c.y+')"><rect x="'+(c.x-31)+'" y="'+(ly-8)+'" width="62" height="17" rx="4" fill="#2b2620" stroke="#ffb040" stroke-width="1.5"/><text x="'+c.x+'" y="'+(ly+5)+'" text-anchor="middle" font-size="13" font-weight="900" fill="#ffd9a0">'+pbV(p)+'</text></g></g>';});}catch(e){console.log('pbSVG',e);}return h;};})();
window.MF_PB={at:pbAt,ca:pbCa,isIn:pbIn,t:pbT,why:pbWhy,
  adj:function(a,b){var p=a.lv===-1?a:b,q=p===a?b:a;if(pbK(a)===pbK(b))return true;return pbCa(p,q)&&(q.lv!==-1||pbCa(q,p));},
  ob:function(h,O){var p=pbAt(h);return p&&!O.ch?p.nca:0;},
  dc:function(h){var p=pbAt(h),D=DCG,F=D&&D.from;return p?(F&&!(pbK(F)===pbK(h)||pbCa(h,F))?p.nca:p.ca):0;}};
