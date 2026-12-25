import json,random,time,collections
from itertools import combinations
B=json.load(open('base.json'))['board'];n0=len(B);n=2*n0;q=4*n0
A=[[-1]*n for _ in range(n)]
baseR=[{c:j for j,c in enumerate(row) if c>=0} for row in B]
baseC=[{B[i][j]:i for i in range(n0) if B[i][j]>=0} for j in range(n0)]
for i,row in enumerate(B):
 for j,c in enumerate(row):
  if c>=0:
   for a in range(2):
    for b in range(2):A[2*i+a][2*j+b]=4*c+2*a+b
baseholes=[];hist=collections.Counter()
for r in range(n0):
 for s in range(n0):
  if B[r][s]>=0:continue
  nblock=sum(B[baseC[s][c]][baseR[r][c]]>=0 for c in baseR[r].keys()&baseC[s].keys())
  hist[nblock]+=1
  if nblock==0:baseholes.append((r,s))
assert len(baseholes)==357
R=[{j:c for j,c in enumerate(row) if c>=0} for row in A]
C=[{i:A[i][j] for i in range(n) if A[i][j]>=0} for j in range(n)]
rm=[sum(1<<j for j in r) for r in R];rc=[sum(1<<c for c in r.values()) for r in R];cc=[sum(1<<c for c in r.values()) for r in C]
f=(1<<q)-1;rng=random.Random(34501)
def bits(x):
 while x:
  b=x&-x;yield b.bit_length()-1;x-=b
def analyze(r,s):
 bad=rc[r]|cc[s]
 for i,c in C[s].items():
  for j in bits(rm[r]&rm[i]):
   a=R[r][j];b=A[i][j]
   if a==c:return None
   bad|=(1<<a)|(1<<b)|(1<<c)
 return f&~bad
def add(r,s,c):
 assert A[r][s]<0 and not (rc[r]>>c&1) and not(cc[s]>>c&1)
 A[r][s]=c;R[r][s]=c;C[s][r]=c
 rm[r]|=1<<s;rc[r]|=1<<c;cc[s]|=1<<c
# For original full clone of base with index-labelled colors, repeated-opposite triples in a hole biject with base triples.
start=time.monotonic();candidates=[(2*r+a,2*s+b) for r,s in baseholes for a in range(2) for b in range(2)]
rng.shuffle(candidates);ops=[];blocked=0;palette=0
for r,s in candidates:
 m=analyze(r,s)
 if m is None:blocked+=1;continue
 if not m:palette+=1;continue
 c=rng.choice(list(bits(m)));add(r,s,c);ops.append((r,s,c))
print('augment',len(ops),'newblock',blocked,'palette',palette,'elapsed',time.monotonic()-start,flush=True)
assert all(len(r)==len(set(r.values())) for r in R)
assert all(len(c)==len(set(c.values())) for c in C)
c4=0
for r,s in combinations(R,2):
 common=r.keys()&s.keys();assert not ({r[j] for j in common}&{s[j] for j in common})
 k=len(common);c4+=k*(k-1)//2
m=sum(map(len,R));assert m==4*35215+len(ops)
print('PASS',n,2*n,q,m,c4,'bipartite density',m/n**2,'original density',m/(2*n)**2,'elapsed',time.monotonic()-start,flush=True)
json.dump({'board':A,'n':n,'q':q,'edges':m,'C4':c4,'ops':ops,'base_obstruction_hist':dict(hist)},open('result.json','w'))
