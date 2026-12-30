# Erdős 810 — selected research increment, 30 December 2026

**Xiuzhi Yang · working research archive · original problem remains OPEN**

This supplement continues the earlier [28 December report](../stage-report-2026-12-28/README.md). It concerns the exact original rainbow-four-cycle problem and its proper bipartite-board reduction. A *strict board* is a partially occupied n×n grid with a proper edge labeling, such that every full 2×2 rectangle has four distinct labels. Throughout, fixed positive density means at least δn² occupied cells and at most Cn labels with δ,C independent of n. An infinite sequence on arbitrarily large orders and a construction for every sufficiently large order are not interchangeable.

## Main new results and limitations
- [Legal sparse outer-block surgery](cap-block-surgery.md) uses finite AP-free paraboloid translation boards. It sends density d and palette ratio C to d/p and C/p, with centered normalized operator norm at most d/p²+ε/p³+o(1) (p fixed first). A hypothetical fixed-density spectral exclusion at ε≤c d^s C^(−α), s<α+2, would now imply the original negative result. **No such exclusion is proved.** All three pair shadows can be made relatively mixed. Sparse examples demonstrate why a polynomial finite-size onset is insufficient.
- [Four source projections and paired hole records](source-projections.md) proves finite weak-cut estimates for all four actual triple projections of a source relation, with pair-aware hole discrepancy retained. Hypergraph removal gives virtual tetrahedra and two injective three-hole records sharing a physical hole. They are not forbidden original configurations by themselves.
- [Virtual correlation laws](virtual-correlation.md) computes exact expected source and virtual counts under the cap scramble and proves concentration. Different outer shift groups have empty physical cross blocks in active-hole subboards, despite global weak mixing. Within-group density remains positive.
- [Cross-hole reflection](cross-hole-reflection.md) identifies the norm-circle incidence design and actual operator mixing by random label permutations. Mixed reflection loose configurations are abundant across different outer shift groups without implying mixed virtual configurations.
- [Repaired source-star lift](repaired-source-star.md) gives an actual strict board on side n² with at most q² labels and density bounded below by the square of the normalized original loose-source count (up to lower-order terms) for a regular base. Independent local legal row permutations repair the raw three-color rectangles. The density constants deteriorate under repetition.
- [Coarse-conflict transfer](coarse-conflict-transfer.md) proves a uniform bound for all matchings in independently scrambled local blocks, with a fractional coarse trace obstruction to uniformly diffuse recolorings. It does not rule out concentrated coarse supports. The approximate-independent entropy law is on a fixed raw host, and a separate actual block-host example explains why an exact-independence entropy estimate cannot simply be applied to subquadratic conflict counts.
- [Finite-field opposite-conflict graph](finite-field-opposite-conflict.md) computes the full cap Heisenberg Cayley spectrum and proves strict nonattainment of its Hoffman bound p⁴. This gives an integer upper bound p⁴−1, **not a multiplicative capacity bound** or an original proof.
- [Capacity checkpoint](capacity-checkpoint.md) is a provisional subsequent analysis. It records exact theta and finite-power barriers and an unsuccessful finite-field fitting-matrix test. It is not an audited capacity improvement.

## Earlier selected milestone proofs
The following detailed records cover selected approaches from the intervening rounds. They retain exact hypotheses and reproducible diagnostics where available. The full sequence of exploratory attempts is not presented exhaustively. Cross-references to omitted intermediate lemmas are research identifiers rather than claims of self-contained formal verification.

- [828 stable support](earlier/828-stable-support.md)
- [838 fractional graphon](earlier/838-fractional-graphon.md)
- [910 group palette](earlier/910-group-palette.md)
- [933 ordered induced matchings](earlier/933-ordered-induced-matchings.md)
- [940 tournament witnesses](earlier/940-tournament-witnesses.md)
- [945 additive energy](earlier/945-additive-energy.md)
- [965 anchor feedback](earlier/965-anchor-feedback.md)
- [970 near latin trades](earlier/970-near-latin-trades.md)
- [976 hall packing](earlier/976-hall-packing.md)
- [989 reflection rank](earlier/989-reflection-rank.md)
- [991 entropy gap](earlier/991-entropy-gap.md)
- [998 self lifts](earlier/998-self-lifts.md)
- [999 hypercube capacity](earlier/999-hypercube-capacity.md)
- [1002 matching enumeration](earlier/1002-matching-enumeration.md)
- [1025 product entropy](earlier/1025-product-entropy.md)
- [1036 spectral entropy](earlier/1036-spectral-entropy.md)
- [1039 visible spectral tail](earlier/1039-visible-spectral-tail.md)
- [1040 nuclear divergence](earlier/1040-nuclear-divergence.md)
- [1041 sparse trace obstruction](earlier/1041-sparse-trace-obstruction.md)
- [1043 regular block surgery](earlier/1043-regular-block-surgery.md)
- [1044 approximate matchings](earlier/1044-approximate-matchings.md)
- [1045 lower patch thinning](earlier/1045-lower-patch-thinning.md)
- [1046 tag thinning](earlier/1046-tag-thinning.md)

## Other intervening boundaries
- R802–R909: actual reflection/anchor graph, low-palindrome, rank, cycle, local motif, and synchronized-palette analyses. A variety of hereditary necessary conditions and real sparse obstructions were found; the arbitrary low/high-palindrome alternatives were not closed. In particular, support-only limit data, finite motif exclusion and low-order palindrome counts do not establish the original result.
- R911–R932: additive incidence and word restrictions, exact voltage and group-reconstruction arguments conditional on coherence, and fixed-size shared-palette/physical module reductions. Arbitrary high-defect color actions and unbounded iteration with controlled density remain unresolved.
- R934–R964: finite tournament-profile examples and conditional algebraic exclusions (including complementary profiles, low-degree, bounded-dependency and selected abelian/affine orbit families). The existence of an arbitrary dense legal board is not known to imply any of these algebraic representations.
- R966–R988: actual color-core, order, trade and support-forward transport structure. In particular a near integral proper recoloring need not preserve rainbow C4; no general augmentation theorem was established. Uniform removal constants independent of the density/palette ratio cannot simply be assumed.
- R990–R997: spectral/entropy necessary constraints, dual mask/shadow incidence and genuine source-cycle lifts. Local realizability does not rule out or construct the original fixed-density family.
- R1000–R1024: product/dependency obstructions, exact enumeration bounds, spectral and matrix constraints, and multiple recoloring models. Typical random Latin behavior does not settle arbitrary worst-case completion. Pairwise independence of legal representations does not automatically create a diffuse high-entropy family.
- R1026–R1042: conditional entropy–spectral bounds, arbitrary host obstructions, and direct occupied-visible spectral-tail/nuclear-norm theorems. Sparse AP-free examples forbid a simple polynomial-density trace-norm upper; no complementary fixed-density upper is known.

## Verification and academic scope
These are working mathematical proofs and exact finite diagnostics, not peer-reviewed publications or a formal Lean proof. Several recent statements received independent internal mathematical/computational replay, but this is not external certification. All restrictive hypotheses and remaining gaps are material. No priority claim. AI assistance: ChatGPT.
