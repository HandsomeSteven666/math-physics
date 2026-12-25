'use strict';
// Standalone Node.js replay of selected finite mathematical certificates.
// Each case regenerates the actual greedy sequence; finite checks are not asymptotic proof.
const results={};

// shared terminal cells
(function(console){
const X=450000,a=[0],P=[0],E=new Int32Array(X+1),Len=new Int32Array(X+1),A=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!E[t]){a.push(t);P.push(P.at(-1)+t);let j=a.length-1;for(let i=j-1;i>=0;i--){let d=P[j]-P[i];if(d>X)break;if(!E[d]){E[d]=j;Len[d]=j-i;}}}A[t]=a.length-1;}
const N=a.length-1;
function lower(t){let l=0,r=N+1;while(l<r){let m=(l+r)>>1;if(P[m]<t)l=m+1;else r=m;}return l;}
function upper(t){let l=0,r=N+1;while(l<r){let m=(l+r)>>1;if(P[m]<=t)l=m+1;else r=m;}return l;}
function K(t){return upper(t)-1;}
function f(t){return a[lower(t)];}
let checks=0,cellChecks=0,exactWitness=0,firstMulti=null,firstNonSingleton=null,rows=[];
for(let M of [10,20,40,80,120,160,200,250,300,400,500].filter(i=>P[i]<=X)){
let T=P[M],n=A[T],cell=1,late=0,counts=new Int32Array(n+1),last=new Int32Array(n+1),lastCell=new Int32Array(n+1),v=new Int32Array(n+1),lateCell=new Int32Array(M+1);
for(let e=1,j=0;e<=n;e++){while(j<M&&16*(e-(j+1))>a[j+1])j++;v[e]=j;}
for(let t=1;t<=T;t++){while(P[cell]<t)cell++;let e=E[t];if(e<cell)throw Error("earliest time");
if(16*(e-cell)>a[cell]){late++;counts[e]++;lateCell[cell]++;exactWitness++;
let j=v[e];if(cell>j||j>=e)throw Error("source eligibility");
if(last[e]){if(t-last[e]<f(P[e]-P[j]))throw Error("spacing");if(lastCell[e]!==cell&&!firstMulti)firstMulti={e,one:{t:last[e],cell:lastCell[e],length:Len[last[e]]},two:{t,cell,length:Len[t]},eligible:v[e]};if(lastCell[e]!==cell&&Len[t]>=2&&Len[last[e]]>=2&&!firstNonSingleton)firstNonSingleton={e,one:{t:last[e],cell:lastCell[e],length:Len[last[e]]},two:{t,cell,length:Len[t]},eligible:v[e]};}
last[e]=t;lastCell[e]=cell;}}
let integral=[0],cap=[0];for(let e=1;e<=n;e++){
let j=v[e],c=j?e-K(P[e]-P[j]-1)-1:0;
if(c<0||counts[e]>c||c>Math.max(0,j-1))throw Error("global row");
if(j&&P[e]-P[j]<=a[j]*a[j]/16)throw Error("delay shift");
integral.push(integral.at(-1)+j);cap.push(cap.at(-1)+c);
}
for(let j=1;j<=M;j++){
let b=a[j],H=Math.floor(b/16),ub=K(b-1)+1+H;for(let r=1;r<=H;r++)ub+=b/f(r*b);
if(b-lateCell[j]>ub+1e-9)throw Error("cell lag");cellChecks++;
}
let minFrac=1;for(let j=1;j<=M;j++)if(j>=10)minFrac=Math.min(minFrac,lateCell[j]/a[j]);
for(let L of [0,1,2,4,8,16,32,Math.floor(.05*T/n)]){
let q=A[Math.floor(T/(L+1))]+L,Q=Math.min(q,n),J=v[Q],long=0,short=0,tail=0;
for(let t=1;t<=T;t++){let j=lower(t),e=E[t];if(16*(e-j)>a[j]){if(Len[t]>L){long++;if(e>q||j>J)throw Error("long bound");}else short++;if(j>J)tail++;}}
let tri=0;for(let j=1;j<=M;j++)tri+=Math.max(0,Q-Math.floor(j+a[j]/16));
if(tri!==integral[Q]||long>cap[Q]||tail>short||short>L*n)throw Error("combined");
checks++;
if(L===1||L===8||L===Math.floor(.05*T/n))rows.push({M,T,n,L,q,Q,J,PJ:P[J],late,long,short,tail,integral:tri,exactCap:cap[Q],minLateFractionFromRank10:minFrac});
}
}
console.log(JSON.stringify({X,checks,cellChecks,exactWitness,firstMulti,firstNonSingleton,rows},null,2));
})({log:s=>{results["shared_terminal_cells"]=JSON.parse(s);}});

// strict row dissipation
(function(console){
const X=600000,U=1200000,a=[0],P=[0],seen=new Uint8Array(U+1),raw=new Uint32Array(X+1);for(let t=1;t<=U;t++)if(!seen[t]){a.push(t);P.push(P.at(-1)+t);for(let i=a.length-2;i>=0;i--){let z=P.at(-1)-P[i];if(z>U)break;seen[z]=1;if(z<=X)raw[z]++}}let R=[0];for(let t=1;t<=X;t++){if(!raw[t])throw Error("coverage");R.push(R[t-1]+raw[t])}function ub(z,arr){let l=0,r=arr.length;while(l<r){let m=(l+r)>>1;if(arr[m]<=z)l=m+1;else r=m}return l-1}function inv(i,t){let j=ub(P[i-1]+t,P);if(j+1>=P.length)throw Error("need next term");return j-i+1+(P[i-1]+t-P[j])/a[j+1]}function rat(i,t){let j=ub(P[i-1]+t,P),d=BigInt(a[j+1]),n=BigInt(j-i+1)*d+BigInt(P[i-1]+t-P[j]);return [n,d]}let checks=[];for(let x of [100,1000,10000,100000,600000])for(let y of [Math.floor(x/4),Math.floor(x/8),Math.floor(x**.65),Math.floor(x**.8)].filter(y=>y>0&&4*y<=x)){let p=ub(x,a),q=ub(y,a),w=0,v=0,loss=0,third=0,wmin=Infinity;for(let i=1;i<=p;i++){let z=inv(i,x),b=inv(i,y),d=b/y-z/x;w+=z;v+=b;loss+=d;if(z>=4){let f=z**3/(8*x*x);third+=f;wmin=Math.min(wmin,d-f);let [zn,zd]=rat(i,x),[bn,bd]=rat(i,y),xx=BigInt(x),yy=BigInt(y);if(8n*xx*zd*zd*(bn*zd*xx-zn*bd*yy)<zn*zn*zn*bd*yy)throw Error("exact row")}}let bound=Math.max(0,R[x]-4*p)**3/(8*x*x*p*p)-p/y,observed=R[y]/y-R[x]/x;if(observed+1e-10<bound||loss+1e-10<third||v/y-R[y]/y>p/y+1e-10)throw Error("total");let XX=BigInt(x),YY=BigInt(y),PP=BigInt(p),RR=BigInt(Math.max(0,R[x]-4*p));if(8n*XX*PP*PP*(BigInt(R[y])*XX-BigInt(R[x])*YY+PP*XX)<RR**3n*YY)throw Error("exact total");checks.push({x,y,p,q,Rx:R[x],Ry:R[y],observed,bound,rowLoss:loss,cubic:third,minRowSlack:wmin})}console.log(JSON.stringify({checks,selected:ub(X,a),next:a[ub(X,a)+1]},null,2))
})({log:s=>{results["strict_row_dissipation"]=JSON.parse(s);}});

// log density
(function(console){
const T=600000,a=[0],P=[0],seen=new Uint8Array(T+1),raw=new Uint32Array(T+1);
for(let t=1;t<=T;t++)if(!seen[t]){a.push(t);P.push(P.at(-1)+t);for(let i=a.length-2;i>=0;i--){let z=P.at(-1)-P[i];if(z>T)break;seen[z]=1;raw[z]++}}
let R=new Float64Array(T+1),A=new Uint32Array(T+1),rank=0;
for(let t=1;t<=T;t++){if(!raw[t])throw Error("coverage");if(a[rank+1]===t)rank++;A[t]=rank;R[t]=R[t-1]+raw[t]}
let reports=[];
for(let c of [1,2,4,8,16,32,64,128,256]){
 let B=(128n*BigInt(c)**3n)**2n,cut=2n*B,rep=[],nlow=0,logmass=0,active=0,small=0,giant=0,longRun=0,run=0;
 for(let t=1;t<=T;t++)if(A[t]**2<=c*c*t){nlow++;logmass+=1/t;if(!rep.length||t>=4*rep.at(-1))rep.push(t);if(t>=4*rep.at(-1))throw Error("cover")}
 let last=0;
 for(let x of rep){if(x<4*last)throw Error("spacing");if(last){let p=BigInt(A[x]),xx=BigInt(x),yy=BigInt(last),rx=BigInt(R[x]),ry=BigInt(R[last]),rr=rx>4n*p?rx-4n*p:0n;if(8n*xx*p*p*(ry*xx-rx*yy+p*xx)<rr**3n*yy)throw Error("R574");if(yy>=cut){active++;if(xx*B<=yy*yy){small++;run++;longRun=Math.max(longRun,run);if(128n*BigInt(c)**2n*xx**2n*(ry*xx-rx*yy)<rx**3n*yy)throw Error("R575");}else {giant++;run=0}}}last=x}
 if(longRun>130*c*c)throw Error("run");
 reports.push({c,threshold:cut.toString(),nlow,logmass,representatives:rep,active,small,giant,longRun})
}
console.log(JSON.stringify({T,totalSelected:A[T],reports},null,2))
})({log:s=>{results["log_density"]=JSON.parse(s);}});

// inverse cut load
(function(console){
const X=200000,q=1200,a=[0],P=[0],mark=new Uint8Array(X+1);
for(let t=1;t<=X&&a.length<=q;t++)if(!mark[t]){let e=a.length;a.push(t);P.push(P[e-1]+t);for(let i=e-1;i>=0;i--){let u=P[e]-P[i];if(u>X)break;mark[u]=1;}}
if(a.length!==q+1)throw Error("horizon");
const T=P[q],last=new Int32Array(T+1),prevI=new Int32Array(T+1),first=new Int32Array(T+1),W=new Float64Array(q+2),C=new Float64Array(q+2),U=new Float64Array(q+2);let distinct=0,union=0,overlap=0,far=0,unionLower=0,minStartGap=q,minEndGap=q;
function add(D,i,j,w){D[i+1]+=w;D[j+1]-=w;}
for(let j=1;j<=q;j++)for(let i=0;i<j;i++){const t=P[j]-P[i],w=1/t,b=last[t];add(W,i,j,w);
if(!b){first[t]=j;distinct++;add(C,i,j,w);add(U,i,j,w);union++;}else{if(i-prevI[t]<2||j-b<2)throw Error("singleton gap");minStartGap=Math.min(minStartGap,i-prevI[t]);minEndGap=Math.min(minEndGap,j-b);const k=Math.max(i,b); add(U,k,j,w); const v=(P[j]-P[k])/t;union+=v;overlap+=1-v;far+=v;const lb=Math.min(1,(a[b+1]+a[b+2])/t);if(v+1e-12<lb)throw Error("singleton union lower");unionLower+=lb;if(Math.abs(v-Math.min(1,(P[j]-P[b])/t))>1e-12)throw Error("union");}
last[t]=j;prevI[t]=i;}
for(let s=1;s<=q;s++){W[s]+=W[s-1];C[s]+=C[s-1];U[s]+=U[s-1];if(C[s]>U[s]+1e-9||U[s]>W[s]+1e-9)throw Error("ordering");}
let sw=0,sc=0,su=0;for(let s=1;s<=q;s++){sw+=a[s]*W[s];sc+=a[s]*C[s];su+=a[s]*U[s];if(W[s]>8+1e-9)throw Error("bound");}
const raw=q*(q+1)/2;
if(Math.abs(sw-raw)>1e-5||Math.abs(sc-distinct)>1e-5||Math.abs(su-union)>1e-5||Math.abs(raw-distinct-overlap-far)>1e-5)throw Error("mass");
let rows=[];for(let s of [10,20,50,100,200,400,600]){
let lo=0,hi=0,tail=0;let eps=.05,M=16,L=2;for(let i=0;i<s;i++)for(let j=s;j<=q;j++){let t=P[j]-P[i];if(t<=eps*s*s)lo+=1/t;if(t>M*s*s)hi+=1/t;if(j>L*s)tail+=1/t;}
if(lo>4*eps+1e-9||hi>5/Math.sqrt(M)+1e-9||tail>4/L+1e-9)throw Error("tails");
if(2*s<=q&&W[s]+1e-9<s/(4*a[2*s]))throw Error("lower");
let b=a[Math.floor(s/2)],bound=16*(s/b)*(1+Math.max(0,Math.log(b/s)));if(W[s]>bound+1e-9)throw Error("upper");
rows.push({s,a:a[s],raw:+W[s].toFixed(9),canonical:+C[s].toFixed(9),union:+U[s].toFixed(9),overlap:+(W[s]-U[s]).toFixed(9),extraUnion:+(U[s]-C[s]).toFixed(9),lo:+lo.toFixed(9),hi:+hi.toFixed(9),tail:+tail.toFixed(9)});}
console.log(JSON.stringify({q,Pq:T,aq:a[q],raw,distinct,canonicalMass:+sc.toFixed(6),unionMass:+su.toFixed(6),overlap:+overlap.toFixed(6),extraUnion:+far.toFixed(6),singletonUnionLower:+unionLower.toFixed(6),minStartGap,minEndGap,rows},null,2));
})({log:s=>{results["inverse_cut_load"]=JSON.parse(s);}});

// canonical repair
(function(console){
const X=600000,a=[0],P=[0],E=new Int32Array(X+1),I=new Int32Array(X+1),A=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!E[t]){let e=a.length;a.push(t);P.push(P[e-1]+t);for(let i=e-1;i>=0;i--){let u=P[e]-P[i];if(u>X)break;if(!E[u]){E[u]=e;I[u]=i;}}}A[t]=a.length-1;}
const harm=new Float64Array(a.length);for(let i=1;i<a.length;i++)harm[i]=harm[i-1]+1/a[i];
let rows=[],reuse=null;
for(let s of [100,200,300,400,500,600]){let T=P[s];if(T>X)continue;let H=0,cross=0,pure=0,C=0,allC=0,ends=new Int32Array(A[T]+1);
for(let t=1;t<=T;t++){if(I[t]<s&&E[t]>=s)allC+=1/t;if(E[t]>s){H++;ends[E[t]]++;if(I[t]<s){cross++;C+=1/t;}else pure++;}}
if(H!==cross+pure||cross>T*C+1e-8||pure>T*(harm[A[T]]-harm[s])+1e-6)throw Error("hole partition");
if(s>=512&&H*512<T)throw Error("terminal holes");
let r=s,N=0;while(r<A[T]&&N<Math.ceil(H/2)){r++;N+=ends[r];}let tests=[];
for(let cap of [r,A[T]])for(let K of [2,4,16,2048]){let p=Math.min(cap,A[Math.min(X,K*cap)]),crossN=0,pureN=0,kept=0,charge=0;
for(let t=1;t<=T;t++)if(E[t]>s&&E[t]<=cap){if(I[t]<s){crossN++;charge+=1/t;}else{pureN++;if(I[t]+1<=p)kept++;}}
let loss=pureN-kept;if(loss>T/K+1e-7||kept>T*Math.max(0,harm[p]-harm[s])+1e-6)throw Error("peel");if(crossN>T*charge+1e-7)throw Error("cross");
let p2=Math.min(p,A[Math.min(X,2*p)]),keep2=0;for(let t=1;t<=T;t++)if(E[t]>s&&E[t]<=cap&&I[t]>=s&&I[t]+1<=p2)keep2++;
if(keep2>kept||kept-keep2>T/2+1e-7||keep2>T*Math.max(0,harm[p2]-harm[s])+1e-6)throw Error("depth");
tests.push({cap,K,p,p2,crossN,pureN,kept,keep2,loss2:kept-keep2,tailHarm:+Math.max(0,harm[p2]-harm[s]).toFixed(9)});}
rows.push({s,T,H,cross,pure,crossLoad:+C.toFixed(9),allCanonicalLoad:+allC.toFixed(9),afterHarm:+(harm[A[T]]-harm[s]).toFixed(9),r,tests});}
// Explicit same-canonical-witness reuse across two nested cuts. It is not disjoint automatically.
for(let t=1;t<=P[200];t++)if(I[t]>=300&&E[t]-I[t]>=2){reuse={t,start:I[t],end:E[t],cuts:[200,300],T1:P[200],T2:P[300]};break;}
if(!reuse)throw Error("reuse sample");
let seen=new Map(),disjointReuse=null;
for(let t=Math.floor(P[200]/2)+1;t<=P[200];t++)if(I[t]>=400&&E[t]-I[t]>=2)seen.set(I[t],t);
for(let t=Math.floor(P[400]/2)+1;t<=P[400];t++)if(I[t]>=400&&E[t]-I[t]>=2&&seen.has(I[t])){const u=seen.get(I[t]);disjointReuse={start:I[t],t1:u,end1:E[u],t2:t,end2:E[t],cuts:[200,400],T1:P[200],T2:P[400]};break;}
if(!disjointReuse)throw Error("disjoint start reuse");
console.log(JSON.stringify({horizon:X,rows,reuse,disjointReuse},null,2));
})({log:s=>{results["canonical_repair"]=JSON.parse(s);}});

// reverse cut injection
(function(console){
const X=150000,a=[0],P=[0],E=new Int32Array(X+1),I=new Int32Array(X+1),A=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!E[t]){let e=a.length;a.push(t);P.push(P[e-1]+t);for(let i=e-1;i>=0;i--){let u=P[e]-P[i];if(u>X)break;if(!E[u]){E[u]=e;I[u]=i;}}}A[t]=a.length-1;}
let rows=[];
for(let s of [50,100,200,300])for(let T of [Math.max(a[s+1],4*s),12*s,P[s]]){if(T>X||T>s*a[s+1])throw Error("domain");let q=A[T],mp=Math.min(s,Math.floor(T/a[s+1])),mc=Math.min(s,Math.floor(2*T/s));let Up=0,Uc=0,W=0;
for(let e=s;e<=q;e++)for(let i=0;i<s;i++){let w=1/(P[e]-P[i]);W+=w;if(i>=s-mp)Up+=w;if(i>=s-mc)Uc+=w;}
if(mp&&Up>12*(mp/s)*(1+Math.log(s/mp))+1e-8)throw Error("local bound");
if(mc&&Uc>12*(mc/s)*(1+Math.log(s/mc))+1e-8)throw Error("local bound");
let H=0,cross=0,crossW=0,ends=new Int32Array(q+1);
for(let t=1;t<=T;t++)if(E[t]>s){H++;ends[E[t]]++;if(I[t]<s){cross++;crossW+=1/t;if(s-I[t]>mc)throw Error("cross support");}}
if(crossW>Uc+1e-9||cross>T*Uc+1e-6)throw Error("cross cap");
let r=s,z=0;while(r<q&&z<Math.ceil(H/2)){z+=ends[++r];}
let tests=[];
for(let cap of [r,q]){let p=cap,p1=Math.min(p,A[Math.min(X,2*p)]),p2=Math.min(p1,A[Math.min(X,2*p1)]);for(let b of [cap,p2]){
let countByEnd=new Int32Array(q+1),list=[];let N=0,recip=0,relSum=0,near=0,weight=0,oldAbs=0;
for(let t=1;t<=T;t++)if(E[t]>s&&E[t]<=cap&&I[t]>=s&&I[t]+1<=b){N++;let e=E[t],i=I[t];let m=++countByEnd[e];if(m>mp)throw Error("endpoint cap");let k=s-m;let den=P[e]-P[k];if(P[s]-P[k]>T||den>P[e]-P[s]+T)throw Error("relative denom");weight+=1/den;recip+=1/(P[e]-P[s]+T);oldAbs+=1/P[e];relSum+=P[e]-P[s]+T;if(P[i]-P[s]<=2*T)near++;list.push({j:i+1,t});}
let L=Math.max(0,b-s),sumCap=T*L*(L-1)/2+2*T*N;
if(weight>Up+1e-8||recip>weight+1e-8||oldAbs>W+1e-8||relSum>sumCap)throw Error("injection/cap");
if(N&&N*N>recip*relSum+1e-4)throw Error("CS");if(N*N>Up*sumCap+1e-4)throw Error("load");
if(near>4*T*Up+1e-6)throw Error("near");
if(H> T*Uc+2*T*Up+(q-s)*Math.sqrt(T*Up/2)+1e-6)throw Error("H bound");
if(N&&P[b]-P[s]+2*T+1e-6<N/Up)throw Error("prefix span");
tests.push({cap,b,N,recip:+recip.toFixed(9),assigned:+weight.toFixed(9),near,relSum,sumCap});}}
rows.push({s,T,q,H,cross,mp,mc,Up:+Up.toFixed(9),Uc:+Uc.toFixed(9),W:+W.toFixed(9),tests});}
console.log(JSON.stringify({horizon:X,rows},null,2));
})({log:s=>{results["reverse_cut_injection"]=JSON.parse(s);}});

// recovery and budget
(function(console){
const X=600000,a=[0],P=[0],E=new Int32Array(X+1),I=new Int32Array(X+1),A=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!E[t]){let e=a.length;a.push(t);P.push(P[e-1]+t);for(let i=e-1;i>=0;i--){let u=P[e]-P[i];if(u>X)break;if(!E[u]){E[u]=e;I[u]=i;}}}A[t]=a.length-1;}
const q=1200,Tmax=P[q],last=new Int32Array(Tmax+1),W=new Float64Array(q+2),C=new Float64Array(q+2),U=new Float64Array(q+2);
function add(D,i,j,w){D[i+1]+=w;D[j+1]-=w;}
for(let j=1;j<=q;j++)for(let i=0;i<j;i++){const t=P[j]-P[i],w=1/t,b=last[t];add(W,i,j,w);if(!b){add(C,i,j,w);add(U,i,j,w);}else add(U,Math.max(i,b),j,w);last[t]=j;}
let Z=new Float64Array(q+1),S=new Float64Array(a.length);for(let j=1;j<a.length;j++)S[j]=S[j-1]+1/a[j];
for(let s=1;s<=q;s++){W[s]+=W[s-1];C[s]+=C[s-1];U[s]+=U[s-1];Z[s]=Z[s-1]+W[s]/s;}
let budget=[];for(let M of [1,10,50,100,200,500])for(let N of [200,400,600])if(M<=N){let z=Z[N]-Z[M-1],lo=(S[2*N+1]-S[2*M-1])/8;if(z+1e-8<lo)throw Error("lower");for(let L of [2,3,8]){let hi=12*(S[Math.floor(L*N/2)]-S[Math.max(1,Math.floor(M/2))-1])+8/L+(M===1?1:0);if(z>hi+1e-8)throw Error("upper");}budget.push({M,N,z:+z.toFixed(9),lower:+lo.toFixed(9)});}
let mod=0,maxRatio=0;for(let s=1;s<q;s++)for(let d=1;d<=Math.min(s,q-s);d++){let r=s+d,B=20*d/s*(1+Math.log(s/d));for(let f of [W,C,U]){const diff=Math.abs(f[r]-f[s]);if(diff>B+1e-8)throw Error("modulus");maxRatio=Math.max(maxRatio,diff/B);mod++;}}
let recover=[];
for(let s of [100,200,300,400,500,600]){const T=P[s],p=A[T],ends=new Int32Array(p+1);let H=0;for(let t=1;t<=T;t++)if(E[t]>s){H++;ends[E[t]]++;}let r=s,z=0;while(r<p&&z<Math.ceil(H/2))z+=ends[++r];for(let cap of [r,p]){const b1=Math.min(cap,A[Math.min(X,2*cap)]),b2=Math.min(b1,A[Math.min(X,2*b1)]);for(let b of [cap,b2]){let N=0;for(let t=1;t<=T;t++)if(E[t]>s&&E[t]<=cap&&I[t]>=s&&I[t]+1<=b)N++;if(!N)continue;let th=N/T,L=Math.floor(th*a[s+1]/2),j0=s+L+1;if(j0>b)throw Error("tail empty");let tail=S[b]-S[j0-1];if(tail+1e-8<th/2)throw Error("tail");let r0=Math.floor(j0/2),r1=Math.floor(b/2),Hbound=1+Math.log(r1/r0),load=0,measure=0,highWeight=0,threshold=th/(32*Hbound);for(let r=r0;r<=r1;r++){let br=r/(4*a[2*r]);if(br>1/8+1e-9)throw Error("b upper");load+=br/r;if(br>=threshold){measure+=1/r;highWeight+=br/r;if(a[2*r]/(2*r)>4*Hbound/th+1e-6)throw Error("good ratio");}}
if(load+1e-8<th/16||measure+1e-8<th/4||highWeight+1e-8<th/32)throw Error("recovery");
recover.push({s,T,cap,b,N,theta:+th.toFixed(9),r0,r1,tailHarm:+tail.toFixed(9),goodMeasure:+measure.toFixed(9),weighted:+load.toFixed(9),threshold:+threshold.toFixed(9)});}}}
console.log(JSON.stringify({horizon:X,q,budget,mod,maxRatio:+maxRatio.toFixed(9),recover},null,2));
})({log:s=>{results["recovery_and_budget"]=JSON.parse(s);}});

// reflected flux
(function(console){
const X=50000,a=[0],P=[0],A=new Int32Array(X+1),E=new Int32Array(X+1),I=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!E[t]){let n=a.length;a.push(t);P.push(P[n-1]+t);for(let i=n-1;i>=0;i--){let u=P[n]-P[i];if(u>X)break;if(!E[u]){E[u]=n;I[u]=i;}}}A[t]=a.length-1;}
function K(x){let l=0,h=P.length-1;while(l<h){let m=(l+h+1)>>1;if(P[m]<=x)l=m;else h=m-1;}return l;}
let rows=[];
for(let Z of [29,30,46,100,500,1000,5000,10000,20000]){let q=A[Z],active=new Map(),exits=new Set(),forced=new Set(),forcedLong=new Set(),absorbs=new Map(),B=0,M=0,F=0,peak=0,selectedExit=0;let directChecks=0;
for(let n=2;n<=q+1;n++){let next=new Map();for(let [x,t] of active){if(x!==P[n-1]-t)throw Error("coordinate");let y=x+a[n];
if(y>Z){if(exits.has(t))throw Error("duplicate exit");exits.add(t);F++;if(t<=X&&E[t]&&E[t]-I[t]===1)selectedExit++;}else{let j=K(y);if(P[j]===y){if(n>A[y]||j>=n-1)throw Error("absorb deadline");M++;absorbs.set(j,(absorbs.get(j)||0)+1);}else{if(next.has(y))throw Error("coalesce");next.set(y,t);}}}
if(n<=q){let k=Math.min(n-2,K(Z-a[n]));for(let i=0;i<=k;i++){let y=a[n]+P[i],t=P[n-1]-P[i];if(next.has(y)||P[K(y)]===y)throw Error("birth overlap");next.set(y,t);B++;if(2*a[n]>Z){if(forced.has(t))throw Error("forced repeat");forced.add(t);if(n-1-i>=2)forcedLong.add(t);}}}
active=next;peak=Math.max(peak,active.size);
if(n<=60){let check=new Set(),marks=new Set(P.slice(0,n+1));marks.add(0);for(let e=1;e<=n;e++)for(let i=0;i<e;i++){let x=P[n]-(P[e]-P[i]);if(x<=Z&&!marks.has(x))check.add(x);}if(check.size!==active.size||[...check].some(x=>!active.has(x)))throw Error("direct reflection");directChecks++;}
}
if(active.size||B!==M+F||F!==exits.size||[...forced].some(t=>!exits.has(t)))throw Error("conservation");
let formula=0;for(let n=2;n<=q;n++)formula+=1+Math.min(n-2,K(Z-a[n]));if(formula!==B)throw Error("birth formula");
let selFormula=0;for(let j=1;j<=q;j++)if(P[j-1]+a[j+1]<=Z)selFormula++;if(selFormula!==selectedExit)throw Error("selected exits");let forcedNonselected=forcedLong.size;let siteCap=0;for(let i=1;P[i]<=Z;i++){let cap=Math.max(0,A[P[i]]-i-1);siteCap+=cap;if((absorbs.get(i)||0)>cap)throw Error("site capacity");}
rows.push({Z,q,B,M,F,forced:forced.size,forcedNonselected,siteCap,peak,selectedExitWithinHorizon:selectedExit,exit29:exits.has(29),directChecks});}
if(!rows[0].exit29||rows[1].exit29||!rows[2].exit29)throw Error('nonmonotone exit example'); console.log(JSON.stringify({horizon:X,rows},null,2));
})({log:s=>{results["reflected_flux"]=JSON.parse(s);}});

// initial shift covering
(function(console){
function generate(X,skip=0){let a=[0],P=[0],E=new Int32Array(X+1),I=new Int32Array(X+1),A=new Int32Array(X+1),first=new Int32Array(X+1).fill(-1),births=new Int32Array(X+1);
for(let t=1;t<=X;t++){if(!E[t]&&t!==skip){let n=a.length;a.push(t);P.push(P[n-1]+t);for(let i=n-1;i>=0;i--){let u=P[n]-P[i];if(u>X)break;if(!E[u]){E[u]=n;I[u]=i;}}for(let i=0;i<=n-2&&t+P[i]<=X;i++){let x=t+P[i];births[x]++;if(first[x]<0||i<first[x])first[x]=i;}}A[t]=a.length-1;}
let ps=new Set(P),holes=[],birthholes=[],records=[],max=-1,overlap=0,K=0;
for(let t=1;t<=X;t++){if(!E[t])holes.push(t);if(ps.has(t)){K++;if(births[t])overlap++;}else if(!births[t])birthholes.push(t);else if(first[t]>max){max=first[t];records.push({t,i:max,P:P[max],selected:t-P[max]});}}
if(overlap)throw Error("prefix overlap");return {a,P,E,I,A,first,births,ps,summary:{X,skip,n:a.length-1,K,holes,birthholes,max,records}};}
const big=generate(1200000),defects=[];if(big.summary.birthholes.length||big.summary.holes.length)throw Error("unexpected observed result");
for(let skip of [2,4,5,8,10]){let g=generate(50000,skip),traces=[];for(let x of g.summary.birthholes)if(g.E[x]){let k=0;while(g.P[k+1]<x)k++;let tr=[],all=true;
for(let i=0;i<k;i++){let y=x-g.P[i],e=g.E[y],j=g.I[y];if(!e||e-j===1){all=false;break;}tr.push({i,y,e,j});}
if(all){let m=0;while(m+1<tr.length&&tr[m+1].e>k)m++;let p=tr[m],z=tr[m+1];if(!z||p.e<=k||z.e>k||p.j<=p.i||z.j>=z.i)throw Error("transition");if(g.P[p.e]-g.P[z.e]!==g.P[p.j]-g.P[z.j]+g.a[p.i+1]||p.e-z.e>p.j-z.j)throw Error("transition bound");traces.push({x,k,transition:[p,z]});}}
defects.push({skip,holes:g.summary.holes,birthholes:g.summary.birthholes,traces});}
// Actual exit label sets at several thresholds and signed variation, using true state.
const g=generate(5000);
function K(x){let l=0,h=g.P.length-1;while(l<h){let m=(l+h+1)>>1;if(g.P[m]<=x)l=m;else h=m-1;}return l;}
function flux(X){let q=g.A[X],active=new Map(),exits=new Set(),B=0,M=0;for(let n=2;n<=q+1;n++){let next=new Map();for(let [x,t] of active){let y=x+g.a[n];if(y>X){if(exits.has(t))throw Error("double exit");exits.add(t);}else if(g.ps.has(y))M++;else next.set(y,t);}
if(n<=q)for(let i=0;i<=Math.min(n-2,K(X-g.a[n]));i++){let y=g.a[n]+g.P[i];if(next.has(y)||g.ps.has(y))throw Error("birth overlap");next.set(y,g.P[n-1]-g.P[i]);B++;}active=next;}
if(active.size||B!==M+exits.size)throw Error("flux");let k=K(X),lower=0,margin=0;for(let i=0;2*i<k;i++){let hi=X-g.P[i],lo=g.P[k-i],mid=lo+i*(k-i)+X-g.P[k];if(mid>hi)throw Error('convex margin');lower+=g.A[hi]-g.A[lo];margin+=g.A[mid]-g.A[lo];}if(exits.size<lower||lower<margin)throw Error('flux lower');return {X,B,M,exits,lower,margin};}
let transitions=[],old=flux(1);for(let X=2;X<=200;X++){let cur=flux(X),lost=[...old.exits].filter(t=>!cur.exits.has(t)),gain=[...cur.exits].filter(t=>!old.exits.has(t));let db=cur.B-old.B,dm=cur.M-old.M;if(gain.length>db||lost.length>dm||gain.length-lost.length!==db-dm||db!==g.births[X])throw Error("jump");if((g.ps.has(X)&&gain.length)||(!g.ps.has(X)&&lost.length))throw Error("sign support");if(X>=28&&X<=31)transitions.push({X,db,dm,gain:gain.length,lost:lost.length,flux:cur.exits.size});old=cur;}
console.log(JSON.stringify({true:big.summary,defects,transitions,transitionTests:199,largeFlux: [1000,3000].map(x=>{let f=flux(x);return {X:x,F:f.exits.size,lower:f.lower,margin:f.margin}})},null,2));
})({log:s=>{results["initial_shift_covering"]=JSON.parse(s);}});
process.stdout.write(JSON.stringify(results,null,2)+"\n");
