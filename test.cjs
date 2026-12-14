const assert=require("node:assert/strict");const C=require("./cvnss-converter.js"),D=require("./data.js"),E=require("./engine.js")(D,C);
assert.equal(C.selfTest().ok,true);
const frames=new Set();
for(const w of E.words){const s=E.encode(w);assert.equal(E.decode(s),w);assert(!frames.has(s));frames.add(s)}
for(const s of ["Tôi yêu Việt Nam!","Tôi yêu Việt Nam","i Y i\u0301  🙂\n","ABC 123\t𐀀","","hOà hoÀ","qzx","\ud800"])assert.equal(E.decode(E.encode(s)),s);
for(const w of ["việt","không","kỳ","ký","kỷ","ghế","nghỉ"])assert.notEqual(E.status(w).key,"bad",w); assert.equal(E.status("việt").key,"yes");assert.equal(E.status("bêt").key,"bad");assert.notEqual(E.encode("i"),E.encode("y"));assert.throws(()=>E.decode("LB1|g:999999:bad"));assert.throws(()=>E.decode("LB1|u:xyz"));assert.equal(D.observed.every(w=>E.ids.has(w)),true);
console.log(JSON.stringify({core:C.selfTest(),forms:E.words.length,uniqueFrames:frames.size,source:D.observed.length,rows:D.rimes.length,columns:D.onset.length,status:E.words.reduce((a,w)=>(a[E.status(w).key]=(a[E.status(w).key]||0)+1,a),{})},null,2));
