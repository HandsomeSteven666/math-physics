import assert from 'node:assert/strict'; let seed=51133;const rand=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%m);
let profiles=0,witnesses=0,subsets=0,maxT=0;
function test(M){let n=M.length,L=new Set(M.flat().filter(a=>a>=0)).size, groups=new Map();
for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(M[r][c]<0){
 let rr=new Map(),cc=new Map();for(let i=0;i<n;i++)if(M[i][c]>=0)rr.set(M[i][c],i);for(let j=0;j<n;j++)if(M[r][j]>=0)cc.set(M[r][j],j);let by=new Map();
 for(let [a,i] of rr){let j=cc.get(a);if(j===undefined)continue;let b=M[i][j];if(b<0)continue;if(!by.has(b))by.set(b,[]);by.get(b).push([i,j]);}
 for(let [b,T] of by){T.sort((a,b)=>a[0]-b[0]);let k=T.length;for(let mask=1;mask<(1<<Math.min(k,10));mask++){
 let S=T.slice(0,10).filter((_,i)=>mask>>i&1);let key=b+':'+JSON.stringify(S);if(!groups.has(key))groups.set(key,{b,S,W:[]});groups.get(key).W.push([r,c]);witnesses++;maxT=Math.max(maxT,S.length);}}
}
for(let {b,S,W} of groups.values()){let t=S.length;assert.equal(new Set(W.map(x=>x[0])).size,W.length);assert.equal(new Set(W.map(x=>x[1])).size,W.length);assert(t*W.length<=L-1);assert(W.length<=n-t);
 let colors=[];for(let [r,c] of W)for(let [i,j] of S){assert(M[r][j]>=0&&M[r][j]===M[i][c]&&M[r][j]!==b);colors.push(M[r][j]);}assert.equal(new Set(colors).size,colors.length);subsets++;}
profiles++;}
for(let z=0;z<160;z++){let n=5+rand(16),K=2*n,M=Array.from({length:n},()=>Array(n).fill(-1));for(let a0=0;a0<n*n*6;a0++){let i=rand(n),j=rand(n),a=rand(K);if(M[i][j]>=0||M[i].includes(a)||M.some(r=>r[j]===a))continue;M[i][j]=a;let ok=true;for(let r=0;r<n;r++)if(r!==i)for(let c=0;c<n;c++)if(c!==j&&M[i][c]>=0&&M[r][j]>=0&&M[r][c]>=0&&new Set([a,M[i][c],M[r][j],M[r][c]]).size<4)ok=false;if(!ok)M[i][j]=-1;}test(M);}
console.log({profiles,witnesses,subsets,maxT});
