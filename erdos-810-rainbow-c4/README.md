# Erdős Problem 810 — rainbow four-cycles

**Xiuzhi Yang · incomplete research archive · December 2026**

**Status: the original Erdős Problem 810 remains open.** This directory records restricted theorems, finite constructions, and computational exclusions. The general question is not solved here.

## Exact question
Does there exist an absolute constant ε > 0 such that for every sufficiently large integer n there exists a simple n-vertex graph with at least εn² edges, at most n edge colors, and every four-cycle (whether induced or not) has four distinct edge colors? The original question is [Erdős Problem 810](https://www.erdosproblems.com/810); see also the [formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/810.lean). The negative answer would imply the Brown–Erdős–Sós (7,4) conjecture, so a general negative result is substantially stronger than any of the restricted results here.

## Research notes and reproducibility
- [30 December research increment](stage-report-2026-12-30/README.md): selected proofs and diagnostics spanning source relations, legal lifts, spectral and entropy restrictions, finite-field geometry and related boundaries. All remain partial; the original problem is open.
- [Perfect B-colorings, even degrees and the six-color endpoint](perfect-b/f6.md): spectral proof of f(d) ≥ 2d for even d ≥ 4; computational argument and reproducible SAT generators for f(6)=14. The upper witness is from the cited paper; nineteen finite cases were previously checked by DRAT-trim. Large proof traces are not included in this text/source snapshot; rerun the generators and an independent checker.
- [Signed-permutation constructions](perfect-b/hadamard.md): explicit witnesses for f(8)=16, f(12)=24 and f(16)=32, and structural restrictions.
- [Odd extremal degree and Hamilton-cycle obstruction](perfect-b/hamilton.md): excludes the single Hamilton missing-cycle branch for prime-power side sizes >7; not all odd-degree cases.
- [Ternary translation lifts](perfect-b/ternary.md): finite phase-Gram exclusion at side size 21; not all possible regular bipartite graphs.
- [VC dimension and interval complexity](structured-hosts/vc.md), [Further restricted host classes](structured-hosts/intervals.md): quantitative and sharp asymptotic results within specified classes only.
- [Random fooling matchings](related/random-matching.md): a separate research draft about random Bernoulli matrices. The more delicate limiting-distribution arguments require independent review.
- [Research overview and boundaries](overview.md): selected additional reductions and known limitations.

Proof arguments are supplied as working drafts. Mathematical claims have not undergone independent peer or formal verification; exact computational checks of a stated finite set of cases do not establish the unrestricted problem. The finite result f(6)=14 is a computational claim with replay instructions, and the short explicit constructions are directly checkable. These notes do not claim publication priority.

AI disclosure: ChatGPT assisted the derivations and verification. Not peer reviewed or formally verified.

## References
- A. Gyárfás, G. N. Sárközy, and M. Wagner, “Perfect proper edge colorings of regular bipartite graphs with rainbow C4-s,” *Discrete Mathematics* 349 (2026), 115005. [doi:10.1016/j.disc.2026.115005](https://doi.org/10.1016/j.disc.2026.115005).
- J. Solymosi, [arXiv:1309.0133](https://arxiv.org/abs/1309.0133), ordinary multiplication setting.
- Davis, [typical Latin-square analysis of #810](https://itsdavis.com/solved-conjectures/results/erdos-810-typical-latin/), and [related submitted partial work](https://github.com/1337isnot1337/solved-conjectures/issues/879). These are not unrestricted solutions.
- D. Haussler, sphere packing numbers for subsets of the Boolean n-cube, JCTA 69 (1995), [doi:10.1016/0097-3165(95)90052-7](https://doi.org/10.1016/0097-3165(95)90052-7).
- B. D. McKay, [Hadamard matrix catalogue](https://users.cecs.anu.edu.au/~bdm/data/hadamard.html), source of the order-16 sign matrix.
