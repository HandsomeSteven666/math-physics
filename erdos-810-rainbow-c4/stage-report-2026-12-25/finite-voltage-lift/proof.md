# exact finite-voltage reduction from #810 to the (7,4) obstruction

Let B be a properly coloured bipartite rainbow-C4 graph; its linear
tripartite hyperedges e=(r,u,c) encode each edge. Fix finite cyclic group
Z_s. Choose for each e independently two offsets a_e,b_e in Z_s.
Replace each vertex by s tagged vertices and each hyperedge by the s
disjoint lifts
 ((r,g+a_e),(u,g+b_e),(c,g)), g in Z_s.
This is linear (base edges share at most one coordinate, and lifts of
the same base edge are disjoint). It has s*m edges on s*v vertices.
We do NOT assume complete block lifts and do not claim constant density
when s grows.

Any four lifted edges spanning <=7 vertices must project to four
different base edges. If projections repeat, lifts of one base edge
are disjoint. Any other base edge shares at most one vertex with
the repeated base edge, so a fixed lift of it intersects at most
one lift of that repeated edge. For multiplicities 2+1+1 the number
of intersecting lifted pairs is <=3, for 2+2 <=2, 3+1 <=1, 4 none.
Their union has at least 12 minus the number of intersecting pairs
(at any vertex with k occurrences, k-1<=binom(k,2)); thus >=9.
Also any four different base edges spanning >7 cannot produce bad
lifts, since projection cannot increase cardinality. By alternating-path-obstruction the
only potentially bad distinct projected 4-tuples are true alternating
four-edge two-colour paths e1,e2,e3,e4 in B.

For a 3-edge subpath e_i,e_(i+1),e_(i+2) outer colour equal, let x
be the spatial part shared between the first and middle, y the
spatial part shared between middle and last. They are opposite
parts. Write o_row=a, o_col=b. The sum condition on this triangle
of base hyperedges is
 L_i = o_x(e_i)-o_x(e_(i+1))-o_y(e_(i+2))+o_y(e_(i+1)) = 0.
Necessity follows because the same-colour outer fibre parameters are
equal, while the two spatial equalities determine the middle
parameter compatibly. For the full P5, its colours impose g1=g3,
g2=g4; three shared spatial vertices impose three equations on these
two parameters, whose consistency is exactly L_1=L_2=0.
If both hold, choose g1 arbitrarily and solve g2: exactly s bad lifted
4-tuples exist, each with 7 distinct tagged vertices. If not, none.
Therefore the lift is (7,4)-free exactly when for every actual P5
at least one of its two linear voltage forms is nonzero.

This converts the consistent-original-edge selection problem into
an exact two-linear-form constraint on 2m variables; fixed s would
turn any dense rainbow instance into a dense (7,4)-free one with
constant factor density loss. It does not by itself give fixed s.

**Unconditional growing-fibre lift**. Choose each offset independently
uniform in Z_s. The two forms of any P5 are jointly uniform on Z_s^2:
a unique endpoint offset from e1 appears only in L_1 with coefficient
+1 or -1, and one from e4 only in L_2 with unit coefficient. Thus each
bad event has probability 1/s^2, also for composite s. Each original
edge belongs to <=4(q-1) P5 by alternating-path-obstruction; every bad event depends on
at most four edges' offsets, hence is independent of all but at most
16(q-1) other events. The symmetric Lovasz local lemma gives a
simultaneous good assignment when e*(16q+1)/s^2<=1. In particular
s=ceil(sqrt(e*(16q+1))) works, even for q growing. This proves existence
of a genuine (7,4)-free lift with O(sqrt(q)) fibre, and rules out the
need for brute independent-edge pruning in this model. With q=O(n),
density drops by O(sqrt(n)) factor; no original asymptotic closure.

Fixed s=2 is a conjunction of clauses (L_1 != 0 OR L_2 != 0) on
two parity forms. Satisfying finite cases are actual valid lifted
graphs, but a bounded-fibre theorem for all large dense hosts remains
unproved. Simple offsets depending only on colour reduce to assigning
one value a_c-b_c per colour and require each actual P5 colour pair
to differ; general edge-specific offsets have greater freedom.
