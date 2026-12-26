import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('bp_glue.js')+"function ccDraw(){var G=CCG;")
# 移動
rep("M.eh.row=L.row;if(!M.veh&&window.MF_FL)","M.eh.row=L.row;if(M.veh&&window.MF_BP)try{MF_BP.sync(M,L);}catch(e){console.log('rf bpSync',e);}if(!M.veh&&window.MF_FL)")
rep("      var isZ=!!(info&&/Rubble|Graveyard/","      if(isVeh&&last&&last.bp&&window.MF_BP){var _be=MF_BP.step(last,rtBoardId,col,row);if(_be){S_LOS.routeError=_be;try{btToast(_be);}catch(e){}return false;}roadSideType=null;} /* v612: D2.33 */\n      var isZ=!!(info&&/Rubble|Graveyard/")
rep("try{h+=MF_AA.bar(M,B);}catch(e){console.log('rf aaBar',e);}","try{h+=MF_AA.bar(M,B);}catch(e){console.log('rf aaBar',e);}if(window.MF_BP)try{h+=MF_BP.bar(M,B);if(M.vbq)return h;}catch(e){console.log('rf bpBar',e);}")
rep("if(a==='setf'){","if(a==='setf'&&window.MF_BP&&MF_BP.of(eh)){btToast('Bypass 中は向きを変えられません(D2.33)');return;}\n  if(a==='setf'){")
# 絵
rep("if(!eh||!eh.veh)return;var g=null;try{g=losColRowToGlobalCanon(eh.boardId,eh.col,eh.row);}catch(e){}if(!g)return;var d=losCanonicalToDisplay(g.x,g.y,dl),src=vehImg(eh.veh)","if(!eh||!eh.veh)return;var g=null;try{g=window.MF_BP&&MF_BP.of(eh)?MF_BP.mid(eh):losColRowToGlobalCanon(eh.boardId,eh.col,eh.row);}catch(e){}if(!g)return;var d=losCanonicalToDisplay(g.x,g.y,dl),src=vehImg(eh.veh)")
rep("    if(!cell.vcaChange)pts.push(d.x+','+d.y);","    var _bq=cell.bp&&window.MF_BP?MF_BP.rp(cell):null;if(_bq){_bq=losCanonicalToDisplay(_bq.x,_bq.y,dispLayout);pts.push(_bq.x+','+_bq.y);}else if(!cell.vcaChange)pts.push(d.x+','+d.y);")
# 射界・面
rep("function vCaK(eh,bg){","function vCaK(eh,bg){if(window.MF_BP&&MF_BP.of(eh)){var _o=MF_BP.ca(eh,bg,false);return _o?(_o.s?0:_o.k):null;}")
rep("window.mfVCaDir=function(eh,bg,hull){","window.mfVCaDir=function(eh,bg,hull){if(window.MF_BP&&MF_BP.of(eh))return MF_BP.ca(eh,bg,hull);")
rep("function faceNow(){","function faceNow(){var _b=window.MF_BP?MF_BP.face():null;if(_b)return _b;")
rep("f=hexC(fH.bd,fH.col,fH.row);if(!c||!f)return 'front';","f=window.MF_BP&&MF_BP.aPx(fH)||hexC(fH.bd,fH.col,fH.row);if(!c||!f)return 'front';")
rep("var k=IJ.bf?0:o.k;\n  GsetDRM('ca_hex',k);","var k=IJ.bf||o.no||o.s&&S.gun.drm.acq<0?0:o.k;\n  GsetDRM('ca_hex',k);S.gun.drm.ca_bp=!IJ.bf&&o.x?1:0;")
rep("GsetDRM('ca_terrain2x',/Woods|Building|Rubble/.test(t));","GsetDRM('ca_terrain2x',/Woods|Building|Rubble/.test(t)&&!(window.MF_BP&&MF_BP.of(eh)));")
rep("var gCaDrm=g.drm.ca_hex>0?(gCaDrmPer+(g.drm.ca_hex-1)*gCaDrmAdd):0;","var gCaDrm=g.drm.ca_hex>0?(gCaDrmPer+(g.drm.ca_hex-1)*gCaDrmAdd)+(g.drm.ca_bp||0):0;")
rep("  return (gunFgCaBase(gd,key)+(hex-1))*(d.ca_terrain2x?2:1);","  return (gunFgCaBase(gd,key)+(hex-1))*(d.ca_terrain2x?2:1)+(d.ca_bp||0);")
rep("IJ.turnNote='砲塔を目標の方へ '+o.k+' スパイン回しました(CA 変更、D3.12)';}","IJ.turnNote=o.bp?(o.s?'側面の射界で撃つので Case A(D2.321)':'砲塔を目標の面へ回しました(Bypass 中、D2.321)'):'砲塔を目標の方へ '+o.k+' スパイン回しました(CA 変更、D3.12)';}")
rep("function judge2(w){if(shVNo()","function judge2(w){if(window.MF_BP&&MF_BP.no()||shVNo()")
rep("  if(st.range===0&&st.rd){var af0=","  if(st.range===0&&st.rd&&!(window.MF_BP&&MF_BP.at()[1])){var af0=")
# 妨害・DC
rep("  K.forEach(function(k){var p=k.split(':'),P=acPoly(p[0],+p[1],+p[2]);if(!P)return;","  K.forEach(function(k){if(window.MF_BP&&!MF_BP.hin(k,A,B))return;var p=k.split(':'),P=acPoly(p[0],+p[1],+p[2]);if(!P)return;")
rep("byp:!!D.v.byp,","byp:!!(st.bp||D.v.byp),")
# 判定の画面
_t="距離 '+((S_LOS.result&&S_LOS.result.range)!=null?S_LOS.result.range:'?')+'</span></span></div>';"
rep(_t,_t+"if(window.MF_BP)try{L+=MF_BP.row();}catch(e){console.log('rf bpRow',e);}")
rep("var d=DR?DR('v',V):fireDRM(Gv),m=raw+d,","var d=DR?DR('v',V):fireDRM(window.MF_BP&&MF_BP.of(V)?Object.assign({},Gv,{tem:0,temId:'open'}):Gv),m=raw+d,")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.611"','var APP_VERSION="ASLFULL-v0.612"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
