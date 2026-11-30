import json,re
sk=json.load(open('/tmp/a1/sk_src.json'))
raw=json.load(open('/tmp/a1/port_src.json'))
inc=json.load(open('/tmp/a1/inc.json'))
stubs=json.load(open('/tmp/a1/stub.json'))
skt=open('/home/claude/sk3new/index.html',encoding='utf-8').read().split('\n')
def line(n):return skt[n-1]
G=[]
def decl(n,txt=None):
    G.append(txt)
for ln in [29061,30007,30087,30171,34922,57652,2738,37727,46349,46342,41175,44408,39969,37782,46401,36826,39255,42932,37303,37342,38481,39647,40147,39747,40096,39722,38079,39872,39941,48934,2686]:
    l=line(ln)
    m=re.match(r'\s*(var [^;]*;)',l)
    # take whole first statement up to ';' at depth 0 for object literals
    st=l.strip()
    if st.startswith('var NM_LTMTR'):st='var NM_LTMTR=true;'
    G.append(st if ln not in (2738,) else 'var NM_CTR_BLOB={};')
# NM_CTR_DEF full line may be long multi; get it fully
i=38489-1;buf=skt[i]
while buf.count('{')>buf.count('}') or not buf.rstrip().endswith(';'):
    i+=1;buf+='\n'+skt[i]
G.append(buf.strip())
G.append('var NM_LTMTR=true;')
G.append('var BT=(typeof BT!=="undefined"&&BT)||{stacks:[],suAt:{}};')
G.append('var ORD_OFFICIAL_NAME={};')
G.append('var BT_TOAST_T=null;function btToastAvoid(){}var BT_HEXR=null;var NM_TVHQ=0;window.NM_FZF=window.NM_FZF||1;window.NM_PLBN_SMP=window.NM_PLBN_SMP||3;')
G.append(open('/tmp/a1/nmmi.js').read())
stubsrc={
 'btToast':None,
 'btActive':"function btActive(){return false;}",
 'btCfg':"function btCfg(){return null;}",
 'btBldgs':"function btBldgs(){return [];}",
 'btObItems':"function btObItems(){return [];}",
 'btSetupSides':"function btSetupSides(){return [];}",
 'btNat':"function btNat(x){return x;}",
 'btOpp':"function btOpp(x){return x==='GER'?'SOV':'GER';}",
 'btSqEq':"function btSqEq(){return 0;}",
 'nmDcNatNow':"function nmDcNatNow(){try{return (NM_SU&&NM_SU.nat)||null;}catch(e){return null;}}",
 'nmMasterOn':"function nmMasterOn(){return false;}",
 'nmGsBtnOn':"function nmGsBtnOn(){return false;}",
 'nmsRole':"function nmsRole(){return null;}",
 'nmTurnRoleOf':"function nmTurnRoleOf(){return null;}",
 'nmLwMgList':"function nmLwMgList(){return [];}",
 'nmLwList':None,
 'btSuPlaceAt':"function btSuPlaceAt(){}",
 'nmAsKick':"function nmAsKick(){}",
 'nmSvHTML':"function nmSvHTML(){return '';}",
 'nmTurnRoleTag':"function nmTurnRoleTag(){return '';}",
 'nmScenView':"function nmScenView(){try{mfOld('scen');}catch(e){}}",
 'nmTvOpen':"function nmTvOpen(){try{mfOld('ref');}catch(e){}}",
}
S=[]
stubs=[x for x in stubs if x not in ('nmPlBnSmp','nmCCFp')]
for n in stubs+['btSuPlaceAt','nmAsKick','nmSvHTML','nmTurnRoleTag','nmScenView','nmTvOpen']:
    if n in stubsrc and stubsrc[n]: S.append(stubsrc[n])
    elif n in stubsrc: continue
    else: S.append('function %s(){return null;}'%n)
F=[]
for n in inc+['losHexAtClient','nmSdNatShort','btDist','btToast','nmPlBnSmp','nmCCFp']:
    src=raw.get(n) or sk[n]['f']
    F.append(src)
W=[line(40207),'\n'.join(skt[42256:42260])]
ad=r'''
/* 絵: SK3 の VASL_CTR_*('u:国|部隊名'・'u:SW|SWのid'・車両/砲の id)をフル版の ASLFULL_VASL_* で引く */
(function(){
  function V(){return window.ASLFULL_VASL_CNT||null;}
  function swRow(id){try{return SWT.filter(function(w){return w.id===id;})[0]||null;}catch(e){return null;}}
  function src(id){id=String(id||'');var d=V();if(!d)return null;
    if(id.indexOf('u:SW|')===0){var sid=id.slice(5),m=/^dc_(\w+)$/.exec(sid);var dir={ge:'GER',ru:'SOV',am:'USA',br:'GBR',it:'ITA',fr:'FFR'};if(m){var r0=d.sw&&d.sw[dir[m[1]]||'GER'];return r0&&r0.DC&&d.imgs[r0.DC]||null;}
      var w=swRow(sid),nat=w&&(Array.isArray(w.nat)?w.nat[0]:w.nat),nm=w&&/^([A-Za-z]+)/.exec(String(w.lbl||''));if(nat&&nm&&d.sw&&d.sw[nat]){var r=d.sw[nat][nm[1].toUpperCase()];if(r&&d.imgs[r])return d.imgs[r];}
      try{return (typeof vSrc==='function')?vSrc('sw',sid,nat,w&&w.lbl):null;}catch(e){return null;}}
    if(id.indexOf('u:')===0){var p=id.slice(2).split('|'),mm=d.map&&d.map[p[0]+'|'+p[1]];return (mm&&mm[0]&&d.imgs[mm[0]])||null;}
    var L=[window.ASLFULL_VASL_CTR,window.ASLFULL_VASL_TAB,d].filter(function(x){return x&&x.map;});for(var i=0;i<L.length;i++){var q=L[i].map[id];if(q){var rr=Array.isArray(q)?q[0]:q;for(var j=0;j<L.length;j++)if(L[j].imgs&&L[j].imgs[rr])return L[j].imgs[rr];}}return null;}
  window.VASL_CTR_MAP=new Proxy({},{get:function(t,k){return typeof k==='string'&&src(k)?k:undefined;},has:function(t,k){return !!src(k);}});
  window.VASL_CTR_IMG=new Proxy({},{get:function(t,k){return typeof k==='string'?src(k):undefined;}});
  window.VASL_CTR_DIM=new Proxy({},{get:function(t,k){return [48,48];}});
})();
'''
out='<script id="nmSuPort">\n/* A-1(2026-11-30): SK3(aslsk_3-exp1 v1751・ed42dbe)の「部隊の準備」(nmSu*・nmGe*・nmGrp* など)と対戦のヘクスの網(btBuildGraph など)をそのまま移した。\n   フル版に無い関数だけ。SK3 の対戦・同期・ほかの画面につながる所は下の「代わり」で止めている。 */\n'
out+='\n'.join(G)+'\n'+ad+'\n/* ---- 代わり ---- */\n'+'\n'.join('if(typeof %s==="undefined")window.%s=%s;'%(re.match(r'function (\w+)',x).group(1),re.match(r'function (\w+)',x).group(1),x) for x in S)
out+='\n/* ---- SK3 の関数 ---- */\n'+'\n'.join(F)+'\n/* ---- SK3 の包み ---- */\n'+'\n'.join(W)+'\n</script>\n'
open('/tmp/a1/port.html','w').write(out)
print(len(out))
