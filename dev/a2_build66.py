import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('mn_glue.js')+"function ccDraw(){var G=CCG;")
# 保存・引き継ぎ
rep("mineHexes:S_LOS.mineHexes,","mineHexes:S_LOS.mineHexes,mineInf:S_LOS.mineInf,tbHexes:S_LOS.tbHexes,")
rep("NM_MAP_FORT=['entHexes','mineHexes',","NM_MAP_FORT=['entHexes','mineHexes','mineInf',")
rep("'residFP','dropSw','vcCtl'],NM_MAP_ARR","'residFP','dropSw','vcCtl','tbHexes'],NM_MAP_ARR")
rep("['mfU','noLv','mpu','ti','nof','mfg','hz','pw']","['mfU','noLv','mpu','ti','nof','mfg','hz','pw','clr']")
# 移動パネル
rep("""var h='<div class="maBox"><div style="font-size:14px;color:#ff8a65;font-weight:800">🎯 '+esc(M.atk.hx)+' で攻撃を受けています</div><div class="mvH">相手が撃った結果を入れる(移動は一時停止)</div>';""","""var h='<div class="maBox">'+(M.atk.mn?MF_MN.ask(M,B):'<div style="font-size:14px;color:#ff8a65;font-weight:800">🎯 '+esc(M.atk.hx)+' で攻撃を受けています</div><div class="mvH">相手が撃った結果を入れる(移動は一時停止)</div>');""")
rep("""<div style="font-size:13px;color:#ff8a65;font-weight:800">🎯 '+esc(M.atk.hx||'')+' で攻撃を受けています</div>""","""'+(M.atk.mn?MF_MN.ask(M,B):'<div style="font-size:13px;color:#ff8a65;font-weight:800">🎯 '+esc(M.atk.hx||'')+' で攻撃を受けています</div>')+'""")
rep("  h+=R((st.mal?","  var mn=!!M.atk.mn;if(!mn)h+=R((st.mal?")
for q in ['ショック','スタン','スタン・リコール']:rep("  h+=R('"+q+"',","  if(!mn)h+=R('"+q+"',")
rep("相手が撃った結果を選ぶ(移動は一時停止)</div>'","'+(M.atk.mn?'地雷の結果を選ぶ(画面の「反映」を押せば自動)':'相手が撃った結果を選ぶ(移動は一時停止)')+'</div>'")
# 地雷の画面
rep("fp:/^(6|8|12)$/.test(String(s))?s:0,at:0,","fp:/^(6|8|12)$/.test(String(s))?s:0,at:V&&mnVAt(V)?mnI(mnK(e)).at||0:0,")
rep("window.MF_MN={on:mnOn,row:mnRow,","window.MF_MN={on:mnOn,row:function(id,g){return mnRow(id,g)+(g?mnClrRow(g):'');},ask:mnBarAsk,step:mnStep,menu:mnMenu,mrow:mnMenuRow,sq:mnStepQ,dir:mnDir,sd:mnSd,clr:function(){return CLG;},calc:clrCalc,")
rep("else if(RY.mode==='mn')P.innerHTML=X+mnHTML();","else if(RY.mode==='mn')P.innerHTML=X+mnHTML();\n  else if(RY.mode==='clr')P.innerHTML=X+clrHTML();")
# 突撃
rep("  try{nmBkSnap('突撃');}catch(e){}M.eh.boardId=H.boardId;","  if(mnAdvStop(M,n))return;\n  try{nmBkSnap('突撃');}catch(e){}M.eh.boardId=H.boardId;")
rep("MF_ADV=null;advBar();try{saveState();}catch(e){}rtDraw();var od=lkOpp(M.sd),","MF_ADV=null;advBar();try{saveState();}catch(e){}rtDraw();if(mnAdvIn(M.eh,M.h,n))return;var od=lkOpp(M.sd),")
# ヘクスメニュー
rep("RM.sub==='sm'?smHTML(H):RM.sub==='los'","RM.sub==='mine'&&window.MF_MN?head()+it('back','戻る',null,\"mfRmSub(null)\")+sec('地雷原・TB(B28)')+MF_MN.menu(H):RM.sub==='sm'?smHTML(H):RM.sub==='los'")
rep("  h+=it('mark',mk?'このヘクスのマークを外す'","  if(window.MF_MN&&MF_MN.mrow)h+=it('mark','地雷原・TB(B28)','ここ: '+esc(MF_MN.mrow(H)),\"mfRmSub('mine')\");\n  h+=it('mark',mk?'このヘクスのマークを外す'")
rep("sec('ヘクス(残骸・煙幕・火災・マーク)')","sec('ヘクス(残骸・煙幕・火災・地雷・マーク)')")
# OBA
rep("(q&&!q.afv&&x.bd!=null&&window.mfObMcB?mfObMcB(i,x):'')","(q&&!q.afv&&x.bd!=null&&window.mfObMcB?mfObMcB(i,x):'')+(q?mnObB(i,x):'')")
# オンライン
rep("function acked(){var m=X.mv,","window.MF_OPMV=function(){var o=opX();return o&&o.mv;};\nfunction acked(){var m=X.mv,")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.600"','var APP_VERSION="ASLFULL-v0.601"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
