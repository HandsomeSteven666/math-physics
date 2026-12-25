# quasirandom supports force every tournament within each large colour

Let A be the bipartite n-by-n zero-one support of a proper rainbow-C4
colouring, with at most Cn colours. Suppose its cut discrepancy from
constant p>0 is D = max_{R,S}|e(R,S)-p|R||S||. In particular D=o(n^2)
means global cut quasirandomness. For a colour c of size s, enumerate its
matching as (r_i,u_i), i in [s]. Define the actual connector matrix
K(i,j)=A(r_i,u_j), including diagonal ones. On distinct indices K has
no digons, because two reciprocal connectors would complete a C4
with the two same-colour matching diagonals. For any X,Y subset [s],
the discrepancy of K from p is <=D by injectivity of rows and columns.
The same inequality for fractional weights in [0,1] follows by
layer-cake, or finite randomized subset averaging.

**All fixed tournaments with rainbow connectors.** Fix a tournament T
on t labeled vertices with e=t(t-1)/2 arcs. Telescoping its ordinary
homomorphism sum over the e arcs, replacing each K by p, yields
|hom(T,K)-p^e*s^t|<=e D s^(t-2). Indeed condition on all but the two
endpoints of the replaced arc; all remaining factors separate in the
two free coordinates because T has neither duplicate nor opposite
arcs on an unordered pair. Apply the weighted discrepancy bound.
This argument must NOT be used on a digon; a cut-quasirandom oriented
graph can have no digons.

Noninjective maps contribute at most binom(t,2)*s^(t-1). Among injective
maps, equality of connector colours at any two distinct arcs with same
source or same target is impossible by properness. Otherwise fixing
all but one of their distinct endpoints determines the omitted index
at most uniquely by the colour and row or column, again by properness.
This holds also when two arcs form a directed path sharing their
middle vertex: omit one outer endpoint, leaving the other connector
fixed. Consequently at most binom(e,2)*s^(t-1) maps have any repeated
connector colour. No connector colour is c, by properness at its row.
Since K has no digons on distinct indices, remaining maps realize the
given tournament exactly, with all present off-diagonal colours distinct
and absent reverse cells. Their number is at least

p^e*s^t - e D s^(t-2) - [binom(t,2)+binom(e,2)]*s^(t-1).

Thus, in a global p-quasirandom hypothetical dense legal family,
EVERY colour of size s>=kappa*n contains every fixed tournament with
all rainbow connectors in asymptotically p^e*s^t ordered placements,
up to o(s^t). If total edges >=p*n^2/2, colours of size < p*n/(4C)
cover <=p*n^2/4, so Omega(n) large colours and Omega(n^(t+1))
such actual patterns overall. This is stronger than transitive-only
forcing on this subclass, not a claim for arbitrary support.

**No individual acyclic order even allowing independent colour
orders.** Fix any ordering of one large colour matching. Partition its s
indices into b nearly equal consecutive blocks. For each pair of
blocks, true arcs from the later block to the earlier one number at
least p times their size product minus D. Summing gives lower bound
  p*(s^2 - sum_i s_i^2)/2 - binom(b,2)*D
on the number of backwards arcs, for EVERY ordering of that colour.
For s>=kappa*n and D=o(n^2), take b tending to infinity sufficiently
slowly so b^2 D=o(n^2); min feedback arc count is at least
(p/2-o(1))*s^2. The average over uniform orders is exactly half the
off-diagonal arc count, at most (p/2+o(1))*s^2. Thus the min is
asymptotically (p/2)*s^2 even if each colour is ordered independently.
Aggregate Omega(n^3) minimum backward arcs. R297 concerned common row
orders in arbitrary support; this separate theorem requires cut
quasirandomness but allows different optimal orders per colour.

The obstruction is compatible with genuinely quasirandom, strongly
cyclic colour connector orientations. Does not itself disprove #810.
One must not conclude a large colour class inside an epsilon-regular
pair is automatically regular: its relative size can be below epsilon
because the number of regularity parts is enormous. To extend this
to arbitrary host would need a noncircular multiscale argument.
