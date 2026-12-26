// Exact pair and nonnegative weighted coupled-shadow inequalities on B-boards.
let profiles=0,pairs=0,weights=0,seed=47;const rng=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(let n=5;n<=39;n+=2){
 const mod=x=>(x+n)%n,S=[];for(let c=0;c<n;c++){const T=new Set([...S,c]);let ok=true;for(const a of T)for(let d=1;d<n;d++)if(T.has(mod(a+d))&&T.has(mod(a-d)))ok=false;if(ok)S.push(c);}
 for(let t=0;t<30;t++){
 const B=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>S.includes(mod(c-r))&&(rng()>>>17)%5!==0?mod(c-r):-1));
 for(const mat of [B,Array.from({length:n},(_,r)=>B.map(row=>row[r]))]){
 const N=mat.map(row=>new Set(row.map((a,i)=>a>=0?i:-1).filter(i=>i>=0))),C=mat.map(row=>new Set(row.filter(a=>a>=0))),d=N.map(s=>s.size);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 const cn=[...N[i]].filter(v=>N[j].has(v)).length,ca=[...C[i]].filter(v=>C[j].has(v)).length;
 if(2*cn+ca>d[i]+d[j])throw Error("pair");pairs++;
 }
 const w=Array.from({length:n},()=>(rng()>>>16)%6),cw=Array(n).fill(0),aw=Array(n).fill(0);
 for(let i=0;i<n;i++){for(const v of N[i])cw[v]+=w[i];for(const a of C[i])aw[a]+=w[i];}
 const lhs=2*cw.reduce((a,x)=>a+x*x,0)+aw.reduce((a,x)=>a+x*x,0),
 rhs=2*w.reduce((a,x,i)=>a+x*d[i],0)*w.reduce((a,x)=>a+x,0)+w.reduce((a,x,i)=>a+x*x*d[i],0);
 if(lhs>rhs)throw Error("weighted");weights++;
 }
 profiles++;
 }
}
console.log({profiles,pairs,weights});
