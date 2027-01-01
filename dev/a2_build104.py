import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('hp_glue.js')+"function ccDraw(){var G=CCG;")
# --- v638 の直し: 同じ名前の関数で、SSR の橋の絵(BV9・BV135)が消えていた
rep('function brSvg(lab){','function brSvgX(lab){')
rep('svg:brSvg,brc:','svg:brSvgX,brc:')
# --- 遅れた進入
rep("{bad:'進入の範囲の外です。塞がれて入れない時だけ、1 ターン遅れて 4 ヘクス以内から入れます(A2.5)'};}","znDelay(e,Y,i,cur);}")
rep("(q.ok?'進入の範囲の中です':q.bad)","(q.ok?'進入の範囲の中です':esc(q.bad))",2)
# --- 突撃での進入
rep("+avBar(MF_ADV)+enAdvBar(MF_ADV)","+avBar(MF_ADV)+znAdvB(MF_ADV)+enAdvBar(MF_ADV)")
rep("if(rtKey(h)===rtKey(n)){c=1+","if(n.off)return znAdvC(n);if(rtKey(h)===rtKey(n)){c=1+")
rep("lv:H.lv!=null?H.lv:brNlv(M.h,H,M.h.lv||0)};","lv:H.lv!=null?H.lv:brNlv(M.h,H,M.h.lv||0)};if(M.off)n.off=1;")
rep("if(wrAdvNo(M))return;","if(!M.off&&wrAdvNo(M))return;")
rep("if(mnAdvStop(M,n))return;","if(!M.off&&mnAdvStop(M,n))return;")
rep("if(mnAdvIn(M.eh,M.h,n)){","if(mnAdvIn(M.eh,M.off?{bd:'',col:-9,row:-9,lv:0}:M.h,n)){")
rep("btToast('突撃: '+rtNm(n)+","btToast((M.off?'盤外から進入: ':'突撃: ')+rtNm(n)+")
# --- 砲の HIP
rep("if(!con&&e.hip&&!e.gun)add(p,","znGunHip(p,con,add);if(!con&&e.hip&&!e.gun&&!znMan(p))add(p,")
rep("P.forEach(function(p){if(p.e.hip&&!p.e.gun){hp[p.nat]","P.forEach(function(p){if(p.e.hip&&!p.e.gun&&!znMan(p)){hp[p.nat]")
# --- 要塞
rep("fx.cost=stepCost+1; /* B27.4: 下から出る +1 MF */","fx.cost=stepCost+(window.MF_FRT&&MF_FRT.hid('ent',last)?0:1); /* B27.4: 下から出る +1 MF。隠れたままなら 0(A12.33) */")
rep("var cost=(rt.hexes.length===1&&!(window.MF_MVA&&MF_MVA()))?0:1; /*","var cost=(rt.hexes.length===1&&!(window.MF_MVA&&MF_MVA()))||window.MF_FRT&&MF_FRT.hid('ent',l)?0:1; /*")
rep("c=fx.cost-(_eu&&!fx.trenchLink?1:0);","c=fx.cost-(_eu&&!fx.trenchLink&&!frHid('ent',h)?1:0);")
rep("return;}var c=1;if(!v)try{c+=","return;}var c=frHid('pill',L)?0:1;if(!v)try{c+=")
rep("  h+=brMenu(k)+brcMenu(k)+enMenu(k)+pbMenu(k);","  h+=brMenu(k)+brcMenu(k)+enMenu(k)+pbMenu(k)+frRow(k);")
rep("鉄条網は相手の iPad に送らない(隠れている場合があるため)。","鉄条網・壕・トーチカは、オンライン対戦では見つかった物だけ相手に送る(A12.33)。")
rep("(部隊のメニューで変える)。相手の iPad には送らない。</div>'","(部隊のメニューで変える)。</div>'")
rep("の地雷原。相手の iPad には送らない(隠れているため)。","の地雷原。相手の iPad には、「既知」にした時だけ、あることを送る(強さは送らない、A12.33)。")
rep("'wireHexes','setDc','setDcM'];","'wireHexes','setDc','setDcM','fKn','fOp','fSt','fRc'];")
rep("var ft=0;NM_MAP_FORT.forEach(function(k){ft+=n(k);});","var ft=0;NM_MAP_FORT.forEach(function(k){if(!/^f[A-Z]/.test(k))ft+=n(k);});")
rep("NM_MAP_OBJ.concat(NM_MAP_FORT).forEach(function(k){c+=","NM_MAP_OBJ.concat(NM_MAP_FORT).forEach(function(k){if(!/^f(Kn|Op|St|Rc)$/.test(k))c+=")
rep("brOL:S_LOS.brOL,fireUp:","brOL:S_LOS.brOL,fKn:S_LOS.fKn,fOp:S_LOS.fOp,fSt:S_LOS.fSt,fRc:S_LOS.fRc,fireUp:")
rep("try{MF_ZN.hook();MF_ZN.ui();MF_SX.hook();}","try{MF_FRT.hook();}catch(e){console.log('frt hook',e);}\ntry{MF_ZN.hook();MF_ZN.ui();MF_SX.hook();}")
# --- 隠蔽(mfCon): 据えつけた砲
rep("/* ---------- 失う条件 ---------- */","""/* ---------- 据えつけた砲(A12.34・A12.2) ---------- */
function emp(e){var s=e.st||{};return !!e.gun&&!e.veh&&!s.lim&&!s.mvd;}
function shot(){var g=S.gun||{},t=g.th_result||{},d=null;try{d=gunData();}catch(z){}return {none:!!(t.fizzle||t.ammoDepletedNoFire),all:g.ife_mode?'IFE':d&&d.gsType==='RCL'?'無反動砲':+g.range===0?'ゼロ距離の射撃':'',cd:+g.rd||0};}
function crewOf(x,e){var u=null;try{u=MF_CON.ud(x.nat||nmGeList(e.grp).nat,x.label,'mmc');}catch(z){}return x.kind==='mmc'&&(!!(u&&u.crew)||/乗員|crew|操作/i.test(x.label));}
/* 砲と操作班(乗員。いなければ、同じ Location にただ 1 つの MMC)*/
function mans(e){var sd=sideOf(e),k=hk(hp(e)),o=[];if(!sd)return o;var A=[];L(sd).forEach(function(q){if(isU(q)||q.rd||hk(hp(q))!==k)return;its(q).forEach(function(x){if(x.kind==='mmc')A.push({e:q,x:x,c:crewOf(x,q)});});});var c=A.filter(function(z){return z.c;});return c.length?c:A.length===1?A:[];}
function gunsOf(e,only){var sd=sideOf(e),k=hk(hp(e));return !sd?[]:L(sd).filter(function(q){return q.gun&&!q.veh&&hk(hp(q))===k&&has(q)&&mans(q).some(function(m){return m.e===e&&(!only||only[String(m.x.pid)]);});});}
/* HIP → 「?」 */
function toQ(e){delete e.hip;delete e.hipAt;if(isU(e)){nmStOf(e).conc=1;return;}its(e).forEach(function(x){x.conc=true;});try{nmGeSync(e.grp);}catch(z){}}
function gunQ(e,why){if(!e.hip)return;try{nmBkSnap('HIP の砲');}catch(z){}mans(e).forEach(function(m){if(m.e.hip)toQ(m.e);});toQ(e);add({t1:hx(hp(e))+': HIP の砲を「?」の下に出しました('+name(e)+')',t2:why});save();}
/* ---------- 失う条件 ---------- */""")
rep("w=n[0];\n    if(u){if(act.wp)","w=n[0];\n    if(u&&emp(e)&&!act.wp){if(act.fire){var G=shot(),a0=A[0];if(G.none)return null;if(G.all)return G.all+'で撃った。'+a0.n+' から見える(A12.34)';if(G.cd>=5&&a0.r<=16||G.cd===6)return '撃った TH の色つきの目 '+G.cd+'。いちばん近い '+a0.n+' から '+a0.r+' ヘクス(A12.34)';return null;}if((act.c||act.mp)&&w)return 'C・D: '+(act.c||'動いた')+'。'+w.n+' から '+w.r+' ヘクス';return null;}\n    if(u){if(act.wp)")
rep("var s=snap(e),dmy=!isU(e)&&its(e).every(function(x){return x.dmy;}),wasH=e.hip;off(e,only);","var s=snap(e),dmy=!isU(e)&&its(e).every(function(x){return x.dmy;}),wasH=e.hip,lk=isU(e)?(e.gun&&!e.veh?mans(e):[]):gunsOf(e,only);off(e,only);if(lk.length){s=null;lk.forEach(function(m){if(m.x){var o={};o[String(m.x.pid)]=1;off(m.e,its(m.e).length>1?o:null);}else off(m);});r.why+='。砲と操作班は一緒に失う(A12.2)';}")
rep("function off(e,only){var sd=sideOf(e);if(!sd)return;","function off(e,only){var sd=sideOf(e);if(!sd)return;if(window.MF_FRT)MF_FRT.lose(e);")
rep("return;hit(e,hp(e),sd,{fire:1});return;}\n","return;if(emp(e)){if(/砲撃/.test(t)&&/IFT/.test(t+String((S.log[0]||{}).tabLbl||''))&&!S.gun.ife_mode)return;if(!hit(e,hp(e),sd,{fire:1})&&e.hip&&eyes(hp(e),sd,e).go.length)gunQ(e,'撃ったが、見つからなかった(TH の色つきの目 '+shot().cd+'、A12.34)');return;}hit(e,hp(e),sd,{fire:1});return;}\n  if(/砲撃/.test(t)&&L(sd).some(function(z){return isU(z)&&hk(hp(z))===hk(hp(e));}))return;\n")
rep("V.forEach(function(q){if(!q[0].hip)hit(q[0],hp(q[0]),q[1],{});});}","V.forEach(function(q){if(!q[0].hip)hit(q[0],hp(q[0]),q[1],{});else if(emp(q[0])&&!conT(hp(q[0]))&&(!onl()||MF_ON.play())){var w=eyes(hp(q[0]),q[1],q[0]).go[0];if(w)gunQ(q[0],'隠蔽地形の外で、'+w.n+' から見える(A12.34)');}});}")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.638"','APP_VERSION="ASLFULL-v0.639"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
