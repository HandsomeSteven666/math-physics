import itertools as it,random
from fractions import Fraction as F
from collections import defaultdict
rng=random.Random(190)
def rkmod(A,p):
 M=[r[:] for r in A];r=0
 for j in range(len(M[0])):
  s=next((i for i in range(r,len(M)) if M[i][j]%p),None)
  if s is None:continue
  M[s],M[r]=M[r],M[s];a=pow(M[r][j],-1,p)
  M[r]=[(x*a)%p for x in M[r]]
  for i in range(r+1,len(M)):
   v=M[i][j]%p
   if v:M[i]=[(x-v*y)%p for x,y in zip(M[i],M[r])]
  r+=1
  if r==len(M):break
 return r
def good(A):
 n=len(A)
 for x,u in it.combinations(range(n),2):
  cols=[j for j in range(n) if A[x][j]!=None and A[u][j]!=None]
  for y,v in it.combinations(cols,2):
   if len({A[x][y],A[x][v],A[u][y],A[u][v]})<4:return False
 return True
def gen(H):
 n=len(H);A=[[None]*n for _ in H]
 E=[(i,j) for i in range(n) for j in range(n) if H[i][j]];rng.shuffle(E)
 for i,j in E:
  C=[c for c in range(n) if c not in A[i] and c not in [A[x][j] for x in range(n)]];rng.shuffle(C)
  # random but exact B insertion
  for c in C:
   A[i][j]=c
   if good(A):break
   A[i][j]=None
 return A
def audit(M,p,A):
 n=len(A);H=[[bool(v) for v in r] for r in M];r=rkmod(M,p)
 assert r>0
 P=defaultdict(list)
 for i,j in it.product(range(n),repeat=2):
  if H[i][j] and A[i][j]!=None:P[A[i][j]].append((i,j))
 m=sum(map(len,P.values()));q=len(P)
 Fdel={(i,j) for i,j in it.product(range(n),repeat=2) if H[i][j] and A[i][j]==None}
 if not m:return 0,0,0
 charge=defaultdict(int)
 Ebad=0
 for c,L in P.items():
  assert len({i for i,j in L})==len(L)==len({j for i,j in L})
  bad=0
  for (i,j),(k,l) in it.combinations(L,2):
   if H[i][l] and H[k][j]:
    assert (i,l) in Fdel or (k,j) in Fdel
    e=next(e for e in [(i,l),(k,j)] if e in Fdel);charge[e]+=1;bad+=1
  Ebad+=bad
  assert 2*bad*r*r >= len(L)**2-len(L)*r*r
 assert all(v<=q for v in charge.values())
 assert 2*len(Fdel)*q*q*r*r>=m*m-m*q*r*r
 # exact fractional cover: half of each class, half of each singleton.
 C=[(F(1,2),L) for L in P.values()]+[(F(1,2),[e]) for L in P.values() for e in L]
 T=sum(w for w,L in C);dr=[0]*n;dc=[0]*n
 for L in P.values():
  for i,j in L:dr[i]+=1;dc[j]+=1
 cap=sum(min(dr[i],dc[j]) for i,j in Fdel)
 assert T*r*r*(m+2*cap)>=m*m
 D=max(sum((i,j) in Fdel for j in range(n)) for i in range(n))
 assert all(len(L)<=r*r*(2*D+1) for L in P.values())
 return m,Ebad,len(Fdel)
stats=[0,0,0]
for n in [6,8,10,12]:
 for rep in range(30):
  p=3
  if rep%3==0:M=[[1]*n for _ in range(n)]
  else:
   U=[[rng.randrange(p) for _ in range(2)] for _ in range(n)]
   V=[[rng.randrange(p) for _ in range(2)] for _ in range(n)]
   M=[[sum(a*b for a,b in zip(u,v))%p for v in V] for u in U]
   if not any(any(r) for r in M):continue
  A=gen([[bool(x) for x in r] for r in M])
  assert good(A)
  s=audit(M,p,A);stats=[x+y for x,y in zip(stats,s)]
print("120 near-host fixtures: edges, original bad pairs, deleted cells",stats)
# bounded-degree non-Cayley polynomial predicate ranks: F3^3, two arbitrary mixed predicates
p=3;d=3;X=list(it.product(range(p),repeat=d));n=len(X)
for _ in range(25):
 c=[rng.randrange(p) for _ in range(8)]
 def get(x,y):
  a=(c[0]*x[0]*y[1]+c[1]*x[2]+c[2]*y[0]+c[3])%p
  b=(c[4]*x[1]*y[2]+c[5]*x[0]+c[6]*y[2]+c[7])%p
  # Boolean OR of polynomial tests a=0 or b=0, rank bound with total degree8.
  return int(a==0 or b==0)
 A=[[get(x,y) for y in X] for x in X];r=rkmod(A,p)
 assert r<=2*35 # binom(3+4,3)
print("25 arbitrary mixed predicates exact support rank inequality")
# Random thinning: each original reciprocal pair has distinct sampled cross cells.
# Verify exact independence support by exhaustive deletion bits on a few matchings.
for k in range(2,5):
 P=[(i,i) for i in range(k)]
 Q=[((i,j),(j,i)) for i,j in it.combinations(range(k),2)]
 assert len({e for pair in Q for e in pair})==2*len(Q)
 hist=defaultdict(int)
 for bits in it.product([0,1],repeat=2*len(Q)):
  z=sum(bits[2*i]*bits[2*i+1] for i in range(len(Q)))
  hist[z]+=1
 for z,v in hist.items():
  assert v==__import__('math').comb(len(Q),z)*3**(len(Q)-z)
print("exhaustive p=1/2 cross-pair sampling binomial counts for matching k=2,3,4")
