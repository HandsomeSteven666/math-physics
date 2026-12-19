# N18: One-bit simulation of pure two-qubit correlations

**Unfinished.** The retained one-bit construction covers larger Schmidt probability `p >= 0.6104765625` for arbitrary binary local projective measurements. It reproduces all four joint probabilities with shared randomness and one bit from Alice to Bob. It does not settle the intermediate weights below the cutoff. Failure to validate a candidate in a lower interval is not an impossibility proof.

[Problem statement](https://openquantumproblems.com/p/N18) · [Baseline: Renner and Quintino](https://arxiv.org/abs/2207.12457)

## Replay the newly certified boundary slab

Extract the ZIP and run from that directory with Python 3 and NumPy. Here `c = 2p - 1`; the numbers following the grid dimensions are the interval endpoints and anchor parameter.

```sh
sha256sum -c SHA256SUMS
OPENBLAS_NUM_THREADS=1 HALL_DIRECTED=1 python hall_adaptive_corner_replay_0525.py 10000 1830 190 .220953125 .221 .253801 3.6 0 .014 0 0 0
```

Expect a strictly negative adjusted residual (the retained log gives approximately −3.87 × 10⁻¹¹). This replay checks the last added slab, not the entire chain or the original conjecture.
