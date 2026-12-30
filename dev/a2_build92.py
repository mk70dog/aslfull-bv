import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('hi_glue.js')+"function ccDraw(){var G=CCG;")
# --- TH の後
rep("if(window.MF_MGCH)MF_MGCH(isL);\n","if(window.MF_MGCH)MF_MGCH(isL);if(window.MF_HISUB)MF_HISUB(isL);\n")
rep("function judge2(w){","""window.MF_J2=function(w){judge2(w);};
/* 命中した場所を決め直して、面と AF を読み直す(e = 目標の車両、なければ今の目標) */
window.MF_HILOC=function(isL,loc,e){var G=isL?S.latw:S.gun,f=null;if(!IJ.faceMan){var FN=faceNow()||{};if(FN.same)f=G.rd<=2?'rear':G.rd<=4?'side':'front';else if(e&&e.facing!=null){var a=hexOfPx(S_LOS.pxA),b=hexOfPx(S_LOS.pxB);try{f=aspectOf(b,a,(loc==='turret'&&e.tca!=null?e.tca:e.facing)*60+(losBoardRotById(e.boardId)||0)-60);}catch(x){}}if(!f)f=FN[loc]||'front';}else f=IJ.faceMan;
  quiet(function(){withTab(isL?'latw':IJ.sh.k==='gun'?'gun':'afv',function(){G.tgtVehFacing=f;try{if(isL)LATW_PAGE();else GUN_PAGE();}catch(x){}});});};
window.MF_HITV=function(isL,id){quiet(function(){withTab(isL?'latw':IJ.sh.k==='gun'?'gun':'afv',function(){var G=isL?S.latw:S.gun,t=G.th_result;if(isL)LATWselTgtVeh(id);else GselTgtVeh(id);G.th_result=t;try{if(isL)LATW_PAGE();else GUN_PAGE();}catch(x){}});});};
function judge2(w){""")
rep("window.mfIjDie2=function(w,c,v){var isL","window.mfIjDie2=function(w,c,v){if(w==='th'&&window.MF_HIBK)MF_HIBK();if(w==='ift')IJ.mh=null;var isL")
rep("window.mfIjRoll2=function(w){var isL=IJ.sh&&IJ.sh.k==='latw',G=isL?S.latw:S.gun,","window.mfIjRoll2=function(w){var isL=IJ.sh&&IJ.sh.k==='latw',G=isL?S.latw:S.gun;if(w==='th'&&G.th_result&&G.th_result.subP){mfHiSub(0);return;}if(w==='th'&&window.MF_HIBK)MF_HIBK();if(w==='ift')IJ.mh=null;var ")
rep("(th.fizzle?'不発':th.hit?'命中'","(th.subP?'追加の dr を振る':th.fizzle?'不発':th.hit?'命中'")
rep("+((th.hit&&tv)?'　赤(色付き) '+G.rd+(G.rd<G.wd?' < ':' ≥ ')+'白 '+G.wd+' → '+loc+'(C3.9)':'')","+(th.subDr?'・追加の dr '+th.subDr:'')+((th.hit&&tv)?(th.locOv?'　→ '+loc:'　赤(色付き) '+G.rd+(G.rd<G.wd?' < ':' ≥ ')+'白 '+G.wd+' → '+loc+'(C3.9)'):'')")
rep("  R+=diceRows('th')+(window.MF_MGROW?MF_MGROW():'');\n","  R+=diceRows('th')+(window.MF_HIROW?MF_HIROW():'')+(window.MF_MGROW?MF_MGROW():'');\n")
rep("    R+=diceRows('ift');}\n  else if(th&&th.hit&&smk)","    R+=diceRows('ift')+(window.MF_HIROW2?MF_HIROW2():'');}\n  else if(th&&th.hit&&smk)")
rep("th&&th.hit&&!smk?'② を振る':'① 命中を振る')","th&&th.hit&&!smk?'② を振る':th&&th.subP?'追加の dr を振る':'① 命中を振る')")
# --- 2 つ目の命中・ほかの車両の結果を、その車両に入れる
rep("function tkPutRow(){var lw=isLw(),G=lw?S.latw:S.gun,ir=G.ift_result;if(!ir||!ir.afv||!(lw?G.tgtType==='vehicle':G.tgtType==='ve'))return '';var g=wlTg(),V=g&&g.e&&g.e.veh&&g.e.veh===(lw?G.tgtVehId:G.tgtVehId)?g.e:null,","function tkPutRow(){var lw=isLw(),G=lw?S.latw:S.gun,ir=G.ift_result;if(!ir||!ir.afv||!(lw?G.tgtType==='vehicle':G.tgtType==='ve'))return '';var g=wlTg(),V=g&&g.e&&g.e.veh&&g.e.veh===(lw?G.tgtVehId:G.tgtVehId)?g.e:null,ov=(G.th_result||{}).ovId;if(ov)V=rdAll().filter(function(x){return x.veh&&rdId(x)===ov;})[0]||null;var ")
# --- 一部だけ装甲
rep("function hitHull(){ var st=isLatw()?S.latw:S.gun; return !(st.rd&&st.wd&&st.rd<st.wd); }","function hitHull(){ var st=isLatw()?S.latw:S.gun; return !(st.rd&&st.wd&&(window.MF_HDL?MF_HDL(st):st.rd<st.wd)); }")
rep("if(v.hullUnarmored&&hitHull())return v; return null; }","if(v.hullUnarmored&&hitHull())return v; if(window.MF_PART&&MF_PART(v,isLatw()?S.latw:S.gun))return v; return null; }")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.626"','APP_VERSION="ASLFULL-v0.627"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
