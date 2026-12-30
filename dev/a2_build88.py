import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('sr_glue.js')+"function ccDraw(){var G=CCG;")
# 階の覚え: シナリオの SSR で地形が変わったら捨てる。Level 3(B23.24)を足す
rep("var FL={41:1,51:1,42:2,52:2}, cache={};\n  function maxFloor(h){\n","var FL={41:1,51:1,42:2,52:2,43:3}, cache={}, sstv='';\n  function maxFloor(h){\n    if(sstv!==(window.SSTV||'')){ sstv=window.SSTV||''; cache={}; } /* v623 SSR の地形 */\n")
rep("var m=0; [1,2].forEach(function(f){ if(tot&&(cnt[f]||0)/tot>=0.05)m=f; });","var m=0; [1,2,3].forEach(function(f){ if(tot&&(cnt[f]||0)/tot>=0.05)m=f; });")
rep("var BLD={40:1,41:1,42:1,50:1,51:1,52:1,203:1,206:1}, fcache={}, scache={}, rvL='';\n  function bfrac(bd,col,row){\n","var BLD={40:1,41:1,42:1,43:1,50:1,51:1,52:1,203:1,206:1}, fcache={}, scache={}, rvL='', sstv2='';\n  function bfrac(bd,col,row){\n    if(sstv2!==(window.SSTV||'')){ sstv2=window.SSTV||''; fcache={}; }\n")
rep("if(rvL!==(window.RUBV||'')){ rvL=window.RUBV||''; scache={}; }","if(rvL!==(window.RUBV||'')+(window.SSTV||'')){ rvL=(window.RUBV||'')+(window.SSTV||''); scache={}; }")
rep("if(_bcv!==(window.RUBV||'')){ _bcv=window.RUBV||'';","if(_bcv!==(window.RUBV||'')+(window.SSTV||'')){ _bcv=(window.RUBV||'')+(window.SSTV||'');")
# 階段: Level 3 のヘクスは SSR に階段の指定がないので固有の階段(B23.24)
rep("if(m===1)return true;return a.STAIRS","if(m===1||m===3)return true;return a.STAIRS")
# SSR の小窓に「地図に反映」の印
rep("+(i+1)+'</span><span>'+esc(t)+'</span></div>';}).join('');","+(i+1)+'</span><span>'+esc(t)+(window.MF_SSRT&&MF_SSRT.done(i+1)?' <b style=\"color:#7fe08a;white-space:nowrap\">✓ 地形は地図に反映</b>':'')+'</span></div>';}).join('');")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.622"','var APP_VERSION="ASLFULL-v0.623"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
s=open(p,encoding='utf-8').read()
# 麦畑(B15.1)・墓地(B18.1)のヘクスで、中心の点の画素だけ開豁地(小道)になっている所: 絵が入っていればその地形(3Z4 はルールの例)
rep("  return losTerrainInfoAt(hexId.boardId,cx,cy);\n}\n// LOS判定コア","  var ctI=losTerrainInfoAt(hexId.boardId,cx,cy);\n  if(ctI&&tot&&/^(Open Ground|Path)$/.test(ctI.name)){ /* v623 B15.1(例 3Z4)・B18.1 */\n    if((counts.Graveyard||0)/tot>=0.1)return LOS_TERRAIN_TABLE[28];\n    if(ctI.name==='Open Ground'&&(counts.Grain||0)/tot>=0.3)return LOS_TERRAIN_TABLE[24];\n  }\n  return ctI;\n}\n// LOS判定コア")
open(p,'w',encoding='utf-8').write(s)
