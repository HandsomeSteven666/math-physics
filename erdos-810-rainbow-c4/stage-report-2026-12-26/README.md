# Structural results for rainbow-four-cycle graphs (26 December 2026)

Xiuzhi Yang

**Erdős problem 810 remains open.** This dossier is a partial research record, not an unrestricted proof or counterexample. A B-board is an n by n properly edge-colored bipartite matrix with L≤Kn colors and occupied cells whose every four-cycle is rainbow. All asymptotic statements below concern this precise model. An affirmative answer to the original question would supply a positive-density sequence of B-boards by taking a bipartite cut (constant loss) and properizing: each pair of columns can occur together with equal colors in at most one row, since a second common row would violate the rainbow condition. Thus across rows the sum of binomial(k,2) over monochromatic groups of size k is O(n²), and the same holds for columns. Discard groups of size >D in either role (at most O(n²/D) cells), then split each surviving color into at most D proper matchings by bipartite edge coloring. For fixed positive density choose fixed D large enough. Conversely such a sequence gives rainbow graphs of comparable orders and density, with isolated-vertex padding if the color count exceeds the number of vertices. This sequence formulation is enough for the stated vanishing-density obstructions; it does not itself establish the original every-sufficiently-large-order affirmative quantifier.

AI disclosure: OpenAI ChatGPT was used to assist mathematical derivations and verification. The notes have not been formally verified or peer reviewed.

## Files
- [Algebraic reductions and long spines](algebraic-reductions.md)
- [Partial host obstructions and decorated counts](host-obstructions.md)
- [Hole witness and row extension criteria](hole-witnesses.md)
- [Finite diagnostics](verification/README.md)

The earlier stage reports remain available. This report selects mathematically substantive mechanisms; it excludes private working logs and unrelated material.
