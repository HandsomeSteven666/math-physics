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
from collections import deque
def local_path(p,ids):
    out=[]
    for x,y in zip(p,p[1:]):
        j=0 if x[0]==y[0] else 1
        assert x[j]==y[j]
        out.append(((j,x[j]),2*ids[x]+j,2*ids[y]+j))
    assert len({v for v,x,y in out})==3
    return out
def delta(pair,a):
    v,x,y=pair;return a[x]^a[y]
def signed_ok(es):
    # graph parity BFS; returns assignment or None if inconsistent.
    G=defaultdict(list)
    for x,y,b in es:G[x].append((y,b));G[y].append((x,b))
    val={}
    for x in G:
        if x in val:continue
        val[x]=0;Q=[x]
        for v in Q:
            for u,b in G[v]:
                w=val[v]^b
                if u in val:
                    if val[u]!=w:return None
                else:val[u]=w;Q.append(u)
    return val
def forest(es):
    pa={}
    def find(x):
        while pa.get(x,x)!=x:x=pa[x]
        return x
    for x,y in es:
        x,y=find(x),find(y)
        if x==y:return False
        pa[x]=y
    return True
def run(n,col,a,name):
    P,ids=getP(col);L=[local_path(p,ids) for p in P]
    by=defaultdict(set);local={}
    for k,li in enumerate(L):
        for v,x,y in li:by[v].add(k);local[k,v]=(x,y)
    # Exact voltage formula equals no three equal differences.
    for p,li in zip(P,L):
        ds=[delta(q,a) for q in li];v1,v2=val(form(p,ids),a)
        assert (v1,v2)==(ds[0]^ds[1],ds[1]^ds[2])
    bad0=sum(len(set(delta(q,a) for q in li))==1 for li in L)
    # Fix other vertices' labels: local residual cost is exactly signed constraints.
    inconsistent=0;maxlocal=0;initialforest=0
    for v,ks in by.items():
        es=[]
        for k in ks:
            ds=[delta(q,a) for q in L[k] if q[0]!=v]
            if ds[0]==ds[1]:
                x,y=local[k,v];es.append((x,y,1^ds[0]))
        if signed_ok(es) is None:inconsistent+=1
        if forest([local[k,v] for k in ks]):initialforest+=1
        maxlocal=max(maxlocal,len(ks))
    # Peeling based on multigraph forest, with multiplicity counted.
    live=set(range(len(P)));queue=deque(sorted(v for v,ks in by.items() if forest([local[k,v] for k in ks])))
    seen=set();steps=[]
    while queue:
        v=queue.popleft()
        if v in seen:continue
        ks=by[v]&live
        if not forest([local[k,v] for k in sorted(ks)]):continue
        seen.add(v);steps.append((v,sorted(ks)));live-=ks
        affected={u for k in ks for u,x,y in L[k] if u!=v and u not in seen}
        for u in sorted(affected):
            if forest([local[k,u] for k in sorted(by[u]&live)]):queue.append(u)
    b=a[:]
    for v,ks in reversed(steps):
        es=[]
        for k in ks:
            ds=[delta(q,b) for q in L[k] if q[0]!=v]
            if ds[0]==ds[1]:
                x,y=local[k,v];es.append((x,y,1^ds[0]))
        sol=signed_ok(es);assert sol is not None
        for x,d in sol.items():b[x]=d
    bad={k for k,li in enumerate(L) if len(set(delta(q,b) for q in li))==1}
    assert bad<=live
    assert len(getP(lift(col,ids,b))[0])==2*len(bad)
    print(name,"side",n,"P5",len(P),"initial/local vertices",initialforest,len(by),"fixed-neighbour inconsistent",inconsistent,"peeled",len(steps),"core paths",len(live),"bad before/after",bad0,len(bad),flush=True)
    return dict(name=name,n=n,core=len(live),peeled=len(steps),residual=len(bad),offsets=b)
out=[]
A=json.load(open("base.json"))
for S in json.load(open("result-certificates.json")):
    n=S['n'];col={(i,j):c for i,row in enumerate(A["board"][:n]) for j,c in enumerate(row[:n]) if c>=0}
    out.append(run(n,col,S["offsets"],"R341"))
B=json.load(open("medium_boards.json"));C=json.load(open("medium-certificates.json"))
for A,S in zip(B,C):
    n=A['n'];col={(i,j):c for i,row in enumerate(A["board"]) for j,c in enumerate(row) if c>=0}
    out.append(run(n,col,S["offsets"],"medium-d"+str(A["d"])))
# positive peelable actual path with unique interior col/row labels
col={(0,0):0,(1,0):1,(1,1):0,(2,1):1}
out.append(run(3,col,[0]*8,"single-actual-P5"))
json.dump(out,open("certificates.json","w"),separators=(",",":"))
