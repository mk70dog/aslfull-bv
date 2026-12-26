  /* v608(sample-ui73): 火を Location(階)ごとに。地上は今までどおり fireHexes(1 Flame・2 Blaze・3 Blaze が全部の階)、上の階は S_LOS.fireUp['k:階']={s,t}、
     炎上する残骸(B25.14)は地形の Blaze ではないので S_LOS.fireWk[k]={n,t,bp}(bp=Bypass だった)。 */
  function fup(){ return S_LOS.fireUp||(S_LOS.fireUp={}); }
  function bk(k){ var p=k.split(':'); return {bd:p[0],c:+p[1],r:+p[2]}; }
  function fstat(k,lv){ var g=(S_LOS.fireHexes||{})[k]||0; if(!lv)return Math.min(2,g); if(g===3)return 2; var u=(S_LOS.fireUp||{})[k+':'+lv]; return u?u.s:0; }
  function fnew(k,lv,s){ if(!lv||(S_LOS.fireHexes||{})[k]===3)return isNew(k,s); var u=fup()[k+':'+lv], t=stamp(); return !!(u&&u.s===s&&t!=null&&u.t===t); }
  function fexp(k){ if(fset()[k]!==3)return; var b=bk(k), t=((S_LOS.fireStamp||{})[k]||{}).t; for(var i=1;i<=upperFloors(b.bd,b.c,b.r);i++)fup()[k+':'+i]={s:2,t:t==null?null:t}; fset()[k]=2; }
  window.ASLFULL_FIRE_ST=fstat;
  window.ASLFULL_FIRE_NEW=fnew;
  window.ASLFULL_FIRE_PUT=function(k,lv,s){ var fs=fset(); lv=+lv||0; s=+s||0; fexp(k);
    if(!lv){ var o=fs[k]||0; if(s)fs[k]=s; else delete fs[k]; stampSet(k,o,s); if(s>=2){ delete (S_LOS.wreckHexes||{})[k]; delete (S_LOS.fireWk||{})[k]; } } /* D10.41: 地形の Blaze の中の残骸は取り除く */
    else { if(!s)delete fup()[k+':'+lv]; else { var u=fup()[k+':'+lv]; if(!u||u.s!==s)fup()[k+':'+lv]={s:s,t:stamp()}; } } };
  window.ASLFULL_FIRE_WK=function(k){ var w=(S_LOS.fireWk||{})[k]; return w?Math.min(w.n,(S_LOS.wreckHexes||{})[k]||0):0; };
  window.MF_WKB=function(k){ if(fstat(k,0)===2){ delete S_LOS.wreckHexes[k]; return; } if(!S_LOS.fireWk)S_LOS.fireWk={}; var n=ASLFULL_FIRE_WK(k); S_LOS.fireWk[k]={n:n+1,t:stamp()}; }; /* 呼ぶ前に残骸を 1 つ足しておく */
  /* 森の道路(延焼の数 8): 森のヘクスに道路の絵がある */
  var WRC={};
  function woodsRoad(bd,c,r,nm){ if(nm!=='Woods'&&!/Road/.test(nm||''))return null; var k=key(bd,c,r); if(WRC[k]===undefined){ var n=0,w=0,rd=0,p=losHexCenterPx(c,r);
      try{ for(var x=Math.floor(p.x-LOS_GEO_HEX_W*2/3);x<=p.x+LOS_GEO_HEX_W*2/3;x+=2)for(var y=Math.floor(p.y-LOS_GEO_HEX_H/2);y<=p.y+LOS_GEO_HEX_H/2;y+=2){ var q=losPixelToHexColRow(x,y); if(!q||q.col!==c||q.row!==r)continue; var t=losTerrainInfoAt(bd,x,y); if(!t)continue; n++; if(t.name==='Woods')w++; else if(losIsRoadTerrainName(t.name))rd++; } }catch(e){}
      if(!n)return null; WRC[k]=rd/n>=0.04&&w/n>=0.15; } return WRC[k]?{n:8,i:1,j:'森の道路'}:null; }
  /* 延焼の候補(AFPh の終わり、B25.6)。1 つの Location は、いちばん燃え移りやすい 1 回だけ。gust=Gusts の風下の角度(B25.651) */
  window.ASLFULL_FIRE_SPREAD=function(gust){
    var fs=fset(), out={}, ecd=ecDrm(), wf=windForce(), wa=windAngle(), snow=!!(window.ASLFULL_SNOW_ON&&window.ASLFULL_SNOW_ON()), sgn=function(v){ return (v>=0?'+':'')+v; };
    var score=function(x){ return x.no?99:(x.auto?-99:x.need); };
    function put(b,lv,tg,src,z){ var tk=key(b.bd,b.c,b.r)+'|'+lv, rec={id:tk,hex:hexNm(b.bd,b.c,b.r)+(lv?' '+lv+T2('階'):''),bd:b.bd,col:b.c,row:b.r,lv:lv,terr:tg.burn.j,num:tg.burn.n,need:tg.burn.n-z.tot,drm:z.drm,from:hexNm(src.b.bd,src.b.c,src.b.r)+(src.wk?' '+T2('の残骸'):src.lv?' '+src.lv+T2('階'):''),att:z.att,auto:z.auto||null,no:z.no||null,vert:!!z.vert,wk:!!src.wk};
      if(!out[tk]||score(rec)<score(out[tk]))out[tk]=rec; }
    function ecOf(tg,z){ if(tg.burn.b){ z.drm.push(T2('建物・瓦礫へは EC なし')); } else { z.tot+=ecd; z.drm.push('EC '+sgn(ecd)); } if(tg.burn.f){ z.tot-=1; z.drm.push(T2('要塞化建物 −1')); } }
    function from(k,lv){ var b=bk(k), src=hexTerr(b.bd,b.c,b.r); if(!src)return; var S0={b:b,lv:lv}, bl=src.burn&&src.burn.b&&!src.burn.rb;
      /* 同じ建物の上・下の階(EC・風なし) */
      if(bl||lv)[lv-1,lv+1].forEach(function(v){ if(v<0||v>upperFloors(b.bd,b.c,b.r)||fstat(k,v)||!src.burn)return; var z={tot:v>lv?1:-1,drm:[T2('建物の中：EC・風なし'),T2(v>lv?'高い所へ +1':'低い所へ −1')],att:true,vert:true}; if(src.burn.f){ z.tot-=1; z.drm.push(T2('要塞化建物 −1')); } put(b,v,src,S0,z); });
      /* 隣: 地上は地上へ、上の階は隣の建物の同じ階へ(斜めには広がらない) */
      neighbors(b.bd,b.c,b.r).forEach(function(n){ var nb={bd:String(n.bd),c:n.col,r:n.row}, nk=key(nb.bd,nb.c,nb.r); if(lv&&upperFloors(nb.bd,nb.c,nb.r)<lv)return; if(fstat(nk,lv))return;
        var tg=hexTerr(nb.bd,nb.c,nb.r); if(!tg||!tg.burn||lv&&!tg.burn.b)return; var z={tot:0,drm:[],att:attached(b.bd,src,tg,b.c,b.r,nb.c,nb.r,n.x)};
        var ang=Math.atan2(tg.g.y-src.g.y,tg.g.x-src.g.x)*180/Math.PI; ecOf(tg,z);
        var inB=z.att&&src.burn&&(src.burn.rb&&tg.burn.rb||bl&&tg.burn.b&&!tg.burn.rb); /* 建物の中・隣り合う瓦礫(B24.6)は風なし */
        if(wa!=null&&!inB&&(wf==='mild'||wf==='heavy')){ var df=angDiff(ang,wa);
          if(wf==='mild'){ var wd=df<=30?2:(df<=90?1:(df<=150?0:-1)); z.tot+=wd; z.drm.push(T2('風')+' '+sgn(wd)); }
          else { if(df<=90)z.auto=T2('Heavy Winds の風下：自動で Flame'); else z.no=T2('Heavy Winds の風上：延焼しない'); } }
        if(tg.elev!=null&&src.elev!=null&&tg.elev!==src.elev){ var ed=tg.elev>src.elev?1:-1; z.tot+=ed; z.drm.push(T2(ed>0?'高い所へ +1':'低い所へ −1')); }
        if(!z.att){ z.tot-=2; z.drm.push(T2('つながっていない −2')); }
        if(snow&&!z.att)z.no=T2('雪：つながっていないので延焼しない(E3.721)');
        if(gust!=null&&angDiff(ang,gust)<=30){ z.no=null; z.auto=T2('Gusts の風下：自動で Flame(B25.651)'); }
        if(n.x)z.drm.push(T2('盤面をまたぐ隣接')); put(nb,lv,tg,S0,z); }); }
    Object.keys(fs).forEach(function(k){ if(fs[k]>=2&&!isNew(k,2)){ from(k,0); if(fs[k]===3){ var b=bk(k); for(var i=1;i<=upperFloors(b.bd,b.c,b.r);i++)from(k,i); } } }); /* 現れたプレイヤーターンは延焼しない(B25.6) */
    Object.keys(fup()).forEach(function(q){ var p=q.split(':'), k=p.slice(0,3).join(':'), lv=+p[3]; if(fs[k]!==3&&fstat(k,lv)===2&&!fnew(k,lv,2))from(k,lv); });
    /* 炎上する残骸 → 同じ Location の地形へだけ(B25.14) */
    Object.keys(S_LOS.fireWk||{}).forEach(function(k){ var w=S_LOS.fireWk[k], t=stamp(); if(!ASLFULL_FIRE_WK(k)||w.t!=null&&w.t===t||fstat(k,0))return; var b=bk(k), tg=hexTerr(b.bd,b.c,b.r); if(!tg||!tg.burn)return; var z={tot:0,drm:[],att:!w.bp}; ecOf(tg,z);
      if(w.bp){ z.tot-=2; z.drm.push(T2('残骸は Bypass −2')); } if(wf==='heavy')z.auto=T2('Heavy Winds：自動で Flame(B25.63)'); if(gust!=null)z.auto=T2('Gusts：自動で Flame(B25.651)'); put(b,0,tg,{b:b,lv:0,wk:1},z); });
    return Object.keys(out).map(function(k){return out[k];}).sort(function(a,b){ return score(a)-score(b); });
  };
  /* Gusts で 2 ヘクス先へ(B25.651): 候補の Blaze ごとに {from,k2}。炎上する残骸は 1 ヘクス先まで */
  window.ASLFULL_FIRE_TWO=function(ang){ var o=[], fs=fset();
    function dw(b){ var a=losColRowToGlobalCanonPrecise(b.bd,b.c,b.r), m=31, z=null; neighbors(b.bd,b.c,b.r).forEach(function(n){ var p=losColRowToGlobalCanonPrecise(n.bd,n.col,n.row), d=angDiff(Math.atan2(p.y-a.y,p.x-a.x)*180/Math.PI,ang); if(d<m){ m=d; z={bd:String(n.bd),c:n.col,r:n.row}; } }); return z; }
    function add(k,lv,n,wk){ var b=bk(k), q=b; for(var i=0;i<n&&q;i++)q=dw(q); if(!q)return; var k2=key(q.bd,q.c,q.r), t=hexTerr(q.bd,q.c,q.r); if(!t||!t.burn||fstat(k2,0))return; o.push({k:k,lv:lv,wk:wk,from:hexNm(b.bd,b.c,b.r)+(wk?' '+T2('の残骸'):lv?' '+lv+T2('階'):''),k2:k2,hex:hexNm(q.bd,q.c,q.r)}); }
    Object.keys(fs).forEach(function(k){ if(fs[k]>=2&&!isNew(k,2))add(k,0,2); });
    Object.keys(fup()).forEach(function(q){ var p=q.split(':'), k=p.slice(0,3).join(':'); if(fstat(k,+p[3])===2&&!fnew(k,+p[3],2))add(k,+p[3],2); });
    Object.keys(S_LOS.fireWk||{}).forEach(function(k){ var w=S_LOS.fireWk[k]; if(ASLFULL_FIRE_WK(k)&&!(w.t!=null&&w.t===stamp()))add(k,0,1,1); });
    return o; };
  /* 建物の中の Blaze の Location(B25.66) */
  window.ASLFULL_FIRE_BLD=function(){ var o=[], fs=fset(); Object.keys(fs).forEach(function(k){ if(fs[k]>=2)o.push([k,0]); if(fs[k]===3){ var b=bk(k); for(var i=1;i<=upperFloors(b.bd,b.c,b.r);i++)o.push([k,i]); } }); Object.keys(fup()).forEach(function(q){ var p=q.split(':'), k=p.slice(0,3).join(':'); if(fs[k]!==3&&fup()[q].s===2)o.push([k,+p[3]]); });
    return o.filter(function(x){ var b=bk(x[0]), t=hexTerr(b.bd,b.c,b.r), R=(S_LOS.rubHex||{})[x[0]]; return t&&t.burn&&t.burn.b&&!t.burn.rb&&!(R&&R.lv===x[1]); }).map(function(x){ var b=bk(x[0]); return {k:x[0],lv:x[1],hex:hexNm(b.bd,b.c,b.r)+(x[1]?' '+x[1]+T2('階'):'')}; }); };
  /* Flame → Blaze(B25.151) */
  window.ASLFULL_FIRE_FLAMES=function(){
    var fs=fset(), ecd=ecDrm(), L=[];
    function one(k,lv){ var c=bk(k), t=hexTerr(c.bd,c.c,c.r); if(!t)return;
      var b=t.burn, num=b?b.n:null, drm=(b&&!b.b)?ecd:0; if(b&&b.f)drm-=1;
      L.push({id:k+'|'+lv,hex:hexNm(c.bd,c.c,c.r)+(lv?' '+lv+T2('階'):''),k:k,lv:lv,terr:b?b.j:(t.name||'?'),num:num,drm:drm,blaze:num!=null?num-drm:null,out:2-drm,pin:fnew(k,lv,1)}); }
    Object.keys(fs).forEach(function(k){ if(fs[k]===1)one(k,0); });
    Object.keys(fup()).forEach(function(q){ var p=q.split(':'); if(fup()[q].s===1&&fs[p.slice(0,3).join(':')]!==3)one(p.slice(0,3).join(':'),+p[3]); });
    return L;
  };
  /* LOS: Blaze の煙を判定のときだけ足す(B25.2)。地形の Blaze +3・炎上する残骸 +2、火のある階から 4 レベル(Mild Breeze では 2)、Heavy Winds ではなし。P=[{n:修正,h:高さの上,lo:下}] */
  function blazeSmoke(){
    var wf=windForce(); if(wf==='heavy')return null; var H=wf==='mild'?2:4, add={}, any=0, fs=S_LOS.fireHexes||{};
    function ad(k,n,lv){ var c=bk(k), bi=-1; for(var i=0;i<S_LOS.boards.length;i++)if(String(S_LOS.boards[i].id)===c.bd){bi=i;break;} if(bi<0)return; any=1;
      var q=bi+':'+k; if(!add[q])add[q]={level:0,boardId:c.bd,col:c.c,row:c.r,blaze:true,P:[]}; add[q].P.push({n:n,h:lv+H,lo:lv}); add[q].level=Math.max(add[q].level,n); }
    Object.keys(fs).forEach(function(k){ if(fs[k]>=2)ad(k,3,0); if(fs[k]===3){ var c=bk(k), m=upperFloors(c.bd,c.c,c.r); if(m)ad(k,3,m); } });
    Object.keys(S_LOS.fireUp||{}).forEach(function(q){ var p=q.split(':'), k=p.slice(0,3).join(':'); if(S_LOS.fireUp[q].s===2&&fs[k]!==3)ad(k,3,+p[3]); });
    Object.keys(S_LOS.fireWk||{}).forEach(function(k){ if(ASLFULL_FIRE_WK(k))ad(k,2,0); });
    return any?add:null;
  }
  if(typeof window.losCheckLOSGlobal==='function'){
    var oC=window.losCheckLOSGlobal;
    window.losCheckLOSGlobal=function(){
      var add=null; try{ add=blazeSmoke(); }catch(e){}
      if(!add)return oC.apply(this,arguments);
      var saved=S_LOS.smoke, m={}; Object.keys(saved||{}).forEach(function(k){ m[k]=saved[k]; });
      Object.keys(add).forEach(function(k){ var o=m[k]; m[k]=o&&o.level?Object.assign({},add[k],{level:Math.min(3,o.level+add[k].level),P:(o.P||[{n:o.level,h:2,lo:0}]).concat(add[k].P)}):add[k]; });
      S_LOS.smoke=m;
      try{ return oC.apply(this,arguments); } finally { S_LOS.smoke=saved; }
    };
  }
