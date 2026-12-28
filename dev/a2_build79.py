import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ib_glue.js')+"function ccDraw(){var G=CCG;")
# 経路
rep("roadSideType=null;} /* v612: D2.33 */","roadSideType=null;} /* v612: D2.33 */\n      if(!isVeh&&last&&last.ib&&window.MF_IB){var _ie=MF_IB.step(last,rtBoardId,col,row);if(_ie){S_LOS.routeError=_ie;try{btToast(_ie);}catch(e){}return false;}roadSideType=null;} /* v614: A4.3 */")
rep("console.log('rf bpSync',e);}if(!M.veh&&window.MF_FL)","console.log('rf bpSync',e);}if(!M.veh&&window.MF_IB)try{MF_IB.sync(M,L);}catch(e){console.log('rf ibSync',e);}if(!M.veh&&window.MF_FL)")
rep("pts.push(_bq.x+','+_bq.y);}else if(!cell.vcaChange)","pts.push(_bq.x+','+_bq.y);}else if(cell.ib&&window.MF_IB)MF_IB.pts(cell).forEach(function(q){q=losCanonicalToDisplay(q.x,q.y,dispLayout);pts.push(q.x+','+q.y);});else if(!cell.vcaChange)")
# 小窓
rep("  if(window.MF_PW)try{ext=MF_PW.bar(M,rh,B)+ext;}catch(e){console.log('pwBar',e);}","  if(window.MF_PW)try{ext=MF_PW.bar(M,rh,B)+ext;}catch(e){console.log('pwBar',e);}\n  if(window.MF_IB)try{ext=MF_IB.bar(M,rh,B)+ext;}catch(e){console.log('rf ibBar',e);}")
# LOS・TEM
rep("return e&&rdHere(e,k)&&!e.off;}),V=A.filter(bpOf);","return e&&rdHere(e,k)&&!e.off;}),zz=w==='B'&&(function(){var a=hexOfPx(S_LOS.pxA);return !(a&&rdHere(a.bd?{boardId:a.bd,col:a.col,row:a.row}:a,k));})(),V=A.filter(function(e){return bpOf(e)||zz&&ibOf(e);}),mvE=null;try{mvE=MF_MVA();}catch(x){}if(mvE&&V.indexOf(mvE.eh)>0)V=[mvE.eh].concat(V.filter(function(e){return e!==mvE.eh;}));")
rep("o:A.some(function(e){return !bpOf(e)&&!e.rd;})}:null;}","o:A.some(function(e){return !bpOf(e)&&!(zz&&ibOf(e))&&!e.rd;})}:null;}")
rep("if(w==='B'&&IJ.open&&IJ.gtt==='ve'){","if(w==='B'&&ibOf(V)&&rfMovI({h:{bd:String(H.h.boardId),col:H.h.col,row:H.h.row},sd:rdSd(V)}))return V;if(w==='B'&&IJ.open&&IJ.gtt==='ve'){")
rep("var p=V?bpPx(V,bpOf(V)):bpC(H.h);","var p=V?(bpOf(V)?bpPx(V,bpOf(V)):ibPx(V)):bpC(H.h);")
rep("if(ia&&ib&&rdHere(ia,ib)&&!same)return;z=","if(ia&&ib&&rdHere(ia,ib)&&!same)return;if(BPB&&ibOf(BPB)&&ibPick(BPB).i==='c'){if(!R.blocked&&!ibCross(BPB,{x:ax,y:ay},{x:bx,y:by})){R.blocked=true;R.blockingTerrain='障害物(中心を狙うには、通った辺を越える必要がある、A4.34)';R.blockingHex=ib&&ib.name;R.blockingReason='bypass';}return;}z=")
rep("{d.tem=0;d.temId='open';}if(d&&BPA","{d.tem=0;d.temId='open';}if(d&&BPB&&ibOf(BPB)&&rdHere(BPB,hx(S_LOS.pxB))){var iw=ibWall(BPB,S_LOS.pxA,S_LOS.pxB);d.tem=iw?iw.t:0;d.temId=iw&&iw.t?(iw.w==='Wall'?'wall':'hedge'):'open';}if(d&&BPA")
rep("if(!H.o||ma){if(V)h+=","if(V&&ibOf(V)){h+=ibRow(V);if(!H.o)return;}if(!H.o||ma){if(V)h+=")
rep("bt(!!V,'Bypass 中の車両',","bt(!!V,ibOf(H.V[0])?'Bypass 中の部隊':'Bypass 中の車両',")
rep("'Bypass 中の車両は CAFP、ほかはヘクスの中心で LOS を測る(D2.37)'","ibOf(H.V[0])?'Bypass 中の部隊は通った辺の頂点、ほかはヘクスの中心で LOS を測る(A4.34)':'Bypass 中の車両は CAFP、ほかはヘクスの中心で LOS を測る(D2.37)'")
rep("by===S_LOS.pxB.y)bpOwn(R,ax,ay,bx,by);","by===S_LOS.pxB.y){ibWB(R);bpOwn(R,ax,ay,bx,by);}")
# 既定の FFNAM・FFMO
rep("}catch(e){} /* v611: D9.31 */\n  if(!X.tem","}catch(e){} /* v611: D9.31 */\n  try{var iT=S.fireSub==='dff'&&!F.tgtCrewCE&&!F.tgtIsGun&&!X.haz&&window.MF_IB&&MF_IB.tgt();if(iT){if(X.ffnam==null)F.ffnam=!iT.am;if(X.ffmo==null)F.ffmo=iT.og&&!(F.tem>0);}}catch(e){} /* v614: A4.34 */\n  if(!X.tem")
s,n=re.subn(r'var APP_VERSION="ASLFULL-v0\.613"','var APP_VERSION="ASLFULL-v0.614"',s);assert n==1
open(p,'w',encoding='utf-8').write(s)
