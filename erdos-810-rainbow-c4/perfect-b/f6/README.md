# Reproducing the six-color computation

Install Python 3 and `python-sat==1.9.dev27`. Obtain and compile the independent [DRAT-trim checker](https://github.com/marijnheule/drat-trim) according to its own instructions, and put its executable on PATH. From this directory run `python replay.py`. It enumerates all nine partitions of 12 and ten partitions of 13 into parts at least 3, generates each required DIMACS CNF and DRAT trace with CaDiCaL, checks UNSAT with DRAT-trim, and verifies the cited upper witness directly.

Allow sufficient disk space (several hundred MB of traces) and CPU time; runtime varies. No pregenerated binary traces are included. This is a replay of a finite certificate procedure, not a Lean formalization.
