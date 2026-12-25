import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/pw_glue.html',encoding='utf-8').read()
# 記録(勝利条件と一緒に同期)
rep("if(!o.v)o.v={};return o;}","if(!o.v)o.v={};if(!o.p)o.p={};return o;}")
rep("o.vcCtl={sc:s.sc,c:c,v:s.v};","o.vcCtl={sc:s.sc,c:c,v:s.v,p:s.p};")
rep("{['c','v'].forEach(function(f){Object.keys(b[f]||{})","{['c','v','p'].forEach(function(f){Object.keys(b[f]||{})")
rep("window.MF_VC={def:def,","window.MF_VC={st:st,def:def,")
# VP: 終了時は 2 倍(A26.222)
rep("function cv(k){var r=st().v[k];return r?r.v:0;}","function cvR(k){var r=st().v[k];return r?r.v:0;}\nfunction cv(k){return cvR(k)+(UIS.end&&window.MF_PW?MF_PW.extra(k):0);} /* 捕虜は終了時に 2 倍 */")
rep("UIS.q=0;try{var r=D.e();r.q=UIS.q;return r;}catch(e){console.log('vcE',e);return null;}}","UIS.q=0;UIS.end=1;try{var r=D.e();r.q=UIS.q;return r;}catch(e){console.log('vcE',e);return null;}finally{UIS.end=0;}}")
rep("if(cv('n:plus')>0&&o.w==='SOV')o.pt='SOV';return o;","if(cv('n:plus')>0&&cvR('cv:SOV')>=16+cv('n:plus'))o.pt='SOV';return o;")
rep("+cv(v.k)+'</b>'+b('+1'","+cv(v.k)+(window.MF_PW&&MF_PW.extra(v.k)?'<small>+'+MF_PW.extra(v.k)+'</small>':'')+'</b>'+b('+1'")
rep("ex&&x.broken?0:uv(x.label,x.kind,x.nat||d.nat));},0);}","ex&&x.broken?0:uv(x.label,x.kind,x.nat||d.nat));},0)+(ex&&window.MF_PW?MF_PW.exLoad(e).reduce(function(a,r){return a+r.vp;},0):0);}")
rep("var A=nmSideList(sd),j=A.indexOf(e);if(j>=0)A.splice(j,1);if(e.grp&&!e.veh)try{","if(window.MF_PW&&e.grp&&!e.veh)MF_PW.exLoad(e).forEach(function(r){r.s='x';r.at=Date.now();});var A=nmSideList(sd),j=A.indexOf(e);if(j>=0)A.splice(j,1);if(e.grp&&!e.veh)try{")
# 白兵戦の捕獲
rep("if(e.gone){x.gone=true;x.log.push(e.t);return;}x.conc=false;","if(e.gone){x.gone=true;if(e.t==='捕虜')e.cp={l:x.lbl,l0:x.lbl};x.log.push(e.t);return;}x.conc=false;")
rep("if(e.cap){x.gone=true;x.log.push('捕虜');}","if(e.cap){x.gone=true;e.cp={l:x.lbl,l0:x.lbl};x.log.push('捕虜');}")
rep("x.log.push((e.cap?'捕虜: ':'損耗: ')+x.lbl+(to?' → '+to:' 除去'));if(to)x.lbl=to;else x.gone=true;","x.log.push((e.cap?'捕虜: ':'損耗: ')+x.lbl+(to?' → '+to:' 除去'));if(e.cap)e.cp={l:to||x.lbl,l0:x.lbl};if(to)x.lbl=to;else x.gone=true;")
rep("ccDoEff(e);G.done1=true;","ccDoEff(e);if(window.MF_PWCC)MF_PWCC(e,G,false);G.done1=true;")
rep("ccDoEff(E);ccBskEnd();G.applied=true;try{saveState();}catch(e){}ryDraw();}","ccDoEff(E);if(window.MF_PWCC)MF_PWCC(E,G,!sq);ccBskEnd();G.applied=true;try{saveState();}catch(e){}ryDraw();if(window.MF_PWCC2)MF_PWCC2(G);}")
rep("'捕虜の扱い・降伏・No Quarter は旧タブ',\"mfRyClose();mfOld('aphcc');S.aphccSub='a20';Draw()\"","'捕虜の扱い(渡す・放す・逃げる)・No Quarter',\"mfPwOpen()\"")
# 潰走の降伏
rep("window.MF_RT={s:function(){return RT;},R:function(){return RT.R;}};","window.MF_RT={s:function(){return RT;},R:function(){return RT.R;}};window.MF_RTRE=function(){rtBanner();};")
rep("h+='<div class=\"rtRow\" style=\"font-size:12px\">'+t.join('　')+'</div>';}\n    else h+=","h+='<div class=\"rtRow\" style=\"font-size:12px\">'+t.join('　')+'</div>';if(RT.lk&&window.MF_PWRT)h+=MF_PWRT();}\n    else h+=")
rep("(A20.21、降伏は旧タブ)","(A20.21)")
rep("function lkSync(G,U){","window.MF_LKS=function(G,U){lkSync(G,U);};\nfunction lkSync(G,U){")
# Heat of Battle
rep("h.t.push('隣の敵に降伏: 地図から外した。捕虜の扱いは A20');","h.t.push((window.MF_PWHOB&&MF_PWHOB(x))||'隣の敵に降伏: 地図から外した。捕虜の扱いは A20');")
# メニュー
rep("if(window.MF_VC)h+=MF_VC.row(o.sd,eh);if(window.MF_ON","if(window.MF_VC)h+=MF_VC.row(o.sd,eh);if(window.MF_PW)h+=MF_PW.row(o.sd,eh);if(window.MF_ON")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.584"',r'\1"ASLFULL-v0.585"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.585"' in s
open(p,'w',encoding='utf-8').write(s)
