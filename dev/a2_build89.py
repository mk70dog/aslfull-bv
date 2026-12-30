import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ss_glue.js')+"function ccDraw(){var G=CCG;")
# --- OBA の枠
rep("    BV135:[{nat:'SOV',cal:'120+',ammo:'P'}]\n  };","    BV135:[{nat:'SOV',cal:'120+',ammo:'P'}],\n    ASLD:[{nat:'GER',cal:'80+',bn:true,ammo:'S'}],\n    ASLE:[{nat:'GER',cal:'80+',bn:true,ammo:'N',no:1,note:'最初の OB の無線機(SSR3)'},{nat:'GER',cal:'100+',ammo:'N',no:2,note:'T4 の増援の無線機(SSR4)。増援が入ってから使う'}],\n    ASLF:[{nat:'GER',cal:'150+',ammo:'N'}],\n    BV123:[1,2,3,4].map(function(n){return {nat:'SOV',cal:'120+',ammo:'N',no:n,pre:true};}) /* v624 SSR6 */\n  };")
rep("contact:false,access:false,lost:false,broken:false,tried:false,needMaint:false,msg:'',hist:[]};","contact:!!d.pre,access:!!d.pre,pre:!!d.pre,lost:false,broken:false,tried:false,needMaint:false,msg:'',hist:[]};")
rep("if(!S.oba||S.oba.sc!==id)S.oba={sc:id,slots:build(id)};\n    return S.oba.slots;","if(!S.oba||S.oba.sc!==id||!(S.oba.slots||[]).length&&SLOTS[id])S.oba={sc:id,slots:build(id)};\n    return S.oba.slots;")
rep("s.m={st:'ACC',intent:'new',hex:'',kind:s.kind||'HE',cd:0,err:'',dir:null,dist:null};","if(s.pre){ s.access=false; s.m={st:'ERR',intent:'new',hex:'',kind:'HE',cd:0,err:'',dir:null,dist:null,pre:true}; lg(i,'記録しておいたヘクスに AR を置いた（BV123 SSR6）。Accuracy dr はなし。誤差の方向とヘクス数を入力'); return; }\n    s.m={st:'ACC',intent:'new',hex:'',kind:s.kind||'HE',cd:0,err:'',dir:null,dist:null};")
rep("    else { m.st='SR'; m.intent='new'; lg(i,'SR を置いた'","    else if(m.pre){ m.st='FFE1'; m.harass=true; m.done={}; lg(i,'Harassing Fire の FFE:1 を置いた（'+m.err+'）。目印をそのヘクスへ動かしてから解決（C1.72）'); }\n    else { m.st='SR'; m.intent='new'; lg(i,'SR を置いた'")
rep("    else if(m.st==='FFEC'){ lg(i,'FFE:C のまま","    else if(m.st==='FFEC'&&m.pre){ s.m=null; s.contact=false; lg(i,'FFE:C を解決したので取り除いた（SSR6）'); }\n    else if(m.st==='FFEC'){ lg(i,'FFE:C のまま")
rep("if(a==='correct'){ if(!s.contact){","if(a==='correct'&&m.pre){ lg(i,'この射撃は補正できません（SSR6）'); return; }\n    if(a==='correct'){ if(!s.contact){")
rep("  if(s.note)h+='<div class=\"rmNote\">'+esc(s.note)+'</div>';\n  h+=hd2('<b class=\"mgNo\">①</b> '+(s.needMaint","  if(s.note)h+='<div class=\"rmNote\">'+esc(s.note)+'</div>';\n  if(s.pre)return h+'<div class=\"rmNote\" style=\"color:#ffdd88\">BV123 SSR6: 芬蘭軍の設置前に記録した 4 ヘクスへの Harassing Fire(120mm)。最初のソ連軍の PFPh に、4 つを別々に解決する。接触・札・Accuracy dr はなし。補正も保持もできない。</div>'+it('','',bt(false,'この砲台をリセット',\"mfOb('RESET',\"+i+\")\"))+(s.msg?'<div class=\"rmNote\" style=\"color:#ffdd88;font-size:13px\">'+esc(s.msg)+'</div>':'');\n  h+=hd2('<b class=\"mgNo\">①</b> '+(s.needMaint")
rep("  if(!m){h+=it('種類','',","  if(!m&&s.pre)return h+(s.access?it('AR','記録しておいたヘクスに置く(LOS は問わない)',bt(false,'AR を置く',\"mfOb('AR',\"+i+\")\")):'<div class=\"rmNote\">この射撃は終わりました。</div>');\n  if(!m){h+=it('種類','',")
# --- 道路
rep("        else mc=isVeh?losVehicleMoveCostForInfo(info,isWheeled,!!S_LOS.mfVehicleCE):losMoveCostForInfo(info);\n","        else mc=isVeh?losVehicleMoveCostForInfo(info,isWheeled,!!S_LOS.mfVehicleCE):losMoveCostForInfo(info);\n        if(isVeh&&roadSideType&&window.MF_SSRD)mc=MF_SSRD(mc); /* v624 BV8・BV125 の SSR */\n")
# --- 部隊の能力
rep("u._s=lkSig(u);if(una&&window.MF_PW){u.gd=","if(window.MF_SSU)MF_SSU(u,h);u._s=lkSig(u);if(una&&window.MF_PW){u.gd=")
rep("x.fanatic=!!u.fan;x.disr=","if(!u.fanS)x.fanatic=!!u.fan;x.disr=")
rep("function mgElrOf(x){if(","function mgElrOf(x){if(x&&x.elrS!=null)return x.elrS;if(")
rep("conc:false,fan:!!x.fan,dis:false,by:null","conc:false,fan:!!x.fan,fanS:x.fanS,elrS:x.elrS,dis:false,by:null")
rep("h+=it('ELR',(scenarioElrForNat(G.nat)!=null?'シナリオから ':'シナリオに値がありません。')+'士気+ELR を超えて失敗するとクラス低下(A19.13)。士気に下線は 5',","h+=it('ELR',(scenarioElrForNat(G.nat)!=null?'シナリオから ':'シナリオに値がありません。')+'士気+ELR を超えて失敗するとクラス低下(A19.13)。士気に下線は 5'+(window.MF_SSELR?MF_SSELR(G):''),")
rep("return z.p.fan||z.p.bsk;}); /* A7.9 */","return z.p.fan||z.p.bsk||ssFire(z);}); /* A7.9 */")
rep("function lkFireAdj(F){","function ssFire(z){try{return MF_SSQ(z.p.nat||ssShN(),z.p.label,hexOfPx(S_LOS.pxA),z.p).fan;}catch(e){return false;}}\nfunction lkFireAdj(F){")
rep("if(x&&(x.fan||x.fanatic))return 'Fanatic(A10.8)';","if(x&&(x.fan||x.fanatic)||window.MF_SSQ&&MF_SSQ(n,l,x&&(x.lk&&x.lk.h||x.h)||null,x).fan)return 'Fanatic(A10.8)';")
rep("BV3:{nat:'SOV',lbl:/\\[P\\]/,nm:'カンピノス戦闘団(国内軍 3-3-7[P])'}","BV3:{nat:'SOV',lbl:/\\[P\\]/,nm:'カンピノス戦闘団(バランス(ソ連側)を選んだときだけ)',bal:true}")
# --- 不意打ち
rep("function ccAmbSide(s){var G=CCG,L=ccSide(s).filter(function(x){return !x.gone;}),a=G.amb,m=a[s]||{},d=0,p=[];","function ccAmbSide(s){var G=CCG,L=ccSide(s).filter(function(x){return !x.gone;}),a=G.amb,m=Object.assign({},a[s]||{}),d=0,p=[],sq=MF_SSAMB(L);if(m.stealth==null)m.stealth=sq.st;if(m.lax==null)m.lax=sq.lax;")
rep("add(m.stealth?-1:0,'ステルス');return {d:d,p:p};}","add(m.stealth?-1:0,'ステルス');return {d:d,p:p,m:m};}")
rep("['A','D'].forEach(function(s){var m=a[s]||{},S2=ccAmbSide(s),nm=","['A','D'].forEach(function(s){var S2=ccAmbSide(s),m=S2.m,nm=")
# --- 突撃工兵・ATMM
rep("ccv_ae:!!V.ae,","ccv_ae:V.ae!=null?!!V.ae:MF_SSAE(att),")
rep("+tb('inexp','未熟兵 −1')+tb('ae','Assault Engineer +1')+","+tb('inexp','未熟兵 −1')+bt(!!X.c.ccv_ae,'Assault Engineer +1',\"mfCvV('ae',\"+!X.c.ccv_ae+\")\")+")
rep("  var r=G.vres,p=[];if(X.ld)p.push('指揮 '+sg(X.ld));","  h+=ssAtRow('cv',X.att,!!V.unarm);var atq=ssAt(X.att,!!V.unarm);\n  var r=G.vres,p=[];if(atq.drm)p.push('ATMM '+sg(atq.drm));if(X.ld)p.push('指揮 '+sg(X.ld));")
rep("(V.unarm?-3:0)+(V.escort||0)+amb+aslAtmmDrm();","(V.unarm?-3:0)+(V.escort||0)+amb+ssAt(att,!!V.unarm).drm;")
rep("sf:false,ae:false,halved:0,adj:0};Object.keys(t)","sf:false,ae:MF_SSAE(A),halved:0,adj:0};Object.keys(t)")
rep("-(inx?1:0)+(D.ae?1:0)-aslAtmmPin(),amb=ccAmbFor(s)","-(inx?1:0)+(D.ae?1:0),amb=ccAmbFor(s)")
rep("ad(aslAtmmDrm(),'ATMM');","ad(ssAt(A,D.unarm).drm,'ATMM');")
rep("    if(X.A.length){h+='<div class=\"rmIt ij2Sum\"><span class=\"rmTx\"><span class=\"rmT\">CCV ","    h+=ssAtRow('sq',X.A,X.D.unarm);\n    if(X.A.length){h+='<div class=\"rmIt ij2Sum\"><span class=\"rmTx\"><span class=\"rmT\">CCV ")
# --- 隠蔽を得る dr
rep("var nat=x.nat||nmGeList(e.grp).nat;if(x.hero||","var nat=x.nat||nmGeList(e.grp).nat,ssq=MF_SSQ(nat,x.label,h,x);if(ssq.lax)P.push(['Lax',1]);else if(ssq.st)P.push(['Stealthy',-1]);else if(x.hero||")
# --- ソ連軍の PF
rep("function nmPfWep(nat){if(nat!=='GER')return null;","function nmPfWep(nat){var ssPf=nat==='SOV'&&S.scen&&S.scen.sel==='BV134';if(nat!=='GER'&&!ssPf)return null;")
rep("if(w&&latwPfMonthBlocked(w))return null;}catch(e){}\n","if(w&&latwPfMonthBlocked(w))return null;}catch(e){}if(ssPf)return w;\n")
rep("  var canFire=modDr<=3;\n","  var canFire=modDr<=3;var ssF=window.MF_SSPFL?MF_SSPFL(ld,dr,drm):null;if(ssF!=null)canFire=ssF; /* v624 BV134 SSR4 */\n")
rep("    applyLx();wlFf(S.latw.drm);","    applyLx();if(window.MF_SSPF)MF_SSPF();wlFf(S.latw.drm);")
rep("\"mfIjPf(\"+v+\")\",'min-width:38px');}).join(''));\n","\"mfIjPf(\"+v+\")\",'min-width:38px');}).join(''))+(window.MF_SSPFN?MF_SSPFN():'');\n")
rep("try{if(st.nat==='GER'&&st.rd!==1&&window.NM_IJPF!==0","try{if((st.nat==='GER'||st.nat==='SOV'&&S.scen&&S.scen.sel==='BV134')&&st.rd!==1&&window.NM_IJPF!==0")
# --- BV3 の SAN
rep("var A=z.san.axis,B=z.san.allied;\n    var aOn","var A=z.san.axis,B=z.san.allied;if(window.MF_SSSAN&&MF_SSSAN())B=null; /* v624 BV3 SSR6 */\n    var aOn")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.623"','var APP_VERSION="ASLFULL-v0.624"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
