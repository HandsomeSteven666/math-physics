# parity dependency obstruction and exact cover criterion for actual voltage lifts

For the finite-voltage-lift Z_2 lift, associate to every actual c-d-c three-edge path
a row vector L in F_2^{2m} (the four normalized incidence offsets from
finite-voltage-lift). Let J be alternating-path-obstruction's pair-path conflict graph; it has vertices these
3-edge paths (equivalently their unique same-colour pair, plus ignore
isolated pairs with no connector), edges exactly its actual 4-edge
alternating paths. A voltage vector x is successful iff the set of
vertices with L*x=1 covers every edge of J.

**Exact linear-matroid criterion.** Such x exists iff J admits a vertex
cover U such that every linear dependency among {L_i:i in U} has even
cardinality. Proof: equations L_i*x=1 for i in U are consistent
exactly when every row dependency has sum of right-hand sides zero,
by elementary Gaussian elimination. Any successful x provides U,
and any solution for such U kills all bad paths regardless of
unassigned other forms. Equivalently, the complement independent
set must intersect every odd dependency; there is no need to fix
those other forms to zero. Choosing an arbitrary vertex cover alone
is not enough.

**Actual odd dependencies cannot be dismissed.** No single row is
zero (four distinct offsets). No three distinct actual P3 form a
dependency: each has one middle edge contributing both of its
offsets and two outer edges (same colour) each contributing one offset.
If all three middle edges coincide, each of their offsets occurs
three times and cannot occur as an outer in those same paths.
If exactly two middle edges coincide (a twice, b once), a's
offsets occur twice and a cannot occur in the third as an outer
if parity is zero. For b, both offsets need an extra occurrence,
so b would be outer in each of the first two paths; since two
distinct base edges share at most one spatial endpoint, the same
offset of b is used in both, impossible. If three middle edges are
distinct, their six offsets occur once. To cancel them, the six
outer occurrences must all be those same six offsets (no others).
Thus each path's two outers must be the other two middle edges.
Their equal outer colours imply all three middle edges have the
same colour, impossible. This does not assert 5-dependencies
impossible.

For any odd dependency, sum the row-side incidence coefficients
over edges of any one colour: each P3 has one row-side offset of
its outer colour and one row-side offset of its middle colour.
Thus the undirected multigraph of interactions of colours within
a dependency has all degrees even. Odd cardinality requires some
odd colour cycle; this is a true additional necessary constraint.

Direct Gaussian elimination on 12 actual previously verified
regular rainbow boards (n=6,...,64) finds all-one solutions for
n=6,8,10 but actual odd dependencies on every larger tested board.
For n=12,d=6 the 7-row witness is independently checked in
odd-witnesses.json via true paths and exact bit XOR zero. Hence
the stronger prescription L=1 for every P3 fails already in a
small actual graph (although this n=12 board DOES admit a valid
F2 P5-killing lift as in finite-voltage-lift). This is not an obstruction to the
actual vertex-cover criterion above.

**Robust all-one obstruction for arbitrary dense family.** For any
fixed finite cyclic fibre group s, any assignment of offsets in finite-voltage-lift
on a legal dense graph yields a linear tripartite lifted system on
O_s(n) vertices and Omega_s(n^2) triples. Its shadow graph has one
edge-disjoint triangle per triple. The triangle-removal lemma forces
Omega_{s,delta,C}(n^3) triangles, of which only O_s(n^2) are true
triples. Every spurious triangle projects a genuine base P3:
if its projection is a base triple, each shadow pair comes from
that same base triple, and matching tags force its unique common g,
so it was not spurious. Otherwise the three pair edges come from
three distinct triples, necessarily c-d-c in the original graph.
For a base P3 there are exactly s spurious lifted triangles iff
its voltage L=0, otherwise none. Therefore every fixed-s voltage
assignment has Omega(n^3) zero-voltage P3s, uniformly. In a
successful lift they must be independent pair-graph vertices, but
that graph has degree <=2 so this density alone need not contradict
success. Robustly holds in each positive-density edge restriction.
The full fixed-s P5 problem remains open.

As a diagnostic, even five disjoint pairs of independent distinct
abstract nonzero F2 forms can give unsatisfiable pair clauses:
use a 2-dimensional spread of five subspaces in F2^4 (view as
F4^2, its one-dimensional F4 lines); for each choose two basis
forms. Their orthogonal complements partition nonzero vectors,
so each vector annihilates one pair. This is abstract only,
not claimed to be realizable by actual P3 row forms; real geometry
and dependency avoidance are essential.

No complete #810 or (7,4) solution, and no independent novelty
claim. The earlier LLL growing-fibre result remains valid.
