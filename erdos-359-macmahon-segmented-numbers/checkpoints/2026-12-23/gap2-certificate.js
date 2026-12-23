// Exact finite propagation certificate for avoiding sums of 2 or 3 consecutive terms.
// 1 = selected, -1 = unselected, 0 = unknown. No external packages.
const W=3,M=36,H=3;
function words(n){const out=[];function visit(a){if(a.length===n){out.push(a);return;}visit([...a,1]);if(!a.length||a.at(-1)===1)visit([...a,0]);}visit([]);return out;}
function propagate(word){
  const state=Array.from({length:M+1},(_,m)=>new Int8Array(2*m*W+1));
  let changed=false,conflict=null;
  function put(m,o,v,reason){
    const i=o+m*W;if(i<0||i>=state[m].length)return true;
    if(state[m][i]!==0&&state[m][i]!==v){
      conflict={scale:m,offset:o,existing:state[m][i],attempt:v,reason};return false;}
    if(state[m][i]===0){state[m][i]=v;changed=true;}
    return true;
  }
  for(let u=-W;u<=W;u++)if(!put(1,u,word[u+W]?1:-1,"base"))throw Error("base");
  do{
    changed=false;
    for(let m=1;m<=M&&!conflict;m++){
      const a=state[m],w=m*W;
      for(let i=0;i<a.length;i++)if(a[i]===-1){
        if(!put(m,i-w-1,1,"neighbor of a hole")||!put(m,i-w+1,1,"neighbor of a hole"))break;
      }
      for(let h=2;h<=H&&m*h<=M&&!conflict;h++){
        for(let u=-w;u<=w&&!conflict;u++){
          if(a[u+w]!==1)continue;
          let v=u,sum=u,k=1;const terms=[u];
          while(k<h){
            if(v+1>w||a[v+1+w]===0)break;
            let d=1;
            if(a[v+1+w]===-1){if(v+2>w||a[v+2+w]!==1)break;d=2;}
            v+=d;sum+=v;k++;terms.push(v);
          }
          if(k===h&&!put(m*h,sum,-1,{sourceScale:m,terms}))break;
        }
      }
    }
    if(conflict)return conflict;
  }while(changed); // Finite monotone propagation: unknown -> known only.
  return null;
}
const candidates=words(2*W+1), survivors=[],excluded=[];
for(const word of candidates){const conflict=propagate(word),w=word.join("");if(conflict)excluded.push({word:w,conflict});else survivors.push(w);}
if(candidates.length!==34||excluded.length!==32||survivors.sort().join(",")!=="0101010,1010101")throw Error("certificate failed");
const output={candidates:candidates.length,excluded:excluded.length,survivors,contradictions:excluded};
console.log(JSON.stringify(output,null,2));
