# Erdős #359 — stage update (2026-12-28)

**Author:** Xiuzhi Yang  
**Status:** AI-assisted ongoing mathematical research (GPT, OpenAI assisted exploration, proof drafting and finite diagnostics). Not externally peer reviewed or formally verified. The two original limits remain open.

Notation: $a_1=1$, $P_0=0$, $P_n=\sum_{i=1}^n a_i$, and $a_{n+1}$ is the smallest positive integer not in the positive-difference set of $P_0,\ldots,P_n$. Let $A(x)=\#\{i:a_i\le x\}$, $K(x)=\max\{i:P_i\le x\}$, $F(x)=\sum_{a_i\le x}1/a_i$, and $V(x)=\sum_{a_i\le x}a_i$ unless the local section explicitly reuses a symbol. A selected integer has its singleton representation only. Conditional results, avoidance-only constructions, and numerical diagnostics are distinguished from true greedy results. Section numbers are research iteration identifiers; only selected proof sections are reproduced here.

This is a selected, cleaned mathematical supplement to the [December 26 report](../stage-report-2026-12-26/README.md). It includes research developments from the post-R740 interval through R1027, organized by topic. Earlier reports remain intact. This is not an exhaustive raw research transcript and the examples are not proof of the asymptotic conjecture.

**Original question:** $a_n/n\to\infty$ and $a_n/n^{1+c}\to0$ for every $c>0$. **Both remain open.** https://www.erdosproblems.com/359

## Main findings

- True greedy coverage forces harmonic and cumulative source reservoirs and local compensatory density. The logarithmic-exponent profile conditions do not rule out oscillation.
- At hypothetical quadratic spikes, actual integer collision losses and arithmetic source-complexity constraints can be proved, but neither a contradictory global bound nor subpower growth follows.
- Conditional near-saturation forces a structured, increasingly periodic low-source model. Its long-block divisor obstruction proves escape from a constant-population polynomial plateau; arbitrary history need not be near-saturated.
- For sparse starts, the actual historical forbidden mask must have large piecewise-periodic complexity under a plateau hypothesis. Separately, complete coverage and convex-energy bounds force high historical sums outside small residue families at superlinear starts.
- All avoidance-only countermodels are explicitly not counterexamples to the actual greedy sequence. Porubský's known coefficient and other external bounds are not claimed as new results.

## Files

- [chronology and coarsening](chronology-and-coarsening.md)
- [coverage and growth bounds](coverage-and-growth-bounds.md)
- [arithmetic source obstructions](arithmetic-source-obstructions.md)
- [quadratic scaling and collisions](quadratic-scaling-and-collisions.md)
- [dual energy and hole counts](dual-energy-and-hole-counts.md)
- [forward saturation and bursts](forward-saturation-and-bursts.md)
- [historical masks and periodic generation](historical-masks-and-periodic-generation.md)
- [modular leakage and convex anchors](modular-leakage-and-convex-anchors.md)
- [Selected replay](verification/replay.js) and [expected output](verification/expected.json).

Run with Node.js (no dependencies):

```sh
node verification/replay.js > replay-actual.json
cmp replay-actual.json verification/expected.json
```

The finite scripts are diagnostic checks only. Mathematical arguments are stated separately; no independent external review is claimed.
