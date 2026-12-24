import itertools as it,collections,math,random
rng=random.Random(194)
# Unit hexagon in the integral oblique basis, q(u,v)=u^2+uv+v^2.
hexagon=((1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def scale(x,a):return tuple(a*b for b in x)
def dot2(x,y):return sum(2*(x[i]*y[i]+x[i+1]*y[i+1])+x[i]*y[i+1]+x[i+1]*y[i] for i in range(0,len(x),2))
def energy(X):
 C=collections.Counter(add(x,y) for x,y in it.product(X,repeat=2));return sum(v*v for v in C.values())
def count(X,a,b):
 S=set(X);L={scale(y,a) for y in X};C=collections.Counter(add(scale(x,b),z) for x,z in it.product(X,repeat=2));t=sum(C[y] for y in L)
 E=energy(X);F=sum(v*v for v in C.values());assert F<=E and t*t<=len(X)*E
 assert t==sum(sub(scale(y,a),scale(x,b)) in S for x,y in it.product(X,repeat=2));return t,E
# Full product of regular hexagons. Rotation by +/-60 in each block is isoclinic c=1/2.
C=collections.Counter()
for d in range(1,5):
 X=[tuple(v for p in t for v in p) for t in it.product(hexagon,repeat=d)]
 if d==4:X=rng.sample(X,110) # exact subset energy only, no claim invariant
 S=set(X);N=len(X);assert all(dot2(x,x)==2*d for x in X)
 assert all(x==z for x,z in it.product(X,repeat=2) if all((a+b)%2==0 for a,b in zip(x,z)) and tuple((a+b)//2 for a,b in zip(x,z)) in S)
 for a,b in [(1,1),(2,1),(1,-1),(3,2)]:
  t,e=count(X,a,b);C['energy_bounds']+=1;C['pairs']+=t
 if d<4:
  union=set()
  for steps in it.product([-1,1],repeat=d):
   def rot(x):
    out=[]
    for k,s in enumerate(steps):u,v=x[2*k:2*k+2];out.extend(hexagon[(hexagon.index((u,v))+s)%6])
    return tuple(out)
   for x in X:
    y=rot(x);z=rot(y);assert y in S and z==sub(y,x) and dot2(x,y)==d;union.add((x,y))
   assert all(dot2(x,rot(y))+dot2(y,rot(x))<2*d for x,y in it.combinations(X,2));C['rotations']+=1
  assert len(union)==len(X)*2**d
  t,e=count(X,1,1);assert len(union)<=t
  print('hex product',d,'N',N,'union',len(union),'closure',t,'energy',e)
# Ordinary hypercube in real Euclidean coordinates with exact energy.
for d in range(1,9):
 X=list(it.product([-1,1],repeat=d));assert energy(X)==6**d
 for a,b in [(1,1),(2,1),(1,-1),(3,2)]:count(X,a,b);C['energy_bounds']+=1
print(dict(C),'exact checks passed')
