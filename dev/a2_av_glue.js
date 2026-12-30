/* ---------- v629(sample-ui94): 突撃・白兵戦から離れる時の MF と CX(A4.72・A11.21) ----------
   入る MF(煙幕は除く)が 4 以上か、その部隊の MF 全部(急速歩移動は数えない)なら CX になる。もう CX なら入れない。
   持ち物を引いて MF が残らない部隊は動けない。沼地へは突撃で入れない(B16.4)。作り方 dev/a2_build94.py */
/* 部隊ごとの MF(A4.11・A4.12・A4.42・A4.51・A17.2)。U=[{kind,lbl,nat,wnd,cx,pp,una}] */
function avMf(U){var R=U.map(function(u){var s=u.kind==='smc',c='reg';if(!s&&!u.una)try{c=losExtractMFInputsFromSaved({pickerItems:[{kind:'mmc',label:u.lbl,nat:u.nat}],sw:[]}).troopClass;}catch(e){}
    var ld=!s&&!u.una&&U.some(function(l){return l.kind==='smc'&&!l.una&&!isHr(l)&&l.nat===u.nat;}),b=s?(u.wnd?3:6):u.una||c==='conscript'?3:c==='green'?(ld?4:3):4,ipc=s?(u.wnd?0:1):3;
    return {u:u,ipc:Math.max(0,ipc-(u.cx?1:0)),b:b+(ld?2:0),pp:u.pp||0};});
  var ex=function(r){return Math.max(0,r.pp-r.ipc);},done=[];R.forEach(function(s){if(s.u.kind!=='smc'||s.u.wnd||s.u.una)return;var sp=s.ipc-s.pp;if(sp<=0)return;var t=R.filter(function(r){return r!==s&&done.indexOf(r)<0&&ex(r)>0;}).sort(function(a,b){return ex(b)-ex(a);})[0];if(t){t.ipc+=sp;done.push(t);}});
  R.forEach(function(r){r.mf=Math.max(0,r.b-ex(r));});return R;}
function avU(eh){var P=rdCarry(eh.grp);return rdItems(eh.grp).filter(function(q){return q.kind==='mmc'||q.kind==='smc'||q.kind==='una';}).map(function(q){return {x:q.x,kind:q.kind==='una'?(q.x.us==='smc'?'smc':'mmc'):q.kind,lbl:q.lbl,nat:q.nat,wnd:!!q.x.wounded,cx:!!q.x.cx,hro:q.x.hero,una:q.kind==='una',pp:P[q.pid]||0};});}
/* 入る MF(歩兵の経路の計算と同じ材料)。{c, all:全部の MF, err} */
function avCost(h,n,eh,sd,nat,U){var fk={eh:eh,sd:sd,avU:U},o=window.MF_MVA,ty=S_LOS.mfEntityType,en=0;try{en=window.MF_ENC&&MF_ENC.at(h,nat)?1:0;}catch(e){}
  window.MF_MVA=function(){return fk;};S_LOS.mfEntityType='infantry';try{var lv=h.lv||0,c,all=false;
    if(rtKey(h)===rtKey(n)){c=1+(MF_OVF(n.bd,n.col,n.row,n.lv||0,false)||0);return {c:c*(en?2:1),en:en};}
    if(eh.st&&eh.st.wire==='on')return {err:'鉄条網の上にいるので突撃できません(B26.4)'};var a={boardId:h.bd,col:h.col,row:h.row,elev:losHexElevAt(h.bd,h.col,h.row),moveCum:0,cost:0,roadOk:true},t={boardId:n.bd,col:n.col,row:n.row},i=losHexTerrainInfoGlobal({boardId:n.bd,col:n.col,row:n.row,id:n.bd+':'+n.col+':'+n.row});if(lv)a.floor=lv;
    if(!i)return {err:'地形が分かりません'};var rd=losRoadHexsideType(a,t),mc=rd?{cost:1}:losMoveCostForInfo(i);if(/^Marsh/.test(i.name)&&!rd&&mc.cost==null)return {err:'沼地へは突撃で入れません(B16.4)'};
    if(scenIsEmRR(n.bd,n.col,n.row)&&mc.cost!=null)mc={cost:scenIsEmRR(h.bd,h.col,h.row)?1:2};
    var x=ASLFULL_ROUTE_MF(a,n.bd,n.col,n.row,i,mc);if(x){if(x.err||x.aslCanal)return {err:x.aslCanal?'運河へはボートで、MPh にだけ入れます(BV10 SSR)':x.err};mc=x;}if(mc.cost==null)return {err:'入れない地形です'};
    var fb=ASLFULL_FIRE_BLOCK(n.bd,n.col,n.row);if(fb)return {err:fb};
    var el=losHexElevAt(n.bd,n.col,n.row),up=a.elev!=null&&el!=null&&el>a.elev,R=scenRouteRule();c=mc.cost*(up?2:1);
    if(R.elevExtraMF&&a.elev!=null&&el!=null&&el!==a.elev&&rd!=='Paved Road')c+=R.elevExtraMF;if(R.infExtraMF&&!SCEN_INF_EXEMPT_TERRAIN[i.name])c+=R.infExtraMF;c+=ASLFULL_SNOW_STEP(false,false,a.elev,el,rd)||0;
    var fx=ASLFULL_FORT_STEP(a,n.bd,n.col,n.row,c,up);if(fx&&fx.driftCross)all=true;else if(fx&&fx.cost!=null)c=fx.cost;return {c:c*(en?2:1),all:all,en:en,up:up};
  }catch(e){console.log('avCost',e);return {unk:true};}finally{window.MF_MVA=o;S_LOS.mfEntityType=ty;}}
/* 行き先ごとの判定: k='ok'|'cx'|'no'。C=CX になる部隊、N=入れない部隊 */
function avQ(h,n,eh,sd,U,mode){var r=avCost(h,n,eh,sd,U.length?U[0].nat:'',U),R=avMf(U),t=function(L){return L.map(function(z){return z.u.lbl;}).join('・');};r.C=[];r.N=[];
  if(r.err){r.k='no';r.why=r.err;return r;}var z=R.filter(function(q){return q.mf<=0;});if(z.length&&!mode){r.k='no';r.why=t(z)+' は荷物が重く MF が残らないので突撃できません(A4.72)';return r;}
  if(mode==='no'||r.unk&&mode!=='cx'){r.k='ok';return r;}var D=mode==='cx'?R:R.filter(function(q){return r.all||r.c>=Math.min(4,q.mf)-1e-9;}),N=D.filter(function(q){return q.u.cx;});
  if(N.length){r.k='no';r.N=N;r.why=t(N)+' は CX なので、MF '+(r.all?'全部':r.c)+' の所へは入れません(A4.72)';return r;}r.C=D;r.k=D.length?'cx':'ok';return r;}
function avSet(M,wd){M.avw=!!wd;var U=wd?M.U.map(function(x){return {x:x,kind:x.kind,lbl:x.lbl,nat:x.nat,wnd:!!x.wnd,cx:!!x.cx,una:!!x.una,pp:0};}):avU(M.eh);M.av={};M.avU=U;M.nb.forEach(function(n){if(n.lv==null)n.lv=M.h.lv||0;M.av[rtKey(n)]=avQ(M.h,n,avEh(M),M.sd,U,M.mode);});}
function avEh(M){return M.eh||{grp:(M.U[0].lk||{}).g||null};}
function avAt(M,n){return avQ(M.h,n,avEh(M),M.sd,M.avU,M.mode);}
function avSvg(M,dl){var h='',cs={ok:['80,210,110','#5fe08a'],cx:['255,180,40','#ffb428'],no:['220,60,50','#ff5a4a']};M.nb.forEach(function(n){var q=M.av&&M.av[rtKey(n)]||{k:'ok'},c=cs[q.k],d=rtPt(n,dl);h+=rtPoly(n,dl,'fill="rgba('+c[0]+',0.30)" stroke="'+c[1]+'" stroke-width="4"');if(d)h+=rtTxt(d,q.err?'×':q.unk?'?':(q.all?'全':q.c)+(q.k==='cx'?' CX':q.k==='no'?' ×':''),'#fff',LOS_GEO_HEX_W*0.3,'',0).replace('<text ','<text stroke="#000" stroke-width="6" paint-order="stroke" ');});return h;}
window.mfAvMode=function(m){var M=MF_ADV||MF_WD;if(!M)return;M.mode=m||undefined;avSet(M,M.avw);if(M===MF_ADV)advBar();else wdBar();rtDraw();};
function avBar(M){var b=function(m,t){return '<button class="umB"'+((M.mode||'')===m?' style="border-color:#ffcc44;color:#ffd24a"':'')+' onclick="event.stopPropagation();mfAvMode(\''+m+'\')">'+t+'</button>';},s={};avMf(M.avU||[]).forEach(function(r){var k=r.u.lbl+(r.u.cx?'(CX)':'')+' '+r.mf+'MF';s[k]=1;});
  return '<div class="rtRow" style="margin-top:6px"><span style="font-size:12px;color:#8899aa">CX(A4.72)</span>'+b('','自動')+b('cx','CX にする')+b('no','CX にしない')+'</div><div style="font-size:12px;color:#8899aa;line-height:1.5">数字は入る MF(煙幕は除く)。<b style="color:#5fe08a">緑</b>=そのまま、<b style="color:#ffb428">橙</b>=CX になる、<b style="color:#ff7a6a">赤</b>=入れない。'+esc(Object.keys(s).join('・'))+avLst(M)+'</div>';}
function avLst(M){var L=M.nb.map(function(n){var q=M.av&&M.av[rtKey(n)];return !q||q.k==='ok'?'':'<b style="color:'+(q.k==='cx'?'#ffb428':'#ff7a6a')+'">'+esc(rtNm(n))+' '+(q.err?'×':(q.all?'全部':q.c+'MF')+(q.k==='cx'?' CX':' ×'))+'</b>';}).filter(Boolean);return L.length?'<br>'+L.join('・'):'';}
/* 行き先が隠れないよう、部隊が画面の上半分にいる時は下に出す */
function avPos(M,b){try{var g=losColRowToGlobalCanon(M.h.bd,M.h.col,M.h.row),l=losComputeDisplayLayout(),d=losCanonicalToDisplay(g.x,g.y,l),el=document.querySelector('[onclick*="LosMapClick"]'),r=el.getBoundingClientRect(),y=(S_LOS.viewRot||0)%360===0?r.top+d.y/l.totalH*r.height:innerHeight;if(y>0&&y<innerHeight*0.45){b.style.top='auto';b.style.bottom='64px';}else{b.style.top='';b.style.bottom='';}}catch(e){}}
/* 押した行き先: 入れないなら true */
function avNo(M,n){var q=avAt(M,n);M.avq=q;if(q.k==='no'){btToast(q.why);return true;}return false;}
function avDo(M){var q=M.avq;if(!q||!q.C.length)return '';q.C.forEach(function(r){r.u.x.cx=true;});if(M.eh)try{nmGeSync(M.eh.grp);nmStSave(M.eh.grp);}catch(e){}return 'CX: '+q.C.map(function(r){return r.u.lbl;}).join('・')+(M.mode?'':'(入る MF '+(q.all?'全部':q.c)+'、A4.72)');}
window.MF_AV={mf:avMf,cost:avCost,q:avQ,m:function(){return MF_ADV||MF_WD;},u:avU};
/* ---- T-40(ソ連の車両の注 2): 12.7mm の列と MG の列で To Kill を 1 回ずつ振り、撃つ側が片方を使う ---- */
function t4M(){var M=IJ.t4m;return M&&M.th===S.gun.th_result?M:null;}
function t4On(){var g=gunData();return !!g&&g.afvId==='afv_t40_sov'&&g.ordKind==='MG';}
(function(){var o=window.mgAtrOrdnanceTK;window.mgAtrOrdnanceTK=function(k){var n=o.apply(this,arguments);if(n!=null&&k==='MG'&&IJ.open&&t4On()){var M=t4M();if(!M||M.use!=='b')n+=1;}return n;};
  var r=window.MF_MGROW;window.MF_MGROW=function(){var h=r.apply(this,arguments);try{if(IJ.sh&&IJ.sh.k==='ma'&&t4On()&&S.gun.tgtType==='ve')h+=t4Row();}catch(e){console.log('t4',e);}return h;};})();
function t4Use(i){var M=t4M();if(!M||!M[i])return;M.use=i;S.gun.ift_rd=M[i].r;S.gun.ift_wd=M[i].w;MF_J2('ift');M[i].t=hiLbl(S.gun.ift_result);mfIjDraw();}
window.mfT4=function(op){if(op==='roll'){if(!S.gun.ift_result)return;IJ.t4m={th:S.gun.th_result,use:'a',a:{r:S.gun.ift_rd,w:S.gun.ift_wd,t:hiLbl(S.gun.ift_result)},b:{r:mfDie(),w:mfDie()}};t4Use('b');}else t4Use(op);};
function t4Row(){var th=S.gun.th_result,M=t4M(),R=S.gun.ift_result;if(!th||!th.hit)return '<div class="rmNote">T-40: To Kill は 12.7mm の列と MG の列で 1 回ずつ振り、片方を使う(ソ連の車両の注 2)</div>';if(!M)return R?it('T-40: 2 つ目の To Kill(MG の列)','いまのは 12.7mm の列。良い方を使う(地図に入れる前に。注 2)',bt(false,'🎲 MG の列を振る',"mfT4('roll')"),'ij2W'):'<div class="rmNote">T-40: まず 12.7mm の列で To Kill(注 2)</div>';
  var c=M[M.use];if(R&&(c.r!==S.gun.ift_rd||c.w!==S.gun.ift_wd)){c.r=S.gun.ift_rd;c.w=S.gun.ift_wd;c.t=hiLbl(R);}var b=function(i,n){return bt(M.use===i,n+': DR '+(M[i].r+M[i].w)+' '+(M[i].t||''),"mfT4('"+i+"')");};return it('T-40: 使う To Kill','撃つ側が選ぶ(注 2)',b('a','12.7mm')+b('b','MG'),'ij2W');}
