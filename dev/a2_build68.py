import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('wx_glue.js')+"function ccDraw(){var G=CCG;")
# IFT
rep("+((f.hazardous&&!crewTgtF)?-2:0)","+((f.hazardous&&!crewTgtF)?-2:0)-((f.mfTb&&!crewTgtF)?1:0)+(f.mfWr?1:0)",2)
rep('(f.cx?1:0)+(f.temId==="hedge"','(f.cx?1:0)+(f.mfWr?1:0)+(f.temId==="hedge"',3)
rep('(fst.cx?1:0)+(fst.temId==="hedge"','(fst.cx?1:0)+(fst.mfWr?1:0)+(fst.temId==="hedge"')
rep("  if(F.ffmo&&noFfmoTem(F.temId))F.ffmo=false;","  F.mfWr=wxWr(sa);F.mfTb=!F.tgtCrewCE&&wxTb();\n  if(F.ffmo&&noFfmoTem(F.temId))F.ffmo=false;")
rep("ad('CX',F.cx?1:0);ad('LOS妨害',fireHindTotal(F));","ad('CX',F.cx?1:0);ad('鉄条網の上',F.mfWr?1:0);ad('TB',F.mfTb?-1:0);ad('LOS妨害',fireHindTotal(F));")
rep("""bt(F.hazardous,'危険移動 −2',"mfIjFx('haz',"+!F.hazardous+")"));\n""","""bt(F.hazardous,'危険移動 −2',"mfIjFx('haz',"+!F.hazardous+")"));\n  L+=wxRow({tb:!F.tgtCrewCE,w:F.mfWr,t:F.mfTb});\n""")
# 砲・車載機銃・LATW
rep("+(d.hazardous?-2:0); // Target Based To Hit DRM","+(d.hazardous?-2:0)-(d.mfTb?1:0); // Target Based To Hit DRM")
rep("+((!d.tgtCrewCE&&d.hazardous)?-2:0) //","+((!d.tgtCrewCE&&d.hazardous)?-2:0)-((!d.tgtCrewCE&&d.mfTb)?1:0)+(d.mfWr?1:0) //")
rep("hazardous=(d.hazardous?-2:0);","hazardous=(d.hazardous?-2:0)-(d.mfTb?1:0);")
rep("+(d.ffnam?-1:0)+(d.hazardous?-2:0); // v11.291","+(d.ffnam?-1:0)+(d.hazardous?-2:0)-(d.mfTb?1:0); // v11.291")
rep("+(d.hazardous?-2:0)))+(d.captured?2:0)+latwAfphDrm()","+(d.hazardous?-2:0)-(d.mfTb?1:0)))+(d.mfWr?1:0)+(d.captured?2:0)+latwAfphDrm()")
rep("  total+=scenShotDrm(S.gun.range,S.gun.phase);","  if(d.mfWr)total+=1; /* v603: B26.31 */\n  total+=scenShotDrm(S.gun.range,S.gun.phase);")
rep("var plusDRM=(dd.cx?1:0)+gunHindTotal()","var plusDRM=(dd.cx?1:0)+(dd.mfWr?1:0)+gunHindTotal()")
rep("S.gun.drm.ftTargetCarrier=ftCount(sb);}\n    if(gd.isVehicleMA)","S.gun.drm.ftTargetCarrier=ftCount(sb);}\n    S.gun.drm.mfWr=sh.k==='gun'&&wxWr();S.gun.drm.mfTb=tt!=='ve'&&wxTb();\n    if(gd.isVehicleMA)")
rep("S.gun.drm.ftTargetCarrier=ftCount(sb);\n    try{losAutoApplyToAllTabs();}","S.gun.drm.ftTargetCarrier=ftCount(sb);S.gun.drm.mfWr=false;S.gun.drm.mfTb=wxTb();\n    try{losAutoApplyToAllTabs();}")
rep("    try{losAutoApplyToAllTabs();}catch(e){}\n    applyLx();","    S.latw.drm.mfWr=wxWr();S.latw.drm.mfTb=lt!=='vehicle'&&wxTb();\n    try{losAutoApplyToAllTabs();}catch(e){}\n    applyLx();")
rep("""+bt(IJ.gmv==='hazardous','危険移動 −2',"mfIjSet2('gmv','hazardous')"));""","""+bt(IJ.gmv==='hazardous','危険移動 −2',"mfIjSet2('gmv','hazardous')"));\n  if(!isV&&sh.k!=='ma'||isV||sh.k==='ma')L+=wxRow({tb:!tv||isV||(!isL&&IJ.gtt!=='ve'),w:!!(isL?S.latw:S.gun).drm.mfWr,t:!!(isL?S.latw:S.gun).drm.mfTb});""")
# 残留火力
rep("(rs.ffmo&&ffmoEligible?-1:0)+(rs.ffnam?-1:0));","(rs.ffmo&&ffmoEligible?-1:0)+(rs.ffnam?-1:0))-(rs.tb?1:0);",2)
rep("if(e.st&&e.st.hz)mfIjRs('haz',true);","if(e.st&&e.st.hz)mfIjRs('haz',true);mfIjRs('tb',!!(L&&L.tb));")
rep("""bt(!!rs.haz,'危険移動 −2',"mfIjRs('haz',"+!rs.haz+")"));""","""bt(!!rs.haz,'危険移動 −2',"mfIjRs('haz',"+!rs.haz+")")+(rs.tb||Object.keys(S_LOS.tbHexes||{}).length?bt(!!rs.tb,'TB −1',"mfIjRs('tb',"+!rs.tb+")"):''));""")
# 白兵戦
rep("fan:!!x.fanatic,dis:!!x.disr,by:null,","fan:!!x.fanatic,dis:!!x.disr,wr:wxOn(e)?true:(S_LOS.wireHexes||{})[mnK(e)]||(e.st&&e.st.wire)?false:null,by:null,")
rep("(c.cc_cx?1:0)+(c.cc_def_cx?-1:0)+(c.cc_broken?-2:0)+amb","(c.cc_cx?1:0)+(c.cc_wr?1:0)+(c.cc_def_cx?-1:0)+(c.cc_dwr?-1:0)+(c.cc_broken?-2:0)+amb",3)
rep("cc_def_cx:uni&&!!D[0].cx,","cc_def_cx:uni&&!!D[0].cx,cc_wr:A.some(function(x){return x.wr;}),cc_dwr:uni&&!!D[0].wr,")
rep("if(c.cc_def_cx)p.push('相手 CX −1');","if(c.cc_wr)p.push('鉄条網の上 +1');if(c.cc_def_cx)p.push('相手 CX −1');if(c.cc_dwr)p.push('相手が鉄条網の上 −1');")
rep("+(x.cx?-1:0)+(x.wd?-2+wdStay(x):0);}","+(x.cx?-1:0)+(x.wr?-1:0)+(x.wd?-2+wdStay(x):0);}")
rep("x.cx?'CX −1':'',x.wd?","x.cx?'CX −1':'',x.wr?'鉄条網の上 −1':'',x.wd?")
rep("+tg('cx','CX')+(x.una?","+tg('cx','CX')+(x.wr!=null?tg('wr','鉄条網の上'):'')+(x.una?")
rep("var drm=ld+(att.some(function(x){return x.cx;})?1:0)","var drm=ld+(att.some(function(x){return x.cx;})?1:0)+(att.some(function(x){return x.wr;})?1:0)")
rep("if(X.att.some(function(x){return x.cx;}))p.push('CX +1');","if(X.att.some(function(x){return x.cx;}))p.push('CX +1');if(X.att.some(function(x){return x.wr;}))p.push('鉄条網の上 +1');")
rep("ad(A.some(function(x){return x.cx;})?1:0,'CX');","ad(A.some(function(x){return x.cx;})?1:0,'CX');ad(A.some(function(x){return x.wr;})?1:0,'鉄条網の上');")
rep("cc={cc_mode:'vehAtk',af:fp,","cc={cc_mode:'vehAtk',cc_def_cx:!!D.length&&D.every(function(x){return x.cx;}),cc_dwr:!!D.length&&D.every(function(x){return x.wr;}),af:fp,")
# TB の印・オンラインで相手の部隊の印を消さない
rep("function wrTick(){rdAll().forEach(function(e){if(e&&e.st&&e.st.wire&&!wrAt(mnK(e)))delete e.st.wire;});","function wrTick(){var ol=null;try{ol=window.nmOppLockSd&&nmOppLockSd();}catch(x){}rdAll().forEach(function(e){if(e&&e.st&&e.st.wire&&!wrAt(mnK(e))&&!(ol&&rdSd(e)===ol))delete e.st.wire;});")
rep("if(L.wire)st.wire=L.wire;else delete st.wire;}","if(L.wire)st.wire=L.wire;else delete st.wire;if(L.tb)st.tbf=mnK(L)+'|'+rdTk();else delete st.tbf;}")
rep("st.clr={k:k};st.tbp={k:k,d:d};mfMvEnd();","st.clr={k:k};st.tbp={k:k,d:d};H[H.length-1].tb=1;st.tbf=k+'|'+rdTk();mfMvEnd();")
rep("攻撃と白兵戦に +1、白兵戦で攻撃されると −1(B26.31)は手で'","攻撃と白兵戦に +1、白兵戦で攻撃されると −1(自動で入る、B26.31)'")
rep("上に乗っている部隊の攻撃 +1、CC で攻撃されると −1(B26.31)は手で。","上に乗っている部隊の攻撃 +1、CC で攻撃されると −1(B26.31)は自動で入る。")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.602"','var APP_VERSION="ASLFULL-v0.603"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
