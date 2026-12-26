/* ---------- v600(sample-ui65): 危険移動 −2(A4.62)を OBA・DC・地雷に。FFE に入った部隊への攻撃(C1.51)。LF の砲(C10.24) ---------- */
/* 押した部隊(st.hz、PIN でない)の編成 */
function hzG(h,sd){return lkGrps(h,sd).filter(function(e){return e.grp&&!e.rd&&e.st&&e.st.hz&&rdItems(e.grp).some(function(u){return !u.x.pinned;});}).map(function(e){return e.grp;});}
function hzAt(h){return ['f','e'].some(function(s){return hzG(h,s).length>0;});}
/* cvHex の徒歩の行: 押した部隊は別の行に分けて −2。O.only=動いているものだけ(C1.51) */
function hzFoot(h,sd,O,foot,ci,d0,sm,base){var out='',Z=O.only?[]:hzG(h,sd),row=function(U,d,t,rx){var r=cvLook(O.raw+d,ci),b=Object.assign({},base,{cl:'f',v:null},rx);out+=it('徒歩'+t+': '+cvRes(r),cvNm(U)+'　'+sm(d),cvBtn(r,ci,cvRc(h,sd,b)),'ij2W');};
  if(O.only){if(foot.length)row(foot,d0,'(入った部隊)',{g:O.only.grp});return out;}
  Z.forEach(function(g){var U=foot.filter(function(u){return u.lk.g===g;});if(U.length)row(U,d0-2,'・砲を押した部隊(危険移動 −2、A4.62)'+(U.some(function(u){return u.pin;})?'。PIN の部隊は −2 なし':''),{g:g});});
  var R=foot.filter(function(u){return Z.indexOf(u.lk.g)<0;});if(R.length)row(R,d0,'・ほかの部隊',{xg:Z});return out;}
/* ---- FFE に入った・より弱くなった部隊への攻撃(C1.51): 入るたびに新しい DR。FFMO・FFNAM は MPh だけ ---- */
var FEG=null;
function feFind(M){var e=M.eh,o=[];obSl().forEach(function(s,i){var m=s&&s.m;if(!m||!/^FFE/.test(m.st)||!m.pos||!/^(HE|WP)$/.test(m.kind))return;ASLFULL_OBA_HEXES(i).forEach(function(x){if(!x.off&&String(x.bd)===String(e.boardId)&&x.c===e.col&&x.r===e.row)o.push({i:i,k:x.k,wp:m.kind==='WP',s:s,x:x});});});return o;}
function feBar(M,B){if(M.test||M.atk||rdLen()<2)return '';if(M.gp&&M.gp.p||M.chk)return '';return feFind(M).map(function(q){return q.wp?'<div class="mvH">WP の FFE に入った: NMC(C1.51・C1.71)は手で</div>':B('💥 FFE の攻撃を受ける(C1.51)','mfFeOpen('+q.i+','+q.k+')',0,'入るたびに新しい DR。'+esc(q.s.lbl||''));}).join('');}
window.mfFeOpen=function(i,k){var M=MF_MVA();if(!M)return;var k0=[i,k,rdLen(),rdId(M.eh)||M.eh.grp].join(':');if(!FEG||FEG.key!==k0)FEG={i:i,k:k,key:k0,r:0,w:0,mo:null,na:null};RY.open=true;RY.mode='fe';RY.miss=null;ryDraw();};
window.mfFe=function(k,v){if(!FEG)return;if(k==='rst'){FEG.r=0;FEG.w=0;FEG.uk=null;}else if(k==='rw'){FEG.r=ryRoll(0);FEG.w=ryRoll(0);}else FEG[k]=k==='r'||k==='w'?ryRoll(v):v;ryDraw();};
function feHTML(){var G=FEG,M=MF_MVA(),L=ryHead('💥 FFE に入った部隊への攻撃(C1.51)','マルチ判定に戻る'),R='';if(!G||!M)return L+'<div class="rmNote">部隊が移動中ではありません。</div>';var s=obSl()[G.i],m=s&&s.m,x=m&&ASLFULL_OBA_HEXES(G.i)[G.k];if(!m||!x||!/^FFE/.test(m.st))return L+'<div class="rmNote">FFE がありません。</div>';
  var h={bd:String(M.eh.boardId),col:M.eh.col,row:M.eh.row,lv:M.veh||!window.MF_FL?0:MF_FL.of(M.eh)},air=x.terr==='Woods',tem=air?-1:(losTemForTerrain(x.terr)||0),hz=!M.veh&&!!(M.eh.st&&M.eh.st.hz),mph=rdPh()==='mph',op=/Open|Road|Plowed/.test(x.terr||''),asl=!!(M.on&&M.on.asl),na=!M.veh&&mph&&!hz&&(G.na!=null?G.na:!asl),mo=!M.veh&&mph&&!hz&&(G.mo!=null?G.mo:op);
  var f0=ASLFULL_OBA_FPOF(s.cal),per=m.harass?Math.ceil(f0/3):f0,dm=(hz?-2:0)+(na?-1:0)+(mo?-1:0);
  L+=it('動いているもの',cvHx(h),'<b>'+esc(M.veh?rdV(M.eh).lbl||M.eh.veh:nmGrpLbl(M.eh.grp)+' '+(nmGrpText(M.eh.grp)||''))+'</b>');L+=it('弾幕',esc(s.lbl||'')+(m.harass?'・Harassing ÷3(C1.72)':''),'<b>'+per+' FP</b>');L+=it('TEM',esc(x.terr||'')+(air?'(空中炸裂 −1、B13.3)':''),'<b>'+sg(tem)+'</b>');
  if(!M.veh)L+=hz?it('危険移動','砲を押している(A4.62)。FFMO・FFNAM は付かない','<b style="color:#ffd24a">−2</b>'):it('移動の修正','MPh だけ(C1.51)'+(asl?'。Assault Movement なので FFNAM なし':''),bt(mo,'FFMO −1',"mfFe('mo',"+!mo+")")+bt(na,'FFNAM −1',"mfFe('na',"+!na+")"));
  L+='<div class="rmNote">入った部隊だけを攻撃する。地形・ほかの部隊には効かない。FFE:C も攻撃する。同じ FFE の DFPh の攻撃はまた別に受ける(C1.51)。妨害・煙幕は効かない(C1.52)。</div>';
  R+=it('<span style="color:#ff6a5a">赤</span>','',ryD6(G.r,"mfFe('r',"))+it('白','',ryD6(G.w,"mfFe('w',"))+(G.r&&G.w?'':it('','',bt(true,'🎲 2 つ振る',"mfFe('rw',0)")));
  if(G.r&&G.w){var dr=G.r+G.w,ch=dr===2,fp=ch?per*2:per,hv=fp>36?-Math.floor((fp-36)/8):0,fs=nmSuSide(s.nat),O={raw:dr,ci:iftR(fp,7).ci,tem:tem,nt:tem,drm:hv+dm,air:air,ch:ch,ob:1,r:G.r,w:G.w,oba:1,fs:fs,key:G,foot:1,only:M.eh};R+='<div class="ij2Hd"><b>結果: '+fp+' FP の列</b><small>DR '+dr+(ch?'・CH: FP 2 倍・正の TEM は逆向き(C1.53)':'')+(hv?'・36 FP 超 '+sg(hv)+'(C.7)':'')+(dm?'・移動 '+sg(dm):'')+'</small></div>'+(cvHex(h,M.sd,O)||'<div class="rmNote">当たる部隊はいない</div>')+it('','',bt(false,'やり直し',"mfFe('rst',1)"));}
  return '<div class="ij2Cols"><div>'+L+'</div><div>'+R+'</div></div>';}
/* ---- LF(C10.24): 地図の砲が牽引状態なら裏面の値で。返り true=裏面で撃てる ---- */
function lfMap(id){var a=hexOfPx(S_LOS.pxA);if(!a)return null;var L=gnAll().filter(function(e){return e.gun===id&&String(e.boardId)===String(a.bd)&&e.col===a.col&&e.row===a.row&&!e.tow;});if(!L.length)return null;return L.filter(function(e){var t=nmStOf(e);return !t.ti&&!t.nof&&(!t.lim||gnD(e).lf);})[0]||L[0];}
function lfPrep(id){var G=lfMap(id);if(!G)return;var g=gnD(G);if(!g.lf)return;S.gun.lfOn=!!nmStOf(G).lim;S.gun.lfFor=id;}
function lfTx(g){var f=g.lf;return f?f.code+(/L|\*/.test(f.code)?'':'(砲身長 普通)')+'・ROF '+f.rof+'・B'+(f.b||g.b||12)+(f.t?'':'・360° 射界なし(NT)'):'';}
/* 芬蘭軍の LF: 砲データの注に口径まで書いてあるものだけ。20mm の 4 種は口径が書かれていないので入れない */
(function(){var D={g_40itk3539bs_fin:{code:'40L',rof:2,t:true},g_76itk28bs_fin:{code:'76',rof:1,t:false}};GUN_DATA.forEach(function(g){if(D[g.id]&&!g.lf){D[g.id].b=g.b;D[g.id].note='LF ['+D[g.id].code+', '+D[g.id].rof+' ROF]';g.lf=D[g.id];}});})();
window.MF_RFIN=rfIn;
window.MF_LFNOTE=function(id){var G=lfMap(id),g=G&&gnD(G);return G&&nmStOf(G).lim&&g.lf?it('牽引状態のまま撃つ(LF、C10.24)','裏面の値。撃破(To Kill)は表の口径','<b style="color:#ffd24a">'+lfTx(g)+'</b>','ij2W'):'';};
