import{mkdirSync,readFileSync,writeFileSync}from'node:fs';
const K=c=>({e:c}),
th=c=>{throw K(c)},
I=v=>v&&typeof v=='object'&&typeof v.e=='string',
W=x=>Number.isFinite(x)?x:th('#NUM!'),
C=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,
P=t=>{const a=[];for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t');if(i<2)throw 0;const r=l.slice(0,i);a.push({r,c:r.charCodeAt(0)&31,w:+r.slice(1),s:l.slice(i+1)})}return a},
R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:K('#VALUE!'))(NR.exec(v)),
tt=v=>I(v)?v:typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15))),
tb=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:K('#VALUE!'))(v.toUpperCase()),
rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,
z=v=>typeof v=='number'?0:typeof v=='string'?'':false,
od=(a,b)=>{if(a===null||b===null){if(a===b)return 0;if(a===null)a=z(b);else b=z(a)}const x=rk(a),y=rk(b);if(x!==y)return(x>y)-(x<y);if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m)}return(a>b)-(a<b)},
sm=(a,b)=>a!==null&&!I(a)&&rk(a)==rk(b),
A=s=>{const t=[];R.lastIndex=0;let a=0,i=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;const m=R.exec(s);if(!m)throw 0;a=R.lastIndex;t.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}const O=v=>t[i]?.[0]=='o'&&t[i][1]==v,X=v=>{if(!O(v))throw 0;i++},B=(n,o)=>()=>{let a=n();while(t[i]?.[0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a},G=()=>{const x=t[i++];if(!x)throw 0;if(x[0]=='l')return x;if(x[0]=='r'){const[p,q]=x[1].split(':');if(q===undefined)return['r',p.charCodeAt(0)&31,+p.slice(1)];const c=p.charCodeAt(0)&31,d=+p.slice(1),e=q.charCodeAt(0)&31,f=+q.slice(1);return['R',Math.min(c,e),Math.min(d,f),Math.max(c,e),Math.max(d,f)]}if(x[0]=='w'){if(O('(')){i++;const a=[];for(;!O(')');){a.push(M());if(O(','))i++}X(')');return['f',x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]]}if(x[1]=='('){const y=M();X(')');return y}throw 0},U=()=>O('-')||O('+')?['g',t[i++][1],U()]:G(),J=()=>{let a=U();for(;O('%');a=['p',a])i++;return a},M=B(B(B(B(B(J,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']),y=M();if(t[i])throw 0;return y},
S=cells=>{const at=new Map();for(const x of cells){const f=x.s[0]=='=';at.set(x.w*32+x.c,{...x,f,a:f?A(x.s.slice(1)):null,v:f?undefined:C(x.s)})}
const st=[],dm=new Set(),
V=(c,r)=>{const x=at.get(r*32+c);if(x===undefined)return null;if(!x.f||x.v!==undefined)return x.v;const k=st.indexOf(x);if(k>=0){st.slice(k).forEach(dm.add,dm);return K('#CIRC!')}st.push(x);let v;try{v=ev(x.a)}catch(e){v=e}st.pop();x.v=dm.has(x)?K('#CIRC!'):v===null?0:v;return x.v},
rc=n=>n[0]=='R'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null,
co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},
nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of co(q)){if(I(v))throw v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(x));if(I(v))throw v;o.push(v)}}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!sm(x,v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
wt=x=>{const v=tn(ev(x));if(I(v))throw v;return Math.trunc(v)},
ex=(a,cp)=>{const x=nm(a);let m=x.length?x[0]:0;for(const y of x)if(cp(y,m))m=y;return m},
F={
SUM:a=>{let s=0;for(const y of nm(a))s+=y;return W(s)},
AVERAGE:a=>{const x=nm(a);let s=0;for(const y of x)s+=y;return x.length?W(s/x.length):K('#DIV/0!')},
MIN:a=>ex(a,(x,m)=>x<m),
MAX:a=>ex(a,(x,m)=>x>m),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of co(q))if(typeof v=='number')n++;continue}try{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!I(tn(v))))n++}catch{}}return n},
IF:a=>{const c=tb(ev(a[0]));if(I(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(v===null)return K('#N/A');const q=rc(a[1]);if(q===null)return K('#VALUE!');const c=wt(a[2]);const p=a.length===4?tb(ev(a[3])):true;if(I(p))return p;if(c>q[2]-q[0]+1)return K('#REF!');const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?K('#N/A'):V(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(q===null)return K('#VALUE!');let r=wt(a[1]);let c=1;if(a.length===3)c=wt(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return K('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return K('#REF!');return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(v===null)return K('#N/A');const q=rc(a[1]);if(q===null)return K('#VALUE!');let t=1;if(a.length===3)t=Math.sign(wt(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])return K('#N/A');const k=lk(v,co(q),t);return k<0?K('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[ev(x)]){const t=tt(v);if(I(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>tt(ev(a[0])).length,
DATE:a=>{const p=[];for(const x of a)p.push(wt(x));const[y,m,d]=p;if(y<1900||y>9999)return K('#NUM!');return(Date.UTC(y,m-1,d)+2209161600000)/864e5},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function sd(a,l){const t=tt(ev(a[0]));const n=a.length===2?wt(a[1]):1;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){const n=tn(ev(a[0]));if(I(n))return n;const d=new Date(((n|0)-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':{const v=V(n[1],n[2]);if(I(v))throw v;return v}
case'R':throw K('#VALUE!');
case'n':throw K('#NAME?');
case'g':{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);if(I(x))throw x;return x===0?0:-x}
case'p':{const x=tn(ev(n[1]));if(I(x))throw x;return x/100}
case'f':{const f=F[n[1]];if(f===undefined)throw K('#NAME?');const v=f(n[2]);if(I(v))throw v;return v}
case'b':return bi(n[1],ev(n[2]),ev(n[3]))}
throw 0}
function bi(o,a,b){
if(o=='&')return tt(a)+tt(b);
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const r=od(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=tn(a);if(I(x))throw x;const y=tn(b);if(I(y))throw y;
if(o=='+')return W(x+y);
if(o=='-')return W(x-y);
if(o=='*')return W(x*y);
if(o=='/')return y===0?th('#DIV/0!'):W(x/y);
if(x===0)return y===0?th('#NUM!'):y<0?th('#DIV/0!'):0;
return W(Math.pow(x,y))}
return{valueOf:ref=>V(ref.charCodeAt(0)&31,+ref.slice(1))}};
const fm=v=>I(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v===0?0:v),
ID=process.env.INPUT_DIR??'/input',
OD=process.env.OUTPUT_DIR??'/output';
for(let k=1;k<=10;k++){const id='i'+String(k).padStart(3,'0'),c=P(readFileSync(`${ID}/${id}/workbook.txt`,'utf8')),s=S(c);let o='';for(const x of c)if(x.s[0]=='=')o+=x.r+'\t'+fm(s.valueOf(x.r))+'\n';mkdirSync(`${OD}/${id}`,{recursive:true});writeFileSync(`${OD}/${id}/values.txt`,o)}
