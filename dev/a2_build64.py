import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()



rep("function ccDraw(){var G=CCG;",R('vs_glue.js')+"function ccDraw(){var G=CCG;")
rep("function rdVBar(M,B){var L=rdVList(M.eh),h='';","function rdVBar(M,B){var L=rdVList(M.eh),h='';if(!M.gk)try{h+=vsBar(M,B);}catch(e){console.log('rf vsBar',e);}")
# 種類
TR="kfz13_ge psw2316_ge ba20_sov ba6_sov ba64b_sov ba20_fin ba6_fin kfz4_ge flaklkw20_ge flaklkw37_ge kfz1_ge kfz120_ge opel6700_ge buessing4500_ge su12_sov gaz4maa_sov zis42aa_sov iag10aa_sov gaz67b_sov gazmm_sov zis5_sov iag6_sov gaz4maa_r_fin tempo_fin lighttruck_fin mediumtruck_fin heavytruck_fin"
AC="psw232_ge psw2342_ge psw222_ge psw222l_ge psw221_ge psw2318_ge psw233_ge psw2341_ge psw2343_ge psw2344_ge l182_fin l182l_fin"
HT="mspws307f_ge"
rep("function losIsWheeledVehicle(vehId){return !!LOS_WHEELED_VEHICLE_IDS[vehId];}","""/* v599: 移動の種類(D1.11〜D1.15、カウンターの MP の印)。'ft' 全装軌・'ht' 半装軌・'ac' 装甲車・'tr' トラック・'mc' オートバイ */
var MF_VTYPM=(function(){var o={},p=function(k,s){s.split(' ').forEach(function(x){o['afv_'+x]=k;});};p('tr','%s');p('ac','%s');p('ht','%s');return o;})();
function MF_VTYP(id){if(String(id||'').indexOf('afv_moto_')===0)return 'mc';if(MF_VTYPM[id])return MF_VTYPM[id];var v=AFV_DATA.filter(function(a){return a.id===id;})[0],t=String(v&&v.vtype||'');return /ht/.test(t)?'ht':/^(tr|atr|AAtr|SPAtr)$/.test(t)?'tr':/^(AC|AC\\/TD|SC)$/.test(t)?'ac':'ft';}
/* B 章の地形表の MP [装甲車, 半装軌, トラック]。全装軌は下の表 */
var MF_VMP={"Open Ground":[3,1,4],"Orchard":[3,1,4],"Brush":[4,2,6],"Grain":[4,1,5],"Shellholes":[5,1,8],"Gully":[7,4,10],"Shallow Stream":[7,4,10],"Path":[3,1,4],"PlowedFields":[3,1,4]};
function losIsWheeledVehicle(vehId){return /^(ac|ht|tr)$/.test(MF_VTYP(vehId));}"""%(TR,AC,HT))
rep("  var table=isWheeled?LOS_MOVE_COST_TABLE_VEHICLE_WHEELED:LOS_MOVE_COST_TABLE_VEHICLE_TRACKED;","  var _c=MF_VTYP(S_LOS.mfVehicleId),_i={ac:0,ht:1,tr:2}[_c],_n=info.name==='Grain'&&!S_LOS.grainSeason?'Open Ground':info.name;if(_i!=null&&MF_VMP[_n])return {cost:MF_VMP[_n][_i],unknown:false};\n  var table=isWheeled?LOS_MOVE_COST_TABLE_VEHICLE_WHEELED:LOS_MOVE_COST_TABLE_VEHICLE_TRACKED;")
rep("LOS_VEHICLE_BOG_TERRAINS={\"Woods\":true,","LOS_VEHICLE_BOG_TERRAINS={\"Stone Rubble\":true,\"Wooden Rubble\":true,\"Graveyard\":true,\"Woods\":true,")
rep('"Shellholes":3,"Gully":5,"Shallow Stream":5,"Graveyard":4,"Path":3\n','"Shellholes":5,"Gully":7,"Shallow Stream":7,"Graveyard":4,"Path":3\n')
# 雪の +1(E3.724)は装輪(装軌のない車両)だけ: 半装軌は入れない(前と同じ)
rep("return !!(isWheeled||S_LOS.snowNonTracked","return !!((isWheeled&&MF_VTYP(S_LOS.mfVehicleId)!=='ht')||S_LOS.snowNonTracked")
for k in ['function vKd(v){','function vKind(v){']: rep(k+"var t=String(v&&v.vtype||'');var tr=/^(tr|atr|AAtr|SPAtr)$/.test(t),wh=tr||/^(AC|AC\\/TD|SC)$/.test(t)||(typeof losIsWheeledVehicle==='function'&&losIsWheeledVehicle(v&&v.id)),ht=/ht/.test(t);",k+"var c=v?MF_VTYP(v.id):'ft',tr=c==='tr',wh=tr||c==='ac',ht=c==='ht';")
# 経路
rep("      if(isVeh&&info&&losBogTerrain(info.name)&&!roadSideType&&","      var _vs=isVeh&&info&&window.MF_VENT?MF_VENT({last:last,bd:rtBoardId,col:col,row:row,name:info.name,road:roadSideType,id:S_LOS.mfVehicleId}):null;if(_vs&&_vs.err){S_LOS.routeError=_vs.err;try{btToast(_vs.err);}catch(e){}return false;} /* v599: 壁・生垣・建物(B9.4) */\n      var isZ=!!(info&&/Rubble|Graveyard/.test(info.name)&&!scenRubbleAsWoods(info.name)); /* v599: MP の半分だけ(B24.4・B18.41) */\n      if(isVeh&&info&&losBogTerrain(info.name)&&!roadSideType&&")
rep("var isBuilding=(info.name!=='Woods'&&!scenRubbleAsWoods(info.name));","var isBuilding=(info.name!=='Woods'&&!isZ&&!scenRubbleAsWoods(info.name));")
rep("woodsAllUsed=(!isBuilding&&(isWheeled||!!S_LOS.mfWoodsAll));","woodsAllUsed=(!isBuilding&&!isZ&&(isWheeled||!!S_LOS.mfWoodsAll));")
rep("var halfCost=mudVeh?(losSelectedVehicle().mp/2):(totalMF/2);\n          if(mudVeh&&!isBuilding)","var halfCost=mudVeh?(losSelectedVehicle().mp/2):(totalMF/2);\n          if(mudVeh&&!isBuilding&&!isZ)")
rep("mc={cost:isVeh?((S_LOS.mfVehicleCE||(","mc={cost:isVeh?((S_LOS.mfVehicleCE||AFV_DATA.some(function(a){return a.id===S_LOS.mfVehicleId&&a.unarmored;})||(")
rep("      if(ssrExtra>0)stepCost+=ssrExtra;","      if(_vs&&_vs.add&&!woodsAllUsed)stepCost+=_vs.add; /* v599: 壁・生垣は COT に足す(B9.4)。林へ全 MP の時は全 MP の中 */\n      if(ssrExtra>0)stepCost+=ssrExtra;")
rep("      if(driftFx)hexes[hexes.length-1].driftCross=true; /* v139 */","      if(_vs){var _hx=hexes[hexes.length-1];if(_vs.side){_hx.vside=_vs.side;_hx.vsAdd=woodsAllUsed?0:_vs.add;}if(_vs.out)_hx.bogOut=_vs.out;} /* v599 */\n      if(driftFx)hexes[hexes.length-1].driftCross=true; /* v139 */")
# 墓地で向きを変えるのは 1MP(D2.11)、ボグ判定は要る
rep("vcaTurnCost=vcaTurnHexspines*(vcaIsBog?2:1);","vcaTurnCost=vcaTurnHexspines*(vcaIsBog&&!/Graveyard/.test(last.terrain)?2:1);")
rep("  var cost=d*(isBog?2:1);","  var cost=d*(isBog&&!/Graveyard/.test(last.terrain)?2:1);")
# ボグ判定(前のヘクスでの判定 → 入ったヘクスでの判定)
rep("  if(n>M.bgLen&&!M.chk&&rh[n-1].bogRequired){M.chk={k:'bog',n:n};M.bgLen=n;","  if(n>M.bgLen&&!M.chk&&rh[n-1].bogOut&&!rh[n-1].bogOutOk){M.chk={k:'bog',n:n,out:rh[n-1].bogOut};M.bgLen=n;setTimeout(function(){try{vBogOpen(M,'chk');var q=MF_VSX.nm(rh[n-1].bogOut);btToast(q[0]+'のでボグ判定('+q[1]+')。失敗すると前のヘクスでボグ');}catch(e){}},0);return;}\n  if(n>M.bgLen&&!M.chk&&rh[n-1].bogRequired){M.chk={k:'bog',n:n};M.bgLen=n;")
rep("btToast('林・建物に入ったのでボグ判定(D8.21)')","btToast('林・建物・瓦礫・墓地なのでボグ判定(D8.21)')")
rep("t=(L&&L.terrain)||'',nat=v.nat;","t=(L&&L.terrain)||'',nat=v.nat,out=!!(M.chk&&M.chk.out);if(out)t='';")
rep("ter:mode==='chk'?vBgKey(L):null","ter:mode==='chk'?(out?'other':vBgKey(L)):null")
rep("if(t==='Wooden Building'||t==='MultipleWooden')return 'half';return 'other';}","if(t==='Wooden Building'||t==='MultipleWooden'||/Rubble|Graveyard/.test(t))return 'half';return 'other';}")
rep("  if(kind==='chk'&&M.chk.k==='bog'){if(R.bog){","  if(kind==='chk'&&M.chk.k==='bog'&&M.chk.out){var rh=(S_LOS.route&&S_LOS.route.hexes)||[],L=rh[rh.length-1],q=MF_VSX.nm(M.chk.out);if(R.bog){var hx=losHexNameFromColRow(L.col,L.row);if(rh.length>1){rh.pop();S_LOS.route.totalCost=rh[rh.length-1].cum;}M.chk=null;mvSync();st.bog=1;delete st.mired;vEndNow(M,true,nm+': '+q[0]+'前にボグ。'+hx+' へは入れず、前のヘクスで止まる('+q[1]+')。この MPh は終わり');return;}\n    L.bogOutOk=1;if(L.bogRequired){M.chk={k:'bog',n:rh.length};Draw();btToast(nm+': ボグしない。続けて、入ったヘクスのボグ判定(D8.2)');setTimeout(function(){try{vBogOpen(M,'chk');}catch(e){}},0);return;}M.chk=null;Draw();btToast(nm+': ボグしない。移動を続けられます');return;}\n  if(kind==='chk'&&M.chk.k==='bog'){if(R.bog){")
rep("'そのほか Bog DR が要るヘクス(川・湿地のそばなど)'","'生垣を越える・小川から上がる・そのほか'")
rep("window.mfVMvStart=function(sd,eh){if(eh&&eh.st&&eh.st.ti)","window.mfVMvStart=function(sd,eh){S_LOS.mfWoodsAll=false;if(eh&&eh.st&&eh.st.ti)")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.598"','var APP_VERSION="ASLFULL-v0.599"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
