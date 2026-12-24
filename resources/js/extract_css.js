const fs=require('fs');const css=fs.readFileSync('style.css','utf8');
const out=[];
function walk(s,preface){
  let i=0;
  while(i<s.length){
    let j=s.indexOf('{',i); if(j<0) break;
    let sel=s.slice(i,j).trim();
    // find matching brace
    let depth=1,k=j+1;
    while(k<s.length&&depth>0){ if(s[k]==='{')depth++; else if(s[k]==='}')depth--; k++; }
    const body=s.slice(j+1,k-1);
    if(sel.startsWith('@media')||sel.startsWith('@supports')||sel.startsWith('@layer')){
      walk(body, (preface?preface+' ':'')+sel);
    } else {
      out.push(((preface?preface+' { ':'')+sel+'{'+body+'}'+(preface?' }':'')));
    }
    i=k;
  }
}
walk(css,'');
fs.writeFileSync('css_flat.txt',out.join('\n'));
console.log('rules',out.length);
