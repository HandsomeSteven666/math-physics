from itertools import combinations,product
from random import Random
from collections import defaultdict
rng=Random(356)
def paths(col):
    adj=defaultdict(list)
    for e,c in col.items():
      r,u=e; a=(0,r);b=(1,u);adj[a].append((b,e));adj[b].append((a,e))
    found={}
    def dfs(v,vs,es):
      if len(es)==4:
        cs=[col[e] for e in es]
        if cs[0]==cs[2] and cs[1]==cs[3] and cs[0]!=cs[1]:
          found[frozenset(es)]=es
        return
      for u,e in adj[v]:
        if u not in vs:dfs(u,vs|{u},es+[e])
    for v in list(adj):dfs(v,{v},[])
    return list(found.values())
def islegal(col):
  for e,f in combinations(col,2):
    if col[e]==col[f] and (e[0],f[1]) in col and (f[0],e[1]) in col:return False
  return True
def forms(p,ids):
  rows=[]
  for i in (0,1):
    a,b,c=p[i:i+3]
    x=0 if a[0]==b[0] else 1;y=1-x
    assert b[y]==c[y]
    rows.append(((2*ids[a]+x,1),(2*ids[b]+x,-1),(2*ids[c]+y,-1),(2*ids[b]+y,1)))
  return rows
def val(F,a,s):return sum(a[i]*z for i,z in F)%s
def lift(col,a,s):
  ids={e:i for i,e in enumerate(col)}
  C={}
  for e,c in col.items():
    i=ids[e];r,u=e
    for g in range(s):
      k=(r*s+(g+a[2*i])%s,u*s+(g+a[2*i+1])%s)
      assert k not in C;C[k]=c*s+g
  assert islegal(C)
  return C
def solve(col,P,s):
  ids={e:i for i,e in enumerate(col)};F=[forms(p,ids) for p in P]
  dep=defaultdict(set)
  for k,(X,Y) in enumerate(F):
    for j,z in X+Y:dep[j].add(k)
  def bad(k,a):return not(val(F[k][0],a,s) or val(F[k][1],a,s))
  for restart in range(3):
    a=[rng.randrange(s) for _ in range(2*len(col))]
    B={k for k in range(len(F)) if bad(k,a)}
    for _ in range(1200):
      if not B:return a
      k=rng.choice(sorted(B));js=sorted(set(j for H in F[k] for j,z in H))
      opts=[]
      for j in js:
        old=a[j];oldcost=len(dep[j]&B)
        for t in range(s):
          if t==old:continue
          a[j]=t;cost=sum(bad(k,a) for k in dep[j])-oldcost
          opts.append((cost,j,t))
        a[j]=old
      best=min(q[0] for q in opts)
      _,j,t=rng.choice(opts if rng.random()<.10 else [z for z in opts if z[0]==best])
      a[j]=t
      for k in dep[j]:
        if bad(k,a):B.add(k)
        else:B.discard(k)
  return None
# Generate fresh legal boards and use independently checked ones.
cases=[];nsolve=ntest=0;ptotal=0
for n in (5,6,8,10,12):
  for run in range(6):
    A={(i,j) for i,j in product(range(n),repeat=2) if rng.random()<.60}
    cells=sorted(A);rng.shuffle(cells);classes=[]
    for e in cells:
      good=[k for k,C in enumerate(classes) if all(not ((e[0],f[1]) in A and (f[0],e[1]) in A) for f in C)]
      if good:classes[rng.choice(good)].append(e)
      else:classes.append([e])
    col={e:c for c,C in enumerate(classes) for e in C}
    assert islegal(col)
    P=paths(col);ids={e:i for i,e in enumerate(col)}
    rand=[rng.randrange(3) for _ in range(2*len(col))]
    expected=sum(all(val(f,rand,3)==0 for f in forms(p,ids)) for p in P)*3
    assert len(paths(lift(col,rand,3)))==expected
    ntest+=1;ptotal+=len(P)
    sol=solve(col,P,2)
    if sol is not None:
      assert len(paths(lift(col,sol,2)))==0
      nsolve+=1;cases.append(dict(n=n,q=len(classes),cells=[[r,u,c] for (r,u),c in col.items()],offsets=sol,paths=len(P)))
print(ntest,"actual base boards,",ptotal,"actual P5 forms verified vs lifted paths;",nsolve,"verified F2 assignments (not universal proof)")
import json
with open("certificates.json","w") as f:json.dump(cases,f,separators=(",",":"))
known=json.load(open("known_boards.json"))
for item in known:
    n=item["n"];d=item["d"];col={(i,j):c for i,row in enumerate(item["board"]) for j,c in enumerate(row) if c>=0}
    assert len(col)==n*d and len(set(col.values()))==n and islegal(col)
    P=paths(col);ids={e:i for i,e in enumerate(col)}
    rand=[rng.randrange(3) for _ in range(2*len(col))]
    assert len(paths(lift(col,rand,3)))==3*sum(all(val(f,rand,3)==0 for f in forms(p,ids)) for p in P)
    sol=solve(col,P,2)
    if sol is not None:
      assert not paths(lift(col,sol,2));cases.append(dict(n=n,q=n,cells=[[r,u,c] for (r,u),c in col.items()],offsets=sol,paths=len(P)))
    print("known actual half-density",n,"P5",len(P),"F2 found",sol is not None)
with open("certificates.json","w") as f:json.dump(cases,f,separators=(",",":"))
