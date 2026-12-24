const X=500000,A=[0],P=[0],E=new Int32Array(X+1);let n=0;
for(let t=1;t<=X;t++)if(!E[t]){A.push(t);P.push(P[n]+t);n++;for(let j=n-1;j>=0;j--){let r=P[n]-P[j];if(r>X)break;if(!E[r])E[r]=n;}}
let rows=[];
for(let J of [1,100,1000,10000]){
let d=A[J+1],B=Math.floor((X+1)/(2*d)),all=Array.from({length:B},()=>[]);
for(let j=J;j<n;j++)for(let k=j+1;k<=n;k++){let r=P[k]-P[j];if(r>=2*d*B)break;let b=Math.floor(r/(2*d));all[b].push({j,k,r,h:k-j,c:Math.floor(r/d)%2});}
let Etotal=0,Ctotal=0,Vtotal=0,maxChain=0,nonisolatedSingleton=0,singletons=0,bridgeOrigin=0,bridgeEnd=0,nontrivial=0,example=null;
for(let b=0;b<B;b++){let z=all[b],s=new Map(),e=new Map(),p=z.map((_,i)=>i);
function find(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i];}return i;}
function join(i,l){let u=find(i),v=find(l);if(u===v)throw Error("cycle");p[u]=v;}
for(let i=0;i<z.length;i++){let q=z[i];for(let [map,key,isStart] of [[s,q.j,true],[e,q.k,false]]){
if(!map.has(key)){map.set(key,i);continue;}let l=map.get(key),other=z[l];if(other.c===q.c)throw Error("not matching");let low=q.c===0?q:other,high=q.c===1?q:other;if(isStart){if(high.k!==low.k+1)throw Error("bad start bridge");bridgeOrigin++;}else{if(high.j!==low.j-1)throw Error("bad end bridge");bridgeEnd++;}join(i,l);
}}
let groups=new Map();for(let i=0;i<z.length;i++){let r=find(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(z[i]);}
if(s.size+e.size!==z.length+groups.size)throw Error("Euler");
Etotal+=z.length;Ctotal+=groups.size;Vtotal+=s.size+e.size;
for(let c of groups.values()){maxChain=Math.max(maxChain,c.length);if(c.length>1)nontrivial++;
let lo=c.filter(q=>!q.c).sort((x,y)=>x.j-y.j),hi=c.filter(q=>q.c).sort((x,y)=>x.j-y.j);
if(c.length>1){if(!lo.length||!hi.length||Math.abs(lo.length-hi.length)>1)throw Error("bad colors");let h=lo[0].h;
if(lo.some(q=>q.h!==h)||hi.some(q=>q.h!==h+1)||lo.length>Math.floor((d-1)/h)+1||hi.length>Math.floor((d-1)/(h+1))+1)throw Error("bad path length");
if(!example||c.length>example.length)example=c;}
for(let q of c)if(q.h===1){singletons++;if(c.length>1&&q.r>=2*d)nonisolatedSingleton++;}}
}
let L=0,M=0;while(A[L+1]<2*d)L++;while(P[M+1]<2*d*B)M++;let D=L-J,originCap=D*(D-1)/2,endCap=D*M;
if(bridgeOrigin>originCap||bridgeEnd>endCap||Etotal-Ctotal!==bridgeOrigin+bridgeEnd||nonisolatedSingleton>1)throw Error("global bridge cap");
rows.push({J,d,bands:B,L,M,Etotal,Ctotal,Vtotal,maxChain,nontrivial,singletons,nonisolatedSingleton,bridgeOrigin,bridgeEnd,originCap,endCap,example:example&&example.slice(0,6)});}
console.log(JSON.stringify({X,n,rows},null,2));