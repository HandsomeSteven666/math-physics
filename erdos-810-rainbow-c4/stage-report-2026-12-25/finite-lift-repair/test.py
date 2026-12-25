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
a0=json.load(open("base.json"))
out=[]
for n in (192,384):
    col={(i,j):c for i,row in enumerate(a0["board"][:n]) for j,c in enumerate(row[:n]) if c>=0}
    q=len(set(col.values()));m=len(col)
    P,ids=getP(col);L=[form(p,ids) for p in P]
    print("base",n,m,q,"P5",len(P),flush=True)
    assert q<=2*n
    inp=f"{2*m} {len(L)}\n"+"\n".join(" ".join(map(str,l)) for l in L)+"\n"
    a,b=subprocess.check_output(["./solve"],input=inp,text=True).splitlines();a=list(map(int,a));b=int(b)
    assert b==sum(val(l,a)==(0,0) for l in L)
    liftP,_=getP(lift(col,ids,a));assert len(liftP)==2*b
    print("base",n,"best residual",b,"actual lifted P5",len(liftP),flush=True)
    out.append(dict(n=n,m=m,q=q,P5=len(P),best=b,offsets=a))
    json.dump(out,open("result-certificates.json","w"),separators=(",",":"))
