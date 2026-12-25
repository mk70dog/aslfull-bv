import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/rd_glue.js',encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",g+"function ccDraw(){var G=CCG;")
# 部隊のメニュー・車両のメニュー
rep("if(window.MF_FL)h+=MF_FL.row(o.sd,eh);if(window.MF_ENC)","if(window.MF_RD)h+=MF_RD.gRow(o.sd,eh);if(window.MF_FL)h+=MF_FL.row(o.sd,eh);if(window.MF_ENC)")
rep("  if(a==='mv'){if(window.NM_MVPANEL!==0)mfMvStart(o.sd,eh);mfRmRoute();return;}","  if(a==='mv'){if(window.MF_RD&&MF_RD.noMv(eh))return;if(window.NM_MVPANEL!==0)mfMvStart(o.sd,eh);mfRmRoute();return;}")
rep("  if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);if(window.MF_CON)h+=MF_CON.row(o.sd,eh);if(window.MF_ENC)h+=MF_ENC.row(o.sd,eh);if(window.MF_VC)h+=MF_VC.row(o.sd,eh);\n  var sb=","  if(window.MF_RD)h+=MF_RD.vRow(eh,k);if(window.MF_ON&&MF_ON.hipRow)h+=MF_ON.hipRow(o.sd,eh);if(window.MF_CON)h+=MF_CON.row(o.sd,eh);if(window.MF_ENC)h+=MF_ENC.row(o.sd,eh);if(window.MF_VC)h+=MF_VC.row(o.sd,eh);\n  var sb=")
rep("if(a==='tca'){eh.tca=","if(a==='tca'){if(window.MF_RD&&MF_RD.tca(eh))return;eh.tca=")
rep("S_LOS.wreckHexes[kw]=Math.min(3,(S_LOS.wreckHexes[kw]||0)+1);if(jk>=0)Lk.splice(jk,1);RM.v=null;","S_LOS.wreckHexes[kw]=Math.min(3,(S_LOS.wreckHexes[kw]||0)+1);if(window.MF_RD)MF_RD.dead(eh,'kill',o.sd);if(jk>=0)Lk.splice(jk,1);RM.v=null;")
# 歩兵の移動パネル
rep("if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}","if(window.MF_RD)try{ext=MF_RD.bar(M,rh||[],B)+(M.um?'<div class=\"mvH\" style=\"color:#ffd24a\">降りるまでに '+M.um+'MF 使用済み(全部で 4MF、D6.5)</div>':'')+ext;}catch(e){console.log('rdBar',e);}\n  if(window.MF_ENC)try{ext=MF_ENC.bar(M,rh,cap,u)+ext;}")
rep("var btns=M.atk?'':M.test?B(","var btns=M.atk?'':M.ld?MF_RD.btns(M,B):M.test?B(")
rep("M.atk?'攻撃の結果を入れるまで進めない':over?","M.atk?'攻撃の結果を入れるまで進めない':M.ld?'乗車の途中':over?")
rep("if(!window.MF_PROBE&&MF_MV&&MF_MV.atk&&S_LOS.routeMode){","if(!window.MF_PROBE&&MF_MV&&MF_MV.ld&&S_LOS.routeMode){btToast('乗車の途中です。「乗り終える」か「乗るのをやめる」');return;}}catch(e){}try{if(!window.MF_PROBE&&MF_MV&&MF_MV.atk&&S_LOS.routeMode){")
# 車両の移動パネル
rep("  h+='<div class=\"mvH\">'+(M.stopped?'停止中: 進むには「発進」'","  if(window.MF_RD)h+=MF_RD.vBar(M,B);h+='<div class=\"mvH\">'+(M.stopped?'停止中: 進むには「発進」'")
rep("(M.extra?'　停止・発進'+(M.delay","(M.extra?'　'+(M.ldx||M.uln?'乗り降り・':'')+'停止・発進'+(M.delay")
rep("st.mv=mot?'mot':(u>0?1:st.mv);","st.mv=mot?'mot':(u-(M.ldx||0)>0?1:st.mv);if(M.ldx||M.uln)st.mpu=u;")
rep("function vChkSync(M){","function vChkSync(M){if(window.MF_RD){if(MF_RD.step(M))return;MF_RD.tick();}")
rep("var cur=M.eh.tca!=null?M.eh.tca:M.eh.facing;if(cur===d)return;var q=vTcaChk(M);","var cur=M.eh.tca!=null?M.eh.tca:M.eh.facing;if(cur===d)return;if(window.MF_RD&&MF_RD.tca(M.eh))return;var q=vTcaChk(M);")
rep("var ls=M.sd==='f'?S_LOS.friendHexes:S_LOS.enemyHexes,j=ls?ls.indexOf(eh):-1;if(j>=0)ls.splice(j,1);MF_MV=null;","if(window.MF_VCV)MF_VCV(M.sd,eh);if(window.MF_RD)MF_RD.dead(eh,a,M.sd);var ls=M.sd==='f'?S_LOS.friendHexes:S_LOS.enemyHexes,j=ls?ls.indexOf(eh):-1;if(j>=0)ls.splice(j,1);MF_MV=null;")
# 分割・合流
rep("st:JSON.parse(JSON.stringify(eh.st||{})),grp:nk};if(window.MF_FL)MF_FL.put(ne,MF_FL.of(eh));","st:JSON.parse(JSON.stringify(eh.st||{})),grp:nk};if(eh.rd)ne.rd=deepCopy(eh.rd);if(window.MF_FL)MF_FL.put(ne,MF_FL.of(eh));")
rep("&&(!window.MF_FL||MF_FL.of(e)===MF_FL.of(o.eh)))r.push(e.grp);","&&(!window.MF_FL||MF_FL.of(e)===MF_FL.of(o.eh))&&JSON.stringify(e.rd||0)===JSON.stringify(o.eh.rd||0))r.push(e.grp);")
# 判定
rep("function advWhy(eh){var d=nmGeList(eh.grp),st=eh.st||{},w=[];","function advWhy(eh){var d=nmGeList(eh.grp),st=eh.st||{},w=[];if(eh.rd)w.push('乗車中');")
rep("B=U.filter(function(u){return u.brk;});if(!B.length)return;","B=U.filter(function(u){return u.brk&&!(window.MF_RD&&MF_RD.on(u.lk.g));});if(!B.length){if(U.some(function(u){return u.brk;}))btToast('車両に乗っている混乱した部隊は潰走しなくてよい。降りるなら「車両の下へ潰走」(D6.1)');return;}")
rep("filter(function(u){return !mv||u.lk.g===mv;}),nt=[]","filter(function(u){return !mv||u.lk.g===mv;}),nt=[],bu=!(fo&&fo.bo)&&window.MF_RD?U.filter(function(u){return MF_RD.bu(u.lk.g);}):[]")
rep("if(!U.length&&!fire)return false;if(mv)nt.push('移動フェイズ: 動いている部隊だけに当たる(A8.1)');","if(fire&&bu.length){U=U.filter(function(u){return bu.indexOf(u)<0;});nt.push('BU の装甲 HT に乗っている部隊には別には当たらない(高い所から撃ち下ろす時は手で、D6.61)');}if(!U.length&&!fire)return false;if(mv)nt.push(fo.bo?'飛び降りた部隊の NMC(D6.24)':'移動フェイズ: 動いている部隊だけに当たる(A8.1)');")
rep("O.forEach(function(e){dwTake(lk.g,lk.pid,e);var nm=dwNm(e),mal=false,x=swT(e.id);","var bo=rdAll().some(function(q){return q&&q.grp===lk.g&&q.st&&q.st.bo;});O.forEach(function(e){dwTake(lk.g,lk.pid,e);var nm=dwNm(e),mal=false,x=swT(e.id);if(bo){T1.push(nm+' 除去(D6.24)');return;}")
# 白兵戦
rep("return S0;}\nfunction sqFoeI","rdCc(A,S0.V.A);rdCc(D,S0.V.D);return S0;}\nfunction sqFoeI")
rep("(x.brk||x.pin)){x.rd=null;x.log.push('Bail Out(D6.24)');CCG.log.push(x.lbl+': PIN・混乱したので Bail Out。NMC と SW の故障(dr 4〜6)は手で(D6.24)');}","(x.brk||x.pin)){x.rd=null;rdCcBo(x);x.log.push('Bail Out(D6.24)');CCG.log.push(x.lbl+': PIN・混乱したので Bail Out。NMC は手で。SW の dr は部隊のメニューで(D6.24)');}")
rep("&&V.v.pp!==0)L.push('p');if(!un&&!ht)L.push('r');return L.length?L:['p'];}","&&!(V.v.pp==null&&V.v.listingH&&!prdCar(V)))L.push('p');if(!un&&!ht)L.push('r');return L;}")
# CVP: 乗員が生き残ったら −2(A26.211)
rep("window.MF_VCV=function(sd,e){try{","window.MF_VCB=function(sd,e){try{var D=def(),k='cv:'+natOf(sd==='f'?'e':'f');if(((D&&D.V)||[]).some(function(x){return x.k===k;})){var n=e.capd&&window.MF_PRD?MF_PRD.vp(e):2;setV(k,Math.max(0,cv(k)-n));}}catch(z){console.log('vcb',z);}};\nwindow.MF_VCV=function(sd,e){try{")
# 対戦: 手番でない時は止める
rep("var oVm=window.mfVMvStart;window.mfVMvStart=function(sd){if(stop(mvWhy(sd)))","window.MF_MVSTOP=function(sd){return stop(mvWhy(sd));};\nvar oVm=window.mfVMvStart;window.mfVMvStart=function(sd){if(stop(mvWhy(sd)))")
# ターンの終わり・札
rep("if(eh.st.mvRt)delete eh.st.mvRt;if(eh.st.pin)","if(eh.st.mvRt)delete eh.st.mvRt;['mfU','noLv','mpu'].forEach(function(k){if(eh.st[k]!=null)delete eh.st[k];});if(eh.st.pin)")
rep("cT('fanatic','Fan'); ","cT('fanatic','Fan');if(eh.rd)o.push(eh.rd.k==='r'?'上に乗車':'乗車'); ")
rep("'CX':['CX','','#f0ead6','#111'],'DM'","'CX':['CX','','#f0ead6','#111'],'乗車':['PAS-','SNGR','#1c5aa8','#fff'],'上に乗車':['RIDER','','#1c5aa8','#fff'],'DM'")
import sys;sys.path.insert(0,'/home/claude/work/a2');import rt;rt.apply(rep)
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.592"','var APP_VERSION="ASLFULL-v0.593"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
