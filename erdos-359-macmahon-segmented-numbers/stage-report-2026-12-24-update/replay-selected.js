// Self-contained exact greedy and diagnostic replays, AI-assisted research draft.
// Run: node replay-selected.js (Node.js 18+)
const fs = require("fs"), path = require("path");
const expected = JSON.parse(fs.readFileSync(path.join(__dirname, "replay-expected.json"), "utf8"));
const checks = [
  ["quadratic-rational-certificate", function(console) {
// Exact rational checks for the numerical endpoint-window bound.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return[n/g,d/g];}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>Q(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],abs=x=>x[0]<0n?neg(x):x;
const d=Q(1021,1536),c=Q(2051,3072),lam=Q(16713,100000),one=Q(1),two=Q(2);
function logBounds(x){let z=div(sub(x,one),add(x,one)),zz=mul(z,z),power=z,s=Q(0);for(let n=0;n<=80;n++){s=add(s,div(mul(two,power),Q(2*n+1)));power=mul(power,zz);}let rem=div(mul(two,abs(power)),mul(Q(163),sub(one,zz)));return[sub(s,rem),add(s,rem)];}
let L=logBounds(mul(d,lam)),M=logBounds(c);
let lo=neg(add(mul(div(d,two),L[1]),mul(c,M[1]))),hi=neg(add(mul(div(d,two),L[0]),mul(c,M[0])));
if(cmp(lo,Q(100004368,100000000))<=0n||cmp(hi,Q(100004369,100000000))>=0n)throw Error("log bound");
let signs=[];for(let [un,vn,expect] of [[20,413,-1],[40,420,1],[250,511,-1],[270,524,1]]){let u=Q(un,1000),w=sub(Q(vn,1000),u);let p=sub(add(mul(c,mul(w,w)),mul(u,w)),mul(d,lam));let sig=cmp(p,Q(0))<0n?-1:1;if(sig!==expect)throw Error("root bracket");signs.push(sig);}
console.log(JSON.stringify({logIntegralLower:"1.00004368",logIntegralUpper:"1.00004369",requiredStrictUpper:"1.00006",rootSigns:signs,verified:true},null,2));
}],
  ["pointwise-adaptive-strip", function(console) {
let MAX=150000,a=[0],P=[0],mark=new Uint8Array(MAX+1),A=new Int32Array(MAX+1);for(let t=1;t<=MAX;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);let n=a.length-1;for(let u=n-1;u>=0;u--){let d=P[n]-P[u];if(d>MAX)break;mark[d]=1;}}A[t]=a.length-1;}
function K(t,n=a.length-1){let lo=0,hi=n+1;while(lo+1<hi){let m=(lo+hi)>>1;if(P[m]<=t)lo=m;else hi=m;}return lo;}
function f(t){let k=K(t);return P[k]===t?a[k]:a[k+1];}
function fac(n){let z=1n;for(let j=2;j<=n;j++)z*=BigInt(j);return z;}
let den=fac(17),num=0n;for(let j=0;j<=17;j++)num+=8n**BigInt(j)*(den/fac(j));let targetNum=64n*8n**5n*1000n**3n,targetDen=27n*5n**5n*203n**3n;if(num*targetDen<=targetNum*den)throw Error('exp rational');let rational={partialNumerator:String(num),partialDenominator:String(den),targetNumerator:String(targetNum),targetDenominator:String(targetDen),strict:true};
let samples=[];for(let X of [200,1000,5000,20000,60000]){
let lo=0,hi=Math.floor(X/2)+1;while(lo+1<hi){let mid=(lo+hi)>>1;if(mid<f(X-mid))lo=mid;else hi=mid;}let L=lo,W=X-L-1,k=K(W)+(P[K(W)]===W?0:1);if(!(L<f(X-L))||L<Math.floor(X/2)&&f(W)>L+1||L<f(Math.floor(X/2))-1||W<X/2||A[X-1]<L)throw Error('max L');
for(let [name,epsden,B,C] of [['strong',64,100,401],['elementary',128,1000,2001],['active-test',64,1,8]]){let Y=X+Math.floor(X/epsden),D=K(Y),J=Math.floor((Y-X)/L)+1,Z=name==='active-test'?X:a[Math.max(1,Math.floor(L/B))],H=Math.ceil(C*Y/Z),M=(1-1/C)*Z/D;
if(D*W>Y*k)throw Error('convex K');
if(H<=D&&D*D>2*Y)throw Error('square');
let s=0;for(let d=H;d<=D;d++)s+=1/d;if(s/M>2/(C-1)+1e-12)throw Error('fast universal');
let E=H>D?0:D-H+1+(L-1)*s/M+A[Z],keys=new Set(),short=0,long=0,zeros=0,slow=0,fast=0;
for(let j=0;j<J;j++){let T=X+j*L,n=A[T-1],v=0,pd=-1,pr=-1,lastSlowV=-1,ss=new Map(),flags=new Uint8Array(L+1),ff=0,sl=0,fi=0;
for(let u=0;u<n;u++){while(v<n&&P[v+1]<=P[u]+T)v++;let d=v-u,r=P[u]+T-P[v];if(r<0||d<1||d>D||(u&&d>pd)||(u&&pd-d>1))throw Error('lag');if(r===0)zeros++;
if(r>=1&&r<=L){flags[r]|=d>=H?2:1;if(d>=H){if(u&&pd===d&&pr>=1&&pr<=L){let g=pr-r;if(g!==a[v]-a[u]||g<d)throw Error('step');if(g>=M*d)ff++;else{sl++;if(v<=lastSlowV||a[v]>Z+1e-7)throw Error('endpoint');lastSlowV=v;}}else fi++;}else if(!ss.has(r))ss.set(r,[v,d]);}
pd=d;pr=r;}
let lng=0;for(let r=1;r<=L;r++){if(!flags[r])throw Error('full');if(flags[r]&2)lng++;else{short++;let [v,d]=ss.get(r),key=v+','+d;if(keys.has(key)||P[v]-P[v-d]!==T-r)throw Error('inject');keys.add(key);}}
if(lng>Math.min(E,L)+1e-7||fi>Math.max(0,D-H+1)||ff>(L-1)*s/M+1e-8||sl>A[Z])throw Error('count');
long+=lng;slow+=sl;fast+=ff;}
if(short+long!==J*L||short> (H-1)*A[Y-1]||short+1e-7<J*Math.max(0,L-E))throw Error('aggregate');
samples.push({X,name,Y,L,k,fBoundary:f(W),D,J,Z,H,M:+M.toFixed(7),A_Z:A[Z],D_over_L:+(D/L).toFixed(7),s_over_M:+(s/M).toFixed(7),E:+E.toFixed(5),short,long,zeros,fast,slow,A_Y:A[Y-1]});}
}
console.log(JSON.stringify({rational,samples},null,2));
}],
  ["dyadic-stage-retirement", function(console) {
const XMAX=200000,a=[0],P=[0],A=new Int32Array(XMAX+1),mark=new Uint8Array(XMAX+1);
for(let t=1;t<=XMAX;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);for(let i=a.length-2;i>=0;i--){let v=P.at(-1)-P[i];if(v>XMAX)break;mark[v]=1;}}A[t]=a.length-1;}
let R=Array.from({length:XMAX+1},()=>[]);for(let j=1;j<a.length;j++)for(let i=j-1;i>=0;i--){let t=P[j]-P[i];if(t>XMAX)break;if(j-i>=2)R[t].push([j,j-i]);}
let out=[],moments=[];
for(let X of [100,400,1600,6400,20000,100000]){
 let p=A[X],K=0;while(K+1<P.length&&P[K+1]<=2*X)K++;for(let theta of [0.25,0.5,0.75,0.9]){let w=0,upper=0,rows=0;for(let t=X+1;t<=2*X;t++)for(let [j,l] of R[t]){w+=((A[t]+1)/(A[t]-j+1))**theta-1;rows++;}for(let j=1;j<=p;j++)upper+=Math.min(K,Math.floor(4*X/j))*(((p+1)/(p-j+1))**theta-1);upper+=Math.min(K,Math.floor(4*X/(p+1)))*((p+2)**theta-1);if(w>upper+1e-7||upper>40*X/(1-theta)+1e-7)throw Error('moment');moments.push({X,p,theta,w:+w.toFixed(6),upper:+upper.toFixed(6),raw:rows});}
 for(let [num,den] of [[1,2],[1,4],[1,10],[1,100],[1,1000]]){
 let q=Math.floor((den-num)*p/den),j0=Math.ceil((den-num)*p/den),late=0,labels=0,err=0,rowRaw=0,abs=0,h=Math.floor(p*num/den),pred=0,pSum=0,actualSum=0;
 for(let t=X+1;t<=2*X;t++){
  let wasLate=false,old=false,nearAbs=false;
  for(let [j,l] of R[t]){
   if(j>p+1||l*j>4*X)throw Error("half/cap");
   if(den*j>=(den-num)*A[t]){late++;wasLate=true;if(j<j0)throw Error("range");}
   if(j<=q)old=true;else rowRaw++;
   if(A[t]-j<=h){abs++;nearAbs=true;}
  }
  if(wasLate)labels++;
  if(R[t].length&&!old)err++;if(!old){pred++;pSum+=t;}if(A[t]>A[t-1])actualSum+=t;if(pred-(A[t]-p)!==err||pSum-actualSum<0||pSum-actualSum>2*X*err)throw Error('stage');
 }
 let cap=0,freezeCap=0;
 for(let j=j0;j<=p+1;j++)cap+=Math.min(K,Math.floor(4*X/j));
 for(let j=q+1;j<=p+1;j++)freezeCap+=Math.min(K,Math.floor(4*X/j));
 if(late>cap||err>rowRaw||rowRaw>freezeCap||abs>(h+2)*K)throw Error("bound");
 out.push({X,p,q,num,den,K,late,labels,cap,err,rowRaw,freezeCap,pred,pSum,actualSum,sumError:pSum-actualSum,h,abs,absCap:(h+2)*K});
 }
}
console.log(JSON.stringify({out,moments},null,2));
}],
  ["conditional-flatness", function(console) {
const LIMIT=400000,a=[0],P=[0],A=new Int32Array(LIMIT+1),mark=new Uint8Array(LIMIT+1);
for(let t=1;t<=LIMIT;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);for(let i=a.length-2;i>=0;i--){let z=P.at(-1)-P[i];if(z>LIMIT)break;mark[z]=1;}}A[t]=a.length-1;}
function K(t){let l=0,r=P.length;while(l+1<r){let m=(l+r)>>1;if(P[m]<=t)l=m;else r=m;}return l;}
function count(T){let raw=0,early=0,k=K(T),H=0,product=0;for(let i=1;i<=A[T];i++){if(i>k){H+=1/a[i];product+=Math.floor(T/a[i]);}for(let j=i;j<a.length;j++){let z=P[j]-P[i-1];if(z>T)break;raw++;if(i<=k)early++;}}if(raw>product+early)throw Error('upper');return {T,k,H:+H.toFixed(9),product,raw,early,ratio:+(raw/(T*H)).toFixed(9)}}
function trunc(n,T,k){let raw=0,early=0,H=0,product=0;for(let i=1;i<=Math.min(n,A[T]);i++){if(i>k){H+=1/a[i];product+=Math.floor(T/a[i]);}for(let j=i;j<=n;j++){let z=P[j]-P[i-1];if(z>T)break;raw++;if(i<=k)early++;}}if(raw>product+early)throw Error('trunc upper');return {n,T,raw,early,H:+H.toFixed(9),product};}let out=[];
for(let T of [1000,10000,100000]){let k=K(T),base=count(T),checks=[];
 for(let M of [2,4,8])for(let [num,den] of [[1,2],[1,4],[1,10]]){
 let B=Math.floor(Math.sqrt(M*T)),grid=[],N=BigInt(B),D=1n,rn=BigInt(2*den+num),rd=BigInt(2*den);
 while(N<=D*BigInt(T)){N*=rn;D*=rd;grid.push({N,D,cnt:0});}
 let prod=0,early=0,bad=0,flat=0;
 for(let i=k+1;i<=A[T];i++){let hmax=Math.floor(den*T/((den+num)*a[i]));prod+=hmax;
 if(P[i-1]<=M*T){early+=hmax;continue;}
 if(a[i]<B)throw Error('far start');
 let g=grid.find(o=>o.N>o.D*BigInt(a[i]));if(!g||g.N*rd>g.D*rn*BigInt(a[i]))throw Error('threshold');
 for(let h=1;h<=hmax;h++){let j=i+h-1;if(j>=a.length)throw Error('tail');if(den*a[j]>(den+num)*a[i]){bad++;g.cnt++;if(g.N>g.D*BigInt(a[j]))throw Error('crossing');}else{flat++;if(P[j]-P[i-1]>T)throw Error('flat candidate');}}
 }
 let cap=0;for(let g of grid){let h=Number((BigInt(T)*rn*g.D)/(rd*g.N));if(g.cnt>h*h)throw Error('cross threshold');cap+=h*h;}
 if(prod!==early+bad+flat||bad>cap||base.raw<flat)throw Error('count');
 checks.push({M,num,den,prod,early,bad,flat,cap});
 }
 let truncs=[];for(let n of [k,Math.floor(A[T]/4),Math.floor(A[T]/2),A[T]]){let M=4,num=1,den=4,prod=0,early=0,bad=0,cross=0,flat=0;for(let i=k+1;i<=Math.min(n,A[T]);i++){let hm=Math.floor(den*T/((den+num)*a[i]));prod+=hm;if(P[i-1]<=M*T){early+=hm;continue;}for(let h=1;h<=hm;h++){let j=i+h-1;if(den*a[j]>(den+num)*a[i]){bad++;continue;}if(j>n){cross++;if(h>(den+num)*T/(den*a[n])+1e-9||i<n-h+2)throw Error('cross cutoff');continue;}if(P[j]-P[i-1]>T)throw Error('trunc flat');flat++;}}let z=trunc(n,T,k);if(prod!==early+bad+cross+flat||cross>Math.floor((den+num)*T/(den*a[n]))**2||z.raw<flat)throw Error('trunc count');truncs.push({...z,prod,earlyCandidates:early,bad,cross,flat});}out.push({base,half:count(Math.floor(T/2)),double:count(2*T),checks,truncs});
}
console.log(JSON.stringify(out,null,2));
}],
  ["parity-diagnostic", function(console) {
const X=400000,a=[0],P=[0],mark=new Uint8Array(X+1),A=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;}}A[t]=a.length-1;}
const rows=[];for(let T of [1000,5000,10000,25000,50000,100000,200000]){let G=0,L=0,R=0,R2=0,H=20,cert=0,bandRaw=0;
let first=Array(H+1).fill(0);
for(let h=0;h<=H;h++){let low=Math.floor(T/(h+1)),up=Math.floor(2*T/(2*h+1));bandRaw+=A[up]-A[low];}
for(let j=1;j<=A[2*T];j++){let b=0,c=0;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>2*T)break;b++;if(d<=T)c++;}
let l=Math.max(0,2*c-j),g=b-2*c+l;if(g<0)throw Error("negative G");G+=g;L+=l;R+=c;R2+=b;
for(let h=0;h<=H;h++){if(a[j]*(h+1)>T && a[j]*(2*h+1)<=2*T){first[h]++;if(h===0 || (j>=2*h+1 && a[j-h]*(h+1)>T)){if(g<1)throw Error("parity rank "+j);cert++;}break;}}}
if(cert>G||cert<bandRaw-2*H*(H+1)||R2-2*R!==G-L)throw Error("gain budget");
rows.push({T,H,G,L,bandRaw,cert,normalizedJump:+(R2/(2*T)-R/T).toFixed(9)});}
function countModel(n){if(n===0)return 0;let q=1n<<BigInt(Math.floor(Math.log2(n))),x=BigInt(n);return Number(10n*x<=11n*q?(100n*x*x-79n*q*q)/(220n*q):21n*q/110n);}
let B=[],BM=new Uint8Array(X+1);for(let n=1;n<=X;n++){let k=countModel(n)-countModel(n-1);if(k<0||k>1)throw Error("not integer set");if(k){B.push(n);BM[n]=1;}}
let violation=null;for(let i=0;i<B.length-1;i++)if(B[i]+B[i+1]<=X&&BM[B[i]+B[i+1]]){violation={i:i+1,first:B[i],second:B[i+1],selectedSum:B[i]+B[i+1]};break;}
if(!violation)throw Error("expected non-greedy witness");
let model=[];for(let T of [1000,5000,10000,25000,50000,100000,200000]){let b=0;for(let u of B){if(u>2*T)break;if(Math.floor(2*T/u)%2===1)b++;}model.push({T,parity:b,ratio:+(b/T).toFixed(9),A:countModel(T),density:+(countModel(T)/T).toFixed(9)});}
console.log(JSON.stringify({X,rows,model,violation},null,2));
}],
  ["doubled-cell-state", function(console) {
const X=400000,a=[0],P=[0],mark=new Uint8Array(X+1),A=new Int32Array(X+1),E=new Int32Array(X+1),rep=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;rep[d]++;if(!E[d])E[d]=j;}}A[t]=a.length-1;}
const rows=[];for(let T of [1000,5000,10000,25000,50000,100000]){const b=T,c=Math.floor(7*T/5),q=A[Math.floor(2*c/3)]+2,start=Math.max(A[b-1]+1,q+1),stop=A[c];if(start>=stop)continue;const L=2*a[start],U=2*a[stop];
let old=new Uint8Array(U-L+1),pair=new Uint8Array(U-L+1),selected=new Uint8Array(U-L+1);
for(let j=1;j<=q;j++)for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>U)break;if(d>=L)old[d-L]=1;}
for(let i=start;i<stop;i++)pair[a[i]+a[i+1]-L]=1;
for(let j=start;j<=A[U];j++)if(a[j]>=L)selected[a[j]-L]=1;
let S=0,F=0,H=0,isolated=0,nonisolated=0,adj=0,TVold=0,TVsel=0,correction=0,mismatch=0,isolatedFresh=0,sameEnd=0,ordered=0,overlap=0,marginMax=0;
function idx(z){let l=0,r=P.length-1;while(l<=r){let m=(l+r)>>1;if(P[m]===z)return m;if(P[m]<z)l=m+1;else r=m-1;}throw Error("prefix absent");}
for(let t=L;t<=U;t++){let i=t-L,h=1-old[i],f=pair[i]&&h;H+=h;F+=f;S+=selected[i];if(selected[i]!==h-Number(f))throw Error("old hole identity");
if(f){if(rep[t]!==1||E[t]<=q)throw Error("fresh pair not unique");let left=1-old[i-1],right=1-old[i+1];correction+=2*(left+right-1);if(!left&&!right){isolatedFresh++;let j=E[t-1],l=E[t+1],i=idx(P[j]-(t-1)),k=idx(P[l]-(t+1));if(j>q||l>q)throw Error("not old");if(j===l){sameEnd++;if(t!==P[j]-2||Math.min(i,k)!==1||Math.max(i,k)!==2)throw Error("sameEnd");}else{if(i===k||(k-i)*(l-j)<=0)throw Error("nest");ordered++;if(Math.max(i,k)<Math.min(j,l))overlap++;let dm=Math.abs(P[k]-P[i]),dn=Math.abs(P[l]-P[j]);if(Math.abs(dm-dn)!==2)throw Error("margin");marginMax=Math.max(marginMax,dm,dn);}}}
if(h){if((i>0&&!old[i-1])||(i+1<old.length&&!old[i+1]))nonisolated++;else isolated++;}
if(i>0){TVold+=old[i]!==old[i-1];TVsel+=selected[i]!==selected[i-1];adj+=h&&!old[i-1];}}
for(let i=start;i<stop;i++){let d=2*a[i]-L,m=a[i]+a[i+1]-L;if(selected[d]!==1-old[d])throw Error("doubling");if(old[d]!==old[m])mismatch++;}
if(H!==S+F||TVsel!==TVold+correction||nonisolated>3*S||adj>2*S||isolatedFresh<F-2*S||mismatch>TVold)throw Error("budget");
rows.push({T,b,c,q,start,stop,L,U,S,F,H,isolated,nonisolated,adj,TVold,TVsel,correction,mismatch,isolatedFresh,sameEnd,ordered,overlap,marginMax});}
console.log(JSON.stringify({X,rows},null,2));
}],
  ["remote-margin-reuse", function(console) {
const X=1000000,a=[0],P=[0],A=new Int32Array(X+1),E=new Int32Array(X+1),mark=new Uint8Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;if(!E[d])E[d]=j;}}A[t]=a.length-1;}
function idx(z){let l=0,r=P.length-1;while(l<=r){let m=(l+r)>>1;if(P[m]===z)return m;if(P[m]<z)l=m+1;else r=m-1;}throw Error("prefix absent");}
function K(t){let l=0,r=P.length;while(l+1<r){let m=(l+r)>>1;if(P[m]<=t)l=m;else r=m;}return l;}
let S=new Map(),D=new Map(),both=0,iso=0,excluded=0,earlyPair=0,sameEnd=0,exactExpiryChecks=0;
for(let z=1;z+1<a.length;z++){let m=a[z]+a[z+1];if(m>=X)break;if(E[m]!==z+1)continue;let q=A[Math.floor((m+1)/3)]+2;if(q>=z){excluded++;continue;}if(E[m-1]>q||E[m+1]>q){earlyPair++;continue;}iso++;let j=E[m-1],l=E[m+1],i=idx(P[j]-m+1),k=idx(P[l]-m-1);if(j===l){sameEnd++;continue;}if(i===k||(k-i)*(l-j)<=0)throw Error("order");let start=[Math.min(i,k),Math.max(i,k)],end=[Math.min(j,l),Math.max(j,l)],rec={z,m,q,source:[a[z],a[z+1]],start,end,startValues:start.map(v=>P[v]),endValues:end.map(v=>P[v]),d:P[start[1]]-P[start[0]],e:P[end[1]]-P[end[0]],lengths:[j-i,l-k]};if(BigInt(m)>(BigInt(rec.d)+2n)**2n+1n||m>P[end[0]]+1)throw Error("expiry");if(rec.d+2<=X){exactExpiryChecks++;if(m>P[A[rec.d+2]-1]+1)throw Error("exact expiry");}for(let [mp,key] of [[S,start.join(",")],[D,end.join(",")]]){if(!mp.has(key))mp.set(key,[]);mp.get(key).push(rec)}}
function info(mp){let ex=[],max=0,reused=0;for(let v of mp.values()){max=Math.max(max,v.length);if(v.length>1){reused++;if(ex.length<6)ex.push(v);}}return {keys:mp.size,max,reused,ex}}
let sameSignStart=[],sameSignEnd=[];for(let v of S.values()){let signs=new Set(v.map(x=>Math.sign(x.e-x.d)));if(v.length>signs.size)sameSignStart.push(v)}
for(let v of D.values()){let signs=new Set(v.map(x=>Math.sign(x.e-x.d)));if(v.length>signs.size)sameSignEnd.push(v)}
console.log(JSON.stringify({X,iso,excluded,earlyPair,sameEnd,exactExpiryChecks,starts:info(S),ends:info(D),sameSignStartCount:sameSignStart.length,sameSignStartExample:sameSignStart[0],sameSignEndCount:sameSignEnd.length,sameSignEndExample:sameSignEnd[0]},null,2));
}],
  ["dyadic-births", function(console) {
const X=400000,a=[0],P=[0],A=new Int32Array(X+1),E=new Int32Array(X+1),chosen=new Uint8Array(X+1),mark=new Uint8Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);chosen[t]=1;let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;if(!E[d])E[d]=j;}}A[t]=a.length-1;}
function lo(b){return A[Math.max(0,Math.ceil(b)-1)]+1;}
function hi(c){return A[Math.floor(c)];}
function idx(z){let l=0,r=P.length-1;while(l<=r){let m=(l+r)>>1;if(P[m]===z)return m;if(P[m]<z)l=m+1;else r=m-1;}throw Error("prefix absent");}
function mom(r,s,p){let g=0;for(let j=r;j<s;j++)g+=(a[j+1]-a[j])**(-p);return g;}
let rows=[],evenExample=null,oddExample=null,reentry=null;
for(let n=100;n<=X/4;n++)if(chosen[n]&&!chosen[2*n]&&chosen[4*n]){reentry={a:n,double:2*n,quad:4*n,Edouble:E[2*n]};break;}
for(let seed of [100,500,2000,10000]){let b=seed,c=1.2*seed;for(let i=0;4*c<=X;i++,b*=2,c*=2){let r=lo(b),s=hi(c),rr=lo(2*b),ss=hi(2*c),N=Math.max(0,s-r+1),NN=Math.max(0,ss-rr+1),p=A[Math.floor(c/2)]+1,q=A[Math.floor(2*c/3)]+2,qn=A[Math.floor(4*c/3)]+2,qnn=A[Math.floor(8*c/3)]+2;
let retained=0,birth=0,usable=0,even=0,odd=0,edge=0,earlyBirth=0;const halves=new Map();
for(let j=rr;j<=ss;j++){let t=a[j];if(t%2===0&&chosen[t/2]&&t/2>=b&&t/2<=c){retained++;continue;}birth++;
let v=Math.floor(t/2);if(chosen[v])v++;if(v<b||v>c){edge++;continue;}if(chosen[v]||E[v]>p)throw Error("birth half");
if(j<=qn){earlyBirth++;continue;}usable++;if(E[t]<=q||E[t]<=qn)throw Error("persistent birth hole");
if(!halves.has(v))halves.set(v,[]);halves.get(v).push(t);if(t%2===0){even++;if(!evenExample){let e=E[v],k=idx(P[e]-v);evenExample={b,c,v,t,p,q,qn,witness:[k,e],witnessValues:[P[k],P[e]],targetRank:j};}}else{odd++;if(!oddExample){let e=E[v],k=idx(P[e]-v);oddExample={b,c,v,t,p,q,qn,witness:[k,e],witnessValues:[P[k],P[e]],targetRank:j};}}}
if(birth+retained!==NN||retained>N||edge>2||earlyBirth>2||usable!==even+odd||usable<birth-4)throw Error("count");
for(let [v,t] of halves){if(t.length>3||t.some(x=>Math.abs(x-2*v)>1))throw Error("half reuse");}
let H0=0,H1=0,F=0,transient=0,H2=0;let shortHalf=0,longHalf=0,shortException=0;let H=8,types={};for(let v of halves.keys()){let e=E[v],k=idx(P[e]-v),h=e-k;if(h<2||a[e]*h<b)throw Error("half length");if(h<=H){shortHalf++;types[h]=(types[h]||0)+1;if(e>A[Math.floor(c/h)]+h-1)throw Error("short rank");if(a[e]*h>c)shortException++;}else{longHalf++;if(e>A[Math.floor(c/(H+1))]+H)throw Error("long rank");}}
for(let t=Math.ceil(2*b);t<=Math.floor(2*c);t++){if(E[t]>q){H0++;if(E[t]<=qn){if(chosen[t])transient++;else F++;}}if(E[t]>qn){H1++;if(!chosen[t])throw Error("one-stage hole");}if(E[t]>qnn)H2++;}
if(H0!==H1+F+transient||transient>2||H2!==0)throw Error("hole evolution");
let g=mom(r,s,1),gg=mom(rr,ss,1),g2=mom(r,s,2),gg2=mom(rr,ss,2);if(gg>.5*g+2*birth+1e-8||gg2>.25*g2+2*birth+1e-8)throw Error("gap moment");let used=new Set(),persist=0,parentEdges=0;for(let j=rr;j<ss;j++){let t=a[j],u=a[j+1];if(t%2===0&&u%2===0&&chosen[t/2]&&chosen[u/2]){let k=A[t/2],l=A[u/2];if(k<r||l>s||l<=k||used.has(k))throw Error("parent edge");used.add(k);parentEdges++;if(l===k+1)persist++;}}if(persist<2*retained-N-1-birth)throw Error("persist count");
rows.push({seed,i,b,c,N,NN,retained,birth,usable,even,odd,distinctHalves:halves.size,edge,earlyBirth,H0,H1,F,transient,H2,shortHalf,longHalf,shortException,types,parentEdges,persist,g:+g.toFixed(9),gg:+gg.toFixed(9),g2:+g2.toFixed(9),gg2:+gg2.toFixed(9)});}
}
console.log(JSON.stringify({X,rows,evenExample,oddExample,reentry},null,2));
}],
  ["multiscale-stages", function(console) {
const X=400000,a=[0],P=[0],A=new Int32Array(X+1),E=new Int32Array(X+1),chosen=new Uint8Array(X+1),mark=new Uint8Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);chosen[t]=1;let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;if(!E[d])E[d]=j;}}A[t]=a.length-1;}
const rows=[];let overlapExample=null,scaledExamples={};
for(let k of [2,3,5,8]){for(let b of [1000,5000,20000,40000]){let c=Math.floor(b*(1+1/(2*k))),q=A[Math.floor(k*c/(k+1))]+k,r=Math.max(A[b-1]+1,q+1),s=A[c],N=Math.max(0,s-r+1);if(N<k||k*c>X)continue;
let layer=[],totalFresh=0,totalStale=0,totalRaw=0;
for(let h=1;h<=k;h++){let L=h*b,U=h*c,generated=0,fresh=0,stale=0,full=0;
for(let j=q+1;j<=s;j++){for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>U)break;if(d<L)continue;if(j-i!==h||j<r)throw Error("common source layer");generated++;if(E[d]>q){if(E[d]!==j)throw Error("fresh rank");fresh++;}else stale++;}}
for(let j=r+h-1;j<=s;j++){let d=P[j]-P[j-h];if(d<L||d>U)throw Error("full source block");full++;}
if(full!==N-h+1||generated<full||generated>full+h-1)throw Error("source count");
for(let t=L;t<=U;t++)if(E[t]>q&&E[t]<=s){let j=E[t];if(j<r||P[j]-P[j-h]!==t)throw Error("omitted source event");}
let residual=0,targetSelected=0,intermediate=0,intermediateBands=[];if(h>=2){for(let t=L;t<=U;t++){if(E[t]>s)residual++;if(chosen[t])targetSelected++;}for(let ell=2;ell<h;ell++){let v=A[Math.floor(U/ell)]-A[Math.ceil(L/ell)-1];intermediate+=v;intermediateBands.push({ell,v});}if(residual<targetSelected||residual>targetSelected+intermediate+h*(h-1)/2)throw Error("residual budget");}
layer.push({h,generated,full,fresh,stale,residual,targetSelected,intermediate,intermediateBands});totalFresh+=fresh;totalStale+=stale;totalRaw+=generated;}
if(totalStale>q*(q+1)/2||totalFresh+totalStale!==totalRaw)throw Error("budget");
let L=k*b,U=k*c,Q=Array(k+1);for(let h=k;h>=0;h--){let raw=A[Math.floor(U/(h+1))]+h;Q[h]=h===k?raw:Math.max(raw,Q[h+1]);}
let max=new Int32Array(U-L+1),bad=new Uint8Array(U-L+1),bits=new Int32Array(U-L+1),exampleByLength=new Map();
for(let j=1;j<=A[U];j++){for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>U)break;if(d<L)continue;let h=j-i;max[d-L]=Math.max(max[d-L],h);if(h<=k){if(j<=Q[h])bad[d-L]=1;bits[d-L]|=1<<h;if(!overlapExample&&h>=2){let key=d,prev=exampleByLength.get(key);if(prev&&prev.h!==h&&prev.h>=2){overlapExample={t:d,prior:prev,later:{h,i,j},oldQ:Q[k],earliest:E[d]};}else exampleByLength.set(key,{h,i,j});}}}}
let badCount=0,death=Array(k+1).fill(0),old=0,overlap=0;
for(let t=L;t<=U;t++){let h=max[t-L];if(h<1)throw Error("full mex");if(bad[t-L]){badCount++;continue;}if(h>k){old++;if(E[t]>Q[k])throw Error("long old");}else{if(E[t]<=Q[h]||E[t]>Q[h-1])throw Error("stage death");death[h]++;}let bit=bits[t-L]&~2;if(bit&&(bit&(bit-1)))overlap++;}
if(badCount>k*k)throw Error("bad bound");
let equal=0,cellMarkers=0,triplingBirth=null,triplingRetained=null,N3=null;
if(k>=3&&3*c<=X){for(let j=r+1;j<s-1;j++){let gm=a[j]-a[j-1],g=a[j+1]-a[j],gp=a[j+2]-a[j+1];let l=3*a[j],u=3*a[j+1],p1=a[j-1]+a[j]+a[j+1],p2=a[j]+a[j+1]+a[j+2];if((p1>=l&&p1<u)!==(g>=gm)||(p2>=l&&p2<u)!==(gp<g))throw Error("triple cell");cellMarkers+=Number(p1>=l&&p1<u)+Number(p2>=l&&p2<u);}
for(let j=r+1;j<s;j++)if(a[j]-a[j-1]===a[j+1]-a[j]){equal++;if(chosen[3*a[j]])throw Error("equal-gap selected");}
N3=A[3*c]-A[3*b-1];triplingRetained=0;for(let j=r;j<=s;j++)if(chosen[3*a[j]])triplingRetained++;triplingBirth=N3-triplingRetained;if(triplingBirth<N3-N+equal)throw Error("tripling births");}
rows.push({k,b,c,q,r,s,N,totalRaw,totalFresh,totalStale,layer,Q,badCount,death,old,overlap,equal,cellMarkers,N3,triplingRetained,triplingBirth});}}
for(let k=2;k<=8;k++){for(let j=k;j<a.length;j++){let t=P[j]-P[j-k];if(t>X)break;if(t%k===0&&chosen[t/k]){scaledExamples[k]={t,center:t/k,terms:a.slice(j-k+1,j+1)};break;}}}
console.log(JSON.stringify({X,rows,overlapExample,scaledExamples},null,2));
}],
  ["shared-old-resource", function(console) {
const X=400000,a=[0],P=[0],A=new Int32Array(X+1),E=new Int32Array(X+1),mark=new Uint8Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;if(!E[d])E[d]=j;}}A[t]=a.length-1;}
let rows=[],groups=[];
for(let k of [3,5,8,12])for(let b of [1000,5000,20000]){let c=Math.floor(b*(1+1/(3*k))),q=A[Math.floor(k*c/(k+1))]+k,r=Math.max(A[b-1]+1,q+1),s=A[c];if(s-r+1<k||k*c>X)continue;let Kmax=Math.ceil(3*k/2)-1,pc=Math.min(q,A[Math.floor(2*a[s]/3)]+Kmax),ann=0,allCharged=new Set(),wholeCharged=new Set(),lb=0,wholeLB=0,annLB=0,stale=0,staleShort=0,staleLong=0,sourceN=s-r+1;for(let j=1;j<=q;j++)if(3*a[j]>2*a[r]&&a[j]<a[r])ann++;
for(let h=2;h<=k;h++){let L=h*a[r],U=h*a[s],W=U-L,K=Math.ceil(3*h/2)-1,qp=Math.min(q,A[Math.floor(U/(K+1))]+K),shortEnd=new Int32Array(W+1),shortLength=new Int32Array(W+1);
for(let j=1;j<=q;j++)for(let i=j-1;i>=0;i--){let t=P[j]-P[i];if(t>U)break;if(t<L)continue;let ell=j-i;if(ell<=h)throw Error("old length");if(ell<=K){shortEnd[t-L]=j;shortLength[t-L]=ell;}}
let markers=[],F=0,S=0,Z=0,H=0,shortCount=0,shortRegular=new Set(),shortExcept=0,whole=0;
for(let j=r;j<=s;j++){let m=P[j]-P[j-h];if(m<L||m>U)continue;markers.push(m);if(E[m]<=q)S++;else{if(E[m]!==j)throw Error("fresh marker");F++;}}
for(let t=L;t<=U;t++){if(E[t]>q){H++;if(E[t]>s)Z++;}else if(shortEnd[t-L]){shortCount++;let j=shortEnd[t-L],ell=shortLength[t-L];if(a[j]*ell>U)shortExcept++;else{if(shortRegular.has(j)||3*a[j]<=2*a[r]||a[j]>=a[r])throw Error("short ann band");shortRegular.add(j);}}else{if(E[t]>qp||E[t]>pc||wholeCharged.has(t))throw Error("whole cutoff");wholeCharged.add(t);whole++;}}
if(H!==F+Z||markers.length<sourceN-h+1||shortRegular.size+shortExcept!==shortCount)throw Error("identity");
for(let i=1;i<markers.length;i++)if(markers[i]-markers[i-1]<h)throw Error("spacing");
let demand=Math.max(0,Math.floor(h/2)*(markers.length-2)-Z),charged=new Map(),interior=0,partialLong=0;
for(let m of markers){if(m-L<h-1||U-m<h-1)continue;interior++;for(let t=m-h+1;t<=m+h-1;t++){if(t===m)continue;if(E[t]>s)continue;if(E[t]>q)throw Error("other marker in radius");if(!shortEnd[t-L]){if(E[t]>qp||E[t]>pc)throw Error("partial cutoff");charged.set(t,(charged.get(t)||0)+1);partialLong++;}}}
for(let [t,v] of charged){if(v>2||allCharged.has(t)||!wholeCharged.has(t))throw Error("reuse");allCharged.add(t);}
let stShort=0,stLong=0;for(let m of markers)if(E[m]<=q){stale++;if(shortEnd[m-L]){stShort++;staleShort++;}else{stLong++;staleLong++;if(allCharged.has(m)||!wholeCharged.has(m))throw Error("stale overlap");allCharged.add(m);}}
let cap=0,exceptCap=0;for(let ell=h+1;ell<=K;ell++){cap+=Math.floor(W/ell)+1;exceptCap+=ell-1;}
let wl=Math.max(0,W+1-F-Z-cap),al=Math.max(0,W+1-F-Z-ann-exceptCap);if(charged.size<demand||whole<wl||whole<al||shortExcept>exceptCap||shortRegular.size>ann)throw Error("long lower");
lb+=demand;wholeLB+=wl;annLB+=al;
rows.push({b,c,k,h,K,q,qp,L,U,C:markers.length,F,S,Z,H,interior,partialLong,distinct:charged.size,demand,whole,wl,al,shortCount,shortRegular:shortRegular.size,shortExcept,stShort,stLong});}
if(staleShort>Kmax*ann||allCharged.size<lb+Math.max(0,stale-Kmax*ann)||wholeCharged.size<Math.max(wholeLB,annLB,allCharged.size)||wholeCharged.size>pc*(pc+1)/2)throw Error("global resource");
groups.push({b,c,k,q,pc,ann,Kmax,sourceN,lb,wholeLB,annLB,stale,staleShort,staleLong,charged:allCharged.size,wholeCharged:wholeCharged.size,cap:pc*(pc+1)/2});}
console.log(JSON.stringify({X,rows,groups},null,2));
}],
  ["raw-floor-rows", function(console) {
const X=400000,a=[0],P=[0],A=new Int32Array(X+1),E=new Int32Array(X+1),mark=new Uint8Array(X+1),chosen=new Uint8Array(X+1);
for(let t=1;t<=X;t++){if(!mark[t]){a.push(t);P.push(P.at(-1)+t);chosen[t]=1;let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;mark[d]=1;if(!E[d])E[d]=j;}}A[t]=a.length-1;}
function K(t){let l=0,r=P.length;while(l+1<r){let m=(l+r)>>1;if(P[m]<=t)l=m;else r=m;}return l;}
const eps=.1,H0=16,Harm=Array.from({length:2*H0},(_,i)=>1/(i+1)).reduce((a,b)=>a+b,0);
let rows=[],profiles=[];
for(let T of [1000,5000,10000,50000,100000]){const U=2*T,kt=K(T),ku=K(U),p=A[Math.floor(.8*T)],rhigh=A[Math.ceil(.2*T)-1]+1,rfar=K(4*T)+1;
let c1=new Int32Array(A[U]+1),c2=new Int32Array(A[U]+1),b1=new Int32Array(A[U]+1),b2=new Int32Array(A[U]+1);
for(let j=1;j<=A[U];j++)for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>U)break;let bad=10*a[j]>11*a[i+1];c2[j]++;b2[j]+=bad;if(d<=T){c1[j]++;b1[j]+=bad;}}
for(let [name,l,r] of [["all",1,A[U]],["old",1,p],["high",rhigh,A[U]],["far",rfar,A[U]]]){let rec={T,name,l,r,kt,ku};let Cmacro=0;
for(let [tag,Y,c,b] of [["T",T,c1,b1],["2T",U,c2,b2]]){let ky=K(Y),R=0,C=0,H=0,bad=0,early=0;for(let j=l;j<=r;j++){R+=c[j];bad+=b[j];if(j<=ky)early+=c[j];else if(a[j]<=Y){C+=Math.floor(Y/a[j]);H+=1/a[j];}}
let bound=early+bad+eps*Y*H+Y/H0+eps*Y*Harm+2*H0;if(R<C||R-C>bound+1e-8)throw Error("floor estimate");
rec[tag]={R,C,H:+H.toFixed(9),bad,early,error:R-C,bound:+bound.toFixed(6)};}
for(let j=Math.max(l,kt+1);j<=r;j++)Cmacro+=Math.floor(U/a[j])-Math.floor(T/a[j]);
rec.macroRaw=rec["2T"].R-rec.T.R;rec.macroFloor=Cmacro;rows.push(rec);}
for(let c of [2,4])if(K(c*T)>c*(K(T)+1))throw Error("scale");
let band1=[T,Math.floor(1.1*T)],band2=[2*T,Math.floor(2.2*T)];let stats=[];
for(let [L,R] of [band1,band2]){let raw=0,distinct=0,sel=0,C=0;for(let j=1;j<=p;j++){for(let i=j-1;i>=0;i--){let t=P[j]-P[i];if(t>R)break;if(t>=L)raw++;}if(j>kt)C+=Math.floor(R/a[j])-Math.floor((L-1)/a[j]);}for(let t=L;t<=R;t++){if(E[t]<=p)distinct++;if(chosen[t])sel++;}
if(R-L+1-distinct<sel)throw Error("singleton hole");
stats.push({L,R,raw,distinct,sel,floor:C,dupRate:+((raw-distinct)/(R-L+1)).toFixed(9),rawRate:+(raw/(R-L+1)).toFixed(9)});}
profiles.push({T,p,kt,stats});}
console.log(JSON.stringify({X,eps,H0,rows,profiles},null,2));
}],
  ["singleton-only-diagnostic", function(console) {
const a=[1];let P=1,rows=[];
for(let step=0;step<6;step++){let N=a.length,B=P+1;if(B>500000)break;let forbidden=new Set(),suffix=0;for(let i=a.length-1;i>=0;i--){suffix+=a[i];forbidden.add(B+suffix);}
let oldP=P,add=0;for(let v=B;v<2*B;v++){if(forbidden.has(v))continue;if(v>P+1)throw Error("span bound");a.push(v);P+=v;add++;}
if(add!==B-N||a[N]!==B)throw Error("exact block cardinality");
let missing=null,firstHole=null;if(a.length<=1000){let D=new Set();for(let j=0;j<a.length;j++){let t=0;for(let i=j;i>=0;i--){t+=a[i];D.add(t);}}
let sel=new Set(a);for(let j=0;j<a.length;j++){let t=0;for(let i=j;i>=0;i--){t+=a[i];if(i<j&&sel.has(t))throw Error("singleton");}}
firstHole=1;while(D.has(firstHole))firstHole++;missing=P-D.size;}
let gapLower=Math.max(0,P-(2*B-1)-a.length*(a.length+1)/2);
rows.push({step,oldN:N,oldP,B,add,newN:a.length,newP:P,upperDensity:+(a.length/(2*B-1)).toFixed(9),lowerDensity:+(a.length/P).toFixed(9),permanentMissingLower:gapLower,missing,firstHole});}
console.log(JSON.stringify({rows},null,2));
}],
];
for (const [name,run] of checks) {
  const out=[];
  run({log(message){out.push(String(message));}});
  if(out.length!==1) throw Error("Unexpected replay output: "+name);
  const actual=JSON.parse(out[0]);
  if(JSON.stringify(actual)!==JSON.stringify(expected[name])) throw Error("Mismatch: "+name);
  console.log("PASS "+name);
}
console.log("All "+checks.length+" replays matched.");
