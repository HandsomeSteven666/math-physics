from itertools import product,combinations,permutations
from random import Random
from fractions import Fraction
rng=Random(352)
boards=checks=patterns=0
for n in (4,5,6,7,8):
  for _ in range(18):
    A={(i,j) for i,j in product(range(n),repeat=2) if rng.random()<.65}
    if not A:continue
    p=Fraction(len(A),n*n)
    # Exact cut discrepancy: for fixed row subset choose positives/negatives.
    DN=0
    for mask in range(1<<n):
      sz=mask.bit_count()
      v=[n*n*sum((i,j) in A for i in range(n) if mask>>i&1)-len(A)*sz for j in range(n)]
      DN=max(DN,sum(x for x in v if x>0),-sum(x for x in v if x<0))
    D=Fraction(DN,n*n)
    cells=sorted(A);rng.shuffle(cells);classes=[]
    for edge in cells:
      good=[k for k,C in enumerate(classes) if all(not ((edge[0],f[1]) in A and (f[0],edge[1]) in A) for f in C)]
      if good:classes[rng.choice(good)].append(edge)
      else:classes.append([edge])
    col={e:c for c,C in enumerate(classes) for e in C}
    boards+=1
    for c,C in enumerate(classes):
      s=len(C)
      if s<2:continue
      K=[[ (C[i][0],C[j][1]) in A for j in range(s)] for i in range(s)]
      assert all(not(K[i][j] and K[j][i]) for i,j in combinations(range(s),2))
      checks+=1
      for t in range(2,min(s,4)+1):
        base=list(combinations(range(t),2)); e=len(base)
        for bits in product((0,1),repeat=e):
          arcs=[(i,j) if b else (j,i) for (i,j),b in zip(base,bits)]
          hom=sum(all(K[v[i]][v[j]] for i,j in arcs) for v in product(range(s),repeat=t))
          assert abs(Fraction(hom)-p**e*s**t)<=e*D*s**(t-2)
          good=0
          for v in permutations(range(s),t):
            if not all(K[v[i]][v[j]] for i,j in arcs):continue
            cols=[col[C[v[i]][0],C[v[j]][1]] for i,j in arcs]
            assert c not in cols
            good+=len(set(cols))==e
          assert good>=p**e*s**t-e*D*s**(t-2)-(t*(t-1)//2+e*(e-1)//2)*s**(t-1)
          patterns+=1
      for order in (tuple(range(s)),tuple(reversed(range(s))),tuple(rng.sample(range(s),s))):
        back=sum(K[order[j]][order[i]] for i,j in combinations(range(s),2))
        for b in range(1,s+1):
          sizes=[s//b+(i<s%b) for i in range(b)]
          assert back>=p*Fraction(s*s-sum(x*x for x in sizes),2)-b*(b-1)//2*D
print(boards,"actual legal boards;",checks,"nontrivial colour classes;",patterns,"tournament counting checks; feedback bounds passed")
