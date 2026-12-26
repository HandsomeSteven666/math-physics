# Finite diagnostics
Run node 18+ (or compatible newer Node.js), from this directory:
```sh
for f in *.mjs; do echo "=== $f"; node "$f"; done
```
Compare with expected-output.txt. The programs test finite identities: shadow-distance inequalities, additive-energy count, witness factorial moments, the Hadamard identity, Hall enumeration, blocking and seed witnesses, and alternate reflection paths. They are not exhaustive asymptotic certificates and do not prove the original problem. All eight were replayed independently at preparation.
