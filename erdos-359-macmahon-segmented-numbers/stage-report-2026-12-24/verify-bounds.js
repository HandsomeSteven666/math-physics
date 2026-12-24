const X=500000,A=[0],P=[0],seen=new Int32Array(X+1);let n=0;
for(let t=1;t<=X;t++)if(!seen[t]){A.push(t);P.push(P[n]+t);n++;for(let v=n-1;v>=0;v--){let r=P[n]-P[v];if(r>X)break;if(!seen[r])seen[r]=n;}}
function count(x){let l=0,r=n+1;if(x>X)throw Error("cutoff");while(l+1<r){let m=(l+r)>>1;if(A[m]<=x)l=m;else r=m;}return l;}
let nested=[];
for(let m of [100,500,1000,2000,5000,7000]){let depth=3,K=64,p=m;for(let z=0;z<depth;z++)p=Math.min(p,count(K*p));let b=count(2*count(4*p)),bound=Math.max(16*m+1,2*P[b]+2);
if(A[m+1]>bound)throw Error("nested bound");
nested.push({m,depth,K,p,next:A[m+1],bound});}
let terminal=[];
for(let j of [100,200,500,800])for(let h of [0,1,10,Math.floor(A[j]/100)]){
if(j+h>n)continue;
let hit=new Set();
for(let k=j;k<=j+h;k++)for(let v=0;v<k;v++){let r=P[k]-P[v];if(r<=P[j-1])break;if(r<P[j])hit.add(r);}
let missing=A[j]-1-hit.size,lower=A[j]-1-Math.sqrt(2*A[j])-h-2*Math.sqrt(A[j]*h);
if(missing+1e-9<lower)throw Error("terminal bound");
terminal.push({j,h,a:A[j],missing,lower:Math.floor(lower)});}
console.log(JSON.stringify({X,n,nested,terminal},null,2));