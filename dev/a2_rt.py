# v593 追加(12-25 ダルマ「スタートのカウンターはsk3もこれ？」→実施): 行軍の道すじを SK3(v527・v343・v453)と同じ表示に
import re
SK=open('/home/claude/mk70dog/aslsk_3-exp1/index.html',encoding='utf-8').read()
def fnsrc(n):
    i=SK.index('function '+n+'('); d=0; j=SK.index('{',i); k=j
    q=None
    while True:
        c=SK[k]
        if q:
            if c=='\\': k+=1
            elif c==q: q=None
        elif c in '\'"': q=c
        elif SK[k:k+2]=='/*': k=SK.index('*/',k)+1
        elif c=='{': d+=1
        elif c=='}':
            d-=1
            if d==0: return SK[i:k+1]
        k+=1
def apply(rep):
    L=''.join(fnsrc(n)+'\n' for n in ['nmRouteCtrSrc','nmRouteCtrSVG','nmRtPerson','nmRtEndSVG','nmRtPill','nmRtStartSVG','nmRtStySVG']).replace("var cxs=btVcImg(","var cxs=typeof btVcImg==='function'&&btVcImg(").replace('data:image/png;base64,','data:image/webp;base64,')
    L=L.replace("function nmRouteCtrSrc(){","/* 行軍の道すじ(SK3 v1901 と同じ): 起点=0、途中=番号と MF、行き先=カウンター(なければピン)。地図の部隊を動かしている間の行き先はその部隊のカウンター */\nfunction nmRtLive(){try{var M=MF_MVA();return !!(M&&M.live!==0&&S_LOS.routeMode);}catch(e){return false;}}\nfunction nmRouteCtrSrc(){",1)
    rep("function losMoveRouteOverlaySVG(dispLayout){",L+"function losMoveRouteOverlaySVG(dispLayout){")
    a="""      h+='<g transform="rotate('+(-S_LOS.viewRot)+' '+d.x+' '+d.y+')">';
      h+='<image href="data:image/webp;base64,'+startImg+'" x="'+(d.x-siw/2)+'" y="'+(d.y-sih/2)+'" width="'+siw+'" height="'+sih+'" preserveAspectRatio="xMidYMid meet"/>';
      h+=ASLFULL_MFBADGE(d.x-siw/2,d.y+sih/2,'START');
      h+='</g>';
"""
    rep(a,"      h+=nmRtStartSVG('zero',d,null);\n")
    rep("    if(!beyond){\n      var routeImg=","    var nmSty=(!cell.vcaChange&&idx<rt.hexes.length-1)?'step':'',nmSrcR=null;try{nmSrcR=nmRouteCtrSrc();}catch(e){}\n    if(!beyond&&nmSty){h+=nmRtStySVG(nmSty,d,cell,idx,rt,dispLayout,inCX,(S_LOS.mfEntityType==='vehicle')?'MP':'MF');}\n    else if(!beyond){\n      var routeImg=")
    rep("      if(!cell.vcaChange){\n      h+='<g transform=","      if(cell.vcaChange||nmRtLive()){}\n      else if(nmSrcR)h+=nmRouteCtrSVG(nmSrcR,d,{cx:inCX,last:idx===rt.hexes.length-1});\n      else if(S_LOS.mfEntityType!=='vehicle')h+=nmRtEndSVG('pin',d,inCX);\n      else{\n      h+='<g transform=")
    rep("var mfLines=nextTurn?[]:(inCX?['CX',valueLbl]:[valueLbl]);","var mfLines=(nextTurn||(nmSty&&!beyond))?[]:(inCX?['CX',valueLbl]:[valueLbl]);")
    rep("var mfRowY=d.y+rih/2-mfMargin-mfTotalH;\n    for(","var mfRowY=d.y+rih/2-mfMargin-mfTotalH;\n    if(nmSrcR||nmRtLive())mfRowY=d.y+rih/2+1; /* カウンターの数値を隠さない */\n    for(")
