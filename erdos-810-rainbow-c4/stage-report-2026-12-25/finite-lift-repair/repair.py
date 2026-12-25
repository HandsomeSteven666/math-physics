import json,subprocess
from collections import defaultdict
from itertools import combinations
def getP(col):
    ids={e:i for i,e in enumerate(sorted(col))}
    byc=defaultdict(list);rc={};uc={}
    for e,c in col.items():
        r,u=e;byc[c].append(e);assert (r,c) not in rc and (u,c) not in uc
        rc[r,c]=e;uc[u,c]=e
    allp={}
    for c,C in byc.items():
        for a,b in combinations(C,2):
            for e1,e3 in ((a,b),(b,a)):
                e2=e1[0],e3[1]
                if e2 not in col:continue
                assert (e3[0],e1[1]) not in col
                d=col[e2];assert d!=c
                for ext,p in [(uc.get((e1[1],d)),[e1,e2,e3]),(rc.get((e3[0],d)),[e1,e2,e3])]:
                    if ext is None:continue
                    q=[ext]+p if ext[1]==e1[1] else p+[ext]
                    assert len(set(q))==4
                    allp[tuple(sorted(q))]=q
    return list(allp.values()),ids
def form(P,ids):
    L=[]
    for i in (0,1):
        a,b,c=P[i:i+3];x=0 if a[0]==b[0] else 1;y=1-x;assert c[y]==b[y]
        L.extend((2*ids[a]+x,2*ids[b]+x,2*ids[c]+y,2*ids[b]+y))
    return L
def val(L,a):return (sum(a[x] for x in L[:4])%2,sum(a[x] for x in L[4:])%2)
def lift(col,ids,a):
    C={}
    for e,c in col.items():
        i=ids[e];r,u=e
        for g in range(2):
            k=(r*2+(g+a[2*i])%2,u*2+(g+a[2*i+1])%2)
            assert k not in C;C[k]=c*2+g
    return C
from collections import Counter
import heapq
base=json.load(open("base.json"));res=json.load(open("result-certificates.json"))
out=[]
for item in res:
    n=item["n"];col={(i,j):c for i,row in enumerate(base["board"][:n]) for j,c in enumerate(row[:n]) if c>=0}
    P,ids=getP(col);a=item["offsets"]
    bad=[p for p in P if val(form(p,ids),a)==(0,0)]
    assert len(bad)==item["best"]
    adj=defaultdict(set)
    for k,p in enumerate(bad):
      for e in p:adj[e].add(k)
    active=set(range(len(bad)));pq=[(-len(S),e) for e,S in adj.items()];heapq.heapify(pq)
    removed=[]
    while active:
      neg,e=heapq.heappop(pq)
      S=adj[e]&active
      if -neg!=len(S):heapq.heappush(pq,(-len(S),e));continue
      assert S;removed.append(e)
      for k in S:active.remove(k)
    col2={e:c for e,c in col.items() if e not in set(removed)}
    # preserve the actual per-edge offsets but rebuild indices.
    P2,ids2=getP(col2);a2=[0]*(2*len(col2))
    for e,i in ids2.items():a2[2*i:2*i+2]=a[2*ids[e]:2*ids[e]+2]
    assert all(val(form(p,ids2),a2)!=(0,0) for p in P2)
    C=lift(col2,ids2,a2);PP,_=getP(C);assert not PP
    v=2*(2*n+len(set(col2.values())))
    print("repaired",n,"deleted",len(removed),"retained",len(col2),"literal lifted triples",len(C),"vertex bound",v,"P5",len(PP),flush=True)
    out.append(dict(n=n,removed=[list(e) for e in removed],lift_edges=len(C),vertex_bound=v))
json.dump(out,open("repair-certificates.json","w"),separators=(",",":"))
