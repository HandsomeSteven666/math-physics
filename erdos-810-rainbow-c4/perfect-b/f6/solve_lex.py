import sys,itertools,time,json,os
from pysat.solvers import Solver
from pysat.card import CardEnc,EncType
from pysat.formula import IDPool
n=int(sys.argv[1]); d=6; part=tuple(map(int,sys.argv[2].split(','))) if len(sys.argv)>2 and sys.argv[2]!='any' else None
p=IDPool(); X=lambda i,j,k:p.id(('x',i,j,k)); Y=lambda i,j:p.id(('y',i,j))
cnf=[]
def ex1(v):
 cnf.append(v)
 cnf.extend([-a,-b] for a,b in itertools.combinations(v,2))
for i in range(n):
 for j in range(n):
  v=[X(i,j,k) for k in range(d)]
  cnf.append([-Y(i,j)]+v)
  cnf.extend([-x,Y(i,j)] for x in v)
  cnf.extend([-a,-b] for a,b in itertools.combinations(v,2))
for i in range(n):
 for k in range(d):
  ex1([X(i,j,k) for j in range(n)])
  ex1([X(j,i,k) for j in range(n)])
for i in range(n): cnf.append([X(i,i,0)])
assert part is not None and sum(part)==n
# In the color-0 coordinates, host is an oriented graph plus all loops.
# For n=13,d=6, unordered pairs with both arcs absent form a 2-factor.
miss=set()
a=0
for l in part:
 if n==12:
  assert l==2
 else:
  assert l>=3
 for j in range(l):
  i,u=a+j,a+(j+1)%l
  miss.add(tuple(sorted((i,u))))
 a+=l
assert all(sum(i in e for e in miss)==n-1-2*(d-1) for i in range(n))
for i,u in itertools.combinations(range(n),2):
 if (i,u) in miss:
  cnf += [[-Y(i,u)],[-Y(u,i)]]
 else:
  cnf += [[Y(i,u),Y(u,i)],[-Y(i,u),-Y(u,i)]]
# Lex-min row pattern under all automorphisms of a single missing cycle.
assert n==13 and part==(13,)
L=[Y(0,j) for j in range(2,12)]
def lexle(A,B,tag):
 e=p.id(('eqprefix',tag,0));cnf.append([e])
 for j,(x,y) in enumerate(zip(A,B)):
  cnf.append([-e,-x,y])
  g=p.id(('eqprefix',tag,j+1))
  cnf.extend([[-g,e],[-g,-x,y],[-g,x,-y],[-e,-x,-y,g],[-e,x,y,g]])
  e=g
for i in range(n):
 for direction in (1,-1):
  for transpose in (0,1):
   if i==0 and direction==1 and transpose==0: continue
   B=[Y((i+direction*j)%n,i) if transpose else Y(i,(i+direction*j)%n) for j in range(2,12)]
   lexle(L,B,(i,direction,transpose))
# Other five colors can be renamed in order of their targets in row zero.
for k in range(1,d-1):
 for j in range(n):
  for w in range(j):cnf.append([-X(0,j,k),-X(0,w,k+1)])
# Compact equivalence: s(i,u,k) is whether row i's color-k edge
# is in a column occupied by row u. Both flags cannot be true for same color.
for i,u in itertools.combinations(range(n),2):
 for orientation in (0,1):
  ss=[[],[]]
  for k in range(d):
   v=p.id(('seen',orientation,i,u,k)); w=p.id(('seen',orientation,u,i,k))
   ss[0].append(v); ss[1].append(w)
   cnf.append([-v,-w])
   for j in range(n):
    if orientation==0:
     x1,y1,x2,y2=X(i,j,k),Y(u,j),X(u,j,k),Y(i,j)
    else:
     x1,y1,x2,y2=X(j,i,k),Y(j,u),X(j,u,k),Y(j,i)
    cnf.extend([[-x1,-y1,v],[-x1,y1,-v],[-x2,-y2,w],[-x2,y2,-w]])
  a=[]
  for j in range(n):
   w=p.id(('common',orientation,i,u,j)); a.append(w)
   A,B=(Y(i,j),Y(u,j)) if orientation==0 else (Y(j,i),Y(j,u))
   cnf.extend([[-w,A],[-w,B],[w,-A,-B]])
  cnf.extend(CardEnc.atmost(a,bound=3,vpool=p,encoding=EncType.seqcounter).clauses)
  # Enforce each orientation's seen-color count equals common-neighbor count
  # through the same unary threshold auxiliary variables. Common count t in 0..3.
  # Existing flag equivalences already imply this; added small clauses transfer propagation.
  for v in ss: cnf.extend(CardEnc.atmost(v,bound=3,vpool=p,encoding=EncType.seqcounter).clauses)
name=sys.argv[3] if len(sys.argv)>3 else 'cadical195'
print('START',n,part,name,'vars',p.top,'clauses',len(cnf),flush=True)
start=time.time()
stem=f'lexn{n}-'+(sys.argv[2] if len(sys.argv)>2 else 'any').replace(',','_')
with open(stem+'.cnf','w') as f:
 f.write(f'p cnf {p.top} {len(cnf)}\n')
 f.writelines(' '.join(map(str,c))+' 0\n' for c in cnf)
with Solver(name=name,bootstrap_with=cnf,with_proof=True) as s:
 ans=s.solve();print('DONE',ans,time.time()-start,s.accum_stats(),flush=True)
 if not ans:
  proof=s.get_proof(); open(stem+".drat","w").write("\n".join(proof)+"\n"); print("PROOF",len(proof),flush=True)
 if ans:
  M=set(x for x in s.get_model() if x>0)
  mat=[[next((k+1 for k in range(d) if X(i,j,k) in M),0) for j in range(n)] for i in range(n)]
  assert all(sorted(v for v in row if v)==list(range(1,d+1)) for row in mat)
  assert all(sorted(mat[i][j] for i in range(n) if mat[i][j])==list(range(1,d+1)) for j in range(n))
  for i,u in itertools.combinations(range(n),2):
   for j,v in itertools.combinations(range(n),2):
    a=[mat[i][j],mat[i][v],mat[u][j],mat[u][v]]
    assert 0 in a or len(set(a))==4
  print(json.dumps(mat),flush=True)
  out=os.path.join(os.path.dirname(__file__),f'witness-{n}-{sys.argv[2]}.json')
  open(out,'w').write(json.dumps(mat))
