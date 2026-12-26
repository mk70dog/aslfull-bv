import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('hz_glue.js')+"function ccDraw(){var G=CCG;")
# 目標ごとの結果
rep("  var foot=lkUnits(h,sd,0,1).filter(function(u){return rfCl(u.lk.g,u)==='f';});\n  if(O.foot&&foot.length){var d0=rev(tI)+dm,","  var foot=lkUnits(h,sd,0,1).filter(function(u){return rfCl(u.lk.g,u)==='f'&&(!O.only||!O.only.veh&&u.lk.g===O.only.grp);});\n  if(O.foot&&foot.length&&(O.only||hzG(h,sd).length))out+=hzFoot(h,sd,O,foot,ci,rev(tI)+dm,sm,base);\n  else if(O.foot&&foot.length){var d0=rev(tI)+dm,")
rep("if(h.lv)return out;var W=lkVehs(h,sd),n=0,mk=0;","if(h.lv)return out;var W=lkVehs(h,sd).filter(function(V){return !O.only||V===O.only;}),n=0,mk=0;")
rep("function rfIn(u,rc){var g=u.lk&&u.lk.g;if(rc.g&&g!==rc.g)return false;","function rfIn(u,rc){var g=u.lk&&u.lk.g;if(rc.g&&g!==rc.g)return false;if(rc.xg&&rc.xg.indexOf(g)>=0)return false;")
rep("if(cvOpp(rc.sd)){mfOnOrdO(t,ci,rc.h,rc);","if(cvOpp(rc.sd)){var ng=function(g){return String(g).replace(/^相手/,'');};if(rc.g)rc.g=ng(rc.g);if(rc.xg)rc.xg=rc.xg.map(ng);mfOnOrdO(t,ci,rc.h,rc);")
rep("lv:0};if(!cvHas(h))return '';var fs=nmSuSide(s.nat)","lv:0};if(!cvHas(h)&&!hzAt(h))return '';var fs=nmSuSide(s.nat)")
rep("fo=f(fs);","fo=f(fs),hq=hzAt(h);")
rep("O.foot=ff?(fo?'both':1):0;o+=cvHex(h,foe,O);O.foot=ff?0:1;","O.foot=ff?(fo&&!hq?'both':1):0;o+=cvHex(h,foe,O);O.foot=ff&&!hq?0:1;")
rep("window.mfObMcB=function(i,x){var hv=cvHas({bd:x.bd,col:x.c,row:x.r}),","window.mfObMcB=function(i,x){var hv=cvHas({bd:x.bd,col:x.c,row:x.r})||hzAt({bd:x.bd,col:x.c,row:x.r,lv:0}),")
# 地雷
rep("if(G.dr){var ci=iftR(fp,7).ci,m=G.dr+dx,r=cvLook(m,ci);","if(G.dr){var ci=iftR(fp,7).ci,m=G.dr+dx-(hzM?2:0),r=cvLook(m,ci);")
rep("(dx?'+1='+m:'')+'・'+fp+' FP'","(dx||hzM?(dx?'+1':'')+(hzM?'−2(危険移動)':'')+'='+m:'')+'・'+fp+' FP'")
rep("  var dx=G.deep?1:0,fp=G.deep?G.fp/2:G.fp,stop=false","  var hz1=!V&&!!(e.st&&e.st.hz),hzM=hz1&&G.hz!==false;if(hz1)L+=it('危険移動','砲を押した部隊。A4.62 は「どの攻撃にも −2」。地雷の章(B28.3)は TEM・FFMO・FFNAM だけを除いている',bt(hzM,'−2',\"mfMn('hz',true)\")+bt(!hzM,'付けない',\"mfMn('hz',false)\"));\n  var dx=G.deep?1:0,fp=G.deep?G.fp/2:G.fp,stop=false")
# FFE に入った
rep("window.ASLFULL_OBA_HEXRES=function(i,r,w){","window.ASLFULL_OBA_FPOF=function(c){return fpOf(c);};\n  window.ASLFULL_OBA_HEXRES=function(i,r,w){")
rep("else if(RY.mode==='mn')P.innerHTML=X+mnHTML();","else if(RY.mode==='mn')P.innerHTML=X+mnHTML();\n  else if(RY.mode==='fe')P.innerHTML=X+feHTML();")
rep("function gpBar(M,rh,B){if(M.veh||M.test||M.atk||M.ld)return '';var h='',","function gpBar(M,rh,B){if(M.veh||M.test||M.atk||M.ld)return '';var h=feBar(M,B),")
rep("if(M.gk)return h;if(!M.test&&mnOn())","if(M.gk)return h;try{h+=feBar(M,B);}catch(e){console.log('rf feBar',e);}if(!M.test&&mnOn())")
# LF
rep('''"mfIjSh('"+x.k+"','"+(x.id||'')+"')");}).join(''));\n  }\n  L+=it('フェイズ',''','''"mfIjSh('"+x.k+"','"+(x.id||'')+"')");}).join(''));\n  if(csh&&csh.k==='gun'&&window.MF_LFNOTE)try{L+=MF_LFNOTE(csh.id);}catch(e){}\n  }\n  L+=it('フェイズ',''')
rep("    if(S.gun.gunId!==gid)Gset('gunId',gid);\n","    if(S.gun.gunId!==gid)Gset('gunId',gid);if(sh.k==='gun')try{MF_GUN.lf(gid);}catch(e){}\n",s.count("    if(S.gun.gunId!==gid)Gset('gunId',gid);\n"))
rep("window.MF_GUN={ibar:gpBar,","window.MF_GUN={lf:lfPrep,ibar:gpBar,")
rep("return !e.tow&&!t.lim&&!t.ti&&!t.nof;});if(ok.length)return false;","return !e.tow&&(!t.lim||gnD(e).lf)&&!t.ti&&!t.nof;});if(ok.length)return false;")
rep("btToast(L[0].tow?'牽引中の砲は撃てません(C10.1)':t.lim?'牽引状態(Limbered)の砲は撃てません(C10.21)。裏面に口径がある砲(LF、C10.24)だけは手で'","btToast(L[0].tow?'牽引中の砲は撃てません(C10.1・C10.24)':t.lim&&!gnD(L[0]).lf?'牽引状態(Limbered)の砲は撃てません(C10.21)'+(/LF\\(/.test(gnD(L[0]).note||'')?'。裏面で撃てる砲(LF)だが、裏面の口径がデータにないので手で(C10.24)':'')")
rep("      if(GN_AST[G.gun])h+='<div class=\"rmNote\">M の下に","      if(g.lf&&!q)h+='<div class=\"rmNote\">牽引状態でも撃てる(LF、C10.24)。裏面: '+lfTx(g)+'。撃破は表の口径で。'+(st.lim?'':'いまは射撃状態なので表の値。')+'</div>';\n      if(GN_AST[G.gun])h+='<div class=\"rmNote\">M の下に")
rep("  if(av('ASLFULL_LF_SET')){var lf=!!(g.lfOn&&g.lfFor===g.gunId);h+=gRow('Limbered Fire','C10.24',","  if(av('ASLFULL_LF_SET')){var lf=!!(g.lfOn&&g.lfFor===g.gunId);h+=gRow('Limbered Fire','C10.24。地図に砲があれば、その状態に合わせる',")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.599"','var APP_VERSION="ASLFULL-v0.600"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
