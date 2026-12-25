import numpy as np,random,json
rng=random.Random(34701);P=101
def rank(A):
 A=np.array(A,dtype=np.int64)%P;m,n=A.shape;k=0
 for j in range(n):
  p=next((i for i in range(k,m) if A[i,j]),None)
  if p is None:continue
  A[[k,p]]=A[[p,k]];A[k]=A[k]*pow(int(A[k,j]),-1,P)%P
  for i in range(k+1,m):
   if A[i,j]:A[i]=(A[i]-A[i,j]*A[k])%P
  k+=1
  if k==m:break
 return k
def check(V,p,label):
 d=len(V);s=len(V[0][0]);M=np.zeros((d,d),dtype=np.int64)
 D=[np.eye(s,dtype=np.int64)[V[r][p[r]]] for r in range(d)]
 # row vectors convention: eye[permutation] maps a to its image.
 W=np.empty((d,d,s,s),dtype=np.int64)
 for r in range(d):
  for u in range(d):
   W[r,u]=np.eye(s,dtype=np.int64)[V[r][p[u]]].T
 X=np.empty_like(W)
 for r in range(d):
  for u in range(d):
   X[r,u]=D[r]@W[u,r]
   # Direct matching-edge rectangle, independent inverse lookup
   cnt=0
   for a in range(s):
    b=V[u][p[r]].index(V[r][p[r]][a])
    if V[u][p[u]][b]==V[r][p[u]][a]:cnt+=1
   M[r,u]=cnt
 F=np.zeros_like(M)
 for a in range(s):
  for b in range(s):F+=X[:,:,a,b]*X[:,:,b,a].T
 assert np.array_equal(F,M)
 assert np.all(np.diag(M)==s)
 ranksW=np.array([[rank(W[:,:,a,b]) for b in range(s)] for a in range(s)])
 ranksX=np.array([[rank(X[:,:,a,b]) for b in range(s)] for a in range(s)])
 rM=rank(M);rhs=int(np.sum(ranksX*ranksX.T));crude=int(s**4*np.max(ranksW)**2)
 assert rM<=rhs<=crude
 valid=np.array_equal(M,np.eye(d,dtype=np.int64)*s)
 if valid:assert rM==d
 return {'label':label,'d':d,'fiber':s,'valid_color':bool(valid),'nonzero_offdiag':int(np.count_nonzero(M-np.eye(d,dtype=np.int64)*s)),'rank_M':rM,'component_bound':rhs,'crude':crude}
cases=[]
for s in [2,3,4,6]:
 for d in [6,12,18]:
  for mode in ['random','separable']:
   if mode=='random':V=[[rng.sample(range(s),s) for j in range(d)]for i in range(d)]
   else:
    l=[rng.sample(range(s),s) for i in range(d)];r=[rng.sample(range(s),s) for j in range(d)]
    V=[[[r[j][l[i][a]]for a in range(s)]for j in range(d)]for i in range(d)]
   p=rng.sample(range(d),d);cases.append(check(V,p,f'{mode}-{s}-{d}'))
# Explicit valid octonion d8 sign matrix and each matching
tab=['+0 +1 +2 +3 +4 +5 +6 +7','+1 -0 +3 -2 +5 -4 -7 +6','+2 -3 -0 +1 +6 +7 -4 -5','+3 +2 -1 -0 +7 -6 +5 -4','+4 -5 -6 -7 -0 +1 +2 +3','+5 +4 -7 +6 -1 -0 -3 +2','+6 +7 +4 -5 -2 +3 -0 -1','+7 -6 +5 +4 -3 -2 +1 -0']
V=[[None]*8 for _ in range(8)];ps=[]
for line in tab:
 p=[]
 for i,w in enumerate(line.split()):
  j=int(w[1:]);p.append(j);V[i][j]=[0,1] if w[0]=='+' else [1,0]
 ps.append(p)
for i,p in enumerate(ps):cases.append(check(V,p,f'octonion-{i}'))
assert all(c['valid_color'] for c in cases[-8:])
print('PASS',len(cases),'exact mod101 rank/trace/direct fixed point tests; valid octonion color cases',sum(c['valid_color'] for c in cases[-8:]))
print('separable all rank1',all(c['rank_M']==1 for c in cases if c['label'].startswith('separable')))
json.dump(cases,open('results.json','w'))
