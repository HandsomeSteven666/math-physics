# Erdős #359 — stage update (2026-12-26)

**Author:** Xiuzhi Yang  
**Status:** AI-assisted mathematical research in progress; GPT (OpenAI) assisted the exploration, proof drafting and finite checks. Not externally peer reviewed. Both original pointwise conjectures remain open.

This is a selected mathematical supplement to the [December 25 report](../stage-report-2026-12-25/README.md). It contains proof statements and limitations, not a claim of a complete solution.

- `weighted-recovery-and-sparse-records.md`: reverse reciprocal estimates, mean-prefix recovery ranks, actual cross-scale anti-saturation and sparse-record hole demand.
- `finite-word-and-span.md`: finite-word linear-complexity lower bound, unconditional nested cumulative-span bound and a compatible abstract profile showing a limitation of the scalar condition.
- `alignment-geometry.md`: old-prefix set-pair graph, active alignment degree versus repeated old margins, and a global integer rectangle curvature budget.
- `replay-selected.js` and `replay-expected.json`: eight standalone finite diagnostic cases regenerated from the original greedy sequence, including the explicitly finite old-margin clique and overlap checks. None proves an asymptotic conjecture.

Run with a current Node.js installation (no package dependencies):

```sh
node replay-selected.js > replay-actual.json
cmp replay-actual.json replay-expected.json
sha256sum -c SHA256SUMS
```

Original problem: https://www.erdosproblems.com/359
