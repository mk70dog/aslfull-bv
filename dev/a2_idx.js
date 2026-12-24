// SK3 の index.html から、トップレベルの関数・変数を名前→ソース(と参照する識別子)で取り出す
const ts=require('/home/claude/.npm-global/lib/node_modules/typescript');const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');const out=process.argv[3];
const re=/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;let m,k=0;const IDX={};
while((m=re.exec(html))){const code=m[2];if(code.length<20)continue;if(/type=["']?(application\/json|text\/plain)/.test(m[1]))continue;k++;
 const sf=ts.createSourceFile('s'+k+'.js',code,ts.ScriptTarget.ES2015,true,ts.ScriptKind.JS);
 const refs=(node)=>{const S=new Set();const walk=(n)=>{if(n.kind===ts.SyntaxKind.Identifier)S.add(n.text);ts.forEachChild(n,walk);};walk(node);return [...S];};
 for(const st of sf.statements){
  if(ts.isFunctionDeclaration(st)&&st.name){IDX[st.name.text]={k:'f',src:st.getText(sf),refs:refs(st),pos:m.index+st.pos,sc:k};}
  else if(ts.isVariableStatement(st)){for(const d of st.declarationList.declarations){if(ts.isIdentifier(d.name)){const t=st.declarationList.declarations.length===1?st.getText(sf):('var '+d.getText(sf)+';');IDX[d.name.text]={k:'v',src:t,refs:refs(d),pos:m.index+st.pos,sc:k,len:t.length};}}}
  else if(ts.isExpressionStatement(st)){const e=st.expression;if(ts.isBinaryExpression(e)&&e.operatorToken.kind===ts.SyntaxKind.EqualsToken&&ts.isPropertyAccessExpression(e.left)&&e.left.expression.getText(sf)==='window'){const n=e.left.name.text;IDX[n]={k:'w',src:st.getText(sf),refs:refs(st),pos:m.index+st.pos,sc:k};}}
 }}
fs.writeFileSync(out,JSON.stringify(IDX));console.log('scripts',k,'names',Object.keys(IDX).length);
