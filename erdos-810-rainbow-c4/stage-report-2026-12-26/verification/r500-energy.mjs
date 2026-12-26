// Exact translation-board decorated triangle count versus additive energy.
let profiles=0,quadruples=0,triangles=0;
for(let n=5;n<=61;n+=2){const mod=x=>(x%n+n)%n,S=[];for(let c=0;c<n;c++){const T=new Set([...S,c]);let ok=true;for(const a of T)for(let d=1;d<n;d++)if(T.has(mod(a+d))&&T.has(mod(a-d)))ok=false;if(ok)S.push(c)}
 const set=new Set(S),cnt=Array(n).fill(0);for(const a of S)for(const d of S)cnt[mod(a+d)]++;
 const E=cnt.reduce((a,x)=>a+x*x,0);let q=0,T=0;
 for(const a of S)for(const b of S)for(const c of S){const d=mod(b+c-a);if(set.has(d)&&new Set([a,b,c,d]).size===4)q++}
 for(const a of S)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(j!==i&&set.has(mod(a+j-i)))for(let k=0;k<n;k++)if(k!==i&&k!==j&&set.has(mod(a+k-j))&&set.has(mod(a+k-i)))T++;
 if(q!==E-2*S.length*S.length+S.length||T!==n*q||n*E<S.length**4)throw Error("energy bijection");
 profiles++;quadruples+=q;triangles+=T;
}
console.log({profiles,quadruples,triangles});
