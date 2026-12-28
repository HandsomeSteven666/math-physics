# Reflection towers and constrained endpoint quotients — 28 December 2026

Xiuzhi Yang

**Research status: the unrestricted Erdős problem #810 remains open.** This is a selected supplement to the [26 December report](../stage-report-2026-12-26/README.md). It establishes necessary conditions for proper rainbow-C4 boards and their genuine reflection towers. They neither prove that sufficiently long words must exist in an arbitrary dense board, nor exclude every possible compressed endpoint configuration.

AI disclosure: OpenAI GPT assisted the derivations and finite checks. This manuscript has not been independently peer reviewed or formally verified.

- [Reflection-tower words and capacity bounds](reflection-tower.md)
- [Signed cubes, directed girth and strong components](endpoint-quotients.md)
- `verification/replay.js`: standalone finite diagnostics on three legal matching lifts.
- `verification/expected.json`: exact expected diagnostic result.

Run `node verification/replay.js` from this directory. Finite experiments are separate from the general proofs and do not establish the open conjecture.

Original problem: https://www.erdosproblems.com/810
