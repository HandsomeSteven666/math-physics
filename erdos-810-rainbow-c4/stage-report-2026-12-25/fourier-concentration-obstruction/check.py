import itertools,random,math
from collections import Counter
rng=random.Random(362)
it=iter(open("boards.txt").read().splitlines())
tests=0
for header,line in zip(it,it):
    mode,n,trials,m=map(int,header.split());v=list(map(int,line.split()));pairs=list(zip(v[::2],v[1::2]))
    add=(lambda x,y:x^y) if mode else (lambda x,y:(x+y)%n)
    sub=(lambda x,y:x^y) if mode else (lambda x,y:(x-y)%n)
    D={add(a,b) for a,b in pairs}
    assert len(D)==len({a for a,b in pairs})==len({b for a,b in pairs})==m
    assert all(not(add(a,y) in D and add(x,b) in D) for (a,b),(x,y) in itertools.combinations(pairs,2))
    B=[sum(add(d,h) not in D for d in D) for h in range(n)]
    sets=[{0},set(range(n))]
    if mode:
        for t in range(n.bit_length()):
            sets.append(set(range(1<<t)))
        for _ in range(20):
            H={0}
            for u in rng.sample(range(n),rng.randrange(n.bit_length())):
                H|={x^u for x in H}
            sets.append(H)
    else:
        sets += [set(range(0,n,k)) for k in range(1,n+1) if n%k==0]
    sets += [set(rng.sample(range(n),rng.randint(1,n))) for _ in range(10)]
    for S in sets:
        s=len(S); r=Counter(sub(u,w) for u in S for w in S)
        P=Counter(add(a,u) for a,b in pairs for u in S)
        actual=sum(x*x for x in P.values())-m*s
        bound=2*sum(r[h]*B[h] for h in r)
        assert m*m*s*s-m*s*n<=n*actual<=n*bound
        if mode and 0 in S and all(x^y in S for x in S for y in S):
            coeff=[sum((-1)**((x&k).bit_count()%2) for x in D) for k in range(n)]
            tail=sum(coeff[k]**2 for k in range(n) if any((x&k).bit_count()%2 for x in S))
            assert 2*s*tail>=s*m*m-m*n
            assert n*sum(B[h] for h in S)==s*tail
        tests+=1
    print(mode,n,m,len(sets),"pass")
print("total",tests)
