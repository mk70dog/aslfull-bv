# SK3 化 ①: ツールバー・表示タブ・下の帯
import json,re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read(); SK=json.load(open('/home/claude/work/a2/sk.json')); X=json.load(open('/home/claude/work/a2/sk_x.json')); TB=json.load(open('/home/claude/work/sy/tb.json'))['btn']
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:100],c); s=s.replace(a,b)
src={n:SK[n]['src'] for n in 'NM_MM NM_FZ NM_FZ_RE NM_FZ_UN nmMmFitBase nmMmZOk nmMmWake nmMmBox nmMmFrame nmMmUpdate nmFzIsZ nmFzVal nmFzEl nmFzSheet nmFzVhAll nmFzApply nmFzSet nmFzSegHTML'.split()}
i=src['nmFzApply'].index("'body > :not(#main):not(script)"); j=src['nmFzApply'].index("{zoom:'+f+'}'",i)
src['nmFzApply']=src['nmFzApply'][:i]+"'body > :not(#main):not(script):not(#mfTools):not(#mfBot):not(#mfAbBd):not(#nmMm)"+src['nmFzApply'][j:]
src['nmFzIsZ']="function nmFzIsZ(el){if(!el||!el.closest)return false;var t=el;while(t&&t.parentElement&&t.parentElement!==document.body)t=t.parentElement;return !!t&&t!==document.documentElement&&t!==document.body&&['main','mfTools','mfBot','mfAbBd','nmMm'].indexOf(t.id)<0;}"
mm=[q['src'] for q in X if q['i']==235][0]
body='\n'.join(src.values())+'\nwindow.NM_MNC2=1;\n'+mm
body=body.replace('nmMmHint','aslfull_mmhint')
print(sorted(set(re.findall(r'aslsk\w*',body)))); assert 'aslsk_' not in body
glue=open('/home/claude/work/a2/tb_glue.js',encoding='utf-8').read()
k=s.index('<script id="nmSuGlue">')
css='''<style id="mfTbCss">
#mfTools{bottom:50px;gap:4px;padding:4px;width:56px}
#mfTools .mfGrp{display:contents}
#mfTools .fa.g,#mfTools .nb{flex:1 1 0;min-height:30px;width:48px;height:auto;border:0;border-radius:6px;flex-direction:column;background-image:radial-gradient(circle,rgba(0,0,0,.667) 1px,transparent 1.35px),radial-gradient(circle at 50% 70%,rgba(255,255,255,.08) 1px,transparent 1.4px),linear-gradient(#232833,#161a21);background-size:4px 4px,4px 4px,auto;color:#cfd8e3;box-shadow:inset 0 1px 0 #ffffff14,inset 0 -2px 0 #0008,0 2px 0 #000}
#mfTools .fa.g small{font-size:9px!important;font-weight:800;color:#e0b850;margin-top:2px!important;letter-spacing:.02em;white-space:nowrap}
#mfTools .fa.g.on{color:#ffd24a;box-shadow:inset 0 0 0 2px #ffd24a,0 2px 0 #000}
#mfBot{height:50px}
#mfBot .cd.tbx{height:46px;border:0;padding:0 14px;background:radial-gradient(circle,#000a 1px,transparent 1.35px) 0 0/4px 4px,radial-gradient(circle at 50% 70%,#ffffff14 1px,transparent 1.4px) 0 0/4px 4px,linear-gradient(#232833,#161a21);box-shadow:inset 0 1px 0 #ffffff14,inset 0 -2px 0 #0008}
#mfVwC{position:fixed;left:78px;top:60px;z-index:8915;width:270px;max-width:80vw;overflow:hidden;background:rgba(10,20,30,.93);border:1px solid #4d8fb8;border-radius:9px;box-shadow:0 4px 16px #000a;font:12px/1.4 AppFont,AppJP,sans-serif;color:#d6e4ef}
#mfFzS button.b{background:#14171d!important;border:0!important;box-shadow:0 0 0 1px #39414f inset;color:#ccddee!important;font-family:AppFont,AppJP,monospace;text-shadow:none!important}#mfFzS button.b::before,#mfFzS button.b::after{content:none!important}#mfFzS button.b.on{box-shadow:0 0 0 1.5px #ffd060 inset;color:#ffd060!important}
</style>
'''
s=s[:k]+css+'<script id="mfTbUi">\n/* v574(sample-ui39): SK3(v1898)のツールバー・表示タブ・下の帯。全体マップ(nmMm*)・文字の大きさ(nmFz*)は SK3 から移し、偵察・移動・オートダイス・PF・勝利条件はフル版の計算につなぐ。作り方は dev/a2_build39.py・a2_tb_glue.js */\n'+body+'\n'+glue+'setTimeout(function(){try{nmFzApply();}catch(e){}},0);\n</script>\n'+s[k:]
rep("    try{if(window.mfResSVG)h+=mfResSVG(dl);}catch(e){}","    try{if(window.mfViewSVG)h+=mfViewSVG(dl);}catch(e){}try{if(window.mfCtlSVG)h+=mfCtlSVG(dl);}catch(e){}\n    try{if(window.mfResSVG)h+=mfResSVG(dl);}catch(e){}")
# ツールバー
J=lambda x:json.dumps(x,ensure_ascii=False)
key={k:v for k,v in TB.items()}
def ic(fr):
    m=[v for k,v in key.items() if fr in k]; assert len(m)==1,(fr,list(key)); return m[0]
i=s.index("function toolsHTML(){"); a=s.index("  if(window.nmGsBtnOn&&nmGsBtnOn()){",i); b=s.index("\n",a); sync=s[a:b]; j=s.index("window.toast_none=",i)
s=s[:i]+"var TBI="+J({'hq':ic('マルチ判定'),'su':ic('部隊'),'ab':ic('A→B'),'view':ic('偵察'),'move':ic('移動'),'ref':ic('ルール'),'sc':ic('シナリオ'),'zo':ic('nmFtZoom(-1)'),'zi':ic('nmFtZoom(1)'),'fw':ic("nmFtFit"),'rot':ic('nmFtRot'),'mn':ic('nmFtMenu')})+";\n"+'''function toolsHTML(){
  var A=!!(window.S_LOS&&S_LOS.pxA),ab=!!(window.S_LOS&&S_LOS.abMode),on=function(k){return window.mfToolOn&&mfToolOn(k)?' on':'';},h='';
  h+=tb('nb mfMenuB','メインメニュー',"mfMenu(this)",TBI.mn)+'<div class="mfGrp">';
  h+=tb('fa g','マルチ判定',"mfHqOpen()",TBI.hq)+tb('fa g','部隊の準備',"nmSuOpen()",TBI.su);
  h+=A&&!ab?tb('fa g on','A→Bを解除',"mfLosOff()",'<b style="font-size:13px">LOS<span style="color:#ff8a8a">×</span></b><small>解除</small>'):tb('fa g'+(ab?' on':''),'タップしたヘクスを起点(A)にする',"LosActivateABMode()",TBI.ab);
  h+=tb('fa g ftTool'+on('view'),'このヘクスから見える範囲',"mfToolArm('view')",TBI.view)+tb('fa g ftTool'+on('move'),'このヘクスから移動',"mfToolArm('move')",TBI.move);
'''+sync+'''
  h+=tb('fa g','ルール',"mfOld('ref')",TBI.ref)+tb('fa g','シナリオカード',"mfOld('scen')",TBI.sc)+'</div>';
  h+=tb('nb','縮小',"LosZoom(-1)",TBI.zo)+tb('nb','拡大',"LosZoom(1)",TBI.zi)+tb('nb','横幅に合わせる',"LosFitWidth()",TBI.fw)+tb('nb','地図を90°回転',"LosRotateViewBy(90)",TBI.rot);
  h+=verHTML();
  return h;}
'''+s[j:]
# 表示タブ・システムタブ
i=s.index("  else if(cur==='view')h+=mb('⟳ 画面を90°回転'"); j=s.index("\n",i)
s=s[:i]+'''  else if(cur==='view'){var oo=function(on){return tag(on?'ON':'OFF',on);},kp=function(l,f){return mb('<span style="display:flex;flex:1;align-items:center">'+l+'</span>',f,null,0,L).replace("var mm=document.getElementById('mfMn');if(mm)mm.remove();",'').replace('<span><span','<span style="flex:1"><span');};
    h+=kp('🗺 全体マップ'+oo(!S.nmMmOff),"S.nmMmOff=!S.nmMmOff;try{saveState();}catch(e){}nmMmUpdate();mfMenuRebuild()")+kp('🎲 オートダイス'+oo(nmAdOn()),"nmAdToggle()")+mb('⟲ 地図を左に90°回転',"LosRotateViewBy(-90)",null,0,L)+'<div id="mfFzS">'+nmFzSegHTML()+'</div>';}'''+s[j:]
rep("\"nmDmOpen()\",null,0,L);","\"nmDmOpen()\",null,0,L)+mb('↶ 直前の操作を中止',\"if(UNDO_STACK.length)UndoLast();else btToast('戻せる操作がありません')\",null,0,L)+mb('旧タブ(射撃・砲撃などの元の画面)',\"mfOtPop(document.querySelector('.mfMenuB'))\",null,0,L);")
# 下の帯
i=s.index("    h+='<div class=\"cd\" onclick=\"mfTxtPop(\\'vic\\')\""); j=s.index("  } else {",i)
s=s[:i]+'''    var pf=window.mfPfNow&&mfPfNow(),pb='display:inline-flex;align-items:center;justify-content:center;width:22px;height:20px;border-radius:7px;background:#14171d;box-shadow:0 2px 0 #0e0e0c;font-weight:900;font-size:12px;color:#e8eef4;cursor:pointer',EN='font-size:10px;font-weight:900;color:#e0b850;letter-spacing:.2em;flex:0 0 auto';
    if(pf){var im='';try{im=VASL_CTR_IMG['u:SW|'+(dtToDateIdx(sc.dt)>=5?'pf60':'pf30')]||'';}catch(e){}h+='<div class="cd tbx" style="flex:0 0 auto;gap:7px" title="パンツァーファウストの残り(C13.31)">'+(im?'<img src="'+im+'" style="width:30px;height:30px;border-radius:3px">':'<b style="font-size:13px;color:#7ec8e3">PF</b>')+'<b style="color:#fff;font-size:24px;line-height:1">'+(pf.limit-pf.used)+'</b><span style="font-size:11px;color:#8fa6bd;align-self:flex-end;margin-bottom:6px">/'+pf.limit+'</span><span style="display:flex;flex-direction:column;gap:2px"><span onclick="event.stopPropagation();mfPfUse(1)" style="'+pb+'">＋</span><span onclick="event.stopPropagation();mfPfUse(-1)" style="'+pb+'">−</span></span></div>';}
    var V=window.mfVicCnt&&mfVicCnt(),ck=V?Object.keys(V.c):[],col=function(k){return (UNITS[k]&&UNITS[k].col)||'#66ccff';},bar='';
    if(V){var cells=[];ck.forEach(function(k){for(var q=0;q<V.c[k];q++)cells.push(col(k));});while(cells.length<V.n)cells.push('#2a313d');bar='<div style="display:flex;gap:3px;width:100%">'+cells.map(function(c){return '<i style="flex:1 1 0;height:8px;border-radius:1px;background:'+c+';box-shadow:inset 0 -2px 0 #0005"></i>';}).join('')+'</div>';}
    h+='<div class="cd tbx" onclick="mfTxtPop(\\'vic\\')" style="cursor:pointer;flex:1 1 0;min-width:0;gap:12px"><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px"><div style="display:flex;align-items:center;gap:6px;overflow:hidden"><b style="'+EN+'">VICTORY · '+esc(sc.id)+'</b>'+(sc.jp?'<span style="'+CHIP+'background:#1b222c;color:#e8eef4;border:1px solid #4a5566">'+esc(sc.jp)+'</span>':'')+(V?'<span style="font-size:11px;color:#aab6c4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0">'+esc(sc.vic||'')+'</span>':'')+'</div>'+(bar||'<div style="color:#e8eef4;font-size:13px;font-weight:800;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(sc.vic||'')+'</div>')+'</div>'
      +(V?'<div style="flex:0 0 auto;display:flex;align-items:center;gap:8px;line-height:1"><b style="font-size:10.5px;color:#e8eef4">支配</b>'+(ck.length?ck.map(function(k){return '<span style="color:'+col(k)+';font-weight:900;font-size:12px">'+esc(nat(k))+' <b style="font-size:22px">'+V.c[k]+'</b></span>';}).join(''):'<b style="font-size:22px;color:#ffd060">0</b>')+'<small style="color:#8899aa;font-size:13px">/'+V.n+'</small></div>':'')+'</div>';
    h+='<div class="cd tbx" onclick="mfTxtPop(\\'ssr\\')" style="cursor:pointer;flex:0 0 auto;gap:9px"><div style="line-height:1;text-align:center"><div style="'+EN.replace('10px','9px')+'">SPECIAL</div><div style="'+EN.replace('10px','9px')+';margin-top:2px">RULES</div></div><b style="font-family:Impact,\\'Arial Black\\',sans-serif;font-weight:400;font-size:28px;color:#e8eef4;text-shadow:0 2px 0 #000">'+('0'+(sc.ssr||[]).length).slice(-2)+'</b></div>';
'''+s[j:]
a="(side?'<div class=\"tlS\"><u></u>'+esc(side)+'</div>':'')+'</div><div class=\"tlP\">"
rep(a,"(side?'<div class=\"tlS\"><u></u>'+esc(side)+'</div>':'')+(tot?'<span style=\"display:inline-flex;flex-direction:column;align-items:center;line-height:1;padding:1px 4px;border-radius:5px;border:1px solid #5a6676;color:#cfd8e3\"><small style=\"font-size:8px;letter-spacing:.05em\">END</small><b style=\"font-size:11px\">'+tot+(sc.endsOnFront?'表':'裏')+'</b></span>':'')+'</div><div class=\"tlP\">")
# 支配(マークしたヘクス)
a='''"mfRmMark()");\n  if(window.nmDmOpen)'''
rep(a,'''"mfRmMark()");
  if(mk&&window.mfRmCtl){var ns=[];try{ns=nmSuNats();}catch(e){}h+='<div class="umRow"><span class="umLb">'+IC.mark+'<span>支配(勝利条件)</span></span><span class="umBs">'+ns.map(function(k){return umBtn(nmNatLbl(k),"mfRmCtl('"+kM(H)+"','"+k+"');mfRmRe()",S_LOS.buildingMarks[kM(H)].ctl===k);}).join('')+'</span></div>';}
  if(window.nmDmOpen)''')
rep("window.mfRmMark=function(){","window.mfRmRe=function(){draw();};\nwindow.mfRmMark=function(){")
# オートダイス: 「振る」の中の乱数だけ
def dice(n):
    global s
    i=s.index('window.'+n+'=function('); j=s.index('\n',i); seg=s[i:j]; c=seg.count('1+Math.floor(Math.random()*6)')+seg.count('ryRoll(0)')
    assert c,(n,seg[:200]); s=s[:i]+seg.replace('1+Math.floor(Math.random()*6)','mfDie()').replace('ryRoll(0)','mfDie()')+s[j:]
for n in ['mfIjRoll','mfIjRoll2','mfIjRsRoll','mfMcRoll','mfBgRoll']: dice(n)
rep("window.mfMgRoll=function(pid){mfMgDr(pid,2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6));};","window.mfMgRoll=function(pid){mfMgDr(pid,mfDie()+mfDie());};")
rep("window.mfMhRoll=function(){mhRoll(0);ryDraw();};","window.mfMhRoll=function(){mfDie();mhRoll(0);ryDraw();};")
s=s.replace('setTimeout(function(){try{nmFzApply();}catch(e){}},0);\n</script>',"['mfIjRoll','mfIjRoll2','mfIjRsRoll','mfMcRoll','mfBgRoll','mfMgRoll','mfMhRoll'].forEach(function(n){var o=window[n];if(typeof o!=='function'){console.log('no',n);return;}window[n]=function(){try{return o.apply(this,arguments);}catch(e){if(e===MF_NOROLL){btToast('オートダイス OFF: 出目をタップして入れてください');return;}throw e;}};});\nsetTimeout(function(){try{nmFzApply();}catch(e){}},0);\n</script>",1)
rep('var APP_VERSION="ASLFULL-v0.573";','var APP_VERSION="ASLFULL-v0.574";')
open(p,'w',encoding='utf-8').write(s);print('ok')
