import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('bl_glue.js')+"function ccDraw(){var G=CCG;")
rep("function ibWall(e,A,B){","function ibWall(e,A,B,RR){")
rep("if(!w)return null;var R=S_LOS.result||{},ex=","if(!w)return null;var R=RR||S_LOS.result||{},ex=")
# 隠蔽
rep("function los(a,b){var p=losColRowToGlobalCanon(a.bd,a.col,a.row),q=losColRowToGlobalCanon(b.bd,b.col,b.row),r=null;","function los(a,b,ea,eb){var p=losColRowToGlobalCanon(a.bd,a.col,a.row),q=losColRowToGlobalCanon(b.bd,b.col,b.row),r=null,z=window.MF_BL&&(ea||eb)?MF_BL.los(a,b,ea,eb):null; /* v616 */")
rep("if(hk(a)===hk(b))return {range:0,hind:0,see:true,tem:0};","if(hk(a)===hk(b))return {range:0,hind:0,see:!(z&&z.blocked),tem:0};")
rep("r=MF_FL.los(a,b);if(!r||r.error||r.dataReady===false)return null;","r=z||MF_FL.los(a,b);if(!r||r.error||r.dataReady===false)return null;")
rep("function eyes(h,sd){var o={go:[],q:[],un:[],d16:false,bad:0},M={};","function eyes(h,sd,me){var o={go:[],q:[],un:[],d16:false,bad:0},M={},ex=byp(me,h);")
rep("/* ヘクス h の、side sd の部隊を見ている敵。","/* v616: ヘクス h で Bypass 中なら、その姿(開豁地の部分にいる、D2.38・A4.34) */\nfunction byp(e,h){return e&&window.MF_BL?MF_BL.at(e,h):null;}\n/* ヘクス h の、side sd の部隊を見ている敵。")
rep("var k=hk(hp(e)),r=M[k]===undefined?(M[k]=los(hp(e),h)):M[k];","var fx=byp(e,hp(e)),k=hk(hp(e))+(fx?'|'+(e.vid||e.grp||'')+JSON.stringify(fx.st.bp||fx.st.ib):''),r=M[k]===undefined?(M[k]=los(hp(e),h,fx,ex)):M[k];")
rep("og:!conT(h)&&/^(Open Ground|Dirt Road|Paved Road|PlowedFields)$/.test(nm(h))&&!r.hind","og:(ex||!conT(h)&&/^(Open Ground|Dirt Road|Paved Road|PlowedFields)$/.test(nm(h)))&&!r.hind")
rep("var E=eyes(h,sd),u=isU(e),t=conT(h),","var E=eyes(h,sd,e),u=isU(e),t=conT(h)&&!byp(e,h),")
rep("if(!E)E=eyes(h,sd);var ct=conT(h),","if(!E)E=eyes(h,sd,e);var ct=conT(h)&&!byp(e,h),")
rep("try{tem=+LOS_TEM_BY_TERRAIN[tn]||0;}catch(z){}var t=ter(h);if(","try{tem=+LOS_TEM_BY_TERRAIN[tn]||0;}catch(z){}var t=ter(h);if(byp(e,h))tem=0;else if(")
# Heat of Battle
rep("try{r=losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason);}catch(q){}if(!r||r.error||r.dataReady===false){er=true;","try{r=window.MF_BL&&MF_BL.hob(x,e)||losCheckLOSGlobal(a.x,a.y,b.x,b.y,S_LOS.orchardSeason,S_LOS.grainSeason);}catch(q){}if(!r||r.error||r.dataReady===false){er=true;")
# 射撃班
rep("fB=window.MF_FL?MF_FL.cur('B'):0;r=losCheckLOSGlobal(e.x,e.y,","fB=window.MF_FL?MF_FL.cur('B'):0;r=window.MF_BL&&MF_BL.fg(e,fA)||losCheckLOSGlobal(e.x,e.y,")
# 敵の LOS の線
rep("if(origin)originPts.push({x:origin.x,y:origin.y,fl:+(originHex.floor||0)});","if(origin)originPts.push({x:origin.x,y:origin.y,fl:+(originHex.floor||0),c:originHex});")
rep("if(origin)originPts.push({x:origin.x,y:origin.y,fl:+(leadHex.floor||0)});","if(origin)originPts.push({x:origin.x,y:origin.y,fl:+(leadHex.floor||0),c:leadHex});")
rep("      if(!target)return;\n      var res=losCheckLOSGlobal(origin.x,origin.y,target.x,target.y,","      if(!target)return;\n      var _bl=null;try{_bl=origin.c&&window.MF_BL&&MF_BL.ln(origin.c,eh);}catch(e){} /* v616: Bypass は CAFP・頂点 */\n      if(_bl&&_bl.pA){origin=Object.assign({},origin,{x:_bl.pA.x,y:_bl.pA.y});target={x:_bl.pB.x,y:_bl.pB.y};}\n      var res=_bl||losCheckLOSGlobal(origin.x,origin.y,target.x,target.y,")
rep("  if(eh.facing==null)return true;\n  var dx=origin.x-target.x","  if(eh.facing==null)return true;\n  if(eh.st&&eh.st.bp&&window.MF_BP)try{return MF_BP.reg(eh,origin)===0;}catch(e){} /* v616: Bypass の VCA(D2.32) */\n  var dx=origin.x-target.x")
# 見える範囲
rep("function vwStart(b,c,r){var g=losColRowToGlobalCanon(b,c,r);if(!g)return;var V=","function vwStart(b,c,r,src){var g=losColRowToGlobalCanon(b,c,r);if(!g)return;var sL=window.MF_BL?MF_BL.src(b,c,r):[],sE=null;if(src==null&&sL.length&&!(S_LOS.friendHexes||[]).concat(S_LOS.enemyHexes||[]).some(function(e){return e&&!e.rd&&!e.off&&sL.indexOf(e)<0&&String(e.boardId)===String(b)&&e.col===c&&e.row===r;}))src=1;if(src)sE=sL[src-1]||null;if(sE)g=MF_BL.px(sE);var V=")
rep("nm:b+losHexNameFromColRow(c,r),H:null,","nm:b+losHexNameFromColRow(c,r),e:sE,src:src,H:null,")
rep("var q=null;try{q=losCheckLOSGlobal(V.x,V.y,h.x,h.y,S_LOS.orchardSeason,S_LOS.grainSeason);}catch(e){}","var q=null;try{q=V.e?MF_BL.los({bd:V.b,col:V.c,row:V.r},{bd:String(h.b),col:h.c,row:h.r},V.e,null):losCheckLOSGlobal(V.x,V.y,h.x,h.y,S_LOS.orchardSeason,S_LOS.grainSeason);}catch(e){}")
rep("forEach(function(e){var h=vwAt(e);if(!h||(h.v!=='o'&&h.v!=='h'))return;","forEach(function(e){var h=vwAt(e);if(h&&window.MF_BL)h=MF_BL.vw(MF_VW,e,h);if(!h||(h.v!=='o'&&h.v!=='h'))return;")
rep("vwStart(v.b,v.c,v.r);","vwStart(v.b,v.c,v.r,v.src);")
rep("h+='<div style=\"display:flex;gap:6px;padding:6px\">'+Object.keys(N)","if(window.MF_BL)h+=MF_BL.bar(V);h+='<div style=\"display:flex;gap:6px;padding:6px\">'+Object.keys(N)")
rep("window.mfVwBd=function(){","window.MF_VWG=function(){return MF_VW;};window.MF_VWS=vwStart;\nwindow.mfVwBd=function(){")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.615"','var APP_VERSION="ASLFULL-v0.616"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
