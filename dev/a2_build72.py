import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()




rep("function ccDraw(){var G=CCG;",R('rub_glue.js')+"function ccDraw(){var G=CCG;")
rep("else if(RY.mode==='wx')P.innerHTML=X+MF_WND.html();","else if(RY.mode==='wx')P.innerHTML=X+MF_WND.html();\n  else if(RY.mode==='rub')P.innerHTML=X+MF_RUB.html();")
rep("try{wdTick();}catch(e){console.log('rf wdTick',e);}","try{wdTick();}catch(e){console.log('rf wdTick',e);}try{rubSig();}catch(e){}")
# 地図の札・保存・同期
rep("if(mnTbs(k).length)o+=lab(k,-32,'TB','#e8c070');});return o;}","if(mnTbs(k).length)o+=lab(k,-32,'TB','#e8c070');});if(window.MF_RUB)o+=MF_RUB.svg(lab);return o;}")
rep("setDcM:S_LOS.setDcM,wx:S_LOS.wx,","setDcM:S_LOS.setDcM,wx:S_LOS.wx,rubHex:S_LOS.rubHex,")
rep("'vcCtl','tbHexes','wx'],NM_MAP_ARR","'vcCtl','tbHexes','wx','rubHex'],NM_MAP_ARR")
# 地形: 手動補正の表より瓦礫を先に。上の階・同じ建物のヘクスも
rep("  var fixKey=hexId.boardId+':'+hexId.col+':'+hexId.row;\n  if(LOS_HEX_TERRAIN_FIX[fixKey]){","  var fixKey=hexId.boardId+':'+hexId.col+':'+hexId.row;\n  var _rb=(S_LOS.rubHex||{})[fixKey];if(_rb&&!_rb.lv){var _rc=losTerrainCodeByName(_rb.m==='w'?'Wooden Rubble':'Stone Rubble');if(_rc!==null&&LOS_TERRAIN_TABLE[_rc])return LOS_TERRAIN_TABLE[_rc];}\n  if(LOS_HEX_TERRAIN_FIX[fixKey]){")
rep("  function maxFloor(h){\n    if(!h)return 0; if(cache[h.id]!=null)return cache[h.id];","  function maxFloor(h){\n    if(!h)return 0; var _rk=h.boardId+':'+h.col+':'+h.row,_rq=(S_LOS.rubHex||{})[_rk]; if(_rq)return _rq.lv||0; try{ if(window.ASLFULL_RUB_HEXES&&ASLFULL_RUB_HEXES().some(function(x){ return x.bd===String(h.boardId)&&x.col===h.col&&x.row===h.row; }))return 0; }catch(e){} /* 瓦礫の上に建物の階はない(B24.3) */ if(cache[h.id]!=null)return cache[h.id];")
rep("fcache={}, scache={};\n  function bfrac(bd,col,row){\n    var k=bd+':'+col+':'+row; ","fcache={}, scache={}, rvL='';\n  function bfrac(bd,col,row){\n    var k=bd+':'+col+':'+row, _rq=(S_LOS.rubHex||{})[k]; if(_rq&&!_rq.lv)return 0; ")
rep("if(!h)return null; var k0=h.boardId+':'+h.col+':'+h.row; if(scache[k0]","if(!h)return null; if(rvL!==(window.RUBV||'')){ rvL=window.RUBV||''; scache={}; } var k0=h.boardId+':'+h.col+':'+h.row; if(scache[k0]")
rep("  function building(bd,hex){\n    var ck=bd+':'+hex; ","  var _bcv='';\n  function building(bd,hex){\n    if(_bcv!==(window.RUBV||'')){ _bcv=window.RUBV||''; Object.keys(bcache).forEach(function(q){ delete bcache[q]; }); } var ck=bd+':'+hex; ")
# 攻撃の結果に
rep("+rfOrd(isL,false)+(isL?'':rbShot());","+(isL?rubLw():rubGun())+rfOrd(isL,false)+(isL?lwRb():rbShot());")
rep("h+=dcObst(R)+cvDcInf(R)+cvDcSelf(R);","h+=(D.th&&D.dr&&!R.dud?rubRow(dcHk(D.th),D.th.lv,cvLook(D.dr,iftR(R.fp,7).ci),{n:'DC'}):'')+dcObst(R)+cvDcInf(R)+cvDcSelf(R);")
rep("建物を瓦礫にする(B24.11)・Flame を起こす(B25.13)ことがある(A23.41)。","Flame を起こす(B25.13)ことがある(A23.41)。瓦礫になったら Flame は起きない(B24.6)。")
rep("if(/Building|Rowhouse|Multiple|Factory/i.test(clTer(q.k)))h+=okBox(false,'この建物の階は瓦礫になる','Final KIA(A23.71・B24.11)。上の階も。瓦礫は手で');","if(rubBld(q.k))h+=it('この建物の階は瓦礫になる','Final KIA(A23.71・B24.11)。上の階も',obBtn(\"mfRubOpen('\"+q.k+\"',\"+(H.lv||0)+\",0,{n:'Set DC',auto:1})\",'瓦礫にする →'));")
rep("(q?mnObB(i,x)+wrObB(i,x):'')","(q?mnObB(i,x)+wrObB(i,x)+rubOb(i,x):'')")
rep("function wrObB(i,x){","function rubOb(i,x){var k=x.bd!=null?mnK({bd:x.bd,col:x.c,row:x.r}):'',s=obSl()[i],m=s&&s.m,hs=m&&m.hx&&m.hx[x.k],q=hs&&hs.res;if(!k||!q||m.harass||!window.MF_RUB||!rubBld(k))return '';var t=/(\\d+)KIA/.exec(cvLook(q.orig,q.ci)||'');return t?'<button class=\"rmB on\" style=\"width:auto;margin:4px 6px 2px 0\" onclick=\"event.stopPropagation();mfRubOpen(\\''+k+'\\',0,'+t[1]+',{n:\\'OBA\\',rs:1})\">建物が瓦礫になるか(先に dr、B24.11)</button>':'';}\nfunction wrObB(i,x){")
# 手で置く・除去
rep("h+='<div class=\"rmNote\">数: 鉄条網 <b","var _ru=(S_LOS.rubHex||{})[k];h+=rdRow('瓦礫',[['','なし'],['w','木造'],['s','石造']].map(function(z){return '<button class=\"umB'+((_ru?_ru.m:'')===z[0]?' umOn':'')+'\" onclick=\"event.stopPropagation();mfRubSet(\\''+k+'\\',\\''+z[0]+'\\')\">'+z[1]+(_ru&&_ru.lv&&_ru.m===z[0]?'(階 '+_ru.lv+')':'')+'</button>';}).join(''));h+='<div class=\"rmNote\">数: 鉄条網 <b")
rep("sec('鉄条網・道路封鎖・Set DC')","sec('鉄条網・道路封鎖・Set DC・瓦礫')")
rep("h+=it('mark','鉄条網・道路封鎖・Set DC',","h+=it('mark','鉄条網・道路封鎖・Set DC・瓦礫',")
rep("G.all6=[0,1,2,3,4,5].every(function(d){return mnTbAt(G.k,d);});","G.all6=[0,1,2,3,4,5].every(function(d){return mnTbAt(G.k,d);});if(G.ty==='rubble'&&G.all6&&(S_LOS.rubHex||{})[G.k]){delete S_LOS.rubHex[G.k];delete (S_LOS.tbHexes||{})[G.k];}")
rep("瓦礫と TB を取り除く(盤の瓦礫は手で、B24.71)","瓦礫と TB を取り除く(盤に印刷された瓦礫は除去できない、B24.55・B24.71)")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.606"','var APP_VERSION="ASLFULL-v0.607"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
