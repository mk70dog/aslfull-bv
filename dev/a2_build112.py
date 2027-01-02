import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
def cut(a,b):
    global s
    assert s.count(a)==1,a; i=s.index(a); j=s.index(b,i); s=s[:i]+s[j:]
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
cut("function crCc(x){try{","(function(){var d=prdDel,a=prdAtk;")
cut("function crCcNote(){","window.mfCrCc=function(v){")
rep("function ccDraw(){var G=CCG;",R('ce_glue.js')+"function ccDraw(){var G=CCG;")
# --- CC: その攻撃の攻める側・守る側
rep("prd:prdAtk(A)+(uni?prdDel(D[0]):0)}","prd:(CRV={G:CCG,A:A,D:D},prdAtk(A)+(uni?prdDel(D[0]):0))}")
rep("var _av=avDo(M);M.eh.boardId=H.boardId;","var _av=avDo(M);MF_CRVF(M,n);M.eh.boardId=H.boardId;")
# --- 縁の守りを離れる
rep("if(L.cr!=null)e.st.cr={k:mnK(L),s:L.cr};else delete e.st.cr;}","if(L.cr!=null){e.st.cr={k:mnK(L),s:L.cr};if(L.crX)e.st.cr.x=1;}else delete e.st.cr;}")
rep("return b.c.every(function(e){return crThru(b.h,crOf(e),S_LOS.pxA,S_LOS.pxB);})?2:0;}","return b.c.every(function(e){return !crXt(e)&&crThru(b.h,crOf(e),S_LOS.pxA,S_LOS.pxB);})?2:0;}")
rep("'守られる辺を通らないので守りなし(B20.92)')+(b.n.length","b.c.some(crXt)?'縁の守りを離れたので壕の +2 なし(B20.93)':'守られる辺を通らないので守りなし(B20.92)')+(b.n.length")
rep("if(L.cr!=null)return '<div class=\"mvH\" style=\"color:#8fd0a8\">窪地の縁(Crest)。守られる辺へは +1 MF で出られる(B20.93)</div>'+","if(L.crX)return '<div class=\"mvH\" style=\"color:#ffd24a\">縁の守りを離れた(B20.93): 撃たれても壕の +2 なし。守られる辺のヘクスをタップして入る。ここで終わる・混乱・PIN なら窪地の中</div>';if(L.cr!=null)return '<div class=\"mvH\" style=\"color:#8fd0a8\">窪地の縁(Crest)。守られる辺へは +1 MF で出られる(B20.93)</div>'+(M.on&&M.on.asl?'':B('↗ 縁の守りを離れる','mfCrMv(-2)',0,'+1 MF。隣へ入る前にここで撃たれる時(B20.93 例)'))+")
rep("  var c=s<0?crCot(L):2;if(M.enc&&R.hexes.length===1)c*=2;","  if(s===-2&&(L.cr==null||L.crX))return;if(s!==-2&&L.crX)return;var c=s===-2?1:s<0?crCot(L):2;if(M.enc&&R.hexes.length===1)c*=2;")
rep("if(s>=0){h.cr=s;crUp(h,1);}R.hexes.push(h);","if(s>=0){h.cr=s;crUp(h,1);}if(s===-2){h.cr=L.cr;h.crX=1;crUp(h,1);}R.hexes.push(h);")
rep("if(last.cr!=null&&!(last.boardId===bd&&last.col===col&&last.row===row))add+=1;","if(last.cr!=null&&!last.crX&&!(last.boardId===bd&&last.col===col&&last.row===row))add+=1;")
rep("if(crOf(e)==null){delete e.st.cr;return;}if(q==='rtph'","if(crOf(e)==null){delete e.st.cr;return;}if(e.st.cr.x){delete e.st.cr;return;}if(q==='rtph'")
rep("window.MF_IB&&MF_IB.tgt();if(iT){","(window.MF_IB&&MF_IB.tgt()||window.MF_CRX2&&MF_CRX2());if(iT){")
# --- 長屋の角
rep("function ibExits(L){var b=L.ib,","function ibExits(L){var b=L.ib;if(b.rw){var q=b.rw.split(':');return [{boardId:q[0],col:+q[1],row:+q[2]}];}var ")
rep("function ibBar(M,rh,B){if(!M||M.veh||M.atk||M.ld||!rh||!rh.length)return '';var L=rh[rh.length-1],h='';","function ibBar(M,rh,B){if(!M||M.veh||M.atk||M.ld||!rh||!rh.length)return '';var L=rh[rh.length-1],h=rwBarH(M,rh,B);if(L.ib&&L.ib.rw)return h;")
rep("f:L.ib.f,d:L.ib.d,t:rdTk()};else delete st.ib;}","f:L.ib.f,d:L.ib.d,t:rdTk()};else delete st.ib;if(L.ib&&L.ib.rw)st.ib.rw=L.ib.rw;}")
rep(").join('')+bt(P.i==='c','中心',\"mfIbAim('c')\"),'ij2W')+'<div class=\"rmNote\">Bypass 中:",").join('')+(ibOf(e).rw?'':bt(P.i==='c','中心',\"mfIbAim('c')\")),'ij2W')+'<div class=\"rmNote\">'+(ibOf(e).rw?'長屋の仕切りの角(B23.71)':'Bypass 中')+':")
rep("try{if(!last.ib&&ssBar(last,{boardId:bd,col:c,row:r})){","try{if(last.ib&&last.ib.rw&&last.ib.rw===bd+':'+c+':'+r)return {cost:/Rubble/.test(info&&info.name||'')?mc.cost:2,unknown:false,ssBar:1};if(!last.ib&&ssBar(last,{boardId:bd,col:c,row:r})){")
rep("      if(!isVeh&&last&&last.ib&&window.MF_IB){","      if(!isVeh&&last&&window.MF_RWQ){var _rq=MF_RWQ(last,rtBoardId,col,row);if(_rq){S_LOS.routeError=_rq;try{btToast(_rq);}catch(e){}Draw();return false;}} /* v647: B23.71 */\n      if(!isVeh&&last&&last.ib&&window.MF_IB){")
rep("btToast('Bypass のまま移動を終えられません。障害物に入るか、外へ出てください(A4.32)');return;}","btToast(L.ib.rw?'長屋の仕切りの角で移動を終えられません。向こうのヘクスに入るか、「1ヘクス取り消す」で戻ってください(B23.71)':'Bypass のまま移動を終えられません。障害物に入るか、外へ出てください(A4.32)');return;}")
rep("function mvBar(M,rh,B){if(!rh||!rh.length||M.atk||M.veh)return '';var L=rh[rh.length-1],","function mvBar(M,rh,B){if(!rh||!rh.length||M.atk||M.veh||rh[rh.length-1].ib)return '';var L=rh[rh.length-1],")
rep("r=oE.apply(this,arguments);if(c)btToast('このヘクスの敵の隠蔽は、","_e=M.eh,_w=L.ib.rw,r=oE.apply(this,arguments);if(_w&&_e.st&&_e.st.ib){delete _e.st.ib;rdSave();Draw();}if(c)btToast('このヘクスの敵の隠蔽は、")
# --- 上の階の Flame
rep("h=pbRow(g,e)+brURow(g,e)+crRow(g,e);if(window.MF_FL&&MF_FL.of(e))return h;","h=pbRow(g,e)+brURow(g,e)+crRow(g,e);if(window.MF_FL&&MF_FL.of(e))return clFlRow(g,e,h);")
rep("function clNm(c){return mnNm(c.k)+' の'+CLT[c.t||'mine'].n;}","function clNm(c){var l=c.t==='flame'?clLv(c.i):0;return mnNm(c.k)+(l?' '+MF_FL.nm(l):'')+' の'+CLT[c.t||'mine'].n;}")
rep("lkUnits({bd:p[0],col:+p[1],row:+p[2],lv:0},rdSd(e),0,0).forEach(function(u){if(u.lk.g===e.grp)o.push(u);});});return {E:E,","lkUnits({bd:p[0],col:+p[1],row:+p[2],lv:CLG.ty==='flame'?clLv(CLG.i):0},rdSd(e),0,0).forEach(function(u){if(u.lk.g===e.grp)o.push(u);});});return {E:E,")
rep("else if(G.ty==='flame'){delete S_LOS.fireHexes[G.k];if(S_LOS.fireStamp)delete S_LOS.fireStamp[G.k];msg=","else if(G.ty==='flame'){ASLFULL_FIRE_PUT(G.k,clLv(G.i),0);if(!clLv(G.i)&&S_LOS.fireStamp)delete S_LOS.fireStamp[G.k];msg=")
rep("else if(G.ty==='flame'&&f<=6){if(!S_LOS.fireStamp)S_LOS.fireStamp={};S_LOS.fireStamp[G.k]={s:1,t:S.turn.cur+'.'+S.turn.half};","else if(G.ty==='flame'&&f<=6){var _u=clLv(G.i)&&(S_LOS.fireUp||{})[G.k+':'+clLv(G.i)];if(_u)_u.t=S.turn.cur+'.'+S.turn.half;else{if(!S_LOS.fireStamp)S_LOS.fireStamp={};S_LOS.fireStamp[G.k]={s:1,t:S.turn.cur+'.'+S.turn.half};}")
rep(":'','<b>'+esc(mnNm(k))+'</b>');\n  if(!res){L+=it('除去する部隊'",":'','<b>'+esc(mnNm(k)+(fl&&clLv(G.i)?' '+MF_FL.nm(clLv(G.i)):''))+'</b>');\n  if(!res){L+=it('除去する部隊'")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.646','APP_VERSION="ASLFULL-v0.647',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
