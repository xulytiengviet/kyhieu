globalThis.SyllableAtlas=function atlas(D){
 const marks=["","\u0300","\u0301","\u0309","\u0303","\u0323"],names=["Ngang","Huyền","Sắc","Hỏi","Ngã","Nặng"];
 const lower=s=>s.normalize("NFC").toLocaleLowerCase("vi"),strip=s=>lower(s).normalize("NFD").replace(/[\u0300\u0301\u0309\u0303\u0323]/gu,"").normalize("NFC"),tone=s=>Math.max(0,marks.findIndex((m,i)=>i>0&&s.normalize("NFD").includes(m)));
 const onsets=[...D.onset].sort((a,b)=>a.localeCompare(b,"vi")),long=[...onsets].sort((a,b)=>b.length-a.length),vowel=/^[aăâeêioôơuưy]/u;
 const split=w=>{const s=strip(w),o=long.find(o=>s.startsWith(o)&&vowel.test(s.slice(o.length)));return o===undefined?null:[o,s.slice(o.length)]};
 const parse=s=>new Set(s.trim().split(/\s+/u).filter(Boolean).map(lower));
 function make(p,x){
  const P=parse(p),X=parse(x),groups=new Map(),rimes=new Set(D.rimes.map(strip).filter(r=>vowel.test(r))),forms=new Map();
  for(const r of D.rimes){if(!vowel.test(strip(r)))continue;const k=strip(r)+"|"+tone(r);if(!forms.has(k))forms.set(k,[]);forms.get(k).push(r)}
  for(const w of new Set([...P,...X])){const q=split(w);if(!q)continue;const [o,r]=q;rimes.add(r);const k=o+"|"+r+"|"+tone(w);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(w)}
  const classify=w=>P.has(lower(w))?"yes":X.has(lower(w))?"extended":"bad";
  function synth(r,t){if(!t)return r;const a=Array.from(r),v=a.map((c,i)=>vowel.test(c)?i:-1).filter(i=>i>=0);let i=v.find(i=>/[êơ]/u.test(a[i]));if(i===undefined)i=v.length===1?v[0]:v.length>=3?v[1]:v[v.length-1]===a.length-1?v[0]:v[v.length-1];a[i]=(a[i]+marks[t]).normalize("NFC");return a.join("")}
  const cell=(o,r,t)=>{const observed=groups.get(o+"|"+r+"|"+t)||[],generated=(forms.get(r+"|"+t)||[synth(r,t)]).map(v=>o+v);const variants=[...new Set([...observed,...generated])].sort((a,b)=>({yes:0,extended:1,bad:2}[classify(a)]-({yes:0,extended:1,bad:2}[classify(b)]))||a.localeCompare(b,"vi"));return variants.map(w=>({w,status:classify(w)}))};
  return {P,X,rimes:[...rimes].sort((a,b)=>a.localeCompare(b,"vi")),cell,classify,split,unmapped:[...new Set([...P,...X])].filter(w=>!split(w))};
 }
 return {make,parse,strip,tone,onsets,names,split}
};
if(typeof module!=='undefined')module.exports=globalThis.SyllableAtlas;
