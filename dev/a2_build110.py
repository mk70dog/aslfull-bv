import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('se_glue.js')+"function ccDraw(){var G=CCG;")
# --- 保存・同期・バックアップ
rep("wkMv:S_LOS.wkMv,","wkMv:S_LOS.wkMv,swr:S_LOS.swr,")
rep("'wkMv','wkL'],NM_MAP_ARR","'wkMv','wkL','swr'],NM_MAP_ARR")
rep("煙幕・残骸・火災・残留火力は変えない');else nmMapPut(nmMapCp(m)||{});","煙幕・残骸・火災・残留火力は変えない');else{var _sw=S_LOS.swr;nmMapPut(nmMapCp(m)||{});S_LOS.swr=_sw;}if(window.MF_SWMG)MF_SWMG(S_LOS.swr,nmMapCp(m.swr)||{});")
# --- Manhole の表(盤 1・21・23・8 を足す)、舗装道路があること
rep("var MHC={'20':'","var MHC={'1':'E4 H5 K5 L7 N4 Q3 Q6 T2 T4 T7 U3 V2 W4 W5 X2 X4 Y3 Y5 Y7 Z7 AA5','8':'','21':'B3 B6 C2 D5 E9 F7 G10 K4 K9 N9 O1 P7 R2 R5 S8 T5 U2 W10 X2 Z8 AA3 CC8 DD4 FF9','23':'B6 D7 D8 E3 F4 G6 G8 H7 J1 K4 K7 M8 O10 Q9 S9 U9 X7 Y6 Z7 AA3 CC2 CC9 DD7 EE10','20':'")
rep("bd=String(bd);if(!MHC[bd])return null;","bd=String(bd);if(MHC[bd]==null)return null;")
i=s.index("var q=MHQ[bd];if(!q){q=MHQ[bd]={};");j=s.index("window.MF_SEWH=",i)
s=s[:i]+"""var q=MHQ[bd];if(!q){q=MHQ[bd]={};[[MHC,'c'],[MHJ,'r']].forEach(function(z){(z[0][bd]||'').split(' ').filter(Boolean).forEach(function(n){var h=losHexNameToColRow(n);q[h.col+':'+h.row]=z[1];});});}return q[col+':'+row]||'';}
/* 舗装道路が 3 つ以上の辺を通るヘクス。盤の絵を目で確かめた表(自動の数え方は、辺のそばを通る道や地図の端で間違えるため) */
var MHJ={'1':'C5 D5 F7 I1 I3 I4 I6 I9 J6 J8 L1 L3 L5 M8 N6 O6 O7 P6 Q2 Q7 Q8 Q9 R2 R6 S2 S3 U4 U5 W2 W7 W8 X6 Y2 Y9 Z2 Z5 BB6 EE5','20':'C5 D3 E3 E4 F2 I2 J6 J8 J9 K6 K7 K8 L2 L5 L8 O4 P6 Q1 S2 T4 T5 T9 W3 Y2 Y6 Y7 Z5 Z6 FF2 FF5','21':'C6 D7 F6 G6 H1 H5 H6 H8 I6 I9 L7 Q1 Q9 S6 S7 U3 W2 W5 W8 Y1 Y5 BB1 BB4 BB9 FF5','23':'E6 E8 I4 I10 L8 P6 P8 Q1 Q10 U6 V7 W9 X2 X4 Y10 AA9 BB4 BB6 BB8 BB9'};
"""+s[j:]
rep("W9 CC9 FF5'};/* FF5 は丸でなく、盤の端へ出る道との三差路(道が頂点を通るので辺では数えられない) */","W9 CC9'};")
# --- メニュー
rep("  return L.map(function(q){return {ic:q[0],t:q[1],s:q[2],f:q[3]?\"mfUj('\"+q[3]+\"',\"+k+\")\":'',dis:!q[3]};});};","  try{var _sw=window.MF_SWROW&&MF_SWROW(eh,sd);if(_sw)L.push(_sw);}catch(e){console.log('swRow',e);}\n  return L.map(function(q){return {ic:q[0],t:q[1],s:q[2],f:q[3]?\"mfUj('\"+q[3]+\"',\"+k+\")\":'',dis:!q[3]};});};")
rep("    if(a==='mc')lkMc(h,sd);else if(a==='rally')","    if(a==='sewer')MF_SWGO(h,sd,eh);else if(a==='mc')lkMc(h,sd);else if(a==='rally')")
# --- BV135 SSR4: 2-3-7 は T1 に下水道移動
rep("function sxNo(sd,e,adv){var s=znId();if(!SX[s]||!e)return '';","function sxNo(sd,e,adv){var s=znId();if(s==='BV135'&&e&&e.grp&&!adv&&sxN()===1&&rdPh()==='mph'&&nmSuSide('GER')===sd&&rdItems(e.grp).some(function(u){return /^2-3-7/.test(u.lbl);}))return '2-3-7 は T1 に下水道移動を使わなければなりません(SSR4)。部隊のメニューの「下水道へ」から';if(!SX[s]||!e)return '';")
# --- 階 −1 = 下水道(発見された部隊を撃つ間だけ)
rep("function pb(h){return !!(window.MF_PB&&MF_PB.at(h))||br(h);}","function sw(h){return !!(window.MF_SWAT&&MF_SWAT(h));}\nfunction pb(h){return !!(window.MF_PB&&MF_PB.at(h))||br(h)||sw(h);}")
rep("return v===-1?(br(NH)?'橋の下':'トーチカの中'):","return v===-1?(br(NH)?'橋の下':sw(NH)?'下水道':'トーチカの中'):")
rep("if(x===-1||y===-1)return x===y||!!(window.MF_PB&&MF_PB.adj(a,b));","if((x===-1||y===-1)&&(sw(a)||sw(b)))return String(a.bd)===String(b.bd||a.bd)&&(b.col==null||a.col===b.col&&a.row===b.row)&&(x===0||y===0||x===y);if(x===-1||y===-1)return x===y||!!(window.MF_PB&&MF_PB.adj(a,b));")
rep("  try{return losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason","  if(x===-1&&sw(a)||y===-1&&sw(b))return {range:1,blocked:true,hindranceDrm:0,temB:0,dataReady:true};\n  try{return losCheckLOSGlobal(p.x,p.y,q.x,q.y,S_LOS.orchardSeason")
rep("(_b?'橋':'トーチカ')+'</span>'","(_b?'橋':sw(h)?'下水道':'トーチカ')+'</span>'")
rep("(_b?(v?'下':'上'):v?'中':'外')+(n?","(_b?(v?'下':'上'):sw(h)?(v?'下水道':'Manhole'):v?'中':'外')+(n?")
rep("(v===-1?(br(e)?'下':'中'):nm(v))","(v===-1?(br(e)||sw(e)?'下':'中'):nm(v))")
rep("z=function(v){return _br?(v===-1?'橋の下':'上'):","_sw=a===-1&&sw(_h('A'))||b===-1&&sw(_h('B')),z=function(v){return _sw?(v===-1?'下水道':'Manhole'):_br?(v===-1?'橋の下':'上'):")
rep("(h.lv===-1?(brUn(h)?'(橋の下)':'(トーチカの中)')","(h.lv===-1?(brUn(h)?'(橋の下)':MF_SWAT(h)?'(下水道)':'(トーチカの中)')")
rep("(a.lv||0)!==(b.lv||0)&&(a.lv===-1||b.lv===-1));}\nfunction pbNo","(a.lv||0)!==(b.lv||0)&&(a.lv===-1||b.lv===-1)&&!MF_SWAT(a));}\nfunction pbNo")
# 撃てない: 下水道の中は真上からだけ、車両・砲・IFE・OBA は不可(B8.2・B8.3)
rep("else if(a&&brCan(a)&&!(IJ.sh&&/^oba/","else if(a&&b&&(a.lv===-1&&MF_SWAT(a)||b.lv===-1&&MF_SWAT(b))&&brKey(a)!==brKey(b))m='下水道の部隊は、真上の Manhole からしか見えません(B8.2)';else if(b&&b.lv===-1&&MF_SWAT(b)&&IJ.sh&&/^(gun|ma|vmg|oba)/.test(IJ.sh.k||''))m='車両・砲・IFE・OBA は下水道の中を撃てません(B8.3)';else if(a&&brCan(a)&&!(IJ.sh&&/^oba/")
rep("return brBoat(e)||e.st&&e.st.hz&&","return brBoat(e)||MF_SWU(e)||e.st&&e.st.hz&&")
rep("if(!b||!a||brKey(a)===brKey(b))return '';if(!b.lv&&brAt(b))","if(b&&b.lv===-1&&MF_SWAT(b))return N('下水道の目標: PBF、危険移動 −2、TEM なし、隠蔽の利益なし(B8.3・B8.42)。混乱したら除去(B8.45)');if(!b||!a||brKey(a)===brKey(b))return '';if(!b.lv&&brAt(b))")
# 階段・Manhole から徒歩の部隊だけを撃つ時は PBF(2 倍)。TPBF は乗っている部隊・車両がいる時だけ選べる(A7.21・A7.211)。v595 からの間違い
rep("function shUp(){var p=shPx();return !!(p&&(p.a.lv||0)>(p.b.lv||0));}","function shUp(){var p=shPx();return !!(p&&(p.a.lv||0)>(p.b.lv||0)&&!MF_SWAT(p.b)&&['f','e'].some(function(s){return shRaw(p.a,s).length&&shPrc(p.b,lkOpp(s));}));}")
rep("function shRed(){if(RF_IND)return 0;","function shRed(){if(RF_IND)return 0;var _p=shPx();if(_p&&MF_SWAT(_p.b))return 0;")
# オンライン: MPh の終わりに発見された下水道の部隊は、動いている部隊でなくても真上から撃てる(B8.42)
rep("  var m=cur();if(!m||m.q===0)return 'いま動いている部隊がありません。","  var _sh=near(S_LOS.pxB);if(_sh&&window.MF_SWAT&&MF_FL.cur('B')===-1&&MF_SWAT({boardId:String(_sh[0]),col:+_sh[1],row:+_sh[2]}))return '';var m=cur();if(!m||m.q===0)return 'いま動いている部隊がありません。")
rep("});});}catch(z){}return h;};\nwindow.MF_FL={of:of","});});}catch(z){}if(window.MF_SWSVG)h+=MF_SWSVG(dl);return h;};\nwindow.MF_FL={of:of")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.644','APP_VERSION="ASLFULL-v0.645',s); assert n>=1,n
open(p,'w',encoding='utf-8').write(s); print('ok',n)
