# Exact finite sanity tests; no asymptotic claim inferred from fixtures.
import itertools as it, random, collections
rng=random.Random(191)
def rainbow(A):
 n=len(A)
 for x,u in it.combinations(range(n),2):
  for y,v in it.combinations(range(n),2):
   a=[A[x][y],A[x][v],A[u][y],A[u][v]]
   if None not in a and len(set(a))<4:return False
 return True
def gen(n):
 A=[[None]*n for _ in range(n)]
 cells=list(it.product(range(n),repeat=2));rng.shuffle(cells)
 for x,y in cells:
  C=[c for c in range(n) if c not in A[x] and c not in [A[u][y] for u in range(n)]];rng.shuffle(C)
  for c in C:
   A[x][y]=c
   if rainbow(A):break
   A[x][y]=None
 return A
def wit(A,h,X=None,Y=None):
 x,y=h;n=len(A);X=range(n) if X is None else X;Y=range(n) if Y is None else Y
 W=[]
 for u,v in it.product(X,Y):
  if u!=x and v!=y and A[x][v] is not None and A[x][v]==A[u][y] and A[u][v] is not None:
   W.append(frozenset([(x,v),(u,y),(u,v)]))
 return W
def disj(W,k):
 return any(len(set.union(set(),*map(set,C)))==3*k for C in it.combinations(W,k))
# Large witness count fixture: all arms distinct, reflected diagonal unique, no C4.
def star(n):
 A=[[None]*n for _ in range(n)]
 for j in range(1,n):
  A[0][j]=A[j][0]=j-1; A[j][j]=n-1
 return A
# Star reflecting all same inner diagonal has no 4-cycle (center is absent).
fixtures=[gen(n) for n in [5,6,8,10,12] for _ in range(8)]+[star(n) for n in [4,6,10,16]]
counts=collections.Counter()
for A in fixtures:
 assert rainbow(A);n=len(A);cells=list(it.product(range(n),repeat=2)); counts['fixtures']+=1
 assert all(len([v for v in row if v is not None])==len(set(v for v in row if v is not None)) for row in A)
 assert all(len([A[i][j] for i in range(n) if A[i][j] is not None])==len(set(A[i][j] for i in range(n) if A[i][j] is not None)) for j in range(n))
 full={h:wit(A,h) for h in cells}
 for h,W in full.items():
  assert not W or A[h[0]][h[1]] is None
  assert sum(map(len,W))==len(set.union(set(),*map(set,W)))
  counts['witnesses']+=len(W)
 for _ in range(12):
  R={i for i in range(n) if rng.random()<.65};T={j for j in range(n) if rng.random()<.65}
  B=[[A[x][y] if x in R or y in T else None for y in range(n)] for x in range(n)]
  Rcells=[(x,y) for x,y in cells if x in R or y in T]
  if not Rcells:continue
  orig={h:wit(B,h) for h in cells}
  for h,W in full.items():
   expected={w for w in W if all(x in R or y in T for x,y in w)}
   assert set(orig[h])==expected
  # One arbitrary corrupt revealed value; decoder needs two disjoint supports.
  x,y=rng.choice(Rcells);B[x][y]=rng.choice([None]+list(range(n)))
  for h in cells:
   D=disj(wit(B,h),2)
   if A[h[0]][h[1]] is not None:assert not D
   if len(orig[h])>=3:assert D;counts['robust_heavy']+=1
   counts['corruption_cell_checks']+=1
  # Internal triangles vs internal witnesses in random rectangles.
  X={i for i in range(n) if rng.random()<.7};Y={j for j in range(n) if rng.random()<.7}
  triangles=0;auth=0
  for u,v in it.product(X,Y):
   if A[u][v] is None:continue
   P={A[u][y] for y in Y if A[u][y] is not None}
   Q={A[x][v] for x in X if A[x][v] is not None}
   triangles+=len(P&Q);auth+=1
  assert triangles-auth==sum(len(wit(A,h,X,Y)) for h in it.product(X,Y))
  counts['rectangles']+=1;counts['false_triangles']+=triangles-auth
# Exact enumeration of Bernoulli strip variables for one fixed heavy hole: distinct u/v pairs => Bin(w,theta^2).
A=star(6);h=(0,0);W=wit(A,h);assert len(W)==5
from math import comb
hist=collections.Counter()
for bits in it.product([0,1],repeat=10):
 R={i+1 for i,b in enumerate(bits[:5]) if b};T={i+1 for i,b in enumerate(bits[5:]) if b}
 z=sum(i in R and i in T for i in range(1,6));hist[z]+=1
assert hist=={k:comb(5,k)*3**(5-k) for k in range(6)}
print(dict(counts),'exact strip law',sorted(hist.items()),'all passed')
