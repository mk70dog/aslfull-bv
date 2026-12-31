import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('lc_glue.js')+"function ccDraw(){var G=CCG;")
# 保存・置く
rep("entHexes:S_LOS.entHexes,mineHexes","entHexes:S_LOS.entHexes,entCap:S_LOS.entCap,mineHexes")
rep("NM_MAP_FORT=['entHexes',","NM_MAP_FORT=['entHexes','entCap',")
rep("['setDc','setDcM','pillHexes','entHexes'].forEach(function(x){","['setDc','setDcM','pillHexes','entCap','entHexes'].forEach(function(x){")
rep("g.push({setDc:'Set DC',pillHexes:'トーチカ',entHexes:'壕'}[x]);","if(x!=='entCap')g.push({setDc:'Set DC',pillHexes:'トーチカ',entHexes:'壕'}[x]);")
rep("  h+=rdRow('道路封鎖',B2(rb===undefined","  h+=enMenu(k);h+=rdRow('道路封鎖',B2(rb===undefined")
rep("t.push('Set DC '+S_LOS.setDc[k]);return t.join('・')||'なし';}","t.push('Set DC '+S_LOS.setDc[k]);if((S_LOS.entHexes||{})[k])t.push(enNm(k));return t.join('・')||'なし';}")
rep("h+=it('mark','鉄条網・道路封鎖・Set DC・瓦礫'","h+=it('mark','鉄条網・蛸壺・塹壕・道路封鎖・Set DC・瓦礫'")
rep("sec('鉄条網・道路封鎖・Set DC・瓦礫')","sec('鉄条網・蛸壺・塹壕・道路封鎖・Set DC・瓦礫')")
rep("  if(wrAt(k))h+=rdRow('鉄条網(B26.4)'","  h+=enRow(g,k);if(wrAt(k))h+=rdRow('鉄条網(B26.4)'")
# TEM
rep("if(e&&(d.tem||0)<2){ d.tem=2; d.temId='foxhole'; }","if(e&&(d.tem||0)<2&&(!window.MF_ENT||!window.MF_IJ||!MF_IJ.open||MF_ENT.base())){ d.tem=2; d.temId='foxhole'; }")
rep("&&!xbMix(T,L))return null;","&&!xbMix(T,L)&&!enMix(T))return null;")
rep("var K=x.cl==='f'?['']:Object.keys(vs);","var K=x.cl==='f'?['']:Object.keys(vs);if(x.cl==='f'&&!aP&&!mi&&enMix(T)){var _ec=enCut(x.U);K=['~u','~o'];vs={'~u':_ec.i,'~o':_ec.o};}")
rep("aq=v==='~a'?1:v==='~r'?2:0;","aq=v==='~a'?1:v==='~r'?2:v==='~u'?3:v==='~o'?4:0;")
rep("var xx=x.cl==='f'?xbAt(T,'f',U[0])","var xx=aq>2?enXx(aq===3,F):x.cl==='f'?xbAt(T,'f',U[0])")
rep("(aq===1?'・AFV と一緒に動いた(+1、D9.31)':aq?'・ほかの部隊':'')","(aq===1?'・AFV と一緒に動いた(+1、D9.31)':aq===3?'・壕の中':aq===4?'・壕の上':aq?'・ほかの部隊':'')")
rep("aq?{xg:aq===1?aP.R:aP.A}","aq>2?{xg:enGs(aq===3?_ec.o:_ec.i)}:aq?{xg:aq===1?aP.R:aP.A}")
rep("function xbT(x){return x&&!x.no?","function xbT(x){return x&&x.en?'(TEM '+sg(x.tem)+')':x&&!x.no?")
rep("function cvHex(h,sd,O){var out='',ci=O.ci,tI=O.tem||0,","function cvHex(h,sd,O){var out='',ci=O.ci,tI=MF_ENT.ob(h,sd,O),_eo=null,")
rep("  else if(O.foot&&foot.length){var d0=rev(tI)+dm-_os","  else if(O.foot&&foot.length&&(_eo=enOb(h,sd,O,foot,rev,dm-_os,ci,sm,base)))out+=_eo;\n  else if(O.foot&&foot.length){var d0=rev(tI)+dm-_os")
rep("}else{var t=cvTem(h),_ac=!t&&acCov(h,lkOpp(D.fsd)),","}else{var t=Math.max(cvTem(h),MF_ENT.dc(h,lkOpp(D.fsd))),_ac=!t&&acCov(h,lkOpp(D.fsd)),")
rep("/^(open|woods|wood_bld|stone_bld)$/.test(x.id);})[0];if(_ac)t=1;","/^(open|woods|wood_bld|stone_bld)$/.test(x.id);})[0];if(_ac)t=1;if(t===2&&cvTem(h)<2)L={id:'foxhole'};")
rep("catch(e){}return n?ind?4:2:0;}","catch(e){}if(n&&MF_ENT.wp(h))n=null;return n?ind?4:2:0;}")
# 移動
rep("var cost=(rt.hexes.length===1)?0:1; /* 出発地点で最初から下にいる: 0 MF。途中で入る: 1 MF(B27.4) */","var cost=(rt.hexes.length===1&&!(window.MF_MVA&&MF_MVA()))?0:1; /* 出発地点で最初から下にいる: 0 MF。途中で入る: 1 MF(B27.4) */")
rep("window.MF_WR={bar:function(M,rh,B){return wrBar(M,rh,B);}","window.MF_WR={bar:function(M,rh,B){return enBar(M,rh,B)+wrBar(M,rh,B);}")
# 突撃・離脱
rep("if(lv)a.floor=lv;\n","if(lv)a.floor=lv;var _eu=eh&&enIn(eh);if(_eu)a.ent='under';\n")
rep("var fx=ASLFULL_FORT_STEP(a,n.bd,n.col,n.row,c,up);if(fx&&fx.driftCross)all=true;else if(fx&&fx.cost!=null)c=fx.cost;","var fx=ASLFULL_FORT_STEP(a,n.bd,n.col,n.row,c,up);if(fx&&fx.driftCross)all=true;else if(fx&&fx.cost!=null)c=fx.cost-(_eu&&!fx.trenchLink?1:0);")
rep("if(avNo(M,n))return;\n  if(mnAdvStop(M,n))return;","if(avNo(M,n))return;\n  if(mnAdvStop(M,n))return;M._enI=enAdvIn(M,n);")
rep("rtDraw();wrLand(M.eh);if(mnAdvIn","rtDraw();var _el=enLand(M,n,M.eh);if(_el)_av=_el+(_av?'　'+_av:'');wrLand(M.eh);if(mnAdvIn")
rep("+avBar(MF_ADV)+","+avBar(MF_ADV)+enAdvBar(MF_ADV)+")
# LATW
rep("function rfOrd(isL,isV){if(isL||IJ.terrOnly)return '';","function rfOrd(isL,isV){if(IJ.terrOnly)return '';if(isL)return rfLat();")
rep("window.mfOsCh=function(k){var th=S.gun.th_result,","window.mfOsCh=function(k){var th=osTh(),")
rep("function osCh(T,U,O,ci,raw,ht){var th=S.gun.th_result,","function osCh(T,U,O,ci,raw,ht){var th=osTh(),")
rep("ほかはふつうの命中として手で見る(C3.74)","下の「目標ごとの結果」で選ぶ(C3.74)")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.629"','APP_VERSION="ASLFULL-v0.630"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
