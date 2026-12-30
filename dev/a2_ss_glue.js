/* ---------- v624 sample-ui89: SSR の残り(部隊の能力・道路・長屋・ATMM・ソ連軍の PF・BV3 の SAN) ----------
   MF_SSQ(国, ラベル, ヘクス, ユニット) → {fan,st,lax,ae,elr}。部隊のデータには書かない(場所で変わるため。u.fanS=SSR から)。 */
function ssId(){try{return S.scen&&S.scen.sel||'';}catch(e){return '';}}
var SSB={};
/* 撃つ側の国(A のヘクスの部隊) */
function ssShN(){try{var h=hexOfPx(S_LOS.pxA),t=h&&grpStack(h);return t?t.nat:'';}catch(e){return '';}}
function ssIn(b,n,h){if(!h||String(h.bd!=null?h.bd:h.boardId)!==b)return false;var k=b+n;if(!SSB[k]||SSB[k].v!==(window.SSTV||'')){var c=losHexNameToColRow(n),s=null;if(!LOS_BOARD_DATA[b])return false;try{s=ASLFULL_BLDG_SET({boardId:b,col:c.col,row:c.row,id:b+':'+c.col+':'+c.row});}catch(e){}if(!s)return false;SSB[k]={v:window.SSTV||'',k:s.keys};}return !!SSB[k].k[b+':'+h.col+':'+h.row];}
window.MF_SSQ=function(n,l,h,x){var id=ssId(),r={fan:false,st:false,lax:false,ae:false,elr:null},P=/\[P\]/.test(l||''),E=/^(8-3-8|3-3-8)/.test(l||''),una=x&&(x.kind==='una'||x.una);if(!id||una)return r;l=l||'';
  if(id==='BV2'){if(n==='SOV')r.fan=r.st=true;if(n==='GER')r.lax=true;}
  else if(id==='BV3'){if(n==='SOV'&&P){r.st=true;r.elr=5;}}
  else if(id==='BV4'){if(n==='GER'&&E)r.elr=5;}
  else if(id==='BV126'){if(n==='GER'&&E){r.elr=5;r.ae=true;}}
  else if(id==='BV133'){if(n==='SOV'&&/^(6-2-8|3-2-8)/.test(l))r.ae=true;}
  else if(id==='BV135'){if(n==='GER'&&E){r.elr=5;r.ae=true;}if(n==='GER'&&/^2-3-7/.test(l))r.fan=r.st=true;}
  else if(id==='ASLB'||id==='ASLC'){if(n==='SOV'&&ssIn('1','X3',h))r.fan=true;}
  else if(id==='ASLH'){if(n==='GER')r.st=true;if(n==='SOV')r.lax=true;}
  /* いつも Stealthy(A11.17): 英雄・パルチザン・芬蘭軍のエリート/1st Line。未熟兵は Lax(A11.18) */
  var gr=null;try{gr=x&&x.kind!=='smc'?itemGreenClass({nat:n,label:l}):null;}catch(e){}
  if(gr==='C')r.lax=true;else if(gr)r.gr=true;if(!r.lax&&(P||x&&(x.hero||x.hro)||/^1-4-9/.test(l)||n==='FIN'&&!gr))r.st=true;if(r.lax)r.st=false;return r;};
function ssU(x){var k=x&&x.lk&&x.lk.h||CCG&&CCG.lk&&CCG.lk.h||null;return MF_SSQ(x.nat,x.lbl,k,x);}
/* 判定の画面のユニットに付ける(lkUnits) */
window.MF_SSU=function(u,h){var q=MF_SSQ(u.nat,u.lbl,h,u);if(q.fan&&!u.fan){u.fan=true;u.fanS=true;}if(q.elr!=null)u.elrS=q.elr;return u;};
window.MF_SSAMB=function(L){var g=L.filter(function(x){return !x.gone&&!x.brk;}),st=false,lx=false,ld=g.some(function(x){return x.kind==='smc'&&!x.una&&!isHr(x)&&x.lbl!=='1-4-9';});g.forEach(function(x){var q=ssU(x);if(q.st)st=true;if(q.lax||q.gr&&!ld)lx=true;});return {st:st,lax:lx};};
window.MF_SSAE=function(A){return (A||[]).some(function(x){return x.kind!=='smc'&&ssU(x).ae;});};
window.MF_SSELR=function(G){var o={};(G&&G.units||[]).forEach(function(x){if(x.elrS!=null&&x.elrS!==G.elr)o[x.lbl.replace(/\[.*$/,'')+' は '+x.elrS]=1;});var k=Object.keys(o);return k.length?'。SSR: '+k.join('・'):'';};
/* 道路(BV8 SSR2・BV125 SSR3) */
window.MF_SSRD=function(mc){var id=ssId();if(!mc||mc.cost==null)return mc;if(id==='BV8')return Object.assign({},mc,{cost:mc.cost*2});if(id==='BV125'&&mc.cost<1)return Object.assign({},mc,{cost:1});return mc;};
(function(){var o=window.scenRouteRule;if(typeof o!=='function')return;window.scenRouteRule=function(){var r=o.apply(this,arguments),id=ssId();return id==='BV8'||id==='BV125'?Object.assign({},r,{noRoadBonus:true}):r;};})();
/* 長屋(B23.71): 黒い仕切りの辺を越える移動。地上は 3 MF(1=建物の外を回る・2=入る)、上の階からは屋上どうしだけ。BV2 の ZOB はどの階でも 3 MF で直接(SSR4) */
function ssBar(a,b){if(!a||!b||String(a.boardId)!==String(b.boardId))return false;var d=LOS_BOARD_DATA[a.boardId];if(!d)return false;var p=losHexCenterPx(a.col,a.row),q=losHexCenterPx(b.col,b.row),x=(p.x+q.x)/2,y=(p.y+q.y)/2,n=0;if(Math.hypot(p.x-q.x,p.y-q.y)>80)return false;for(var i=-12;i<=12;i++)for(var j=-12;j<=12;j++){var u=Math.round(x+i),v=Math.round(y+j);if(u>=0&&v>=0&&u<d.gridW&&v<d.gridH&&d.terrain[u*d.gridH+v]===77)n++;}
  if(n<12)return false;var t=function(h){var i=losHexTerrainInfoGlobal({boardId:String(h.boardId),col:h.col,row:h.row,id:h.boardId+':'+h.col+':'+h.row});return i?i.name:'';},A=t(a),B=t(b);if(/Rubble/.test(A)&&/Rubble/.test(B))return false;return /Building|Multiple|Rubble/.test(A)&&/Building|Multiple|Rubble/.test(B);}
window.MF_SSBAR=ssBar;
function ssZob(){var M=null;try{M=MF_MVA();}catch(e){}if(ssId()!=='BV2'||!M||M.veh)return false;var e=M.eh;try{return nmSuSide('SOV')===(M.sd||rdSd(e));}catch(z){return false;}}
(function(){var o=window.ASLFULL_ROUTE_MF;window.ASLFULL_ROUTE_MF=function(last,bd,c,r,info,mc){var x=o?o.apply(this,arguments):null;if(x||!last||!mc||mc.cost==null)return x;try{if(!last.ib&&ssBar(last,{boardId:bd,col:c,row:r})){var f=+last.floor||0;if(f%1)return null;var bl=/Rubble/.test(info&&info.name||'')?mc.cost:2;return {cost:bl+1,unknown:false,ssBar:1};}}catch(e){}return x;};
  var g=window.ASLFULL_ROUTE_FLOOR_OK;window.ASLFULL_ROUTE_FLOOR_OK=function(last,tgt,fl){var e=g?g.apply(this,arguments):null;try{if(!ssBar(last,tgt))return e;var mx=+ASLFULL_UPPER_MAXFLOOR({boardId:String(tgt.boardId),col:tgt.col,row:tgt.row,id:tgt.boardId+':'+tgt.col+':'+tgt.row})||0;if(losHexElevAt(last.boardId,last.col,last.row)!==losHexElevAt(tgt.boardId,tgt.col,tgt.row))return e||'標高の違う建物ヘクスへは、上の階から直接動けません(B23.72)';if(fl%1)return mx+0.5===fl?null:'高さの違う屋上へは直接動けません(B23.8)';if(ssZob())return mx>=fl?null:'隣の長屋にはその階がありません';return '長屋の仕切り(黒い線)の向こうへは、地上か屋上からだけ動けます(B23.71)';}catch(x){return e;}};})();
/* ATMM(C13.7): 1944 年以降の独軍、BV123 の芬蘭軍(SSR5、−2 だけ)。攻撃 1 回ごとに dr */
function ssAtNat(){if(ssId()==='BV123')return 'FIN';var y=0;try{y=+String(curScen().dt).slice(0,4);}catch(e){return 'GER';}return y>=1944?'GER':'';}
function ssAtKey(A){return A.map(function(x){return x.pid;}).join('+')+'|'+((CCG.log||[]).length)+'|'+(CCG.sq?CCG.sq.turn:'');}
function ssAt(A,un){var n=ssAtNat(),r={ok:false,drm:0,mod:0,p:[]};if(!n||!A||!A.length||!CCG)return r;var B=A.filter(function(x){return x.nat===n&&!x.brk&&!x.una;});if(!B.length)return r;var m=B.filter(function(x){return x.kind!=='smc';})[0]||B[0],a=CCG.atm,hit=a&&a.k===ssAtKey(A);if(m.pin&&!hit)return r;
  r.ok=true;r.u=m;if(m.kind==='smc'){r.mod+=2;r.p.push('指揮官・英雄だけ +2');}else if(sqHs(m)||m.kind==='crew'||/乗員|操作班/.test(m.lbl)){r.mod+=1;r.p.push('HS・乗員 +1');}if(m.cx){r.mod+=1;r.p.push('CX +1');}if(un){r.mod+=1;r.p.push('装甲なし +1');}
  if(hit){r.dr=a.dr;r.pin=a.dr===6;r.go=!r.pin&&a.dr+r.mod<=3;if(r.go)r.drm=n==='FIN'?-2:-3;}r.n=n;return r;}
window.mfSsAt=function(w,v){var A=w==='sq'?(sqCv()||{}).A:ccvCtx().att,un=w==='sq'?(sqCv()||{D:{}}).D.unarm:!!CCG.vs.unarm,q=ssAt(A,un);if(!q.ok||q.dr)return;v=v||1+Math.floor(Math.random()*6);CCG.atm={k:ssAtKey(A),dr:v};if(v===6)q.u.pin=true;CCG.vres=null;ryDraw();};
function ssAtRow(w,A,un){var q=ssAt(A,un);if(!q.ok)return '';var s=q.dr?(q.pin?'原 dr 6: '+q.u.lbl+' は PIN(CCV −1)':q.go?'置ける位置にいる: DRM '+sg(q.drm):'置ける位置にいない。ふつうに攻撃'):'使うなら dr を 1 回。修正後 3 以下で DRM '+(q.n==='FIN'?'−2(BV123 SSR5)':'−3')+'、原 6 は PIN'+(q.p.length?'。'+q.p.join('・'):'');
  return it('ATMM(C13.7)'+(q.dr?' <b style="color:'+(q.go?'#5fd08a':q.pin?'#ff6a5a':'#9aa3ad')+'">dr '+q.dr+(q.mod?' +'+q.mod+' = '+(q.dr+q.mod):'')+'</b>':''),esc(s),q.dr?'':[1,2,3,4,5,6].map(function(v){return bt(false,String(v),"mfSsAt('"+w+"',"+v+")",'min-width:34px');}).join('')+bt(false,'🎲',"mfSsAt('"+w+"',0)"));}
/* ソ連軍の PF(BV134 SSR4): PF チェックは分隊 2・HS/乗員 1 以下、TH +2(A21.12)、シナリオで 4 発 */
function ssPfOn(){try{return ssId()==='BV134'&&IJ.sh&&IJ.sh.k==='latw'&&/^pf/.test(IJ.sh.id)&&ssShN()==='SOV';}catch(e){return false;}}
function ssPfT(){if(!S.pfSov||S.pfSov.sc!==ssId())S.pfSov={sc:ssId(),used:0};return S.pfSov;}
function ssPfSw(f){if(!ssPfOn())return f();var o=S.pfTracker,z=ssPfT(),di=S.latw.dateIdx,c=di>=6?2:di>=4?1.5:1;S.pfTracker={scen:ssId(),germanSquads:4/c+1e-9,used:z.used};try{return f();}finally{z.used=S.pfTracker.used;S.pfTracker=o;}}
window.MF_SSPF=function(){if(ssPfOn())S.latw.drm.captured=true;};
window.MF_SSPFN=function(){if(!ssPfOn())return '';var n=4-ssPfT().used;return '<div class="rmNote" style="color:'+(n>0?'#ffdd88':'#ff8a70')+'">BV134 SSR4: 分隊は 2 以下・HS/乗員は 1 以下で撃てる。TH に +2。ソ連軍の残り <b>'+Math.max(0,n)+'</b> / 4 発</div>';};
['LATW_JUDGE_TH','LATW_PAGE'].forEach(function(k){var o=window[k];if(typeof o==='function')window[k]=function(){var t=this,a=arguments;return ssPfSw(function(){return o.apply(t,a);});};});
window.MF_SSPFL=function(ld,dr,drm){if(!ssPfOn())return null;var hs=ld.pfUnit==='hs'?1:0;return dr+drm-hs<=(hs?1:2);};
/* BV3 SSR6: 独軍が盤 20 に入るまで、ソ連軍は狙撃兵なし */
window.MF_SSSAN=function(){return ssId()==='BV3'&&S.ssr20!=='BV3';};
(function(){var o=window.Draw;window.Draw=function(){try{if(ssId()==='BV3'){var L=nmSideList(nmSuSide('GER'));if(S.ssr20!=='BV3'){if(L.some(function(e){return String(e.boardId)==='20'&&(e.grp||e.veh||e.gun);})){S.ssr20='BV3';setTimeout(function(){try{btToast('BV3 SSR6: 独軍が盤面 20 に入った。ソ連軍の SAN 6 が使える');}catch(e){}},300);}}else if(!rdAll().length)S.ssr20='';}}catch(e){}return o.apply(this,arguments);};})();
window.MF_SST={mor:function(x){return mgMor(x);},elr:function(x){return mgElrOf(x);},amb:function(s){return ccAmbSide(s);}}; /* 試験用 */
