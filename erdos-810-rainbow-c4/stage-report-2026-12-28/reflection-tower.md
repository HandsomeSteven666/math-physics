# Genuine reflection towers: hereditary words, transport, and capacity

Xiuzhi Yang

## 1. Definition and inheritance

A board B is a bipartite graph whose cells are occupied by edge colors and whose coloring is proper, with every occupied 2-by-2 rectangle having four distinct colors. The two coordinate sets need not have equal size. For color a write P_a for its partial matching from rows X_a to columns Y_a, and I_a for the inverse. On X_a × Y_a put f_a(x,y)=(I_a(y),P_a(x)). It is a partial involution. If an occupied cell is not of color a and belongs to this domain, its two a-colored crossed cells are occupied; the opposite cell is therefore missing by rainbow legality. This is a genuine reflection.

Define R(B) as a board with original occupied cells as row vertices, original missing cells as column vertices, and an edge of color a precisely for a genuine reflection between them. Empty isolated vertices are immaterial. R(B) is proper by involutivity. Suppose a rectangle in R(B) had a repeated color a along opposite corners. Write original occupied cells z=(x,y), w=(u,v), and missing cells h=f_a(z)=(s,t), k=f_a(w)=(p,q). The other two edges, of colors different from a, have original crossed anchors (x,q) and (u,t). Together with (x,t) and (u,q), both of color a, these form a forbidden original occupied rectangle. The rows and columns are distinct by properness of the different-colored edges. Thus R(B) is again rainbow-C4 legal.

Set B_0=B and B_i=R(B_(i-1)), with m_i its occupied count. Each actual edge in B_j is identified by an original root z and its ordered sequence of reflection labels c_1,...,c_j. The labels are distinct: an edge of the same row at level j-1 with anchor color c_j is rooted at the same predecessor, so the inductive distinctness applies, while c_j differs from c_(j-1) by properness. All labels also differ from the original root color by the same argument.

## 2. Deletion and transport

A color-preserving, side-preserving bipartite graph homomorphism between legal boards induces one on their reflection graphs. Map original occupied roots to image occupied cells, and missing vertices to the coordinatewise image. For an actual reflection the image crossed anchors cannot collapse in a row or column: then properness would identify the anchor and root colors. The target rainbow condition forces the projected opposite corner to be missing. The construction also works for side-swapping maps by transposing the target.

There is a same-row anchor projection B_i → B_(i-1): map an occupied vertex to its row coordinate and a missing vertex to its column coordinate. Every reflection edge projects to a genuine crossed anchor of its color. Lift this projection through the reflection functor for the remaining levels. For i≥2 it deletes precisely c_(i-1) from the word, preserving the original root. Deleting the final letter takes the occupied-root predecessor. Iterating gives every ordered subword at the same z, and hence m_j ≤ sum_z (d_R(z))_j (falling factorial). The local precedence digraph on z's first-level labels has arc a→b when the pair word (a,b) exists. Every feasible word requires all its ordered pairs. This pairwise condition alone is not sufficient.

For fixed terminal label c let W_(j,c)(z) count feasible j-words at z ending c. For 2≤k≤j,

    W_(j,c)(z) ≤ W_(k,c)(z)^((j−1)/(k−1)).

Indeed uniformly sample a feasible prefix tuple of length j−1. Each of its (k−1)-coordinate projections belongs to the smaller family by deletion. The chain rule (conditioning on all preceding coordinates only decreases conditional entropy) summed over these projections proves the inequality. This is necessary, not a converse.

Opposite-anchor projection B_2 → B_1 maps the row vertex (z,h_a) to h_a and the reflected missing column (w,h_b) to w, where w=f_b(h_a). It swaps sides and preserves the edge color b. Lifting it through later levels sends word (a,b,c_3,...) at z to (b,c_3,...) at w. Combining deletion and this change of root proves the transport claim below.

## 3. Simultaneous subset tree

Every feasible j-word gives physical endpoints F(S) for all subsets S⊆{1,...,j}, formed by applying f_i in increasing order of selected indices to z. All these operations are genuine original reflections, with F(S) occupied iff |S| is even. To see this, flatten row and column vertices of B_1 to their singleton original cells. At each higher level, flatten an occupied pair (u,v) by concatenating the lists for u then v, and a missing pair (u',v') by concatenating v' then u'. For a reflection edge, its two crossed anchors at the preceding level have its same color; by induction their aligned lists are coordinatewise genuine reflections of that color. Thus each actual next letter acts on every earlier subset endpoint. The lists may repeat original cells.

For any t<j, every even prefix endpoint F(S), S⊆[t], carries the entire suffix word (c_(t+1),...,c_j): delete the unselected prefix letters and successively use the opposite-anchor projection on each selected pair, followed by deletion. If E_t is the set of different even endpoints,

    m_k ≥ |E_t| binom(j−t,k),    k≤j−t.

Each original slot edge of label c_i in the flattened list likewise carries the remaining suffix as a word rooted in B_1: recursively choose crossed-anchor projections down to that slot and lift through later levels. Applying the flattening argument to the tower of B_1 shows that transporting both ends by a selected later subset produces an occupied B_1 cell if its cardinality is even, and a missing B_1 cell otherwise. This is an assertion about adjacency in B_1, not merely occupancy of the two original cells.

## 4. Nested capacity

Let E_i,H_i be the sets of distinct even and odd endpoints over the first i indices. They are nested, with f_(c_i) a full matching between E_i,H_i; consequently both have size p_i. Restrict B_1 to E_i×H_i. It contains the full matching of color c_i, each earlier full matching on p_h endpoints, and at least max(2p_i−p_h,0) edges of each later full matching, by intersection within E_h×H_h. Relative to c_i's matching, all off-diagonal occupied cells orient unordered pairs (both orientations would violate the rainbow condition). Therefore

    sum_(h≤i) p_h + sum_(h>i) max(2p_i−p_h,0) ≤ p_i(p_i+1)/2.

Each earlier full matching edge arises as a slot and carries every subsequent suffix; counting distinct roots and ordered subwords yields

    m_(k+1) ≥ (sum_(i≤t) p_i) binom(j−t,k).

An analogous inequality holds for the original row and column support sets R_i,C_i of prefix endpoints: f_(c_i) sends them onto each other through its matching, so both have size k_i and are nested. Let M_i be occupied count in R_i×C_i and D_i=k_i(k_i+1)/2−M_i. Relative to c_l, exactly 2D_l cells in its domain are missing together with their reflection, by subtracting the M_l−k_l genuine images from the k_l²−M_l empty cells. For i<l, every occupied cell of prefix i except colors c_i,c_l maps under c_i to a missing cell, with at most 2D_l such images among the double holes for c_l. The rest have an actual two-letter word (c_i,c_l), because c_l acts at both ends of the first reflection and reverses occupancy. Hence

    m_2 ≥ sum_(i<l) max(M_i−2k_i−2D_l,0).

In particular, for n×n boards and an actual word j≥δn where δ>0 is fixed, if m_2=o(n^4), take almost-everywhere subsequential limits u(t), M(t) of bounded monotone profiles k_floor(jt)/j and M_floor(jt)/j². The displayed sum implies M(s)+2M(t)≤u(t)² for almost all s<t by dominated convergence. Taking s↑t at continuity points gives 3M(t)≤u(t)². Therefore such long words have nested limiting occupancy at most one third. This does not assert that such long words exist, or that low m_2 is impossible in general.

The finite replay separately checks deletion, local precedence, original reflection support, and signed endpoint occupancy. Exact endpoint reuse is allowed; for example, the depth-four legal lift in the replay has words with only twelve distinct physical endpoints among sixteen subset slots.
