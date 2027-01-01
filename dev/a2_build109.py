import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('sp_glue.js')+"function ccDraw(){var G=CCG;")
# --- BV5
rep("if(c.boat&&st().rel[id])return null; return c; }","if(c.boat&&st().rel[id])return window.MF_SP5?Object.assign({},c,{iso:1}):null; return c; }")
rep("""    if(items.length){
      return items.some(function(it){ return it.nat===c.nat&&(!c.lbl||c.lbl.test(it.label||'')); });
    }""","""    if(items.length){
      var _h=items.some(function(it){ return it.nat===c.nat&&(!c.lbl||c.lbl.test(it.label||'')); }); return c.iso?_h&&MF_SP5.fire():_h;
    }""")
rep("try{ return resolveFiringNat(f.ph)===c.nat; }catch(e){ return false; }\n  }\n  function shortGun(gd){","try{ return resolveFiringNat(f.ph)===c.nat&&(!c.iso||MF_SP5.fire()); }catch(e){ return false; }\n  }\n  function shortGun(gd){")
rep("    return gd.nat===c.nat;\n  }\n  window.ASLFULL_AMMO_SHORT_FIRE=shortFire;","    return gd.nat===c.nat&&(!c.iso||MF_SP5.gun(gd));\n  }\n  window.ASLFULL_AMMO_SHORT_FIRE=shortFire;")
rep("btToast('BV5 SSR3: ソ連軍の弾薬不足が解けました');","btToast('BV5 SSR3: ソ連軍の弾薬不足が解けました(東端まで道のない部隊・包囲された部隊は残ります)');")
rep("sxP(r.boat?(sxN()>=r.boat?'弾薬不足は解けています。ただし、東端まで敵のいないヘクスの列をたどれない部隊・包囲された部隊は弾薬不足のままです(SSR3、手で)。':","(r.boat&&sxN()>=r.boat?sxP('弾薬は届いています。')+MF_SP5.row():sxP(r.boat?(")
rep("'弾薬は T'+r.boat+' のソ連軍のターンから。'):'弾薬ボートはまだ着いていません(弾薬不足)。');}},","'弾薬は T'+r.boat+' のソ連軍のターンから。'):'弾薬ボートはまだ着いていません(弾薬不足)。'));}},")
# --- BV10
rep("function sxMmc(e){return rdItems(e.grp).filter(function(u){return u.kind==='mmc'&&!u.x.berserk;}).length;}","function sxMmc(e){return znId()==='BV10'?sp10N(e).n:rdItems(e.grp).filter(function(u){return u.kind==='mmc'&&!u.x.berserk;}).length;}")
rep("下のカウンターも 1 個ずつ MMC と数えます(手で)。')+","下のカウンターも 1 個ずつ MMC と数えます(自動)。')+")
rep("sxDice('d')+sxB('🎲 判定する','mfSxA(\\'dr\\')',0,1));}},\n BV129:","sxDice('d')+sxB('🎲 判定する','mfSxA(\\'dr\\')',0,1))+sp10Row();}},\n BV129:")
rep("' 個です。もう '+sx10(r)+' 個動きました(SSR6)'","' 個です。もう '+sx10(r)+' 個動き、この部隊は '+n+' 個と数えます(SSR6)'+(sp10N(e).x&&!sp10N(e).sh?'。「?」の下の SMC・SW は、左上の札で見せれば数えません':'')")
# --- 配置の確かめ・BV135 の範囲
rep("  znSsr(sc,P,add);return R;}","  znSsr(sc,P,add);try{spSsr(sc,P,add);}catch(e){console.log('spSsr',e);}return R;}")
rep("[/ユーゲント/,function(){return Z.B('20');},0,'下水道のヘクスだけ(SSR4)']","[/ユーゲント/,function(){return Z.and(Z.B('20'),spMh);},0,'下水道のヘクスだけ、HIP で(SSR4)']")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.643','APP_VERSION="ASLFULL-v0.644',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
