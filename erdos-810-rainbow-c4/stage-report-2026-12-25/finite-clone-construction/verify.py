import json
from itertools import combinations
base=json.load(open('base.json'))['board'];D=json.load(open('result.json'));A=D['board'];N=len(A)
assert D['q']==2*N==1536 and N==2*len(base)
B=[[-1]*N for _ in range(N)]
for i,row in enumerate(base):
 for j,c in enumerate(row):
  if c>=0:
   for a in range(2):
    for b in range(2):B[2*i+a][2*j+b]=4*c+2*a+b
for i,j,c in D['ops']:
 assert B[i][j]<0;B[i][j]=c
assert A==B
R=[{j:c for j,c in enumerate(r) if c>=0} for r in A];assert all(len(r)==len(set(r.values())) for r in R)
assert all(-1<=c<2*N for row in A for c in row)
for j in range(N):
 colors=[r[j] for r in R if j in r];assert len(colors)==len(set(colors))
k4=0
for r,s in combinations(R,2):
 common=r.keys()&s.keys();assert not ({r[j] for j in common}&{s[j] for j in common})
 k=len(common);k4+=k*(k-1)//2
assert k4==D['C4']==301428034 and sum(map(len,R))==D['edges']==141516
print('PASS 1536 vertices, <=1536 colors, 141516 edges, 301428034 rainbow C4; exact clone and 656 additions replayed')
