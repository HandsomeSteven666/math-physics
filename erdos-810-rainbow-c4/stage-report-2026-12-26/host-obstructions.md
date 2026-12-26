# Partial host and rank obstructions

## R498 — coupled row/color-shadow distance inequality and robust joint-cover obstruction

At arbitrary density and partial matchings let H be the binary row-column matrix, A the binary row-color incidence matrix, and d_r the row degree. Properness gives |N_r|=|C_r|=d_r for the actual column and color neighborhoods. For every distinct row pair r,s, each common color a appears at distinct columns c_r,c_s. The B condition requires at least one of the two crossings be absent. Charge the color a to one of its two actual cells whose column is not in the other row's neighborhood: these charges are all distinct as colors are proper. Thus
[
|C_r\cap C_s|+2|N_r\cap N_s|\le d_r+d_s,
]
or equivalently
[
|C_r\triangle C_s|+2|N_r\triangle N_s|\ge d_r+d_s.
]
The reciprocal inequality for column pairs uses their row and color incidence. This holds for arbitrary missing supports and no saturation. It simultaneously constraints two actual shadows rather than treating arbitrary color assignments or completing partial permutations.

A useful weighted matrix form: for any nonnegative real row weights w,
[
2\|H^Tw\|_2^2+\|A^Tw\|_2^2
\le 2(w\cdot d)(w\cdot\mathbf1)+\sum_r d_r w_r^2 .
]
Indeed the pairwise inequality bounds the offdiagonal entries of 2HH^T+AA^T by d_r+d_s; its diagonal is 3d_r, exactly d_r above that bound. This can be applied to arbitrary selected rows or nonnegative weights, and the column analog as well. No signed-weight inequality is asserted. The bound alone recovers numerical density restrictions, not zero density.

**Robust joint neighborhood complexity.** Suppose at least δn rows have degree≥δn (any positive-density sequence has a linear set of high-degree rows after a suitable choice of δ). Equip each row's joint binary neighborhood (columns, colors) with distance (d((N,C),(N',C'))=2|N△N'|+|C△C'|). The pair inequality gives distance ≥2δn for all distinct high-degree rows. Thus any joint Hamming ball of radius strictly below δn contains at most one such row. Even after independent alterations of column/color neighborhoods totaling <δn weighted edits in each row pair, the same separation still holds with remaining margin; more generally if every high-degree row changes by ≤ηn in this weighted metric (η<δ), its new minimum separation is ≥2(δ−η)n. Consequently no bounded-size joint type model can approximate all but o(n) high-degree rows in o(n)-per-row weighted disagreement.

In particular if the two row-shadow families have bounded covering numbers in their own normalized Hamming metrics at every fixed positive error tolerance (e.g. both admit uniform low-complexity finite type approximations in edit distance), combine their covers at suitably small tolerance to obtain a bounded joint cover, contradiction. At least one must remain microscopically complex. The same conclusion applies on the column side. This is not a statement about arbitrary weak cut convergence: constant fractional graphons can have highly separated actual neighborhoods. Earlier R477–478 explored host-only robust complexity; this coupled inequality gives the exact cross-shadow tradeoff, not an independent claim that the host-only route has solved the problem.



R498 finite exact diagnostic 540 partial B boards,307620 row/col pair checks and1080 nonnegative weighted checks. R499 next use actual incidence correlations beyond separate complexity; if coupled tradeoff only recovers numerical constants, leave it and try new route. Original open.

## R505 — coordinate-free rank obstruction for all actual partial color matchings

Leave the witness-block hypothesis. Let H be the original n×n binary occupied-cell matrix and r its rank over a field. For each actual color a of matching size m_a, order the selected rows and matched columns by its actual matching edges. Its m_a×m_a submatrix B_a then has diagonal one. B forbids every reciprocal occupied offdiagonal pair, so entrywise B_a ∘ B_a^T=I. The usual rank bound for a Hadamard product follows by factoring a matrix into sums of rank-one terms, whence m_a=rank(I)≤rank(B_a)^2≤r² over every field, even in characteristic two. No extension to full permutation matching is used.

Over R, improve this bound to m_a≤r(r+1)/2 by an explicit trace-form argument. Factor H=UV^T with real row-vectors u_i,v_j∈R^r. For every actual edge e=(i,j), define M_e=u_i v_j^T (column vectors). Its trace is H_ij=1, and tr(M_e M_f)=H_{i,j'}H_{i',j} for f=(i',j'). For any fixed color, these real rank-one matrices are orthonormal under the indefinite symmetric bilinear form (M,N)↦tr(MN): diagonal one, offdiagonal zero. The form is positive on real symmetric matrices and negative on real skew-symmetric matrices, with signature (r(r+1)/2,r(r−1)/2). In particular the span of the m_a matrices is positive definite, so its dimension is at most the positive index (if projection onto symmetric part had a nonzero kernel it would give a nonpositive vector). Therefore the real rank must satisfy r(r+1)/2≥m_a, and if total edge density≥δ with at most Kn colors, some m_a≥δ n/K, giving r≥(sqrt(1+8δn/K)−1)/2. This is a genuine all-board necessary rank lower bound, not only a full-color or low-degree group model.

The same form gives a joint aggregate identity: S_a=Σ_{e of color a} M_e has trace m_a and tr(S_a²)=m_a. Writing its symmetric/skew parts S_a^+,S_a^−,
||S_a^+||_F²−||S_a^−||_F²=m_a,
||S_a^−||_F²≥m_a²/r−m_a
by Cauchy on the trace of the symmetric part. Choose H's real singular-value factorization U=U0 Σ^(1/2), V=V0 Σ^(1/2). The sum over all actual edges of M_e is then Σ² (because H is exactly the actual binary incidence, not an artificial weight); total skew components cancel exactly. Thus each large actual color forces a quantitative nonzero skew part whenever m_a>r, despite global cancellation. Here r≤n and may be large, so the lower bound may give no obstruction at positive density; no illegitimate inference of global phase consistency or low rank. This is the familiar fooling-set matrix method specialized to the actual B-host; no novelty claim for the general rank argument.

## Decorated rainbow rectangles (R499)
For color a, contract its matching of m_a cells to vertices. An actual crossed cell from row i to column j is an arc i→j; no digon is possible. Let e_a count arcs and α_a be its independence number. A maximum independent subset of the contracted graph gives an induced matching in the original host. The union of one such matching per color is a graph on O(n) vertices decomposed into O(n) induced matchings. Triangle removal on its tripartite row/column/color shadow gives Σ_a α_a=o(n²): a dense union would have Ω(n²) edge-disjoint triangles but only O(n²) triangles in total. See Alon–Moitra–Sudakov, [Nearly complete graphs decomposable into large induced matchings and their applications](https://web.math.princeton.edu/~nalon/PDFS/inducedmatch13.pdf), and the classical Ruzsa–Szemerédi theorem.

On the full dense B-board, triangle removal on the actual shadow gives Σ_a e_a=Ω(n³). Every nonoriginal shadow triangle has an occupied cross and its opposite cross is a hole; these are exactly the hole-local flags discussed below. For a vertex with outdegree d in the contracted graph, its out-neighborhood has at least d²/(2α_a)−d/2 edges by Turán's theorem on its complement. Each yields a transitive triangle with a unique source. Summing and applying Cauchy–Schwarz gives T_a≥e_a²/(2m_a α_a)−e_a/2, hence Σ_a T_a≥(Σ_a e_a)²/(2Σ_a m_a α_a)−Σ_a e_a/2=ω(n³), using m_a≤n and Σ_a α_a=o(n²). Each such transitive triangle i→j, i→k, j→k gives an actual rainbow rectangle on rows i,j and columns j,k with the j diagonal marked as a, and two further a-edges at i,i and k,k. Conversely the marked rectangle plus these two matching edges reconstruct the transitive triangle. Each unmarked rectangle can be marked at most four times. Thus dense B-boards have supercubic decorated rainbow rectangles. This does not prove impossibility: the trivial upper bound is O(n⁴).

## A sharp limitation of the decorated-count route (R500)
Take an odd cyclic group G of order n and a 3-term-progression-free offset set S. Occupy (i,j) with color j−i if that offset lies in S. It is a B-board: two opposite equal colors a would require both a±d in S for a nonzero d, a forbidden progression. For a transitive triangle of the matching color a the three cross offsets are b=a+j−i, c=a+k−j, d=a+k−i, so b+c=a+d. The four offsets are all distinct by properness and the progression-free condition. Conversely an ordered distinct quadruple satisfying this equation, together with any i, determines j=i+b−a and k=i+d−a, thus one actual triangle. Define E(S) as the number of ordered quadruples with a+d=b+c. Exactly 2|S|²−|S| are the repeated-entry solutions: repetitions between sides give the trivial two-permutation solutions, and repetition within a side forces a 3-term progression unless all entries coincide. Therefore T=n(E(S)−2|S|²+|S|). Cauchy–Schwarz gives E(S)≥|S|⁴/n. Classical Behrend-size sets of size n^{1-o(1)} embedded in short intervals in odd cyclic groups yield T=n^{4-o(1)} while density tends to zero. This refutes a universal O(n³) upper bound, not the original Erdős question.
