import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ac_glue.js')+"function ccDraw(){var G=CCG;")
# TEM(3 つのタブに共通)
rep("  return {range:r.range,tem:temVal,temId:temId,elev:elevVal,","  try{if(temVal===0&&r.range>0&&window.MF_ACV&&MF_ACV()){temVal=1;temId='afv_cover';}}catch(e){} /* v610: D9.3 */\n  return {range:r.range,tem:temVal,temId:temId,elev:elevVal,")
rep('{id:"afv_cover",lbl:"AFV同居",v:1},','{id:"afv_cover",lbl:"AFV・残骸と同じ所",v:1},')
rep('''  {id:"grain_orchard",lbl:"麦畑/果樹園/繁み",v:0},
  {id:"wall",lbl:"壁(ヘクス辺)",v:2},{id:"rubble_w",lbl:"瓦礫(木造)",v:2},{id:"rubble_s",lbl:"瓦礫(石造)",v:3},{id:"foxhole",lbl:"たこつぼ・塹壕",v:2},{id:"shellhole",lbl:"砲弾孔",v:1},{id:"misc1",lbl:"墓地・Crag・Debris",v:1} /* ASLFULL v008 */
];

var LOS_OBS=[''','''  {id:"grain_orchard",lbl:"麦畑/果樹園/繁み",v:0},{id:"afv_cover",lbl:"AFV・残骸と同じ所",v:1}, /* v610: D9.3 */
  {id:"wall",lbl:"壁(ヘクス辺)",v:2},{id:"rubble_w",lbl:"瓦礫(木造)",v:2},{id:"rubble_s",lbl:"瓦礫(石造)",v:3},{id:"foxhole",lbl:"たこつぼ・塹壕",v:2},{id:"shellhole",lbl:"砲弾孔",v:1},{id:"misc1",lbl:"墓地・Crag・Debris",v:1} /* ASLFULL v008 */
];

var LOS_OBS=[''')
# 車両を狙う時は車両に TEM +1 を入れない
rep("    try{losAutoApplyToAllTabs();}catch(e){}\n    applyGx();\n    try{caAuto(sh);}catch(e){}","    try{losAutoApplyToAllTabs();}catch(e){}\n    if(tt==='ve'&&S.gun.drm.temId==='afv_cover'){S.gun.drm.tem=0;S.gun.drm.temId='open';}\n    applyGx();\n    try{caAuto(sh);}catch(e){}")
rep("    try{losAutoApplyToAllTabs();}catch(e){}\n    applyLx();","    try{losAutoApplyToAllTabs();}catch(e){}\n    if(lt==='vehicle'&&S.latw.drm.temId==='afv_cover'){S.latw.drm.tem=0;S.latw.drm.temId='open';}\n    applyLx();")
rep("  F.mfWr=wxWr(sa);F.mfTb=","  if(!X.tem&&F.temId==='afv_cover'&&(X.snap||X.tgtCrewCE)){F.tem=0;F.temId='open';} /* v610: Snap Shot・乗員には D9.3 なし */\n  F.mfWr=wxWr(sa);F.mfTb=")
# DC・OBA
rep("}else{var t=cvTem(h),L=TEM_LIST.filter(function(x){return x.v===t&&/^(open|woods|wood_bld|stone_bld)$/.test(x.id);})[0];D.tem=t;","}else{var t=cvTem(h),_ac=!t&&acCov(h,lkOpp(D.fsd)),L=_ac?{id:'afv_cover'}:TEM_LIST.filter(function(x){return x.v===t&&/^(open|woods|wood_bld|stone_bld)$/.test(x.id);})[0];if(_ac)t=1;D.tem=t;")
rep("function cvHex(h,sd,O){var out='',ci=O.ci,tI=O.tem||0,tV=O.nt!=null?O.nt:tI,","function cvHex(h,sd,O){var out='',ci=O.ci,tI=O.tem||0,tV=O.nt!=null?O.nt:tI,_ac=O.foot&&!tI&&!O.nc&&!O.air&&!O.only&&acCov(h,sd)?(tI=1):0,")
rep("+'　'+sm(d0),cvBtn(r0,ci,cvRc(h,sd,b0)),'ij2W');}","+'　'+sm(d0)+(_ac?'。AFV・残骸と同じ所 +1(D9.3)':''),cvBtn(r0,ci,cvRc(h,sd,b0)),'ij2W');}")
rep("tem:0,nt:0,drm:-3,foot:1,key:D,","tem:0,nt:0,nc:1,drm:-3,foot:1,key:D,",2)
rep("{raw:D.dr2,ci:iftR(30,7).ci,tem:D.stem,nt:D.stem,","{raw:D.dr2,ci:iftR(30,7).ci,tem:D.stem,nt:D.stem,nc:1,")
# 動いた番に撃破された残骸
rep("S_LOS.wreckHexes[kw]=Math.min(3,(S_LOS.wreckHexes[kw]||0)+1);if(window.MF_RD)","S_LOS.wreckHexes[kw]=Math.min(3,(S_LOS.wreckHexes[kw]||0)+1);MF_WKM(eh,kw);if(window.MF_RD)")
rep("    if(a==='burn')MF_WKB(k);","    MF_WKM(eh,k);if(a==='burn')MF_WKB(k);")
rep("if(how==='burn')MF_WKB(kw);","MF_WKM(V,kw);if(how==='burn')MF_WKB(kw);")
rep("if(burn)MF_WKB(k);if(j>=0)","MF_WKM(V.e,k);if(burn)MF_WKB(k);if(j>=0)")
rep("fireWk:S_LOS.fireWk,","fireWk:S_LOS.fireWk,wkMv:S_LOS.wkMv,")
rep("'fireUp','fireWk'],NM_MAP_ARR","'fireUp','fireWk','wkMv'],NM_MAP_ARR")
rep("filter(function(e){return e.veh;}).map(function(e){return [e.boardId,e.col,e.row];})]);}","filter(function(e){return e.veh;}).map(function(e){return [e.boardId,e.col,e.row,(e.st||{}).mv||0];}),(S.turn||{}).phase,(S.turn||{}).cur,(S.turn||{}).half,S_LOS.wkMv]);}")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.609"','var APP_VERSION="ASLFULL-v0.610"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
