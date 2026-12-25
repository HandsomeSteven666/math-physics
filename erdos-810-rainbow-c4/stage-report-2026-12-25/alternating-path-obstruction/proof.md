# exact two-colour path obstruction to converting #810 to (7,4)-free triples

Given a properly edge-coloured bipartite rainbow-C4 graph B with m edges,
q colours, turn its edges into the linear tripartite 3-uniform hypergraph
H={(row,column,colour)}. Its vertices are the three disjoint parts;
let v be their combined cardinality. Let P count unordered edge sets of
alternating four-edge simple paths (P5 in vertex-count notation) using
exactly two colours in B, with their path orientation ignored.

**Classification.** Any four distinct triples spanning at most seven
vertices have at least two vertices in each part: a singleton part
would force four distinct vertices in each of the others by linearity.
Their part sizes must be (2,2,2) or a permutation of (2,2,3).
If row/column sizes are both 2, all four distinct row-column cells
are occupied, with at most 3 colours, impossible. Otherwise colour
size is 2 and one of row/column sizes is 2, the other 3. In the
size-2 spatial part each vertex has two edges of the two different
colours; in the size-3 part the degrees are (2,1,1), with the degree-2
vertex carrying one edge of each colour. The four edges thus form
one simple four-edge alternating path. Conversely every such path
gives four triples spanning exactly (5 spatial+2 colour)=7 vertices.
Hence B's subgraph gives (7,4)-free H if and only if it contains
no alternating four-edge two-colour path. This holds in every edge
restriction. If one permutes the three coordinate parts and colours
by the third part, these are exactly the bad C4 in the other two
projections. The known direction (7,4)-free triples -> rainbow C4
does not give this converse without the extra path constraint.

**Path hypergraph.** Let F be the 4-uniform hypergraph on E(B) of
these path edge sets. Each vertex has degree <=4(q-1): in the union
of its colour c with any other colour d, every vertex of B has degree
<=2, so union consists of paths and even cycles, with no 4-cycle.
Any edge lies in at most four consecutive 4-edge windows. Any two
F vertices of different colours fix that colour pair and have
codegree at most 3: adjacent edges share at most three windows;
opposite same-parity edges would have the same colour, and for
different-colour nonadjacent edges at most two windows in a cycle
(or one on a path). Two same-colour edges in a path must occupy
positions 1,3 or 2,4. The intermediate cross edge is uniquely
determined, as two possible connectors would violate rainbow C4.
Thus at most two extensions to a P5 and codegree <=2.

More precisely make a graph G_pair whose vertices are unordered pairs
of distinct same-coloured edges, and whose edges join the two pairs
belonging to a P5. Its maximum degree <=2, and its nontrivial
components are subgraphs within one unordered colour pair: the
unique cross connector pins the other colour. For each alternating
path component of length l>=3 in a two-colour union, its consecutive
3-edge windows are the pair vertices with that connector colour;
consecutive such windows give exactly the P5 edges, so this yields
a path graph on l-2 vertices. For a cycle of length l>=6, it is
the cycle graph on l vertices. No identifications across components
or other colour pairs are possible by uniqueness of the connector.
Pairs with no connector are isolated. Selecting a subset E' of edges
avoids P5 precisely when every pair of E' in each same-colour class,
collectively, is an independent set of G_pair. This last condition
is much stronger than selecting arbitrary independent pair vertices:
a chosen edge subset enforces all of its internal same-colour pairs.

**Tradeoff and conditional global dichotomy.** Let g(v;7,4) be the
maximum 3-uniform edges with no four spanning <=7 vertices. Then
g(v;7,4)>= p*m - p^4*P for each p in [0,1]: retain each edge
independently with probability p, then delete at most one retained
edge per surviving bad path. If g<3m/4, necessarily P>m/4.
Set p=(m/(4P))^(1/3) to get
    P >= 27*m^4/(256*g^3).
Thus, conditional on the still-open (7,4) assertion g(v)=o(v^2),
every positive-density rainbow-C4 host with q=O(n) must have
P/m -> infinity, not merely P nonzero. In fact for every fixed L,
the L-core of F (repeatedly remove a vertex of degree <L) contains
all but o(n^2) original edges: if the deleted vertices had Omega(n^2)
size, their inherited path hypergraph is (L-1)-degenerate by the
deletion order, hence has <=(L-1)*|deleted| paths. The alteration
argument would produce Omega(n^2) (7,4)-free triples, contradictory
to that conditional hypothesis. Conversely any positive-density
sequence of rainbow-C4 graphs or edge restrictions with P=O(m)
gives a counterexample to (7,4) along unbounded orders. No conclusion
for all orders without an additional scale argument.

The classification leaves both original open questions unresolved. A bounded degree of the pair graph does not itself ensure consistent selection of original edges.
