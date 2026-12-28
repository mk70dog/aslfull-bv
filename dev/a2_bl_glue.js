/* ---------- v616(sample-ui81): A→B 以外の LOS も、Bypass 中の車両は CAFP(D2.37)、歩兵は通った辺の頂点か中心(A4.34)で測る ----------
   射撃班のほかのヘクス・隠蔽の得失・Heat of Battle・見える範囲・敵の LOS の線 */
function blOn(e){return !!(e&&(bpOf(e)||ibOf(e)));}
/* 経路の途中のヘクス h にいた時の姿。今のヘクスでなければ、経路の記録から */
function blAt(e,h){if(!e)return null;var H={boardId:String(h.bd!=null?h.bd:h.boardId),col:h.col,row:h.row},M=null,c=null;try{M=MF_MVA();}catch(x){}
  if(M&&M.eh===e){var rh=(S_LOS.route&&S_LOS.route.hexes)||[];for(var i=rh.length-1;i>=0&&!c;i--)if(rdHere(rh[i],H))c=rh[i];if(c){if(c.bp)return Object.assign({},e,H,{facing:c.vca!=null?c.vca:e.facing,st:Object.assign({},e.st,{bp:c.bp})});if(c.ib)return Object.assign({},e,H,{st:Object.assign({},e.st,{ib:Object.assign({t:rdTk()},c.ib)})});return null;}}
  return rdHere(e,H)&&blOn(e)?e:null;}
function blPt(e,b){if(!blOn(e)){var g=losColRowToGlobalCanon(b.bd,b.col,b.row);return g?[{x:g.x,y:g.y}]:[];}if(bpOf(e))return [bpPx(e,bpOf(e))];
  var vs=ibVs(ibOf(e)),o=vs.map(function(v,i){var p=bpAt(e,(v+bpRot(e.boardId))*60+30,BPR*0.94);return {x:p.x,y:p.y,i:i};}),c=bpC(e);o.push({x:c.x,y:c.y,i:'c'});return o;}
/* a・b={bd,col,row,lv}、ea・eb=そこにいるカウンター(なければヘクスの中心)。どちらも Bypass でなければ null。一番よく見える点の結果 */
function bL(a,b,ea,eb){var Ba=blOn(ea),Bb=blOn(eb);if(!Ba&&!Bb)return null;var la=Ba?0:a.lv||0,lb=Bb?0:b.lv||0,s=[BPA,BPB,IBP],best=null,sm=String(a.bd)===String(b.bd)&&a.col===b.col&&a.row===b.row;if(sm&&!(Ba&&Bb&&bpOf(ea)&&bpOf(eb)))return {range:0,blocked:false,hindranceDrm:0,temB:0,dataReady:true};
  try{BPA=Ba?ea:null;BPB=Bb?eb:null;blPt(ea,a).forEach(function(p){if(p.i==='c')return;blPt(eb,b).forEach(function(q){if(Bb&&ibOf(eb))IBP={k:mnK(eb)+ibOf(eb).es.join('')+ibOf(eb).f,i:q.i};var ax=Math.round(p.x),ay=Math.round(p.y),bx=Math.round(q.x),by=Math.round(q.y),
      R=sm?{range:0,blocked:false,hindranceDrm:0,temB:0,dataReady:true}:losCheckLOSGlobal(ax,ay,bx,by,S_LOS.orchardSeason,S_LOS.grainSeason,{floorA:la,floorB:lb,roofA:la%1!==0,roofB:lb%1!==0,soloFl:true});if(!R||R.error)return;ibWB(R);bpOwn(R,ax,ay,bx,by);
      if(Bb){var w=ibOf(eb)?ibWall(eb,{x:ax,y:ay},{x:bx,y:by},R):null;R.temB=w?w.t:0;}R.pA={x:ax,y:ay};R.pB={x:bx,y:by};var v=function(r){return (r.blocked?1000:0)+(r.hindranceDrm||0)*10+(+r.temB||0);};if(!best||v(R)<v(best))best=R;});});}finally{BPA=s[0];BPB=s[1];IBP=s[2];}return best;}
/* ヘクス h の sd の側の部隊で、Bypass でない物がいるか。いなければ Bypass の物だけ返す */
function blSd(h,sd){var A=nmSideList(sd).filter(function(e){return e&&!e.off&&!e.rd&&String(e.boardId)===String(h.bd)&&e.col===h.col&&e.row===h.row&&(blOn(e)||(window.MF_FL?MF_FL.of(e):0)===(h.lv||0));}),B=A.filter(blOn);return {n:A.length-B.length,B:B};}
/* Heat of Battle(A15.1): 部隊 x から敵のヘクス e が見えるか。Bypass が関わらなければ null */
function blHob(x,e){var h=x.lk.h,me=nmSideList(x.lk.sd).filter(function(z){return z&&z.grp===x.lk.g;})[0]||null,F=blSd(e,lkOpp(x.lk.sd)),mb=blOn(me);if(!mb&&!F.B.length)return null;var L=F.B.map(function(z){return bL(h,e,me,z);});if(F.n)L.push(mb?bL(h,e,me,null):losCheckLOSGlobal(losColRowToGlobalCanon(h.bd,h.col,h.row).x,losColRowToGlobalCanon(h.bd,h.col,h.row).y,losColRowToGlobalCanon(e.bd,e.col,e.row).x,losColRowToGlobalCanon(e.bd,e.col,e.row).y,S_LOS.orchardSeason,S_LOS.grainSeason));L=L.filter(Boolean);return L.filter(function(r){return !r.error&&!r.blocked&&(r.hindranceDrm||0)<6;})[0]||L[0]||null;}
/* 射撃班のほかのヘクスから、Bypass 中の目標へ */
function blFg(e,fA){if(!BPB||!blOn(BPB))return null;var a=e.boardId!=null?{bd:String(e.boardId),col:e.col,row:e.row}:hexOfPx({x:e.x,y:e.y});if(!a)return null;return bL({bd:a.bd,col:a.col,row:a.row,lv:fA||0},{bd:String(BPB.boardId),col:BPB.col,row:BPB.row,lv:0},null,BPB);}
/* 敵の LOS の線: 経路のヘクス c と敵 eh */
function blLn(c,eh){var M=null;try{M=MF_MVA();}catch(x){}var me=c&&M?blAt(M.eh,c):null;return me||blOn(eh)?bL({bd:String(c.boardId),col:c.col,row:c.row,lv:+c.floor||0},{bd:String(eh.boardId),col:eh.col,row:eh.row,lv:window.MF_FL?MF_FL.of(eh):0},me,blOn(eh)?eh:null):null;}
/* 見える範囲: 起点に置ける Bypass 中の車両 */
function blSrc(b,c,r){return rdAll().filter(function(e){return e&&e.veh&&bpOf(e)&&!e.off&&rdHere(e,{boardId:String(b),col:c,row:r});});}
function blVw(V,e,h){if(!V.fin||!blOn(e))return h;var k=e.veh+'|'+(e.vid||'')+'|'+(e.grp||'')+'|'+JSON.stringify(e.st.bp||e.st.ib);V.bx=V.bx||{};if(V.bx[k]!==undefined)return V.bx[k]||h;var q=bL({bd:V.b,col:V.c,row:V.r},{bd:String(e.boardId),col:e.col,row:e.row},V.e||null,e),o=null;if(q){var sn=0;try{sn=scenSnowHind(q.range)||0;}catch(x){}var hd=(q.hindranceDrm||0)+sn;o={b:h&&h.b||String(e.boardId),c:e.col,r:e.row,x:q.pB?q.pB.x:h.x,y:q.pB?q.pB.y:h.y,rg:q.range,tem:q.temB,hd:hd,v:h&&h.v==='self'?'self':q.blocked||hd>=6?'x':hd>0?'h':'o',bp:1};}V.bx[k]=o;return o||h;}
window.mfVwSrc=function(i){var V=MF_VWG();if(V)MF_VWS(V.b,V.c,V.r,i);};
function blVwBar(V){var L=blSrc(V.b,V.c,V.r);if(!L.length)return '';var b=function(on,t,i){return '<button onclick="mfVwSrc('+i+')" style="cursor:pointer;font:inherit;font-size:11px;padding:3px 8px;border-radius:6px;color:#d6e4ef;background:'+(on?'#16304a':'#0c1b28')+';border:1px solid '+(on?'#ffd24a':'#213c52')+'">'+t+'</button>';};return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:6px 8px 0;font-size:11px;color:#8fa6b8">起点 '+b(!V.e,'ヘクスの中心',0)+L.map(function(e,i){return b(V.e===e,esc((nmAfv(e.veh)||{}).lbl||'車両')+'(Bypass)',i+1);}).join('')+'</div>';}
window.MF_BL={los:bL,on:blOn,at:blAt,hob:blHob,fg:blFg,ln:blLn,src:blSrc,vw:blVw,bar:blVwBar,px:function(e){return bpPx(e,bpOf(e));},own:function(h,sd){return blSd(h,sd);}};
