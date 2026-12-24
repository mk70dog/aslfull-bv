import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:110],c); s=s.replace(a,b)
def fn(name,nxt,new=''):
    global s
    i=s.index('function '+name+'('); j=s.index(nxt,i); s=s[:i]+new+s[j:]
g=open('/home/claude/work/a2/ref_glue.js',encoding='utf-8').read(); m=open('/home/claude/work/a2/ref_mid.js',encoding='utf-8').read()
fn('REF_TEM_CARD','function REF_CCT_CARD(',g+m)
# 旧い同名の関数を消す(新しい方は REF_CCT_CARD より前)
k=s.index('function REF_CCT_CARD(')
def cut(name,nxt):
    global s
    i=s.index('function '+name+'(',s.index('function REF_CCT_CARD(')); j=s.index(nxt,i); s=s[:i]+s[j:]
cut('REF_AFV_THDRM_SECTION','function REF_AFV_TK_SECTION(')
cut('REF_AFV_DESTRUCT_SECTION','function RefGunSub(')
cut('REF_GUN_DRM_SECTION','function REF_GUN_DESTRUCT_SECTION(')
cut('REF_GUN_DESTRUCT_SECTION','function REF_GUN_THCHART_SECTION(')
rep("[['ift','IFT'],['tem','TEM'],['cct','CCT＋'+T('捕捉')],['smc',T('兵士')+'・'+T('損耗')],['gun',T('砲')+'・LATW'],['afv',T('車両')]]","[['ift','IFT'],['tem','地形(TEM)'],['mf','移動力'],['cct','CCT＋'+T('捕捉')],['smc',T('兵士')+'・'+T('損耗')],['conc','隠蔽'],['gun',T('砲')+'・LATW'],['afv',T('車両')],['smk','煙幕・火災']]")
rep('else if(S.refSub==="tem")h+=REF_TEM_CARD();','else if(S.refSub==="tem")h+=REF_TEM_CARD();\n  else if(S.refSub==="mf")h+=REF_MF_CARD();\n  else if(S.refSub==="smk")h+=REF_SMK_CARD();\n  else if(S.refSub==="conc")h+=REF_CONC_CARD();')
rep("key=NM_TV+(NM_TV==='ref'?S.refSub:'')","key=NM_TV+(NM_TV==='ref'?[S.refSub,S.refTer,S.refMf,S.refSmk,S.refSmcSub,S.refGunSub,S.refAfvSub].join():'')")
# 兵士・損耗
rep('T("通常射程（Normal Range）。下線があっても無視する")','"通常射程(A1.22)。下線＝Spraying Fire ができる(A7.34)"')
rep('T("士気値（7/8）。下線＝ELR適用対象外")','"士気値(A1.23)。下線＝ELR 5。ELR を超えた分隊は混乱した HS 2 つに、HS は壊乱になる(A19.13)"')
rep('T("未使用（表示のみ・ゲーム上の意味なし）")','"BPV(A1.4)"')
rep('T("混乱時士気値。下線＝ELR適用対象外")','"混乱しているときの士気値(A1.4)。枠囲み＝自己回復できる(A10.63)"')
rep("+T('指揮官にはELR超過クラス低下は発生しない。損耗後は能力値が1悪化するのみ')+","+'混乱していない指揮官が ELR を超えて MC に失敗すると、1 つ下の指揮官(9-2→9-1→8-1…)に替わって混乱する(A19.13)。6+1 は壊乱になる(A19.12)。操作班・英雄・コミッサール・もう混乱している部隊は替わらない(A19.11)'+")
rep('["-1",T("戦闘比が1-1未満")]','["-1","CC の戦闘比が 1-1 から 1 列下がるごと(1-2 で −1、1-4 で −2…)、または AFV への CC"]')
rep('["+1",T("ソ連軍・伊軍")]','["+1","ソ連軍・伊軍・中国国民党軍"]')
rep("T('MMCの自己回復DRまたは白兵戦（CC）DRが原2の場合に判定（A18.11・A18.12）')","'その RPh の最初の MMC の自己回復 DR か、MMC の CC の DR が原 2 のとき(A18.11・A18.12)。芬蘭軍・日本軍にはなし'")
i=s.index("  // ── CX状態 早見 ──"); j=s.index("  return h;\n}",i); s=s[:i]+s[j:]
rep("T('指揮官発生/CX')","'指揮官誕生'")
# 砲・車両の凡例
rep('T("特殊弾薬　IR=SK#2非該当／s#=煙幕（残数）")','"特殊弾薬　IR＝照明弾を撃てる(C8.7・E1.93)／s#＝煙幕の Depletion Number"')
rep('T("人力移動番号（Manhandling Number）")','"人力移動番号(M#)。白い丸の中＝小さい目標(TH +1)、赤い数字＝大きい目標(TH −1)(C2.271)"')
rep("T('( )内はAPCR/APDSのTK#。「r」はソ連軍の行（ATR・76L）。')","'( )内は APCR・APDS の TK#。「r」は、ATR はソ連・芬蘭・日本など、76L はソ連の行(C7.31・C7.32)。MG は通常射程の内で、FP が半分でないときだけ。射程 37 以上は判定の画面で計算'")
rep("    [T('背面への命中'),'TK# +1'],","    ['A 背面への命中','TK# +1'],\n    ['B 高い所から(航空機・DC・MOL、C7.22)','TK# +1、OT なら +2'],")
rep("T('遠距離射撃なら半減、目標AFVがCEなら+1、装甲値(AF)は使わない')","'遠距離なら半分、CE +1・OT +2、背面 +1。AF は使わない。MOL は TK# 6(CE の CT +1・OT +2、動く目標 −2、背面 +1、高い所から +1/+2)、MOL 発射器は 6(OT +1、CH で 2 倍)'")
rep("  // ── HEAT To Kill表 ──","  h+=rfC('装甲なしの目標の最終 TK#(CH で 2 倍)',rfT(['弾','TK#'],[['AP: ATR〜28mm','7'],['AP: 37〜57mm','8'],['AP: 65〜84mm','9'],['AP: 85〜95mm','10'],['AP: 100mm〜','11'],['IFE・MG・15mm 以下','IFT の ★車両の行'],['HE: 20+ / 30+ / 40+ / 50+','6 / 8 / 9 / 10'],['HE: 70+ / 80+ / 100+','12 / 14 / 16'],['HE: 120+ / 150+','18 / 20'],['HEAT','11(CH は 22)']]))+rfC('C7.12 上面の AF(Aerial AF)',rfT(['AF','0','1','2','3','4','6','8','11 以上'],[['上面','0','0','1','2','3','3','4','4']])+rfN('航空機・底の命中(D4.3)・位置 DR 5 以下の DC。対戦車地雷の DRM にも使う(B28.52)。'));\n  // ── HEAT To Kill表 ──")
rep("var a=r.ap[i],c=r.apcr?r.apcr[i]:undefined;if(a==null)return '—';","var a=r.ap?r.ap[i]:null,c=r.apcr?r.apcr[i]:undefined;if(a==null)return c==null?'—':'—('+c+')';") # APCR だけの行で表が出なかった
rep("border-top:1px solid #1a1a2e\">'+gd.b+'</div>'","border-top:1px solid #1a1a2e\">'+(gd.b<99?gd.b:12)+'</div>'") # 99 は「カウンターに書いてない=12」の印
# 判定: 指揮官誕生の drm(A18.2)
rep("var PROMO_DRM={\n   GER:-1, SOV:1\n  };" if s.count("var PROMO_DRM={\n   GER:-1, SOV:1\n  };") else re.search(r'var PROMO_DRM=\{\s*GER:-1, SOV:1\s*\};',s).group(0),"var PROMO_DRM={GER:-1,USA:-1,GBR:-1,SOV:1,ITA:1}; /* A18.2 */")
rep("cc_mode==='inf'&&ccHtH()?2:0),low:r<1};}","cc_mode==='inf'&&ccHtH()?2:0),low:Math.max(0,5-i)};}")
rep("if(mm)G.promo.push({s:s","if(mm&&mm.nat!=='FIN')G.promo.push({s:s")
rep("promoCalc(x.nat,ccMor(x)||7,false)-(p.low?1:0)","promoCalc(x.nat,ccMor(x)||7,false)-(p.low||0)")
rep("(p.low?'(1:1 未満 −1 込み)':'')","(p.low?'(1:1 から '+p.low+' 列下 −'+p.low+' 込み)':'')")
rep("pro:dr===2&&X.mmc?{dr:0}:null","pro:dr===2&&X.mmc&&!X.att.every(function(x){return x.kind==='smc'||x.nat==='FIN';})?{dr:0}:null")
rep("promoCalc(mm?mm.nat:'GER',mm?ccMor(mm):7,false);h+=it('指揮官誕生(原 DR2・MMC)','drm '+sg(pd)","promoCalc(mm?mm.nat:'GER',mm?ccMor(mm):7,false)-(G.vs&&G.vs.unarm?0:1);h+=it('指揮官誕生(原 DR2・MMC)','drm '+sg(pd)+(G.vs&&G.vs.unarm?'':'(AFV への CC −1 込み)')")
s=re.sub(r'(var APP_VERSION=)"ASLFULL-v0\.577"',r'\1"ASLFULL-v0.578"',s,count=1); assert 'APP_VERSION="ASLFULL-v0.578"' in s
open(p,'w',encoding='utf-8').write(s)
