import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('cr_glue.js')+"function ccDraw(){var G=CCG;")
# --- LOS(縁は 1 レベル高い)
rep("function hOf(e){return {bd:String(e.boardId),col:e.col,row:e.row,lv:of(e)};}","function hOf(e){var o={bd:String(e.boardId),col:e.col,row:e.row,lv:of(e)};try{if(!o.lv&&e.st&&e.st.cr&&window.MF_CR&&MF_CR.of(e)!=null)o.cr=1;}catch(x){}return o;}")
rep("q=losColRowToGlobalCanon(b.bd,b.col,b.row),x=a.lv||0,y=b.lv||0;if(!p||!q)return null;","q=losColRowToGlobalCanon(b.bd,b.col,b.row),x=a.lv||(a.cr?1:0),y=b.lv||(b.cr?1:0);if(!p||!q)return null;")
rep("if(a.bd===b.bd&&a.col===b.col&&a.row===b.row)return {range:0,blocked:!(x===y||adj(a,b)),","if(a.bd===b.bd&&a.col===b.col&&a.row===b.row)return {range:0,blocked:!((a.lv||0)===(b.lv||0)||adj(a,b)),")
rep("r={bd:String(e.boardId),col:e.col,row:e.row,lv:fl,rng:4,","r={bd:String(e.boardId),col:e.col,row:e.row,lv:fl,cr:!fl&&crInf(e)&&crOf(e)!=null?1:0,rng:4,")
rep("lv:e.lv||0,u:[],f:{},rng:e.rng,","lv:e.lv||0,cr:e.cr||0,u:[],f:{},rng:e.rng,")
rep("{floorA:lvOf(a),floorB:lvOf(b),soloFl:true}); } /* B23.2: 階の高さで LOS */","{floorA:lvOf(a)||(a.cr?1:0),floorB:lvOf(b)||(b.cr?1:0),soloFl:true}); } /* B23.2: 階の高さで LOS */")
rep("&&!shSkip(h,e))L.push(e);});});return L;}\nfunction grpStack","&&!shSkip(h,e)&&!crSkip(h,e))L.push(e);});});return L;}\nfunction grpStack")
# --- 射撃
rep("F.aslMountMoved=!!X.mountMoved;}rfFx(F);","F.aslMountMoved=!!X.mountMoved;}rfFx(F);crFx(F);")
rep("if(F.aslMount)tags.push('乗車中 ×'","if(F.aslMount)tags.push((F.aslMount==='crest'?'縁(Crest)の守る辺の外 ×':'乗車中 ×')")
rep("rider:'SW は使えない。FP ½、車両が動いた・Motion なら ¼(D6.22)'})[F.aslMount]","rider:'SW は使えない。FP ½、車両が動いた・Motion なら ¼(D6.22)',crest:'窪地の縁(Crest)の部隊が、守られる辺の外を撃つ: ½(B20.94)'})[F.aslMount]")
rep("if(F.aslMount)h+=it('車両の移動'","if(F.aslMount&&F.aslMount!=='crest')h+=it('車両の移動'")
rep("function judge(){if(pbNo(0))return;","function judge(){if(pbNo(0)||crNo(0))return;")
rep("function judge2(w){pbAp();if(pbNo(w)||","function judge2(w){pbAp();if(pbNo(w)||crNo(w)||")
rep("'ij2W');L+=pbNote();\n","'ij2W');L+=pbNote()+crNote();\n")
rep("  R+=pbNote();if(window.MF_OSROW)R+=MF_OSROW(G.drm,isL?","  R+=pbNote()+crNote();if(window.MF_OSROW)R+=MF_OSROW(G.drm,isL?")
# --- メニュー
rep("if(!e||e.rd)return '';h=pbRow(g,e);","if(!e||e.rd)return '';h=pbRow(g,e)+crRow(g,e);")
# --- 移動
rep("if(!M.veh&&window.MF_FL)MF_FL.mv(M,rh);","if(!M.veh&&window.MF_FL)MF_FL.mv(M,rh);if(!M.veh&&window.MF_CR)try{MF_CR.mv(M,rh);}catch(e){console.log('crMv',e);}")
rep("（先に「外へ出る」+1 MF、B30.33）'); return false; } /* v632 */\n","（先に「外へ出る」+1 MF、B30.33）'); return false; } /* v632 */\n      if(!isVeh&&last&&last.cr!=null&&window.MF_CRX){ var crE=MF_CRX(last,rtBoardId,col,row); if(crE){ S_LOS.routeError=crE; return false; } } /* v634: B20.93 */\n")
rep("if(last.pill==='in'&&!(last.boardId===bd&&last.col===col&&last.row===row)){ add+=1; fx.pillOut=true; }","if(last.cr!=null&&!(last.boardId===bd&&last.col===col&&last.row===row))add+=1; /* B20.93: 縁から出る +1 MF */\n      if(last.pill==='in'&&!(last.boardId===bd&&last.col===col&&last.row===row)){ add+=1; fx.pillOut=true; }")
rep("return pbBar(M,rh,B)+","return crBar(M,rh,B)+pbBar(M,rh,B)+")
# --- 突撃・潰走
rep("return {c:c*(en?2:1),all:all,en:en,up:up};\n","return {c:(c+_cd)*(en?2:1),all:all,en:en,up:up,crD:_cd};\n")
# 中心の点だけ外れている橋(22K2・23P7)とガリー(5X8、B19.1「絵が少しでもあればガリーのヘクス」)を、盤を読んだ時に直す
rep("MF_SSRT.fix[b]=o;}\nvar oL=window.losLoadBoard;","MF_SSRT.fix[b]=o;(FXC[b]||[]).forEach(function(z){fixCt(b,z[0],z[1]);});}\nvar FXC={'22':[['K2',1]],'23':[['P7',1]],'5':[['X8',0]]};\n/* 中心から、いちばん近い橋・道路(br=1)かガリーの画素までをつなぐ */\nfunction fixCt(b,n,br){var h=cr(n),d=D(b),p=losHexCenterPx(h.col,h.row),x=Math.round(p.x),y=Math.round(p.y),G=d.gridH,m=null;hex(b,h.col,h.row,function(j,q,u,v){var z=q.terrain[j];if(br?(z===82||z===65||z===66)&&q.elevation[j]===0:z===GUL){var e=Math.hypot(u-x,v-y);if(!m||e<m[2])m=[u,v,e];}});if(!m)return;var N=Math.max(1,Math.ceil(m[2])),c=br?82:GUL;for(var t=0;t<=N;t++)for(var a=-3;a<=3;a++)for(var g=-3;g<=3;g++){var u=Math.round(x+(m[0]-x)*t/N)+a,v=Math.round(y+(m[1]-y)*t/N)+g;if(u<0||v<0||u>=d.gridW||v>=G)continue;var j=u*G+v;if(br&&(d.terrain[j]===65||d.terrain[j]===66)&&d.elevation[j]===0)continue;d.terrain[j]=c;d.elevation[j]=br?0:-1;}if(br===1&&b==='22')LOS_HEX_TERRAIN_FIX[b+':'+h.col+':'+h.row]='Single Hex Stone Bridge';(MF_SSRT.fix[b]=MF_SSRT.fix[b]||[]).push(n);}\nvar GUL=(function(){for(var c in LOS_TERRAIN_TABLE)if(LOS_TERRAIN_TABLE[c].name==='Gully')return +c;return 30;})();\nvar oL=window.losLoadBoard;")
rep("if(lv)a.floor=lv;var _eu=eh&&enIn(eh);","if(lv)a.floor=lv;var _cr=eh?crOf(eh):null,_cd=0;if(_cr!=null){if(window.MF_CRX({cr:_cr,boardId:h.bd,col:h.col,row:h.row},n.bd,n.col,n.row))_cd=crCot(a);else if(a.elev!=null)a.elev+=1;}var _eu=eh&&eh.grp&&enIn(eh);")
rep("+pbAdvB(MF_ADV);","+pbAdvB(MF_ADV)+crAdvB(MF_ADV);")
rep("lv:n.lv||0},{grp:null},rtSd(),'',rtBs());}catch(e){}","lv:n.lv||0},RT.h0&&RT.h0.cr!=null&&rtKey(a)===rtKey(RT.h0)?{grp:null,_cr:{s:RT.h0.cr}}:{grp:null},rtSd(),'',rtBs());if(r&&RT.h0&&RT.h0.cr!=null&&rtKey(a)===rtKey(RT.h0)&&window.MF_CRX({cr:RT.h0.cr,boardId:a.bd,col:a.col,row:a.row},n.bd,n.col,n.row)&&!r.err&&r.c!=null){var r2=avCost({bd:String(a.bd),col:a.col,row:a.row,lv:0},{bd:String(n.bd),col:n.col,row:n.row,lv:n.lv||0},{grp:null},rtSd(),'',rtBs());if(r2&&r2.c!=null)r={c:r2.c+(crCot({boardId:a.bd,col:a.col,row:a.row})-1)*(r2.en?2:1),all:r2.all,en:r2.en};}}catch(e){}")
rep("if(RT.h0)RT.h0.en=RT.h0.pb?1:","if(RT.h0){var _cb=RT.lk?rtBs():[],_cs=_cb.map(function(u){return crOf(enE(u.lk.g));});RT.h0.cr=_cs.length&&_cs.every(function(x){return x!=null;})?_cs[0]:null;}if(RT.h0)RT.h0.en=RT.h0.pb||RT.h0.cr!=null?1:")
rep("window.MF_RTB=function(){var P=RT.pick,h='';","window.MF_RTB=function(){var P=RT.pick,h='';if(RT.h0&&RT.h0.cr!=null)return '<div class=\"rtRow\" style=\"font-size:12px\"><span style=\"color:#8fd0a8\">窪地の縁(Crest)から: 同じ側へ出る時は +1 MF、ほかの辺は先に中へ下りる MF('+crCot({boardId:RT.h0.bd,col:RT.h0.col,row:RT.h0.row})+')を入れてある(B20.93)。動かなければ RtPh の終わりに中へ落ちる(B20.96)</span></div>';")
# --- 白兵戦
rep("pbCcNote()+ccLeft()","pbCcNote()+crCcNote()+ccLeft()")
rep("G.A.concat(G.D).forEach(function(x){x.log=[];x.wdr=0;});G.amb={on:false,mel:!G.pb};","crMel();G.A.concat(G.D).forEach(function(x){x.log=[];x.wdr=0;});G.amb={on:false,mel:!G.pb};")
rep("if(pA)p.push('乗ったまま攻撃 '+sg(pA)+'(A11.611・A11.52)');","if(pA)p.push((A.some(crCc)?'縁(Crest、B20.94)・乗車 ':'乗ったまま攻撃 ')+sg(pA)+(A.some(crCc)?'':'(A11.611・A11.52)'));")
rep("if(pD)p.push((pD===-1?'Rider':'車両の乗客')","if(pD)p.push((D.some(crCc)?'相手が縁(Crest)':pD===-1?'Rider':'車両の乗客')")
# --- WA の時期(B9.322)
rep("  if(ch)rdSave();WLS=ch?'':sig;}","  try{waTick(A);}catch(z){console.log('waTick',z);}if(ch)rdSave();WLS=ch?'':sig;}")
rep("else b=rdB('主張する',\"mfWaSet('\"+id+\"',1)\"),s='主張すると、ヘクスの中の TEM はなくなる(B9.31)';","else{var _wo=waOk(e);b=rdB(_wo?'主張する':'例外で主張',\"mfWaSet('\"+id+\"',1)\");s=_wo?'今できる: '+_wo+'(B9.322)。主張すると、ヘクスの中の TEM はなくなる(B9.31)':'今は主張できない時期(B9.322)。できるのは 配置・RPh の終わり・自分の MPh/APh・HIP を失った時・分け合う辺の敵が全部失った時。HIP を失った時などは「例外で主張」';}")
rep("btToast(on?'Wall Advantage を主張した(配置中・RPh の終わり・自分の MPh/APh・HIP を失う時・敵が全部失った時、B9.322)'","btToast(on?'Wall Advantage を主張した'")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.633"','APP_VERSION="ASLFULL-v0.634"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
