const ts=require('/home/claude/.npm-global/lib/node_modules/typescript');const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');const re=/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;let m,k=0;const L=[];
while((m=re.exec(html))){const code=m[2];if(code.length<20)continue;k++;const sf=ts.createSourceFile('s.js',code,ts.ScriptTarget.ES2015,true,ts.ScriptKind.JS);
 for(const st of sf.statements){if(ts.isExpressionStatement(st)||ts.isIfStatement(st)||ts.isTryStatement(st)){const t=st.getText(sf);const S=new Set();const walk=(n)=>{if(n.kind===ts.SyntaxKind.Identifier)S.add(n.text);ts.forEachChild(n,walk);};walk(st);
  const def=[...t.matchAll(/window\.(\w+)\s*=/g)].map(x=>x[1]);L.push({i:L.length,pos:m.index+st.pos,len:t.length,src:t,refs:[...S],def:[...new Set(def)]});}}}
fs.writeFileSync(process.argv[3],JSON.stringify(L));console.log('stmts',L.length);
