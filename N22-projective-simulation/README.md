# N22: Projective simulation of noisy quantum measurements

**Unfinished.** At visibility `eta = 131/160 = 0.81875`, the retained certificate covers a specified six-outcome ququart family: `u = v = 167/500`, `|k|, |h| <= 0.03`, `|beta| <= 0.068`, using the rational frame in the included replay script. It does not establish the global worst case in dimension three or four or the optimality of the Hesse or flagged Hesse measurement.

[Problem statement](https://openquantumproblems.com/p/N22) · [Baseline: Cobucci et al.](https://arxiv.org/abs/2508.03652)

## Replay

Extract the ZIP, install SymPy, and run from the extraction directory:

```sh
sha256sum -c SHA256SUMS
python ququart_six_broad_beta_68_replay_0918.py q4_beta68_82_0_0918.jsonl .82 .81875 expanded
python ququart_six_broad_beta_68_replay_0918.py q4_beta68_82_49_0918.jsonl .82 .81875 expanded
sh replay-coverage.sh
```

The first two commands recheck the newly added exact face witnesses. The last command checks all 1,519 retained vertices and the combinatorial coverage of the 1,080 continuous cells using the included replay logs. It does not rerun every older witness.
