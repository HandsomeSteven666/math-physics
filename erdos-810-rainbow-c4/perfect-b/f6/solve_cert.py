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
if part is None:
 for k in range(d):cnf.append([X(0,k,k)])
else:
 a=0
 for l in part:
  for j in range(l):cnf.append([X(a+j,a+(j+1)%l,1)])
  a+=l
 assert a==n
 for k in range(2,d-1):
  for j in range(n):
   for w in range(j):cnf.append([-X(0,j,k),-X(0,w,k+1)])
for i,u in itertools.combinations(range(n),2):
 for j,v in itertools.combinations(range(n),2):
  for k in range(d):
   cnf.append([-X(i,j,k),-X(u,v,k),-Y(i,v),-Y(u,j)])
   cnf.append([-X(i,v,k),-X(u,j,k),-Y(i,j),-Y(u,v)])
 for orientation in (0,1):
  a=[]
  for j in range(n):
   w=p.id(('common',orientation,i,u,j)); a.append(w)
   A,B=(Y(i,j),Y(u,j)) if orientation==0 else (Y(j,i),Y(j,u))
   cnf.extend([[-w,A],[-w,B],[w,-A,-B]])
  cnf.extend(CardEnc.atmost(a,bound=3,vpool=p,encoding=EncType.seqcounter).clauses)
name=sys.argv[3] if len(sys.argv)>3 else 'cadical195'
print('START',n,part,name,'vars',p.top,'clauses',len(cnf),flush=True)
start=time.time()
stem=f'n{n}-'+(sys.argv[2] if len(sys.argv)>2 else 'any').replace(',','_')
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
