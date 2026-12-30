import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('os_glue.js')+"function ccDraw(){var G=CCG;")
# --- IFT
rep("F.ovrAtkAdd=Math.max(-9,Math.min(6,X.ovrA||0));F.ovrTgt=Math.max(0,Math.min(6,X.ovrT||0));","var _oa=0,_ot=0;if(window.MF_OSX){_oa=MF_OSX('a')-fireOvrAuto(F);_ot=X.tgtCrewCE?0:MF_OSX('t');}F.ovrAtkAdd=Math.max(-9,Math.min(9,_oa+(X.ovrA||0)));F.ovrTgt=Math.max(0,Math.min(9,_ot+(X.ovrT||0)));")
rep("try{oa=fireOvrAuto(F);}catch(e){}\n  h+=it('積み重ねの超過','A5.12 撃つ側 +・A5.131 目標 −。撃つ側の自動 '+oa+'(A のカウンター)'","try{oa=fireOvrAuto(F);}catch(e){}\n  h+=it('スタック超過','A5.12 撃つ側 +・A5.131 目標 −。地図から自動: 撃つ側 '+(window.MF_OSX?MF_OSX('a'):oa)+'・目標 '+(window.MF_OSX?MF_OSX('t'):0)")
rep("""\"mfIjFx('ovrT',\"+Math.max(0,(X.ovrT||0)-1)+\")\"""","""\"mfIjFx('ovrT',\"+((X.ovrT||0)-1)+\")\"""")
rep("var G0=Object.assign({},F,{ffmo","var G0=Object.assign({},F,{ffmo",0) if False else None
rep("G0=Object.assign({},F,{ffmo:false,ffnam:false,hazardous:false}","G0=Object.assign({},F,{ffmo:false,ffnam:false,hazardous:false,ovrTgt:0}")
rep("Gv=Object.assign({},F,{ffmo:false,ffnam:false,hazardous:false}","Gv=Object.assign({},F,{ffmo:false,ffnam:false,hazardous:false,ovrTgt:0}")
# --- TH・車載機銃
rep("applyGx();wlFf(S.gun.drm);","applyGx();if(window.MF_OSD)MF_OSD(S.gun.drm);wlFf(S.gun.drm);")
rep("applyLx();if(window.MF_SSPF)","applyLx();if(window.MF_OSD)MF_OSD(S.latw.drm);if(window.MF_SSPF)")
rep("applyGx();try{GUN_PAGE();}catch(e){}});}","applyGx();if(window.MF_OSD)MF_OSD(S.gun.drm);try{GUN_PAGE();}catch(e){}});}")
rep("  if(d.mfWr)total+=1; /* v603: B26.31 */\n","  if(d.mfWr)total+=1; /* v603: B26.31 */\n  if(window.MF_OSG)total+=MF_OSG(d,(S.gun.tgtType||(gd?gd.thType:'inf'))!=='ve'&&!d.vehTgt); /* v628: A5.12・A5.131 */\n")
rep("+latwAfphDrm()+scenShotDrm(S.latw.range,S.latw.phase);}","+latwAfphDrm()+scenShotDrm(S.latw.range,S.latw.phase)+(window.MF_OSG?MF_OSG(d,S.latw.tgtType!=='vehicle'):0);}")
rep("      +scenShotDrm(S.gun.range,S.gun.phase); // 2026-09: シナリオSSR(S28+1/降雪/S27山岳部隊)。IFE","      +(window.MF_OSG?MF_OSG(d,!d.tgtCrewCE):0) /* v628 */\n      +scenShotDrm(S.gun.range,S.gun.phase); // 2026-09: シナリオSSR(S28+1/降雪/S27山岳部隊)。IFE")
rep("no={ffmo:false,ffnam:false,hazardous:false,hexCECrew:false,tgtCrewCE:false,vehTgt:false,ftTargetCarrier:0}","no={ffmo:false,ffnam:false,hazardous:false,hexCECrew:false,tgtCrewCE:false,vehTgt:false,ftTargetCarrier:0,osT:0}")
rep("  R+=diceRows('th')+(window.MF_HIROW","  if(window.MF_OSROW)R+=MF_OSROW(G.drm,isL?S.latw.tgtType!=='vehicle':S.gun.tgtType!=='ve');\n  R+=diceRows('th')+(window.MF_HIROW")
rep("    R+=diceRows('ift')+rollBtn('ift','🎲 ダイスを振って判定','');","    if(window.MF_OSROW)R+=MF_OSROW(S.gun.drm,true);R+=diceRows('ift')+rollBtn('ift','🎲 ダイスを振って判定','');")
# --- OBA・FFE など
rep("tI=O.tem||0,tW=O.nt!=null?O.nt:tI,","tI=O.tem||0,_os=O.foot?osT(h,sd):0,tW=O.nt!=null?O.nt:tI,")
rep("rev(1)+dm,'AFV と一緒に動いた(+1、D9.31)'","rev(1)+dm-_os,'AFV と一緒に動いた(+1、D9.31)'")
rep("dm,'ほかの部隊',{xg:_ap.A});}","dm-_os,'ほかの部隊',{xg:_ap.A});}")
rep("out+=hzFoot(h,sd,O,foot,ci,rev(tI)+dm,sm,base);","out+=hzFoot(h,sd,O,foot,ci,rev(tI)+dm-_os,sm,base);")
rep("var d0=rev(tI)+dm,r0=cvLook(O.raw+d0,ci)","var d0=rev(tI)+dm-_os,r0=cvLook(O.raw+d0,ci)")
rep("(_ac?'。AFV・残骸と同じ所 +1(D9.3)':'')","(_ac?'。AFV・残骸と同じ所 +1(D9.3)':'')+(_os?'。スタック超過 −'+_os+'(A5.131)':'')")
# --- 白兵戦
rep("cc_os:O.os||0,cc_defOs:O.defOs||0,","cc_os:O.os!=null?O.os:osCc(A).a,cc_defOs:O.defOs!=null?O.defOs:osCc(D).d,")
rep("h+=it('積み重ねの超過(A5.12)','分隊相当',[0,1,2].map(function(v){return bt((O.os||0)===v,","var _A=osCcK(s,k),_oa=O.os!=null?O.os:_A.a,_od=O.defOs!=null?O.defOs:_A.d;h+=it('スタック超過(A5.12・A5.131)','地図から自動: 自分 +'+_A.a+'・相手 −'+_A.d,[0,1,2,3].map(function(v){return bt(_oa===v,")
rep("+[0,1,2].map(function(v){return bt((O.defOs||0)===v,","+[0,1,2,3].map(function(v){return bt(_od===v,")
rep("ad(ld,'指揮');ad(hr,'英雄');","ad(ld,'指揮');ad(hr,'英雄');ad(osCc(A).a,'スタック超過');")
# --- 移動
rep("(h.pillOut?' [ピルボックスから出る +1 MF(B30.4)]':'')","(h.ovF?' [スタック超過 +'+h.ovF+' MF(A5.11)]':'')+(h.pillOut?' [ピルボックスから出る +1 MF(B30.4)]':'')")
rep("var wreckCnt=isVeh?(S_LOS.wreckHexes[rtBoardId+':'+col+':'+row]||0):0;","var wreckCnt=isVeh?(S_LOS.wreckHexes[rtBoardId+':'+col+':'+row]||0)+(window.MF_VIN?MF_VIN(rtBoardId,col,row):0):0; /* v628: D2.14 */")
rep("      if(window.MF_SMKMF&&!woodsAllUsed)stepCost+=MF_SMKMF(rtBoardId,col,row);","      if(isVeh&&window.MF_OVF&&!woodsAllUsed)stepCost+=MF_OVF(rtBoardId,col,row,0,true); /* v628: A5.11 */\n      if(window.MF_SMKMF&&!woodsAllUsed)stepCost+=MF_SMKMF(rtBoardId,col,row);")
rep("mc:c.cost+(RTST?ovrMF(RTST.o,RTST.s,n.bd,n.col,n.row):0)}","mc:c.cost+(RTST?ovrMF(RTST.o,RTST.s,n.bd,n.col,n.row):window.MF_OVRT?MF_OVRT(n,la):0)}")
# --- CH
rep("function rfIn(u,rc){var g=u.lk&&u.lk.g;","function rfIn(u,rc){var g=u.lk&&u.lk.g;if(rc.pk&&g&&rc.pk.indexOf(String(g).replace(/^相手/,'')+'/'+u.lk.pid)<0)return false;")
rep("    var vs={};x.U.forEach(function(u){var v=x.cl==='f'?'':rfVid(u.lk.g);","    if(x.cl==='f'&&O&&O.ch&&O.drmN&&x.U.length>1){var hc0=HT('f',null,undefined);if(hc0&&!hc0.ok)h+=ms(nm,hc0);else h+=osCh(T,x.U,O,ci,raw,hc0?ht(hc0):'');return;}\n    var vs={};x.U.forEach(function(u){var v=x.cl==='f'?'':rfVid(u.lk.g);")
rep("var O={raw:ir.dr,ci:ci,ord:mode,air:air,ch:!!ir.chApplied,","var O={raw:ir.dr,ci:ci,ord:mode,air:air,ch:!!ir.chApplied,ciN:ir.chApplied?osCiN(gd,g):ci,drmN:function(k){return shWith(tk(k,false,undefined),gunIFTdrm);},")
rep("if(th.isCH&&!q.L&&S.gun.tgtType!=='ve')h+=","if(th.isCH&&q.L&&!q.ve)h+=")
rep("if(fireOvrDrm(F))nm.push('積み重ね');","if(fireOvrDrm(F))nm.push('スタック超過');")
rep("if(F.ovrAtkAdd||F.ovrTgt)on.push('積み重ね');","if(fireOvrAuto(F)+F.ovrAtkAdd>0||F.ovrTgt)on.push('スタック超過 '+[(fireOvrAuto(F)+F.ovrAtkAdd)>0?'撃つ側 +'+(fireOvrAuto(F)+F.ovrAtkAdd):'',F.ovrTgt?'目標 −'+F.ovrTgt:''].filter(Boolean).join('・'));")
rep("Withdraw・TI・積み重ね超過","Withdraw・TI・スタック超過")
# --- 残留火力(A8.2・A8.26)
rep("(f.mfWr?1:0)+(window.MF_RWT?MF_RWT(","(f.mfWr?1:0)+Math.max(0,fireOvrAuto(f)+(f.ovrAtkAdd||0))+(window.MF_RWT?MF_RWT(",3)
rep("(fst.mfWr?1:0)+(window.MF_RWT?MF_RWT(","(fst.mfWr?1:0)+Math.max(0,fireOvrAuto(fst)+(fst.ovrAtkAdd||0))+(window.MF_RWT?MF_RWT(")
rep("  if(window.MF_RGW)plusDRM+=MF_RGW(gd,dd);","  if(window.MF_OSG)plusDRM+=MF_OSG(dd,false); /* v628: 撃つ側のスタック超過も外の条件 */\n  if(window.MF_RGW)plusDRM+=MF_RGW(gd,dd);")
rep("  var mod=raw+plusDRM+(rs.tem||0);\n  var tp=rs.rfp;","  if(window.MF_OSR)plusDRM-=MF_OSR(rs); /* v628: A5.131 */\n  var mod=raw+plusDRM+(rs.tem||0);\n  var tp=rs.rfp;")
rep("  var r=rs.res;\n  R+='<div class=\"rmIt ij2Sum\">","  if(window.MF_OSR)L+=it('スタック超過(A5.131)','動いている部隊のいる側の人員の超過。地図から自動',[0,1,2,3].map(function(v){return bt(MF_OSR(rs)===v,v?'−'+v:'なし',\"mfIjRs('osM',\"+v+\")\");}).join(''));\n  var r=rs.res;\n  R+='<div class=\"rmIt ij2Sum\">")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.627"','APP_VERSION="ASLFULL-v0.628"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
