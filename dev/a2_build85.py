import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('wl_glue.js')+"function ccDraw(){var G=CCG;")
# 命中部位(C3.9・D4.2)
rep('if(hit&&effTgt==="ve"&&ssrDugInHullMiss(S.gun.tgtVehId,S.gun.rd,S.gun.wd)){hit=false;dugInMiss=true;isCH=false;}','if(hit&&effTgt==="ve"&&ssrDugInHullMiss(S.gun.tgtVehId,S.gun.rd,S.gun.wd)){hit=false;dugInMiss=true;isCH=false;}\n  var _hdq=(effTgt==="ve"&&window.MF_HDH)?MF_HDH("gun"):null,_hdm=false;if(hit&&_hdq&&!isCH&&S.gun.rd-_hdq.dm>=S.gun.wd){hit=false;_hdm=true;} /* v620 ASLFULL D4.2 */')
rep('S.gun.th_result={hit:hit,dugInMiss:dugInMiss,','S.gun.th_result={hit:hit,hdq:_hdq,hdMiss:_hdm,dugInMiss:dugInMiss,')
rep('if(hit&&ld.tgtType==="vehicle"&&ssrDugInHullMiss(ld.tgtVehId,ld.rd,ld.wd)){hit=false;latwDugInMiss=true;isCH=false;}','if(hit&&ld.tgtType==="vehicle"&&ssrDugInHullMiss(ld.tgtVehId,ld.rd,ld.wd)){hit=false;latwDugInMiss=true;isCH=false;}\n  var _hdq=(ld.tgtType==="vehicle"&&window.MF_HDH)?MF_HDH("latw"):null,_hdm=false;if(hit&&_hdq&&!isCH&&ld.rd-_hdq.dm>=ld.wd){hit=false;_hdm=true;}')
rep('S.latw.th_result={hit:hit,dugInMiss:latwDugInMiss,','S.latw.th_result={hit:hit,hdq:_hdq,hdMiss:_hdm,dugInMiss:latwDugInMiss,')
n0=s.count('(S.gun.rd<S.gun.wd)'); assert n0>=3,n0; s=s.replace('(S.gun.rd<S.gun.wd)','(window.MF_HDL?MF_HDL(S.gun):S.gun.rd<S.gun.wd)')
n1=s.count('(g.rd<g.wd)'); assert n1>=2,n1; s=s.replace('(g.rd<g.wd)','(window.MF_HDL?MF_HDL(g):g.rd<g.wd)')
n2=s.count('(ld.rd<ld.wd)'); assert n2>=2,n2; s=s.replace('(ld.rd<ld.wd)','(window.MF_HDL?MF_HDL(ld):ld.rd<ld.wd)')
rep("((G.rd<G.wd)?'砲塔':'車体')","((window.MF_HDL?MF_HDL(G):G.rd<G.wd)?'砲塔':'車体')")
rep("(th.isCH?'(クリティカル)':''):'外れ')","(th.isCH?'(クリティカル)':''):th.hdMiss?'外れ(HD: 車体命中、D4.2)':'外れ')")
# 撃つ準備
rep("if(tt==='ve'&&S.gun.drm.temId==='afv_cover'){S.gun.drm.tem=0;S.gun.drm.temId='open';}\n    applyGx();","if(tt==='ve'&&S.gun.drm.temId==='afv_cover'){S.gun.drm.tem=0;S.gun.drm.temId='open';}\n    HDQ=null;if(tt==='ve')wlVe(0);wlMtr();\n    applyGx();wlFf(S.gun.drm);")
rep("if(lt==='vehicle'&&S.latw.drm.temId==='afv_cover'){S.latw.drm.tem=0;S.latw.drm.temId='open';}\n    applyLx();","if(lt==='vehicle'&&S.latw.drm.temId==='afv_cover'){S.latw.drm.tem=0;S.latw.drm.temId='open';}\n    HDQ=null;if(lt==='vehicle')wlVe(1);\n    applyLx();wlFf(S.latw.drm);")
rep("L+=hd2('弾と目標','');","L+=hd2('弾と目標','')+(isV?wlRow(0):wlRow(g.tgtType==='ve'));")
rep("h+=cvLwNote()+hd2('目標','');","h+=cvLwNote()+hd2('目標','')+wlRow(L.tgtType==='vehicle');")
rep("  L+=it('目標の地形',(X.tem?'手で選んだ':'地図から')","  L+=wlRow(0)+it('目標の地形',(X.tem?'手で選んだ':'地図から')")
rep("ffmoEff=f.ffmo&&!crewTgtF&&!haActive&&","ffmoEff=f.ffmo&&!crewTgtF&&!haActive&&!(/^(wall|hedge)$/.test(f.temId||'')&&f.tem>0)&&")
# D4.223
rep("var on=!!(v.mg&&v.mg[k])&&(IJ.vmgSel?!!IJ.vmgSel[k]:true);","var on=!!(v.mg&&v.mg[k])&&(IJ.vmgSel?!!IJ.vmgSel[k]:true)&&!(k==='bmg'&&wlBmg(sh));")
rep("\"mfIjVmg('\"+k+\"')\");}).join(''));\n    var fp=0","\"mfIjVmg('\"+k+\"')\");}).join(''))+(ks.indexOf('bmg')>=0&&wlBmg(sh)?'<div class=\"rmNote\">この車両は目標に対して HD なので、BMG は使えない(D4.223)</div>':'');\n    var fp=0")
# 同じ命中の車両
rep("return {ok:th.dr+x<=th.thNum,t:th.dr+(x?sg(x):'')+'='+(th.dr+x)+' 対 TH# '+th.thNum};}};","var hv=k==='v'&&V?wlHv(V,ind,g):null;if(hv&&mode==='itt'){var tv0=tk(k,false,xb),x2=(th.drm!=null?th.drm-gunTotalDRM():0)+shWith(Object.assign({},tv0,{tem:0,temId:'open',elev:'same'}),gunTotalDRM)+(VEH_SIZE_DRM[rdV(V).targetSize]||0);x=x2;}return {ok:th.dr+x<=th.thNum&&!(hv&&hv.miss),t:th.dr+(x?sg(x):'')+'='+(th.dr+x)+' 対 TH# '+th.thNum+(hv?hv.miss?'。HD で車体命中は外れ(D4.2)':'。HD(砲塔に命中)':'')};}};")
rep("drm:function(k,V,xb){var x=shWith(tk(k,V&&!rdV(V).unarmored,xb),ift);","drm:function(k,V,xb){var tq=tk(k,V&&!rdV(V).unarmored,xb);if(mode==='att'&&k==='v'&&V&&!ir.chApplied&&wlHv(V,ind,g))tq=Object.assign({},tq,{tem:0,temId:'open'});var x=shWith(tq,ift);")
rep("else S_LOS.x_=0","else S_LOS.x_=0",0)
# 同時の攻撃・帯・メニュー・OBA
rep("id=LOS_TEM_ID_BY_VALUE[t]||'open';if(k==='f'&&!t&&(ride","id=LOS_TEM_ID_BY_VALUE[t]||'open',_wq=wlXb(T,k,z,w,R,t);if(_wq){t=_wq.t;id=_wq.id;}if(k==='f'&&!t&&(ride")
rep("'・地形'+(r.temB==null?'—':r.temB)+'・高低差'","'・地形'+wlBar(r)+'・高低差'")
rep("+(window.MF_MN?MF_MN.row('',eh.grp):'');if(window.MF_FL)","+(window.MF_MN?MF_MN.row('',eh.grp):'')+(window.MF_WL?MF_WL.menu(o.sd,eh):'');if(window.MF_FL)")
rep("\",!!eh.ce)+umBtn('Motion',\"mfVm('mot',\"+k+\")\",st.mv==='mot')+'</span></div>';","\",!!eh.ce)+umBtn('Motion',\"mfVm('mot',\"+k+\")\",st.mv==='mot')+'</span></div>'+(window.MF_WL?MF_WL.menu(rdSdOf(eh),eh):'');")
s=s.replace("MF_WL.menu(rdSdOf(eh),eh)","MF_WL.menu(null,eh)")
rep("tem=(hs.tem!=null)?hs.tem:(h.tem==null?0:h.tem), t0=tem;","tem=(hs.tem!=null)?hs.tem:(window.MF_WAI?MF_WAI(h,h.tem==null?0:h.tem):h.tem==null?0:h.tem), t0=tem;")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.619"','var APP_VERSION="ASLFULL-v0.620"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
