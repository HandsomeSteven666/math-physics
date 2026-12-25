# translation-equivariant partial complete mappings, exact criterion and structured-support obstruction

Independent construction route for original #810. Let G be finite
abelian group of order N. Choose D subset G and injective functions
a,b:D->G with a(d)+b(d)=d. Define edges of colour c in G x G by
    (r,u)=(c-a(d), c+b(d)), d in D.
The graph is properly coloured, has N colours and N|D| edges.
Its support is exactly u-r in D. A row and column each see every
d once; the respective colours r+a(d) and u-b(d) are distinct
by injectivity. For a given colour, edges indexed by distinct
d,e have crossed differences a(d)+b(e) and a(e)+b(d). Therefore
all C4 are rainbow iff for every d!=e at least one of these two
mixed sums lies outside D. Conversely this parameterizes any
such legal partial colouring equivariant under simultaneous
translations of rows, columns and all N colours: use the colour
of row 0 at each occupied difference to define a. Thus a family
of these partial complete mappings of density bounded below at
sizes with bounded successive ratios would solve the original
question positively (padding and taking nearest smaller order).
No such family yet proved.

**Packing obstruction.** Suppose Y subset D and S subset G
satisfy Y+(S-S) subset D. For d,e in Y with a(d)-a(e) in S-S,
both mixed sums d+a(e)-a(d), e+a(d)-a(e) lie in D, forbidden.
Hence translates a(d)+S for d in Y are disjoint, and |Y||S|<=N.
In particular if D contains a whole subgroup coset of H, taking
Y that coset and S=H gives |H|^2<=N. For D union of any cosets of H
this holds for every occupied coset. If D contains an interval
I of length l in Z_N, take interior middle half Y and interval
S of length floor(l/4); then Y+(S-S) subset I, so l=O(sqrt N).
Consequently even large D with a bounded number of intervals is
impossible at constant density. This packing theorem applies to
arbitrary a,b, not necessarily affine.

**Robust interval obstruction.** If D differs in o(N) cells
from a union of at most K intervals and |D|>=epsilon N, one of
those intervals contains a subinterval of length >=c_{epsilon,K}N
with only o(N) holes (or the whole interval itself). Take Y its
middle half intersect D (size Theta(N)). Partition G into O(1)
consecutive bins of length <= one eighth of this interval length.
Any pair d,e in Y whose a(d),a(e) lie in same bin has both mixed
sums in the interval. By Cauchy there are Omega(N^2) such pairs.
Each needs a missing value in that interval, but a given missing
mixed sum t arises from at most |Y| ordered pairs since b injective:
for each d, b(e)=t-a(d) determines e uniquely. Thus o(N)
holes cover only o(N^2) pairs, contradiction. This excludes
fixed-complexity interval-like supports even under negligible
holes and arbitrary nonlinear a,b. It does not cover arbitrary
aperiodic/random D. No original solution.

The finite greedy search below preserves the criterion exactly:
store all mixed pairs from the previously selected triples as
edges of a graph on G (loops included), D must stay independent.
A new value d cannot be chosen if adjacent to occupied D or
looped; then check crossed sums with each old triple against
D enlarged by d; only then add those new mixed pairs. Rejected
triples remain infeasible under further additions, no
optimality asserted over other choices. Exact actual board
verification follows. Finite density cannot be extrapolated.
