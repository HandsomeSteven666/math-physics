# exact local-run reformulation and forest-peeling sufficient criterion for F2 voltage lifts

finite-voltage-lift gives each actual edge independent binary offsets at its row and
column incidence. Equivalently let each spatial vertex v assign a bit
b_v(c) to each incident colour c (well-defined by properness). For
any actual alternating 4-edge path of two colours c,d, let its three
internal spatial vertices be v1,v2,v3 and define
   delta_i = b_(v_i)(c) XOR b_(v_i)(d).
The two finite-voltage-lift voltage forms are exactly delta_1 XOR delta_2 and
delta_2 XOR delta_3 (signs disappear in F2). Therefore a fixed
binary voltage lift succeeds exactly when, along every actual
two-colour path/cycle component, no three consecutive internal
vertices have the same difference bit. This is exact, not just
a sufficient rule. The difference labels at a fixed vertex are
constrained by actual local bits; e.g. delta(c,d)+delta(d,e)+
delta(e,c)=0. They cannot be chosen independently by colour pair.

**Exact local conditional problem.** Fix all incidence bits away
from one spatial vertex v. Each actual P5 having v internally
has its two other delta bits fixed. If those differ, the path
imposes no constraint. If they are both b, the necessary local
constraint is delta_v(c,d)=1-b. Paths not involving v internally
are unchanged. Thus the local zero-residual problem is a signed
graph XOR consistency problem on the incident colour bits of v
(with multiplicities, including contradictory parallel edges);
residual count equals unsatisfied signed constraints plus the
unchanged contribution. It is feasible iff every cycle has
even parity sum, including length-two parallel contradictions.
Global unsatisfiability does NOT follow from local inconsistency
under one fixed choice of the other vertices.

**Forest peeling algorithm.** Keep all paths active initially.
At a spatial vertex v form its multigraph on incident colours,
one edge per active P5 containing v internally, joining the two
colours. Parallel edges count as cycles. Repeatedly remove any v
whose local *unlabelled* multigraph is a forest, remove all its
active paths, and record them as assigned to v. Stop in a core
of K active paths. Choose arbitrary bits on the unremoved vertices
(or use any initial assignment there). Assign removed vertices
in reverse order. In each assigned path its other two internal
vertices have already received bits, because they were present
when v was removed; it induces either nothing or one signed XOR
edge. These edges are a subforest of the recorded multigraph,
so every sign pattern can be solved by choosing a root bit and
propagating, with no inconsistency. All paths assigned to v
remain satisfied when the other, earlier removed vertices are
processed (they are not internal vertices of those paths).
Hence at most K actual base P5s remain bad. In particular a
complete forest peel proves a true F2 lift, and a peel to K=O(m)
would suffice for a constant-density repaired lift by finite-lift-repair.
This gives a deterministic structural sufficient criterion,
not a claim that every legal rainbow graph meets it.

**Actual tests.** For the supplied side-384 base board side384 and its side192 restriction,
and six earlier balanced medium graphs, exact voltage/run
identities were checked on every P5 for the prior literal offset
assignments. The 24x24 d8 and 32x32 d8 examples fully peel, giving
a simple independent construction of successful binary lifts.
Full side384 has no initially forest vertex and the full 156670
path core; all 768 local signed problems are inconsistent if the
other bits are fixed to the finite-lift-repair bounded search assignment, even
though that is only 3588 residual paths. This proves no easy peel
or individual zero-residual block update under that particular
assignment, NOT global F2 unsatisfiability. A single real P5 is
fully peeled from an all-zero starting assignment, and output
actual lifts were verified directly. This audit identifies a
nontrivial global coupling obstacle, not an answer to #810.
