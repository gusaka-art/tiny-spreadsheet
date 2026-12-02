import{readFileSync as a,readdirSync as b,mkdirSync as c,writeFileSync as d}from'fs';
const K=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],E=n=>({e:n}),Z=v=>v?.e!==undefined,fin=x=>Number.isFinite(x)?x:E(5),RT=/^\s*(\d+)\s*(%?)$/;
function N(v){if(typeof v==='number')return v;if(v===null)return 0;if(Z(v))return v;if(typeof v==='boolean')return v?1:0;const m=RT.exec(v);return m===null?E(1):m[2]?+m[1]/100:+m[1];}
function S(v){if(typeof v==='string')return v;if(v===null)return '';if(Z(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+Number(v.toPrecision(15));}
function L(v){if(typeof v==='boolean')return v;if(Z(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;return v==='FALSE'?false:E(1);}
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const D0=(x,y)=>x===null?(typeof y==='number'?0:typeof y==='string'?'':false):x;
function O(a,b){a=D0(a,b);b=D0(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const c=a.toLowerCase(),d=b.toLowerCase();return c<d?-1:c>d?1:0;}return a<b?-1:a>b?1:0;}
const E0=Date.UTC(1899,11,30);
const TR=/\d+(?:\.\d+)?|"[^"]*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|[A-Z]+|<>|<=|>=|[-+*/^&=<>%(),]/g;
const Q=s=>s.match(TR).map(t=>t[0]==='"'?[1,t.slice(1,-1)]:/^\d/.test(t)?[0,+t]:/\d/.test(t)?[2,t.replaceAll('$','')]:/^[A-Z]+$/.test(t)?[3,t]:[4,t]);
const U=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let P,I,W;
const op=v=>P[I]?.[0]===4&&P[I][1]===v;
function run(s){P=Q(s);I=0;return ex(1);}
const pr=o=>o.length>1?1:+'111233445'['=<>&+-*/^'.indexOf(o)]||0;
function ex(p){let a=p>5?una():ex(p+1);while(P[I]?.[0]===4){const q=pr(P[I][1]);if(q<p)break;const o=P[I++][1];a=B(o,a,ex(q+1));}return a;}
function una(){if(op('-')){I++;const a=una();const x=N(a);return Z(x)?x:-x;}let a=pri();while(op('%')){I++;a=Z(a)?a:a/100;}return a;}
function pri(){const t=P[I++];if(!t)throw 0;if(t[0]===0||t[0]===1)return t[1];if(t[0]===2){const p=t[1].split(':'),x=U(p[0]),y=U(p[1]||p[0]);return p.length===1?W(x[0],x[1]):[x[0],x[1],y[0],y[1]];}if(t[0]===3){if(op('(')){I++;const g=[ex(1)];while(op(',')){I++;g.push(ex(1));}I++;const f=F[t[1]];return f?f(g):E(3);}return t[1]==='TRUE';}if(t[0]===4&&t[1]==='('){const a=ex(1);return I++,a;}throw 0;}
function B(o,a,b){if(o==='&'){const s=S(a),t=S(b);return Z(s)?s:Z(t)?t:s+t;}if(/^[=<>]/.test(o)){if(Z(a))return a;if(Z(b))return b;const x=O(a,b);return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];}const x=N(a);if(Z(x))return x;const y=N(b);if(Z(y))return y;if(o==='/')return y===0?E(0):fin(x/y);if(o==='^'){if(x===0&&y===0)return E(5);const p=Math.pow(x,y);return Number.isNaN(p)?E(5):fin(p);}return fin({'+':x+y,'-':x-y,'*':x*y}[o]);}
function C(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(W(c,r));return o;}
function M(a){const o=[];let e=0;for(const p of a){if(Array.isArray(p)){for(const x of C(p)){if(Z(x)){if(x.e===6)return x;e=e||x;continue;}if(typeof x==='number')o.push(x);}}else{const y=N(p);if(Z(y))return y;o.push(y);}}return e||o;}
function J(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Z(x)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(o<=0)f=k;else break;}return f;}
const R=x=>x.reduce((s,v)=>s+v,0);
const H=(a,f)=>{const x=M(a);return Z(x)?x:f(x);};
function D(a,l){const t=S(a[0]);if(Z(t))return t;const n=a.length===2?a[1]:1;return l?t.slice(0,n):t.slice(-n);}
function A(a,k){const t=new Date((a[0]-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const F={SUM:a=>H(a,x=>fin(R(x))),AVERAGE:a=>H(a,x=>fin(R(x)/x.length)),MIN:a=>H(a,x=>Math.min(...x)),MAX:a=>H(a,x=>Math.max(...x)),COUNT:a=>{let n=0;for(const p of a){if(Array.isArray(p)){for(const v of C(p))if(typeof v==='number')n++;}else if(!Z(N(p)))n++;}return n;},IF:a=>{const c=L(a[0]);return Z(c)?c:c?a[1]:a[2];},VLOOKUP:a=>{const q=a[1],k=J(a[0],C([q[0],q[1],q[0],q[3]]),a.length===4&&!a[3]?0:1);return k<0?E(4):F.INDEX([q,k+1,a[2]]);},INDEX:a=>{const q=a[0];let r=N(a[1]);if(Z(r))return r;r=Math.trunc(r);const c=a.length===3?a[2]:1;if(r<1)return E(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return W(q[0]+c-1,q[1]+r-1);},MATCH:a=>{const k=J(a[0],C(a[1]),a.length===3?0:1);return k<0?E(4):k+1;},CONCAT:a=>{let s='';for(const p of a){for(const v of Array.isArray(p)?C(p):[p]){const t=S(v);if(Z(t))return t;s+=t;}}return s;},LEFT:a=>D(a,true),RIGHT:a=>D(a,false),LEN:a=>{const t=S(a[0]);return Z(t)?t:t.length;},DATE:a=>{if(a[0]<1900||a[0]>9999)return E(5);return(Date.UTC(a[0],a[1]-1,a[2])-E0)/864e5;},YEAR:a=>A(a,0),MONTH:a=>A(a,1),DAY:a=>A(a,2),};
const k=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:isNaN(+s)?s:+s;
function w(t){const o=[];for(const l of t.trimEnd().split('\n')){const b=l.indexOf('\t'),f=l.slice(0,b);o.push({ref:f,c:f.charCodeAt(0)-64,r:+f.slice(1),content:l.slice(b+1)});}return o;}
const at=new Map(),vis=new Set();
W=(c,r)=>{const x=at.get(r*32+c);if(x===undefined)return null;if(!x.formula)return x.value;if(x.value!==undefined)return x.value;if(vis.has(x))return E(6);vis.add(x);const p=P,q=I;const v=run(x.content.slice(1));P=p;I=q;x.value=v===null?0:v;vis.delete(x);return x.value;};
const f=v=>Z(v)?K[v.e]:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?'"'+v+'"':v===null?'0':''+v;
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of b(IN)){const cells=w(a(IN+'/'+id+'/workbook.txt','utf8'));at.clear();vis.clear();for(const cell of cells){const g=cell.content.startsWith('=');cell.formula=g;cell.value=g?undefined:k(cell.content);at.set(cell.r*32+cell.c,cell);}let s='';for(const x of cells)if(x.formula)s+=x.ref+'\t'+f(W(x.c,x.r))+'\n';c(OU+'/'+id,{recursive:true});d(OU+'/'+id+'/values.txt',s);}
