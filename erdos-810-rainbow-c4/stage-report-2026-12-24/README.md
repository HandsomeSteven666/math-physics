# Erdős Problem 810: Selected partial results, December 2026

**Xiuzhi Yang**

The original question asks whether there is a fixed positive epsilon such that, for every sufficiently large n, an n-vertex graph with at least epsilon n² edges can be edge-colored with at most n colors so that every four-cycle has four distinct colors. **The original question remains open in this work.** The following are selected structural results and construction obstructions, not a complete proof or disproof. They are mathematically distinct from the earlier archive and preserve the original scope.

- `support-rank-rigidity.md`: support-rank/edit lower bounds and independent thinning obstruction.
- `robust-hole-certificates.md`: a small one-sided sketch certifies many missing entries uniformly in each dense rectangle, including under a bounded number of corruptions.
- `tournament-full-matchings.md`: a Gram-eigenvalue multiplicity obstruction for the union of all compatible perfect matchings of looped tournament hosts.
- `signlift-fractional-covers.md`: every full matching of a sign lift respects bit pairs; optimal fractional cover forces Hadamard structure; near-optimal cover forces quasirandomness.
- `quadratic-geometric-constructions.md`: dimension-free additive-energy obstruction for families of spherical matching maps sharing a quadratic relation.
- [Sparse group-product colourings and an obstruction to faithful group representations](group-product-obstruction.md): arbitrary finite or infinite group multiplication models with separately injective vertex labels cannot support positive density and a linear colour palette; universal group presentations must have a specified weighted collapse. This is a qualitative proof using published theorems, not an unrestricted solution.

The five companion Python scripts for the earlier five notes reproduce their exact finite sanity checks. The group-product obstruction is a qualitative mathematical argument, not a computational certificate. Python 3 and SymPy are required. Run from this directory with `python verify_support_rank.py`, `python verify_hole_certificates.py`, `python verify_tournament_matchings.py`, `python verify_signlift_covers.py`, and `python verify_geometric_constructions.py`. The finite tests do not establish the asymptotic statements by themselves. The mathematical reductions leave unrestricted positive-density graphs and arbitrary adversarial constructions open. No claim of peer review or independent validation is made.

AI was used to assist the mathematical derivations and checks.
