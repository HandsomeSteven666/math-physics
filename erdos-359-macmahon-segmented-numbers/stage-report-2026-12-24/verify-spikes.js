const X=500000,A=[0],P=[0],E=new Int32Array(X+1);
let n=0;for(let t=1;t<=X;t++)if(!E[t]){A.push(t);P.push(P[n]+t);n++;for(let v=n-1;v>=0;v--){let u=P[n]-P[v];if(u>X)break;if(!E[u])E[u]=n;}}
let m=0;while(P[m+1]<=X)m++;
let extra=new Int32Array(X+1);
for(let v=0;v<n&&A[v+1]<=X;v++){let left=v+2;for(let e=v+2;e<n&&P[e]-P[v]<=X;e++){
while(left<=e&&P[left]-P[v]<A[e+1])left++;
let q=Math.min(e,left-1)-v-1;if(q>0)extra[P[e]-P[v]]+=q;}}
let L=0,certified=0,sums=[0,0,0],minBoundRatio=null,rows=[];
for(let e=1;e<=m;e++){
while(P[L+1]<=A[e]/2)L++;
if(L<4)continue;
let c=Math.floor(L/2),b=L-c-1;
for(let v=0;v<=c;v++){
let t=P[e]-P[v];if(!(t>P[e-1]&&extra[t]>=b&&E[t]<=e))throw Error("certificate failure");
certified++;sums[0]+=b;sums[1]+=b*b;sums[2]+=b*b*b;}
if([100,200,300,400,500,m].includes(e))rows.push({e,a:A[e],P:P[e],L,certificateCount:c+1,lower:b,actualPrefixExtra:extra[P[e]]});
}
let moments=[0,0,0],max=0,arg=0;
for(let t=1;t<=P[m];t++){let z=extra[t];moments[0]+=z;moments[1]+=z*z;moments[2]+=z*z*z;if(z>max){max=z;arg=t;}}
console.log(JSON.stringify({X,n,m,Pm:P[m],certified,sums,moments,max,arg,rows},null,2));