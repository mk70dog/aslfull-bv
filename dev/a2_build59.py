import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/rf_glue.js',encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",g+"function ccDraw(){var G=CCG;")
# FP の倍率
rep("if(!f||!f.aslMount)return 1;\n","if(!f||!f.aslMount)return 1;\n    if(f.aslMountK!=null)return f.aslMountK;\n    var af=!!(typeof S!=='undefined'&&S.fireSub==='afph'); /* 動いた後の AFPh の ½ は FP の計算に入っている(D3.31・D6.63) */\n")
rep("if(m==='truck')return 0.5;\n    if(m==='ht')return mv?0.5:1;\n    if(m==='rider')return mv?0.25:0.5;","if(m==='truck')return mv&&!af?0.25:0.5;\n    if(m==='ht')return mv&&!af?0.5:1;\n    if(m==='rider')return mv&&!af?0.25:0.5;")
rep("  if(X.mount){F.aslMount=X.mount;F.aslMountMoved=!!X.mountMoved;}\n","  if(X.mount){F.aslMount=X.mount;F.aslMountMoved=!!X.mountMoved;}rfFx(F);\n")
rep("tags.push('乗車中 ×'+({truck:'½',ht:F.aslMountMoved?'½':'1',rider:F.aslMountMoved?'¼':'½'})[F.aslMount]);","tags.push('乗車中 ×'+({1:'1',0.5:'½',0.25:'¼',0.125:'⅛'})[ASLFULL_MOUNT_FACTOR(F)]);")
rep("if(F.aslMount==='ht'||F.aslMount==='rider')h+=it('車両の移動','動いた・Motion なら HT は ½、Rider は ¼',","if(F.aslMount)h+=it('車両の移動','動いた・Motion なら さらに ½(D2.42・D3.31。AFPh の ½ は FP に入っている)',")
rep("ht:'車両が動いたら Bounding Fire で ½(D6.63)。撃つには CE(D6.62)。撃てる SW は LMG・PIAT・投擲 DC だけ',rider:'SW は使えない。FP ½、車両が動いた・Motion なら ¼(D6.22)'})[F.aslMount]+'</div>';","ht:'車両が動いたら Bounding Fire で ½(D6.63)。撃つには CE(D6.62)。撃てる SW は LMG・PIAT・投擲 DC だけ',rider:'SW は使えない。FP ½、車両が動いた・Motion なら ¼(D6.22)'})[F.aslMount]+(F.aslMountK!=null?'　いまは地図から自動':'')+'</div>';")
# 撃つ側を選ぶ
rep("L.forEach(function(e){var d=null;if(e.grp){try{d=nmGeList(e.grp);}catch(x){}}var nat=","L.forEach(function(e){if(e.grp&&!e.veh&&!e.gun&&e.rd&&rfRole(h)&&rfSkip(h,e)||e.grp&&!e.veh&&!e.gun&&!e.rd&&rfRole(h)==='A'&&rfSkip(h,e))return;if(e.rd)st.rd=1;var d=null;if(e.grp){try{d=nmGeList(e.grp);}catch(x){}}var nat=")
rep("try{id=nmGeSwBase(u).id||u;}catch(x){id=String(u).replace(/_\\d+$/,'');}add(st.sw,id);});","try{id=nmGeSwBase(u).id||u;}catch(x){id=String(u).replace(/_\\d+$/,'');}if(rfSw(h,e,id))add(st.sw,id);});")
rep("if(st.nat==='GER'&&window.NM_IJPF!==0&&","if(st.nat==='GER'&&!st.rd&&window.NM_IJPF!==0&&")
rep("function fgOk(){if(window.NM_FG===false)return [];","function fgOk(){if(window.NM_FG===false||rfNoFg())return [];")
rep("  try{if(window.NM_IJSWI!==0)Object.keys(sa.sw||{})","  try{L+=rfRow();}catch(e){console.log('rfRow',e);}\n  try{if(window.NM_IJSWI!==0)Object.keys(sa.sw||{})")
# 結果
rep("if(mr&&(IJ.tAuto||sb&&!IJ.terrOnly))R+=","var rfR=null;try{rfR=rfRes(F,res);}catch(e){console.log('rfRes',e);}if(rfR!=null)R+=rfR;else if(mr&&(IJ.tAuto||sb&&!IJ.terrOnly))R+=")
rep("　乗員の MC は盤上で(ライト版)');}}","　乗員の MC は盤上で(ライト版)');}}\n    try{h+=rfSpec(lw?G.tgtVehId:g.tgtVehId,fp,ir.dr,rs);}catch(e){console.log('rfSpec',e);}")
rep("    h+='</div>';}\n  return h;}\n\n/* ---------- v544","    h+='</div>';}\n  else if((lw?G.tgtType==='vehicle':g.tgtType==='ve')&&/^(SHOCK|STUN|KIA)$/.test(rs)){var fp2=0,w2=lw?latwData():null;try{fp2=lw?((w2&&w2.scw)?(w2.infantryBuilding||0):1):gunVttCollatFp(gunData(),g.ammoType);}catch(e){}var hr='';try{hr=rfSpec(lw?G.tgtVehId:g.tgtVehId,fp2,ir.dr,rs);}catch(e){console.log('rfSpec',e);}if(hr)h+=boxH('乗っている部隊(D.8)','')+hr+'</div>';}\n  return h;}\n\n/* ---------- v544")
# 士気チェックへ
rep("fo.mv=M.eh.grp;}}","fo.mv=M.eh.grp;}}if(window.MF_RDCL){fo.rc=MF_RDCL;MF_RDCL=null;if(!sd0){var tR=rfB();if(tR)sd=tR.sd;}}")
rep("U=lkUnits(h,sd,0,1).filter(function(u){return !mv||u.lk.g===mv;}),nt=[],bu=!(fo&&fo.bo)&&window.MF_RD?U.filter(function(u){return MF_RD.bu(u.lk.g);}):[]","U=lkUnits(h,sd,0,1).filter(function(u){return (!mv||u.lk.g===mv)&&(!(fo&&fo.rc)||rfIn(u,fo.rc));}),nt=[],bu=!(fo&&fo.bo)&&window.MF_RD?U.filter(function(u){return u.lk&&rfCl(u.lk.g,u)==='bu';}):[]")
rep("if(fire&&out&&!mv){var U2=","if(fo&&fo.rc)nt.push('対象: '+RF_NM[fo.rc.cl]+(fo.rc.cl==='f'?'':'(D.8)'));if(fire&&out&&!mv&&!(fo&&fo.rc&&fo.rc.cl!=='f')){var U2=")
# 対戦: 区分を相手に送る
rep("window.mfOnOrder=function(t,ci){","window.mfOnOrder=function(t,ci,rc){")
rep("t:t,ci:ci,h:b,i:a0&&","t:t,ci:ci,rc:rc||undefined,h:b,i:a0&&")
rep("if(!q||skip)return;mfMcFromB(q.t,q.ci,","if(!q||skip)return;window.MF_RDCL=q.rc||null;mfMcFromB(q.t,q.ci,")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.593"','var APP_VERSION="ASLFULL-v0.594"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
