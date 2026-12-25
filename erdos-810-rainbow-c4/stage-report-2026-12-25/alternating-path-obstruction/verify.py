from itertools import product, combinations
from random import Random
from collections import Counter,defaultdict
rng=Random(353)
boards=patterns=foursets=0
for n in (4,5,6,7):
  for _ in range(100):
    A={(i,j) for i,j in product(range(n),repeat=2) if rng.random()<.60}
    cells=sorted(A);rng.shuffle(cells);classes=[]
    for e in cells:
      valid=[k for k,C in enumerate(classes) if all(not ((e[0],f[1]) in A and (f[0],e[1]) in A) for f in C)]
      if valid:classes[rng.choice(valid)].append(e)
      else:classes.append([e])
    col={e:c for c,C in enumerate(classes) for e in C}
    if not col:continue
    # Enumerate actual alternating four-edge simple paths independently.
    adj=defaultdict(list)
    for r,s in A:
      u=(0,r);v=(1,s);e=(r,s);adj[u].append((v,e));adj[v].append((u,e))
    P=set()
    def dfs(v,vs,es):
      if len(es)==4:
        cs=[col[e] for e in es]
        if cs[0]==cs[2] and cs[1]==cs[3] and cs[0]!=cs[1]:P.add(frozenset(es))
        return
      for u,e in adj[v]:
        if u not in vs:dfs(u,vs|{u},es+[e])
    for v in list(adj):dfs(v,{v},[])
    # All small-union foursets match brute path enumeration.
    H=set()
    for E in combinations(A,4):
      foursets+=1
      if len({r for r,s in E})+len({s for r,s in E})+len({col[e] for e in E})<=7:H.add(frozenset(E))
    assert P==H
    degree=Counter();codegree=Counter();G=defaultdict(set)
    for E in P:
      for e in E:degree[e]+=1
      for e,f in combinations(sorted(E),2):codegree[e,f]+=1
      byc=defaultdict(set)
      for e in E:byc[col[e]].add(e)
      a,b=map(frozenset,byc.values())
      G[a].add(b);G[b].add(a)
    assert all(v<=4*(len(classes)-1) for v in degree.values())
    assert all(v<=(2 if col[e]==col[f] else 3) for (e,f),v in codegree.items())
    assert all(len(v)<=2 for v in G.values())
    assert all(len(set(col[next(iter(b))] for b in nbr))==1 for a,nbr in G.items())
    boards+=1;patterns+=len(P)
print(boards,"actual legal boards,",foursets,"four-triple sets,",patterns,"alternating paths matched; all pair and codegree bounds passed")
