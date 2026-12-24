import random,itertools as it,collections,sympy as sp
rng=random.Random(192)
def mat(n,kind):
 A=sp.eye(n)
 sq={x*x%n for x in range(1,n)}
 for i,j in it.combinations(range(n),2):
  a=int((j-i)%n in sq) if kind=='paley' else int((j-i)%n <=(n-1)//2) if kind=='cyc' else 1 if kind=='transitive' else rng.randrange(2)
  A[i,j]=a;A[j,i]=1-a
 return A
def matches(A):
 n=A.rows;M=[list(map(int,A.row(i))) for i in range(n)]
 def rec(p,used):
  i=len(p)
  if i==n:yield tuple(p);return
  for j in range(n):
   if not used>>j&1 and M[i][j] and all(not(M[i][p[k]] and M[k][j]) for k in range(i)):
    yield from rec(p+[j],used|(1<<j))
 return list(rec([],0))
def comp(p,q):return tuple(p[q[i]] for i in range(len(p)))
def inv(p):return tuple(p.index(i) for i in range(len(p)))
def Pmat(p):return sp.eye(len(p))[:,list(p)]
def audit(A):
 n=A.rows;I=sp.eye(n);J=sp.ones(n);one=sp.ones(n,1);d=A*one;G=A.T*A
 assert A+A.T==J+I
 # compute Krylov span via exact rational linear algebra
 cols=[one,d]
 for _ in range(n):cols.extend([G*cols[-2],G*cols[-1]])
 U=sp.Matrix.hstack(*sp.Matrix.hstack(*cols).columnspace())
 Vb=U.T.nullspace();V=sp.Matrix.hstack(*Vb) if Vb else sp.zeros(n,0)
 if V.cols:
  C=(V.T*V).inv()*V.T*G*V;assert V*C==G*V
  factor=sp.factor_list(C.charpoly().as_expr())[1]
  r=sum(sp.degree(f)*m for f,m in factor if m>=4 and f!=sp.Symbol('lambda')-sp.Rational(1,4))
  assert all(m%2==0 or f==sp.Symbol('lambda')-sp.Rational(1,4) for f,m in factor)
 else:r=0
 assert all((A*u).dot(v)==0 for u,v in it.product(U.columnspace(),Vb))
 L=matches(A);assert tuple(range(n)) in L
 for p in L:
  P=Pmat(p); B=A*P
  assert B+B.T==J+I and P*G==G*P and P*U==U
 Z={i for p,q in it.product(L,repeat=2) for i in range(n) if comp(p,q)[i]!=comp(q,p)[i]}
 # For actual commutator support, close under all permutations; pq != qp at i iff [(pq)^-1 qp](i)!=i, and this is a commutator in derived subgroup.
 while True:
  Znew=Z|{p[i] for p in L for i in Z}
  if Znew==Z:break
  Z=Znew
 assert len(Z)<=2*r
 good=set(range(n))-Z
 assert all(p[i] in good for p in L for i in good)
 assert all(comp(p,q)[i]==comp(q,p)[i] for p,q in it.product(L,repeat=2) for i in good)
 # Generate each good transitive orbit and verify exact shift partition + no forbidden centered progression.
 while good:
  O={min(good)}
  while True:
   new=O|{p[i] for p in L for i in O}
   if new==O:break
   O=new
  good-=O
  idx=sorted(O);T={tuple(p[i] for i in idx) for p in L}
  assert len(T)==len({p[0] for p in T})
  for p in T:
   for q in T:
    for s in T:
     pp={i:j for i,j in zip(idx,p)};qq={i:j for i,j in zip(idx,q)};ss={i:j for i,j in zip(idx,s)}
     if all(qq[ss[i]]==pp[pp[i]] for i in idx):assert p==q==s
 E={(i,p[i]) for p in L for i in range(n)}
 assert all((i in Z)==(j in Z) for i,j in E)
 return len(L),len(E),int(r),len(Z),U.cols
fixtures=[]
for n in range(2,10):
 fixtures.extend((f'rand{n}',mat(n,'random')) for _ in range(8))
 fixtures.append((f'trans{n}',mat(n,'transitive')))
 if n%2:fixtures.append((f'cyc{n}',mat(n,'cyc')))
for n in [3,7,11]:fixtures.append((f'paley{n}',mat(n,'paley')))
C=collections.Counter()
for tag,A in fixtures:
 a,b,r,z,u=audit(A);C['fixtures']+=1;C['matchings']+=a;C['union_edges']+=b;C['nontrivial_matchings']+=a>1;C['exception_dims']+=r;C['derived_support']+=z
 if tag.startswith('paley') or tag.startswith('cyc'):print(tag,'matches,edges,r,derived,U',a,b,r,z,u)
print(dict(C),'all exact checks passed')
