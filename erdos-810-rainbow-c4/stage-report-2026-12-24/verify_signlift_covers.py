import itertools as it,collections,random,math
import sympy as sp
rng=random.Random(193)
def build(n,kind):
 H=sp.ones(n)
 if kind=='skew':
  for i,j in it.combinations(range(n),2):H[i,j]=rng.choice([-1,1]);H[j,i]=-H[i,j]
 elif kind=='random':
  for i,j in it.product(range(n),repeat=2):H[i,j]=rng.choice([-1,1])
 elif kind=='cyc':
  for i,j in it.combinations(range(n),2):H[i,j]=1 if (j-i)%n <=(n-1)//2 else -1;H[j,i]=-H[i,j]
 return H
def lift(H):
 n=H.rows
 return sp.Matrix(2*n,2*n,lambda i,j:(1+(-1)**((i%2)+(j%2))*H[i//2,j//2])/2)
def match(A,partial=True):
 N=A.rows;E=[(i,j) for i,j in it.product(range(N),repeat=2) if A[i,j]];rng.shuffle(E);p={}
 for i,j in E:
  if i not in p and j not in p.values() and all(not(A[i,v] and A[u,j]) for u,v in p.items()):p[i]=j
 return p
def allfull(A):
 N=A.rows;L=[list(map(int,A.row(i))) for i in range(N)]
 def rec(p,used):
  i=len(p)
  if i==N:yield dict(enumerate(p));return
  for j in range(N):
   if not used>>j&1 and L[i][j] and all(not(L[i][v] and L[u][j]) for u,v in enumerate(p)):
    yield from rec(p+[j],used|(1<<j))
 return list(rec([],0))
def perm(p,N):
 P=sp.zeros(N)
 for i,j in p.items():P[j,i]=1
 return P
def f2(A):return sum(x*x for x in A)
def audit(A,p):
 N=A.rows;n=N//2;D=sp.eye(N)[:,[i^1 for i in range(N)]];S=sp.ones(N)+sp.eye(N)-D
 M=perm(p,N);k=len(p);d=N-k
 assert all(A[i,j] for i,j in p.items());assert all(not(A[i,v] and A[u,j]) for (i,j),(u,v) in it.combinations(p.items(),2))
 # Match all unmatched rows to all unmatched cols arbitrarily.
 P=perm(p|dict(zip(sorted(set(range(N))-set(p)),sorted(set(range(N))-set(p.values())))),N);B=A*P
 R=list(p);C=list(p.values());e=sum(A[i,j] for i,j in it.product(R,C));Delta=e-sp.Rational(k*k,2)
 assert 2*abs(Delta)<=d*d
 assert f2(B+B.T-S)<=10*N*d
 assert f2(A*M+M.T*A.T-S)<=25*N*d
 if d==0:assert P*D==D*P and B+B.T==S
 return M
C=collections.Counter()
for n in range(2,9):
 for typ in ['skew','random','cyc','ones']:
  for _ in range(5 if typ in ('skew','random') else 1):
   H=build(n,typ);A=lift(H);N=A.rows;C['fixtures']+=1
   if n<=5:
    F=allfull(A)
    if F:assert H.det()!=0
    for p in F:audit(A,p);C['complete_matchings']+=1
   for _ in range(8):
    p=match(A);audit(A,p);C['partial_checks']+=1
   # Fractional exact cover from an arbitrary greedy partition; also add an alternative partition at half weight each.
   matrices=[]
   for j in range(2):
    rem={(i,l) for i,l in it.product(range(N),repeat=2) if A[i,l]};L=[]
    while rem:
     p={};seq=list(rem);rng.shuffle(seq)
     for i,l in seq:
      if i not in p and l not in p.values() and all(not(A[i,v] and A[u,l]) for u,v in p.items()):p[i]=l
     assert p
     L.append(audit(A,p));rem-=set(p.items())
    matrices+=L
   T=sp.Rational(len(matrices),2);assert T>=n
   assert sum(matrices,sp.zeros(N))/2==A.T
   assert f2(H*H.T/T-sp.eye(n))<=25*n*n*(1-n/T)
   C['exact_fractional_covers']+=1
# Explicit n=2 skew Hadamard sign lift exact full cover, both compatible signed shifts.
H=sp.Matrix([[1,1],[-1,1]]);A=lift(H);F=allfull(A);found=False
for p,q in it.combinations(F,2):
 if perm(p,4)+perm(q,4)==A.T:found=True;assert H*H.T==2*sp.eye(2)
assert found
print(dict(C),'exact optimal n=2 cover verified; all passed')
