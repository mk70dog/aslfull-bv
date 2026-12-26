# ASLFULL(aslfull-bv)引き継ぎ HANDOFF.md

作業の区切りごと・版ごとに更新して push する。最初に SK3_UI_MIGRATION.md(指示書)を読む。

## 0. いまの作業
- **【2026-12-26 v597(ダルマ「実施」)で sample-ui62 を main に。次は sample-ui63 = 人力移動(C10.3・C10.31)と砲の絵の入れ替わり(作業中)】** 内容: 地図の砲(置く・向き・状態・絵)と、Limber・牽引(C10.1〜C10.26)。「実施」なら merge → 次は sample-ui63 = 人力移動(C10.3)で地図の砲を動かす・押してからつなぐ(C10.31)。確認 dev/t85.js(27)・t30・t34・t35・t52・t55・t56・t63〜t68・t72・t74〜t84。作り方 dev/a2_gn_glue.js+a2_build62.py。
  - 前は新しい画面に砲を置く所も砲のメニューもなかった。砲は eh{gun,facing,st,gid,tow}。st.lim=牽引状態、tow=つないだ車両の vid、st.ti=TI(A4.8)、st.nof=この Player Turn は撃てない(ti・nof は nmTurnClrCore で消す)。TI・nof の部隊は A・射撃グループから外れる(grpStack)。
  - つなぐ・外す: 車両の移動の帯(gnBar → M.gk → mfGnDo)。MP は 1/2、M# が丸で囲まれた砲は 2/3(GN_CIRC、カウンターの絵から読み取り)。車両の T# は AFV_DATA.tn、砲の M# は GUN_DATA.m。弾薬の PP −4/−8(C10.13)は rdWhy。+1MP・建物・瓦礫は旧 ASLFULL_TOW_MF(S_LOS.mfTowing)、壁・生垣は MF_TOWSIDE。76〜107mm 迫撃砲は例外。
  - 車両の撃破で砲も破壊(gnDead、CVP 2)。砲の CVP は MF_VCV に足した。
  - まだ(手で): LF の砲(裏面に口径、C10.24)、RFNM・NM(M の下に * の砲、H 章の注)、操作班が MF を半分より多く使ったか、後退・迂回の禁止、en portee・トレーラー、TI の白兵戦の修正、C11.3 の Emplaced を失うこと、馬・荷車。
  - 気づいた点(直していない): カウンターの絵が入れ替わっている砲がある。g_20flak30_ge ⇔ g_20flakv38_ge、g_20itk38bsw_fin ⇔ g_20itk35br_fin(どのシナリオにも出ない)。
- **【2026-12-26 v596(ダルマ「実施」)で sample-ui61 を main に。次は sample-ui62】** 内容: 付随攻撃(D.8 の表)を OBA・DC・FT・地雷・上からの砲に、乗客の軽対戦車兵器(D6.1・C13.8・C13.81)。「実施」なら merge → 次は砲の牽引(C10)。確認 dev/t84.js(20)・t30・t32・t34・t35・t52・t55・t56・t63〜t68・t72・t74〜t83。作り方 dev/a2_cv_glue.js+a2_build61.py。
  - cvHex=その Location 全部への攻撃(General)、cvSpec=狙った車両の付随(Specific、CE の修正だけ)。ボタンの rc に h・sd・one・g・mn・oba を入れて mfCvGo → mfMcFromB。オンラインは mfOnOrdO(t,ci,h,rc)。
  - OBA: 車両がいるヘクスは同じ DR から両軍の歩兵・★の車両・AFV(C1.55、AF・OT・TEM は自動)・乗客・乗員を出す(cvOb)。直した計算: CH は正の TEM が逆・AFV は TEM なし(C3.71・C3.72)、36 FP 超の分(C.7)、装甲なしの車両にも TEM(C1.52)、K より 1 大きい DR も Shock・走行不能(C1.55)。
  - DC: 部隊のメニューから開くと隣の敵のヘクス・AFV を選べる(DCG.from・fsd・th・vid)。AFV を狙わない時はその乗員・乗客に当たらない(D.8 の表)。Position 12 以上は他の装甲なしに 15 FP(C7.346)。
  - FT: 歩兵などを撃つと装甲なしの車両とその乗客にも。AFV は「FT で AFV を狙う」(A22.34・C7.344 正誤表)。固有の FP とは別の攻撃(ftRow)。
  - 地雷: 部隊・車両のメニューと移動の帯の「地雷の攻撃」(mfMnOpen、RY.mode='mn')。シナリオに地雷があるか、地図に印がある時だけ出る。
  - 軽対戦車兵器: 編成が持つ PSK・ATR などが「撃つ武器」に出る(cvLat。前は PF だけ)。乗客は PIAT・SCW だけ、トラックは +2、動いた車両は Case C、車両の中の全員に 1 FP(赤い目だけ)。
  - まだ(手で): 地雷原に入った時の自動の知らせ・Clearance・FFE で地雷が減る(B28.62)、投げる DC の車両から、DC が装甲のない面に当たる時の IFT(C7.346)、乗客の LATW の Case C1・C2・C4、MOL、当たる車両の無作為選択。未確認: 実機・2 台の iPad。
- **【2026-12-26 v595(ダルマ「実施」)で sample-ui60 を main に。次は sample-ui61】** 内容: 同じヘクスの射撃(A7.21・A7.211・A7.212)・撃ち下ろし(D6.61・D5.311)・Unlikely Kill(A7.309)・乗員への射撃の結果(D5.34・D5.341)。**12-26 ダルマ「実施」で 4 つを追加**: A7.212 で止める・乗員の士気チェック・OT を上から撃つ To Kill・空中炸裂。「実施」なら merge → 次は sample-ui61 = 乗客への付随攻撃(FT・砲撃・DC・地雷)と乗客の LATW(C13.8)。確認 dev/t83.js(22、追加の分)・t82.js(24)・t30・t35・t52・t56・t63〜t68・t72・t74〜t81。作り方 dev/a2_rf3_glue.js(前の rf_glue を置き換え)+a2_sh3_glue.js+a2_sh2_glue.js+a2_build60.py。
  - 同じ Location: 撃つ側は IJ.sA={h,sd}。hexOfPx が ab('A'|'B')を付け、grpAt が shSkip で軍を分ける。⇄ は IJ.sA を入れ替える。部隊のメニューの「同じ Location の敵 撃つ」(mfShHere)。上の階から乗っている部隊へは TPBF(徒歩には PBF、fx().tpb で選ぶ)、下から上へは PBF で BU の乗客も撃ち返せる(A7.212 の EX)。
  - 撃ち下ろし: shAdv=高さの差(S_LOS.result.elevA−elevB、階を含む)と距離。差>距離なら BU の HT の乗客・OT の乗員に当たり CE は 2−(差−距離)、OT の車両は ★ Vehicle の行(D5.311)。rc.bv=1 で BU の乗客も士気チェックへ。
  - CE の修正は「CE の修正」の行で手でも変えられる(IJ.ceV、目標の車両ごと)。H 章の注が届いたら車両のデータに入れる。
  - 使う 10 枚の盤(1・2・3・4・5・8・20・21・22・23)は全部高さのデータがある(12-26 に確かめた)。
  - A7.212: shBlk(mfIjStep2 の始め)。自分の Location に既知の敵がいれば、ほかの Location は撃てない(隠蔽だけ・武装も装甲もない空の車両だけなら撃てる)。射撃グループのヘクスも shFgOk で外す。
  - 乗員: 「…を乗員で判定」→ mfShMc → 士気チェックの画面に乗員 1 人(士気は D5.1、u.cv={id,nm})。閉じた時 shCrDone。守られていない乗員=混乱 st.cbrk(車両は止まる・動けない・撃てない)→ 車両のメニュー「車両の下へ」(mfShOut)で放棄、除去=すぐ放棄。CE の修正がある乗員=失敗はスタン、除去・損耗はリコール。
  - To Kill: unarmoredHit に MF_SHR(OT で shRed()>0)。砲も LATW も同じ所を通る。
  - 空中炸裂と砲の結果: rfOrd が砲(ITT・ATT)・車載機銃・IFE の結果も目標ごとに出し、士気チェックへ送る。林への迫撃砲は −1、CE・OT の乗客と乗員は CE の修正 −1、OT の AFV は ★ の行で空中炸裂の修正なし(D5.311)。命中は th.drm からの差で目標ごとに見る(車両の大きさなど)。迫撃砲で車両を狙うと「入力が足りない」で止まっていたのを直した(いつも ATT)。
  - まだ(手で): 砲・LATW が車両に当たった後の付随攻撃で、上から撃った OT の BU の乗員(今は CE を選べば出る。sample-ui61 で直す)、CH の時の乗客・乗員の CE の修正、当たる車両の数の無作為選択、OBA の空中炸裂(ui61)。未確認: 上からの LATW は砲と同じ計算の所を直しただけで画面では試していない、丘での撃ち下ろしは高さの値を入れて試しただけ(実際の盤 2・3・8 では未確認)、実機、2 台の iPad。
- **【2026-12-26 v594(ダルマ「実施」)で sample-ui59 を main に。次は sample-ui60 = Unlikely Kill(A7.309)・同じヘクスの射撃(A7.211)・撃ち下ろし(D6.61・D5.311)(作業中)→ sample-ui61 = 乗客への付随攻撃(FT・砲撃・DC・地雷)と乗客の LATW(C13.8)→ 砲の牽引(C10)】** H 章の PDF はプロジェクトにない(p.254〜601 が抜けている)。車両ごとの CE の修正(D5.31)はダルマに独ソの車両の注を頼んでいる。それまで +2 で計算し画面で手で変えられるように。前の内容: 乗っている部隊の射撃(D6.1・D6.22・D6.6・D6.7・D2.42・D3.3)と、乗っている部隊への射撃(D.8・A7.307・A7.308・D6.61・D6.62)。確認 dev/t81.js(21、A7.34 の後の EX「8FP 対 砲弾孔の分隊+HS を乗せたトラック」を DR 3・6・7 で通し)・t30・t35・t63・t64・t66〜t68・t72・t74〜t80。作り方 dev/a2_rf_glue.js+a2_build59.py。
  - 撃つ側: grpStack が A(と射撃グループ)のヘクスで rfSkip を見て、IJ.rs で選んだ「撃つ部隊」だけを数える(徒歩/車両ごと/動いていない CE の装甲 HT と徒歩いっしょ、D6.64)。FP の倍率は F.aslMountK(自動)=乗車 ½ × 自分の MPh の射撃 ½ × Motion・停止していない ½(D2.42 は AFPh・Mounted Fire と重なる)。AFPh の ½ は元の計算にある。手で選ぶ時の倍率も、動いた後の AFPh の二重の ½ をやめ、動いたトラックを ¼ に直した。
  - 目標: rfRes が同じ DR から、装甲のない車両(★ Vehicle の行、ASLFULL_OBA_UNARMEFF)・徒歩・CE の乗客(+2、正の TEM とは大きい方)・乗っている部隊(Rider とトラック)に分けて出す。区分は fo.rc={cl,v} で士気チェックへ(window.MF_RDCL。オンラインは X.od の rc)。壁・生垣・蛸壺・砲弾孔・AFV の陰の TEM は乗っている部隊にはない(B9.3)。壁・生垣は車両にはある。
  - 移動フェイズに車両が動いている時は、その車両と乗っている部隊だけが目標(A8.1)。車両を狙った命中の後は rfSpec(付随攻撃 D.8A、CE の修正だけ。Shock・Stun の時は Rider だけ)。
  - まだ(手で): 高い所からの撃ち下ろしと Air Burst(D6.61・D5.311)、車両ごとの CE の違い(H 章の注)、FT・砲撃・DC・地雷の付随攻撃、Unlikely Kill の dr(A7.309)、同じヘクスの TPBF(A7.211)、乗客の LATW(C13.8)、同じ列で当たる車両の数の上限、撃った後の印。未確認: 2 台の iPad で区分つきの判定を送る所・実機。
- **【2026-12-25 v593(ダルマ「実施」)で sample-ui58 を main に。次は sample-ui59 = 乗客の射撃と、乗っている兵への射撃(D6.1・D6.6)(作業中)】** 内容: 地図での乗車・下車・飛び降り(D6)、放棄・乗り込み(D5.4)、撃破された車両の生存 DR(D5.6・D6.9)。確認 dev/t80.js(52)・t30・t35・t63〜t68・t72・t74〜t79。作り方 dev/a2_rd_glue.js+a2_build58.py。
  - 乗っている部隊は歩兵のまま一覧にあり eh.rd={v 車両の番号 V.vid,k 'p' 中|'r' 上}。rdTick(Draw と mvSync)で車両の位置に合わせる。車両が消えたら降りた扱い。st.mpu=乗り降りで使った MP、st.mfU=降りるまでに使った MF、st.noLv=この MPh は出られない理由(どれも nmTurnClrCore で消す)。
  - 乗る: 歩兵の移動パネル(M.ld、FFNAM の射撃を受けてから「乗り終える」、D5.43)。MF は 4(SMC も、A4.11)−SW の超過、指揮官の +2 なし・IPC +1 あり(rdMf)。車両に残る MP=残り MF×¼。定員は rdWhy(SW の PP も数える)。
  - 降りる: 停止中か動く前、1 スタック ¼(切り上げ)、3/4 を超えて使った後は不可。部隊は 1+使った ¼ ごとに 1MF、残りで歩ける。
  - Rider: 道路以外の林・果樹園・建物・瓦礫、砲塔を回すのは飛び降りるまで止める(D6.21)。飛び降り=NMC の画面→SW の dr の小窓(#mfRdP)。
  - 撃破(移動中・メニュー)で生存の小窓: 乗員は車両乗員 1-2-x、乗客は 1 ユニットずつ。炎上は全部除去。移動中の撃破で CVP が入っていなかったのを直し、乗員が生き残れば −2(MF_VCB、A26.211)。FIN の車両乗員 1-2-7(混乱 7、国別能力表)を足した。
  - 行軍の道すじ(ダルマの指示で同じブランチに追加): SK3 v1901 と同じに。起点=黒い丸の 0 と「起点」、途中=青い丸の番号と MF/MP(CX はオレンジ)、行き先=部隊のカウンター(動かしている間は地図のカウンターそのもの、歩兵で絵がなければピン)。前の写真の START は出さない。dev/a2_rt.py が SK3 の関数(nmRt*・nmRouteCtr*)を写す。
  - 白兵戦の画面は地図の乗車を引き継ぐ。#PP のない車両(Listing で pp なし)は中に乗れないように直した(ui57 は乗れた)。
  - 判断: 放棄車両に乗り込んだ MPh は、その車両は動けない(D5.42 は乗る部隊が全 MF を使うとだけ書く)。
  - まだ(手で): 砲の牽引(C10)、武器の取り外し(D6.631・D6.83)、自壊(D5.411)、装甲 HT の乗客への撃ち下ろし・巻き添え(D.8)と CE +2、Mounted Fire の半減、走行不能の TC(D5.5)、迂回中の車両からの下車、車両サイズの入口、「降りた部隊が動き終わるまで他は動かない」。未確認: 2 台の iPad・実機。
- **【2026-12-25 v592(ダルマ「実施」)で sample-ui57(乗っている兵の白兵戦と車両の捕獲 A11.52・A11.611・A11.62・A21.2)を main に。次は sample-ui58 = 地図での乗車・下車と放棄(D5.4・D6)(作業中)】** 確認 dev/t79.js(52)・t63〜t78・t30・t35。作り方 dev/a2_pr_glue.js+a2_build57.py。
  - 乗っている印 x.rd={k 'r' Rider|'p' Passenger,V 車両} は白兵戦の画面だけ(地図の乗車はまだ無い)。Rider: 受ける −1・攻撃 +1、車両は攻撃できない。Passenger: 装甲なしの止まった車両で、降りている敵がいなくなってから捕獲だけ(−2 と +1、反撃 +2)。装甲 HT の Passenger は CE なら車両の攻撃に FP を足す。撃破で全員除去。Rider の PIN・混乱は Bail Out(NMC は手で)。
  - 捕獲: Q.capq={s,V,w un|ab|at,P}。武装も護衛もない止まった装甲なし=すぐ、放棄(st.aband、車両のメニューの「放棄」)=敵の兵がいなければ終わりに、いれば CCV の攻撃で「捕獲を試みる +1」。e.capd={n 元の国,by 乗員} で自分の側へ移す。乗った部隊は損失に数えない(u.inv)。CVP: 放棄は乗員の 2 を引く、捕獲した車両を失うと乗員の分だけ。
  - 一緒に直した: 装甲のない車両(v.unarmored)の白兵戦が「OT −2」になっていたのを「装甲なし −3」に(トラックには AF の値が入っている)。
  - ルール確認(12-25、ダルマの指示。原本 A44・A45 の画像・索引・正誤表 2025-12): ①捕獲を試みる攻撃は修正後 DR≦CCV で捕獲。A20.22 は「乗員のいる AFV 以外」への CC に使え、同値は「1 ユニットを捕獲」、A11.5 は車両の Kill Number=CCV とする。前の「同値は走行不能」は誤り(普通の攻撃なら走行不能のまま)。②攻撃しない捕獲は any Infantry unit(A21.2)・opposing Infantry(A11.52)、Infantry=徒歩の SMC・MMC 全部(索引)なので、混乱・狂乱・非武装も可に直した。捕獲を試みる攻撃は、混乱(A10.4・A11.16)・非武装(A20.5 は対 Personnel だけ)・狂乱(A20.22)は不可。③A20.22 から、装甲のない止まった車両(武装・乗員あり、乗客なし)にも捕獲を試みられるようにした。原 DR2 の 3 個目の dr(A11.501)は 1・2=捕獲、3=走行不能(文なし、判断)。
  - SK3: v1901(白兵戦と KIA)は main に入った。
  - まだ(手で): 地図の乗車・下車、放棄した乗員のカウンター、捕獲した車両の罰則(A21.22)と再び奪われた時の CVP、武装のある装甲なし車両を捕獲した時の乗員の捕虜、Passenger の DR2 の指揮官誕生、騎兵・自転車。未確認: 2 台の iPad での捕獲。
- **【2026-12-25 続き】** 下の①③④⑤⑥は SK3 リポジトリのブランチ fix-ccrule(v1901)で直した(main に入った)。⑦は SK ルールブック p25 と照合して誤りではないと分かった(取り消し)。②は本に書かれていないので直していない。⑧⑨はまだ。
- **【2026-12-25 SK3 アプリ(v1900)とルールの突き合わせ】** 基準は SK3 アプリ内の和訳(NM_RLS、3.2.3・3.3.1・3.8・5.4)。計算を実際に走らせて確かめたもの: ①PIN の指揮官の修正が白兵戦に効く(nmCCCalcL) ②混乱と統制をまとめた目標で混乱の −2 が付かない ③車両の反撃に、混乱 −2・CX −1・未熟兵の CCV −1 が入らない(nmCvSpCalc) ④CX の歩兵が車両を攻撃しても +1 がない(nmCvCalc) ⑤KIA で、もう混乱していた部隊が損耗しない(nmMcKia)。コードを読んで確かめたもの: ⑥歩兵と車両が混ざる白兵戦の画面で、車両の攻撃を CCV でなく歩兵の FP と比べる(nmMxPrev) ⑦原 DR2 でちょうど走行不能の時、3 個目の dr で消えることがある(nmCvAtk の <=2) ⑧白兵戦に近接防御兵器 sN がない ⑨混戦への外からの射撃を両軍に当てる案内がない。未確認: 米伊英などの指揮官の混乱士気。
- **【2026-12-25 v591(ダルマ「実施」)で sample-ui56(撤退・浸透・不意打ちの撤退 A11.2・A11.21・A11.22・A11.41)を main に。次は sample-ui57 = 乗車兵の白兵戦と車両の捕獲(A11.52・A11.611・A21.2)】** 確認 dev/t78.js(33 項目、A33 の K4 の例を通しで)・t68(2 台 64、混戦の印)・t77(31、A33 の I5 の例)・t30・t35・t63・t66〜t76・t45/t47/t52〜t59/t61/t62/t64/t65 ERR 0。作り方 dev/a2_wd_glue.js+a2_build56.py。
  - 混戦の印: S_LOS.vcCtl.m['盤:列:行:階']={on,g:{国:[編成]},v,t 手番,at}(c・v・p・q と同じ同期)。白兵戦が終わって両軍が残ると付き、次の手番から自動で「混戦」(不意打ちなし・撤退できる)。「前からの混戦」「混戦ではない」で手でも変えられる。
  - 撤退: 部隊の「撤退」(x.wd)。最初の攻撃の前だけ。攻撃できず、その部隊だけ −2+残る味方の数(ccDel・ccMix=目標ごとの修正。混乱の −2 も同じ所)。損耗(x.hit)したら失敗。混乱した部隊は自動で撤退、離れられなければ除去(A11.16、護衛・壊乱を除く)。
  - 浸透: 原 DR2 の攻撃側・原 DR12 の目標(x.inf={o 順番,k})。同時の白兵戦では手番の側の攻撃が先に解決されるとして、離れたあとの攻撃から外す(infPre)。車両がいる時は攻撃のすぐあとに尋ねる(G.sq.io)。
  - 不意打ちの撤退: 成功した側の部隊ごとの札。白兵戦の前と、全部終わったあと。
  - 離れた部隊は G.out へ移り、結果の画面から行き先を地図で選ぶ(MF_WD、#mfAdvB の帯)。既知の敵がいる所は出さない。「?」がいれば除去して、無作為の敵 1 つが「?」を失う(A11.21。ダミーだけなら入れる)。オンラインで中身の見えない「?」は動かして札で知らせる(手で)。
  - 浸透は A11.22 の本文どおり「原 DR12 で攻撃された部隊」だけ(12-25 にルールを確認)。早見表の ORIGINAL 12 も「CC Defender may withdraw (A11.22)」。A33 の K4 の例は「either or both squads」と書くが、同じ例で攻撃されたのは 4-4-7 だけで、実際に離れたのも 4-4-7。正誤表(2025-12)に A11.22 はなく、例と本文のどちらが優先かの決まりは見つからなかった。
  - A33 の例の全部と突き合わせて直したもの: 車両に攻撃される歩兵の CCV は PIN で −1(I5 の例 3−1)・Street Fighting は車両の攻撃に +1・車両の機銃は原 DR12 で故障(H3 の例、CMG は st.cmg)・CX の −1 は CX の目標だけ(A.5)・隠蔽した目標が 1 つでもいれば攻撃の FP は半分(A11.19。前は全員隠蔽の時だけ)。
  - 名前の衝突に注意: ccMix・infHTML・own・mgMor0 など、同じ閉じた中に同じ名前の関数があった。足す前に index.html を検索する。
  - まだ(手で): 行き先の MF(CX になるか)・IPC・地雷や FFE、自分の側の砲や車両だけの Location、撤退先でのスタック超過。
- **【2026-12-25 v590(ダルマ「実施」)で sample-ui55(車両がいる Location の白兵戦 A11.31)を main に。次は sample-ui56 = 撤退と浸透(A11.2・A11.22・A11.41)(作業中)】** 確認 dev/t77.js(26 項目、A11.622 の PzKpfw IVJ の EX を通しで)・t68(2 台 63)・t30・t35・t63・t66〜t76・t45/t47/t52〜t59/t61/t62/t64/t65 ERR 0。作り方 dev/a2_sq_glue.js+a2_build55.py。
  - lkCC で、どちらかに車両がいれば lkSq → CCG.kind='inf' のまま CCG.sq={turn,base,V:{A,D},ps,m 'inf'|'cv'|'va',cv,va}。車両のない側が先、両方にあれば手番の側(MF_PW.phn)。不意打ち(A11.32)・逃げる捕虜(A11.33)はその側が全部先(A11.34 で番号の大きい方)。部隊の印 sa=攻撃済み・sh=歩兵に攻撃済み。sqNext が次の番を決め、だれも攻撃できなければ ccFin。
  - 車両への攻撃(sqCv): CCV と DRM は地図の状態から(OT・CE・MG・走行不能・Motion・護衛 A11.51)。撃破=残骸+CVP、走行不能=st.imm。原 DR2(A11.501)・原 DR12(A11.621)。
  - 車両の攻撃(sqVa): 機銃は 1 回ずつ、相手の CCV は合計(A11.62 の EX「5-16」)。sN(mfSqSn)は攻撃されたあとか不意打ちの側だけ、16FP を士気チェックの画面へ(mfMcFromB の 7 番目 sn0、LLMC・LLTC なし A11.141)、閉じると白兵戦に戻る。
  - 混乱と統制が混ざる目標: 混乱した目標だけ −2(ccMix、A11.16 と A11.622 の EX)。車両なしの白兵戦にも効く(前は全員混乱の時だけ −2 だった)。
  - 部隊のメニューの「白兵戦(車両を攻撃)」「(車両が攻撃)」は 1 つの「白兵戦(車両あり)」に。マルチ判定の白兵戦(地図なし)は前のまま。
  - まだ(手で): Withdraw・Infiltration の移動、Street Fighting の判定(押す)、乗車・騎乗の兵(PRC、A11.611)、放棄車両・非装甲車両の捕獲(A11.52・A21.2)、未確認: 2 台の iPad での車両の白兵戦・逃げる捕虜+車両。
- **【2026-12-25 v589(ダルマ「実施」)で sample-ui54(捕虜・非武装・Melee への射撃 A20.54)を main に。次は sample-ui55 = 車両がいる Location の交互の白兵戦(A11.31)(作業中)】** 確認 dev/t76.js(32 項目)・t35・t68(2 台 63、Melee の結果が相手に届く)・t66・t67・t69〜t75・t30/t45/t47/t52〜t59/t61〜t65 ERR 0。作り方 dev/a2_build54.py(士気チェックの本体と mfPwUi を直接書き換え)。
  - lkMc(h,sd,type,fire,{fs 撃った側,ins 中から}): 外からの射撃は、護衛に付く捕虜(MF_PW.mcU、u.pris=記録の番号)・非武装(u.una)・Melee なら両側の部隊(隠蔽は除く)を同じ画面に出す。無作為選択も全員で。オンラインの頼みは q.i=1 が同じ Location からの射撃。
  - 捕虜・非武装: 士気 6(カウンターは (1)-0-6。指揮官は自分の士気)、混乱せず損耗、原 DR12 は除去(A10.31 の「混乱しないものは除去」)、KIA の残りも損耗(A7.301)、Heat of Battle なし(A15.1)、ELR なし。捕虜は PIN・PTC・LLMC・LLTC を受けない。非武装は受ける。護衛が PIN なら逃げる捕虜も PIN。
  - 指揮修正・LLMC・狂乱の NTC は同じ側だけ(mgSame)。ELR は国ごと(mgElrOf。手で選べるのは画面の国だけで、ほかの国はシナリオの値)。
  - CVP: 味方の射撃で失った捕虜・非武装は 2 倍(MF_PW.ownF・dbl)。非武装の分隊の損耗も数える(v588 では数えていなかった)。
  - 一緒に直した: 捕虜の NTC と MMC の士気は 6(v585〜v588 は替わりの未熟兵の士気)、非武装の MMC の捕獲は未熟兵の −1(A19.35)、不意打ちに未熟兵の +1。
  - 12-25 ルール確認(ダルマの指示)で足したもの: ①原 DR12 の捕虜・非武装は除去で正しい(A10.3 の EXC に Unarmed、A10.31 は「混乱しないものは除去」、例外は英雄・狂乱の指揮官・日本軍分隊だけ)。同じ文から狂乱の分隊・HS も除去に直した(前は損耗)。②残留火力(同じヘクスから撃つ形で開く)で捕虜が外れていたのを直した。③移動フェイズの射撃は動いている部隊とその捕虜だけ(fo.mv、A8.1)。④OBA の結果に「部隊で判定」(dev/a2_ob_mc.js、階ごと、両軍、味方は士気 −1=MCG.fr、C1.54。オンラインは mfOnOrdO、q.o=1)。
  - まだ(手で): 砲撃で、正確に置いた観測者自身の士気 −1 なし(C1.54)・FFE に入った時や弱い場所へ動いた時の攻撃(C1.51)は自分で OBA の画面を開く。車両がいる Location の交互の白兵戦(A11.31)・Withdraw と Infiltration の移動・狂乱の始末(A20.4)。
- **【2026-12-25 v588(ダルマ「実施」)で sample-ui53(非武装・捕虜の白兵戦 A20.5)を main に。次は sample-ui54 = 捕虜・非武装がいる Location への射撃(A20.54)(作業中)】** 確認 dev/t75.js(32 項目、A20.55 の EX を含む)・t68(2 台 59)・t66・t67・t69〜t74・t30/t45/t47/t52〜t59/t61〜t65 ERR 0。作り方 dev/a2_build53.py(白兵戦の本体と <script id="mfPwUi"> を直接書き換え。直した後のモジュールは dev/a2_pw_glue.html)。
  - 非武装(kind 'una')も白兵戦に出る: FP 1、損耗は分隊→HS→除去、捕獲できる、混乱しない。敵を除去・捕獲すると、同じ攻撃の同じ大きさ以下の 1 つが未熟兵で再武装(指揮官はそのまま、A20.551)。護衛は捕虜以外への攻撃が半分(A20.52)。
  - 逃走(A20.55): 捕虜の画面の「逃げる」→ NTC(CCPh ごとに 1 回、Melee なら不要)→「白兵戦へ」。CCG.pr=1 で捕虜が先に全部攻撃(A11.33)、次に相手と、捕虜の側のほかの部隊。護衛を外した目標は振れない。敵がいなくなれば自由、残れば記録 r.mel=1(その場所の捕虜全部)。護衛を除去済みなら r.ng=1。
  - 移動中(A20.54): 非武装の敵だけのヘクスで、移動パネルの「非武装の敵を攻撃」(CCG.mph=1)。失敗で停止。両方が同時に攻撃し、非武装も FP(1) で反撃する(12-25 にルールを確認して直した: A11.1 の EXC に「vs Unarmed units (20.54)」があり CC は同時が基本、A11.3 の順番の例外は車両・不意打ち・捕虜の 3 つだけ、2025-12 の正誤表に A20.54 はない)。同じ MPh に 2 度目に攻撃された非武装は反撃しない(A4.152 の Infantry OVR と A11.12 にならった読み、記録 r.mp)。入った部隊が全滅したら移動は終わり。非武装は既知の敵のヘクスに入れない。
  - 一緒に直した: 先攻・後攻の白兵戦で、後攻に攻撃できる部隊がいないと終わらなかった(捕虜の護衛も決まらなかった)。
  - まだ(手で): 外からの射撃が護衛と捕虜・非武装の両方に当たる(A20.54、MC 失敗は損耗)・Withdraw と Infiltration の移動・車両がいる Location の交互の攻撃(A11.31)・始末(A20.4)の狂乱の自動。
- **【2026-12-25 v587(ダルマ「両方実施」)で sample-ui52(包囲 A7.7、カウンターの照合)を main に。次は sample-ui53 = 捕虜・非武装の白兵戦(A20.5)(作業中)】** 確認 dev/t74.js(27 項目、A7.71 の EX を含む)・t68(2 台 59 項目)・t67・t69〜t73・t30/t45/t47/t52〜t59/t61〜t66。作り方 dev/a2_enc_glue.html+a2_build52.py(<script id="mfEncUi">、window.MF_ENC)。
  - カウンターの照合(12-25 ダルマの写真、dev/ctrcmp.js = `node dev/ctrcmp.js <index.html の絶対パス>`): 独 16・ソ 14・芬 4 種の混乱士気・枠・下線・煙幕が全部一致。直したもの: 独 4-6-8・2-4-8、ソ 4-5-8・4-4-7・2-4-8・2-3-7 は自己回復の枠なし、独 8-3-8 は Assault Fire 可、ソ 1-2-7(乗員)を追加。写真がないもの: 芬 8-3-8・3-3-8・5-4-8・2-3-8[1]・4-4-7・2-3-7・4-3-7・2-2-7・2-2-8・指揮官 8+1、NKVD、SS の 8-3-8・5-4-8・4-6-8 など(混乱士気はチャートと一致)。
  - 記録 S_LOS.vcCtl.q['盤:列:行:階']={n 包囲された国,on,at}(c・v・p と同じ同期)。射撃の記録(logResult の包み)で、同じ PFPh/DFPh/AFPh・同じ側・同じ Location への続いた射撃の入り方(0〜11、偶数=ヘクスサイド、奇数=ヘクススパイン、U/D=上下の階)を集める。出目 2(畏縮込み)で NMC 以上にならない火力・遠距離・外れた砲は数えない。
  - 効果: MC・PTC の士気 −1(狂乱・英雄を除く、LLMC・回復は除く)・射撃 +1(IFT、砲の TH)・最初の Location の MF 2 倍(移動・潰走、突撃は文だけ)・A20.21 の降伏・阻止できない(A10.532)。全員が離れると消える。部隊のメニューの「包囲」で手でも変えられる。
  - A7.72(上の階から 1 階へ下りられない)は毎回計算。階段の印のデータがない盤は、階段があるものとして数える。
  - まだ(手で): 掩体(B30.32)・車両の PRC・煙や OBA・LATW を撃つ側の +1・英雄や狂乱になった/捕まった人だけ外す・一部だけ離れて戻った時・Scaling と Blaze(A7.72)・Minimum Move・1 つのスパインと別の 2 辺で 3 辺と数える読み方。
- **【2026-12-25 v586(ダルマ「両方実施」)で sample-ui51(ユニット一覧・カウンター一覧、混乱士気の修正)を main に。次は sample-ui52 = 包囲(A7.7)の自動判定(作業中)】** 確認 dev/t73.js(17 項目)・t68(2 台 57 項目)・t67・t70〜t72・t30/t45/t47/t52〜t59/t61〜t66 ERR 0・t69。作り方 dev/a2_un_glue.html+a2_build51.py(<script id="mfUnUi">)。
  - ☰ → ゲーム → ユニット一覧・カウンター一覧。nmTvOpen('unit'/'cnt')。中身は UNIT_PAGE・ASLFULL_CNT_PAGE(旧タブと同じ関数)を組み直す。「このシナリオ」は window.MF_UNSC で collect を絞る。カードの ID は data-u。
  - カウンターの 14 セグの数字は出さない(旧タブでも。NM_CNTSEG=true で戻る)。
  - 絵がない: 8-1 装甲指揮官(独)、9-2 装甲指揮官(ソ)、装甲キューポラ。壊乱時士気(12-25、sample-ui51 に含む): 指揮官は独・ソ・ソ政治将校・芬とも実物の写真で表の士気と同じと確認して直した(芬 8+1 だけ写真がなく 7 のまま)。分隊・HS・乗員は国別能力チャートに合わせた(乗員 2-2-8=8、ソ 6-2-8=8、NKVD 6-2-8=9、2-3-6・2-2-6 HS=4)。乗員は自己回復可、芬蘭の未熟兵は不可(A10.6)。独・ソの分隊・HS の自己回復は sample-ui52 で直した。プロジェクトの CounterDB は古い値のまま。
- **【2026-12-25 v585(ダルマ「実施」)で sample-ui50(捕虜・降伏 A20)を main に。次は sample-ui51 = ユニット一覧・カウンター一覧(作業中)】** 確認 dev/t72.js(25 項目)・t68(2 台 57 項目)・t67・t69〜t71・t30/t45/t47/t52〜t59/t61〜t66 ERR 0。作り方 dev/a2_pw_glue.html+a2_build50.py(<script id="mfPwUi">、画面 #mfPw、window.MF_PW)。旧タブの A20 はそのまま残っている(新しい画面からは開かない)。
  - 記録 S_LOS.vcCtl.p[id](勝利条件の c・v と同じ同期)。s=sur(返事待ち)/pris/free/gone/x(離脱)。護衛は g=編成・gp=ユニット番号で、分割(nmGeMoveUnit)でもついていく。
  - 降伏: 潰走の画面の下に判定(A20.21: 離れられるか・包囲・壊乱・降伏しない種類・No Quarter)。白兵戦の「捕獲を試みる」と A20.221、Heat of Battle の降伏もここへ。オンラインは捕まえる側の iPad が受け入れ・護衛を決める。
  - 護衛: US# の 5 倍まで(A20.51)、渡す・放すは RPh/APh、いなくなると代わりか非武装。非武装は編成の item kind:'una'。再武装は未熟兵(A20.551)、Scrounging(A20.552)。
  - VP: 捕まえた時に CVP、終了時は 2 倍(MF_PW.extra、BV130 は SSR で除く)、逃げた・放した分は引く。
  - まだ(手で): 捕虜のいる Location への射撃(A20.54)、逃げる時・非武装の CC の攻撃そのもの(結果だけ入れる)、車両の捕獲(A21.2)、包囲(A7.7)は自動で見ない、対ソの SS は 6-5-8・3-4-8 の札で見分ける、Commissar、Massacre の ELR +1(知らせだけ)。
- **【2026-12-25 v584(ダルマ「実施」)で sample-ui49(勝利条件: Control と VP、A26)を main に。次は sample-ui50 = A20 捕虜・降伏(作業中)】** 確認 dev/t71.js(30 項目、全シナリオの目標と評価)・t68(2 台 53 項目)・t67・t69・t70・t30/t45/t47/t52〜t59/t61〜t66 ERR 0。作り方 dev/a2_vc_glue.html+a2_build49.py(<script id="mfVcUi">、window.MF_VC、シナリオごとの条件は DEF)。
  - 記録 S_LOS.vcCtl={sc,c(Control),v(数)}。同期は鍵ごとに新しい方(nmsApply の包み)。隠蔽・HIP の Control は h=未宣言で送らない(A26.15)。隠れた武装部隊がいる所への相手の Control は受けない。
  - Control: 武装した統制 MMC が、敵の武装した部隊のいない建物・ヘクス(地上階)・Location を占めた時(A26.11〜.14)。移動の途中でも取り、1 ヘクス取り消す・取り消すで戻る。建物のないヘクスは武装車両で一時的(A26.12)。
  - 目標は盤の地形から計算(BV124 6・BV128 30・BV133 5・BV136 5・ASLD 19 Location・レベル 3 は 7 ヘクス)。最初の持ち主は設置範囲から DEF に書いた(A26.11)。BV136 の盤 5 とASLE は「なし」から。
  - VP: 士気チェック・K/KIA・白兵戦の除去と損耗、車両の「撃破」で CVP。部隊のメニューの「盤外へ離脱」で離脱 VP。値は A26.211・.212(T-70 6・KV-1 7・T-37 5 で例と一致)。
  - 時機: 即座・Player Turn の終わり(BV126・BV129)・Game Turn の終わり・ゲーム終了に札 #mfVcW。勝敗は知らせるだけで、ターン表は止めない。
  - まだ(手で): Mopping Up・火災・瓦礫・Bypass の Control、捕獲(終了時 2 倍)、BV2 の建物の数、BV3 の盤 8 の火力、BV5 の LOS、BV135 の範囲内の数、ASLC(A と B の組)は条件の文だけ。sample-ui20(BV126 の勝利条件)の判定部分はこれで置きかわる。
- **【2026-12-25 v583(ダルマ「実施」)で sample-ui48(建物の階の記録)を main に。次は sample-ui49 = 勝利条件のヘクス・Control(作業中)】** 確認 dev/t70.js(26 項目)・t68(2 台 49 項目)・t67・t69・t30/t45/t47/t52〜t59/t61〜t66 ERR 0。作り方 dev/a2_fl_glue.html+a2_build48.py(<script id="mfFlUi">、window.MF_FL)。
  - eh.floor(0=1階 Level 0・1=2階・2=3階・+½=屋上)と eh.flK(決めたヘクス。ヘクスが変わると 1 階)。Location=ヘクス+階で、h.lv を grpAt・lkGrps・lkVehs・hexOfPx に渡して同じ階だけを扱う(射撃・MC・回復・白兵戦・合流・隠蔽・オンラインの頼み q.h[3]・mv.f)。残留火力の鍵は '盤:列:行:階'。
  - A・B の階は前からの S_LOS.floorA/floorB。ヘクスを選んだ時に部隊のいる階を自動で入れ(MF_FL.auto)、スポット判定の「階」で変えられる。階段ごし(同じヘクス)は部隊のメニューから、PBF(B23.26・A7.21)。
  - 移動は小窓の昇る・降りる(1MF)、突撃は帯のボタン、潰走は上の階から(行き先のヘクスを続けてタップすると次の階)。
  - まだ(手で): 多層建物の階段の印のデータは盤 1 だけ(ほかの盤は注意を出して昇り降りできる)・Level 3(B23.24、SSR)・Rowhouse・工場の中・落ちた SW と煙幕・火災の階・階ごとのスタック制限・射撃グループの隣のヘクスは部隊のいるいちばん下の階だけ・間接射撃の階の DRM(B23.32)は旧射撃タブの注記だけ。
- **【2026-12-25 v582(ダルマ「実施」)で sample-ui47(隠蔽の得失の自動、A12.121)を main に。次は sample-ui48 = 建物の階の記録(作業中)】** 確認 dev/t69.js(判定モード 23 項目)・t68(2 台 48 項目)・t67・t45/t47/t52/t55〜t59/t61〜t66 ERR 0。作り方 dev/a2_con_glue.html+a2_build47.py(<script id="mfConUi">、札 #mfCon、取る画面 #mfConG、window.MF_CON)。
  - 失う: 移動は 1 歩ごと(開豁地・Assault でない移動)、突撃(開豁地)、射撃(撃ったユニットだけ)、車両(隠蔽地形の外で LOS=H、MP・射撃=B・D)。外したら札に理由と「元に戻す」。判定モードの 1 ヘクスの移動と、敵が「?」だけの時(A12.14)は尋ねる。煙幕手榴弾・回復・SW 回収・爆薬・白兵戦は尋ねる。
  - 取る: Case I・J・K と dr(US#・指揮・TEM/妨害・Lax/Stealthy、±1 の手直し)。オンラインは白兵戦フェイズの帯、判定モードは部隊のメニュー。
  - 開豁地は、その敵から見て TEM・妨害・高度の優位がない時(A10.531)。隠蔽地形は地形の名前(林・建物・瓦礫・果樹園・繁み・麦畑・沼)。オンラインは自分の側だけ。
  - まだ(手で): 夜(E1.3)・Bypass・階・壕/トーチカの中・砲(C11 の据えつけ)・Sniper/WP・捜索と Mopping Up(A12.152・.153)・同じスタックの一部だけの移動・林の中の道路の車両(A12.2)。Case I は実際の盤の例では未確認(BV126 の盤に 17 ヘクス以上の LOS の組が見つからない)。
- **【2026-12-25 v581(ダルマ「実施」)で sample-ui46(オンライン対戦 6: 隠蔽・HIP・ダミーを相手に見せない)を main に。オンライン対戦の 1〜6 はそろった。次は sample-ui47 = 隠蔽の得失の自動(A12.121 の表)(作業中)】** 確認 dev/t68.js(2 台・偽 Firebase、46 項目 OK)・t45/t47/t52/t55〜t59/t61〜t67 ERR 0。作り方 dev/a2_on3_glue.html+a2_build46.py(<script id="mfOn3Ui">)。
  - 送る前に置きかえる: nmGsOwn(編成)・nmsPayloadMap(地図)・nmOppLblPack。隠蔽したユニットは印 msk の「?」1 個に、隠蔽した車両も同じ「?」の編成(qid)に。持ち主が隠蔽・持ち主なしの SW は送らない。HIP(e.hip・e.hipAt)は何も送らない。引き継ぎ用の写しは map.prv(XOR+base64、暗号ではない)で、nmGsTakeover だけが nmPrvOpen で開く。
  - 白兵戦フェイズに敵と同じ Location の「?」は中身を送る(A11.19)。HIP は「?」で出し、ダミーは取り除く。動く HIP は「?」で出る(A12.32)。
  - 何も見えないヘクスも撃てる(IJ.tAuto、½)。隠れた部隊がいる時だけ持ち主に札が出る。ダミーは kind:'dmy'(初期配置だけ、A12.11)。撃たれたダミーは札で除去か士気 7(A12.14)。
  - まだ(手で): 「?」を失う条件の LOS の確かめ(撃った時・敵が入ろうとした時は帯で知らせる)、Random Selection と敵を前の Location へ戻すこと(A12.15)、見えている部隊と HIP が同じ Location の時の 2 列の判定(A12.13)、「?」への砲撃の目標サイズ(A12.2)、OB の「?」の数・隠蔽地形・HIP の SSR の確かめ。
- **【2026-12-24 v580(ダルマ「実施」)で sample-ui45(オンライン対戦 4〜5)を main に。次は sample-ui46 = 6(隠蔽・HIP を相手に見せない)(作業中)】** 確認 dev/t67.js(2 台・偽 Firebase、36 項目 OK)・t67v.js(車両)・t45/t47/t52/t55〜t59/t61〜t66 ERR 0。作り方 dev/a2_on2_glue.html+a2_build45.py(<script id="mfOn2Ui">、札 #mfOnEv・一覧 #mfOnLg)。
  - 送るもの(map.onl.x): ev 判定の知らせ(logResult の写し)・od 頼んだ判定・oa 受けた番号・mv 動いている部隊(q=MF/MP を使うたび +1)・ff 返事(id・q・hold)。保存は aslfull_onl2。
  - 射撃の結果(MC・K・KIA)は「…を相手に送る →」(mfOnOrder)で目標の持ち主へ。持ち主が「自分で判定する →」(mfMcFromB に h0・sd0 を渡す)。車両への TK などの結果は知らせだけ。
  - 移動: 1 歩ごとに相手の返事(通す/宣言、10 秒・5 秒の自動)を待つ(A8.1・A8.11)。gate() が Draw の前に経路を見て、待つ間・2 ヘクス以上は戻す。撃たれたヘクスより前へは戻せない。First Fire の目標は動いている部隊のヘクスだけ。FFNAM(Assault Movement の宣言がなければ)・FFMO(開豁地で妨害なし)は自動で入る。
  - まだ: Bypass 中の頂点・Snap Shot の辺・同じヘクスで撃てる回数(MF 分、A8.14・A8.3)・Dash/危険移動の宣言・煙幕手榴弾や回収で MF を使った時の First Fire は「✋ 待って」で手で。車両への J1/J2 も手で。
- **【2026-12-24 v579(ダルマ「実施」)で sample-ui44(③オンライン対戦の 1〜3)を main に。次は sample-ui45 = 4〜5(相手の判定結果をこちらに出す・相手の移動中に臨機射撃を宣言)(作業中)、その次に 6(隠蔽・HIP を相手に見せない)】** 確認 dev/t66.js(2 台・偽 Firebase、51 項目 OK)・t45/t47/t55〜t59/t61〜t65 ERR 0。作り方 dev/a2_on_glue.html+a2_build44.py(<script id="mfOnUi">・帯 #mfOnl)。
  - 状態 ON(localStorage aslfull_onl、セーブ用の写し S.aslOnl): ep(やり直しの回数)・k(0 先に置く/1 あとに置く/2 隠蔽と開始/3 対戦中)・dn(済ませた段階の番号)・t(対戦のターン。S.turn が判定の画面などで変わっても guard で戻す)。相手には地図の同期の map.onl で送る。両方の dn がそろったら、それぞれが自分で step() する(どちらかが親ではない)。オンライン中は nmTurnAccept を使わない。
  - 初期配置の間は自分の部隊・編成を送らない(nmsPayloadMap・nmGsOwn)。置き終わったら一番上のカウンターと位置だけ(pos、A2.9)。先に置く側の既定はシナリオの OB の並び順(データに「Sets Up First」がないので、帯で選び直せる)。
  - 段階を終える時の片付け(自分の部隊だけ): RPh=DM・MPh=残留火力・DFPh/AFPh=射撃済・CCPh=従来の mfTurn(PIN・CX・移動済)。
  - まだ: 隠蔽した部隊の中身・HIP は開始後に編成の同期で届く(6 で)。A12.12 の「?」の条件は手で確かめる。煙幕手榴弾は MPh の終わりに手で外す(A24.11)。フェイズを戻しても部隊は戻らない。実機 2 台は未確認。
- **【2026-12-24 v578(ダルマ「実施」)で sample-ui43(早見表をフル版のルールで作り直す)を main に。次は sample-ui44 = ③オンライン対戦の 1〜3(同期常時・初期配置は「配置完了」で見せる・手番/フェイズの進行)(作業中)】** 確認 dev/t65.js(27 項目 OK)・t47/t52/t55/t56/t58/t59/t61/t62/t63/t64 ERR 0。作り方 dev/a2_ref_glue.js+a2_ref_mid.js+a2_build43.py。
  - 出典: B Terrain Chart(2024、表裏)・A12.121/.122/.152・A24・A25 国籍表・C3〜C8/C10/C11 の表・D2/D5/D8 の表。中身は RF_TER(47 行ほど)・REF_TEM_CARD・REF_MF_CARD・REF_CONC_CARD・REF_SMK_CARD・REF_TH_DRM ほか。表の部品は rfT/rfC/rfN/rfS。MF の表は aslMoveMf から。
  - 判定も直した: 指揮官誕生の drm(A18.2) 米・英 −1、伊 +1、CC の戦闘比は 1 列ごと −1、AFV への CC −1、芬蘭は CC でもなし。「To Kill表」が APCR だけの砲の行で落ちて開かなかったのも直した。
  - まだ: IFT・CCT の DRM の一覧は表に入れていない。砂漠(F)・PTO(G)の地形なし。英語表示は新しい表だけ日本語のまま。
- **【2026-12-24 v577(ダルマ「実施」)で sample-ui42 を main に。次は sample-ui43 = 早見表(TEM など)を B 章で作り直す(作業中)】** 確認 dev/t64.js(12 項目 OK、地図の読み込み losLoadBoard を待ってから)・t63/t45/t46/t47/t52/t55/t56/t58/t59/t61 ERR 0。作り方 dev/a2_hb_glue.js+a2_build42.py。
  - K/KIA: 射撃結果の「…を部隊に入れる →」(mfMcFromB → lkKill、無作為選択 A.9、K は残りに MC、KIA の SW は A9.74)。IFT の「MC」(=NMC)の時に「判定 →」が出ていなかったのも直した(iftKind)。
  - Heat of Battle: MC・LLMC・指揮官回復の原 DR2 で hobHTML(DRM は自動+手直し、英雄/戦闘慣れ(辞退可)/狂乱+指揮官の NTC A15.41/降伏=壊乱)。阻止の NMC は「その他の修正」から手で。
  - クラス低下: mgElrSet/mgReplace(指揮官も・下線は ELR 5 で混乱 HS 2 個・下がれなければ壊乱 disr)。Fanatic(fanatic)の札。
  - 落ちた SW: S_LOS.dropSw['盤:列:行']=[{id,nat,mal}](保存・同期・使用数に入れた)。ヘクスのメニューで回収(A4.44)。潰走は IPC を超える SW を捨てる(A10.4、swOpt)。
  - まだ: 軽対戦車兵器(LATW)は落とさない(編成から外れるだけ)・故障中の SW を回収しても編成側に故障の印がない・降伏した捕虜は地図から外すだけ(A20 は旧タブ)。
- **【2026-12-24 ダルマ「実施」で決まった順番】** ①sample-ui42: K/KIA を目標の部隊へ・Heat of Battle の自動・指揮官のクラス低下(A19.13)・潰走で運べない SW を落とす(A10.4)・車両の回復画面「ボグ判定へ」のつなぎ直し → ②早見表(TEM など)をフル版の B 章で作り直す → ③オンライン対戦(1〜3 同期常時・初期配置・手番/フェイズ → 4〜5 相手の結果表示・臨機射撃の宣言 → 6 隠蔽・HIP を相手に見せない)。ほかの残り: 隠蔽の得失の自動、階の記録、勝利ヘクス、A20・ユニット/カウンター一覧の新画面、ルールブック/煙幕タブ、偵察の上階・夜、AI対戦 29 本、sample-ui20、iPad 2 台の同期とログ送信の実機確認。
- **【2026-12-24 v576(ダルマ「実施」)で sample-ui41(SK3 化の ③)を main に】** 確認 dev/t63.js(22 項目 OK)・t30/t45/t46/t47/t52/t55〜t59/t61/t62 ERR 0。
  - ユニットのメニュー: 回復・士気チェック・潰走・突撃・白兵戦(歩兵/車両を/車両が)・ほかの判定(煙幕手榴弾・爆薬・PAATC・修理・回収)。mfUjList/mfUjMore/mfUj(mfIjUi の閉じた中、dev/a2_uj_glue.js+a2_build41.py)。
  - つなぎ: 判定のユニットに lk={g:編成,pid}。画面を描くたびに lkSync が変わった分だけ部隊に書く(混乱・PIN・CX・DM・負傷・狂乱・英雄・隠蔽・損耗・クラス低下・除去)。マルチ判定から開くと lk なし(従来)。
  - 札(部隊の item): dm・berserk・hero・conc。狂乱=士気 10・指揮なし・PTC/LLMC/LLTC なし・失敗は損耗・畏縮なし・PFPh に撃てない・8MF・白兵戦は Lax。英雄=混乱せず負傷・IFT/白兵戦 −1(Normal Range)・指揮しない。隠蔽=全員なら FP ½、MC 失敗・PTC 以上で外れる。混乱したら DM。
  - 直した不具合: スポット判定が、いま選んでいる編成(ふつう A)の中身を撃つ側のユニットに書き換えていた(prep で g0.activeGroupSlot=null に切り離し)。射撃結果の「MC を判定 →」がヘクスを渡せず選択画面になっていた(mfMcFromB)。
  - まだ: IFT の K/KIA を目標の部隊へ自動で入れない・HOB の結果は札を手で・突撃で階は扱わない・隠蔽の LOS による喪失は注意だけ・指揮官の ELR(A19.13)は判定に入っていない(前から)・潰走で運べない SW の放棄は手で。
- **【2026-12-24 v572(ダルマ「実施」)で sample-ui36(v571)と sample-ui37(v572)を main に入れた。v573(ダルマ「実施」)で **sample-ui38**(セーブ・バックアップ・ログ送信)も main に。返事待ち: sample-ui20(前から)。SK3 化の残りの順番(ダルマ「実施」): ①ツールバー(偵察・移動・やり直す・並び)・表示タブ・下の帯(**v574 で main に入れた(ダルマ「実施」)**: <script id="mfTbUi">、作り方 dev/a2_build39.py+a2_tb_glue.js、確認 dev/t61.js、APP_VERSION 0.574。偵察 mfToolArm('view')=全ヘクスを losCheckLOSGlobal で見る・1 階どうし・夜間の視界 NVR は未対応、移動 mfToolArm('move')、A→B は A がある時「LOS×」、戻す・旧タブはメニューのシステムへ、全体マップ nmMm*、文字の大きさ nmFz*(ツールバー・下の帯・A→B の小窓は変えない)、オートダイス S.nmAutoOff=mfDie()、PF の残り mfPfNow(1943/10〜、C13.31)、支配=マークしたヘクスの m.ctl を手で付ける(BV の勝利ヘクスのデータは無い)) ②シナリオ選択・ルール・シナリオカードの画面(**v575 で main に入れた(ダルマ「実施」)**: <script id="mfTvUi">、作り方 dev/a2_build40.py+a2_tv_glue.js+a2_tv.css、確認 dev/t62.js、APP_VERSION 0.575。nmTvOpen('scen'/'ref')・nmScenView の中身は旧タブと同じ SCEN_PAGE・REF_PAGE、Draw のたびに作り直す。IFT は色分けと十字の強調 tvIft。**気づいた点: ルールの表の一部は SK の QRDC のまま(TEM・地形効果表など)で、フルの ASL の地形・値になっていない→直すか聞いたが返事は「実施」だけ。直していない(保留)**。SK3 の「ルールブック」「煙幕」のタブは無い) ③ユニットのメニューからの判定と状態の札(狂乱・英雄・DM・隠蔽)(sample-ui41、作業中) ④オンライン対戦。】**
  - sample-ui38(APP_VERSION 0.573、確認 dev/t59.js・t58/t45/t52/t57 も ERR 0): <script id="nmSvPort">(SK3 v1898 の nmJsv*・nmBu*・nmSv*・nmStateSaveLS、作り方 dev/a2_build38.py+a2_save_glue.js)。判定モードのセーブ(この iPad 20 件/Firebase aslfull_save_*/ファイル)、同期オールの時は相手も同時にセーブ・相手の OK で両方再開(合図は地図の同期の jsv。nmJsvRole は同期オールの時だけ)。フル版の状態 NM_JSV_X と S.asl* も入れる。データの管理 nmDmOpen(元に戻す/バックアップのファイル/セーブ/ログ)、ヘクスのメニューにも「マップを元に戻す」(nmBkRestore、編成も戻す)。消去・撃破・除去・マップクリアの前に nmBkSnap。マップクリアは自軍・残留火力・火災・壕なども消す。バックアップは aslfull で始まるキーだけ(SK3 のデータは触らない)。地図を丸ごと置き換える時は NM_OPPL=null(相手のカウンターを守る処理が巻き戻すため)。**Claudeに送る設定・システムログの送信**(ダルマ「修正」で追加、確認 dev/t60.js): nmClSet*・nmLs*・nmRepoPut・nmShotSend。送り先は mk70dog/aslfull-bv の **logs ブランチ**(log_<p1/p2/端末ID>.txt・shots/)。トークンは aslfull_repo_token、無ければ同じ端末の SK3 の aslsk_repo_token/aslsk_gist_token(対象リポジトリに aslfull-bv を足す必要あり)。設定の「テスト」は test_*.txt を書く。公開リポジトリなので nmRedact でトークン・ルーム鍵・API キーを伏せる。**ダルマが「ログ送った」「スクショ送った」と言ったら** `git fetch origin logs:refs/remotes/origin/logs && git show origin/logs:log_p1.txt`、shots/ を読む。注意: 移植の時は aslsk_ のキーが残っていないか必ず確かめる(SK3 と同じサイトなので SK3 のデータを壊す。a2_build38.py に assert あり)。
- **【2026-12-24 v572 = **sample-ui37**(ダルマ「同期、バックアップ、セーブの設定など全てSK3と同じ仕様にする」→決定: 順番は 設定→ライト→オール→セーブ/Firebase はフル版の別の場所/メインメニューも SK3 の形)。ブランチ sample-ui37 は sample-ui36 の上に作った(37 を取り込むと 36 も入る)。APP_VERSION 0.572、確認 dev/t58.js(偽 Firebase で 2 台+引き継ぎの 3 台目)ERR 0、t30/t45/t50/t52/t55/t56/t57 も ERR 0。**①設定+ライトと②オールを一緒に入れた**(関数がつながっているため)。】**
  - <script id="nmSyPort">: SK3 v1898 の nmFb*・nmGs*・nmAs*・nms*・nmSyCfg*・nmTurn*・nmMaster*・nmOppLock* をそのまま移し、保存のキーは aslfull_*、Firebase は /aslfull/<ルーム鍵>/。URL・API キー・ルーム鍵は、フル版で未設定なら同じサイトの SK3 の設定(aslsk_fb_*)を読む。作り方 dev/a2_build.py(+a2_glue.js・a2_ui.py・a2_idx.js)。
  - フル版向けに書いた所(a2_glue.js): nmsPayloadMap・nmsApply(煙幕・残骸・マーク・火災・流れた煙・道路障害物・残留火力 NM_MAP_OBJ/ARR。**地雷・鉄条網・壕・トーチカは相手へ送らない**=隠れている場合がある、引き継ぎとバックアップだけに入れる)、nmModeNow=mfMode(判定モードの時だけ同期)、mfTurn(ターンを進めると射撃済・移動済・PIN・手番の側の CX・残留火力を外してすぐ送る)、SSEL(シナリオごとに地図・編成・ターンを aslfull_map_by_scen に最大 12 残し、戻ると復元。前のカウンターが次のシナリオに残らない)、対戦記録 GIST_SYNC(aslfull_battle_records.json だけを読み書き、Firebase 未設定なら今までの Gist)、nmDbg(システムログの下に「同期のログ」)。saveState にマーク・残留火力・壕・地雷・トーチカ・鉄条網・道路障害物・流れた煙を足した(開き直しで消えていた)。
  - 次(③): 判定モードのセーブ(nmJsv*: この iPad/クラウド/ファイル)・データの管理のバックアップ(nmBu*)・マップを元に戻す(nmBkRestore)・部隊の準備のセーブ/ロード(nmSv*)・容量不足の時の保存(nmStateSaveLS)。メニューの「セーブ」「データの管理」は今は薄く表示。
- **【2026-12-24 v571 = **sample-ui36**(ダルマ「新しく追加になったASLフル用の判定や操作などの画面もASL SK3の画面を見本に修正実施」、ブランチ sample-ui36、APP_VERSION 0.571、確認 dev/t57.js ERR 0、t50/t52/t53/t55/t56 も ERR 0)。①移動の小窓 #mfMvBar を SK3 nmMvSideCss と同じ位置(右下、地図の右半分をタップしたら左下。幅 200)、並びも SK3(使用 n/nMP・残り・直前・ハッチ・停止・ここで止まる・ここで攻撃を受ける・Motion で止まる・⟳ 車体・砲塔の方向・1ヘクス取り消す・取り消す・試し移動)。砲塔・向きの行は小窓から外した ②方向のパネル RM.sub='vdir'(vDirHTML、SK3 nmFacePad: 車体・砲塔の 6 方向の矢印、砲塔を車体と同じ向きに、完了。移動中は mfVFace(MP)・mfVTur(D3.12)) ③車両のメニュー vUmHTML を SK3 と同じ(攻撃・移動・方向・消去、射撃済、状態・状態(続き)に Mired、ハッチ・Motion、機関銃の故障 CMG/BMG(NM_ST_LBL に cmg・bmg)、撃破(残骸にする)) ④ここで攻撃を受ける=SK3 nmMaVHTML の色付きの札(フル版の主砲故障・スタン・リコール・炎上も) ⑤ボグ判定・ボグ解消=マルチ判定のボグのパネルを mfBgFor で車両・地形・モード入りで開く(林・建物に入ると自動。結果は B.cb → vBogCb で止める/続ける。小窓は「ボグ判定を入れるまで進めない」と「🚜 開く」) ⑥始動の DR・失速=SK3 #nmStallPop と同じ下の小窓 #mfStallPop(vStallHTML、rDiceHTML・motionAttemptResultHTML、vMrEval)。古い vChkHTML/vChkDo は使っていない(残してある)。前からの返事待ち sample-ui20(BV126 勝利条件・SSR)。】**
- **【2026-12-24 v570 から再開。返事待ち: sample-ui20(BV126 勝利条件・SSR、前から)だけ。SK3 に合わせる 4 つ+「＋隣」はすべて済み。v570(ダルマ「気になる点の修正して実施」)= **sample-ui35**(確認 dev/t56.js、ERR 0。A2 の札はカウンターの左、A→B の小窓は A の反対側→横→反対の横→B の反対側の順に、画面に入り A・B のカウンター(右上へ広めの枠)に重ならない所)。sample-ui35 = 複数ヘクスの射撃グループ(A7.5、SK3 nmFg* と同じ): S_LOS.fg(fgA=A のヘクス、A が変わったら空)。小窓の「＋隣」(mfFgArm、LosMapClick で mfFgToggle)・スポット判定 1 画面目の候補(fgIjHTML: A と同じ国の MMC がいて A か参加ヘクスに隣り合う)。地図に点線と A2… の札(mfFgSVG、線はカウンターの下・札は上)。射撃の準備 prep で fgPrep: 1 ヘクス=1 グループ(mfFg、range はそのヘクスの距離)、妨害は参加ヘクスの最大(F.mfFgHind を applyFx で F.hinder に足す)、指揮官は multiHexLdr.on で fgSyncLdrFromPickers(全ヘクスにいる時だけ一番劣る値)。FP の内訳は A1・A2 ごと。NM_FG=false で出さない。v569(ダルマ「実施」)= **sample-ui34**(確認 dev/t55.js、ERR 0)。sample-ui34(SK3 に合わせる残り 4 つ): ①A→B の小窓 #mfAbBd に A・B を動かす(mfAbMvArm、LosMapClick を包んで abMvTap: losHexAtClient の gx/gy へ。判定が閉じていれば IJ.mvHold で自動で開かない)・方向(mfAbDir: A か B の車両のメニューの向き) ②「マップを確認」の時に上の帯 #mfIjAb(A・B・方向・✕、abPeekBar) ③ステップ2 の Case A を自動(gPrep の caAuto: window.mfVCaDir で回す目盛り・砲塔か車体か・A が林/建物/瓦礫なら ×2、Bounding First Fire は 0。A→B・撃つもの・BFF が変わるまで同じ値、CA の行を手で押したら IJ.caMan で残す。NM_CAAUTO=false) ④命中 DR のあと砲塔(砲塔なし・車体を回す時は車体、砲は向き)を目標の方へ(turnAfter、結果の下に「砲塔を目標の方へ N スパイン回しました」、NM_CATURN=false)。前からの不具合も直した: 地図に置いた車両だけのヘクスは国籍が取れず撃つ側にならなかった(grpStack で車両・砲のデータの国籍を使う)。まだ: 小窓の「＋隣」(射撃グループ)。v567 = sample-ui32(SK3 の形: 砲塔の「砲」バッジ・CA のバッジ・A→B の小窓 #mfAbBd・左上の 14 セグ LOS パネルを出さない)。v568(ダルマ「実施」)= **sample-ui33**(確認 dev/t54.js、ERR 0): 車両に重なった兵士の絵は旧 LOS タブの A の印(losAMarkerImageSVG の写真)だった → メインマップでは SK3 の nmABMarkSVG と同じ印 mfABMarkSVG(カウンターのあるヘクス=左上の角に小さく「LOS A/B」、ないヘクス=中央に A 双眼鏡・B 照準、NM_ABMK=false で前の印)。CA のバッジと「LOS A」が少し重なる(位置は SK3 と同じ)。まだ: 小窓の A/B 移動・方向・＋隣、Case A の自動入力、撃った後に砲塔を自動で回す(SK3 nmVfTurnToTgt)。】** sample-ui28 は v563、sample-ui29 は v564、sample-ui30 は v565 として main に入れた。テスト: dev/t40〜t49.js(/tmp から NODE_PATH=/home/claude/.npm-global/lib/node_modules で node。エラーはフォント読み込みの 403 だけなら OK)。比較用の SK3 は v1898(返事待ちなし)。
- **【2026-12-13 スポット判定・移動まわりを SK3 に合わせる(v556〜v562)】** ダルマ(SK3 のチャットで)「スポット判定 違いを確認」→ SK3 v1898 と比べた(SK3 のプロジェクト /tmp/cmp/spot_cmp.png)→ 合わせる順番「①部隊の準備を移す(sample-ui21)②スポット判定の撃つ側を部隊から選ぶ ③結果の一覧(2〜12)・FP の内訳(カウンター付き)・PF の案内・SW の ROF/B# を足す。その他の修正のフル ASL 項目は残す」に「実施」。
  - v556: ① sample-ui21 を main に入れた(確認 dev/t40.js、エラーはフォント読み込みだけ)。v555 は sample-ui20(未取り込み・返事待ち)。
  - v557(ダルマ「実施」): **sample-ui22**(②)を main に: mfIjUi の stackAt で S.mfCtr が無いヘクスは grpStack(friendHexes/enemyHexes の grp=nmGeList の items・sw(nmGeSwBase)、veh→afv|、gun→gun|)から山を作る。カードの札は「部隊A(独)」。NM_IJGRP=0 で従来。確認 dev/t41.js(BV126 独 部隊A 1H3→ソ 部隊G 1J3、FP19=4-6-7×3+HMG、9-1 −1)。次は ③(結果の一覧・FP の内訳・PF の案内・SW の ROF/B#)のサンプル sample-ui23。
  - v558(ダルマ「実施」): **sample-ui23**(③)を main に: mfIjUi ステップ2 右の FP 合計の下に「FP の内訳」(pickerItems の MMC 1 つずつ・SW 1 つずつで gEffFp を引いた値、カウンター画像付き、PBF/TPBF/½/射程外の印)と、その列・DRM での原 DR 2〜12 の結果(iftR)を出す fpBrkHTML(NM_IJBRK=0 で消す)。左の「…が攻撃する」の下に SW ごとの ROF と B#/X#(NM_IJSWI=0)。grpStack で独軍の MMC がいる部隊に PF を足す(シナリオ日付 dtToDateIdx≥3 で pf30/pf40/pf60 を選び、latwPfMonthBlocked・latwPfScenarioNote=敵 AFV か SSR が無いと足さない、C13.31)→ ステップ1に「PF が使えます」の案内、ステップ2の「撃つ武器」で PF を選ぶと既存の PF チェック・TH 画面(NM_IJPF=0)。確認 dev/t42.js(BV126)・dev/t43.js(BV7 1944/9、PF40)。これで SK3 との合わせ ①〜③ は完了。
- **【2026-12-13 移動まわりの比較】** ダルマ「違いを確認」(SK3 v1898 のユニットのメニュー・移動パネルの写真)→ フル版はユニットのメニューも移動パネルもない(長押しのヘクスのメニュー、LOS・移動→行軍で MF の数だけ)。/tmp/cmp/move_cmp.png。順番「①ユニットのメニュー ②移動パネル(MF 残り・止まる・取り消し・盤外から侵入・移動した印、A4/車両 MP)③ここで攻撃を受ける・試し移動・分割・合流・残留火力」に「実施」。
  - v559(ダルマ「実施」): **sample-ui24**(①)を main に: mfRm に umHTML(部隊のヘクスで、カードの絵・部隊名・中身、攻撃=mfRmA/移動=mfRmRoute(② で替える)/編成=nmSuOpen+nmSuSelG/消去=friendHexes から外す、射撃済 準備・臨機・防御=eh.st.fired、ユニットごとの混乱・PIN・CX・負傷=nmGrpStOne、除去=nmGeDelCore)。部隊のカウンターを短くタップで開く(モード中・A だけ置いた時は開かない)。メニューの幅 560。NM_UMENU=0 で従来。確認 dev/t45.js(BV126 部隊A@1DD5)。次は ② 移動パネルのサンプル sample-ui25。
  - v560(ダルマ「実施」): **sample-ui25**(②)を main に: MF_MV(ユニットのメニューの移動 → mfMvStart で編成をその部隊に・歩兵 → mfRmRoute の行軍)。Draw を包んで mvSync(カウンターを route の最後のヘクスへ)と #mfMvBar(左の小窓: 移動中・部隊名・使用/MF(losCurrentUnitMF)・盤外から侵入(route.offEntry、1つ目のヘクスに入る MF=losMoveCostForInfo)・ここで止まる(st.mv=1)・1ヘクス取り消す(LosRouteUndo)・取り消す(元の場所と状態に戻す))。地図のカウンターの下に nmStList の札(移動・準備射撃済・混乱・PIN・CX など、umTagSVG)。NM_MVPANEL=0 で従来の行軍だけ。確認 dev/t46.js(BV126 部隊A 1DD5 から 2 ヘクス 3/6MF)。次は ③(ここで攻撃を受ける・試し移動・分割・合流・残留火力)のサンプル sample-ui26。車両の移動(MP・停止発進・CE/BU)はまだ。
  - v561(ダルマ「実施」): **sample-ui26**(③ の前半)を main に: 移動の小窓に「🎯 ここで攻撃を受ける」(mfMaStart: M.atk、行軍のタップを止める=LosMapClick を包む。ユニットごとに混乱・PIN・除去(mfMaTog/mfMaElim)、混乱・PIN を分けて残す(mfMaSplit: nmGeFreeSlot・nmGeMoveUnit、札は A1/A2)、移動を続ける(mfMaGo)、全員ここで止まる)と「🧪 試し移動」(mfMvTest: 元の場所へ戻して測り直す。終える=mfMvCancel で元に戻し、道すじを MF_GH に残す → grpSVG で橙の点線と番号(mfGhSVG)、本番の移動の小窓に「試しの道すじ ① まで済み」と「試しの線を消す」、ユニットのメニューにも「試しの線を消す」、同じ部隊の本番の移動を止めると消える)。NM_MVATK/NM_MVTEST=false で出さない。確認 dev/t47.js。次は ③ の後半(分割・合流・残留火力)のサンプル sample-ui27。
  - v562(ダルマ「残留 FP 攻撃のときは左の撃つ側を隠す」→ 実施): **sample-ui27**(③ の後半)を main に: ユニットのメニューに「分割・合流」(RM.sub='sm' の smHTML: 残る/新しい部隊の箱、カウンターをタップで移る、分ける=nmGeSplitDo・まとめる=nmGeMergeDo を NM_GE/NM_RM_HEX を置いて呼ぶ。札は A¹/A²)。残留火力の札 S_LOS.residFP['盤:列:行'](ヘクスのメニューで 1〜36 を置く・消す=mfResSet、地図に橙の札=mfResSVG、スポット判定の結果の「残留 FP を地図に置く」=mfResPut、移動で札のヘクスに入ると小窓に「✸ 残留火力 nFP の攻撃」=mfResAtk → ここで攻撃を受けるにして、スポット判定を臨機・残留 FP 攻撃・その FP・FFNAM(開豁地は FFMO)で開く)。NM_SPLMRG/NM_PLRES=false で出さない。確認 dev/t48.js。残留 FP 攻撃(臨機・RESID)の時はステップ2左の撃つ側・撃つ武器・入れ替えを隠し「撃つ側はいません」の注記(NM_RSHIDE=0 で出す)。これで SK3 の移動まわり ①〜③ は完了。残り: 車両の移動(MP・停止発進・CE/BU)。
  - v566(ダルマ「実施」、2026-12-24): **sample-ui31(車両の「ここで攻撃を受ける」)**を main に: 車両の移動の小窓に「🎯 ここで攻撃を受ける」(mfVAtk('start')、M.atk)。結果の枠 vAtkHTML: 移動を続ける(効果なし)・主砲故障(st.mal、続けられる)・走行不能(C7.5、st.imm)・ショック(C7.42、st.shock)・スタン(D5.34、st.stun)・スタン/リコール(D5.341、st.stun+recall)→ vEndNow で MPh 終わり(停止 MP なし、ショック・スタンは ce=false、新しいヘクスに入っていれば st.mv=1)。撃破 → 車両を除き S_LOS.wreckHexes[b:c:r]+1、炎上 → さらに S_LOS.fireHexes=2(Blaze)。mfVMvStart は imm・shock・uk・stun なら動けない。車両メニューの「状態」にショック・UK・スタン・リコール・主砲故障を追加。NM_MVATK=false で出さない。確認 dev/t52.js。
  - v565(ダルマ「実施」): **sample-ui30(移動中の判定)**を main に(確認 dev/t51.js、ERR 0): 移動中の判定 M.chk(k=mr 始動の DR/dl 失速の遅延 MP の DR/bog ボグ判定/un ボグ解消)。mfVMvStart: 走行不能(st.imm)は動けない、ボグ(st.bog)ならボグ解消(D8.3: 赤 1〜4 抜ける・5 Mired・6〜 走行不能、Mired +1・CE の AFV −1、始動 MP=赤×白(全装軌でなければ ×2))、赤 MP(breakdownDR)で Motion でなければ始動の DR(D2.51)。発進(mfVStop(0))でも始動の DR。vMrRes: DR<breakdownDR 故障なし、stall の車両は失速(ただし breakdownDR 11 で 12 は走行不能)、それ以外は走行不能。失速 → 遅延 MP の DR(停止の 1MP を含む、残りを超えたら MP を使い切り MPh 終わり)。ボグ判定は mvSync→vChkSync で行軍の最後が bogRequired の時(vBogDrm: 接地圧・全装軌でない・Truck・林 半分+3/全MP±0・木造+3・石造+4・上がって林+1、手で 地面+1・牽引+1、接地圧のデータがない車両は選ぶ)。ボグ → st.bog・すぐ MPh 終わり(st.mv=1)。建物で赤 6 地下室・木造で赤 1 瓦礫を知らせる(状態は変えない)。判定が済むまで rtPushHex(ASLFULL_VMV_BLOCK)・向き・停止/発進・砲塔・終える・1ヘクス取り消す(ボグ以外)を止める。目を選ばなければアプリが振る。試し移動では判定しない。車両メニューに「状態」(ボグ・Mired・走行不能)。ボグを抜けた後も赤 MP なら始動の DR。まだ: 泥・深雪の D8.23(秘密の Bog DR)、Trail Break(B13.421)。NM_VCHK=false で出さない。
  - v564(ダルマ「実施」): **sample-ui29(砲塔の向き TCA)**を main に(確認 dev/t50.js、ERR 0): 車両メニューに砲塔の行(車体と同じ+6 方向、mfVm('tca'))、地図に黄色の線と「砲塔」の札(vTurSVG、tca===facing なら tca=null で出さない)。移動の小窓に砲塔の行(mfVTur): MP を使った時に追加 MP なしで回せる(vTcaChk: 同じヘクスで使った MP と前回回してからの MP の小さい方、林・建物・瓦礫の中は 2MP ごと)、使っていない時は断る、停止中は遅延 MP を足して回す(D2.17、M.delay/M.exl)。盤をまたぐと盤の回転差で tca を直す。取り消す・試し移動で tca も戻す。停止中に車体と同じ向きに戻すのも遅延 1MP(TCA の変更なので)。NM_TCA=false で出さない。
  - v563(ダルマ「実施」): **sample-ui28(車両の移動)**を main に(確認 dev/t49.js、ページエラー 0): ヘクスのメニューに「車両を置く」(vehHTML: scenarioAfvIdsByVehId の車両、側は同じ国の部隊がいる側→なければ攻撃側は自軍、mfVehPut)。地図に車両のマーカー(mfVehSVG: vehImg=ASLFULL_VASL_* の afv|id、facing*60+盤の回転+30 で回す、前に黄色の三角、CE・移動・射撃済の札)。車両をタップ → 車両のメニュー(vUmHTML: 攻撃・移動・向き(6 方向)・消去、ハッチ BU/CE、射撃済)。移動 → mfVMvStart(行軍を車両にして LosSelectMFVehicle、起点の向き LosSetRouteStartVCA)、小窓 vBarHTML(使用/全MP・残り・直前・停止発進の数、ハッチは MPh に 1 回、向き=LosSetRouteVCA、停止 1MP/発進 1MP(停止中はタップで進めない)、ここで止まる/Motion で止まる(st.mv='mot')/1ヘクス取り消す/取り消す/試し移動)。mvSync は M.live(行軍が始まってから)で消す。NM_VEHMK=false で出さない。確認 dev/t49.js(BV131 IV号F1)。砲塔の向き(TCA)・ボグ・失速はまだ。(v559 の時の気になる点は解決済み: 射撃済の印は v560 から地図のカウンターの下に札で出る。分隊1つを混乱で FP 19→8 は、その分隊が HMG を持っていて混乱で HMG も撃てなくなるため=4+7 減って正しい。)
- **【2026-11-30 引き継ぎ: v554 から再開。次は A-1 のサンプル(まだコードは変えていない)】**
  - 返事待ち: **sample-ui20**(v555 サンプル、11/19: BV126 の勝利条件・SSR、SK3 の勝利の画面、狙撃兵パネル、対戦中のお知らせ)。対戦モードは F で最後にまとめて見てもらう(ダルマに伝え済み)。main には入っていない。
  - A-1 の調べ(途中): SK3 は v1751(c9318f8)。部隊の準備は nmSu* が 90 関数・約 6 万字(nmSuOpen・nmSuDraw・nmSuOb/nmSuObParse(OB の文字を読む)・nmSuPlace/nmSuPlaceTap/nmSuZoneOf(地図に置く・設置範囲)・nmSuGive/nmSuCarry/nmSuIPC(SW を持たせる)・nmSuRes*(予備)・nmSuSlots/nmSuNewG(編成)・nmSuUndo など)。フル版とシナリオの OB の書き方は同じ(`【範囲】4-4-7[1]×8・…`、SCN の f[nat].u・elr)なので、SK3 の nmSu をそのまま移せる見込み。フル版には friendHexes が無い(enemyHexes は旧 LOS タブのもの 28 か所)。savedGroups・GROUP_SLOTS・FgAddPickItem などはフル版にもある(どちらも ASLSK3M-v11 から分かれた)。
  - 2026-11-30 調べの続き(SK3 v1751・ed42dbe、コードはまだ変えていない): 関数の位置の表と中身は Playwright で両方のアプリを開いて String(window[名前]) で取った(/tmp/a1、セッションが変わると消える)。
    - 移す本体: nmSu*・nmGe*・nmGrp*・nmSw*・nmSide*・nmNat*・nmZone*・nmStList・nmMyNat*・nmLtm* のうちフル版に無い 182 関数・約 12 万字。ファイルから波かっこを数えて取り出すと 174 個は実行中の中身と同じ。違う 8 個(nmGeAddCore・nmSuClose・nmSuDraw・nmSuOb・nmSuOpen・nmSuPlaceEnd・nmSuPlaceTap・nmZoneClause)は後から包まれている。包みのうち要るのは 40207 行(編成に別の国を入れたら別の編成へ)と 42257 行(ヘクス列の配置範囲)。NM_IP・NM_SCX(登録)・nmAbReset・最後の移動の包みは要らない。
    - 両方にある関数で中身が違うのは 8 個だけ(fgRecomputeFromPicker・scenarioSWIds・showToast・losToggleEnemyHexAt・FgAddPickItem・saveState・T・Draw)。
    - 地図に置く・配置範囲は SK3 の対戦のヘクスの網(BTG: btEnsureGraph → btBuildGraph 4,230 字。足りない関数は btBldgs・btBuildHedges・btBuildPixelMaps・btCfg・btColIdx・btCubeRound・btGeoQS・btHexName・btHexRoadFrac・btScId・btScObj)を使う。btCfg/btScObj は SK のシナリオ設定(BT_SCFG)なので、BV のシナリオでも網が作れるように直す必要がある。
    - 地図の自軍・敵軍のカウンター: SK3 の losEnemyHexOverlaySVG は包み(nmNoTmp・nmsHash・nmsPayloadMap)で、描く本体はまだ見つけていない。friendHexes を使う関数は 65 個(nmStatusOverlaySVG・nmDcOverlaySVG・nmStLegendHTML など)。
    - 外から呼ぶもので、移さずに代わりを置けば済むもの: btToast(→ 対戦のトースト)・btActive(→ false)・nmBkSnap・nmDbg・btRmReopen・nmUndoSnap など。
  - 2026-11-30 **A-1 サンプル sample-ui21(返事待ち)**: SK3 の部隊の準備をそのまま移した。<style id="nmSuCss">(SK3 の実物から取った #nmSu・#nmPickBn・.nmHxP の CSS)・<script id="nmSuPort">(SK3 の 225 関数+代わり 56 個、作り方は dev/a1_build_port.py。/tmp/a1 の取り出し結果が要る)・<script id="nmSuGlue">。
    - 部隊ボタン(ツールバー・メニュー)→ nmSuOpen。地図に置く: LosMapClick の先頭で NM_SUPL なら nmSuPlaceTap。地図の描画: losWreckHexOverlaySVG を包んで grp 付きの S_LOS.friendHexes/enemyHexes を SK3 の nmGrpSVG で描き、置く間は nmSuZoneSVG。旧 LOS タブの敵ヘクスの印は grp の無い項目だけ。friendHexes を saveState に足した。
    - 絵は SK3 の VASL_CTR_*('u:国|部隊名' など)を Proxy でフル版の ASLFULL_VASL_* に読み替え。ヘクスの網は SK3 の btBuildGraph をそのまま(btCfg=null・建物なし)。空の網を使い続けないよう btGraphReady に nodes.length を足した。
    - BV の配置範囲の文(「N列上またはその南の林/建物ヘクス」「P列上またはその北」)は nmZoneParse0 を包んで読む(SK3 で読めない時だけ)。
    - 確認(dev/t40.js・ページエラー0): BV126 で開く → 自動で振り分け(独 A〜F・ソ G〜K)→ 部隊A を 1H3 に置く(範囲外は ×)、ソ連の部隊A を 1X4。t28・t30・t32〜t37 も 0。
    - まだ: 状態の札は SK の項目のまま(混乱・PIN・CX・負傷・クラス低下・損耗)。フル版の項目(狂乱・英雄・DM・隠蔽など)は B で。セーブ・ロード/今すぐ同期の行は A-2。スポット判定は v539 の S.mfCtr のまま(置き換えは後)。
  - 次にやること: SK3 の nmSu*・地図の自軍/敵軍のカウンター描画(nmGrpBadge・nmGrpLbl・nmStList など)が使う関数の一覧(フル版に無いもの)を出す → sample ブランチに移す → 画面を SK3 の実測に合わせる → サンプル画像。依存の洗い出しは 80MB の文字列を何度も検索すると 2 分を超えるので、関数の位置の表を先に 1 回だけ作ってから辿ること。
  - SK3 を読むには `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/mk70dog/aslsk_3-exp1`(読むだけ。公開リポジトリ)。
- 2026-11-29 ダルマ決定: **1章の「フル版もライト版仕様で作る」を変える。** SK3 と同じ「判定モード+同期(ナシ/ライト/オール)」を入れる(状態をアプリで持つ)。Gist のファイルはフル版用に分ける(aslfull_grp_p1/p2.json・aslfull_map_p1/p2.json のように SK3 と別の名前)。進め方は指示書その2 の 3章の順(A 土台 → B ユニットのメニュー → C 地図の上の判定 → D・E → F AI対戦)。⑥ 対戦モード ② の残りは F のときに。
- 2026-11-29 ダルマ決定: **部隊の持ち方は SK3 と同じ形にする。** 「部隊の準備(編成)」(SK3 の nmSu*・S.savedGroups のユニットごとの状態)と、地図の自軍・敵軍のカウンター(S_LOS.friendHexes/enemyHexes)を SK3 から移す。v539 のカウンター配置(S.mfCtr、状態なし)はこの形に置き換える。A の段取り(案): A-1 部隊の準備と地図の自軍・敵軍のカウンター → A-2 モードと同期(ナシ/ライト/オール)・1P/2P・このiPadの国・Gist(aslfull_*)。それぞれサンプル → 「実施」。
- 2026-11-29: **SK3_UI_MIGRATION2.md(指示書 その2)を追加。** SK3 は v1747 まで進み、ダルマは「判定モード+同期オール」(状態をアプリで持つ)を使っている。最初に、1章の「フル版もライト版仕様で作る」を変えるかをダルマに確認してから、その2の3章の順で進める。
- 2026-11-17: SK3 アプリ(mk70dog/aslsk_3-exp1)の今の仕様にフル版を移す作業を開始。まだコードは変えていない。
- 現在の版: APP_VERSION "ASLFULL-v0.554"。スポット判定は 1〜4 章すべて済み。⑤ マルチ判定のボード・MC・PTC・回復・修理・回収・潰走・阻止・白兵戦・PAATC・D2.6・爆薬・ボグ・人力移動・煙幕・OBA が済み(⑤ マルチ判定はすべて新しい画面)。⑥ 対戦モードは ① 土台(v553)と ② の前半(v554: 射撃パネル・結果カード・分割・指示カード)が済み。次は ② の残り(狙撃兵パネルを SK3 の形に・BV126 の勝利条件と SSR・回復と士気チェックの画面・スタックを選んだ時の地図寄せ)。方針(ダルマ): SK3 のマルチ判定は SK の全ルールに対応しているので、SK3 に合わせ、フル版で追加・変更されたルールの分を直す。

## 1. ダルマの決定(2026-11-17)
- 移す範囲: マップ中心の画面・上段の盤・対戦モードまで全部(指示書 3-1 の D)。
- 移す順番: Claude に一任。
- (2026-11-29 に変更 → 0章。同期を入れる)~~フル版もライト版仕様で作る~~(SK3 の nmModeNow()='judge' 相当。リアルの地図とカウンターがメインで、アプリは判定中心。状態は判定画面で聞く)。状態をアプリが持つ online(フル)モードは今回は作らない。
- 対戦モード(BT_*)は Beyond Valor のシナリオ対象。**最後に実施**。
- メインメニューのライト・フル・AI対戦の切替は SK3 と同じ仕様(ダルマ 2026-11-17)。
- 旧タブは消さず、メインメニューから開ける。
- ⑥ 対戦モード(ダルマ 2026-11-19): 作り方は「組み合わせ」= 画面と流れは SK3 の対戦モード(BT_*: 準備のポップアップ・下のバー・指示カード・対戦の≡メニュー・セーブ/記録)を移し、判定はフル版の計算につなぐ。歩兵のルールはフル版の対戦(旧 MAP の S.solo、v307〜v536)の処理を使い、車両・砲とアプリの作戦は SK3 を元にフル版ルールに直す。最初は歩兵だけの BV シナリオから。今の対戦(ASLA・ASLB)も新しい対戦モードへ移す。

## 2. 作業ルール
- 指示書 SK3_UI_MIGRATION.md の 0 章に従う(実施前にサンプル画像 → 「実施」の返事 → 実装。不明な指示は確認。ASL ルール原文厳守。原因は調べてから報告。返信は簡潔な日本語)。
- 見た目は SK3 の実物を Playwright で開いて getComputedStyle で実測した値を使う(SK3 HANDOFF 3.x)。実装後も1項目ずつ突き合わせる。

## 3. フル版と SK3 の差(調査結果 2026-11-17)
- SK3(main 8a18d14): index.html 約77MB・5.4万行。nm* 約1,500・bt* 約660関数。
- フル版: 約30MB・5万行。履歴に ASLSK3M-v11.01 があり、SK3 の旧タブ時代から分かれた版。
- フル版に nmFtMenuHTML・nmFtActFill・nmRMenuItems・nmHqOpen・nmIj*・BT_SCFG・btAI* は無い(丸ごと新規に入れる)。
- SK3 の判定の中身は SK ルール。フル版の画面からはフル版の判定関数につなぐ。ルールが違う所は移す前にダルマに確認。
- SK3 の BT_SCFG/btAI* は SK シナリオ向け。フル版は Beyond Valor 用に作り直し。

## 4. 移す順番(案・Claude 一任)
1. メインマップ+ツールバー+ステータスバー+メインメニュー(旧タブをメインメニューから開く)
2. ヘクスメニュー
3. スポット判定
4. 上段の盤(TACTICAL ELECTRONIC CALCULATOR → LOG/EN/AUTO/HELP と表示窓)
5. マルチ判定ボード
6. 対戦モード(Beyond Valor のシナリオ)

## 5. 版の記録
- v562(2026-12-13 ダルマ「実施」): 分割・合流、残留火力の札(置く・地図・入ると攻撃)、残留 FP 攻撃は撃つ側を隠す。確認 dev/t48.js
- v561(2026-12-13 ダルマ「実施」): 移動中に「ここで攻撃を受ける」(結果・分けて残す・続ける)と「試し移動」(元に戻す・点線)。確認 dev/t47.js
- v560(2026-12-13 ダルマ「実施」): 移動パネル(MF・盤外から侵入・ここで止まる・1ヘクス取り消す・取り消す)、カウンターの下に状態の札。NM_MVPANEL=0 で従来。確認 dev/t46.js
- v559(2026-12-13 ダルマ「実施」): 部隊のカウンターをタップでユニットのメニュー(攻撃・移動・編成・消去、射撃済、ユニットごとの状態)。NM_UMENU=0 で従来。確認 dev/t45.js
- v558(2026-12-13 ダルマ「実施」): スポット判定ステップ2に FP の内訳(カウンター付き)・原 DR 2〜12 の結果一覧・SW の ROF/B#、独軍の部隊に PF(1943/10 以降・敵 AFV か SSR、C13.31)。NM_IJBRK/NM_IJSWI/NM_IJPF=0 で消す。確認 dev/t42.js・dev/t43.js
- v557(2026-12-13 ダルマ「実施」): スポット判定の撃つ側・目標を部隊の準備の部隊から(mfIjUi の stackAt→grpStack、札は部隊名。NM_IJGRP=0 で従来)。確認 dev/t41.js
- v556(2026-12-13 ダルマ「実施」): A-1 部隊の準備(SK3 の nmSu* 225 関数+代わり 56 個を移植、地図に部隊を置く・自軍/敵軍のカウンター)。中身は 0 章の sample-ui21 の記述どおり。
- v537(2026-11-17 ダルマ「実施」): 順番① メインマップ中心の画面。index.html 末尾に <script id="appFonts">(SK3 v1351 から M PLUS 1 Code/Noto を移植、約3.7MB)・<style id="mfCss">・<script id="mfUi"> を追加。
  - 起動すると MAP(S.tab='los')を全面に表示(html.mf-on)。#stickytop・#ftr・#main のマップ以外は隠す(固定ポップアップ=判定履歴などは出す)。
  - ツールバー #mfTools・ステータスバー #mfBot・メインメニュー #mfMn・旧タブの一覧 #mfOtPop。値は SK3 の #nmFullTabs/#nmFtBot/#nmFtMn を実測(実装後に getComputedStyle で突き合わせ済み)。アイコンは SK3 のものをそのまま。
  - 動くもの: ≡・戻す(UndoLast)・A→B(LosActivateABMode)・早見表/シナリオカード(旧タブの ref/scen を開く)・旧タブ・縮小/拡大/横幅/90°回転・ターン送り(TurnAdj)・勝利条件/SSR の小窓・メニューの判定履歴/シナリオ選択/マップクリア/システムログ/アプリ更新・ライト/フル/AI対戦の切替(localStorage aslfull_nmMode。フル・AI対戦の中身は後)。
  - まだ薄く表示(押すと「順番Nで作ります」): 判定(5)・部隊(2)・やり直す・見える範囲/同期/移動/マップ管理/バックアップ(2)・射撃/照準(3)。
  - 旧タブ: 右の「旧タブ」→ 一覧(MAP(旧)=旧タブ画面の MAP)。旧タブのタブ行「MAP」は「メインマップ」に名前を変え、押すとマップ中心の画面に戻る(NAVTAB を包んで MF.old を解除)。
  - A→B の結果は、スポット判定(順番③)ができるまで旧タブの結果カードを左上に出す(仮)。
  - 関数: mfSync(Draw と NAVTAB の後に毎回)・mfOld(t)・mfMenu・mfOtPop・mfTxtPop・mfTurn・mfLater。
  - 確認: Playwright 1180x820 で起動・BV130・メニュー・旧タブ往復・A→B・ターン送り・判定履歴、ページエラー0(外部フォントの読み込み失敗1件は以前から)。

- v538(2026-11-17 ダルマ「実施」・煙幕は「種類から選ぶ形」): 順番② ヘクスメニュー #mfRm(<style id="mfRmCss">・<script id="mfRmUi">)。マップを右クリック/長押し(550ms、8px 以上動いたら取り消し)で開く。開いた直後のクリックはマップに渡さない。
  - タップ位置のヘクスは LosMapClick の計算をそのまま使う(冒頭で window.MF_PROBE があれば {b,cr,gx,gy} を返して終わる 1 行を追加)。
  - 項目: カウンター配置(順番③まで薄く)・▸LOS・移動(起点A/目標B=S_LOS.pxA/pxB+LosRunPixel・取り消し・行軍=LosToggleRouteMode+同じ座標で LosMapClick・敵軍=losToggleEnemyHexAt)・残骸 −/＋(0〜3、S_LOS.wreckHexes)・煙幕(種類から)・火災(ASLFULL_FIRE_TAP: なし→Flame→Blaze→Blaze(上の階も))・マーク(S_LOS.buildingMarks)・情報(地形・高さ・LOS の扱い・残骸/煙/火災/敵軍)。
  - 煙幕: 対戦モード用にあった種類つきの煙(S_LOS.smk2、SMK_TYPES: 煙幕手榴弾+2・WP手榴弾+1・砲/OBA の煙 表+3/Dispersed+2・WP 表+2/Dispersed+1・車両の煙幕・車両の煙幕手榴弾、A24.1/24.3/24.5・C8.51・D13)を window.ASLFULL_SMK_API で外から使えるようにした。合計 +3 まで(A24.2、smkRebuild)。own は null(取り除く時期は手で)。
  - 見た目は SK3 #btRm .rmBox を実測(実装後に getComputedStyle で突き合わせ済み)。用語リンクで文字が縦に割れるので題名は .rmT で包む。
  - 確認: Playwright で BV130・右クリック/長押し・残骸・煙(手榴弾+2 → S_LOS.smoke に agg)・火災・マーク・A/B の LOS 判定・行軍・敵軍、ページエラー0。

- v539(2026-11-17 ダルマ「実施」・段取り ③-1/③-2・DRM は B=よく使う物+たたむ): ③-1 スポット判定(歩兵・SW の射撃)とカウンター配置。<style id="mfIjCss">・<script id="mfIjUi">。
  - カウンター配置: ヘクスメニュー「ヘクスにカウンターを配置」→ #mfPk(国籍・MMC・SMC・SW を −/＋)。S.mfCtr={'盤:col:row':{nat,u:{'mmc|5-2-7[1]':2},sw:{lmg26_so:1}}}(S と一緒に保存)。部隊はシナリオの OB(scenarioMmcListForNat・scenarioSmcListForNat・scenarioSWIds)、絵は ASLFULL_VASL_CNT。地図には losWreckHexOverlaySVG を包んで描く。ライト版なので状態(射撃済など)は持たない。
  - スポット判定: A→B が決まると自動で開く(閉じた A/B の組はもう一度は開かない)。ツールバーの射撃・照準ボタンからも開く。ステップ1 #mfIj(A/B のカウンター・国籍・地形のみ・入れ替え・マップを確認・A→B解除・クリア)→ ステップ2 #mfIj2(フェイズ・TEM・妨害・FP→列 DRM と内訳・赤白の目・🎲・CX・目標は砲/CE・DFF の目標の移動と射撃モード・DFPh の最終射撃・AFPh の確認・その他の修正=射撃タブで開く)。
  - 判定は射撃タブそのもの: S.fireSub=フェイズ、grps[0] に FgAddPickItem・SW は f.swc+FtogSW・担当は対戦モードと同じ割り当て(A7.35)・目標の FT 数・losAutoApplyToAllTabs → FJUDGE。足りない入力は showMissingModal を受けてパネルに出す。結果は res.ift(目標の MC などは盤上で)。
  - 確認: BV130 ソ 5-2-7×2+LMG(3盤Q2)→ 独 4-6-7(R2) PFPh: FP24(PBF)・LV+1 → DR3+2+1 = 4MC。DFF+FFMO: DRM 0(LV は FFMO を消さない E3.1)・DR4+4 畏縮で 20列 2MC。入れ替え・マップを確認・射撃タブで開く(同じ値)、ページエラー0。

- v540(2026-11-17 ダルマ「実施」・向きは「SK3 と同じ(地図から読み取り)」): ③-2 スポット判定(車両の主砲・車載機銃・砲・軽対戦車兵器)。
  - カウンター配置に 車両(scenarioAfvIdsByVehId)・砲(scenarioGunIds)・軽対戦車兵器(scenarioLatwIds) を追加。S.mfCtr の u に 'afv|afv_pz4d_ge'・'gun|g_50pak38_ge'・'latw|atr'。絵は vSrc(ASLFULL_VASL_CTR/TAB/CNT の map → どの表の imgs でも探す)。
  - 向き: S.mfCtr[hex].face[afvId]={v:VCA,t:TCA}(ヘクスの頂点 0〜5。spines() で頂点の角度を求める)。#mfFc で地図の見た目どおりの 6 頂点から選ぶ。地図のカウンターは VCA に回して描き、TCA は金の線。
  - 面は D3.2 どおり自動: LOS が通る辺で前面(±60°)/側面/後面、頂点に沿う時は撃つ側に一番不利な面(前面/側面)、同じヘクスは命中 DR の色付きの目(1-2 後面・3-4 側面・5-6 前面)。砲塔への命中は TCA で(D3.1)。未設定は前面として判定+警告(SK3 と同じ)。
  - 判定: 主砲・砲=S.gun(Gset('gunId')・GselTgtVeh・tgtVehFacing・vehMoveDrm(Case 24)・boundingFire → GJUDGE_TH → 命中の場所 C3.9 の面を入れて GJUDGE_TK/GJUDGE_HE_HEAT_TK/GJUDGE_IFT)、車載機銃=fireGroupWeapons → GJUDGE_FIRE_GROUP_MG(歩兵が目標のときだけ。車両への MG の TK はタブで)、軽対戦車兵器=S.latw(LATWset・LATWselTgtVeh → LATW_JUDGE_TH → LATW_JUDGE_IFT、PF は LATW_PF_CHECK)。
  - タブの画面を作る関数(GUN_PAGE/LATW_PAGE)を表示せずに呼んで、タブと同じ状態(目標の大きさ・装甲など)にしてから判定する。その間は S.tab を一時的に変え、window.Draw を止める(withTab。止めないとマップ中心の画面が外れる)。alert・showMissingModal は受け取ってパネルに出す(quiet)。
  - 確認(Playwright・ページエラー0): BV127 Ⅳ号D→KV-2 AP 砲塔前面 AF11 TK#−1 効果なし・HE 車体・KV-2 の機銃→歩兵 FP8 1MC・ソ ATR→Ⅳ号D 砲塔 TK#4 DR3 撃破、BV128 PaK38→T-26 車体前面 TK#11 DR6 撃破。頂点に沿う LOS(Q2→S2)で 6 方向の面=前前前側後側(D3.2 の不利な方)。
  - 一度閉じた A/B の組は自動で開かない(ツールバーの射撃で開く)。A→B を消すとその記録も消す。

- v541(2026-11-17 ダルマ「スポット判定は使用頻度が1番高いのでしっかり作り込む。旧タブの貼り付けは NG。旧タブでできたことは全部」→ 一覧 SPOT_JUDGE_ITEMS.md とサンプル sample-ui6 に「実施」): スポット判定の 1・2 章(歩兵・SW の射撃)。
  - 「その他の修正」の「射撃タブで開く」を外し、旧射撃タブの設定を全部スポット判定の画面で新しく作った(旧タブの HTML は使っていない)。計算は旧タブの関数のまま(FJUDGE・RCJUDGE・RESID_JUDGE)。
  - 状態: 選んだ値は MF_IJ.fx(絶対値)。A→B・A のカウンター・フェイズが変わるたび prep() → applyFx() で射撃の状態を作り直す。入れ方は旧タブの設定関数と同じ排他・解除(危険移動⇔FFMO/FFNAM、CE 乗員⇔砲・FT、FFMO が使えない地形、Snap⇔Spray、FsetMode の FPF/SFF の付随の動き)。新しい A→B・入れ替えで MF_IJ.fx を空に。
  - ステップ2 左: 臨機の種類(DFF/SFF/FPF/残留 FP 攻撃)・最終射撃・AFPh の確認と突撃射撃・部隊ごとの PIN/CX/混乱/負傷(SMC)・目標の移動(FFMO と FFNAM は重ねられる。v539 は 1 つしか選べなかったのを直した)・目標の地形(よく使う 4 つ)。
  - 右: FP→列・DRM と内訳・結果・故障/除去・ROF(続けて撃つ/放棄/まとめて続ける → ROF の続きのパネル: ダイス・もう一度・ここで放棄・終える)・残留 FP・Fire Lane・Spraying の 2 つ目・目標が砲(KIA/K/至近弾は防盾で再判定)・HIP 維持。
  - 「その他の修正」(たたむ、選んでいる物を見出しに表示): 地形・LOS(TEM_LIST 全部・トーチカ +1〜+7・LOS_OBS の数と自分のヘクスの煙・手で足す妨害 +0〜+8・高さ・稜線越えの例外)/撃つ側(指揮官 自動/なし/−3〜+1・SW ごとの担当/遠距離/鹵獲・Snap Shot とヘクス辺・Spraying Fire と 2 つ目・Fire Lane・乗車中 D6・積み重ねの超過・Bore Sighting・複数ヘクスの FG)/目標(隠蔽/HIP・A9.4 の ½なし・目標は砲(B の砲を自動)と防盾・CE の乗員(B の車両を自動)と砲塔後面・FT の数・乗っている目標 D6)。
  - 残留 FP 攻撃: S.resid(残留 FP 値・目標の地形・煙幕・FFMO/FFNAM)→ RESID_JUDGE。
  - 旧タブの不具合を 1 つ直した: ROF の続き(swEffectiveSh)が自動モードで隣接でも PBF にならなかった。隣接 PBF・同ヘクス TPBF(A7.21・A7.211、通常の射撃の fgRangeSuggestSh と同じ)。
  - 確認(Playwright・ページエラー0): 同じ設定を旧タブの設定関数で入れた結果と FP・DRM・妨害・指揮官・列・結果が一致(BV130 ソ 5-2-7×2+9-1+LMG→独 4-6-7: 素/PIN+混乱+石造+妨害+2+高さ+指揮官なし/FFMO+FFNAM+SFF+HIP+積み重ね/危険移動+FPF+CX+指揮官−1/Snap+壁/最終射撃+林+煙+自煙/CE 乗員+LMG 遠距離+Rider/AFPh+指揮官+1+鹵獲。独 4-6-7+8-1+MMG: Spraying・複数ヘクス・Fire Lane・Bore(このシナリオは使えない=どちらも DRM 変わらず)。BV128 ソ→PaK38: 目標は砲+防盾・AFPh 突撃射撃なし)。ROF の続き MMG 隣接 FP10 DR5 2MC。残留 FP 4・林・DR2+3 → MC。
  - 道具: dev/inv_tabs.js(旧タブのボタンを集める)・SPOT_JUDGE_ITEMS.md(一覧)を main に入れた。

- v542(2026-11-18 ダルマ「目標の地形・LOS 妨害が見にくい。まとめて操作しやすく」→ サンプル sample-ui7 に「実施」): スポット判定(歩兵・SW)の「その他の修正」の見た目。
  - 「その他の修正」: 右の列(ダイスの下)のボタン mfIjMore() で開閉。選んでいる修正を見出しに ●。開くとパネルの全幅に #ij2MoreBody を出して、そこまでスクロール。
  - 目標の地形: 枠 .ij2Box にタイル .ij2Tl(TEM_LIST 全部・自動(地図)・トーチカ等は −/＋)。見出しに今の値(地図から/手で選んだ)。
  - LOS の妨害: 枠に 3 列のタイル .ij2St(LOS_OBS ごとに −/数/＋・煙は「自」・そのほか(LV など)も −/＋)。数が入ると金の枠。見出しに合計(fireHindTotal)。手で変えると「↺ 自動に戻す」。高さ・稜線越えも同じ枠。関数 terrLosHTML。
  - 撃つ側・目標は左右 2 列。計算は v541 と同じ(Playwright の旧タブとの一致テストは同じ結果)。

- v543(2026-11-18 ダルマ サンプル sample-ui8 に「わかりやすく 使いやすく 実施」): スポット判定 3 章(砲・車両の主砲・車載機銃)。
  - 使える項目の決め方 gAvail(): 旧タブの画面関数 GUN_PAGE を表示せずに作り(折りたたみは全部開く)、onclick の中の設定関数名・最初の引数を数えて IJ.gAv に。av('GsetDRM:intensive') のように聞く。旧タブで出る物だけ出す(条件を写し間違えない)。
  - 値は S.gun にそのまま(設定は旧タブの設定関数を mfIjG(関数名, 引数…) で呼ぶ。withTab+quiet)。捕捉は旧タブのボタンと同じ処理を GACQ_SET に。地形・妨害・高さは losAutoApplyToAllTabs が毎回上書きするので IJ.gx に持ち、gPrep の最後に applyGx() で入れ直す。
  - 新しい A→B・撃つ武器を変えたら IJ.gReset で S.gun を INIT に戻す(前の射撃の設定を持ち越さない)。目標の移動(歩兵)は FFMO・FFNAM を重ねられる(GsetTgtMove)。当たる面は地図から自動、手でも(IJ.faceMan)。
  - 左の列: 弾と目標(弾種と欠乏No.・欠乏/未供給は薄く・IFE・目標の種類・ATT の目標)/射手(停止/Bounding Fire・Stopped・遅延 MP・AFPh に動いた・Motion)/目標の移動(Case 24 か FFMO/FFNAM/危険移動)/狙い(CA の変更・TCA/VCA・林建物 2 倍・捕捉・Bore Sight)。
  - 右の列: TH・TK/IFT の結果のあとに Possible Shock の NTC(乗員の士気・DR)・CE の乗員への付随攻撃(gunVttCollatFp・afvCeDrmFor・iftR)・ROF(続ける/放棄/終える)。
  - その他の修正(全幅): 地形(TEM_LIST+据付・トーチカ)・LOS の妨害(タイル)・空中炸裂・高さ・稜線/撃つ側(集中射撃・ハッチ・恒久+1・Elite・未熟な乗員・鹵獲・非正規・未熟兵 MMC・PIN/CX・指揮官・国籍・SSR・米軍砲・丸囲み B#・迫撃砲の発射部隊/建物の中・Limbered Fire・弾の記録)/目標(HIP・隠蔽・目標は砲と砲の選択・CE 乗員・装甲の帯/OT・FT・当たる面)/特別な判定(始動判定 D2.51 と失速の遅延 MP・煙幕の展張 D13・Motion Status Attempt と D14)。
  - Shock 回復(RPh)は射撃ではないのでスポット判定には入れない(旧タブの回復フェイズ)。
  - 確認(Playwright・ページエラー0): BV127 IV号D→KV-2 で旧タブの設定関数と DRM・TH が一致(素/集中+BU+CA1+捕捉−1/石造+煙+高さ/恒久+1+未熟+国籍ソ)。IV号D→T-26 で Possible Shock → NTC・付随攻撃の表示、Motion Status Attempt dr3≦4。BV128 PaK38→5-2-7 DFF の FFMO+FFNAM・HE で 1KIA。歩兵の一致テストもそのまま。

- v544(2026-11-18 ダルマ サンプル sample-ui9 に「実施」): スポット判定 4 章(軽対戦車兵器)。3 章と同じやり方。
  - lAvail(): 旧タブの LATW_PAGE を表示せずに作り(terrainDrmOpen・thSettingsOpen・hazNoteOpen を開く)、設定関数を数えて IJ.gAv に。値は S.latw に旧タブの設定関数で(mfIjG。gTab() は latw)。地形・妨害・高さは IJ.gx → lPrep の最後に applyLx()。
  - 目標の種類 IJ.ltt(歩兵/砲/車両。既定は B に車両→車両、砲→砲、ほかは歩兵。砲は B の砲を LATWsetTgtGunRef)。新しい A→B・武器の変更で S.latw を INIT に(IJ.gReset)。
  - 左: 目標(種類・車両・Case 24 か FFMO/FFNAM/危険移動)/PF チェック(撃つ部隊・CX・すでに PIN・独軍の分隊数と OB から)。右: TH# の見出し・結果・付随攻撃と NTC(gAfterTK を latw にも。HEAT の HE 相当 FP・ATR 1FP)。
  - その他の修正: 地形・LOS(タイル)/撃つ側(部隊のクラス・撃つ部隊・建物の中・バックブラスト・PIAT の特例・鹵獲/CX/PIN・指揮官)/目標(隠蔽/HIP・砲 HIP・どの砲・防盾の条件・FT・当たる面)。
  - 旧タブの不具合を直した: losAutoApplyToAllTabs が LATW の高さを S.latw.drm.elev に入れていたが、計算(latwElevDiff・latwHeightAdvActive・effTemV)は S.latw.elev を使うので地図の高さが入っていなかった。ld.elev にも入れる(2 か所)。
  - 確認(Playwright・ページエラー0): BV127 ソ ATR → IV号D で旧タブの設定関数と TH の DRM・結果が一致(素/CX+PIN+指揮官−1/林+麦畑+高さ目標+Case24 +3)。砲・車両・歩兵の一致テストもそのまま。

- v545(2026-11-18 ダルマ サンプル sample-ui10 に「実施」): ⑤ マルチ判定のボード。
  - <style id="mfHqCss"> と <script id="mfHqUi">(index.html の末尾)。mfHqOpen/mfHqClose/mfHqGo。ツールバーの「判定」(マルチ判定)で開く。
  - 見た目は SK3 v1351 の #nmHq を Playwright で実測(パネル 480px・角14・ドット柄・#1c1f27/タイル 54px・#14171d・角8・影・12px/✕ 34px 丸)。アイコンは SK3 のタイルのもの。
  - タイル: 射撃(射撃 A→B・砲撃・車両 AFV・軽対戦車兵器=スポット判定、残留火力=スポット判定(残留 FP 攻撃は中で選ぶ)、爆薬(配置・起動)、盤外砲兵支援 OBA「フル版」)/移動・士気・近接(ボグ判定・人力移動・煙幕を置く「フル版」・回復・修理・回収「フル版」・潰走・阻止・MC・PTC・白兵戦・PAATC)/調べる(早見表・ユニット・シナリオ・カウンター)。SK3 の「車両が目標の AFV へ」はフル版の旧タブにないので外した。
  - 射撃以外のタイルは今は旧タブ(mfOld)。ダルマ指示どおり 1 つずつ新しい画面で作り直す(旧タブは貼らない)。順番(案・ダルマ了承): MC・PTC → 回復・修理・回収 → 潰走・阻止 → 白兵戦・PAATC → 爆薬 → ボグ・人力移動・煙幕 → OBA。

- v546(2026-11-18 ダルマ「aslsk3 との違いは？」「SK3 は部隊でまとめて判定？」→ サンプル sample-ui11 に「実施」): マルチ判定 MC・PTC(パネル #mfMc。CSS は #mfIj2 の規則を :is(#mfIj2,#mfMc) に広げた)。
  - 部隊でまとめて判定(SK3 nmMcSet/nmMcRollAll/nmMcLl と同じ流れ): 選択画面(シナリオのユニットを −/＋ で数。指揮官・分隊/HS・損耗/クラス低下したユニット・乗員)→ ① チェックの種類と説明・ELR(scenarioElrForNat、無ければ選ぶ)→ ② ユニット(指揮官が先・士気の高い順。行ごとに必要な DR)→ ③ DR 2〜12 か振る・残りを全部振る。状態 MCG(閉包の中。テスト用に window.MF_MG)。
  - 1 ユニットの判定は旧タブの MJUDGE_COMMON(rd/wd は DR を分けて渡す)。結果をユニットに: 混乱・PIN・損耗(CASUAL_MAP)・クラス低下(ELR_MAP)・SMC の損耗は負傷判定 dr(4 以下で負傷、5 以上で除去)・乗員は除去。
  - 指揮修正(A10.21・10.22・A7.831): 判定済みで合格・PIN でない・混乱していない指揮官のうち一番良い 1 人。指揮官には士気が高い指揮官のものだけ。負傷中は +1。分隊は指揮官の判定が済むまで振れない。
  - LLMC/LLTC(A10.2): 指揮官が除去=LLMC(その判定の士気より低い全員)、統制の指揮官が混乱(負傷判定で負傷も)=LLTC(士気が低い統制で PIN でないユニット)。逆転した指揮修正(llReverse)。この攻撃の MC・PTC が全部済んでから。
  - 1 ユニットずつ(旧タブと同じ形・S.mc と旧タブの設定関数)と、クラス低下・損耗の手動判定は、その他の修正/選択画面から。
  - スポット判定の結果が NMC/1〜4MC/PTC のとき「○MC を判定 →」: B のヘクスのユニット(stackAt)と種類を入れて開く。
  - 確認(Playwright・ページエラー0): 9-1 2MC DR6 合格 → 4-6-7 DRM+1(2MC・9-1 −1)DR7 混乱。9-1 1MC DR10 混乱 → LLTC +1 が 4-6-7×2。

- v547(2026-11-18 サンプル sample-ui12 にダルマ「実施」): マルチ判定 回復・修理・回収(パネル #mfRy。CSS は #mfMc の規則を :is(#mfMc,#mfRy) に広げた。タイル 回復/修理/回収 → mfRyOpen('rally'|'repair'|'recover')。状態は閉包の RY・RYG・RP・RV、テスト用に window.MF_RY)。
  - 回復は部隊でまとめて(同じ Location): 選択画面(−/＋)→ ① 林・建物・トーチカ・塹壕 −1(A10.61)・全員 DM → ② ユニット(混乱した指揮官が先)→ ③ 回復のしかた(自動・手で変更)→ ④ DR 2〜12 か振る・残りをまとめて。1 ユニットの判定は旧タブの RJUDGE_COMMON。
  - 回復のしかた: Good Order の指揮官(この RPh に回復した指揮官も)の一番良い指揮修正(負傷 +1)。自己回復は Good Order の指揮官がいないときだけ(A10.63)。指揮官・乗員・□印・芬蘭軍(A10.6、旧タブになかった)は自由、それ以外の MMC は手番の側で 1 個(A18.11、旧タブと同じ S.rally.mmcSelfRallyUsed・rallyMmcSelfSideOk)。
  - 原 DR12 は損耗(A10.64、分隊→HS・HS/乗員は除去・指揮官は負傷判定)。原 DR2: 自己回復の MMC は指揮官誕生 dr(promoCalc/promoResult。NKVD は旧タブ)、指揮官回復は Heat of Battle の注記だけ。SSR(ギリシャ +1・政治将校)はたたむ中。
  - 修理: SW(RPselSW/RPJUDGE)・砲(GRset/GRJUDGE)・車両の主砲(GRJUDGE の veh、dr1/6)・車載機銃(dr1/6・AAMG は CE のみ。状態は S.mgStates、主砲のない車両は 'veh_'+id、故障/正常は手で切替)・Shock/UK(GsetShockRecupState/Dr)・ボグ判定へのリンク。
  - 回収: SW(RVJUDGE)・砲(GRJUDGE の recover)。CX +1・夜 +1(aslRecNight)。
  - 確認(dev/t28.js・ページエラー0): 9-2+林で 4-6-7 は DR10 以下、DM で 6 以下、DR12 で 2-4-7 に。9-2 の自己回復 DR7 以下 → 回復後に分隊を −2。手番で MMC の自己回復 1 個目は可・2 個目は不可。

- v548(2026-11-18 サンプル sample-ui13 にダルマ「実施」): マルチ判定 潰走・阻止(SK3 の潰走マップと同じ流れ。タイル → mfRtStart。状態は閉包の RT、テスト用 window.MF_RT)。
  - 地図: LosMapClick の MF_PROBE の次に window.MF_RT_TAP(bd,col,row) のフック。① 潰走ヘクス → ② 敵を置く(帯で射程 −/＋・阻止できる/できない・上の階・消す。射程の初期値は相手の国籍のシナリオの最初の分隊)→ 緑の番号=行き先・匍=匍匐・赤=阻止される開豁地 → 番号タップで経路(白)と阻止のヘクス(赤枠)。重ね描きは losWreckHexOverlaySVG を包む rtSVG。上の帯 #mfRtB・右下の早見 #mfRtTip。
  - 経路の計算は対戦の潰走と同じ: 対戦の閉包に window.ASLFULL_RT_API.plan(h0,enemies,{max}) を足した(rtPaths・rtIntd・rtExposed。rtRng は t.rng を優先)。行き先 = 一番近い林・建物(A10.51 の無視してよいもの=敵から遠くならない・始めた建物、を無視した場合としない場合の両方)とそこから林・建物だけで続けて入れる所。届かなければ行ける所すべて。計算の間だけ地形を覚える(TMEMO と losHexTerrainInfoGlobal の一時メモ、約 0.2 秒)。
  - 制限: 無視してよい林・建物を通り抜けて開豁地へ出る経路は出ない(対戦の計算と同じ)。SK3 の妨害マーカー・手で引く経路はなし(妨害は阻止パネルでヘクスごとに「妨害あり」)。降伏(A20)は旧タブ。
  - 阻止の NMC(#mfRy の RY.mode='rout'): 潰走するユニット・負傷・同行の指揮官(指揮修正、負傷 +1)。判定は旧 INTERD_JUDGE と同じ(原DR12 除去・＜士気 合格・＝士気 PIN・＞士気 損耗で HS は続ける・SMC は負傷判定、失敗で同行の指揮官は除去)。
  - 地図の描き直しで losScrollWrap のスクロールが 0 に戻ることがあった → 潰走の画面は rtDraw(保存→Draw→戻す・setTimeout でもう一度)。スポット判定で同じことが起きるかは未確認。
  - 確認(dev/t29.js・ページエラー0): BV130 盤 4 の 4E3(開豁地)・敵 4B2 射程6 → 必ず潰走・行き先 4 か所(4F4 3MF 阻止 1 など)・匍匐 3。9-2 同行の 4-6-7 で DR9−2=7=士気 → PIN。

- v549(2026-11-18 サンプル sample-ui14 にダルマ「実施」): マルチ判定 白兵戦・PAATC・D2.6、潰走の不足分(SK3 と再照合)。
  - 白兵戦メニュー(RY.mode='ccm'): 歩兵どうし / 車両を攻撃 / 車両が歩兵を / PAATC / 車両が相手の AFV のヘクスへ / 捕虜・降伏(A20 は旧タブ)。状態は閉包の CCG・PAG・VEG、テスト用 window.MF_CC。
  - 歩兵どうし(SK3 の nmCcpDraw・nmCcaHTML と同じ流れ): ① 不意打ち(drm は部隊の状態から自動+未熟/Lax/ステルス/車両/SSR/夜、結果を手で選べる、混戦中はなし)→ ② 攻撃の指定と DR(組み分け A11.14: 指揮官の付け先、未選択は単独。各側「＋ 攻撃を追加」、攻撃する組・目標の組、他の攻撃で使った組と指揮官だけの目標は選べない、DR の帯 赤=全部除去・橙=損耗・灰=効果なし)→ ③ 結果を反映(同時。不意打ち成功なら先攻を反映→後攻は残りで指定)。かんたん=全員で 1 つの攻撃。
    1 回の攻撃は旧 CJUDGE_COMMON(S.cc.cc_mode を一時 'inf')。FP: 指揮官 1・PIN 半分・混乱は攻撃しない・目標が全部隠蔽で半分。指揮修正は MMC と一緒の Pin でない指揮官の一番良いもの。CX はユニットごと(攻撃の誰かが CX で +1、目標が全部 CX で −1)、目標が全部混乱で −2。攻撃ごとに捕獲・Withdraw・TI・超過。
    反映後: 損耗の選択(なければ無作為)・指揮官の負傷判定・指揮官誕生(1:1 未満 −1)・SW の除去(A11.13 の注記)・混戦なら「次の CCPh」・「車両との白兵戦へ」(攻撃していない部隊を引き継ぐ)。
  - 歩兵が車両を: 旧 ccvCalc と CVJUDGE の DRM。1 回 2 ユニットまで・組むなら片方は指揮官(A11.5、mfCvUse)。撃破で修正後 DR ≤ CCV の半分なら Burning Wreck。原 DR2 の追加 dr、原 DR12 の注記、指揮官誕生。
  - 車両が歩兵を: 旧 VA_calcFp と CJUDGE_COMMON(相手の CCV を種類で選ぶ)。
  - PAATC: MMC を数で選び、指揮官(負傷 +1)・未熟 +1・S44 SSR。1 つずつか、まとめて振る。
  - D2.6(新タイル): 入る車両・相手の AFV・向き・LOS の外。使い切らない弾(AP: tkRowFor の射程 0、HE: resolveHeToKillTK)で原 DR 5 → judgeAFVEffects が KIA か SHOCK なら入れる。MG・IFE の IFT は注記だけ。
  - 潰走(SK3 の nmRtm と照合して追加): 帯に「敵 / LOS 妨害 / 経路を手で」。敵のユニットを歩兵・SW・砲・車両の駒から選ぶ(射程が入る、砲・車両は 16)。砲・車両は向き(CA)を 6 方向で付け、ASLFULL_RT_API の rtIntd が CA の外を阻止しない(A10.532、t.mfOk)。LOS 妨害マーカーは線の上(ヘクス幅の半分以内)にあれば阻止なし。手で引く経路は plan の pre(合法な道の頭)で確認し、青い点が次に行ける所。
  - MC・PTC のタイルの古い印(old)を外した。
  - 確認(dev/t28〜t31・ページエラー0): 4-6-7 ×2+9-1 対 5-2-7 は 3:2・除去# 6、4-6-7 対 5-2-7 は 1:2・除去# 4、5-2-7 ×2+4-2-6 対 4-6-7 は 3:1・除去# 8(同時に反映)。SPW251/1 の向きで阻止のヘクス 0〜9。妨害マーカーで 15→9。SPW 251/10 の AP は AF1 に TK# 9 で入れる。

- v554(2026-11-19 サンプル sample-ui19 にダルマ「実施」。最初の見本はダルマ「パネルのデザインが SK3 とあっていない」→ SK3 を Playwright で実測して作り直した): ⑥ 対戦モード ② の前半。
  - 射撃: 旧 mapCard の中の mfp ポップアップ(mf モードでは見えない)の代わりに、指示カード #mfBtCmd の上に SK3 の btFireCardsHTML と同じ 1 行(攻撃のカウンター・★指揮官/!指揮官なし・距離 ▶ 合計 FP → 列 / DRM と内訳 ▶ 目標 ▶ 結果の見込みのバー(iftR で 36 通り)▶ 🎲射撃 / 取消)。2 行目はフル版の追加(MPh の射撃だけ FFMO・FFNAM・危険移動、実物のダイス 赤白、射撃タブ(旧タブ))。値は ASLFULL_SOLO_API.mfp()(mfpData = 旧 mfpHTML と同じ)、振るのは ASLFULL_SOLO('mfroll')、取消は 'mfclose'。対戦モード(MF_BT_MAP)では shootAsk の確認画面(#aslfullSoloPre)を出さずにすぐ射撃(SK3 と同じ)。shoot() も MF_BT_MAP のとき地図のパネル。
  - 結果: #aslfullSoloPop を隠し、o.popQ の先頭を SK3 の結果カード(#btFx .fxCard B1)と同じ #mfBtRes で出す(赤白のダイス・FP/列/DR・DRM 内訳・国籍の絵 MF_BT_NATIMG(SK3 の BADGE_NAT_IMG をそのまま、<script id="mfBtImg">。独・ソ・米のみ)・大きな結果・ユニットごとの結果(短く、長いものは「詳しく」)・閉じる/次へ・この射撃を取り消す)。
  - 指示カード: 状態フラグ(FLAGS)・中身を直す(n/b ±)・DC を置く/投げる・Set DC・起爆・Low Crawl・Opportunity Fire・混乱を分ける・分割・白兵戦・フェイズの案内。分割はカードの中(カウンターごとに −/＋、splitn/splitgo)。ボタンは SK3 の btBtn(BT_BS)と同じ .mfBtSb(on=黄・sel=選択中・warn=赤)。
  - API 追加: mfp・shotRes・pendRes・dcEntry・sdcWhy・sdcDetWhy・hasBroken・turnKey・oppWhy・sameL・hidden・swNote・fgList・stackFP・fpAble・txt()(FLAGS・MC・RL・GUIDE を遅れて読む)。
  - 対戦中は LOS の結果カード(.mfLosRes)と地点判定パネルの自動表示を出さない。射撃パネルと結果カードは用語の下線を付けない(.noGloss)。
  - 確認(dev/t37.js・ページエラー0): ASLA PFPh 1J2→1F5 FP6・列6・DRM+2(TEM+3・指揮官−1)、見込み MC28/PTC14/無効58、ダイス 1+2 → 1MC、目標 5 ユニットの MC。分割で 15 スタック。t28・t30・t32〜t36 も 0。
  - まだ: 狙撃兵(A14)が発動すると旧型のパネルと SNIPER! が結果カードに重なる(見本は SAN を一時的に外して撮影)。BV126 の勝利条件・SSR、回復と士気チェックの画面(旧タブへ飛ぶ)、地図寄せ。
- v553(2026-11-19 サンプル sample-ui18 にダルマ「実施」): ⑥ 対戦モードの ① 土台。新しい <script id="mfBtUi">(mfHqUi のあと)と <style id="mfBtCss">。画面は SK3 の対戦モードを実測(準備 #btSuPop・下のバー #btFullBot・指示カード .bt-cmdpop)、進行と判定はフル版の対戦(S.solo・ASLFULL_SOLO)。
  - エンジン(S.solo の閉包)に足したもの: SOLO_SCN に BV126、ASLFULL_SOLO('begin')(置いた部隊のまま始める。OB を読み直さない)、window.ASLFULL_SOLO_API(cur・byId・kind・maxMF・canFire・side・hexNm・battle・oppOn・hasWnd・lvOpts・mvuTop・allBroken・bldg・terr・unitFP・inMelee・has・log)。LosMapClick に window.MF_BT_TAP(配置)。
  - 入り方: mfModeSet('ai') を包んで mfBtEnter()(未対応シナリオはトーストで戻す)。localStorage aslfull_nmMode='ai' の間は html.mf-bt。mfSync を包んで btSync()(準備 #mfBtSu・指示カード #mfBtCmd・対戦中は #mfBot を下のバー .mfBtDock に・≡ を mfBtMenu に)。
  - 準備: ① アプリの軍(ASLFULL_SOLO('ai'))・遊び方 ② OB の【グループ：範囲】を読んで部隊を並べ(置いた数/総数)、部隊をタップ → 地図のヘクスをタップで置く(スタックに gi=グループ番号)。範囲は AREA[BV126](ソ: P 列以北・MMC 6 以上は U 列以南を開始時に確認、独: N 列以南の林・建物)。「?」はスタックに付ける/空のヘクスならダミー(f.dummy)。選んだスタックのユニットを外す・クリア。OB にヘクスのあるシナリオ(ASLA・ASLB)は「OB どおりに置く」(ASLFULL_SOLO('setup'))。③ 開始(置いていない部隊があれば確認 → このまま開始)。
  - 下のバー: 勝利(ASLFULL_SOLO_VC)・履歴(o.log)|手番の軍・フェイズ・MPh 3/8・T1/7 表|▶ 次のフェイズ(ASLFULL_SOLO('next')、アプリの射撃中・開いているパネルがあれば止める)。指示カード: 場所・地形・トータル FP・状態・ユニットの絵・フェイズのボタン(警戒移動・急速歩・撃つ・FG・合流・階・戻る)。対戦メニュー(≡): 準備・戦闘記録・前のフェイズ・カウンターの絵・勝利条件・SSR・新しい対戦・判定モードに戻る・旧タブ・マルチ判定。トーストは自前(#mfBtToast、モーダルにしない)。
  - 確認(dev/t36.js・ページエラー0): BV126 ソ連 X4 に 4-4-7×2・8-1・MMG+「?」、R5 にダミー、G4 は範囲外で置けない。独 A4・A7(林・建物)。開始 → GER 先攻 RPh、MPh で A4→A5 1MF。ASLA は OB どおり 14 スタックで開始・下のバー。dev/t33_onclick.js に対戦の画面を足した。
  - まだ: 臨機射撃(dff)・分割など旧タブの中に出ていた対戦の画面、フェイズ変更時の旧「行動ログ」ポップアップ、BV126 の勝利条件・SSR、スタックを選んだ時に地図を寄せる。
- v552(2026-11-19 サンプル sample-ui17 にダルマ「実施」): マルチ判定 OBA(RY.mode='oba'、画面の状態は閉包の OBG(window の getter あり)、テスト用 window.MF_OB。タイル → mfObOpen)。SK3 には OBA がないのでフル版だけ。
  - 判定と状態は旧 OBA と同じ S.oba・ASLFULL_OBA_*(接触 C1.2・維持 C1.22・札 C1.21・AR/SR/FFE C1.3〜1.34・誤差 C1.4・FFE の解決 C1.5〜1.57・ハラスメント C1.72)を mfOb(名前, …) で呼び、画面だけ新しく作った(Draw で地図のスクロールが戻るので保存・復元)。
  - 左: 砲台・状態・① 接触/維持(接触値・DR)・② 札(引く/黒/赤/追加引き)・フェイズの操作・履歴。右: ③ AR(Accuracy dr、独 2・ソ 1)→ 誤差(色付き=方向・白=ヘクス数)→ SR(補正して FFE/補正だけ/キャンセル)→ FFE(FP・ハラスメント・目標 歩兵/装甲なし/AFV・爆風範囲のヘクスを 1 行ずつ、TEM は地図から ± で直す・味方、赤白 dr で選んだヘクスを解決して次へ)。
  - 目印は「地図で置く」→ 画面を閉じて案内の帯(#mfObB)→ ヘクスをタップ(LosMapClick の window.MF_OBA_TAP)→ m.pos を置いて戻る。地図の目印は旧 OBA の losMoveRouteOverlaySVG のまま。開く時に盤を読み込む(地形の TEM のため)。
  - 不具合修正(v551): ボグ・煙幕手榴弾のダイスの列の 🎲(ryD6 は 0 を渡す)が効かなかった → 0 は ryRoll で振る。煙幕手榴弾の 🎲 の重複を外した。
  - 確認(dev/t35.js・ページエラー0): BV132 独 80+mm(FP 16)接触 DR7≤8・黒・AR を F4、Accuracy dr3 外れ → 方向 2・3 ヘクスで SR、補正距離 8(+1)dr1 → FFE:1、中心 原DR2 CH(32 の列)→ 4KIA、隣 DR7 → 2MC。dev/t33_onclick.js に OBA を足した。
- v551(2026-11-19 サンプル sample-ui16 にダルマ「実施」): マルチ判定 ボグ判定・人力移動・煙幕を置く(RY.mode='bog'/'mh'/'smk'、状態は閉包の BGG・MHG・SKG(window の getter あり)、テスト用 window.MF_BG・MF_MH・MF_SK。タイル → mfBgOpen・mfMhOpen・mfSkOpen。煙幕タイルに雲のアイコン)。
  - ボグ判定(D8.21): 車両から接地圧(低0・中+1・高+2。データがなければ選ぶ)・全装軌でない(vtype の ht/tr/AC/SC)・Truck 型(tr 系)を自動。入った地形(全 MP ±0・半分 +3・石造 +4・軽い林 1/3 +1・Debris +1・工場の中 +1・VCA ±0)と、引く・柔らかい地面・深雪・Abrupt・深い川から出る・上がって林・Wire +2。赤・白 dr で 12 以上ボグ。建物に入る時は B23.41(色付き dr −1 木造・−1 1 階の家で ≤0 瓦礫、原の色付き 6 で地下室。全装軌・CT 以外は「入れない」)。
  - ボグ解消(D8.3): 色付き dr 1〜4 抜ける・5 Mired・6 以上 走行不能。drm は Mired +1・CE の AFV が助ける −1・装甲指揮官。始動 MP=色付き×白(全装軌でなければ ×2)。旧タブの「BU +1」は D8.3 の本文になく(表の BU +1・CT +2 は D4.22 HD Maneuver のもの)外した。
  - 人力移動(C10.3): SK3 と同じ 2 画面(押す部隊と砲 → 入るヘクスと判定)。押す MF=(ヘクス辺 MF+COT(上りは ×2、B10.4))×2・TEM はヘクス+ヘクス辺(生垣 +1・壁 +2)・泥 +3・道路のヘクス辺 −2(泥なら NA)・Low Ammo −2・Labor。押す部隊は乗員 → HS → 分隊の順で主、分隊が主なら −1・手伝いは乗員/HS −1・分隊 −2(最大 −4)、SMC 5 人で乗員 1 つ(C10.111)。QSU でない砲は Limbered が要る。鹵獲した砲も。< M# 続けられる・= 止まる・> 動けない(Labor −1)。
  - 煙幕: 歩兵の煙幕手榴弾(A24.1: 煙幕指数のある分隊、自分 1MF/隣 2MF/隣の 1 つ上は次の dr 1〜3、CX +1、dr 6 で MPh 終わり)・車両の煙幕装置(D13: 使用ナンバーは smokeUsageNum(年)、BU +1、sP は CE だけ・sN は BU だけ、sM は Non-Stopped +2・妨害・Case A)・車両の煙幕手榴弾(D13.35: 主兵装のある車両、装甲なし/BU の OT は dr 1・CE は ≤2、CT は CE だけ)。
  - 確認(dev/t34.js・ページエラー0): SPW251/1 林 半分 DR7(4+3)+5=12 ボグ。PSW 231 石造 +5・色付き 6 で地下室(建物には入れない表示)。Mired 解消 色付き 3→4 抜け、MP 3×4×2=24。BV128 の 37mm(M#12)を 4-6-7 が林へ DRM +4、DR8 で止まる。4-6-7 の煙幕 dr1 で置ける。PSW 231 sD6 BU DR6→7 撃てない。dev/t33_onclick.js に新しい画面を足した(var で宣言した名前は除く)。
- v550(2026-11-19 サンプル sample-ui15 にダルマ「実施」): マルチ判定 爆薬(RY.mode='dc'、状態は閉包の DCG、テスト用 window.MF_DC。タイル → mfDcOpen)。
  - SK3 の爆薬パネルと同じ ① 置く → ② 爆発 → ③ 結果・士気。兵士はシナリオの駒から([E] でエリート自動、未熟兵は unit.green)。X# は旧 aslDcXv(普通 10・エリート 12・鹵獲 −2・未熟 −1)。
  - 置く: 準備射撃で撃った兵士は不可(A23.3)、AFV の Location なら PAATC(指揮修正、SMC は受けない)、置いた所の守る側の射撃に「耐えた」ときだけ置けた。
  - 爆発: IFT 30 FP(目標が全部隠蔽なら 15、A23.1)、置いた DC はヘクス辺の TEM なし、CX +1。目標の砲は操作班へ(防盾は射界の側からだけ +2)・KIA なら砲の破壊 dr(dcGunDestroyRes)。
  - 投げる DC(フル版、A23.6・A23.62): 目標 +2・AFPh +1(Opportunity Fire は除く)。投げた兵士の Location も別の DR に +3(2 つ目は 12 でも爆発、A23.4)。
  - AFV: Position DR(C7.346、旧 DCafvDrm と同じ値+投げた +2・AFPh +1)→ 5 以下 Aerial AF/6〜8 AF へ HE TK# 16(gunTkFinal・judgeAFVEffects、炎上する残骸も)/9〜11 CE の乗員へ 30 FP+2/12 以上なし。
  - Set DC(A23.7)は入れていない(SSR 用。旧タブにもない)。
  - 不具合修正: 閉包の中の RY・RYG・RP・RV・CCG・PAG・VEG・DCG・MC・MCG と ryDraw・mcDraw が、インラインの onclick(大域で動く)から見えず、v546〜v549 の一部のボタン(選択に戻る・SSR の開閉・MC の判定のしかた・修理の BU/CE・白兵戦のやり直しなど)が効かなかった → window に getter で出した(RT は旧タブの関数名と重なるので出さず、mfRtIntRst を足した)。dev/t33_onclick.js が全パネルの onclick の名前を確かめる。
  - 確認(dev/t32.js・ページエラー0): 置いた DC 林+CX DR6→8 で 3MC、DR10 は不発。投げた DC(AFPh・石造 +3)目標 DR5→11 で 1MC、投げた側(TEM+1)DR5→10 で 2MC。SPW251/1 側面 Position DR7→AF、TK# 15 に DR6 で撃破(炎上)。

## 6. 次の作業
- ④ 上段の盤はダルマ「旧タブは基本使わない・いずれ非表示」により取りやめ。
- 残り: 判定ボード(⑤)、対戦モード(⑥・最後)。旧タブの非表示はダルマの指示のあとで。
