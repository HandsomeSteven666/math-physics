"""Directly verify the three explicit signed-permutation partitions."""
import json
from pathlib import Path
from itertools import combinations
for w in json.loads(Path(__file__).with_name('witnesses.json').read_text()):
    H,P=w['H'],w['P']; d=len(H)
    assert len(P)==d and all(len(row)==d for row in H)
    assert all(x in (-1,1) for row in H for x in row)
    assert all(sorted(p)==list(range(d)) for p in P)
    seen=set()
    for p in P:
        for i,j in enumerate(p):
            assert (i,j) not in seen
            seen.add((i,j))
        for i,u in combinations(range(d),2):
            assert H[i][p[i]]*H[u][p[u]]*H[i][p[u]]*H[u][p[i]]==-1
    assert len(seen)==d*d
    A=[[0]*(2*d) for _ in range(2*d)]
    for c,p in enumerate(P,1):
        for i,j in enumerate(p):
            for a in (0,1):
                A[2*i+a][2*j+(a^(H[i][j]<0))]=c
    assert all(sorted(x for x in row if x)==list(range(1,d+1)) for row in A)
    assert all(sorted(A[i][j] for i in range(2*d) if A[i][j])==list(range(1,d+1)) for j in range(2*d))
    count=0
    for i,u in combinations(range(2*d),2):
        for j,v in combinations(range(2*d),2):
            x=[A[i][j],A[i][v],A[u][j],A[u][v]]
            if all(x):
                assert len(set(x))==4
                count+=1
    print(f'd={d}, side={2*d}, rainbow four-cycles={count}')
