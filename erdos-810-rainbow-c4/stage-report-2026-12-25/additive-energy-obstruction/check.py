import random,itertools
from collections import Counter
rng=random.Random(363)
def lin(v,L):
    t=0
    for k,z in enumerate(L):
        if v>>k&1:t^=z
    return t
# Test actual models, energy and affine agreement on many actual subpieces.
it=iter(open('boards.txt').read().splitlines());tested=0
for h,line in zip(it,it):
    mode,N,trials,m=map(int,h.split())
    if not mode:continue
    v=list(map(int,line.split()));pairs=list(zip(v[::2],v[1::2]));A={a^b:a for a,b in pairs}
    D=set(A);n=N.bit_length()-1
    assert len(D)==len(set(A.values()))==len({d^a for d,a in A.items()})==m
    assert all(not((A[d]^A[e]^d) in D and (A[d]^A[e]^e) in D) for d,e in itertools.combinations(D,2))
    r=Counter((d^e,A[d]^A[e]) for d in D for e in D)
    E=sum(t*t for t in r.values());assert m*m<=E<=m**3
    maxagree=0
    for _ in range(100):
        # independently choose arbitrary L; choose intercept at an actual point
        L=[rng.randrange(N) for _ in range(n)];x=rng.choice(sorted(D));c=A[x]^lin(x,L)
        Y={d for d in D if A[d]==lin(d,L)^c};maxagree=max(maxagree,len(Y))
        for d,e in itertools.combinations(Y,2):
            h=d^e
            assert d^lin(h,L)==A[e]^A[d]^d
            assert e^lin(h,L)==A[d]^A[e]^e
            assert not(d^lin(h,L) in Y and e^lin(h,L) in Y)
        tested+=1
    print(N,m,E,round(E/m**3,7),maxagree)
# Independent exhaustive word-square / linear-image equivalence for small V.
for n in range(1,5):
    N=1<<n
    for _ in range(30):
        L=[rng.randrange(N) for _ in range(n)];Y=set(rng.sample(range(N),rng.randrange(1,N+1)))
        F={(u,v) for u in range(N) for v in range(N) if lin(u^v,L)^v in Y}
        assert len(F)==N*len(Y)
        observed={(u,v,h) for u,v in F for h in range(1,N) if (u^h,v) in F and (u,v^h) in F and (u^h,v^h) in F}
        expected={(u,v,h) for u,v in F for h in range(1,N) if all(t in Y for t in [lin(u^v,L)^v^lin(h,L),lin(u^v,L)^v^lin(h,L)^h,lin(u^v,L)^v^h])}
        assert observed==expected
        tested+=1
print('checks',tested)
