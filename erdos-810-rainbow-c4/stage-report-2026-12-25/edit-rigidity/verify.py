import json,collections
A=json.load(open('board.json'))['board'];n=len(A)
R=[{c:j for j,c in enumerate(row) if c>=0} for row in A]
C=[{A[i][j]:i for i in range(n) if A[i][j]>=0} for j in range(n)]
assert all(len(R[i])==sum(x>=0 for x in A[i]) for i in range(n))
assert all(len(C[j])==sum(A[i][j]>=0 for i in range(n)) for j in range(n))
sizes=collections.Counter(c for row in A for c in row if c>=0)
T=0;counts=collections.Counter();hits=collections.Counter();split=collections.Counter()
for r in range(n):
 for s in range(n):
  if A[r][s]>=0:continue
  triples=[]
  for c in R[r].keys()&C[s].keys():
   i,j=C[s][c],R[r][c]
   if A[i][j]>=0:
    triple=(r*n+j,i*n+s,i*n+j);triples.append(triple);hits.update(triple)
    split[(triple[0],0)]+=1;split[(triple[1],1)]+=1;split[(triple[2],2)]+=1
  assert len(set(e for tri in triples for e in tri))==3*len(triples)
  counts[len(triples)]+=1;T+=len(triples)
independent=sum(len(R[r].keys()&C[s].keys())-1 for r in range(n) for s in range(n) if A[r][s]>=0)
assert independent==T and sum(hits.values())==3*T
for r in range(n):
 for s in range(n):
  c=A[r][s]
  if c<0:continue
  e=r*n+s
  assert split[e,0]<=sizes[c]-1 and split[e,1]<=sizes[c]-1 and split[e,2]<=min(len(R[r]),len(C[s]))-1
  assert hits[e]<=2*(sizes[c]-1)+min(len(R[r]),len(C[s]))-1
print('PASS holes',sum(counts.values()),'obstructions',T,'max',max(counts),'max witness degree',max(hits.values()),'histogram',sorted(counts.items()))
json.dump(dict(n=n,edges=sum(sizes.values()),T=T,histogram=dict(counts),max_edge_degree=max(hits.values())),open('result.json','w'))
