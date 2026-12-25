# Erdős #359 — stage update (2026-12-25)

**Author:** Xiuzhi Yang  
**Status:** AI-assisted research draft; not externally peer reviewed. Both original pointwise conjectures remain open.

This supplement follows the earlier December 24 update and records independently reproducible partial results, not a claimed solution.

- `pointwise-and-log-density.md`: stronger unconditional nested bound and logarithmic-density-one growth estimate.
- `canonical-cut-load-and-recovery.md`: exact inverse cut-load equivalences, actual canonical repair and reverse transport, later log-linear recovery mass and the divergent-budget obstruction.
- `reflected-flux-and-covering.md`: exact reflected support flux, cross-threshold constraints, conditional initial-shift covering criterion and explicitly finite birth-support observation.
- `replay-selected.js`: standalone Node.js replay of nine selected finite certificates; no external dependencies.
- `replay-expected.json`: exact output of the replay.

Verification:

```sh
node replay-selected.js > replay-actual.json
cmp replay-actual.json replay-expected.json
```

The mathematical proofs state all hypotheses. Finite computations do not establish either original asymptotic limit, nor the conjectural complete birth-support covering.

Original problem: https://www.erdosproblems.com/359
