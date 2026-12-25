import json
from itertools import combinations
from collections import defaultdict
from random import Random
rng=Random(357)
def extract(col):
    ids={e:i for i,e in enumerate(sorted(col))}
    M=defaultdict(list)
    for e,c in col.items():M[c].append(e)
    P=[]
    for c,C in sorted(M.items()):
        for a,b in combinations(sorted(C),2):
            for e1,e3 in ((a,b),(b,a)):
                e2=e1[0],e3[1]
                if e2 not in col:continue
                assert col[e2]!=c and (e3[0],e1[1]) not in col
                P.append((e1,e2,e3,(1<<(2*ids[e1]))^(1<<(2*ids[e2]))^(1<<(2*ids[e2]+1))^(1<<(2*ids[e3]+1))))
    return P,ids
def elim(P,order):
    basis={}
    for k in order:
        x=P[k][-1];proof=1<<k;y=1
        while x:
            i=x.bit_length()-1
            if i not in basis:
                basis[i]=(x,proof,y)
                break
            z,q,b=basis[i];x^=z;proof^=q;y^=b
        if not x and y:return basis,proof
    return basis,0
out=[]
for item in json.load(open("known_boards.json"))+json.load(open("medium_boards.json")):
    n=item["n"];d=item["d"];col={(i,j):c for i,row in enumerate(item["board"]) for j,c in enumerate(row) if c>=0}
    P,ids=extract(col);best=None
    for run in range(5):
        order=list(range(len(P)))
        if run:rng.shuffle(order)
        B,p=elim(P,order)
        if not p:
            assert all(not elim(P,order)[1] for _ in range(1))
            break
        if best is None or p.bit_count()<best.bit_count():best=p
    if best:
        chosen=[P[i] for i in range(len(P)) if best>>i&1]
        x=0
        for e,f,g,b in chosen:x^=b
        assert x==0 and len(chosen)%2
        out.append(dict(n=n,d=d,paths=[[list(e),list(f),list(g)] for e,f,g,b in chosen]))
    print(n,d,"m",len(col),"forms",len(P),"all-one",best is None,"odd witness size",0 if best is None else best.bit_count(),flush=True)
json.dump(out,open("odd-witnesses.json","w"),separators=(",",":"))
# Separately verify each stored witness using literal incidence parity
# (not Gaussian's bitsets) and actual path validity.
from collections import Counter
boards={(it["n"],it["d"]):it["board"] for it in json.load(open("known_boards.json"))+json.load(open("medium_boards.json"))}
for w in json.load(open("odd-witnesses.json")):
    board=boards[w["n"],w["d"]];counts=Counter();colcounts=Counter()
    for es in w["paths"]:
        a,b,c=map(tuple,es); ca=board[a[0]][a[1]];cb=board[b[0]][b[1]];cc=board[c[0]][c[1]]
        assert ca==cc!=cb and min(ca,cb)>=0 and a[0]==b[0] and b[1]==c[1] and board[c[0]][a[1]]<0
        for e,side in ((a,0),(b,0),(b,1),(c,1)):counts[e,side]+=1
        colcounts[ca]+=1;colcounts[cb]+=1
    assert all(v%2==0 for v in counts.values()) and all(v%2==0 for v in colcounts.values())
    assert len(w["paths"])%2==1
print("literal odd-witness verification passed")
# Abstract F4 spread: F4 multiplication by alpha maps bit pairs (a,b) -> (b,a xor b).
def mul2(x):return ((x<<1)&3)^(3 if x&2 else 0)
pairs=[]
for a in range(4):pairs.append((1|(a<<2),2|(mul2(a)<<2)))
pairs.append((4,8))
assert len(set(x for p in pairs for x in (p[0],p[1],p[0]^p[1])))==15
assert all(any(not ((x&a).bit_count()%2) and not ((x&b).bit_count()%2) for a,b in pairs) for x in range(16))
print("abstract spread clauses unsatisfiable on all 16 vectors")
