# Selected earlier result — R933

Working proof and diagnostics, where included. The original problem remains open. Cross-references to round numbers refer to the research sequence; some intermediate lemmas are not reproduced in this selected snapshot. Do not interpret this as a standalone complete proof of the original conjecture.

## R933. Global robust ordered Ruzsa–Szemerédi supersaturation; hereditary unavoidable macroscopic cycles of actual color dependencies

A distinct original-geometry route, independent of affine product representation. This strengthens a mere acyclic/ordered obstruction to a genuinely cubic lower bound in EVERY ordering; rainbow is not needed for this lower bound. It is a necessary condition, NOT full closure.

### 1. Statement and literature

Let N be total physical vertices (for square bipartite board side n, N=2n). Consider a simple graph with t pairwise edge-disjoint proper matchings M_1,...,M_t, each of size at least r≥c_0 N, and t≥α N, with fixed c_0,α>0. Any ordering 1,...,t is allowed. Define the backward witness count
 W = sum_{a=1}^t sum_{b<a} |{g in M_b : both endpoints of g lie in V(M_a)}|.
Claim: W≥ε(c_0,α)N³ for all sufficiently large N. Equivalently impossible to have an asymptotic sequence with W=o(N³) and these linear sizes, for any choices of order. This holds for arbitrary proper matchings, not just rainbow-C4. It is hereditary under ANY retained subgraph with linearly many linear-size color classes.

Scope comparison: Behnezhad–Ghafari, Fully Dynamic Matching and Ordered Ruzsa-Szemerédi Graphs, arXiv:2404.06069, primary https://arxiv.org/pdf/2404.06069 Theorem 2 and §5.1, prove sublinear number of linear matchings for exactly ordered induced matching decomposition (W=0). Their pivot vertex-reduction Lemmas 13,15 motivate the proof below. Claim 12 handles bounded (normalized) prior-induced edge count, not arbitrary o(N³) aggregate defect. Kevin Pratt arXiv:2502.02455 primary https://arxiv.org/pdf/2502.02455 gives tensor-sum RS construction from exact ORS, which does not show this cubic robustness. No priority claim beyond this limited comparison.

### 2. Proof: robust vertex reduction preserving linearly many linear matchings

Suppose a sequence has W=o(N³). Let c_0 be a fixed uniform positive lower bound for r/N (do not replace by a decreasing parameter). We show one reduction, retaining a positive constant fraction of t, with new physical vertex number N'≤N, all surviving matchings size≥r', W'≤W, and r'/N'≥(1+κ_0)(r/N) for κ_0>0 depending only on c_0. Also N'≥2r'≥Ω(N), unless the reduction itself gives a contradiction to matching size. Thus W'=o(N'^3). The new t'≥α'N' for a positive constant α' (may depend on previous stage α). A finite number of reductions contradict r'/N'≤1/2, since κ_0 uniform and c_0 positive. No n-dependent number of rounds or hidden uniformity of α is needed.

Split ordered matchings into early E (first floor(t/2)) and later L (remaining ceil(t/2)). Set τ=c_0/16. Let S={physical vertices v matched by <τt later matchings}, s=|S|.

Case A, s≥r/2. Remove S from the entire vertex set. Total later matching edges lost is ≤sum_{v∈S} deg_L(v)≤τts (double count only overestimates). Average loss per later matching ≤2τs. At least half later matchings lose ≤4τs=c_0 s/4, so retain at least t/4 up to rounding, each size≥r−c_0s/4. Integer floors lose O(1) edges only. Since r≥c_0 N,
 r'/N'≥(r/N)(1−s/(4N)−o(1))/(1−s/N).
Here s/N≥c_0/2, so ratio improves by a factor ≥1+c_0/4 for large N (e.g. growth before rounding ≥1+3c_0/8). Also r'≥3r/4−O(1), hence N'≥2r' or contradiction. Retain inherited ordering.

Case B, s<r/2. For vertex v define b(v) to count ordered pairs (later matching M_a, early edge g incident to v) for which BOTH endpoints of g are covered by M_a. Then sum_v b(v)≤2W=o(N³). Choose ε_N→0 with W/(ε_N N³)→0, e.g. ε_N=sqrt(W/N³)+N^(−1/2). All but o(N) vertices have b(v)≤ε_N N². Delete S and these o(N) bad vertices ONLY FROM THE EARLY GRAPH used to select pivots, not from the resulting physical graph. Every retained pivot v therefore has later degree≥τt and b(v)≤ε_N N². Each deleted vertex loses at most floor(t/2) early edges since proper matchings. The early graph G_0 left has ≥floor(t/2)(r−s−o(N))≥c_0 Nt/5 edges for large N.

Choose greedy maximum-degree pivots in G_0, deleting each pivot v and its current neighbor set Q_v; stop when remaining maximum degree <κt, κ=c_0/16. Each Q_v has size≥κt, so K=#pivots≤N/(κt)=O_{α,c_0}(1), and all Q_v pairwise disjoint. Each removed vertex had graph degree ≤floor(t/2) originally. Remaining graph has at most κNt/2 edges. Thus number deleted vertices is at least (c_0 Nt/5−κNt/2)/(t/2)≥c_0 N/4. Subtract K=O(1) pivots to get sum_v |Q_v|≥c_0 N/8 for sufficiently large N.

For a later matching M_a, define Y_a=∪_{v pivot matched by M_a} Q_v. Because Q_v disjoint, uniform random later matching has expected |Y_a|=sum_v |Q_v| deg_L(v)/|L|≥τ c_0 N/8. Put γ=τ c_0/16=c_0²/256. Since |Y_a|≤N, at least γ fraction of later matchings have |Y_a|≥γN. (Threshold at half lower average.)

If we remove Y_a from the physical graph, any lost edge of M_a has an endpoint u∈Q_v for some matched pivot v; the actual early edge vu exists and BOTH v,u are covered by M_a, hence this is one backward witness counted in b(v). For each a lost edges are at most the count of covered deleted vertices (could double count), and summed across later a the total loss≤Σ_pivots b(v)≤K ε_N N²=o(N²). Therefore all but o(N)=o(t) later matchings lose at most sqrt(ε_N)N=o(N) edges: number with larger loss ≤K sqrt(ε_N)N. At least γ|L|/2 later matchings simultaneously have shrink≥γN and that small loss, for large N. Partition them by their covered-pivot subset, at most 2^K possibilities. One class has ≥γt/(4·2^K) matchings, common Y_a=Y and all lose o(N) edges. Retain only this class and vertex set V\Y. New matchings size≥r−sqrt(ε_N)N−O(1), N'≤(1−γ)N. Then r'/N'≥(r/N)(1−γ/2)/(1−γ)≥(1+γ/2)(r/N) for large N. No edge additions, no vertex shifts, inherited order, so W'≤W. Also r'≥r/2 for sufficiently large N; N'≥2r' or contradiction.

Uniform improvement κ_0=γ/2 works for both cases. Since in each stage t' remains ≥a positive constant times preceding N, all finite subsequent stages have positive lower α' and W=o(N'^3). Choose finite integer J such that (1+κ_0)^J c_0>1/2. Iterate J stages or find contradiction sooner. Thus no W=o(N³) sequence. By the usual sequence negation, there is some ε(c_0,α)>0 asymptotic lower W≥εN³ in all such graphs/orders. No claim of effective simple ε; proof constants depend on finite number of shrink stages.

### 3. Original #810 implications: quantitative feedback arcs, macroscopic strongly connected color groups and many short cycles

In any hypothetical dense original legal board, t total colors≤Cn, m≥δ n². At least δn/2 colors have ≥δn/(2C) edges (else light classes contribute ≤δn²/2, and heavy color's maximum n). With N=2n, these are linearly many linear matches; retain all heavy colors and inherit ANY order. The theorem gives W≥εN³ already on heavy subboard, for every order. Same applies to any dense retained original subboard. For heavy colors define genuine directed dependency D on colors, weight
 w(a,b) = number of b-edges both of whose endpoints lie in V(M_a), a≠b.
Every such b-edge corresponds to an actual reflection occupied→hole in original rainbow board, because a's matching identifies opposite anchors and rainbow forbids the complementary cross. However theorem does not require rainbow. w≤N/2. With t≤C_1N, delete arc weights <θN where θ=ε/(2C_1²). Total deleted weight≤εN³/2. Thus threshold digraph (arcs weight≥θN) has Ω(N²) backward arcs in EVERY order; write bound ηN² for some η>0, since each arc weight≤N/2. In particular its directed feedback arc number≥ηN²: for any ordering, deleting backward arcs makes acyclic; conversely a DAG after deleting arcs has a topological order in which every backward arc was deleted.

There is a strongly connected component of size Ω(N), in fact one with its own feedback arc number Ω(N²). Order SCC condensation topologically; only internal arcs can be backward. For SCCs of size≤dN, total internal arcs≤dN·t≤d C_1 N². Choose d≤η/(2C_1); those small SCCs cannot supply ηN² backward arcs. At most C_1/d larger components; choose each component's optimal ordering and concatenate topologically. Their total feedback≥ηN²/2; at least one large SCC has feedback Ω(N²). This is the palette dependency graph, not R801 physical endpoint quotient.

There are also many short directed cycles with every arc supported by ≥θN actual edges. For proof of some bounded length, if repeatedly remove vertex of current outdegree <ηN/(2C_1), putting it LAST among remaining (i.e. earliest removed becomes globally last), each deleted outgoing arc to remaining vertices is backward, while arcs incoming from remaining are forward. If all vertices removed, total backward≤t η N/(2C_1)≤ηN²/2, contradiction. Nonempty residual min outdegree≥ηN/(2C_1), residual size Ω(N). A random uniformly distinct ordered k-tuple of its vertices with k fixed large has, by union bound, probability≥1/2 that every sampled vertex has an outneighbor among others: chance failure ≤k(1−η/(2C_1²))^(k−1) <1/2. (Sampling without replacement only decreases avoidance of an outneighbor set.) Such induced subdigraph contains a simple directed cycle of length between 2 and k. Hence Ω(N^k) ordered k-tuples encounter a cycle, and each ordered d-cycle can be included in at most O_k(N^(k−d)) tuples. For some 2≤d≤k, Ω(N^d) cycles of that length, perhaps d varies over sequence but bounded. This is actual macroscopic dependency-cycle forcing. It does not forbid those cycles in original legal board.

### 4. Diagnostics and exact remaining obstacle

A legal 8×8 actual fixture has a genuine one-way palette directed triangle with no reverse among its three colors. For each a=0,1,2 put diagonal a-edges in its own disjoint 2×2 physical block, and put a single cross edge of color (a+1) mod3; fourth cross absent. Add disjoint 2×2 full rainbow component on four new labels. This gives 13 actual edges, one actual C4 and priority weight submatrix [[0,1,0],[0,0,1],[1,0,0]], no artificial edges. It shows short palette cycles alone are legal; density vanishes on scaling that fixed fixture by disjoint copies. Reciprocal weights likewise allowed by longer alternating paths, as in earlier R821.

The true new bottleneck is to exploit original rainbow geometry to rule out macroscopic THRESHOLD strongly connected dependency cores with Ω(N²) feedback, not to prove acyclicity from superficial ordering. One real path: for each directed threshold cycle a1→a2→...→ad→a1, each arc gives a linear actual support matching in the subsequent color. Need a coherent global joining of those successive matchings (with physical row/column overlap) that converts dependent cycles to forbidden reciprocal physical crosses. Independently chosen actual witnesses can be disjoint, so cycle existence alone cannot justify this. This differs from affine stencils and generic group representations. Proof not closed.

Finite replay below on 120 actual greedy proper rainbow boards (5,991 actual occupied cells, 5,244 backward witnesses, 2,940 mixed split witnesses, 556 greedy pivots, 3,280 union-removal vertex incidences, 1,309 removed matching edges, 2 large-low instances) verifies exact charge sum, low-degree deletion bound, disjoint greedy neighbor unions, exact expected shrink sum, and backward-witness upper bound on actual matching edge losses. Also exact legal directed-triangle fixture. This is diagnostic of finite steps, not an asymptotic numerical proof.

```javascript

const ck=(v,m)=>{if(!v)throw Error(m)};let seed=933;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
function shuffled(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function legalBoard(n,q){let G=Array.from({length:n},()=>Array(n).fill(-1)),E=[];for(let [x,y] of shuffled(Array.from({length:n*n},(_,i)=>[Math.floor(i/n),i%n]))){for(let a of shuffled(Array.from({length:q},(_,i)=>i))){if(G[x].includes(a)||G.some(r=>r[y]===a))continue;let ok=true;for(let u=0;u<n;u++)if(u!==x&&G[u][y]>=0)for(let v=0;v<n;v++)if(v!==y&&G[x][v]>=0&&G[u][v]>=0&&new Set([a,G[u][y],G[x][v],G[u][v]]).size<4)ok=false;if(ok){G[x][y]=a;E.push([x,n+y,a]);break}}}return E}
function matrix(E,q){let M=Array.from({length:q},()=>[]),V=Array.from({length:q},()=>new Set());for(let [x,y,a]of E){ck(!V[a].has(x)&&!V[a].has(y),"proper");V[a].add(x);V[a].add(y);M[a].push([x,y])}let W=Array.from({length:q},()=>Array(q).fill(0));for(let a=0;a<q;a++)for(let b=0;b<q;b++)if(a!==b)for(let [x,y]of M[b])if(V[a].has(x)&&V[a].has(y))W[a][b]++;return {M,V,W}}
let stats={boards:0,edges:0,back:0,mixed:0,pivots:0,removed:0,loss:0,largelow:0};
for(let z=0;z<120;z++){let n=8+z%5,q=8+z%4,N=2*n,E=legalBoard(n,q),{M,V,W}=matrix(E,q),order=shuffled(Array.from({length:q},(_,i)=>i)).filter(a=>M[a].length>=2),t=order.length;if(t<4)continue;let r=Math.min(...order.map(a=>M[a].length)),early=order.slice(0,t>>1),late=order.slice(t>>1),S=new Set(Array.from({length:N},(_,v)=>v).filter(v=>late.filter(a=>V[a].has(v)).length<r*t/(16*N))),B=Array(N).fill(0),w=0,mixed=0;
for(let i=0;i<t;i++)for(let j=0;j<i;j++)w+=W[order[i]][order[j]];
for(let a of late)for(let b of early)for(let [x,y]of M[b])if(V[a].has(x)&&V[a].has(y)){mixed++;B[x]++;B[y]++}
ck(B.reduce((a,b)=>a+b,0)===2*mixed&&mixed<=w,"back charge");
let lostLow=0;for(let a of late)lostLow+=M[a].filter(([x,y])=>S.has(x)||S.has(y)).length;ck(lostLow<=S.size*r*t/(16*N)+1e-8,"low bound");if(S.size>=r/2)stats.largelow++;
let G=early.flatMap(a=>M[a]).filter(([x,y])=>!S.has(x)&&!S.has(y)),P=[],allN=new Set();while(G.length){let A=Array.from({length:N},()=>[]);for(let [x,y]of G){A[x].push(y);A[y].push(x)}let v=A.reduce((j,x,i)=>x.length>A[j].length?i:j,0);if(A[v].length<Math.max(1,r*t/(16*N)))break;let L=new Set(A[v]);for(let x of L){ck(!allN.has(x),"disjoint neighbors");allN.add(x)}P.push([v,L]);L=new Set([...L,v]);G=G.filter(([x,y])=>!L.has(x)&&!L.has(y))}
let sumLoss=0,sumSize=0,sumPred=0;for(let [v,L]of P)sumPred+=late.filter(a=>V[a].has(v)).length*L.size;
for(let a of late){let Y=new Set();for(let [v,L]of P)if(V[a].has(v))for(let u of L)Y.add(u);sumSize+=Y.size;sumLoss+=M[a].filter(([x,y])=>Y.has(x)||Y.has(y)).length}
ck(sumSize===sumPred,"expectation exact");ck(sumLoss<=P.reduce((s,[v])=>s+B[v],0),"pivot backward loss");
stats.boards++;stats.edges+=E.length;stats.back+=w;stats.mixed+=mixed;stats.pivots+=P.length;stats.removed+=sumSize;stats.loss+=sumLoss;
}
let X=[];for(let a=0;a<3;a++){let x=2*a,y=8+2*a,b=(a+1)%3;X.push([x,y,a],[x+1,y+1,a],[x,y+1,b])}X.push([6,14,3],[6,15,4],[7,14,5],[7,15,6]);let C=matrix(X,7).W;for(let a=0;a<3;a++)for(let b=0;b<3;b++)ck(C[a][b]===+(b===(a+1)%3),"actual one-way color cycle");let grid=new Map(X.map(([x,y,a])=>[x+","+y,a])),C4=0;for(let x=0;x<8;x++)for(let z=x+1;z<8;z++)for(let y=8;y<16;y++)for(let v=y+1;v<16;v++){let a=[grid.get(x+","+y),grid.get(x+","+v),grid.get(z+","+y),grid.get(z+","+v)];if(a.every(x=>x!==undefined)){C4++;ck(new Set(a).size===4,"cycle fixture legal")}}
text({...stats,cycleFixture:{edges:X.length,C4,W:C.slice(0,3).map(x=>x.slice(0,3))}})

```

R933 original arbitrary deterministic #810 remains OPEN,
