import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
def cut(a,b):
    global s
    i=s.index(a); assert s.count(a)==1,a; j=s.index(b,i); s=s[:i]+s[j:]
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
# 前の版の関数を ch_glue の物に置き換える
cut("/* 砲の結果を出した時(rfOrd)。","/* 壕: 砲撃・OVR は +4")
cut("function hfOut(q,o){","function fuAll(q){")
rep("window.MF_HF={all:fuAll,x:hfX,gun:hfGun};\n","")
rep("function ccDraw(){var G=CCG;",R('ch_glue.js')+"function ccDraw(){var G=CCG;")
# --- 撃つ側: CH の組(hc 1=CH を受けた部隊、0=ふつうの命中)
rep("rfBtn(r,c,{cl:'f',v:null,pk:z[0].map(osK)})","rfBtn(r,c,{cl:'f',v:null,hc:z[1],pk:z[0].map(osK)})")
rep("rc=mv?{cl:'f',v:null,g:mv.grp}:{cl:'f',v:null};\n  if(th.isCH&&U.length>1)","rc=mv?{cl:'f',v:null,g:mv.grp}:{cl:'f',v:null};\n  try{hfLat(L,r,th,c,cn,ft);}catch(e){console.log('hfLat',e);}\n  if(th.isCH&&U.length>1)")
rep("function rfOrd(isL,isV){if(IJ.terrOnly)return '';","function rfOrd(isL,isV){window.MF_ORG={no:1};if(IJ.terrOnly)return '';")
# 小火器: FFMO 付き・火炎放射器(TEM は効かない、B27.3)・砲撃の CH
rep("window.MF_ORX=function(t,ci,o,rc){if(o)return o.ch||o.cell&&!iftKind(o.cell)?undefined:","window.MF_ORX=function(t,ci,o,rc){if(rc&&rc.x)return rc.x;if(rc&&rc.mn)return {z:1};if(o)return o.ch?{z:2}:o.cell&&!iftKind(o.cell)?undefined:")
rep("||(iftKind(r.ift.r)||{}).t!==t||F.ffmo||isAllFT(F))return undefined;return {m:r.mod,t:F.tem||0,","||(iftKind(r.ift.r)||{}).t!==t)return undefined;if(isAllFT(F))return {z:1};return {m:r.mod,t:F.tem||0,v:F.ffmo?fireDRM(F)-fireDRM(Object.assign({},F,{ffmo:false}))||undefined:undefined,")
rep("x:ob&&window.MF_ORX?MF_ORX(t,ci,ob):undefined,","x:window.MF_ORX&&(ob||rc&&(rc.x||rc.mn))?MF_ORX(t,ci,ob,rc):undefined,")
# 爆薬・砲撃の行
rep("cvBtn(r0,ci,cvRc(h,sd,b0)),'ij2W');}\n  if(h.lv||O.noV)return out;","cvBtn(r0,ci,cvRc(h,sd,Object.assign({x:hfCv(O,d0,tI,foot)},b0))),'ij2W');}\n  if(h.lv||O.noV)return out;")
rep("cvRc(h,sd,Object.assign({},base,{cl:'f',v:null,xg:enGs(z[3])}))","cvRc(h,sd,Object.assign({},base,{cl:'f',v:null,xg:enGs(z[3]),x:hfCv(O,d,z[1],z[0])}))")
# --- 撃たれる側
rep("U=lkUnits(h,sd).filter(function(u){var k=String(u.lk.g).replace(/^相手/,'');return (!pk||","U0=q.x&&q.x.z,U=lkUnits(h,sd).filter(function(u){var k=String(u.lk.g).replace(/^相手/,'');return (!pk||")
rep("(!xg||xg.indexOf(k)<0);}),L=[];if(!U.length)return null;","(!xg||xg.indexOf(k)<0);}),L=[];if(!U.length||U0===1||U0===2&&U.length<2)return null;if(U0===2)q=Object.assign({},q,{x:undefined});")
rep("o.n+'の +'+o.f+' を使う: '+esc(q.t)+' → '+esc(hfT(o))","o.n+'の +'+o.f+(o.fv?'(FFMO もなし)':'')+' を使う: '+(q.x.c?'CH ':'')+esc(q.t)+' → '+(o.nch?'ふつうの命中 ':'')+esc(hfT(o))")
rep("if(k)N.push(Object.assign({},q,{id:q.id+'i',t:k.t,x:undefined,","if(k)N.push(Object.assign({},q,{id:q.id+'i',t:k.t,ci:z.ci!=null?z.ci:q.ci,x:undefined,")
rep("(q.x.g?'命中 ':'修正後 ')+q.x.m+(z.d?sg(z.d):'')+'='+z.m","(q.x.g?'命中 ':'修正後 ')+q.x.m+(z.d?sg(z.d):'')+(z.fv?'+1(FFMO なし)':'')+'='+z.m")
# --- 突撃工兵の煙幕指数
rep("return q&&!q.hs&&+q.smk||0;}","return q?MF_SMX(u.nat,q):0;}")
rep("function skSquads(n){return (scenarioMmcListForNat(n)||[]).filter(function(u){return (u.smk||0)>0;});}","function skSquads(n){return (scenarioMmcListForNat(n)||[]).filter(function(u){return MF_SMX(n,u)>0;});}")
rep("+'・指数 '+u.smk+'","+'・指数 '+MF_SMX(S0.nat,u)+'")
rep("  var e=u.smk,drm=S0.cx?1:0;","  var e=MF_SMX(S0.nat,u),drm=S0.cx?1:0;")
rep("var u=uData(x.nat||d.nat,x.label,'mmc');return u&&(u.smk||0)>0;","var u=uData(x.nat||d.nat,x.label,'mmc');return u&&MF_SMX(x.nat||d.nat,u)>0;")
rep("var u=uData(x.nat||nat,x.label,'mmc');return u&&(u.smk||0)>0;","var u=uData(x.nat||nat,x.label,'mmc');return u&&MF_SMX(x.nat||nat,u)>0;")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.645','APP_VERSION="ASLFULL-v0.646',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
