/* ---------- v599(sample-ui64): 車両の移動の種類(D1.11〜D1.15)と、壁・生垣・小川(B9.4・B20.46、B 章の地形表) ----------
   種類はカウンターの MP の後ろの白い印で決まる: 丸=装甲車、長丸=全装軌、小さい丸+長丸=半装軌、丸 2 つ=トラック。装甲車でもトラックの印のものがある(BA-20 など)。2026-12-26 に絵から読み取り */
/* 経路の計算から(rtPushHex)。null か {err} か {add, side, out:'hedge'|'stream'|'gully'} */
function vsBld(n){return /Building|Multiple|Rowhouse/.test(n);}
window.MF_VENT=function(o){var c=MF_VTYP(o.id),v=nmAfv(o.id)||{},n=o.name||'',r={add:0,side:'',out:''},E=function(t){return {err:t};};
  var s=ASLFULL_RB_CROSS(o.last.boardId,o.last.col,o.last.row,o.bd,o.col,o.row)?'':gpSide(o.last,{boardId:o.bd,col:o.col,row:o.row},o.road);
  if(!o.road){
    if(/Graveyard/.test(n)&&c!=='ft'&&c!=='mc')return E('墓地へ道路以外から入れるのは全装軌の車両だけ(B18.41)');
    if(/Rubble/.test(n)&&!scenRubbleAsWoods(n)&&c!=='ft')return E('瓦礫へ入れるのは全装軌の車両だけ(B24.4)');
    if(vsBld(n)){if(c!=='ft')return E('建物へ入れるのは全装軌の車両だけ(B23.41)');if(v.ot||v.unarmored)return E('OT・装甲のない車両は建物へ入れない(B23.41)');}}
  if(s){if(c==='mc')return E('オートバイは'+(s==='Wall'?'壁':'生垣')+'を越えられない(押す時だけ、B9.4)');
    if(s==='Wall'&&c!=='ft')return E('壁を越えられるのは全装軌の車両だけ(B9.4・B 章の地形表)');if(s==='Hedge'&&c==='tr')return E('トラックの移動の車両は生垣を越えられない(B9.4・B 章の地形表)');
    if(S_LOS.mfTowing)return E('牽引中は'+(s==='Wall'?'壁':'生垣')+'を越えられません(C10.1)');
    r.side=s;r.add=c==='ft'?1:c==='ht'?2:3;if(c!=='ft')r.out='hedge';}
  if(!r.out&&!o.road&&c!=='mc'){var p=o.last.terrain||'',dep=/Gully|Stream/,sn=false;try{sn=ASLFULL_SNOW_ON();}catch(e){}if(dep.test(p)&&!dep.test(n)){if(/Stream/.test(p)&&!sn)r.out='stream';else if(c==='tr')r.out='gully';}}
  return r.side||r.out?r:null;};
var VS_OUT={hedge:['生垣を越える','B9.4'],stream:['小川から上がる','B20.46'],gully:['ガリーから上がる(トラック)','D8.2']};
function vsBar(M,B){var rh=(S_LOS.route&&S_LOS.route.hexes)||[],L=rh[rh.length-1],h='';if(!L)return h;if(L.vside)h+='<div class="mvH">'+(L.vside==='Wall'?'壁':'生垣')+'を越えた +'+L.vsAdd+'MP(B9.4)</div>';
  if(M.chk||M.atk||MF_VTYP(M.eh.veh)!=='ft')return h;var wd=losMoveNeighborsColRow(L.col,L.row).some(function(n){var g=losColRowToGlobalCanon(L.boardId,n.col,n.row),i=g&&losHexIdentityAtGlobal(Math.round(g.x),Math.round(g.y));if(!i)return false;var f=losHexTerrainInfoGlobal({boardId:i.boardId,col:i.col,row:i.row,id:i.boardId+':'+i.col+':'+i.row});return f&&(f.name==='Woods'||scenRubbleAsWoods(f.name));});
  if(wd){var a=!!S_LOS.mfWoodsAll,sg1=function(on,l,x){return '<button onclick="event.stopPropagation();mfVsWd('+x+')" class="vSeg'+(on?' vOn':'')+'">'+l+'</button>';};h+='<div class="vRow"><span class="mvH">林に入る(B13.41)</span><div class="vSegs">'+sg1(!a,'MP の半分',0)+sg1(a,'全 MP',1)+'</div></div><div class="mvH">ボグ判定: 半分なら +3、全 MP なら ±0</div>';}return h;}
window.mfVsWd=function(x){S_LOS.mfWoodsAll=!!x;Draw();};
window.MF_VSX={bar:vsBar,nm:function(k){return VS_OUT[k]||['',''];}};
