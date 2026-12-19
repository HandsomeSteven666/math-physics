# F19: Sharp Wigner–Husimi bound

**Unfinished.** In the two-coherent-state family, the retained bounds cover pure and mixed states supported on a span of two coherent states, at arbitrary amplitude ratio and phase, for separations `D <= 0.20725` or `D >= 0.330` in the calculation's normalization. The interval between them and the original unrestricted one-mode problem are open. This is not F18 (spin Wigner negativity).

[Problem statement](https://openquantumproblems.com/p/F19)

## Replay the latest short-distance extension

Extract the ZIP and run from that directory with Python 3. The exact rational program uses the supplied interval tables and verifies the indicated endpoint and overlap, not the large-separation branch or arbitrary states.

```sh
sha256sum -c SHA256SUMS
python signed_quartic_endpoint_20725_0914.py
```

Expected final line: `PASS endpoint 0.20725 middle normalized loss 0.9970597342091427`.
