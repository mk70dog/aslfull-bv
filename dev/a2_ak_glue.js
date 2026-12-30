/* ---------- v622(sample-ui87): 残骸への攻撃(D10.1)と、ATT で当たった装甲車両(C1.55・C3.332) ----------
   残骸を目標にする間だけ、攻撃側の相手の側に st.wk={k,i} の車両(CE・放棄・走行不能)を置く。判定を閉じる・A→B が変わると消える。炎上だけが残る。 */
var AKG=null;
function akList(h){if(!h)return [];var k=mnK({boardId:String(h.bd),col:h.col,row:h.row});return wkRs(k).map(function(r,i){return {r:r,i:i,k:k};}).filter(function(x){return x.r.v&&!x.r.fi;});}
function akGh(){return rdAll().filter(function(e){return e&&e.st&&e.st.wk;});}
function akClr(){var n=0;['f','e'].forEach(function(s){var L=nmSideList(s);for(var i=L.length-1;i>=0;i--)if(L[i]&&L[i].st&&L[i].st.wk){L.splice(i,1);n++;}});AKG=null;if(n)rdSave();return n;}
/* 目標のところのボタン */
function akBtns(h){if(window.MF_ON&&MF_ON.tgtOpp&&MF_ON.tgtOpp())return '';var L=akList(h),on=akGh()[0];if(!L.length)return '';return '<div class="ijRow">'+L.map(function(x){var a=on&&on.st.wk.k===x.k&&on.st.wk.i===x.i;return '<button class="ijTerr'+(a?' on':'')+'" onclick="event.stopPropagation();mfAkTg(\''+x.k+'\','+x.i+')">残骸 '+esc(rdV({veh:x.r.v}).lbl||x.r.v)+' を目標に'+(a?'(選択中)':'する')+'</button>';}).join('')+'</div>';}
window.mfAkTg=function(k,i){var on=akGh()[0],same=on&&on.st.wk.k===k&&on.st.wk.i===i;akClr();if(!same){var T=rfB(),r=wkRs(k)[i],p=k.split(':');if(!T||!r||r.fi)return;var e={boardId:p[0],col:+p[1],row:+p[2],veh:r.v,gun:null,grp:null,facing:r.f||0,tca:r.f||0,ce:true,vid:'wk'+Date.now().toString(36),st:{aband:1,imm:1,wk:{k:k,i:i}}};if(r.b)e.st.bp={e:r.b.e,v:r.b.v};nmSideList(T.sd).push(e);AKG={ab:abKey()};btToast('残骸を目標にした(D10.1)。元の車両として撃つ。変わるのは炎上した時だけ');}
  IJ.terrOnly=false;IJ.sh=null;IJ.tv=same?null:wkRs(k)[i].v;IJ.ammo=null;IJ.gtt=null;IJ.gx={};IJ.gReset=true;IJ.faceMan=null;IJ.vmgSel=null;IJ.prepFor=null;IJ.prepKey=null;IJ.dirty=true;try{Draw();}catch(z){}draw();};
/* 結果: 炎上だけを残骸に入れる */
function akHit(V,burn){var w=V.st.wk,L=wkRs(w.k),nm=rdV(V).lbl||V.veh;akClr();if(burn&&L[w.i]&&!L[w.i].fi){try{nmBkSnap('残骸が炎上');}catch(e){}var last=L[L.length-1],o=last.fi;MF_WKB(w.k);if(last!==L[w.i]){if(o)last.fi=o;else delete last.fi;L[w.i].fi=1;}rdSave();}mfIjClose();try{Draw();}catch(e){}btToast(nm+' の残骸: '+(burn?'炎上した(B25.14)':'変わらない(もう残骸)'));}
(function(){var g=function(n,b){var o=window[n];if(!o)return;window[n]=function(id,k){var V=akGh().filter(function(e){return e.vid===id;})[0];if(V){akHit(V,b(k));return;}return o.apply(this,arguments);};};g('mfRfV',function(k){return /BURN/i.test(k);});g('mfCvSh',function(){return false;});
  var D0=window.Draw;window.Draw=Draw=function(){try{if(akGh().length&&!(AKG&&IJ.open&&abKey()===AKG.ab))akClr();}catch(e){}return D0.apply(this,arguments);};
  })();
/* 動いている車両への TH の修正(Case J)。ITT・ATT で同じヘクスにいる車両 */
function atMv(V){return rfMovV({h:{bd:String(V.boardId),col:V.col,row:V.row},sd:rdSd(V)})===V||rfMot(V)?Math.max(2,IJ.vmove||0):0;}
/* ATT で当たった装甲車両: C1.55。命中部位は TH の DR(C3.9) */
function atAfv(O,g){var T=rfB();if(!T||T.h.lv||!(O.ci>=0)||rfMovI(T))return '';var mv=rfMovV(T),op=cvOpp(T.sd),h='',tur=MF_HDL(g),n=0;lkVehs(T.h,T.sd).forEach(function(V){var v=rdV(V),nm=esc(v.lbl||V.veh);if(v.unarmored||v.ot&&O.air||mv&&V!==mv)return;n++;var hv=O.hit?O.hit('v',V):null;if(hv&&!hv.ok){h+=it('車両 '+nm+': 外れ','同じ命中の DR で '+hv.t,'','');return;}
    var L=cvAf(v),mx=Math.max.apply(null,L),mn=Math.min.apply(null,L),a=(mx<=4?-1:0)+(mn>=8?1:0)+(v.ot?-1:0),t=O.drm('v',V)+(O.air?cvCeV(V)?-1:1:0),d=t+a,m=O.raw+d,e=ASLFULL_OBA_AFVEFF(cvLook(m,O.ci),m,O.ci,tur?1:2,tur?2:1),K={BURN:'BURN',KILL:'ELIM',HIT:tur?'SHOCK':'IMMOB'}[e.k]||'NONE',wk=V.st&&V.st.wk;
    h+=it('車両 '+nm+(wk?'(残骸)':'')+': '+(wk&&K!=='NONE'&&K!=='BURN'?'変わらない(もう残骸)':{BURN:'炎上する残骸',ELIM:'撃破(乗っている部隊は生存の DR)',IMMOB:'走行不能(車体)',SHOCK:'ショック(砲塔)'}[K]||'効果なし'),'C1.55 '+(hv?hv.t+'。':'')+'DR '+O.raw+(d?sg(d)+'='+m:'')+'　TEM など '+(t?sg(t):'0')+(mx<=4?'・AF 全部 4 以下 −1':'')+(mn>=8?'・AF 全部 8 以上 +1':'')+(v.ot?'・OT −1':''),K!=='NONE'&&(!wk||K==='BURN')?cvVBtn(V,K,op):'','ij2W');});
  var mk=0;try{mk=ASLFULL_OBA_AFVCOL(O.ci).maxKia;}catch(e){}if(mk&&n>mk)h+='<div class="rmNote">この列で撃破できる車両は '+mk+' 台まで。どれかは無作為に選ぶ(A7.308・C1.55)</div>';
  return h?'<div class="ij2Hd"><b>装甲のある車両</b><small>ATT の命中は IFT で(C1.55・C3.332)</small></div>'+h:'';}
/* VTT の TK の結果を地図に入れる(C7.4〜C7.7) */
function tkPutRow(){var lw=isLw(),G=lw?S.latw:S.gun,ir=G.ift_result;if(!ir||!ir.afv||!(lw?G.tgtType==='vehicle':G.tgtType==='ve'))return '';var g=wlTg(),V=g&&g.e&&g.e.veh&&g.e.veh===(lw?G.tgtVehId:G.tgtVehId)?g.e:null,rs=ir.afv.result,k=null;if(!V||ir.mfPut)return V&&ir.mfPut?it('✓ 地図に入れた','',''):'';
  if(rs==='POSSIBLE_SHOCK'){var n=S.gun.ntc||{},o=NTC_TARGET_OPTIONS.find(function(x){return x.key===n.nat;});if(!o||!n.rd||!n.wd||n.rd+n.wd<=ntcOptMor(o))return '';rs='SHOCK';}
  var burn=/炎上|Burning/i.test(ir.afv.note||''),wk=V.st&&V.st.wk;k={KIA:burn?'BURN':'ELIM',SHOCK:'SHOCK',IMMOBILIZATION:'IMMOB',STUN:'STUN'}[rs];if(!k)return '';var t={BURN:'炎上する残骸(C7.6)',ELIM:'撃破(残骸)',SHOCK:'ショック(C7.42)',IMMOB:'走行不能(C7.5)',STUN:'スタン(D5.34)'}[k],nm=esc(rdV(V).lbl||V.veh);if(wk&&k!=='BURN')return it(nm+' の残骸: 変わらない','もう残骸(D10.1)','');
  return it(nm+(wk?' の残骸':'')+': '+t,k==='ELIM'?'乗っている部隊は生存の DR(D5.6)':'',cvOpp(rdSd(V))?'相手が地図に入れる':'<button class="rmB on" style="width:auto" onclick="event.stopPropagation();mfTkPut(\''+rdId(V)+'\',\''+k+'\')">地図に入れる →</button>','ij2W');}
window.mfTkPut=function(id,k){var G=isLw()?S.latw:S.gun;if(G.ift_result)G.ift_result.mfPut=1;if(k==='SHOCK')mfCvSh(id);else if(k==='STUN')mfShCr(id,'stun');else mfRfV(id,k);};
/* 目標の面(D3.2): 地図のカウンターの VCA・TCA から。角度は atan2 の度(右 0・時計回り) */
function fcEnt(b,tv){var L=rdAll().filter(function(e){return e&&e.veh===tv&&!e.off&&e.facing!=null&&rdHere(e,{boardId:String(b.bd),col:b.col,row:b.row})&&!bpOf(e);});if(!L.length)return null;var e=L.filter(function(x){return x.st&&x.st.wk;})[0]||L.filter(wlMov)[0]||L[0],r=(losBoardRotById(e.boardId)||0)-60;return {e:e,v:e.facing*60+r,t:(e.tca!=null?e.tca:e.facing)*60+r};}
window.MF_AK={end:function(){if(akGh().length){akClr();Draw();}},list:akList,gh:akGh,btns:akBtns,att:atAfv};
