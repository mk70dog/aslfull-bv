import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
# 計算(火災カードと共通)
i=s.index("  /* 延焼の候補(AFPh の終わり) */\n  window.ASLFULL_FIRE_SPREAD"); j=s.index("  /* 行軍: Blaze のヘクスには入れない */\n",i)
s=s[:i]+R('fr_core.js')+s[j:]
rep("'Brush':{n:6,i:1,j:'ブラッシュ'}};","'Brush':{n:6,i:1,j:'ブラッシュ'},'Stone Rubble':{n:9,b:1,i:1,rb:1,j:'石造の瓦礫'},'Wooden Rubble':{n:8,b:1,i:1,rb:1,j:'木造の瓦礫'}}; /* v608: 瓦礫も燃える(B24.6・地形表) */")
rep("var bu=BURN[nm]||null;\n","var bu=woodsRoad(bd,c,r,nm)||BURN[nm]||null;\n")
rep("S_LOS.fireHexes={}; S_LOS.fireStamp={}; }\n    else if(k==='ssr')","S_LOS.fireHexes={}; S_LOS.fireStamp={}; S_LOS.fireUp={}; S_LOS.fireWk={}; }\n    else if(k==='ssr')")
rep("((x.no||x.vert)?'':B(false,T2('Flame を置く'),'ASLFULL_FIRE_SET(\\'hex\\',{k:\\''+key(x.bd,x.col,x.row)+'\\',s:1})',';flex:0 0 auto'))","(x.no?'':B(false,T2('Flame を置く'),'mfFrSet(\\''+key(x.bd,x.col,x.row)+'\\','+x.lv+',1)',';flex:0 0 auto'))")
rep("+x.drm.join('、')+(x.vert?'<br>'+T2('成功したら上の階に Flame(手で記録)。上の階が Blaze になったら「Blaze×2」にする'):'')+'</div></div>'","+x.drm.join('、')+'</div></div>'")
rep("'ASLFULL_FIRE_SET(\\'hex\\',{k:\\''+x.k+'\\',s:2})'","'mfFrSet(\\''+x.k+'\\','+x.lv+',2)'")
rep("'ASLFULL_FIRE_SET(\\'hex\\',{k:\\''+x.k+'\\',s:0})'","'mfFrSet(\\''+x.k+'\\','+x.lv+',0)'")
rep("DR 12 は Gusts(B25.651)と建物の崩壊(B25.66)で、手で扱う","DR 12 は Gusts(B25.651)と建物の崩壊(B25.66)。判定は「火災の判定」の画面で")
rep("Blaze は煙(+3 の妨害)を伴い LOS に自動反映(B25.2。煙の高さは煙幕と同じ地面+2レベルで計算)。","Blaze は煙(+3 の妨害、炎上する残骸は +2)を伴い LOS に自動反映(B25.2。高さは 4 レベル、Mild Breeze では 2)。")
rep("上の階の Blaze(「Blaze×2」)から隣の同じ建物の上の階へは同じ数で延焼。上の階の Flame の記録、Wreck Blaze、Gusts・建物の崩壊(DR 12)は手で扱う。","上の階の火と炎上する残骸はヘクスメニューで置く。DR は「火災の判定」の画面でまとめて振れる。")
rep(""" *  - 未対応(注記): 上の階の Flame の記録(上の階は「Blaze×2」でだけ表す)、Wreck Blaze、Gusts(DR 12)、建物の崩壊(B25.66)。 */""",""" *  - v608: 上の階の Flame、炎上する残骸、Gusts、崩壊、瓦礫の延焼に対応(fr_core.js・fw_glue.js)。 */""")
# 地図の印: 上の階・残骸
rep("+LBL[s]+(pin?' PIN':'')+'</text></g>';\n        });\n","""+LBL[s]+(pin?' PIN':'')+'</text></g>';
        });
        var ex={}, tag=function(k,y,t,col){ var p=k.split(':'), g=losColRowToGlobalCanon(p[0],+p[1],+p[2]); if(!g)return ''; var d=losCanonicalToDisplay(g.x,g.y,dispLayout), w=t.length*8+4; return '<g class="aslfull-fire" data-k="'+k+'" transform="rotate('+(-(S_LOS.viewRot||0))+' '+d.x+' '+d.y+')"><rect x="'+(d.x-w/2)+'" y="'+(d.y+y-7)+'" width="'+w+'" height="13" rx="3" fill="#0f0f0f" fill-opacity="0.85" stroke="'+col+'"/><text x="'+d.x+'" y="'+(d.y+y)+'" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="900" fill="'+col+'">'+t+'</text></g>'; };
        Object.keys(S_LOS.fireUp||{}).sort().forEach(function(q){ var p=q.split(':'), k=p.slice(0,3).join(':'), u=S_LOS.fireUp[q]; if(fs[k]!==3)(ex[k]=ex[k]||[]).push([p[3],u.s]); });
        Object.keys(ex).forEach(function(k){ h+=tag(k,-17,ex[k].map(function(z){ return z[0]+'階'+(z[1]===2?'B':'F'); }).join(' '),ex[k].some(function(z){ return z[1]===2; })?'#ff3a1a':'#ffb020'); });
        Object.keys(S_LOS.fireWk||{}).forEach(function(k){ if(ASLFULL_FIRE_WK(k))h+=tag(k,14,'残骸炎上','#ff7a3a'); });
""")
# LOS: 煙の高さ・Blind Hex、障害物の Blind Hex の数
rep("var n0=1+Math.floor(dHi/5), red=","var H0=Math.max(1,Math.floor(upObsH(px,py,tt))), n0=H0+Math.floor(dHi/5), red=")
rep("。Blind Hex = 1'+(n0>1?' + '+(n0-1)+'(A6.41)':'')","。Blind Hex = '+H0+(n0>H0?' + '+(n0-H0)+'(A6.41)':'')")
rep("  /* v060 ASLFULL 同じ建物(B23.25・A6.1) */\n  var upBS={};","""  /* v608: 煙(A24.4)。高さ h レベルまでの妨害。両端がその高さ以上なら妨害しない、高い方がそれより上なら Blind Hex の中だけ(A24.4 EX)。e.P=[{n,h,lo}] */
  function smkP(e){ return e.P||[{n:e.level||0,h:2,lo:0}]; }
  function smkHit(hId,ce,q){ var hi=higherElev, lo=Math.min(elevA,elevB), top=ce+q.h; if(lo>=top||q.lo&&hi<ce+q.lo)return false; if(hi<=top)return true;
    if(!upHexB)upHexB=idB||losHexIdentityAtGlobal(Math.round(bx),Math.round(by)); var aHi=elevA>elevB, hiId=aHi?idA:upHexB, loId=aHi?upHexB:idA, dHi=hiId?losHexRangeGlobalIds(hiId,hId):null, dLo=loId?losHexRangeGlobalIds(hId,loId):null; if(dHi==null||dLo==null)return true;
    var x=q.h+Math.floor(dHi/5)+ce-(aHi?gElevB:gElevA), red=Math.max(0,Math.floor(hi-top)-1); return dLo<=(x<=1?x:Math.max(1,x-red)); }
  function smkAmt(hId,ce){ var t=0; smkP(S_LOS.smoke[hId.id]).forEach(function(q){ if(smkHit(hId,ce,q))t+=q.n; }); return Math.min(3,t); }
  /* 自分のヘクスの煙: 煙の中(その階が h より下)なら必ず、上にいるなら煙を通って見下ろす・見上げる時だけ */
  function smkOwn(hId,g,el){ var t=0, inn=false; smkP(S_LOS.smoke[hId.id]).forEach(function(q){ var f=el-g; if(f<q.h&&f>=(q.lo||0)){ t+=q.n; inn=true; } else if(f>=q.h&&smkHit(hId,g,q))t+=q.n; }); return {n:Math.min(3,t),inn:inn}; }
  /* v060 ASLFULL 同じ建物(B23.25・A6.1) */
  var upBS={};""")
rep("""    var smkTop=cellElev+2;
    var smkTooLow=(!sameElev)&&(smkTop<higherElev);
    if(S_LOS.smoke&&S_LOS.smoke[hexId.id]&&!seenSmokeHexes[hexId.id]&&!smkTooLow){
      seenSmokeHexes[hexId.id]=true;
      var smkLevel=S_LOS.smoke[hexId.id].level;
      if(smkLevel){
""","""    var smkLevel=S_LOS.smoke&&S_LOS.smoke[hexId.id]&&!seenSmokeHexes[hexId.id]?smkAmt(hexId,cellElev):0; /* v608 */
    if(smkLevel){
      seenSmokeHexes[hexId.id]=true;
      {
""")
rep("""          if((!sameElev)&&(sElevN+2<higherElev))continue;
          seenSmokeHexes[sHexId.id]=true;
          var sLvlN=S_LOS.smoke[sHexId.id].level;
""","""          var sLvlN=smkAmt(sHexId,sElevN); if(!sLvlN)continue; /* v608 */
          seenSmokeHexes[sHexId.id]=true;
""")
rep("""  var ownSmkTop=elevA+2;
  var ownSmkTooLow=(!sameElev)&&(ownSmkTop<higherElev);
""","")
rep("&&S_LOS.smoke[ownHexA]&&!seenSmokeHexes[ownHexA]&&!ownSmkTooLow){","&&S_LOS.smoke[ownHexA]&&!seenSmokeHexes[ownHexA]){")
rep("""    var ownSmkLevel=S_LOS.smoke[ownHexA].level;
    if(ownSmkLevel){
      hindranceDrm+=ownSmkLevel+1;
      hindranceHexes.push([idA?idA.name:ownHexA,T('煙幕')+'+'+ownSmkLevel+T('（自ヘクスから射撃+1）'),null,true]);""","""    var ownSmkO=smkOwn(idA,gElevA,elevA),ownSmkLevel=ownSmkO.n; /* v608 */
    if(ownSmkLevel){
      hindranceDrm+=ownSmkLevel+(ownSmkO.inn?1:0);
      hindranceHexes.push([idA?idA.name:ownHexA,T('煙幕')+'+'+ownSmkLevel+(ownSmkO.inn?T('（自ヘクスから射撃+1）'):''),null,true]);""")
rep("""  var ownSmkTopB=elevB+2;
  var ownSmkTooLowB=(!sameElev)&&(ownSmkTopB<higherElev);
""","")
rep("&&!seenSmokeHexes[ownHexB]&&!ownSmkTooLowB){","&&!seenSmokeHexes[ownHexB]){")
rep("var ownSmkLevelB=S_LOS.smoke[ownHexB].level;","var ownSmkLevelB=idB?smkOwn(idB,gElevB,elevB).n:S_LOS.smoke[ownHexB].level;")
rep("&&!seenSmokeHexes[snapO.targetHexId]&&!((!sameElev)&&(elevB+2<higherElev))){","&&!seenSmokeHexes[snapO.targetHexId]){")
# 上の階だけの瓦礫の高さ(B24.2): 残った階 + ½
rep("function upObsH(px,py,tt){ if(!tt)return 0; if(/Building|Multiple|Fortified/.test(tt.name)){ var rr=losResolveGlobal(px,py);","function upObsH(px,py,tt){ if(!tt)return 0; if(/Building|Multiple|Fortified/.test(tt.name)){ var rr=losResolveGlobal(px,py); if(S_LOS.rubHex&&rr){ var _ri=losHexIdentityAtGlobal(px,py),_rr=_ri&&S_LOS.rubHex[_ri.boardId+':'+_ri.col+':'+_ri.row]; if(_rr&&_rr.lv)return _rr.lv+0.5; } /* v608 */")
# WP は 4 レベル
rep("a.level=Math.min(3,a.level+c.level); a.n++; });","a.level=Math.min(3,a.level+c.level); (a.P=a.P||[]).push({n:c.level,h:c.wp?4:2,lo:0}); a.n++; });")
rep("agg[k].leg=sm[k].level||0; agg[k].level=","agg[k].leg=sm[k].level||0; agg[k].P.push({n:agg[k].leg,h:2,lo:0}); agg[k].level=")
# 漂う煙・煙の中
rep("n:3,wp:false}); }); return src; }","n:3,wp:false}); }); Object.keys(S_LOS.fireWk||{}).forEach(function(k){ if(!ASLFULL_FIRE_WK(k)||(S_LOS.fireHexes||{})[k]>=2)return; var p=k.split(':'); src.push({id:'W:'+k,bd:p[0],col:+p[1],row:+p[2],n:2,wp:false}); }); return src; }")
rep("return; n=3; } else { var s0=byId2[c.src];","return; n=3; } else if(/^W:/.test(c.src)){ if(!ASLFULL_FIRE_WK(c.src.slice(2)))return; n=2; } else { var s0=byId2[c.src];")
rep("    if(!noBlaze&&blazeAt(bd,col,row)&&fenv().force!=='heavy')","    if(window.ASLFULL_FIRE_WK&&ASLFULL_FIRE_WK(bd+':'+col+':'+row)&&!blazeAt(bd,col,row)&&fenv().force!=='heavy')return {level:2,blaze:true}; /* v608: 炎上する残骸の煙(B25.141) */\n    if(!noBlaze&&blazeAt(bd,col,row)&&fenv().force!=='heavy')")
# 対戦の進行(同じ計算で、階も)
rep("var sp=[], fm=[]; try{ sp=ASLFULL_FIRE_SPREAD(); }catch(e){} try{ fm=ASLFULL_FIRE_FLAMES(); }catch(e){}","var sp=[], fm=[]; try{ fm=ASLFULL_FIRE_FLAMES(); }catch(e){}")
rep("var fs=S_LOS.fireHexes||{}; if(!Object.keys(fs).length)return;\n    var sp=","var fs=S_LOS.fireHexes||{}; if(!Object.keys(fs).length&&!Object.keys(S_LOS.fireUp||{}).length&&!Object.keys(S_LOS.fireWk||{}).length)return;\n    var sp=")
rep("if(fin>=f.num){ fireSet(f.k,2);","if(fin>=f.num){ ASLFULL_FIRE_PUT(f.k,f.lv,2);")
rep("else if(fin<=2){ fireSet(f.k,0);","else if(fin<=2){ ASLFULL_FIRE_PUT(f.k,f.lv,0);")
rep("    var tried=0, fail=0;\n    sp.forEach(","    var tried=0, fail=0; try{ sp=ASLFULL_FIRE_SPREAD(gAng); }catch(e){}\n    sp.forEach(")
rep("if(r.no)return; if(r.vert){ L.push(r.hex+': '+T2('上の階への延焼は手で(DR ≥')+' '+r.need+')'); return; } var k=r.bd+':'+r.col+':'+r.row; if((S_LOS.fireHexes||{})[k])return;\n      if(r.auto){ fireSet(k,1);","if(r.no)return; var k=r.bd+':'+r.col+':'+r.row; if(ASLFULL_FIRE_ST(k,r.lv))return;\n      if(r.auto){ ASLFULL_FIRE_PUT(k,r.lv,1);")
rep("if(d1+d2>=r.need){ fireSet(k,1);","if(d1+d2>=r.need){ ASLFULL_FIRE_PUT(k,r.lv,1);")
rep("return {envStart:envStart,envPhase:envPhase,","return {fireStep:fireStep,envStart:envStart,envPhase:envPhase,")
# 炎上する残骸は地形の Blaze ではない(B25.14)
rep("if(a==='burn'){if(!S_LOS.fireHexes)S_LOS.fireHexes={};S_LOS.fireHexes[k]=Math.max(S_LOS.fireHexes[k]||0,2);}","if(a==='burn')MF_WKB(k);")
rep("if(how==='burn'){if(!S_LOS.fireHexes)S_LOS.fireHexes={};S_LOS.fireHexes[kw]=Math.max(S_LOS.fireHexes[kw]||0,2);}","if(how==='burn')MF_WKB(kw);")
rep("S_LOS.wreckHexes[k]=Math.min(3,(S_LOS.wreckHexes[k]||0)+1);if(j>=0)L.splice(j,1);V.gone=true;V.out=burn?","S_LOS.wreckHexes[k]=Math.min(3,(S_LOS.wreckHexes[k]||0)+1);if(burn)MF_WKB(k);if(j>=0)L.splice(j,1);V.gone=true;V.out=burn?")
# 移動: 煙 +1
rep("        stepCost+=wreckAddCost;\n      }\n","        stepCost+=wreckAddCost;\n      }\n      if(window.MF_SMKMF&&!woodsAllUsed)stepCost+=MF_SMKMF(rtBoardId,col,row); /* v608: A24.7・B25.141 */\n")
# 瓦礫と火(B24.6)
i=s.index("function rubPut(k,lv,m){"); j=s.index("window.mfRubSet=function",i)
s=s[:i]+"""function rubPut(k,lv,m){if(!S_LOS.rubHex)S_LOS.rubHex={};var o=rubAt(k),mx=Math.max(rubMax(k),lv),b=0,i,st;for(i=lv;i<=mx;i++){st=ASLFULL_FIRE_ST(k,i);if(st===2)b=1;if(st===1)ASLFULL_FIRE_PUT(k,i,0);} /* 瓦礫になった階の Flame は消える、Blaze は燃える瓦礫になる(B24.6) */
  if(b){for(i=mx;i>lv;i--)ASLFULL_FIRE_PUT(k,i,0);if(ASLFULL_FIRE_ST(k,lv)!==2)ASLFULL_FIRE_PUT(k,lv,2);}S_LOS.rubHex[k]={m:m,lv:o?Math.min(o.lv,lv):lv};}
"""+s[j:]
rep("var b=rubBld(n),mx=b?rubMax(n):0,sm=b?rubMat(n):G.m;\n    if((S_LOS.fireHexes||{})[f.k]>=2||(S_LOS.fireHexes||{})[n]>=2)f.fire=1;if(!f.had)rubPut(n,0,sm);if(f.fire){if(!S_LOS.fireHexes)S_LOS.fireHexes={};S_LOS.fireHexes[n]=Math.max(2,S_LOS.fireHexes[n]||0);}","var b=rubBld(n),mx=b?rubMax(n):0,sm=b?rubMat(n):G.m,np=n.split(':'),bt0=null;try{bt0=ASLFULL_FIRE_ENV().terr(np[0],+np[1],+np[2]);}catch(e){}\n    if(bt0&&bt0.burn&&ASLFULL_FIRE_ST(f.k,(rubAt(f.k)||{lv:0}).lv)===2||ASLFULL_FIRE_ST(n,0)===2)f.fire=1;if(!f.had)rubPut(n,0,sm);else if(ASLFULL_FIRE_ST(n,0)===1)ASLFULL_FIRE_PUT(n,0,0);if(f.fire&&ASLFULL_FIRE_ST(n,0)!==2)ASLFULL_FIRE_PUT(n,0,2);")
rep("if(src&&src.auto)rubDone();","if(src&&src.auto){rubDone();if(src.burn&&RBG.lv){RBG.d2=-1;rubFall0(k,mx-RBG.lv+1);}}")
rep("'Set DC の Final KIA(A23.71)');\n","G.src.burn?'この階と上の階が崩れて、燃える瓦礫になる(B25.66)':'Set DC の Final KIA(A23.71)');\n")
rep("else L+=okBox(G.lv2!==0,G.lv2===0?","else if(G.d2<0)L+='';else L+=okBox(G.lv2!==0,G.lv2===0?")
rep("  if(G.st===1&&G.lv2!==0&&G.lv)R+='<div class=\"rmNote\">上の階だけの瓦礫は、LOS の高さ(残った階 + 半レベル、B24.2)を手で見てください。</div>';\n","")
# 画面
rep("function ccDraw(){var G=CCG;",R('fw_glue.js')+"function ccDraw(){var G=CCG;")
rep("  else if(RY.mode==='rub')P.innerHTML=X+MF_RUB.html();","  else if(RY.mode==='rub')P.innerHTML=X+MF_RUB.html();\n  else if(RY.mode==='fire')P.innerHTML=X+MF_FRM.html();")
rep("['風と漂う煙','煙幕',\"mfHqGo('wx')\",'new'],","['風と漂う煙','煙幕',\"mfHqGo('wx')\",'new'],['火災の判定(延焼)','煙幕',\"mfHqGo('frp')\",'new'],")
rep("if(k==='wx'){mfWndOpen();return;}","if(k==='wx'){mfWndOpen();return;}if(k==='frp'){mfFrOpen();return;}")
rep("if(WDG.dr===12)R+='<div class=\"rmNote\">Blaze があれば、風下への自動の延焼と 2 ヘクスの延焼(無風なら向きの dr、B25.651)、Blaze の建物の崩壊(B25.66)は手で。</div>';","if(WDG.dr===12&&(Object.keys(S_LOS.fireHexes||{}).length||Object.keys(S_LOS.fireUp||{}).length||Object.keys(S_LOS.fireWk||{}).length))R+=frColH()+it('延焼(B25.651)','AFPh の終わりに、風下へ自動・2 ヘクス先へ',obBtn('mfFrOpen()','火災の判定 →'));")
rep("  if(msg.length)setTimeout(function(){btToast(msg.join('。'));},800);}\nwindow.mfWndOpen","  try{msg=msg.concat(frTick());}catch(z){console.log('rf frTick',z);}\n  if(msg.length)setTimeout(function(){btToast(msg.join('。'));},800);}\nwindow.mfWndOpen")
rep("ASLFULL_SMK_API.list().length||Object.keys(S_LOS.fireHexes||{}).length)msg.push(","ASLFULL_SMK_API.list().length||Object.keys(S_LOS.fireHexes||{}).length||Object.keys(S_LOS.fireUp||{}).length||Object.keys(S_LOS.fireWk||{}).length)msg.push(")
rep("\"mfRmFire()\");\n","\"mfRmFire()\");if(window.MF_FRM)h+=MF_FRM.menu(kW(H));\n")
# 保存・同期
rep("wx:S_LOS.wx,rubHex:S_LOS.rubHex,","wx:S_LOS.wx,rubHex:S_LOS.rubHex,fireUp:S_LOS.fireUp,fireWk:S_LOS.fireWk,")
rep("'wx','rubHex'],NM_MAP_ARR","'wx','rubHex','fireUp','fireWk'],NM_MAP_ARR")
rep("S_LOS.smoke,S_LOS.smk2,S_LOS.fireHexes,S_LOS.driftHexes,","S_LOS.smoke,S_LOS.smk2,S_LOS.fireHexes,S_LOS.fireUp,S_LOS.fireWk,S_LOS.rubHex,(S.aslFire||{}).wind,S_LOS.driftHexes,")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.607"','var APP_VERSION="ASLFULL-v0.608"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
