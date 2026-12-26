# Old-prefix alignment geometry: set-pair, overlap and curvature bounds

**Author:** Xiuzhi Yang  
**Status:** AI-assisted research draft (GPT; OpenAI), not externally peer reviewed. Neither original pointwise limit of Erdős problem #359 is proved.

Let $a_1=1$, $P_0=0$, $P_n=\sum_{i=1}^n a_i$, $D_n=\{P_j-P_i:0\le i<j\le n\}$, $a_{n+1}=\min(\mathbb N_{>0}\setminus D_n)$, $A(x)=\#\{i:a_i\le x\}$, and $K(x)=\max\{i:P_i\le x\}$. Every positive integer is eventually represented, and each selected integer has only its singleton representation. All sums counting representations with multiplicity are identified as such. The conjectures are $a_n/n\to\infty$ and $a_n/n^{1+c}\to0$ for every $c>0$.

## Part I. A weighted set-pair obstruction

Let B={P_0,...,P_p} be an actual early cumulative prefix and take m distinct selected ranks r_i>p with pairwise disjoint endpoint pairs (e.g. ranks spaced by at least 2). Put x_i=P_(r_i-1), y_i=P_(r_i). Define translation sets U_i=B-x_i, V_i=B-y_i. Since y_i-x_i=a_(r_i) is globally singleton unique, not in D_p, U_i and V_i are disjoint. For i!=j, U_i intersects V_j precisely when the nonzero absolute difference |y_j-x_i| belongs to D_p. This uses actual old support, not raw multiplicity. Define undirected graph H on the m pairs by requiring BOTH U_i intersect V_j and U_j intersect V_i. Thus an edge certifies two simultaneously old cross margins. Retain only translations participating in such cross intersections: U_i'=U_i intersect union_{j adjacent to i} V_j, V_i'=V_i intersect union_{j adjacent to i} U_j. Disjointness within each pair is preserved and every graph edge still has both cross intersections.

## Exact weighted graph obstruction
Take a uniformly random permutation of the finite union of all retained translations. Let event C_i be that every element of U_i' precedes every element of V_i'. It has probability 1/binom(d_i,|U_i'|), where d_i=|U_i'|+|V_i'|, including empty sets. For adjacent i,j choose s in U_i' intersect V_j' and t in U_j' intersect V_i'. They are different by within-pair disjointness. Events C_i,C_j force opposite orders s<t and t<s, impossible. Thus the simultaneously realized events form an independent set in H. Taking expectations gives
sum_i 1/binom(d_i,|U_i'|) <= alpha(H).
Since binom(d,u)<=2^d, Jensen yields
(1/m) sum_i d_i >= log_2(m/alpha(H)).
For a complete H this is the classical set-pair inequality, now with actual old-prefix translations and unique selected endpoints. If H has M missing edges, alpha(H)(alpha(H)-1)/2<=M, so the same inequality gives a lower bound in terms of the true missing cross-margin count. No independence of actual translation events is claimed; random permutation is an auxiliary counting proof.

A clique of m layers therefore needs at least m log_2 m active alignment memberships. It does not force distinct translations or disjoint old rank resource. Since each original translation set has p+1 elements, the unconditional upper bound 2m(p+1) is far too large. At abstract set-system level logarithmic average is the correct order: use m distinct binary strings of length k=ceil(log2 m), U_i={(l,bit_i(l))}, V_i={(l,1-bit_i(l))}; each d_i=2k, own sets disjoint and both cross intersections nonempty for every distinct pair. This is only a set-system diagnosis, NOT realizability by the actual convex prefix, and NOT an original problem counterexample.

## Actual finite validation
True replay up to X=12000 finds a genuine K4 cross-margin clique for p=144 and selected ranks 156,159,167,173 with values 427,434,461,472. The retained pair membership sizes are (5,3),(5,4),(3,7),(4,3), and reciprocal binomial sum is 0.0626984126984127. All twelve cross margins are actual old labels, earliest terminals given in the output, <=144. The replay's clique construction is a heuristic search for examples, not proof of its optimality. It verifies all cross intersections and own disjointness directly.

The theorem handles simultaneous nonlocal old margins using a selected-gap obstruction, but does not prove a clique of sufficient size exists on every critical density scale, nor any sublogarithmic upper bound on active alignments. Hence neither original limit follows. An independent geometric constraint is still needed.

## Part II. Degree/overlap tradeoff

Let B={P_0,...,P_p} and choose m>=2 pairwise disjoint selected endpoint pairs x_i=P_(r_i-1),y_i=P_(r_i), r_i>p. Suppose all directed cross margins |y_j-x_i|, i!=j, lie in D_p. (This is the clique hypothesis of the preceding set-pair theorem, not known on arbitrary scales.) For a translation z write I_z={i:x_i+z in B}, J_z={i:y_i+z in B}, C_z the set of all actual source endpoints aligned into B. By singleton uniqueness I_z and J_z are disjoint. Retain only shifts for which both are nonempty. In a clique every such shift participates in cross-margin edges; conversely every directed edge i→j has such a shift. Thus these are precisely the active shifts in this setting. Set s_z=|I_z|+|J_z|, s=max s_z, D=sum s_z, and lambda=max(1,max_{z!=w}|C_z intersect C_w|). The sum D is the total actual active alignment membership.

## Exact geometric overlap control
For z!=w every common source value c yields the actual old representation (c+min(z,w),c+max(z,w)) of |z-w|. Distinct c give distinct old pairs, so |C_z intersect C_w|<=r_{B}(|z-w|). If shift difference is an actual selected value, this intersection has size at most 1. For any aligned source values c<d the old ranks j<k have k-j>=ceil((d-c)/a_p), since the old interval sum is d-c and each old term <=a_p. Thus each alignment's old rank map is quantitatively expanding (for p>=1); it never maps distinct source endpoints to adjacent old ranks, since the source endpoints are distinct with rank >=p and all intervening terms >a_p. These facts are actual integer geometry, not arbitrary sets.

## New global degree/overlap inequality on a clique
The directed complete graph minus loops is covered by rectangles I_z x J_z. Therefore
m(m-1)<=sum_z |I_z||J_z| <= (s/4)D.
For s>=4 choose a shift attaining s, and let the larger side have size L>=s/2. At least m/2 indices on the opposite side are outside that shift, since the smaller side has size <=m/2. Each outside opposite-side vertex needs directed edges to all L vertices except possibly its own index, so at least L-1 targets. Every shift containing this outside vertex is distinct from the chosen shift and can meet its larger side in at most lambda actual source endpoints. Hence each outside vertex needs at least (L-1)/lambda active shifts, and summing distinct incidences gives
D >= m s/(8 lambda).
Multiplying the two bounds yields
D >= m sqrt((m-1)/(2 lambda)).
For s<=3 the first bound alone gives D>=4m(m-1)/3, which implies the displayed inequality because m>=2 and lambda>=1. Consequently, writing ell=D/m, lambda >= (m-1)/(2 ell^2). If the right-hand side exceeds 1, two different actual active shifts must share at least that many source endpoints, whose shift difference is therefore a true nonselected popular old difference. In particular bounded overlap implies Omega(m^{3/2}) memberships rather than the preceding set-pair theorem's merely m log m. This uses active translation geometry together with directed coverage, not an independence assumption. No global small-overlap premise has been proved: when lambda is large, repeated old representations are a genuine possible escape. The result also does not show large cliques occur at all critical scales. No original limit follows.

## Actual replay
Regenerate actual greedy prefix through X=12000 and use the preceding set-pair theorem's actual p=144 clique ranks 156,159,167,173. Construct all integer shifts explicitly, retain those aligning both source sides, verify rank expansion, all 12 directed margins, and each pair-shift intersection bound directly against actual old difference multiplicity. The actual 17 shifts all have size 2, D=34, lambda=2; shift z=-32250 and w=-25064 share source endpoints 32280,34002, producing two different old reps of 7186. This is a real counterexample to universal linear incidence (lambda<=1), not a counterexample to either original limit. No finite claim about asymptotic clique size/overlap.

## Part III. Global curvature of alignment rectangles

Fix genuine prefix ranks 0<=l<p and a finite set C of actual source cumulative coordinates (the theorem also works for arbitrary real source coordinates). Let c0=min C,c1=max C,W=c1-c0. For each real shift z, C_z={c in C:c+z=P_j for some l<=j<=p}. The old-band inverse f is linear between consecutive P_j with f(P_j)=j, extended outside [P_l,P_p] with the slopes of its first and last intervals. Since a_j strictly increases, f is concave and slopes lie between 1/a_p and 1/a_(l+1).

## Positive integer mixed difference
For c<d and z<w define R(c,d;z,w)=f(c+w)-f(c+z)-f(d+w)+f(d+z). Concavity makes R>=0 even for nonaligned corners. It is additive under splitting either coordinate interval. If all four corners are aligned old marks in the band, the first pair and second pair represent the same positive difference w-z, with strictly later starts for the second. Their integer rank lengths strictly decrease: if the second length were at least the first, its sum would be strictly larger by termwise strict increase. Hence R is a positive integer, in particular >=1. This does not require independence or any density hypothesis.

For any bounding box [c0,c1] x [z0,z1], R is <=W(1/a_(l+1)-1/a_p), by expressing it as the difference of two increments each over source width W. Any family of actual all-four-corner alignment rectangles with pairwise disjoint interiors in that box has cardinality <=R(c0,c1;z0,z1): partition the box by all their horizontal and vertical rectangle boundaries, use additivity and nonnegativity on each cell. More generally multiplicity at most k gives <=kR. Thus the precise charge is a single global curvature resource, not a sum of separate potentially overlapping upper bounds.

## Shift-chain consequence
For any arbitrary strictly increasing shifts z_1<...<z_k, sort the common endpoints of each consecutive pair within C. Consecutive common endpoints define disjoint rectangles in that pair's vertical shift interval, and different shift intervals have disjoint interiors. Therefore
sum_{i<k} (|C_(z_i) intersect C_(z_(i+1))|-1)_+
 <= R(c0,c1;z_1,z_k)
 <= W(1/a_(l+1)-1/a_p).
This is a genuine overlap budget simultaneously across arbitrary chains and applies also to nonadjacent shifts chosen as a subsequence. It strictly distinguishes actual rank curvature from treating all shift intersections as independent.

For integer L>=2, the graph on any finite set of shifts joining pairs with at least L common endpoints has a proper coloring with at most 1+floor(W(1/a_(l+1)-1/a_p)/(L-1)) colors. Orient edges by increasing shift and color each vertex by maximum directed path length ending there (in edges); colors strictly increase along directed edges, and a path of h edges spends >=h(L-1) in the chain budget. This does not imply an upper bound on the number of edges of the high-overlap graph. In particular if W(1/a_(l+1)-1/a_p)<1, every two distinct shifts share at most one aligned endpoint.

## Relation to the preceding overlap theorem
If a true directed old-cross clique of size m has all required margin witnesses wholly in one old band, let D be the total retained active alignment memberships using just that band, and lambda=max(1,max pair overlap). Then lambda<=1+floor(W(1/a_(l+1)-1/a_p)), by the one-pair chain case. the preceding overlap theorem yields D>=m sqrt((m-1)/(2 lambda)). For a narrow slope band this gives much stronger active-degree demand. But it is not proved that the true sequence forces large cliques covered wholly in such small-curvature bands; using the entire prefix l=0 can give a budget of order P_p, too large. The coloring result also does not automatically preserve a clique inside any one color class. Original two limits remain open.

## Actual replay
Regenerate greedy sequence through X=12000; for 55 cases (including the earlier set-pair example clique and genuine later source blocks) enumerate shifts with >=2 aligned points, verify every adjacent-common-endpoint mixed difference is positive integer, and compute maximum weighted directed chain exactly by dynamic programming. Bounds checked both by slope spread and by exact rational mixed difference at extreme shifts (BigInt). 9046 pair checks, 183 integer rectangles, 25 positive chain cases; largest chain value 5. the earlier set-pair example actual K4 has 26 shifts with >=2 aligned points (includes same-side-only shifts), max chain 4, slope-spread bound 8070.253846..., exact extreme-box bound 3465.415701... . These are finite diagnostics; neither tightness nor asymptotic behavior is inferred.
