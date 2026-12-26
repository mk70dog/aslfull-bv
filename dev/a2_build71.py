import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('wd_glue.js')+"function ccDraw(){var G=CCG;")
rep("try{smTick();}catch(e){console.log('rf smTick',e);}","try{smTick();}catch(e){console.log('rf smTick',e);}try{wdTick();}catch(e){console.log('rf wdTick',e);}")
rep("else if(RY.mode==='smk')P.innerHTML=X+skHTML();","else if(RY.mode==='smk')P.innerHTML=X+skHTML();\n  else if(RY.mode==='wx')P.innerHTML=X+MF_WND.html();")
rep("if(k==='smk'){mfSkOpen();return;}","if(k==='smk'){mfSkOpen();return;}if(k==='wx'){mfWndOpen();return;}")
rep("['煙幕を置く','煙幕',\"mfHqGo('smk')\",'new'],","['煙幕を置く','煙幕',\"mfHqGo('smk')\",'new'],['風と漂う煙','煙幕',\"mfHqGo('wx')\",'new'],")
rep("h+=sec('置く煙の種類');","if(window.MF_WND)h+=it('smoke','風: '+MF_WND.lab(),'強さ・向き・Wind Change DR(B25.6)。漂う煙はここから自動(A24.61)',\"mfRmClose();mfWndOpen()\");h+=sec('置く煙の種類');")
rep("漂う煙(A24.61)は手で。","漂う煙(A24.61)も、風を決めておけば自動。")
rep("'vcCtl','tbHexes'],NM_MAP_ARR","'vcCtl','tbHexes','wx'],NM_MAP_ARR")
rep("'wireHexes','setDc'];","'wireHexes','setDc','setDcM'];")
rep('tbHexes:S_LOS.tbHexes,setDc:S_LOS.setDc,','tbHexes:S_LOS.tbHexes,setDc:S_LOS.setDc,setDcM:S_LOS.setDcM,wx:S_LOS.wx,')
# Set DC
rep("DCG=null;mfDcOpen();DCG.from=h;DCG.fsd=sd;","DCG=null;mfDcOpen();DCG.from=h;DCG.fsd=sd;DCG.eh=eh;")
rep("if((nmSuDcList(o.eh.grp)||[]).length||","if((nmSuDcList(o.eh.grp)||[]).length||Object.keys(S_LOS.setDc||{}).length||")
rep("+bt(D.way==='throw','投げる(射撃フェイズ、A23.6)',\"mfDcSet('way','throw')\"));","+bt(D.way==='throw','投げる(射撃フェイズ、A23.6)',\"mfDcSet('way','throw')\")+bt(D.way==='set','仕掛ける(Set、MPh、A23.7)',\"mfDcSet('way','set')\")+bt(D.way==='det','Set DC を起爆',\"mfDcSet('way','det')\"));if(D.way==='set'||D.way==='det')return h+'<div class=\"rmNote\">Set DC は、仕掛けた後のプレイヤーターンの味方の射撃フェイズに、仕掛けた Good Order の部隊(かその HS)が、LOS のある 2〜6 ヘクスの所から NTC に合格して起爆する(A23.7)。</div>';")
rep("function dcStages(){var D=DCG,","function dcStages(){var D=DCG;if(D.way==='set'||D.way==='det')return '';var ")
rep("DC を使う兵士を選んでください</span></span></div>';\n","DC を使う兵士を選んでください</span></span></div>';\n  if(D.way==='set')return h+sdSetH();if(D.way==='det')return h+sdDetH();\n")
rep("function dcClr(){var D=DCG;D.obD='';","function dcClr(){var D=DCG;D.obD='';D.sdr=0;D.sdD='';D.ntc=0;D.sfr=0;D.sqD='';")
rep("if(k==='way'||k==='tgt'||k==='u'){","if(k==='way'||k==='u')D.sq=null;if(k==='way'||k==='tgt'||k==='u'){")
rep("var foot=lkUnits(h,sd,0,1).filter(function(u){return rfCl(u.lk.g,u)==='f'&&","var foot=lkUnits(h,sd,0,1).filter(function(u){return rfCl(u.lk.g,u)==='f'&&(!O.uf||O.uf(u))&&")
rep("if(h.lv)return out;var W=lkVehs(h,sd)","if(h.lv||O.noV)return out;var W=lkVehs(h,sd)")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.605"','var APP_VERSION="ASLFULL-v0.606"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
