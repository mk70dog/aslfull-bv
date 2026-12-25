import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/enc_glue.html',encoding='utf-8').read()
m=re.findall(r"window\.MF_VC=\{",s);assert len(m)==1
s=s.replace("window.MF_VC={","window.MF_VC={natOf:natOf,",1)
rep("fgL:fgL,pbf:pbf,ents:ents};","fgL:fgL,pbf:pbf,ents:ents,sd:sdOf};")
rep("p:s.p};","p:s.p,q:s.q};"); rep("['c','v','p'].forEach","['c','v','p','q'].forEach")
rep("a[f][k]=x;});});}S_LOS.vcCtl=a;","if(!a[f])a[f]={};a[f][k]=x;});});}S_LOS.vcCtl=a;")
rep("y=a[f][k];if(y&&(y.at||0)>=(x.at||0))return;","y=(a[f]||{})[k];if(y&&(y.at||0)>=(x.at||0))return;")
# 士気チェック
rep("mor=mgMor(x),ld=","mor=mgMor(x)-(window.MF_ENC?MF_ENC.mc(x):0),ld=")
rep("function mgNeed(m,x){var d=","function mgNeed(m,x){var r=mgNeed0(m,x);if(x&&window.MF_ENC&&MF_ENC.mc(x))r.t+='　包囲で士気 −1(A7.7)';return r;}\nfunction mgNeed0(m,x){var d=")
# 潰走
rep("fc=B.some(function(u){return u.dis;})||!!U.enc","fc=B.some(function(u){return u.dis;})||!!U.enc||!!(window.MF_ENC&&MF_ENC.at(K.h,n))")
rep("(U.enc?' on':'')","(U.enc||window.MF_ENC&&o.h&&o.B[0]&&MF_ENC.at(o.h,o.B[0].nat)?' on':'')")
rep("r.intd=!!go.length;","r.intd=!!go.length&&!(window.MF_ENC&&MF_ENC.at(r,d.nat));") # A10.532
rep("var c={cost:b.mc}; if(mf+c.cost>BUD)return; /* 6 MF","var c={cost:b.mc*(window.MF_ENCRT&&path.length===1?2:1)}; if(mf+c.cost>BUD)return; /* 6 MF")
rep("try{RT.R=ASLFULL_RT_API.plan(RT.h0,RT.E,{max:RT.wnd?3:6,hin:RT.H||[]});}catch(e){RT.R=null;RT.err=String(e&&e.message||e);}","try{window.MF_ENCRT=!!(RT.lk&&window.MF_ENC&&MF_ENC.at(RT.h0,RT.nat));RT.R=ASLFULL_RT_API.plan(RT.h0,RT.E,{max:RT.wnd?3:6,hin:RT.H||[]});}catch(e){RT.R=null;RT.err=String(e&&e.message||e);}window.MF_ENCRT=false;")
# 移動・突撃・メニュー・LOS の札
rep("try{ext=MF_FL.bar(M,rh,B)+ext;}catch(e){console.log('flBar',e);}","try{ext=MF_FL.bar(M,rh,B)+ext;}catch(e){console.log('flBar',e);}\n  if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}catch(e){console.log('encBar',e);}")
rep("+u+'/'+(cap||'?')+'MF</div>'","+u+'/'+(cap?(cap<0.1?0:cap):'?')+'MF</div>'")
rep("階の上り下りも前進(A4.7)</div>'","階の上り下りも前進(A4.7)'+(window.MF_ENC&&MF_ADV.eh&&MF_ENC.at(MF_ADV.h,nmGeList(MF_ADV.eh.grp).nat)?'<br><b style=\"color:#ff9a3d\">包囲されているので、入る MF は 2 倍で数える(A7.7)</b>':'')+'</div>'")
rep("if(window.MF_VC)h+=MF_VC.row(o.sd,eh);","if(window.MF_ENC)h+=MF_ENC.row(o.sd,eh);if(window.MF_VC)h+=MF_VC.row(o.sd,eh);",2)
rep("(window.MF_FL?MF_FL.ab():'')","(window.MF_FL?MF_FL.ab():'')+(window.MF_ENC?MF_ENC.ab():'')")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.586"',r'\1"ASLFULL-v0.587"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.587"' in s
open(p,'w',encoding='utf-8').write(s)
