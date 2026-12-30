# Exact cap opposite-conflict spectrum and strict Hoffman gap

Working research note. Original Erdős #810 remains open. Restricted and conditional results only; not peer reviewed. Computational diagnostics use deterministic seeds.

## R1053 — exact cap opposite-conflict spectrum, strict Hoffman equality obstruction and critical palette scaling

Original arbitrary #810 OPEN. Attempt to sharpen R1052 diffuse coarse recolor obstruction uses exact finite-field incidence geometry of cap outer support. The opposite-only conflict graph of cap edges is Cayley graph of a finite Heisenberg group; computed all eigenvalues/multiplicities, Hoffman bound p⁴ and weighted version. Proved exact equality IMPOSSIBLE for every odd prime via full finite functional classification (bound p⁴−1). This is still critical exponent, not enough for star density/palette scaling; no global proof. 

### 1. Point-plane and Heisenberg parametrization
Outer anisotropic cap incidence on G=F_p³, edges between row (x,z) and col (u,t), x,u∈F_p², when t−z=Q(u−x). Let Q(x)=B(x,x), B nondegenerate symmetric diagonal (1,−ν) with nonsquare ν, p odd. Transform row R=z+Q(x), col C=t−Q(u), so incidence C=R−2B(u,x). Each actual coarse edge uniquely tuple (x,u,R), with C determined, total p⁵. Define graph G on these edges: adjacent iff distinct physical rows, distinct physical cols, both crossed physical cells occupied in outer S. Unlike ordinary conflict graph, NO edges for shared row or shared col (necessary for weighted coarse count across distinct rows/cols). This is genuine opposite-only conflict graph.

For second edge (x+X,u+U,R+ΔR), crossed occupancy iff
 ΔR=2B(u,X)=2B(u+U,X),
equivalently B(U,X)=0 and ΔR=2B(u,X). Under these equations distinct physical row/col iff X≠0,U≠0 (if X=0 then ΔR=0 and row same; if U=0 then C same). Transform ζ=R−B(u,x). Then
 Δζ=B(u,X)−B(U,x),
so identify vertices with Heisenberg group law
 (x,u,ζ)*(X,U,Z)=(x+X,u+U,ζ+Z+B(u,X)−B(U,x)).
Associativity from bilinear cocycle, inverse negation; undirected Cayley connection set (X,U,0) with X,U nonzero and B(U,X)=0 (closed under inverse). Degree D=(p²−1)(p−1). Original coordinate transform and increments exact.

### 2. Full exact adjacency spectrum without invoking representation classification
Use normalized complex finite Fourier. Let χ(s)=exp(2πi s/p). Central Fourier mode λ∈F_p, function χ(λζ) f(x,u), block operator
 A_λ f(x,u)=Σ_{X≠0,U≠0,B(U,X)=0} χ(λ[B(u,X)−B(U,x)]) f(x+X,u+U).

For λ=0, characters χ(B(a,x)+B(b,u)) for a,b∈F_p² diagonalize. λ=0 eigenvalue D when a=b=0; otherwise if b=0 inner U-sum p−1 gives −(p−1). If b≠0, U⊥X nonzero sum p−1 when X∈span b, otherwise −1. Thus eigenvalue p Σ_{X∈span b\{0}}χ(B(a,X))−Σ_{X≠0}χ(B(a,X)). If a,b both nonzero and orthogonal, value p²−p+1; otherwise −(p−1). Multiplicity of positive p²−p+1 = (p²−1)(p−1)=D (choose nonzero a and b⊥a nonzero). Negative multiplicity p⁴−1−D in this central-zero sector.

For each λ≠0 expand f(x,u)=Σ_k g_k(x)χ(λ B(k,u)). A summand from X,U sends input k to output k'=k+X, U factor χ(λ B(U,k−x)). Thus l=x+k' is invariant (input (x+X)+k=l). For each of p² values of l let physical t=x−l/2. Since U⊥X, k−x=l−X−2x gives U-phase −2λB(U,t). Summing nonzero U⊥X yields p−1 if t proportional X (includes t=0), otherwise −1. Therefore each l block is exact operator on functions on F_p²:
 Tf(t)=p Σ_{X≠0:t∈span X} f(t+X)−Σ_{X≠0} f(t+X).
For t≠0 rewrite pΣ_{s∈line(t)} f(s)−(p−1)f(t)−Σ_s f(s); at t=0 equals (p−1)Σ_{s≠0}f(s).

Diagonalize using p+1 nonzero lines partition, each p−1 nonzero elements:
- f(0)=0 and each line nonzero values sum0: (p+1)(p−2) dimensions, eigen −(p−1).
- f(0)=0, f constant on each nonzero line with global sum0: p dimensions, eigen (p−1)².
- radial f(0)=a,f(t≠0)=b: action (p−1)[[0,p²−1],[1,−2]] on (a,b); eigen (p−1)² and −(p²−1).
Thus each λ≠0 has p² copies of this block, min eigen −(p²−1) multiplicity p² per λ. Whole graph spectrum:
D multiplicity1;
p²−p+1 multiplicity D (λ=0);
−(p−1) multiplicity (p⁴−1−D)+(p−1)p²(p+1)(p−2);
(p−1)² multiplicity (p−1)p²(p+1);
−(p²−1) multiplicity (p−1)p².
All multiplicities sum p⁵, complete diagonalization. No protected literature source used; elementary derivation.

For subset T independent in opposite-only conflict graph, Hoffman alpha≤p⁵(p²−1)/(D+p²−1)=p⁴. Weighted for nonnegative w on outer edges, let W=Σ w. By spectrum,
 wᵀ A w ≥(p²−1)(W²/p⁴−||w||₂²).
In particular max entry b gives positive if W>b p⁴. This is true actual coarse opposite-conflict weight, excludes same physical row/col as needed for block transfer R1052.

### 3. Exact Hoffman equality p⁴ impossible (all odd p)
If independent T size p⁴, Hoffman equality forces indicator minus constant into unique minimum eigenvalue sector, entirely NONZERO central modes. Therefore averaging over ζ gives constant 1/p at each (x,u), i.e. T is graph of a single function ζ=φ(x,u) on all F_p²×F_p². Independence means for every nonzero X,U with B(X,U)=0,
 φ(x+X,u+U)−φ(x,u)≠B(u,X)−B(U,x).

Use coordinates B(x,u)=x1u1−νx2u2. On plane A varying x1,u2 with x2,u1 fixed, define ψ_A=φ−u1x1−νx2u2. Any two plane positions differing BOTH coords must have different ψ by forbidden increment. Thus for each of p values its inverse image is a star (single row or single col), size≤p. Since plane full p² cells, every value class exactly p, complete row or col. Cannot mix complete row and col because they intersect. Thus precisely one of two types:
 A_X1: ψ_A independent x1, permutation in u2; so Δx1 φ=u1 Δx1 along each line.
 A_U2: ψ_A independent u2, permutation in x1; so Δu2 φ=νx2 Δu2.
The type array A indexed (x2,u1) has one of these per plane.
Similarly plane B varying x2,u1 with x1,u2 fixed, define ψ_B=φ+νx2u2+x1u1, either
 B_X2: Δx2 φ=−νu2 Δx2 (ψ_B independent x2, permutation u1);
 B_U1: Δu1 φ=−x1 Δu1 (ψ_B independent u1, permutation x2).
Type array B indexed (x1,u2).

Mixed derivatives contradiction rule: if for some fixed x2 two distinct u1 values have A_X1, and for some fixed u2 two distinct x1 values have B_U1, evaluate φ at the rectangle of these two x1 and two u1 with fixed x2,u2. Horizontal differences imply mixed difference +Δx1Δu1, vertical imply −Δx1Δu1, unequal odd p. Therefore (exists row x2 in A with ≥2 X1) and (exists col u2 in B with ≥2 U1) incompatible. Similarly (exists col u1 of A with ≥2 U2) and (exists row x1 B with ≥2 X2) incompatible via x2,u2 rectangle (factors ±ν).

Case I: some row of A has ≥2 X1. Then every B col has ≤1 U1, so some B row has ≥2 X2 (average ≥p−1). Hence every A col has ≤1 U2. For each fixed u=(u1,u2), in x-grid at most one horizontal line x2 is bad A_U2, and at most one vertical line x1 bad B_U1. On good horizontal lines derivative x1=u1, good vertical derivative x2=−νu2. Integrating on nonempty good-line intersection and extending along all good lines gives
 φ(x,u)=B(u,x)+F(u)
 for all x except possibly the one intersection of bad lines (if none, no exceptions). Fix u1 and choose distinct u2=a,b. At common good x's (for these two u) the ψ_A difference is F(u1,a)−F(u1,b)−2νx2(a−b). Choose x2 making zero. Among p choices x1 at most two excluded (one per u), p≥3 ⇒ one good for both. At this fixed x2,u1 plane equality of ψ_A at same x1 two distinct u2 contradicts A_X1 (permutation u2), hence plane must be A_U2. But fix one u2=a; at least p−1 x1 in plane good for that u, yielding ψ_A independent of x1 via displayed formula, contradict A_U2 permutation in x1. p−1≥2.

Case II: every row of A has ≤1 X1. Some A col has ≥2 U2 (total ≥p(p−1)), hence every B row has ≤1 X2. For each fixed x, now in u-grid all but one u1 give A_U2 and all but one u2 give B_U1. Integrating good lines gives φ(x,u)=−B(u,x)+F(x) except at most one u. Fix x2 and distinct x1=a,b. For common good u's, ψ_A difference F(a,x2)−F(b,x2)−2u1(a−b). Choose u1 making zero; among p choices u2 some good for both. Equality at same u2 across distinct x1 contradicts A_U2 (permutation x1), so plane is A_X1. But fixing x1=a yields at least p−1 u2 with displayed formula, ψ_A constant in u2, contradict A_X1 permutation u2. Done. Thus alpha≤p⁴−1 for all odd p. This is a strict finite improvement, NOT α=o(p⁴) or fixed factor gap. Near equality spectral gap alone not sufficient: if |T|=(1−η)p⁴ then mass of indicator outside min-eigen and constant sectors ≤O(η |T|) by spectral gap ≈p²; central average squared variation bound only gives Σ_{x,u}(fiber multiplicity−mean)²=O(η p⁵), inadequate graph-of-function approximation for fixed η. No unsupported stability upgrade.

### 4. Critical scaling and possible amplification gate (not proved)
In R1052 coarse transfer, suppose actual cap-scrambled base side n=K n0, outer K=p³, inner density d0 and utilization e, final d=d0/p. Fractional M on base with max M≤K0/n, mass k=c n. Coarse normalized weights B_{ij}=Σ_{physical i,j block} M/n0 have row/col sums≤1, total W=cK and max b≤K0/K, supported on actual outer cap S. Weighted opposite-only conflict above gives ≥(p²−1)[c²K²/p⁴−K0 c]=(p²−1)c(c p²−K0). Thus even if weight transfer to coarse blocks could be justified without loss, positivity requires c p²>K0. Typical guaranteed average class fraction of repaired star at palette coefficient C² is only of order d²e⁴=d0²e⁴/p², so critical constants NOT favorable in general. This is exact critical exponent barrier, not direct recolor contradiction. Need either density/retention improvement (e.g. repair fraction d^κ with κ<1 instead of d would raise class fraction above p^-2 at fixed utilization), stronger opposite-conflict independence o(p⁴), or multiplicative improvement.

Potential multiscale direction: tensor outer cap with itself k times, coarse opposite-conflict graph contains the strong graph power of above graph (edge in each factor opposite-conflict or equality, at least one opposite implies physical product conflict with globally distinct row/col). Thus every opposite-independent support in tensor is independent in strong power. If some multiplicative upper bound for strong powers were strictly below p⁴ per level (e.g. Shannon capacity <p⁴, not merely α<p⁴), a fixed cap p and arbitrarily large fixed k might beat worsening density coefficients by exponential factor, IF an actual uniform weight-transfer proof across these blocks were also obtained. Critical caveat: Hoffman equality failure at one level DOES NOT imply strict Shannon capacity bound; even if each level independence number <p⁴, strong power independent sets can be entangled. No such capacity bound or sufficient uniform transfer established. Do not use product of ordinary α bounds without proof. This is a concrete finite-geometry target for future, still original open.

### 5. Diagnostics
Fresh exact JS p=3,5,7: 752,784 actual connection cases checked original point-plane crossed incidences and Cayley translation; 3,107 degree checks and all 3,107 abelian eigenvalues across primes; 83 independent basis vectors tested for noncentral block eigenvalues spanning full block per prime, PASS. Equality proof analytic, not finite optimization. Reproduction:
```js
let O={primes:0,edgeChecks:0,degreeChecks:0,abelian:0,blockVectorChecks:0,planeTypes:0},ck=(b,m)=>{if(!b)throw Error(m)},mod=(x,p)=>(x%p+p)%p;for(let p of [3,5,7]){let nu=2;while([...Array(p).keys()].some(x=>mod(x*x,p)===nu))nu++;let H=p*p,vec=t=>[t%p,t/p|0],num=([a,b])=>mod(a,p)+p*mod(b,p),add=(a,b)=>num(vec(a).map((v,i)=>v+vec(b)[i])),B=(a,b)=>{let x=vec(a),y=vec(b);return mod(x[0]*y[0]-nu*x[1]*y[1],p)},degree=(H-1)*(p-1),chi=t=>[Math.cos(2*Math.PI*mod(t,p)/p),Math.sin(2*Math.PI*mod(t,p)/p)],conn=[];for(let X=1;X<H;X++)for(let U=1;U<H;U++)if(B(X,U)===0)conn.push([X,U]);ck(conn.length===degree,'degree');
for(let x=0;x<H;x++)for(let u=0;u<H;u++){let R=mod(B(x,u)+1,p),C=mod(R-2*B(x,u),p);for(let [X,U]of conn){let xx=add(x,X),uu=add(u,U),RR=mod(R+2*B(u,X),p),CC=mod(RR-2*B(uu,xx),p);ck(CC===mod(R-2*B(uu,x),p)&&C===mod(RR-2*B(u,xx),p),'connection incidence');O.edgeChecks++}O.degreeChecks++}
for(let a=0;a<H;a++)for(let b=0;b<H;b++){let re=0,im=0;for(let [X,U]of conn){let t=chi(B(a,X)+B(b,U));re+=t[0];im+=t[1]}let expect=a===0&&b===0?degree:a!==0&&b!==0&&B(a,b)===0?p*p-p+1:1-p;ck(Math.abs(re-expect)<1e-6&&Math.abs(im)<1e-6,'abelian eig');O.abelian++}
let M=Array.from({length:H},(_,t)=>Array.from({length:H},(_,s)=>{if(t===s)return 0;let X=add(s,num(vec(t).map(x=>-x))),z=0;for(let U=1;U<H;U++)if(B(X,U)===0)z+=chi(B(U,t))[0];return Math.round(z)})),lines=[];for(let t=1;t<H;t++){let line=Array.from({length:p-1},(_,i)=>num(vec(t).map(x=>x*(i+1)))).sort((a,b)=>a-b);if(!lines.some(l=>l[0]===line[0]))lines.push(line)}let test=(f,lam)=>{for(let i=0;i<H;i++)ck(M[i].reduce((s,z,j)=>s+z*f[j],0)===lam*f[i],'block eig');O.blockVectorChecks++};for(let l of lines)for(let j=1;j<l.length;j++){let f=Array(H).fill(0);f[l[0]]=1;f[l[j]]=-1;test(f,1-p)}for(let j=1;j<lines.length;j++){let f=Array(H).fill(0);for(let z of lines[0])f[z]=1;for(let z of lines[j])f[z]=-1;test(f,(p-1)**2)}let f=Array(H).fill(1);f[0]=p+1;test(f,(p-1)**2);f[0]=1-p;test(f,1-p*p);O.primes++}text(O);
```
Original arbitrary #810 remains OPEN;  Next approach either strengthen finite-field opposite-conflict independence/capacity bound and transfer, or new density-preserving star repair mechanism; critical constants cannot be ignored.
