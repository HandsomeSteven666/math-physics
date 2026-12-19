# N11: The Werner-state locality threshold

**Unfinished.** This archive gives a one-sided bound, not the exact threshold. The original question asks for the threshold for all local projective measurements on a single pair of qubits. We do not address general POVMs, multiple copies, or postselection.

The final retained arithmetic certificate gives a local visibility of at least `691939895103652504181709 / 10^24`. The reciprocal is an upper bound on the real Grothendieck constant of order three, approximately 1.4452122316927544. It does not establish equality.

[Problem statement](https://openquantumproblems.com/p/N11) · [Baseline: Designolle, Vértesi and Pokutta](https://arxiv.org/abs/2409.03739)

## Replay

Extract the ZIP in an empty directory and run the following from that directory with Python 3. The checker verifies the arithmetic using the included harmonic interval tables as inputs; it does not regenerate those tables.

```sh
sha256sum -c SHA256SUMS
python check_phase_cycle9_0906.py repriced_phase_cycle9_0906.json high4095_mid48_joined_old.json high4095_mid48_joined_private.json _nyquist phase_cycle9_full_low_0906.json phase_cycle9_full_high_0906.json phase_cycle9_full_alias_0906.json
```
