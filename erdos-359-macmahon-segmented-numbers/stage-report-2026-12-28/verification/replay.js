// Standalone reproduction of selected exact or finite diagnostics; no package dependencies.
// These checks do not prove either asymptotic conjecture.
const output = {};
// r995
{
  const text = value => output["r995"].push(value);
  output["r995"] = [];
const n=1200; const b=[];let a=1;let z=0;for(let j=0;j<n;j++){let pat=j<300?[1,3]:j<600?[2,4,1]:j<900?[4]:[2,5];if(j===300||j===600||j===900){a+=100;z=j} b.push(a);a+=pat[(j-z)%pat.length]} const P=[0];for(const x of b)P.push(P.at(-1)+x);let groups=[];for(const [lo,hi,r,q] of [[0,300,2,4],[300,600,3,7],[600,900,1,4],[900,1200,2,7]])for(let s=0;s<r;s++){let j0=lo+s;let points=[];for(let j=j0;j<=hi;j+=r)points.push(j);if(points.length<2)continue;let D=r*q,L=P[points[1]]-P[points[0]],B=2*L-D,C=P[j0];for(let k=0;k<points.length;k++){if(2*P[points[k]]!==D*k*k+B*k+2*C)throw Error("quasi");}groups.push({D,B,C,points})}let checked=0,sq=0,nsq=0;for(const g of groups)for(const h of groups){for(let k=0;k<g.points.length;k+=7)for(let l=0;l<h.points.length;l+=7){let d=g.D*h.D,u=BigInt(g.D*(2*h.D*l+h.B)),v=BigInt(2*g.D*k+g.B),t=BigInt(P[h.points[l]]-P[g.points[k]]),c=BigInt(g.D*(h.D*(g.B*g.B-8*g.D*g.C)-g.D*(h.B*h.B-8*h.D*h.C)));let N=BigInt(8*g.D*g.D*h.D)*t-c;if(N!==u*u-BigInt(d)*v*v)throw Error("norm");if(Number.isInteger(Math.sqrt(d)))sq++;else nsq++;checked++}}text({checked,sq,nsq,groups:groups.length})
}

// r996
{
  const text = value => output["r996"].push(value);
  output["r996"] = [];
let n=200000,pr=[];const sieve=new Uint8Array(n+1);for(let i=2;i<=n;i++)if(!sieve[i]){pr.push(i);if(i*i<=n)for(let j=i*i;j<=n;j+=i)sieve[j]=1}function leg(d,p){let a=BigInt(d%p),e=BigInt((p-1)/2),m=BigInt(p),r=1n;while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r===m-1n?-1:Number(r)}let results=[];for(let d of [2,3,5,6,7,10]){const f=new Uint8Array(n+1).fill(1);for(let p of pr)if(p>2&&d%p!==0&&leg(d,p)===-1){for(let a=p;a<=n;){for(let k=a;k<=n;k+=a)if(Math.floor(k/a)%p!==0)f[k]=0;if(a>n/(p*p))break;a*=p*p}}let allowed=0,harm=0;for(let i=1;i<=n;i++)if(f[i]){allowed++;harm+=1/i}let norms=new Set();for(let i=-200;i<=200;i++)for(let j=-200;j<=200;j++){let t=Math.abs(i*i-d*j*j);if(t>0&&t<=n){if(!f[t])throw Error("inert valuation");norms.add(t)}}results.push({d,allowed,norms:norms.size,ratio:allowed*Math.sqrt(Math.log(n))/n,harmScaled:harm/Math.sqrt(Math.log(n))})}text(results)
}

// r997
{
  const text = value => output["r997"].push(value);
  output["r997"] = [];
const n=350,a=[],P=[0],rep=new Set();let m=1;while(a.length<n){while(rep.has(m))m++;a.push(m);P.push(P.at(-1)+m);let s=0;for(let j=a.length-1;j>=0;j--){s+=a[j];rep.add(s)}}let checked=0,stats={};let bins=new Map();for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++){let t=P[j]-P[i];let b=bins.get(t)||[];b.push([i,j]);bins.set(t,b)}for(const b of bins.values())for(let k=1;k<b.length;k++){let [i,j]=b[k-1],[l,r]=b[k];let h=j-i,p=l-i,d=h-(r-l),x=h-d,y=p-d;if(d<=0||x<=0||y<=0)throw Error("order");if(x*y>P[i+d]-P[i])throw Error("rectangle");let key=i+','+d;let row=stats[key]||{count:0,bound:2*Math.floor(Math.sqrt(P[i+d]-P[i])),xs:new Set(),ys:new Set()};row.count++;if(row.xs.has(x)||row.ys.has(y))throw Error("antichain injectivity");row.xs.add(x);row.ys.add(y);stats[key]=row;checked++}for(const r of Object.values(stats))if(r.count>r.bound)throw Error("bound");text({checked,groups:Object.keys(stats).length,max:a.at(-1)})
}

// r1000
{
  const text = value => output["r1000"].push(value);
  output["r1000"] = [];
let max=80000,a=[],P=[0],rep=new Uint8Array(max+1);for(let x=1;x<=max;x++)if(!rep[x]){a.push(x);P.push(P.at(-1)+x);let s=0;for(let i=a.length-1;i>=0;i--){s+=a[i];if(s>max)break;rep[s]=1}}function A(x){let lo=0,hi=a.length;while(lo<hi){let m=(lo+hi)>>1;if(a[m]<=x)lo=m+1;else hi=m}return lo}let checks=0,positive=0,maxR=0;for(let X of [1000,3000,10000,20000,40000]){let n=A(2*X),m=0;while(P[m+1]<X)m++;let cross=new Set(),tail=new Set();for(let i=0;i<n;i++){let s=0;for(let j=i;j<n;j++){s+=a[j];if(s>=2*X)break;if(s<X||j===i)continue;if(i<m&&j>=m)cross.add(s);if(i>=m)tail.add(s)}}let R=[...tail].filter(t=>!cross.has(t)).length;let H=Array(n+1).fill(0),end=0;for(let i=m;i<n;i++){end=Math.max(end,i);while(end<n&&P[end+1]-P[i]<2*X)end++;H[i]=end-i}let hSum=Array(n+2).fill(0);for(let i=n-1;i>=m;i--)hSum[i]=hSum[i+1]+H[i];for(let b of [m,m+10,m+Math.floor(a[m]/20),m+Math.floor(a[m]/10),m+Math.floor((n-m)/2),n]){if(b>n)continue;let Q=0;for(let i=m;i<b;i++)Q+=Math.min(b-i,H[i]);let rhs=Q+(b-m)*H[b]+hSum[b];if(R>rhs||rhs>Q+(n-m)*H[b])throw Error("capacity");if(R>Q)positive++;checks++;maxR=Math.max(maxR,R)}}text({checks,positive,maxR})
}

// r1007
{
  const text = value => output["r1007"].push(value);
  output["r1007"] = [];
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}function floorB(i,d,p,q){let z=BigInt(i)*BigInt(q);return Number((isqrt(BigInt(d)*z*z)+BigInt(p))/BigInt(q))}let out=[];for(let d of [2,3,5,11])for(let [p,q] of [[0,1],[3,7],[7,2]]){let best=null;for(let h=2;h<=20&&!best;h++){let hits={};for(let i=100;i<500;i++){let t=0;for(let r=0;r<h;r++)t+=floorB(i+r,d,p,q);let j0=Math.floor((t-p/q)/Math.sqrt(d));for(let j=j0-1;j<=j0+2;j++)if(floorB(j,d,p,q)===t){let k=j-h*i;hits[k]=(hits[k]||0)+1}}for(let [k,v]of Object.entries(hits))if(v>=20){best={d,p,q,h,k:Number(k),hits:v};break}}if(!best)throw Error("not found");out.push(best)}text(out)
}

// r1010
{
  const text = value => output["r1010"].push(value);
  output["r1010"] = [];
let cap=10000,a=[],P=[0],rep=new Uint8Array(cap+1);for(let x=1;x<=cap;x++)if(!rep[x]){a.push(x);P.push(P.at(-1)+x);let t=0;for(let i=a.length-1;i>=0;i--){t+=a[i];if(t>cap)break;rep[t]=1}}let q=997,K=10,runs=[];for(let [lo,M] of [[500,200],[1000,400],[2000,500]]){let b=a.slice(lo,lo+M),Q=[0];for(let x of b)Q.push(Q.at(-1)+x);let V=b[0],W=b.at(-1)-V,U=Q.at(-1),L=2*V;function cell(t){return Math.floor(K*(t%q)/q)}let groups=new Map,S=0;for(let i=0;i<M;i++){let p=b[i]%q;if(p<300||p>600)continue;let key=cell(Q[i])+','+cell(Q[i+1]);let list=groups.get(key)||[];list.push(i);groups.set(key,list);S++}let distinct=new Set,pairs=0,multi=new Map;for(let g of groups.values())for(let x=0;x<g.length;x++)for(let y=x+1;y<g.length;y++){let t=Q[g[y]+1]-Q[g[x]],phase=t%q;if(t<L||t>U||phase<90||phase>810)throw Error("phase");pairs++;distinct.add(t);multi.set(t,1+(multi.get(t)||0))}let R=Math.min(M,1+Math.floor(U*W/(V*(V+W))));if([...multi.values()].some(x=>x>R)||pairs<(S*S/K**2-S)/2||distinct.size*R<pairs)throw Error("capacity");runs.push({lo,M,S,groups:groups.size,pairs,distinct:distinct.size,R})}text(runs)
}

// r1012
{
  const text = value => output["r1012"].push(value);
  output["r1012"] = [];
let n=380,a=[],P=[0],rep=new Set;for(let x=1;a.length<n;x++)if(!rep.has(x)){a.push(x);P.push(P.at(-1)+x);let s=0;for(let i=a.length-1;i>=0;i--){s+=a[i];rep.add(s)}}let K=7,q=997,c=P.map(x=>Math.floor(K*(x%q)/q)),maps=Array.from({length:K},()=>Array.from({length:K},()=>new Map));for(let i=0;i<=n;i++)for(let j=i+1;j<=n;j++){let t=P[j]-P[i],m=maps[c[i]][c[j]];m.set(t,1+(m.get(t)||0))}let sel=new Set(a),out=[];function pairs(m){let z=0;for(let v of m.values())z+=v*(v-1)/2;return z}for(let u=0;u<K;u++)for(let v=u+1;v<K;v++){let left=pairs(maps[u][v])+pairs(maps[v][u]),right=0,D=0;for(let [s,r] of maps[u][u])if(maps[v][v].has(s)){if(sel.has(s))throw Error("selected");let p=s%q;if(Math.min(p,q-p)>=q/K)throw Error("phase");D++;right+=r*maps[v][v].get(s)}if(left!==right)throw Error("identity");out.push({u,v,left,D})}text({pairs:out.length,energy:out.reduce((s,x)=>s+x.left,0),dualTargets:out.reduce((s,x)=>s+x.D,0),max:Math.max(...out.map(x=>x.left))})
}

// r1013
{
  const text = value => output["r1013"].push(value);
  output["r1013"] = [];
let Y=5000,a=[],P=[0],rep=new Uint8Array(Y+1);for(let x=1;x<=Y;x++)if(!rep[x]){a.push(x);P.push(P.at(-1)+x);let t=0;for(let i=a.length-1;i>=0;i--){t+=a[i];if(t>Y)break;rep[t]=1}}let bins=Array.from({length:Y+1},()=>[]);for(let i=0;i<a.length;i++)for(let j=i+1;j<=a.length;j++){let t=P[j]-P[i];if(t>Y)break;bins[t].push(i)}let n=a.length,Nh=0,E=0,sh=[];for(let t=1;t<=Y;t++){let b=bins[t];if(!b.length)throw Error("coverage");if(b.length>1){Nh+=b.length;E+=b.length*(b.length-1)/2;for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)sh.push(P[b[j]]-P[b[i]])}else if(!a.includes(t))Nh++}let out=[];for(let q=2;q<=20;q++){let eq=sh.filter(x=>x%q===0).length;if(eq+1e-8<E/q-(q-1)*Nh/(2*q)||eq+1e-8<Nh*Nh/(2*q*(Y-n))-Nh/2)throw Error("bound");out.push({q,eq})}text({Y,n,Nh,E,mean:Nh/(Y-n),out})
}

// r1014
{
  const text = value => output["r1014"].push(value);
  output["r1014"] = [];
let Y=12000,a=[],P=[0],rep=new Uint8Array(Y+1);for(let x=1;x<=Y;x++)if(!rep[x]){a.push(x);P.push(P.at(-1)+x);let t=0;for(let i=a.length-1;i>=0;i--){t+=a[i];if(t>Y)break;rep[t]=1}}let bins=Array.from({length:Y+1},()=>[]);for(let i=0;i<a.length;i++)for(let j=i+1;j<=a.length;j++){let t=P[j]-P[i];if(t>Y)break;bins[t].push([i,j])}let dual=new Map,E=0;for(let t=1;t<=Y;t++){let b=bins[t];for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){let s=P[b[j][0]]-P[b[i][0]];if(b[j][1]-b[i][1]<2||b[j][0]-b[i][0]<2)throw Error("adjacent");dual.set(s,1+(dual.get(s)||0));E++}}function K(s){let lo=0,hi=P.length;while(lo+1<hi){let m=(lo+hi)>>1;if(P[m]<=s)lo=m;else hi=m}return lo}let max=0,weighted=0;for(let [s,c] of dual){let k=K(s),cap=k*Math.floor(Y/(2*a[k]));if(c>cap)throw Error("cap");max=Math.max(max,c);weighted+=k/a[k]}let rows=[];for(let q=1;q<=12;q++){let Eq=0,Dq=0,Wq=0;for(let [s,c]of dual)if(s%q===0){Eq+=c;Dq++;let k=K(s);Wq+=k/a[k]}if(Wq+1e-9<2*Eq/Y||Dq+1e-9<2*Eq/Y)throw Error("weighted");rows.push({q,Eq,Dq,Wq})}text({Y,n:a.length,E,distinct:dual.size,max,weighted,rows})
}

// r1018
{
  const text = value => output["r1018"].push(value);
  output["r1018"] = [];
let a=100000,L=a,U=150000,m=(L+U)/2,H=101,y=H*m,lo=Math.ceil(.98*y),hi=Math.floor(1.02*y),hs=[];for(let h=Math.ceil(.98*H);h<=Math.floor(1.02*H);h++)if(h%2)hs.push(h);let holes=[110000,120000,130000,140000],repr=new Map,N0=0,N=0;for(let h of hs)for(let t=Math.ceil(lo/h)*h;t<=hi;t+=h){let x=t/h-(h-1)/2;if(x<L||x+h-1>U)throw Error("range");N0++;if(holes.some(z=>x<=z&&z<x+h))continue;N++;repr.set(t,1+(repr.get(t)||0))}let E2=[...repr.values()].reduce((s,r)=>s+r*r,0);text({hs,N0,N,lost:N0-N,distinct:repr.size,E2,cauchy:N*N/E2})
}

console.log(JSON.stringify(output, null, 2));
