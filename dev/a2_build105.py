import re
p='/home/claude/aslfull-bv/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:130],c); s=s.replace(a,b)
R=lambda f:open('/home/claude/work/a2/'+f,encoding='utf-8').read()
rep("function ccDraw(){var G=CCG;",R('ld_glue.js')+"function ccDraw(){var G=CCG;")
# --- 車両と橋の下
rep("function of(e){if(!e||e.veh)return 0;","function of(e){if(!e)return 0;if(e.veh)return +e.floor===-1&&e.flK===k3(e)&&br(e)?-1:0;")
rep("function lkVehs(h,sd){if(h.lv)return [];try{return nmAllAt({boardId:h.bd,col:h.col,row:h.row},sd).filter(function(e){return !!e.veh;});}","function lkVehs(h,sd){var _u=h.lv===-1&&brUn(h);if(h.lv&&!_u)return [];try{return nmAllAt({boardId:h.bd,col:h.col,row:h.row},sd).filter(function(e){return !!e.veh&&(_u?MF_FL.of(e)===-1:h.lv==null||MF_FL.of(e)===0);});}")
rep("      var isWheeled=losIsWheeledVehicle(S_LOS.mfVehicleId);\n      var bogRequired=false;","      var _bv=isVeh&&info&&last&&!last.bp&&window.MF_BR&&MF_BR.vstep?MF_BR.vstep(last,{boardId:rtBoardId,col:col,row:row}):null;if(_bv){if(_bv.err){S_LOS.routeError=_bv.err;try{btToast(_bv.err);}catch(e){}return false;}roadSideType=null;if(_bv.un)info=Object.assign({},info,{name:_bv.nm});} /* v640: 橋の下 */\n      var isWheeled=losIsWheeledVehicle(S_LOS.mfVehicleId);\n      var bogRequired=false;")
rep("var _br=info&&window.MF_BR&&!(last&&(last.bp||last.ib))?","var _br=!isVeh&&info&&window.MF_BR&&!(last&&(last.bp||last.ib))?")
rep("if(_br&&_br.un)newElev=-1;","if(_br&&_br.un||_bv&&_bv.un)newElev=-1;")
rep("if(_br&&_br.un)hexes[hexes.length-1].brU=1;","if(_br&&_br.un||_bv&&_bv.un)hexes[hexes.length-1].brU=1;")
rep("var wreckCnt=isVeh?(S_LOS.wreckHexes[rtBoardId+':'+col+':'+row]||0)+(window.MF_VIN?MF_VIN(rtBoardId,col,row):0):0;","var _bU=!!(_bv&&_bv.un),wreckCnt=isVeh?(_bU?0:S_LOS.wreckHexes[rtBoardId+':'+col+':'+row]||0)+(window.MF_VIN?MF_VIN(rtBoardId,col,row,_bU):0):0;")
rep("if(info.name==='Woods'||window.MF_BR&&MF_BR.at(","if(info.name==='Woods'||!_bU&&window.MF_BR&&MF_BR.at(")
rep("&&e!==M.eh&&!e.hip&&!e.off&&!(e.st&&e.st.wk)&&String(e.boardId)===String(bd)&&e.col===col&&e.row===row","&&e!==M.eh&&!e.hip&&!e.off&&!(e.st&&e.st.wk)&&(MF_FL.of(e)===-1)===!!arguments_un&&String(e.boardId)===String(bd)&&e.col===col&&e.row===row")
i=s.index("arguments_un"); j=s.rindex("=function(",0,i); k=s.index("{",j); head=s[j:k]; print(head)
assert head.count(',')==2
s=s[:j]+head[:-1]+",un)"+s[k:i]+"un"+s[i+len("arguments_un"):]
rep("MF_MV={eh:eh,sd:sd,veh:1,orig:","MF_MV={eh:eh,sd:sd,veh:1,fS:window.MF_FL?MF_FL.of(eh):0,orig:")
rep("if(M.veh&&window.MF_BR)try{MF_BR.lane(M,rh);}","if(M.veh&&window.MF_BR)try{if(MF_BR.vsync)MF_BR.vsync(M,rh);MF_BR.lane(M,rh);}")
# --- 残留火力
rep("window.mfResPut=function(b,c,r,v,l){if(l===-1){","window.mfResPut=function(b,c,r,v,l){if(l===-1&&!(window.MF_BR&&MF_BR.un({bd:b,col:c,row:r}))){")
rep(">残留'+(p[3]?MF_FL.nm(p[3]):'')+'<",">残留'+(p[3]==='-1'?'下':p[3]?MF_FL.nm(p[3]):'')+'<")
rep("forEach(function(x){if(S_LOS[x])delete S_LOS[x][k];});if(DCG&&DCG.sq","forEach(function(x){if(S_LOS[x]){delete S_LOS[x][k];delete S_LOS[x][k+':-1'];}});if(DCG&&DCG.sq")
rep("  h+=brMenu(k)+brcMenu(k)+","  h+=brMenu(k)+brVRows(k)+brResRow(k)+brcMenu(k)+")
# --- 隠れた鉄条網
rep("window.ASLFULL_WIRE_AT(rtBoardId,col,row))hexes[hexes.length-1].wire='on';","window.ASLFULL_WIRE_AT(rtBoardId,col,row)&&!(window.MF_FRT&&MF_FRT.hid('wire',{boardId:rtBoardId,col:col,row:row})))hexes[hexes.length-1].wire='on';")
rep("if(wrAt(mnK(a))&&!a.floor&&!a.wire)","if(wrAtV(a)&&!a.floor&&!a.wire)")
rep("function wrLand(e){if(wrAt(mnK(e))&&","function wrLand(e){if(wrAtV(e)&&")
rep("var w=wrAt(mnK(L[i]))&&!rwLv(L[i])&&i<L.length-1;","var w=wrAtV(L[i])&&!rwLv(L[i])&&i<L.length-1;")
rep("wEnd=P.path.length>1&&wrAt(mnK(P.to))&&","wEnd=P.path.length>1&&wrAtV(P.to)&&")
rep("if(wrAt(mnK(eh))&&!rwLv(P.path[at]))st.wire='on'","if(wrAtV(eh)&&!rwLv(P.path[at]))st.wire='on'")
rep("window.MF_WRV=function(V,bd,c,r,id){if(!wrAt(bd+':'+c+':'+r))return V;","window.MF_WRV=function(V,bd,c,r,id){if(!wrAt(bd+':'+c+':'+r)||frHid('wire',{bd:String(bd),col:c,row:r}))return V;")
rep("if(e.st&&e.st.wire&&frHid('wire',e))c+=","if(!MF_FL.of(e)&&frHid('wire',e))c+=")
# --- 道路封鎖
rep("mine:['mineHexes','mineInf','地雷原']};","mine:['mineHexes','mineInf','地雷原'],rb:['rbHexes',null,'道路封鎖']};")
rep("o.frt=f;if(Object.keys(d).length)o.frd=d;return o;}","o.frt=f;if(Object.keys(d).length)o.frd=d;return rbMask(o);}")
rep("if(!op[q]&&frGet(q)!=null)return;if(op[q]&&rc[q]===v)return;","if(!op[q]&&frGet(q)!=null&&(q.indexOf('rb:')||rbMine[q.slice(3)]!=null))return;if(op[q]&&rc[q]===v&&frGet(q)!=null)return;")
rep("function frRecv(m){","function frRecv(m,rbMine){rbMine=rbMine||{};")
rep("nmsApply=function(P){var r=a.apply(this,arguments);try{if(P&&P.map&&P.map.frt){frRecv(P.map);","nmsApply=function(P){var rb=rbOwn(),r=a.apply(this,arguments);try{if(P&&P.map&&P.map.frt){if(rb&&MF_ON.play())Object.keys(rb).forEach(function(k){frO('rbHexes')[k]=rb[k];});frRecv(P.map,rb);")
rep("E=MF_CON.eyes(h,sd),c=MF_CON.conT(h),w=E.go.filter(function(x){return !c||x.r<=16;})[0];","rb=!q.indexOf('rb:'),E=MF_CON.eyes(h,sd),c=!rb&&MF_CON.conT(h),w=E.go.filter(function(x){return !c||x.r<=16;})[0];if(!w&&rb){var s2=rbSides().filter(function(z){return z.a===q.slice(3);})[0],b2=s2&&s2.b&&s2.b.split(':');if(b2)w=MF_CON.eyes({bd:b2[0],col:+b2[1],row:+b2[2],lv:0},sd).go[0];}")
rep("if(window.ASLFULL_RB_CROSS(last.boardId,last.col,last.row,bd,col,row)){ add+=1;","if(window.ASLFULL_RB_CROSS(last.boardId,last.col,last.row,bd,col,row)){ if(!(window.MF_FRT&&MF_FRT.rbh&&MF_FRT.rbh(last,bd,col,row)))add+=1;")
# --- HIP の砲の向き
rep("e.hip=1;e.hipAt=key(e);","e.hip=1;e.hipAt=hkey(e);")
rep("mv=e.hipAt!==key(e);","mv=e.hipAt!==hkey(e);")
rep("{e.hipAt=key(e);ch=1;}","{e.hipAt=hkey(e);ch=1;}")
rep("function cAll(e){if(isU(e))","function hkey(e){return key(e)+(e.gun&&!e.veh?'@'+(+e.facing||0):'');}\nfunction cAll(e){if(isU(e))")
rep(": 動いたので「?」で出しました(A12.32)'",": 動いた(向きを変えた)ので「?」で出しました(A12.32)'")
# --- 進入の記録
rep("function znBlk(e,B){var sd=rdSd(e),","function znBlk(e,B){var sd=e._sd||rdSd(e),")
rep("var k=znBlk(e,B),t='(いま","var rc=null;try{var _c=curScen();rc=znBGet(Object.keys(_c.f).filter(function(x){return nmSuSide(x)===rdSd(e);})[0],q,cur);}catch(x){}var k=znBlk(e,B),t='(いま")
rep("else if(d<=4*n&&znEdge(i))o=","else if(rc&&rc[0]<rc[1])o={s:1,bad:b0+'。T'+(cur-1)+' の記録では '+rc[0]+' / '+rc[1]+' ヘクスしか塞がれていないので、遅れた進入は使えません(A2.5)'};else if(rc&&d<=4*n&&znEdge(i))o={s:3,ok:1,dl:1,bad:'遅れた進入(A2.5): '+n+' ターン遅れ、'+4*n+' ヘクス以内(ここは '+d+' ヘクス)。T'+(cur-1)+' に '+rc[1]+' ヘクスが全部塞がれていた記録があるので入れます'};else if(d<=4*n&&znEdge(i))o=")
rep("(q.ok?'進入の範囲の中です':esc(q.bad))","(q.ok&&!q.dl?'進入の範囲の中です':esc(q.bad))",2)
rep("(q.ok?'進入の範囲の中です。':q.bad+'。')","(q.ok&&!q.dl?'進入の範囲の中です。':q.bad+'。')")
rep("brOL:S_LOS.brOL,fKn:","brOL:S_LOS.brOL,fZb:S_LOS.fZb,fKn:")
rep("'fSt','fRc'];","'fSt','fRc','fZb'];")
rep("/^f(Kn|Op|St|Rc)$/","/^f(Kn|Op|St|Rc|Zb)$/")
s,n=re.subn(r'APP_VERSION="ASLFULL-v0\.639"','APP_VERSION="ASLFULL-v0.640"',s); assert n==1,n
open(p,'w',encoding='utf-8').write(s)
