/* ---------- v621(sample-ui86): HD Maneuver(D4.22・D4.221)と Dug-In AFV(D9.54) ----------
   st.hd={k:ヘクス,f:VCA,es:[HD の辺]}。ヘクス・VCA が変わる、始動、Motion で消える。M.hdq=移動中の試み {n:使った dr,al,r}。st.dug=1: SSR の Dug-In AFV。 */
function hdK(e){return mnK(e);}
/* 全部が低いレベルにある Crest Line の辺(D4.2)。崖・2 段の差は除く(D4.222) */
function hdSides(e){var h={boardId:String(e.boardId),col:e.col,row:e.row},a=wlE(h),o=[],b=bpOf(e);for(var k=0;k<6;k++){if(b&&[b.e,bpM6(b.e+1),bpM6(b.e+5)].indexOf(k)<0)continue;var n=ibG(h,k);if(!n)continue;var q=ibEs(h,k),ok=true,cl=false;for(var t=0.12;t<=0.881;t+=0.095){var x=Math.round(q[0].x+(q[1].x-q[0].x)*t),y=Math.round(q[0].y+(q[1].y-q[0].y)*t),v=null,i=null;try{v=losElevAtGlobal(x,y);i=losTerrainInfoAtGlobal(x,y);}catch(z){}if(v==null||v>=a){ok=false;break;}if(i&&i.name==='Cliff')cl=true;}if(!ok||cl||a-wlE(n)>=2)continue;o.push(k);}return o;}
/* 続いた n 辺の選び方 */
function hdOpts(L,n){var o=[],all=L.length===6;for(var i=0;i<6;i++){if(L.indexOf(i)<0)continue;var r=[i];while(r.length<n&&L.indexOf(bpM6(r[r.length-1]+1))>=0&&r.length<L.length)r.push(bpM6(r[r.length-1]+1));o.push(r);}var m=Math.max.apply(null,[0].concat(o.map(function(r){return r.length;})));o=o.filter(function(r){return r.length===m;});var s={};return o.filter(function(r){var k=r.slice().sort().join();if(s[k])return false;s[k]=1;return true;});}
function hdNm(e,es){return es.map(function(k){var n=ibG({boardId:String(e.boardId),col:e.col,row:e.row},k);return n?mnNm(mnK(n)):'';}).join('・');}
/* dr の修正(D4.22) */
function hdDrm(e,al,setup){var v=rdV(e),o=[];if(/(^|_)(sov|su|ru)$/.test(String(e.veh))&&!v.ot&&!v.unarmored)o.push([2,'ソ連の CT AFV']);if(!v.unarmored&&!e.ce)o.push([1,'BU']);if(al)o.push([al,'装甲指揮官']);if(setup)o.push([-1,'配置中']);return {L:o,d:o.reduce(function(s,x){return s+x[0];},0)};}
function hdN(f){return f<=1?3:f===2?2:f===3?1:0;}
function hdHas(e){var s=e&&e.st&&e.st.hd;return !!(s&&s.k===hdK(e)&&s.f===e.facing&&s.es&&s.es.length&&e.st.mv!=='mot');}
/* 高い所の HD: 1 レベル以上低い所からの線が、その辺を越える(D4.221) */
function hdMan(e,A,B,lowA,elB){if(!hdHas(e)||lowA==null||lowA>elB-1)return null;var h={boardId:String(e.boardId),col:e.col,row:e.row},k=e.st.hd.es.filter(function(k){var q=ibEs(h,k);return ibX(A,B,q[0],q[1])||acSeg(A,B,q[0],q[1])<=2.5;})[0];return k==null?null:{k:k,t:'HD Maneuver: '+hdNm(e,[k])+' の辺(D4.221)'};}
function hdDug(e){return !!(e&&e.veh&&e.st&&e.st.dug);}
/* 今の目標(車両)か、V の HD。壁のほか */
function hdOf(V,A,B,R){if(!V||!V.veh||!R||!(R.range>0))return null;if(hdDug(V))return {t:'Dug-In: どこからの直接射撃にも HD(D9.54)',dug:1};return hdMan(V,A,B,R.elevA,R.groundB!=null?R.groundB:R.elevB);}
function hdCur(){var g=wlTg();return g&&g.e&&g.e.veh&&!g.fl?hdOf(g.e,S_LOS.pxA,S_LOS.pxB,S_LOS.result):null;}
/* Dug-In の大きさは +1(実際が +2 なら +2) */
window.MF_DSZ=function(n){try{var g=wlTg();if(g&&hdDug(g.e))return Math.max(1,n);}catch(e){}return n;};
/* ---- 移動中 ---- */
function hdMvNo(M){if(M.test||M.stopped||M.atk||M.chk||M.hdE)return 'x';if(!hdSides(M.eh).length)return 'x';var L=rdLen();if(L<2&&M.eh.facing===M.orig.f)return 'ヘクスに入った直後か、VCA を変えた直後だけ(D4.22)';if(M.hdN===L)return 'x';if((M.exl||[]).some(function(x){return x.n===L&&!x.st0&&L>1;}))return 'ヘクスに入った直後か、VCA を変えた直後だけ(D4.22)';var tot=(rdV(M.eh)||{}).mp||0;if(tot&&MF_MVU()+(M.extra||0)+3>tot+1e-9)return 'MP が足りない(2MP と停止の 1MP)';return '';}
function hdRowDr(fn){return [1,2,3,4,5,6].map(function(i){return '<button onclick="event.stopPropagation();'+fn+i+')" class="vSeg">'+i+'</button>';}).join('');}
function hdBar(M,B){var q=M.hdq,h='';if(M.hdE&&!q)return '<div class="mvH" style="color:#ffd24a">'+M.hdE+'。停止の 1MP を使って移動を終える(D4.22)</div>'+B('■ ここで止まる','mfVEndB()',1,'停止の 1MP を使って終える')+(window.NM_MVATK!==false?B('🎯 ここで攻撃を受ける',"mfVAtk('start')"):'')+B('✕ 取り消す','mfVCancel()');
  if(!q){var no=hdMvNo(M);return no==='x'?'':no?'<div class="mvH">HD Maneuver: '+no+'</div>':B('⛰ HD を試みる 2MP','mfHdMv()',0,'失敗でも、停止して移動を終える(D4.22)');}
  if(q.o)return '<div class="mvH" style="color:#ffd24a">HD にする辺を選ぶ</div>'+q.o.map(function(es,i){return B(hdNm(M.eh,es),'mfHdPick('+i+')',i===0);}).join('');
  var D=hdDrm(M.eh,q.al,0);return '<div class="mvH" style="color:#ffd24a">HD Maneuver の dr(D4.22)</div><div class="mvH">'+(D.L.map(function(x){return sg(x[0])+' '+x[1];}).join('・')||'修正なし')+'</div><div class="vRow"><span class="mvH">装甲指揮官</span><div class="vSegs">'+[0,-1,-2,-3].map(function(a){return '<button onclick="event.stopPropagation();mfHdAl('+a+')" class="vSeg'+(q.al===a?' vOn':'')+'">'+(a||'なし')+'</button>';}).join('')+'</div></div><div class="vSegs">'+hdRowDr('mfHdDr(')+'</div>'+B('🎲 dr を振る','mfHdDr(0)',1,'最終 1 以下: 3 辺、2: 2 辺、3: 1 辺')+B('✕ 取り消す','mfVCancel()');}
window.mfHdMv=function(){var M=MF_MVA();if(!M||!M.veh||hdMvNo(M))return;M.extra=(M.extra||0)+2;(M.exl||(M.exl=[])).push({n:rdLen(),mp:2});M.hdN=rdLen();M.hdq={al:0};Draw();btToast('HD を試みる(2MP)。相手の臨機射撃は、dr の結果が出てから解決する(D4.22)');};
window.mfHdAl=function(a){var M=MF_MVA();if(M&&M.hdq){M.hdq.al=a;Draw();}};
window.mfHdDr=function(dr){var M=MF_MVA(),q=M&&M.hdq;if(!q||q.o)return;var d=dr||mfDie(),D=hdDrm(M.eh,q.al,0),f=d+D.d,n=hdN(f),t='HD Maneuver dr '+d+(D.d?sg(D.d)+'='+f:'');if(!n){M.hdq=null;M.hdE=t+': 効果なし';Draw();btToast(M.hdE);return;}q.t=t;q.o=hdOpts(hdSides(M.eh),n);if(q.o.length===1){mfHdPick(0);return;}Draw();};
window.mfHdPick=function(i){var M=MF_MVA(),q=M&&M.hdq,es=q&&q.o&&q.o[i];if(!es)return;nmStOf(M.eh);M.eh.st=M.eh.st||{};M.eh.st.hd={k:hdK(M.eh),f:M.eh.facing,es:es};M.hdq=null;M.hdE=q.t+': HD '+hdNm(M.eh,es)+' の辺';rdSave();Draw();btToast(M.hdE);};
/* ---- 配置中(D4.221)と SSR の Dug-In ---- */
function hdMenu(e){if(!e||!e.veh)return '';var st=nmStOf(e),id=rdId(e),h='',L=hdDug(e)?[]:hdSides(e);
  if(hdHas(e))h+=rdRow('Hull Down ✓<br><span style="font-size:10.5px;color:#8fa6b8">'+hdNm(e,st.hd.es)+' の辺。1 レベル以上低い所から(D4.221)</span>',rdB('外す',"mfHdOff('"+id+"')"));
  else if(L.length&&(!S.turn||HDS&&HDS.id===id||!st.mv&&!st.hdS&&+rdTk()<=1&&rdPh()==='rph')){var q=HDS&&HDS.id===id?HDS:null;if(q&&q.o)h+=rdRow('HD にする辺を選ぶ',q.o.map(function(es,i){return rdB(hdNm(e,es),'mfHdSuP('+i+')');}).join(''));
    else if(q){var D=hdDrm(e,q.al,1);h+=rdRow('配置中の HD Maneuver<br><span style="font-size:10.5px;color:#8fa6b8">'+D.L.map(function(x){return sg(x[0])+' '+x[1];}).join('・')+'。最終 1 以下: 3 辺、2: 2 辺、3: 1 辺</span>','')+rdRow('装甲指揮官',[0,-1,-2].map(function(a){return rdB((q.al===a?'✓ ':'')+(a?String(a):'なし'),'mfHdSuA('+a+')');}).join(''))+rdRow('dr',[1,2,3,4,5,6].map(function(i){return rdB(String(i),'mfHdSuD('+i+')');}).join('')+rdB('🎲','mfHdSuD(0)'));}
    else if(!st.hdS)h+=rdRow('HD Maneuver(配置中)<br><span style="font-size:10.5px;color:#8fa6b8">置いた直後に 1 回だけ。この後は別のヘクスに置き直せない(D4.221)</span>',rdB('試みる',"mfHdSu('"+id+"')"));
    else h+=rdRow('HD Maneuver<br><span style="font-size:10.5px;color:#8fa6b8">配置中の試みは済み</span>','');}
  if(!rdV(e).unarmored)h+=rdRow('Dug-In AFV(SSR)'+(st.dug?' ✓':'')+'<br><span style="font-size:10.5px;color:#8fa6b8">'+(st.dug?'HD・大きさ +1・動けない・妨害にならない(D9.54)':'シナリオの特別ルールにある時だけ')+'</span>',rdB(st.dug?'やめる':'Dug-In にする',"mfDug('"+id+"')"));
  return h;}
var HDS=null;function hdE(id){return rdAll().filter(function(x){return x&&x.vid===id;})[0];}function hdRe(){rdSave();try{mfRmRe();}catch(e){}Draw();}
window.mfHdOff=function(id){var e=hdE(id);if(!e)return;delete e.st.hd;hdRe();};
window.mfHdSu=function(id){if(hdE(id)){HDS={id:id,al:0};hdRe();}};window.mfHdSuA=function(a){if(HDS){HDS.al=a;hdRe();}};
window.mfHdSuD=function(dr){var e=HDS&&hdE(HDS.id);if(!e||HDS.o)return;var d=dr||mfDie(),D=hdDrm(e,HDS.al,1),f=d+D.d,n=hdN(f),t='HD Maneuver dr '+d+(D.d?sg(D.d)+'='+f:'');try{nmBkSnap('HD Maneuver');}catch(z){}nmStOf(e);e.st.hdS=1;if(!n){HDS=null;hdRe();btToast(t+': 効果なし');return;}HDS.t=t;HDS.o=hdOpts(hdSides(e),n);if(HDS.o.length===1)mfHdSuP(0);else hdRe();};
window.mfHdSuP=function(i){var e=HDS&&hdE(HDS.id),es=HDS&&HDS.o&&HDS.o[i];if(!e||!es)return;e.st.hd={k:hdK(e),f:e.facing,es:es};var t=HDS.t;HDS=null;hdRe();btToast(t+': HD '+hdNm(e,es)+' の辺');};
window.mfDug=function(id){var e=hdE(id);if(!e)return;try{nmBkSnap('Dug-In');}catch(z){}nmStOf(e);if(e.st.dug)delete e.st.dug;else{e.st.dug=1;delete e.st.hd;delete e.st.mv;if(e.conc)e.conc=false;}hdRe();};
/* ---- つなぎ ---- */
(function(){var S0=function(){rdAll().forEach(function(e){if(e&&e.veh&&e.st&&e.st.hd&&!hdHas(e)){delete e.st.hd;}});};var D0=window.Draw;window.Draw=Draw=function(){try{S0();}catch(e){}return D0.apply(this,arguments);};
  var b=window.ASLFULL_VMV_BLOCK;window.ASLFULL_VMV_BLOCK=function(){var M=MF_MVA();if(M&&M.veh&&!M.test&&(M.hdq||M.hdE))return M.hdq?'先に HD Maneuver の dr(D4.22)':'HD Maneuver の後は、停止して移動を終える(D4.22)';return b?b.apply(this,arguments):null;};
  var gd=function(n,ok){var o=window[n];if(!o)return;window[n]=function(a){var M=MF_MVA();if(M&&M.veh&&!M.test&&(M.hdq||M.hdE&&!ok)){btToast(M.hdq?'先に HD Maneuver の dr(D4.22)':'HD Maneuver の後は、停止して移動を終える(D4.22)');return;}return o.apply(this,arguments);};};
  ['mfVStop','mfVFace','mfVEnd0','mfMvUndo1','mfVCe','mfBpGo'].forEach(function(n){gd(n,0);});gd('mfVEndB',1);var ve=window.mfVEnd;window.mfVEnd=function(mot){var M=MF_MVA();if(M&&M.veh&&!M.test&&(M.hdq||M.hdE&&mot)){btToast(M.hdq?'先に HD Maneuver の dr(D4.22)':'停止して終える(D4.22)');return;}return ve.apply(this,arguments);};gd('mfVAtk',1);
  var st=window.mfVStop;window.mfVStop=function(stop){var M=MF_MVA(),r=st.apply(this,arguments);if(M&&M.veh&&!stop&&!M.stopped&&M.eh.st&&M.eh.st.hd){delete M.eh.st.hd;Draw();}return r;}; /* 始動の MP(D4.221) */
  var no=function(n){var o=window[n];window[n]=function(sd,eh){if(hdDug(eh)){btToast('Dug-In AFV は動けません(D9.52・D9.54)。砲塔だけ回せます');return;}return o.apply(this,arguments);};};no('mfVMvStart');
  var vd=window.mfVDirDo;window.mfVDirDo=function(kind){var o=(window.MF_RM&&MF_RM.v||[])[MF_RM.vk||0];if(kind==='f'&&o&&hdDug(o.eh)&&S.turn){btToast('Dug-In AFV は車体の向きを変えられません(D9.52)');return;}return vd.apply(this,arguments);};
  var km=window.MF_WKM;window.MF_WKM=function(V,k){var g=(S_LOS.wkMv||{})[k],dg=g&&g.dg||0;km.apply(this,arguments);if(hdDug(V))dg++;if(dg){S_LOS.wkMv=S_LOS.wkMv||{};S_LOS.wkMv[k]=S_LOS.wkMv[k]||{o:null,n:0};S_LOS.wkMv[k].dg=dg;}};
  var o=window.mfResSVG;window.mfResSVG=function(dl){var h=o?o(dl):'',rot=-(S_LOS.viewRot||0);try{rdAll().forEach(function(e){if(!e||!e.veh)return;var g=losColRowToGlobalCanon(e.boardId,e.col,e.row);if(!g)return;var bd=function(t,c){var d=losCanonicalToDisplay(g.x,g.y,dl);return '<g transform="rotate('+rot+' '+d.x+' '+d.y+')" pointer-events="none"><rect x="'+(d.x+8)+'" y="'+(d.y+18)+'" width="26" height="15" rx="4" fill="#0b1018" stroke="'+c+'" stroke-width="1.4"/><text x="'+(d.x+21)+'" y="'+(d.y+29.5)+'" text-anchor="middle" font-size="10.5" font-weight="900" fill="'+c+'" font-family="AppFont,sans-serif">'+t+'</text></g>';};
    if(hdDug(e))h+=bd('DI','#c9a2ff');else if(hdHas(e)){e.st.hd.es.forEach(function(k){var q=ibEs({boardId:String(e.boardId),col:e.col,row:e.row},k),f=function(p){return losCanonicalToDisplay(p.x+(g.x-p.x)*0.06,p.y+(g.y-p.y)*0.06,dl);},a=f(q[0]),b=f(q[1]);h+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#0b1018" stroke-width="8" stroke-linecap="round" pointer-events="none"/><line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#ff5a4a" stroke-width="4.5" stroke-linecap="round" pointer-events="none"/>';});h+=bd('HD','#ff9a8a');}});}catch(x){}return h;};})();
window.MF_HDM={bar:hdBar,menu:hdMenu,sides:hdSides,opts:hdOpts,drm:hdDrm,has:hdHas,dug:hdDug,cur:hdCur};
