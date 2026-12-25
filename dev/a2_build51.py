import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
g=open('/home/claude/work/a2/un_glue.html',encoding='utf-8').read()
# 独 10-2 の壊乱時士気 9→10(ダルマの実物の写真 2026-12-25、裏面 枠付き 10)
rep('{lbl:"10-2",mor:10,bm:9,cmd:-2,note:"2026-09追加(S27 Cpt Antonov、全シナリオOB照合で発覚)。bmはUSA10-2からの類推暫定値、要確認"}','{lbl:"10-2",mor:10,bm:10,cmd:-2,note:"壊乱時の士気 10(ダルマが実物カウンターで確認、2026-12-25)"}')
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
