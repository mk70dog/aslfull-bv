import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/un_glue.html',encoding='utf-8').read()
# 独 10-2 の壊乱時士気 9→10(ダルマの実物の写真 2026-12-25、裏面 枠付き 10)
rep('{lbl:"10-2",mor:10,bm:9,cmd:-2,note:"2026-09追加(S27 Cpt Antonov、全シナリオOB照合で発覚)。bmはUSA10-2からの類推暫定値、要確認"}','{lbl:"10-2",mor:10,bm:10,cmd:-2,note:"壊乱時の士気 10(ダルマが実物カウンターで確認、2026-12-25)"}')
# 混乱士気: ソ連軍の指揮官は実物の写真(2026-12-25)、分隊・HS・乗員は国別能力チャート(ASLRB A./G. National Capabilities Chart)。乗員・指揮官の自己回復は A10.6・A10.63
def seg(a,b,L):
    global s
    i=s.index(a); j=s.index(b,i); t=s[i:j]
    for x,y in L:
        assert t.count(x)==1,(x,t.count(x)); t=t.replace(x,y)
    s=s[:i]+t+s[j:]
OK='壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)'; CH='壊乱時の士気は国別能力チャート'
import re as _r
def mm(nat,end,D):
    global s
    i=s.index(nat); j=s.index(end,i); t=s[i:j]
    for lbl,(b0,b1,sr) in D.items():
        k=t.index('{lbl:"'+lbl+'"'); e=t.index('}',k); u=t[k:e]
        assert 'bm:%d,'%b0 in u,(lbl,u); v=u.replace('bm:%d,'%b0,'bm:%d,'%b1)
        if sr: assert 'sr:false' in v; v=v.replace('sr:false','sr:true')
        if lbl[1:2] in '-+' and ',cmd:' in v: v=_r.sub(r'note:"[^"]*"','note:"'+OK+'"',v)
        else: v=_r.sub(r'note:"([^"]*)"',lambda m:'note:"'+m.group(1)+'。'+CH+'"',v)
        t=t[:k]+v+t[e:]
    s=s[:i]+t+s[j:]
G0=s.index('{lbl:"10-2",mor:10,bm:10,cmd:-2,note:"壊乱時の士気 10(ダルマが実物'); GH=s[s.rindex('GER:{',0,G0):][:40]
mm(GH,'SOV:{lbl:"ソ連"',{'9-2':(8,9,0),'9-1':(8,9,0),'8-1':(7,8,0),'8-0':(7,8,0),'7-0':(6,7,0),'6+1':(5,6,0),'2-3-6[C](HS)':(5,4,0),'2-2-8(乗員)':(7,8,1)})
mm('SOV:{lbl:"ソ連"','elr:[',{'6-2-8[E]':(7,8,0),'2-2-6[C](HS)':(5,4,0),'2-2-8(乗員)':(7,8,1),'9-2':(8,9,0),'9-1':(8,9,0),'8-1':(7,8,0),'8-0':(7,8,0),'7-0':(6,7,0),'6+1':(5,6,0)})
i=s.index('NKVD 守備隊は普通'); k=s.rfind('{lbl:"6-2-8[N]"',0,i+900); assert k>0; e=s.index('}',k); u=s[k:e]; assert 'bm:8' in u,u[:300]
s=s[:k]+u.replace('bm:8','bm:9').replace('(+1で仮置き、カウンター要確認)','(チャートで 9)')+s[e:]
i=s.index('NKVD HS(A25.25)。壊乱時士気は仮置き(要確認)'); s=s[:i]+'NKVD HS(A25.25)。壊乱時の士気は国別能力チャートで 8'+s[i+len('NKVD HS(A25.25)。壊乱時士気は仮置き(要確認)'):]
i=s.index('UNITS.GER.mmc.push({lbl:"1-2-7(乗員)"'); e=s.index('}',i); u=s[i:e]; assert 'sr:false' in u; s=s[:i]+u.replace('sr:false','sr:true')+s[e:]
rep("return !!(u&&u.sr)||x.nat==='FIN';","return !!(u&&u.sr)||(x.nat==='FIN'&&!/\\[C\\]/.test(x.lbl||''));") # A10.6: 芬蘭の未熟兵は除く
# 芬蘭軍の指揮官の壊乱時士気(実物の写真 2026-12-25)。8+1 は写真になく暫定のまま
rep('{lbl:"10-1",mor:10,bm:9,cmd:-1,note:"A25.71。bmは暫定値(士気-1)、"+CHK}','{lbl:"10-1",mor:10,bm:10,cmd:-1,note:"A25.71。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
rep('{lbl:"10-0",mor:10,bm:9,cmd:0,note:"A25.71。bmは暫定値、"+CHK}','{lbl:"10-0",mor:10,bm:10,cmd:0,note:"A25.71。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
rep('{lbl:"9-1",mor:9,bm:8,cmd:-1,note:"A25.71。bmは暫定値、"+CHK}','{lbl:"9-1",mor:9,bm:9,cmd:-1,note:"A25.71。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
rep('{lbl:"9-0",mor:9,bm:8,cmd:0,note:"A25.71。bmは暫定値、"+CHK}','{lbl:"9-0",mor:9,bm:9,cmd:0,note:"A25.71。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
rep('{lbl:"8-0",mor:8,bm:7,cmd:0,note:"A25.71。bmは暫定値、"+CHK}','{lbl:"8-0",mor:8,bm:8,cmd:0,note:"A25.71。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
# ソ連軍の政治将校(実物の写真 2026-12-25)
rep('{lbl:"10-0",mor:10,bm:9,cmd:0,note:"政治将校(A25.22)。bmは暫定値、"+CHK}','{lbl:"10-0",mor:10,bm:10,cmd:0,note:"政治将校(A25.22)。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
rep('{lbl:"9-0",mor:9,bm:8,cmd:0,note:"政治将校(A25.22)。bmは暫定値、"+CHK}','{lbl:"9-0",mor:9,bm:9,cmd:0,note:"政治将校(A25.22)。壊乱時の士気はダルマが実物カウンターで確認(2026-12-25)"}')
rep('function rySlotOk(){','window.MF_RYSR=ryHasSR;\nfunction rySlotOk(){')
# カードに ID
rep("""        h+='<div style="background:#0d0d14;border:1px solid #404040;border-left:2px solid '+bc+';border-radius:3px;padding:7px 9px;margin-bottom:4px">';
        // ラベル行""","""        h+='<div data-u="u:'+u.nat+'|'+m.lbl+'" style="background:#0d0d14;border:1px solid #404040;border-left:2px solid '+bc+';border-radius:3px;padding:7px 9px;margin-bottom:4px">';
        // ラベル行""")
rep("""      h+='<div style="background:#0d0d14;border:1px solid #404040;border-left:2px solid '+nc+';border-radius:3px;padding:7px 9px;margin-bottom:4px">';
      h+='<div style="margin-bottom:5px"><span style="font-size:12px;font-weight:bold;color:'+nc+';letter-spacing:0.05em""","""      h+='<div data-u="u:'+u.nat+'|'+s.lbl+'" style="background:#0d0d14;border:1px solid #404040;border-left:2px solid '+nc+';border-radius:3px;padding:7px 9px;margin-bottom:4px">';
      h+='<div style="margin-bottom:5px"><span style="font-size:12px;font-weight:bold;color:'+nc+';letter-spacing:0.05em""")
# このシナリオだけ
rep("var key='ALL'; /* v082","if(window.MF_UNSC){var k1='S:'+window.MF_UNSC;if(!cache[k1])cache[k1]=collect(SCN.filter(function(x){return x.id===window.MF_UNSC;}));return cache[k1];}var key='ALL'; /* v082")
# カウンターの画面: 窓の中でも・14 セグをやめる
rep("if(S.tab!=='cnt')return;","if(S.tab!=='cnt'&&!document.querySelector('#nmTv #aslfullCntHost'))return;")
rep("var host=document.getElementById('aslfullCntHost'); if(!host)return;","var host=document.querySelector('#nmTv #aslfullCntHost')||document.getElementById('aslfullCntHost'); if(!host)return;")
rep("function digits(el){\n    if(typeof seg7","function digits(el){\n    if(window.NM_CNTSEG!==true)return; /* v586: SK3 にない電子パネルの数字は出さない */if(typeof seg7")
# メニュー
rep("mb('シナリオ選択',\"nmTvOpen('scen')\",'シナリオ選択',0,W)+mb('セーブ'","mb('シナリオ選択',\"nmTvOpen('scen')\",'シナリオ選択',0,W)+gr([mb('ユニット一覧',\"nmTvOpen('unit')\",null,0,W),mb('カウンター一覧',\"nmTvOpen('cnt')\",null,0,W)])+mb('セーブ'")
i=s.rindex('</body>'); s=s[:i]+g+s[i:]
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.585"',r'\1"ASLFULL-v0.586"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.586"' in s
open(p,'w',encoding='utf-8').write(s)
