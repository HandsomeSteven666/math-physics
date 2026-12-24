# Sparse group-product colourings and an obstruction to faithful group representations

**Xiuzhi Yang — 24 December 2026**

**Research status.** The original [Erdős Problem 810](https://www.erdosproblems.com/810) remains open. This is a restricted structural obstruction and a necessary condition for hypothetical dense examples. The argument uses published additive-combinatorics theorems. It does not claim that arbitrary colourings admit an injective group representation, or that the deduction is new in the literature. ChatGPT assisted the derivations and preparation. The argument has not undergone independent peer review or formal verification.

## 1. Statement

Fix constants `delta > 0` and `C > 0`. Let a bipartite graph have at most N vertices in each part, at least `delta N^2` edges, and at most `CN` colours. Suppose every four-cycle is rainbow, meaning its four edges have distinct colours.

A product representation consists of a group G, injective labels x_r for the row vertices and injective labels y_s for the column vertices (injectivity within each part, not necessarily between parts), and a group element z_c for each colour c, such that

    x_r y_s = z_c whenever (r,s) carries colour c.

The group can vary with N, can be infinite, and need not be abelian. These assumptions extend full finite multiplication tables: the labelled vertex sets may be sparse and unrelated subsets of the group. Distinct colours need not have distinct product labels. No assertion is made about missing cells.

**Theorem.** For all sufficiently large N, depending only on delta and C, such a representation is impossible. The same conclusion applies to a fixed-positive-density subset of the edges admitting the stated representation, regardless of the remaining edges. In particular, in any sequence with O(N) colours, a bounded number of such representations cannot cover a positive fraction of N^2 edges.

A product representation is much stronger than the condition that every same-colour class is a matching. The theorem is not a contradiction for arbitrary rainbow-four-cycle graphs.

We first prove the case of at most R colour labels per product, where R is fixed, and then remove this assumption.

## 2. Extracting an edge-rich small-product rectangle

Let X and Y be the two injectively labelled sets, each of cardinality at most N. Suppose E is a set of at least aN^2 retained cells and the actual products Z={xy:(x,y) in E} satisfy |Z| <= CN. We prove that there exist subsets X',Y' with

    |E intersect (X' x Y')| >= 7a^2 N^2 / 128,
    |X'Y'| <= 32 C^3 N / (a^2 tau),

where tau>0 depends only on a. We may assume 0<a<=1. Isolated vertices can be added for counting and sampling, without ever giving them group labels.

First delete rows of degree less than aN/2. The surviving edge count is at least aN^2/2, and each surviving row has degree at least aN/2. Draw a uniform column from the N available positions (including isolated positions), and let U be its neighbours among surviving rows. Then the probability that |U|>=aN/4 is at least a/4: otherwise the expected size would be smaller than aN/2.

Set b=a^4/4096 and tau=ba/8. Call an ordered pair of surviving rows bad if it has fewer than tau N common neighbours. The expected number of bad pairs in U is at most tau N^2, so by Markov the probability that this number exceeds b N^2 is at most a/8. There is a choice of U with |U|>=aN/4 and at most bN^2 <= a^2|U|^2/256 ordered bad pairs.

Remove from U every row with more than a|U|/8 bad partners in U, obtaining X'. At most a|U|/32 rows are removed. Let Y' consist of columns with degree into U at least a|U|/4. All U rows survived the first deletion, so E(U,Y)>=a|U|N/2 and E(U,Y')>=a|U|N/4. Therefore E(X',Y')>=7a|U|N/32>=7a^2N^2/128.

For any x in X', y in Y', at least a|U|/8 choices of x' in U adjacent to y are not bad partners of x. Each has at least tau N common neighbours y' with x. Thus there are at least a^2 tau N^2/32 pairs (x',y') giving walks x,y',x',y along actual retained edges. We do not need the walk to have distinct vertices. Associate the ordered triple

    (z1,z2,z3) = (xy',x'y',x'y) in Z^3.

For fixed x,y this association is injective, since the first entry recovers y' and the second recovers x'. Also

    z1 z2^{-1} z3 = xy

in the given, possibly nonabelian, group. Distinct products xy therefore use disjoint sets of triples. Taking one pair (x,y) for each element of X'Y' gives the asserted bound.

In particular X' and Y' have size bounded below by a fixed positive multiple of N, and their full product has size O(N). The extraction preserved a positive fraction of actual edges, rather than completing the rectangle.

## 3. Uniform square lemma for finite abelian groups

For every eta>0, every sufficiently large finite abelian group H has the following property, uniformly in its group structure. A subset S of H x H with |S|>=eta |H|^2 contains all four cells

    (u,v), (u+h,v), (u,v+h), (u+h,v+h)

for some nonzero h in H.

Indeed choose an integer m large enough for the density Hales–Jewett theorem with four letters and density eta. If H has a cyclic subgroup of order e>=2^m, average over pairs of cosets of this subgroup to obtain a restriction of density at least eta. Identify the cyclic group with residues modulo e. Choose two independent uniform translations of the map from four-letter words of length m; identify each letter with a pair of bits (a_i,b_i) in {0,1}^2, and send the word to

    (u0 + sum_i a_i 2^i, v0 + sum_i b_i 2^i),   0 <= i < m.

Each word has uniform image in the translated square of the subgroup. The expected proportion of words whose image is occupied is at least eta, so one translation has this proportion. A combinatorial line yields the required four cells with h equal to the sum of 2^i over its nonempty variable set. This sum is positive and strictly below e.

If H has an elementary abelian subgroup of dimension at least m over a prime field, use an m-dimensional subgroup and the same argument in a basis, replacing the 2^i by basis vectors. The line step is again nonzero, including in characteristic two.

Finally, by the structure theorem for finite abelian groups, either group size is bounded in terms of m, or one of these two cases occurs. To see this, if the exponent is at least 2^m there is a cyclic subgroup of that order; otherwise all invariant factors have order below 2^m, and if there are at least m nontrivial invariant factors then the prime dividing the smallest invariant factor gives elementary abelian rank at least m. If neither occurs, |H|<(2^m)^m. Coset averaging here is valid for arbitrary selected supports. The equality of the two crossed products in additive notation is

    (u+h)+v = u+(v+h).

We use only the qualitative, published density Hales–Jewett theorem, not any recent proposed quantitative improvement.

## 4. Reduction from small products to actual abelian edges

Assume the bounded-tag case: at most R colours share any one product. For each product independently enumerate its colours by indices in {1,...,R}. Choose one index retaining at least delta N^2/R actual edges. On these edges equal group products imply equal genuine colours. Take a=delta/R in Section 2. There are at most CN products, so Section 2 gives X',Y' and a dense actual edge set between them with full product |X'Y'|=O(N).

By Tao's small-product theorem (Theorem 4.6 in [Product set estimates for non-commutative groups](https://arxiv.org/abs/math/0601431)), there exists a finite K-approximate group A in G, |A|=O(N), and a bounded number of left translates of A covering X' and right translates covering Y'. Here and below all constants depend only on delta,C,R. A is symmetric, contains the identity, and A^2 is contained in FA for a set F with at most K elements. The theorem applies because the sizes of X',Y' are comparable to N and the product has size O(N).

Pigeonhole one pair of translates gA,Ah retaining a positive fraction of N^2 actual edges. Translating the row labels on the left by g^{-1} and the column labels on the right by h^{-1} produces a set E0 inside A x A containing at least cN^2 actual edges, for some c>0. The original product of an edge (x,y) of E0 is gxyh. In particular |A| grows at least linearly with N.

We next show that A^4 meets an abelian subgroup L in a set of size tending to infinity, uniformly as |A| tends to infinity for fixed K. Theorem 2.10 of Breuillard–Green–Tao, [The structure of approximate groups](https://arxiv.org/abs/1110.5008), supplies a coset nilprogression P inside A^4 with |P| bounded below by a fixed positive multiple of |A|, bounded rank and step, and bounded normal-form constants. By the definitions of coset nilprogression and normal form in that paper, P is the inverse image of a nilprogression Q under the quotient by a finite normal subgroup H0, with |P|=|H0||Q|. If |H0| is unbounded, the classical finite-group abelian-subgroup theorem of Erdős and Straus provides abelian subgroups in H0 of unbounded size. Since H0 is inside P, this yields the desired intersection. Otherwise |Q| grows without bound. The normal-form volume upper bound and bounded rank imply that some progression length grows without bound. Local properness of the normal-form nilprogression gives distinct powers of the corresponding generator up to a fixed positive fraction of that length. Any lift of that generator to the original group has those powers inside P, giving the desired cyclic subgroup. More formally, the same dichotomy using |H0|>=sqrt(|P|) or |Q|>=sqrt(|P|) makes the growth uniform across all A.

Write U=A^4 intersect L. It is a finite subset of an abelian group with unbounded cardinality and bounded doubling. In fact A^8 is contained in F^7 A by repeated application of the approximate-group cover. For each of these at most K^7 left translates tA meeting L, choose l in tA intersect L. Left translation by l^{-1} injects its intersection with L into A^2 intersect L. This uses symmetry of A and closure of L, not commutativity of G. Thus

    |U U| <= |A^8 intersect L| <= K^7 |A^2 intersect L| <= K^7 |U|.

This alone does not imply that E0 has any edges inside U x U. We need a transfer of actual edge density.

Choose independently uniform a,b in A^5. For fixed u,v in U, each (x,y) in E0 gives a distinct pair (a,b)=(xu^{-1},v^{-1}y) in A^5 x A^5, with (au,vb)=(x,y). Therefore the expected density of the set

    E_{a,b} = {(u,v) in U x U : (au,vb) in E0}

is exactly |E0|/|A^5|^2, bounded below by a fixed positive constant because |A^5|<=K^4 |A|. Choose a,b with at least this density. For each occupied cell, the two maps u -> au and v -> vb are injective into actual vertex labels, and the original group product is ga uv bh. Equality of uv implies equality of the true colour on this one-tag selected support.

The finite abelian set U has bounded doubling. By Proposition 1.2 of Green–Ruzsa, [Freiman's theorem in an arbitrary abelian group](https://arxiv.org/abs/math/0505198), it admits a Freiman isomorphism of order at least two into a finite abelian group H of size O(|U|), with the implicit constant depending only on the doubling bound. Use order three if desired; this implies the order-two property. The map is injective and preserves equalities of two-term sums in both directions. In H x H the image of E_{a,b} has a fixed positive density and |H| grows. Apply Section 3. The four selected cells are actual edges, two distinct row vertices and two distinct column vertices; the crossed cells have equal products by the inverse Freiman isomorphism, hence equal genuine colours. This contradicts the rainbow condition. Notice that every edge in this contradiction was retained from the original graph.

## 5. Removing the tag bound

Return to the general representation. Because the row and column labels are separately injective, all cells with a given product z form a matching, by group cancellation. In particular there are at most N such cells. Each original colour is confined to a fixed product; different colours may share that product.

Discard every colour class with fewer than (delta/(2C))N edges. Since there are at most CN classes, the discarded total is at most delta N^2/2. At least delta N^2/2 edges remain. For a fixed product z its retained colour classes are disjoint subsets of a single matching of at most N cells. Each retained class has at least (delta/(2C))N cells, so there are at most 2C/delta such classes. This gives the bounded-tag case already excluded. This proves the theorem as stated, including variable and infinite groups. For a bounded number of product models covering positive edge mass, pigeonhole a model covering a fixed-positive-density subset and apply the theorem to that subset.

## 6. Universal group representation: a necessary condition, not a contradiction

For any actual coloured bipartite graph as in Section 1 form the abstract presented group with separate generators x_r, y_s, z_c and all relations x_r y_s=z_c for occupied cells (r,s) of colour c. There is no assumption that the row or column generators remain distinct in this group. Define a_r to be the number of row generators equal as group elements to x_r and b_s the number of column generators equal to y_s.

For a sequence of such graphs with at most CN colours,

    sum_{occupied (r,s)} 1/(a_r b_s) = o(N^2).

For if the sum remained at least a fixed positive multiple of N^2 along an infinite sequence, choose independently a uniform representative of each row equivalence class and of each column equivalence class. In the induced subgraph the expected number of retained occupied cells is precisely the displayed sum. Some choice would therefore retain at least that many actual edges, with at most CN colours. Its assigned group labels, inherited from the universal presentation, are injective within the chosen sides. Section 5 gives a contradiction.

Consequently for every fixed integer B>=1 the number of occupied cells with both a_r<=B and b_s<=B is o(N^2). The same conclusion holds for every fixed-positive-density selected edge subset, using its own universal presentation (and its own class sizes), since it too is a rainbow-four-cycle graph. In particular no such dense selected edge subset can have both vertex maps injective in its universal group.

This is a constraint on possible examples. It does not show that large collapse classes cannot occur, or that every proper edge colouring can be embedded faithfully in some group. A group presentation can identify generators without contradicting the rainbow condition. Thus the universal presentation argument supplies only a necessary obstruction; it does not prove that the unrestricted extremal density is zero.

## References and provenance

- [Erdős Problem 810](https://www.erdosproblems.com/810), original question.
- H. Furstenberg, Y. Katznelson, *A density version of the Hales–Jewett theorem*, J. d'Analyse Math. 57 (1991), 64–119; see also the later proof in [Annals of Mathematics](https://annals.math.princeton.edu/2012/175-3/p06).
- P. Erdős, E. G. Straus, *How abelian is a finite group?*, [author archive](https://www.renyi.hu/~p_erdos/1975-16.pdf).
- T. Tao, *Product set estimates for non-commutative groups*, [theorem 4.6](https://arxiv.org/abs/math/0601431).
- E. Breuillard, B. Green, T. Tao, *The structure of approximate groups*, [theorem 2.10 and definitions 2.6–2.8](https://arxiv.org/abs/1110.5008).
- B. Green, I. Z. Ruzsa, *Freiman's theorem in an arbitrary abelian group*, [proposition 1.2](https://arxiv.org/abs/math/0505198).
- J. Solymosi, *The (7,4)-conjecture in finite groups*, [arXiv:1309.0133](https://arxiv.org/abs/1309.0133), related finite multiplication-table setting.

The proof above is qualitative. No explicit numerical threshold is asserted. No new unrestricted solution or priority claim is made.
