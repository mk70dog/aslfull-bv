import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('pc_glue.js')+"function ccDraw(){var G=CCG;")
# --- 白兵戦
rep("if(G.kind==='inf')return '<div class=\"ij2Cols\"><div>'+ccLeft()+'</div>","if(G.kind==='inf')return '<div class=\"ij2Cols\"><div>'+pbCcNote()+ccLeft()+'</div>")
rep("CCG.amb={on:v,mel:a.mel};if(CCG.sq){","CCG.amb={on:v,mel:a.mel};if(CCG.sq||CCG.pb){")
rep("window.mfCcMel=function(v){var G=CCG;","window.mfCcMel=function(v){var G=CCG;if(G.pb&&v){btToast('トーチカの中と外は Melee にならない(B30.6)');return;}")
rep("G.amb={on:false,mel:true};G.promo=[];","G.amb={on:false,mel:!G.pb};if(G.pb)G.amb[G.pb]={afv:true};G.promo=[];")
rep("if(!U.length)return;var h=CCG.lk.h,nb=","if(!U.length)return;if(U.some(function(x){return x.lk&&x.lk.h&&x.lk.h.lv===-1;})){btToast('トーチカの中の部隊は、外に敵がいる間は撤退で出られません(B30.6)');return;}var h=CCG.lk.h,nb=")
rep("function aslHtH(){ try{ var c=S.cc||{};","function aslHtH(){ try{ var c=S.cc||{}; if(window.MF_CCPB&&MF_CCPB())return false;")
rep("    try{if(window.MF_WKCC)MF_WKCC(window.MF_FL?MF_FL.hOf(eh)","    try{var _pc=pbCcQ(h,sd);if(_pc)L.push(['fire',h.lv===-1?'白兵戦(外の敵)':'白兵戦(トーチカの中の敵)',_pc.why||'同じヘクスのトーチカの中と外(B30.6)',_pc.why?null:'ccpb']);}catch(e){console.log('pbCc',e);}\n    try{if(window.MF_WKCC)MF_WKCC(window.MF_FL?MF_FL.hOf(eh)")
rep("else if(a==='cc')lkCC(h,sd,'inf');","else if(a==='ccpb')lkPbCC(h,sd);else if(a==='cc')lkCC(h,sd,'inf');")
rep("  if(foe.length||fv.length){btToast('敵のヘクスに入りました: 白兵戦'","  if(!foe.length&&!fv.length&&!n.lv&&pbAt(n)){var _pq=pbCcQ(n,M.sd);if(_pq&&!_pq.why){btToast('トーチカの中の敵と白兵戦(B30.6)'+(_av?'　'+_av:''));lkPbCC(n,M.sd);return;}}\n  if(foe.length||fv.length){btToast('敵のヘクスに入りました: 白兵戦'")
# --- 撃破
rep("(isL?rubLw()+kiLw():rubGun()+kiGun())+rfOrd(isL,false)","(isL?rubLw()+kiLw():rubGun()+kiGun())+pbElGun(isL)+(isL?'':pbElMtr())+rfOrd(isL,false)")
rep("h+=(D.th&&D.dr&&!R.dud?rubRow(dcHk(D.th),","h+=pbElDc(R)+(D.th&&D.dr&&!R.dud?rubRow(dcHk(D.th),")
# --- OBA
rep("lv:0};if(!cvHas(h)&&!hzAt(h))return '';var fs=nmSuSide(s.nat),foe=lkOpp(fs),t=","lv:0},_pb=pbOb(x,q,s);if(!cvHas(h)&&!hzAt(h))return _pb;var fs=nmSuSide(s.nat),foe=lkOpp(fs),t=")
rep("o+=cvHex(h,fs,O);return '<div style=\"border-left:3px solid #4a5566;margin-left:8px\">'+o+'</div>';}","o+=cvHex(h,fs,O);return '<div style=\"border-left:3px solid #4a5566;margin-left:8px\">'+o+'</div>'+_pb;}")
rep("if(hv&&!v)return;if(L.indexOf(v)<0)L.push(v);","if(hv&&!v||v===-1)return;if(L.indexOf(v)<0)L.push(v);")
rep("ob:function(h,sd,O){if(h.lv===-1)return MF_PB.ob(h,O);return ","ob:function(h,sd,O){if(h.lv===-1)return O.ob?MF_PB.ob(h,O):O.tem||0;return ")
# --- FT・DC・WP
rep("((f.mfTb&&!crewTgtF)?1:0)+(f.mfWr?1:0)+ftTgtDrm+scenShotDrm(fireShotRange(f),fireShotPh())+fireOvrDrm(f); // 2026-09: シナリオSSR(S28+1/降雪/S27山岳部隊)\n  }","((f.mfTb&&!crewTgtF)?1:0)+(f.mfWr?1:0)+(window.MF_PBFT?MF_PBFT(f):0)+ftTgtDrm+scenShotDrm(fireShotRange(f),fireShotPh())+fireOvrDrm(f); // 2026-09: シナリオSSR(S28+1/降雪/S27山岳部隊)\n  }")
rep("if(see[k]||String(h.bd)===String(F.bd)&&h.col===F.col&&h.row===F.row||!cvAdj(F,h))return;","if(see[k]||(h.lv===-1||F.lv===-1?pbDcNo(F,h,D.way):String(h.bd)===String(F.bd)&&h.col===F.col&&h.row===F.row||!cvAdj(F,h)))return;")
rep("var D=DCG,h=cvDcCand()[i];if(!h)return;D.th=h;","var D=DCG,h=cvDcCand()[i];if(!h)return;D.th=h;if(D.from&&D.from.lv===-1&&pbAt(D.from))D.stem=pbAt(D.from).nca;")
rep(".filter(function(l){return l>=0&&l<=4;})",".filter(function(l){return l===-1?G.pb&&wpCh()&&G.src!=='oba':l>=0&&l<=4;})")
rep("['f','e'].forEach(function(sd){var op=cvOpp(sd),T=wpTem(),","['f','e'].forEach(function(sd){var op=cvOpp(sd),T=l===-1?(pbAt(h)||{ca:0}).ca:wpTem(),")
rep("トーチカの中・下水道は対象にならない(トーチカは直接射撃の CH だけ、B30.34)。</div>'","トーチカの中・下水道は対象にならない(トーチカは直接射撃の CH だけ、B30.34)。</div>'+(pbAt(WPG.h)&&pbEnts(WPG.h).length&&WPG.src!=='oba'?it('トーチカの中も受ける','直接射撃(か手榴弾)の CH で、撃った部隊が CA の内か隣の時だけ(B30.34)',bt(!WPG.pb,'いいえ',\"mfWp('pb',0)\")+bt(!!WPG.pb,'はい',\"mfWp('pb',1)\")):'')")
# --- 撃った後に全部隊が見える(B30.7)
rep("var all=!n||n===its(e).length;","var all=!n||n===its(e).length||MF_FL.of(e)===-1;")
rep("hk(hp(z))===hk(hp(e));}))return;hit(e,hp(e),sd,{fire:1});return;}","hk(hp(z))===hk(hp(e));})&&MF_FL.of(e)!==-1)return;hit(e,hp(e),sd,{fire:1});return;}")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.632"','APP_VERSION="ASLFULL-v0.633"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
