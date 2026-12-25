from itertools import product, combinations
from random import Random
from math import ceil
rng=Random(350)

def conflict(A,e,f): return (e[0],f[1]) in A and (f[0],e[1]) in A
def valid(A,col):
    return all(not conflict(A,e,f) for e,f in combinations(col,2) if col[e]==col[f])
def sample(ds,As):
    es=list(product(*[sorted(A) for A in As]))
    A={(tuple(e[0] for e in ss),tuple(e[1] for e in ss)) for ss in es}
    for e,f in combinations(es,2):
        ee=tuple(t[0] for t in e),tuple(t[1] for t in e)
        ff=tuple(t[0] for t in f),tuple(t[1] for t in f)
        assert conflict(A,ee,ff)==all(conflict(B,x,y) for B,x,y in zip(As,e,f))
    # Greedy with arbitrary random order: not inherited.
    cells=sorted(A);rng.shuffle(cells)
    classes=[]
    for e in cells:
        choices=[i for i,C in enumerate(classes) if not any(conflict(A,e,f) for f in C)]
        if choices:classes[rng.choice(choices)].append(e)
        else:classes.append([e])
    col={e:c for c,C in enumerate(classes) for e in C}
    assert valid(A,col)
    D=1
    for d in ds:D*=d
    Q=len(classes);density=len(A)/(D*D)
    assert max(map(len,classes))*Q>=len(A)
    for j,B in enumerate(As):
        stars=[]
        for i,C in enumerate(As):
            if i==j:continue
            stars.append(max(([e for e in C if e[0]==r] for r in range(ds[i])),key=len))
        cl=list(product(*stars));L=len(cl)
        I=[set() for _ in classes]
        for e in B:
            for s in cl:
                v=list(s);v.insert(j,e)
                I[col[tuple(t[0] for t in v),tuple(t[1] for t in v)]].add(e)
        assert all(not conflict(B,x,y) for S in I for x,y in combinations(S,2))
        assert all(sum(e in S for S in I)>=L for e in B)
        remain=set(B);selected=[]
        for _ in range(ceil(Q/L)):
            best=max(I,key=lambda S:len(S&remain));selected.append(best&remain);remain-=best
        assert len(remain)*Q**len(selected)<=len(B)*(Q-L)**len(selected)
        color={e:i for i,S in enumerate(selected) for e in S}
        assert valid(B,color)
        if Q<=2*D:
            # Exact maximum independent matching for small factors by enumerating all subsets.
            m=max(len(S) for S in [C for r in range(ds[j]+1) for C in combinations(B,r)
                    if all(not conflict(B,x,y) for x,y in combinations(C,2))])
            assert 2*m>=density*ds[j]-1e-12
            h=ds[j]**2-len(B)
            assert h>=m*(m-1)//2
            if h:assert h/(ds[j]**2)>=density**2/16-1e-12
    return Q<=2*D
n=ok=0
for ds in ((2,2),(2,3),(2,2,2),(3,3)):
    for _ in range(180):
        As=[{(i,j) for i,j in product(range(d),repeat=2) if rng.random()<rng.choice((.5,.75,.95))}
            for d in ds]
        if not all(As):continue
        n+=1;ok+=sample(ds,As)
print(n,"arbitrarily recoloured product supports;",ok,"meeting original colour budget; all factor projections, covers and hole bounds verified")
