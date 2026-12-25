from itertools import combinations
it=iter(open("boards.txt").read().splitlines())
for header,line in zip(it,it):
    mode,n,trials,m=map(int,header.split());v=list(map(int,line.split()));S=list(zip(v[::2],v[1::2]))
    add=(lambda x,y:x^y) if mode else (lambda x,y:(x+y)%n)
    sub=(lambda x,y:x^y) if mode else (lambda x,y:(x-y)%n)
    D={add(a,b) for a,b in S}
    assert len(S)==len(D)==len({a for a,b in S})==len({b for a,b in S})==m
    assert all(not (add(a,y) in D and add(x,b) in D) for (a,b),(x,y) in combinations(S,2))
    C={}
    for c in range(n):
      for a,b in S:
        e=(sub(c,a),add(c,b));assert e not in C;C[e]=c
    assert len(C)==n*m
    for r in range(n):
      cols={C[r,u] for u in range(n) if (r,u) in C};assert len(cols)==m
    for u in range(n):
      cols={C[r,u] for r in range(n) if (r,u) in C};assert len(cols)==m
    for c in range(n):
      es=[(sub(c,a),add(c,b)) for a,b in S]
      assert all(not((r,v) in C and (s,u) in C) for (r,u),(s,v) in combinations(es,2))
    print("F2^k" if mode else "cyclic",n,"d",m,"edges",n*m,"density",round(m/n,6),"validated")
