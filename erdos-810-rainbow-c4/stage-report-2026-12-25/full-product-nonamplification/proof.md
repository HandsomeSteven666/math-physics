# non-amplification for full product supports under arbitrary recolouring
Let A_j be any nonempty d_j-by-d_j zero-one supports, j=1,...,k.
Set D=prod d_j, delta_j=|A_j|/d_j^2 and A=tensor product A_j, delta=prod delta_j.
Assume the whole support A is properly edge-coloured with Q<=2D colours and
all C4 rainbow, with NO assumption that the colouring is inherited from
coloured factors. Suppose delta>=epsilon>0.

For any support B let H(B) be the graph on occupied cells, with distinct
cells adjacent when both crossed cells are occupied. Same-row/column
pairs are included automatically. A proper rainbow-C4 colouring is
exactly a proper colouring of H(B). With the convention that a cell
conflicts reflexively with itself, the conflict relation on A is exactly
componentwise conflict; H(A) is the strong graph product of H(A_j).

1. Every single factor has a genuine dense proper rainbow subgraph
using O_epsilon(d_j) colours, even though no given factor colouring is
assumed. Fix j. In every other factor choose a full occupied row star of
maximum size r_i>=delta_i*d_i. Their product is a clique C of size
L=prod r_i>=epsilon D/d_j. Restrict the product colouring to
A_j x C. For each colour c project its class to A_j, giving an independent
set I_c in H(A_j): two different projected cells that conflict, paired
with any two (possibly identical) elements of C, would conflict in A.
For each base cell e, all L lifts in e x C have distinct colours, so
e belongs to at least L of the Q independent sets.

Greedily choose independent sets to cover not-yet-covered base cells:
one set contains at least L/Q fraction of the uncovered cells at
every step (averaging). After ceil(Q/L)<=ceil(2d_j/epsilon) choices,
at least (1-exp(-1))|A_j| cells are covered. Assign each covered cell
the index of a chosen set containing it. This is proper and every C4
in the RETAINED subgraph is rainbow, since every colour class was
independent in the full H(A_j). Since delta_j>=epsilon, the retained
density is at least (1-exp(-1))*epsilon. Padding isolated vertices
up to max(2d_j,ceil(2d_j/epsilon)) gives original-sized palette and
constant normalized density. Hence any factor with d_j→infinity
already gives candidate-scale witnesses; arbitrary recolouring of an
exact product cannot create them purely from uniformly sparse factors.

2. The number of nonfull factors is O_epsilon(1), so some factor is
polynomially large. One global colour class S has size >=epsilon D/2.
Fix j and group S by the ROW coordinate tuple of all other factors.
Within one group, the projections to factor j are distinct, pairwise
nonconflicting cells (same row in the other coordinates implies conflict).
There are D/d_j groups. Thus alpha(H(A_j))>=epsilon*d_j/2.
An independent set of m cells is a matching, and every one of its
binom(m,2) unordered pairs needs at least one absent cross cell;
all such blocking holes for distinct pairs are disjoint because of
the matching. Therefore #holes>=binom(m,2). If d_j>=4/epsilon this
gives at least epsilon^2*d_j^2/16 holes. If d_j<4/epsilon and
A_j is nonfull, one hole already contributes at least epsilon^2/16
of the area. Each nonfull factor consequently has delta_j<=1-epsilon^2/16.
From prod delta_j>=epsilon, their number K satisfies
K<=log(epsilon)/log(1-epsilon^2/16) for 0<epsilon<1.

The product of all FULL factors, of side D_F, has complete conflict
graph. Projection of S onto all nonfull coordinates is injective and
independent, hence a matching of size <=D/D_F. This gives D_F<=2/epsilon.
As D→infinity, at least one nonfull factor has size
d_j >= (epsilon D/2)^(1/K), for the bounded positive K above.
Applying part 1 extracts a genuine dense witness at polynomially large
size from that factor.

Scope: exact full uncoloured tensor support with arbitrary legal product
colouring. It differs from an earlier model (inherited colours with arbitrary
correlated pruning). It does NOT extend to missing cross cells in the
product: conflict graph equality may fail after pruning. The theorem
does not give the full all-sufficiently-large-orders statement from a
single sequence of factor sizes and does not solve #810. No novelty
priority claim.
