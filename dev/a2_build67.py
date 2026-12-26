import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




i=s.index("/* ---- 除去(B24.74) ---- */");j=s.index("/* ---- HE の集中 FFE・爆弾(B28.62)");s=s[:i]+R('cl_glue.js')+s[j:]
rep("if([0,1,2,3,4,5].every(function(d){return mnTbAt(k,d);})){mnDel(k);","if(mnHas(k)&&[0,1,2,3,4,5].every(function(d){return mnTbAt(k,d);})){mnDel(k);")
rep("var L=mnPend(),p=rdPh();if(L.length&&p==='ccph'&&id!=='ccph'&&!window.MN_SKIP)","var p=rdPh(),L=clrPend(p);if(L.length&&id!==p&&!window.MN_SKIP)")
rep("btToast('除去の DR がまだです: '+L.map(mnNm).join('・')+'(CCPh の終わり、B24.74)。振らずに進むなら、もう一度押す');mfClrOpen(L[0]);return;","btToast('除去の DR がまだです: '+L.map(clNm).join('・')+'(B24.7)。振らずに進むなら、もう一度押す');mfClrOpen(L[0].k,L[0].t,L[0].i);return;")
rep("if(id==='ccph'&&mnPend().length)btToast('除去の DR: '+mnPend().map(mnNm).join('・')+'。CCPh の終わりに、部隊のメニューから(B24.74)');","if(id==='ccph'&&clrPend('ccph').length)btToast('除去の DR: '+clrPend('ccph').map(clNm).join('・')+'。CCPh の終わりに、部隊のメニューから(B24.7)');")
rep("function mnBarAsk(M,B){","window.MF_WR={bar:function(M,rh,B){return wrBar(M,rh,B);},menu:function(H){return wrMenu(H);},row:function(H){return wrRow(H);}};\nfunction mnBarAsk(M,B){")
# 部隊のメニュー(地雷がないヘクスでも除去の行を出す)
# 保存
rep("tbHexes:S_LOS.tbHexes,","tbHexes:S_LOS.tbHexes,setDc:S_LOS.setDc,")
rep("'pillHexes','wireHexes'];","'pillHexes','wireHexes','setDc'];")
# 移動
rep("if(_vs&&_vs.err){S_LOS.routeError=_vs.err;","if(isVeh&&info&&window.MF_WRV&&!(_vs&&_vs.err))_vs=MF_WRV(_vs,rtBoardId,col,row,S_LOS.mfVehicleId);if(_vs&&_vs.err){S_LOS.routeError=_vs.err;")
rep("if(_vs.out)_hx.bogOut=_vs.out;} /* v599 */","if(_vs.out)_hx.bogOut=_vs.out;if(_vs.wr){_hx.vwire=1;_hx.bogRequired=true;}} /* v599 */")
rep("B.x.elev=!!o.elev;","B.x.elev=!!o.elev;B.x.wire=!!o.wire;")
rep("elev:elev,mired:","elev:elev,wire:mode==='chk'&&!out&&!!(L&&L.vwire),mired:")
rep("btToast('林・建物・瓦礫・墓地なのでボグ判定(D8.21)');","btToast((rh[n-1].vwire?'鉄条網':'林・建物・瓦礫・墓地')+'なのでボグ判定(D8.21)');")
rep("vEndNow(M,true,nm+': ボグ。すぐ止まり MPh 終わり(D8.21)。この MPh の残りは移動目標(D8.4)');return;}M.chk=null;","vEndNow(M,true,nm+': ボグ。すぐ止まり MPh 終わり(D8.21)。この MPh の残りは移動目標(D8.4)');return;}try{MF_WRB(M,R,B,v);}catch(e){}M.chk=null;")
rep("  if(window.MF_PW)try{ext=MF_PW.bar(M,rh,B)+ext;}","  if(window.MF_WR)try{ext=MF_WR.bar(M,rh,B)+ext;}catch(e){console.log('rf wrBar',e);}\n  if(window.MF_PW)try{ext=MF_PW.bar(M,rh,B)+ext;}")
rep("        if(S_LOS.mfEntityType==='vehicle')return h;\n        var w=wset()","        var w=wset()")
rep("((S_LOS.route&&S_LOS.route.hexes)||[]).forEach(function(c){ if(c.wire)st[","(S_LOS.mfEntityType!=='vehicle'&&(S_LOS.route&&S_LOS.route.hexes)||[]).forEach(function(c){ if(c.wire)st[")
# 突撃
rep("  if(mnAdvStop(M,n))return;","  if(wrAdvNo(M))return;\n  if(mnAdvStop(M,n))return;")
rep("rtDraw();if(mnAdvIn(M.eh,M.h,n))return;","rtDraw();wrLand(M.eh);if(mnAdvIn(M.eh,M.h,n))return;")
# ヘクスメニュー
rep("RM.sub==='mine'&&window.MF_MN?","RM.sub==='wire'&&window.MF_WR?head()+it('back','戻る',null,\"mfRmSub(null)\")+sec('鉄条網・道路封鎖・Set DC')+MF_WR.menu(H):RM.sub==='mine'&&window.MF_MN?")
rep("  h+=it('mark',mk?'このヘクスのマークを外す'","  if(window.MF_WR)h+=it('mark','鉄条網・道路封鎖・Set DC','ここ: '+esc(MF_WR.row(H)),\"mfRmSub('wire')\");\n  h+=it('mark',mk?'このヘクスのマークを外す'")
# OBA
rep("(q?mnObB(i,x):'')","(q?mnObB(i,x)+wrObB(i,x):'')")
rep("""  if(m.kind==='SMOKE')return '<div class="rmNote">煙幕 FFE: 攻撃はせず、爆風範囲の各ヘクスに SMOKE を置く(C1.71)。泥・深雪・湿地・水の障害物、雨・強風では置けない。盤外のヘクスは効果なし。</div>';""","  if(m.kind==='SMOKE')return obSmHTML(s,i);")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.601"','var APP_VERSION="ASLFULL-v0.602"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
