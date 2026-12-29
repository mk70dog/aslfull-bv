import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('hd_glue.js')+"function ccDraw(){var G=CCG;")
# HD の元: 壁のほかに HD Maneuver・Dug-In
rep("function wlHd(){var q=WLQ;if(!q||!q.hd||!q.e||!q.e.veh)return null;","function wlHd(){var q=WLQ,hc=hdCur();if(hc){var g0=wlTg(),t0=wlT0(g0.e),c0=IJ.hdo&&IJ.hdo.k===wlHdK()?IJ.hdo.v:'hd',ok0=t0>=1&&!(q&&q.wa);return {on:c0==='hd'||!ok0,ch:ok0,dm:0,q:q||{T0:t0,e:g0.e},why:hc.t};}if(!q||!q.hd||!q.e||!q.e.veh)return null;")
rep("function wlRow(ve){var q=WLQ;if(!q||!q.x&&!q.wa)return '';","function wlRow(ve){var q=WLQ,hc=ve&&wlHd();if(hc&&hc.why)return it('Hull Down: '+(hc.on?'車体命中は外れ':'ヘクスの中の TEM '+sg(hc.q.T0)),hc.why+(hc.on?'。TEM・高所の +1 は入れない。車体命中(赤 ≥ 白)は外れ(D4.2)':''),hc.ch?bt(hc.on,'HD',\"mfHdSet('hd')\")+bt(!hc.on,'TEM '+sg(hc.q.T0),\"mfHdSet('tem')\"):'',hc.ch?'ij2W':'');if(!q||!q.x&&!q.wa)return '';")
rep("function wlHv(V,ind,g){if(ind||!V)return null;var R=S_LOS.result,T=rfB();if(!R||!T||rfAfv(rdV(V))&&0)return null;","function wlHv(V,ind,g){if(ind||!V)return null;var R=S_LOS.result,T=rfB();if(!R||!T)return null;if(hdOf(V,S_LOS.pxA,bpOf(V)&&V!==BPB?bpPx(V,bpOf(V)):S_LOS.pxB,R))return {miss:!(g.th_result&&g.th_result.dr===2)&&g.rd>=g.wd};")
rep("if(!V||!R||!b||!(R.range>0))return false;var T=rfB()","if(!V||!R||!b||!(R.range>0))return false;if(hdDug(V)||hdMan(V,S_LOS.pxB,S_LOS.pxA,R.elevB,R.groundA!=null?R.groundA:R.elevA))return true;var T=rfB()")
rep("if(wlT0(e)>=1)return '車両は、","if(wlT0(e)>=1&&!hdDug(e))return '車両は、")
# 大きさ
rep("if(d.vehTgt)total+=VEH_SIZE_DRM[d.vehSize]||0;","if(d.vehTgt)total+=(window.MF_DSZ?MF_DSZ(VEH_SIZE_DRM[d.vehSize]||0):VEH_SIZE_DRM[d.vehSize]||0);")
rep("    return VEH_SIZE_DRM[sz]||0;\n  }\n  if(ld.tgtType===\"gun\"){","    return window.MF_DSZ?MF_DSZ(VEH_SIZE_DRM[sz]||0):VEH_SIZE_DRM[sz]||0;\n  }\n  if(ld.tgtType===\"gun\"){")
# 妨害・TEM(D9.3・D9.4)
rep("if(!n)return 0;if(!(hin&&wdE().force==='heavy'))n-=ASLFULL_FIRE_WK(k);","if(!n)return 0;if(!(hin&&wdE().force==='heavy'))n-=ASLFULL_FIRE_WK(k);if(m&&m.dg)n-=m.dg;")
rep("function acV(V){var v=rdV(V),st=nmStOf(V),M=null;if(!v.lbl&&!v.id||v.unarmored||V.off)return false;try{if(ASLFULL_IS_MOTO","function acV(V){var v=rdV(V),st=nmStOf(V),M=null;if(!v.lbl&&!v.id||v.unarmored||V.off||st.dug)return false;try{if(ASLFULL_IS_MOTO")
# 移動の小窓・メニュー
rep("if(window.MF_WKL)try{h+=MF_WKL.bar(M,B);}catch(e){console.log('rf pwBar',e);}","if(window.MF_WKL)try{h+=MF_WKL.bar(M,B);}catch(e){console.log('rf pwBar',e);}if(window.MF_HDM)try{var hb=MF_HDM.bar(M,B);if(M.hdq||M.hdE)return h0+hb;h+=hb;}catch(e){console.log('rf hdBar',e);}")
rep("  if(!C&&!(M.atk&&!M.test))h+=(M.stopped?B(M.rv?","  var h0=h;if(!C&&!(M.atk&&!M.test))h+=(M.stopped?B(M.rv?")
rep("+(window.MF_WL?MF_WL.menu(null,eh):'');","+(window.MF_WL?MF_WL.menu(null,eh):'')+(window.MF_HDM?MF_HDM.menu(eh):'');")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.620"','var APP_VERSION="ASLFULL-v0.621"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
