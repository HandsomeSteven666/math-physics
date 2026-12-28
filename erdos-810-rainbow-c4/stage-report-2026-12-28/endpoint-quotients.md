# Signed cube quotients and a directed-girth obstruction

Xiuzhi Yang

Use the definitions and actual slot-transport lemma of [the reflection-tower manuscript](reflection-tower.md).

## 1. Hamming separation

Suppose two subset endpoints coincide and their chosen subsets differ exactly in indices a<b. Cancel their common suffix after b by injectivity. Let x be the common preceding endpoint, and M the common selected indices strictly between a and b. Put U=f_M(x), V=f_M(f_a(x)), with ordered products. The two endpoints now compare U to f_b(V), or V to f_b(U). The cell (U,V), interpreted in B_1 with its occupied original endpoint as row, is the transported a-slot. If |M| is odd it is missing; otherwise it is occupied and, because it supports the actual next b-reflection in B_1, its own color is not b. Either comparison's equality would force it to be an actual b-edge, a contradiction. Odd Hamming distance is prohibited by original occupancy parity. Thus every physical-cell fiber has minimum Hamming distance four. Radius-one odd-neighbor sets of even points within a fiber are disjoint, giving at least j distinct even endpoints.

More quantitatively, N=2^(j−1), P=|E_j|, B=1+binom(j,2). Let C_4 count unordered same-fiber pairs of even subsets at Hamming distance four. Counting fiber members within distance two of every even center gives total NB. By Cauchy the sum of these multiplicities squared is at least NB²/P. Distinct same-fiber radius-two balls overlap only at distance four, then in exactly six centers. Consequently

    12 C_4 ≥ NB²/P − NB.

For a fixed even center, its same-fiber distance-four neighbors correspond to four-sets no two sharing a triple (otherwise mutual distance two), so C_4 ≤ N binom(j,3)/8. In particular linear P requires order Nj³ actual Hamming-four collisions; a collision-free assumption would be false.

## 2. Signed adjacency and absence of linear quotient periods

For every cube edge between S and S xor e_i, the B_1 cell formed by their physical endpoints has adjacency sign

    σ_i(S)=(-1)^(number of selected indices greater than i).

This follows from the genuine original i-slot edge and the subsequent subset transport lemma in the B_1 tower: each subsequent selected label reverses adjacency. Sign + denotes an occupied B_1 edge; sign − a missing B_1 cell. Thus for a fixed nonzero even difference D, the collision set C_D={S:F(S)=F(S xor D)} cannot contain both S and S xor e_i whenever the number of positions of D greater than i is odd. Otherwise the same physical cell would have opposite adjacency statuses. Every nonzero even D has a forbidden direction i; hence no nonzero global XOR period, including on just the even half (the last-label full matching propagates collisions to the odd half). In particular linear coset-code partitions cannot realize this endpoint map.

Define signed operators Γ_i on the full cube by flipping bit i with coefficient σ_i(S). They square to the identity and anticommute in different directions. Their sum has square jI. On even-to-odd cube halves its off-diagonal block A has operator norm sqrt(j). Let M be the matrix of actual B_1 adjacency on distinct endpoints, and X,Y the incidence maps from cube halves to their endpoint sets, each of size P. Write Z=XMY^T and α=||Z||_F²/N². The last direction has all signs positive; each earlier one is balanced for j≥2. Therefore ⟨A,Z⟩=N(j+1)/2. Rank Z≤P and the nuclear norm inequality gives

    P α ≥ (j+1)²/(4j).

Although an endpoint density α=O(1/n) would force quadratic P for j=Ω(n), it is not justified by low ambient B_1 density because the endpoint distribution may be concentrated.

## 3. Directed quotient under the final matching

Set d=j−1. Identify every even endpoint with its odd partner under f_(c_j). Define g on prefix subsets S⊆[d] by choosing F(S) for even |S| and f_(c_j)(F(S)) for odd |S|. Its image has size P. Define a directed graph D on these even endpoints: u→v iff u≠v and B_1 has edge (u,f_(c_j)(v)). No antiparallel pair is possible, since its two off-diagonal cells with the full matching diagonal would give a forbidden repeated-color rectangle.

For adjacent prefix subsets S,T=S xor e_i, the sign formula and last-bit transport show exactly one quotient arc exists, with direction g(S)→g(T) iff

    τ_i(S)=(-1)^(number of selected indices at most i)=+1.

The quotient endpoints are distinct by the Hamming separation in Section 1 (when comparing odd and even prefix indices, the odd endpoint is transported by the additional last bit). Put h_i(S)=sum_(k≤i) S_k mod 2. A directed cube edge increases the lexicographic binary rank h_1...h_d because toggling bit i toggles h_i and subsequent bits, and τ_i=+ iff h_i=0.

**Directed shortest-path property.** For any two different prefix subsets, a shortest Hamming path between them is entirely directed, from the lower to the higher h-rank. Induct on the number of differing indices in increasing order. The first differing coordinate permits the given direction. Construct by induction a directed path flipping all but the largest differing coordinate exactly once. Insert the largest coordinate before, or immediately after, the first preceding flip: its sign is opposite at those two positions, so one insertion is positive. The insertion affects none of the earlier-coordinate signs. This proves the claim, with one difference immediate.

**Directed-girth consequence.** If g(S)=g(T), a directed shortest path projects to a closed directed walk with length dist_H(S,T), containing a directed simple cycle of length no larger. If D has finite directed girth g_0, every fiber has minimum Hamming distance ≥g_0. Sphere packing yields

    P ≥ sum_(r=0)^floor((g_0−1)/2) binom(d,r)

(with the radius capped by d). In particular if D has no directed triangles or directed four-cycles, then P≥1+d+binom(d,2). If D is acyclic, g is injective and P=2^d. These directed cycles in an aligned B_1 board are not themselves prohibited by original rainbow-C4 legality.

**Strong-component localization.** Consecutive h-ranks differ by a trailing block complement in h, hence by a single bit in the original subset coordinates. Their increasing rank order is a directed Hamilton path in the prefix cube. Its quotient image is a directed walk through D. When such a walk leaves one strongly connected component it cannot return, so the component labels occur in at most P contiguous intervals. One interval has length at least 2^d/P. For d−ceil(log₂P)−1≥0 this interval contains an aligned binary dyadic block of that dimension (it has length at least two such blocks). Fixing the h-prefix is equivalent to fixing the corresponding original subset prefix. Thus some actual strongly connected component contains the image of a whole subcube of dimension at least max(0,d−ceil(log₂P)−1). A polynomial-size compressed endpoint quotient would therefore carry an almost full-dimensional cube inside one strongly connected component.

Neither directed short cycles nor these large synchronized components are presently excluded for arbitrary legal boards. The original problem is not solved. The accompanying replay verifies 1,404,096 actual aligned directions and 3,178,560 directed shortest-path cases, including 43,008 endpoint collisions, on three explicit legal matching lifts. Its finite scope is not a substitute for the proofs.
