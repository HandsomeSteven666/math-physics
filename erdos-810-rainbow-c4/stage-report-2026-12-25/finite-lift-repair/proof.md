# actual large-board voltage-lift test, with rigorous finite repair

Use the exact finite-voltage-lift normalized two-offset lift and P5 classification.
Let a binary offset assignment leave B bad base P5s (both voltages zero).
Deleting one or more original edges from each of these P5s, retaining
all other original edges and their same offsets, removes all potential
bad P5s: any P5 in the retained support was an actual base P5, and
its two voltage forms were unchanged. Thus after any hitting set
of the B bad paths, the genuine twofold lift is (7,4)-free by finite-voltage-lift,
not just free of projected duplicates. In particular at most B base
deletions suffice. More generally if B=O(m) on a positive-density
sequence, independent edge retention with a constant probability t
and deletion of one edge per residual bad path preserves at least
tm-t^4 B=Omega(m), for small constant t; hence it would give dense
(7,4)-free twofold lifts along that sequence. This is a weaker
sufficient target than requiring zero bad paths at fixed fibre.
It does not guarantee such an offset assignment in general.

We used the actual the supplied side-384 base board side-384 board with 35,215 edges and 384
colours, known full direct rainbow verification. Its 192x192
upper-left restriction has 8,830 edges and 384 colours (within
the original 384-total-vertex budget). The base board is included
literally in base.json. The C++ bounded local search:
- side 192: all 4,825 P5 clauses satisfied; actual lift contains no P5.
- side 384: 156,670 P5 clauses; best residual 3,588, so NOT a proved
  full F2 solution and NOT an UNSAT certificate. The raw lift has
  7,176 actual bad P5, exactly twice predicted.
Greedy hit-cover on real residual paths deletes 2,053 base edges,
retaining 33,162/35,215 (>94%) at side 384. The literal twofold
lift has 66,324 edges on at most 2,304 tripartite vertices and zero
P5; actual properness, rainbow C4 and all P5 were verified directly
by enumerating same-colour matching pairs and extensions. The
projection-repeat proof is the general finite-voltage-lift proof. The smaller
restriction's full lift has 17,660 triples on at most 1,536 vertices.

Finite computation only. Not a full solution to #810 or BES;
the finite fraction retained must not be assumed uniformly positive
at growing n. We do not claim new numerical extremal records.
