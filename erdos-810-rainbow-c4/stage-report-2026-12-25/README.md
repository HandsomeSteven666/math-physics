# Erdős Problem 810: Structural obstructions and finite constructions

**Xiuzhi Yang · 25 December 2026**

**The original problem remains open.** This is a partial mathematical research archive, not a proof or disproof of the unrestricted conjecture. The question asks for a fixed positive density of edges for every sufficiently large vertex count, with at most as many colors as vertices and every four-cycle rainbow. All finite tests below are explicitly distinguished from asymptotic theorems.

## Selected structural results

- [Edit rigidity](edit-rigidity/proof.md) gives quantitative obstruction counts for general properly colored rainbow-C4 bipartite graphs.
- [Full product non-amplification](full-product-nonamplification/proof.md) treats exact tensor supports with arbitrary legal recoloring, not arbitrary pruned supports.
- [Permutation-voltage rank](permutation-voltage-rank/proof.md) and [quasirandom connectors](quasirandom-connectors/proof.md) constrain specified classes of constructions.
- [Alternating-path obstruction](alternating-path-obstruction/proof.md) classifies the additional four-triple configurations needed for the Brown–Erdős–Sós (7,4) problem. [Finite voltage lift](finite-voltage-lift/proof.md), [parity criterion](parity-lift-criterion/proof.md), and [forest peeling](forest-peeling/proof.md) give exact finite-lift criteria and boundaries; they do not establish bounded-fibre lifts for every dense graph.
- [Translation-equivariant mappings](translation-equivariant-mappings/proof.md) gives the exact mixed-sum condition and packing inequalities in finite abelian groups. [Fourier concentration](fourier-concentration-obstruction/proof.md) rules out a constant-density support whose Fourier energy is concentrated on boundedly many characters. [Additive energy](additive-energy-obstruction/proof.md) proves a uniform asymptotic vanishing relative energy condition for actual legal mappings in characteristic two using established BSG, PFR, and density Hales–Jewett theorems. The remaining genuinely nonlinear case is open.

## Finite construction certificates

- [Full clone and augmentation](finite-clone-construction/proof.md): 1,536 vertices, 1,536 colors, 141,516 edges, 301,428,034 rainbow four-cycles. Normalized edge count divided by the square of total vertices is approximately 0.0599823; bipartite board fill is 0.2399292. This establishes a finite witness, not a positive uniform asymptotic density.
- [Finite voltage repair](finite-lift-repair/proof.md): 66,324 triples on at most 2,304 vertices in a (7,4)-free hypergraph obtained from a supplied finite rainbow graph. This is a separate finite result, not an unrestricted solution of either problem.
- Translation-equivariant examples through side 512 are supplied with exact direct checks; their observed density is not asserted to persist at larger sizes.

Each section supplies the relevant proof note and, when applicable, source programs, data, and expected outputs. Run the Python verifiers from their section directories (Python 3; use SymPy where imported). For search programs written in C++, compile with a C++17 compiler before running the provided check scripts. Every section has a SHA256SUMS manifest; use `sha256sum -c SHA256SUMS` inside that section. The finite computations are reproducible checks, not substitutes for complete asymptotic arguments. Established external theorems are cited where used.

AI disclosure: OpenAI ChatGPT was used to assist mathematical derivations and verification. The notes have not been formally verified or peer reviewed.
