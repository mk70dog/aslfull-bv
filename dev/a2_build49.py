import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/vc_glue.html',encoding='utf-8').read()
rep("'residFP','dropSw'],NM_MAP_ARR","'residFP','dropSw','vcCtl'],NM_MAP_ARR")
# 除去・損耗の CVP
rep("if(u.gone){try{el=el.concat(dwLeave(u)","if(u.gone){if(window.MF_VCK)MF_VCK(u.nat,u.lk.sd,q.x.label,null,u.kind);try{el=el.concat(dwLeave(u)")
rep("var x=q.x;x.label=u.lbl;x.broken=!!u.brk;","var x=q.x;if(window.MF_VCK&&u.kind==='mmc'&&x.label!==u.lbl)MF_VCK(u.nat,u.lk.sd,x.label,u.lbl,'mmc');x.label=u.lbl;x.broken=!!u.brk;")
rep("  if(a==='mv'){mfVMvStart(o.sd,eh);return;}","  if(a==='kill'&&window.MF_VCV)MF_VCV(o.sd,eh);\n  if(a==='mv'){mfVMvStart(o.sd,eh);return;}")
# メニュー
rep("    if(window.MF_FL)h+=MF_FL.row(o.sd,eh);","    if(window.MF_FL)h+=MF_FL.row(o.sd,eh);if(window.MF_VC)h+=MF_VC.row(o.sd,eh);")
rep("  if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);if(window.MF_CON)h+=MF_CON.row(o.sd,eh);\n  var sb","  if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);if(window.MF_CON)h+=MF_CON.row(o.sd,eh);if(window.MF_VC)h+=MF_VC.row(o.sd,eh);\n  var sb")
# 下の帯
rep("white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+esc(sc.vic||'')+'</div>')+'</div>'","white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+(window.MF_VC?MF_VC.sum():'')+esc(sc.vic||'')+'</div>')+'</div>'")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.583"',r'\1"ASLFULL-v0.584"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.584"' in s
open(p,'w',encoding='utf-8').write(s)
