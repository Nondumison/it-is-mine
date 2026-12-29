// Shortens a long prayer on the device. It chooses the strongest lines from every section and keeps their order.
(()=>{const REF=/\b(?:[1-3]\s?)?(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation)\s+\d{1,3}:\d{1,3}(?:\s?[-–]\s?\d{1,3})?/gi;
const W=s=>(s.match(/\S+/g)||[]).length,key=s=>new Set(s.toLowerCase().match(/[a-z']{4,}/g)||[]);
const NOISE=/^(page\s*)?\d+(\s*(of|\/)\s*\d+)?$|tik ?tok|instagram|facebook|www\.|https?:/i;
const head=l=>W(l)<=10&&l.length<75&&!/[.!?,;:"”]$/.test(l)&&(/^\d{1,2}[.)]\s/.test(l)||l===l.toUpperCase()&&/[A-Z]{3}/.test(l)||/^[A-Z]/.test(l))||(/:$/.test(l)&&W(l)<=8);
function sections(text){let L=text.replace(/\r/g,"").split("\n").map(l=>{const t=l.trim().split(/\s+/);if(t.length>8&&t.filter(z=>z.length===1).length/t.length>.7)return"";return l.replace(/\s+/g," ").trim()});const f={};L.forEach(l=>{if(l.length>3)f[l]=(f[l]||0)+1});
 L=L.filter(l=>!NOISE.test(l)&&!(f[l]>=3&&W(l)<9));const out=[{h:"",s:[]}];let buf="";
 const flush=()=>{if(!buf)return;out[out.length-1].s.push(...split(buf));buf=""};
 L.forEach((l,i)=>{if(!l){if(/[.!?:"”]$/.test(buf))flush();return}const bullet=/^([•·▪●*–-]|\d{1,2}[.)])\s+/.test(l),open=buf&&!/[.!?:"”)]$/.test(buf);
  if(head(l)&&!(open&&!bullet&&buf.length>45)){flush();if(!out[out.length-1].s.length)out[out.length-1].h=(out[out.length-1].h?out[out.length-1].h+" ":"")+l;else out.push({h:l,s:[]});return}
  if(bullet)flush();buf+=(buf?" ":"")+l.replace(/^([•·▪●*–-]|\d{1,2}[.)])\s+/,"")});flush();return out.filter(x=>x.s.length)}
function split(p){return p.replace(/([.!?]["”']?)\s+(?=["“']?[A-Z])/g,"$1\n").split("\n").map(x=>x.trim()).filter(x=>x.length>2&&/[a-z]/i.test(x))}
const pres=s=>/["“”]|\b(you|your|thee|thou|he|says?|said)\b/i.test(s)||s.search(REF)>=0?s:s.replace(/\bI (?:will|shall) be\b/g,"I am").replace(/\bI (?:will|shall) have\b/g,"I have");
function score(s){const w=W(s);let n=0;if(/^(I|My|We|Our)\b/.test(s))n+=3;if(/\b(declare|decree|receive|thank|believe|confess)\b/i.test(s))n+=2;if(/^(Father|Lord|Jesus|Holy Spirit|Abba|Heavenly)/i.test(s))n+=3;if(/\b(Jesus|blood|Holy Spirit|God)\b/.test(s))n+=1;if(s.search(REF)>=0)n+=1;if(w>=6&&w<=26)n+=2;if(w>38)n-=3;if(w<4)n-=3;if(/\?$/.test(s))n-=2;if(/^(This|These|It|They|However|But|Remember)\b/.test(s))n-=2;return n}
function pick(sec,budget){const all=[];let k=0;sec.forEach((x,i)=>x.s.forEach(s=>all.push({s,i,k:k++,n:score(s),w:W(s)})));if(all.reduce((a,x)=>a+x.w,0)<=budget)return all.map(x=>x.s);
 const pr=s=>/^(I|My|We|Our|Father|Lord|Jesus|Abba|Heavenly|Holy Spirit|Thank|Let|Help|Give|Teach|Lead|Grant|Fill|No weapon|By His)\b/i.test(s)&&!/^(I am asking|I once|I remember|We (don't|do not) teach|Lead a|Give(?! me| us))/i.test(s),strict=all.filter(x=>pr(x.s)&&x.n>0).reduce((a,x)=>a+x.w,0)>=90;
 const q=sec.map((_,i)=>all.filter(x=>x.i===i&&x.n>0&&(!strict||pr(x.s))).sort((a,b)=>b.n-a.n||a.k-b.k)),got=[];let left=budget,go=true;
 while(go&&left>5){go=false;for(const l of q){while(l.length){const c=l.shift();if(c.w>left)continue;const a=key(c.s);if(got.some(g=>{const b=key(g.s);let m=0;a.forEach(z=>b.has(z)&&m++);return m/Math.max(1,Math.min(a.size,b.size))>.7}))continue;got.push(c);left-=c.w;go=true;break}}}
 if(!got.length)for(const c of all){if(c.w>left)break;got.push(c);left-=c.w}
 const amen=all.slice(-3).find(x=>/amen/i.test(x.s));const o=got.sort((a,b)=>a.k-b.k).map(x=>pres(x.s));if(!o.some(x=>/amen/i.test(x)))o.push(amen&&amen.w<25?amen.s:"In the Name of Jesus. Amen.");return o}
window.Digest={words:W,make(text){const sec=sections(text),parts=[];let c=[],n=0;sec.forEach(x=>{if(x.h&&n>60){parts.push(c.join("\n"));c=[];n=0}if(x.h)c.push(x.h);x.s.forEach(s=>{c.push(s);n+=W(s);if(n>=110){parts.push(c.join("\n"));c=[];n=0}})});if(c.length)parts.push(c.join("\n"));
 return{two:pick(sec,240),five:pick(sec,620),parts,refs:[...new Set((text.match(REF)||[]).map(x=>x.replace(/\s+/g," ")))].slice(0,30),words:W(text)}}}})();
