# Signed-permutation trades for perfect B-colorings

Xiuzhi Yang — research working note, December 2026.

**Scope:** This is a partial investigation related to Erdős Problem 810, not a solution of the original problem. ChatGPT assisted the derivations and verification. Not peer reviewed or formally verified.

Let f(d) denote the least side size in the perfect B-coloring problem defined in [f6.md](f6.md). The previous spectral argument gives f(d) ≥ 2d for every even d≥4. The following finite witnesses attain this bound for d=8,12,16.

## Construction lemma (signed permutation trades)
Let H be a d×d sign matrix, and partition its cells into d ordinary permutation matrices with permutations p_c. Assume each signed permutation Q_c supported on p_c satisfies H Q_c^T+Q_c H^T=2I. Equivalently for i≠u the product H[i,p_c(i)] H[u,p_c(u)] H[i,p_c(u)] H[u,p_c(i)] is −1. Construct bipartite vertex sets (i,a), (j,b) with a,b bits, edge iff b=a XOR (H[i,j]<0), color c iff j=p_c(i). Each color is perfect. For two same-color edges in distinct row blocks, both cross edges would require parity product +1, impossible. Same row block and distinct bit edges form a matching in that block, so no cross. Thus all C4 rainbow, side 2d, degree d. When H Hadamard, these Q_c are permutation Hadamard trades: H−2Q_c is Hadamard.

## d=8
Signed octonion left multiplication table, row c lists e_c e_i (i=0..7):
+0 +1 +2 +3 +4 +5 +6 +7
+1 -0 +3 -2 +5 -4 -7 +6
+2 -3 -0 +1 +6 +7 -4 -5
+3 +2 -1 -0 +7 -6 +5 -4
+4 -5 -6 -7 -0 +1 +2 +3
+5 +4 -7 +6 -1 -0 -3 +2
+6 +7 +4 -5 -2 +3 -0 -1
+7 -6 +5 +4 -3 -2 +1 -0
Interpret Q_c[i,j]=sign if e_c e_i=sign e_j; disjoint support partition all cells; exact checks of 4096 scalar entries established Q_c Q_e^T+Q_e Q_c^T=2δ_ce I. Hence H=ΣQ_c sign matrix satisfies construction lemma. Direct verification 128 edges, 672 C4, 0 nonrainbow. Combined with R14 f(8)=16.

## d=12
Use Paley sign H: indices 0..11, H[0,j]=1, H[i,0]=−1 for i>0, H[i,i]=1, otherwise H[i,j]=χ(j−i mod 11), with quadratic residues 1,3,4,5,9. H H^T=12I directly verified. Found 144 admissible permutation trades by exact pairwise backtracking (completeness of enumeration not essential); exact cover produced these 12 permutations:
0 1 2 3 4 5 6 7 8 9 10 11
1 0 3 2 7 9 11 4 10 5 8 6
2 7 0 4 3 8 10 1 5 11 6 9
6 9 4 10 2 11 0 8 7 1 3 5
4 8 11 9 0 6 5 10 1 3 7 2
3 10 8 0 5 4 9 11 2 6 1 7
5 3 9 1 10 0 7 6 11 2 4 8
7 6 10 5 11 3 1 0 9 8 2 4
8 5 7 11 6 1 4 2 0 10 9 3
9 4 6 8 1 7 2 5 3 0 11 10
10 11 5 7 9 2 8 3 6 4 0 1
11 2 1 6 8 10 3 9 4 7 5 0
Independent direct check used all 66 row pairs for each permutation, all 144 cells, and every C4 in resulting graph: 288 edges, 3960 C4, 0 nonrainbow, every color perfect. Hence f(12)=24. This is a short explicit certificate independent of how it was discovered.

## Structural decomposition at n=2d, d even
For perfect B incidence A, P_c color matrix and B_c=A P_c^T, each row has exactly one other vertex with neither cross occupied: row+column off-diagonal counts 2d−2=n−2. Thus M_c symmetric zero-diagonal permutation, B_c+B_c^T=J+I−M_c. Summing yields AA^T=(d/2)J+L_D, D=(1/2)ΣM_c integer nonnegative symmetric offdiag with row sum d/2, L_D=(d/2)I−D. Analogous column D'. Kernels of A^T and A are mean-zero vectors constant on connected components of D,D' respectively. By subtracting projection onto all-ones, A^T 1_C=(|C|/2)1 for each row component C, so sizes even, similarly columns. For v∈ker B_c^T=ker A^T, M_cv=v (M_c edges lie in D), hence (B_c+B_c^T)v=0 and B_cv=0. Equal nullities imply ker B_c=ker B_c^T. Since B_c=A P_c^T, P_c identifies component partitions (include constants); color maps entire row component to one entire column component of same size. Every row/column component pair has edges by A1_E=|E|/2·1, hence all components equal even size t. Each block t×t has degree t/2 and exactly t/2 original colors mapping the component pair, perfect B. Thus t/2=1 or even (published odd lower bound excludes odd ≥3). In t=2 case host is 2-lift K_{d,d}, colors on block pairs a Latin square, H Hadamard from row codegrees d/2 between blocks; sign trade identities exactly encode B. This reduction does not exclude t>2; f12 example shows octonion/group-table limitation not general.

## Group Latin-square obstruction
Assume t=2 and block color c maps x to xc in a finite group G; sign f(x,c) ∈F2. For r≠e, opposite edges of c at rows x,xr require
f(x,c)+f(xr,c)+f(x,rc)+f(xr,r^{-1}c)=1.
U_r right translation x→xr, V_r left translation c→rc commute; L_r=1+U_r+V_r+U_rV_r^{-1}, L_r²=L_{r²}, L_r1=0. If r²≠e contradiction. So elementary abelian exponent 2; let Δ_a^x,Δ_a^c differences along basis. For each nonzero a, Δ_a^xΔ_a^c f=1. For distinct a,b, expansion along a+b yields (Δ_a^xΔ_b^c+Δ_b^xΔ_a^c)f=1 (higher terms sharing direction in x and c vanish by derivative of constant 1). In derivatives of degree≥3 involving distinct directions and at least one x and c derivative, swapping x/c allocation of two directions leaves same value (differentiate pair identity, at least one extra derivative kills 1). For three directions, expand along sum: size-2 pair terms yield 3·1=1, size-3 allocations of types X2/C1 and X1/C2 each 3 equal respectively, so the two shared values sum to 0. For four independent directions, pair contributions 6·1=0, each triple contributes 0 by previous argument, size-4 allocations of each split count 4,6,4 even and cancel; shared directions vanish. Thus 0=1 contradiction for sum of four. Only group orders 1,2,4,8 possible, attained by signed real/complex/quaternion/octonion examples. Non-group Latin square d12 construction shows this is restricted.

## Order 16 construction
Exact f(16)=32. Source Hadamard matrix row bitsets from Brendan McKay's complete catalog https://users.cecs.anu.edu.au/~bdm/data/hadamard/had16.txt fourth matrix (least significant bit is column0, 1→+1, 0→−1):
FFFF FF00 F0F0 F00F CCCC CC33 C3C3 C33C AAAA A995 A659 A566 9A56 9969 96A5 959A
Disjoint permutation partition (0-based):
0 12 6 9 10 3 5 14 15 1 7 8 2 13 11 4
1 13 7 8 11 2 4 15 14 0 6 9 3 12 10 5
2 10 14 5 12 1 9 6 13 3 4 11 0 15 8 7
3 11 15 4 13 0 8 7 12 2 5 10 1 14 9 6
4 14 10 3 6 9 1 12 11 5 2 13 7 8 15 0
5 15 11 2 7 8 0 13 10 4 3 12 6 9 14 1
6 8 0 13 4 15 11 2 9 7 1 14 5 10 12 3
7 9 1 12 5 14 10 3 8 6 0 15 4 11 13 2
8 6 12 1 14 5 3 10 7 9 15 0 11 4 2 13
9 7 13 0 15 4 2 11 6 8 14 1 10 5 3 12
10 2 4 15 0 13 7 8 5 11 12 3 9 6 1 14
11 3 5 14 1 12 6 9 4 10 13 2 8 7 0 15
12 0 8 7 2 11 15 4 3 13 10 5 14 1 6 9
13 1 9 6 3 10 14 5 2 12 11 4 15 0 7 8
14 4 2 11 8 7 13 0 1 15 9 6 12 3 5 10
15 5 3 10 9 6 12 1 0 14 8 7 13 2 4 11
Independently verified H H^T=16I, complete support partition, exact sign-product condition and 512 edges, 13440 C4, 0 nonrainbow; R14 lower gives equality.

### Structural restriction on relative signed-permutation trades
Normalize one trade to identity by column relabeling/sign changes: H=I+S with S real skew and S²=−(d−1)I; another signed monomial Q satisfies SQ^T−QS=2I−Q−Q^T. Same R14 eigenspace proof (now full space, not 1-perp) implies no eigenvalue −1, even multiplicity of each nonreal eigenvalue (d≥8, equality tan²=(d−1) rational algebraic integer impossible), and tan²(theta/2)<d−1. A signed cycle with positive product must have odd length; negative product must have even length to avoid −1. For two distinct cycles lengths l,m and sign products alpha,beta, conjugate Q via diagonal signs so each is shift with wrap sign. Off-diagonal block equation S_ab Q_b^T=Q_a S_ab; iterate t=lcm(l,m) to get S_ab=alpha^(t/l) beta^(t/m) S_ab. ALL entries S_ab are ±1, so signs must agree. Therefore no mix of positive odd cycles and negative even cycles; if all negative, all lengths have same 2-adic valuation. Primitive-root multiplicities and descending cycle lengths yield every nontrivial signed cycle type has even multiplicity: positive odd cycles use primitive l roots; negative even cycles use primitive 2l roots, contribution from other negative cycles with lengths odd multiples of l. Length bound l < π/(2 arctan(1/√(d−1))) for both classes (angle closest to π). Applies to any relative pair of trades and constrains clique covers. This is restricted, not universal #810.

### Rank obstruction for generalized finite abelian lifts
Let block host on d×d blocks with q=p^k bit labels in vector group F_p^k, each block a perfect matching b=a+v_ij, colors a Latin square on blocks. For any one perfect block-color permutation P (j=P(i)), two same-color block edges may have both crosses iff vector
M(i,u)=v_{i,P(i)}+v_{u,P(u)}−v_{i,P(u)}−v_{u,P(i)} equals 0. Indeed eliminate a,b,a',b' in two cross equalities. Thus B requires M(i,u)≠0 for i≠u, M(i,i)=0. Let r_t be ordinary rank over F_p of coordinate voltage matrix V_t; each coordinate M_t has rank ≤2r_t+2 (permuted V_t plus transpose and row/column unary matrices). Entrywise Fermat powers give
J−I=1−∘_{t=1}^k(J−M_t^{∘(p−1)}).
Expand; Hadamard product rank submultiplicative and rank(M_t^{∘(p−1)})≤binom(2r_t+p,p−1) by symmetric monomial factorization. Hence
d−1≤rank(J−I)≤ ∏_{t=1}^k(1+binom(2r_t+p,p−1))−1.
In binary q=2 sharpen directly rank(M_1)=rank(J−I)=d for even d ⇒ r_1≥d/2−1. For fixed q, no family of voltages with all ranks polylog(d), e.g. coordinatewise sums of bounded-size factor voltage matrices (rank O(log d)), even with arbitrary non-group Latin block palettes. This extends specific binary group-table obstruction; not all q lifts.

### Strongly regular graph equivalence and source
For real H Hadamard define R[(i,j),(u,v)]=H_ij H_uv H_iv H_uj. R²=d²I (separate sum over u,v), R1=d1; A=(J−R)/2 is SRG parameters (d²,d(d−1)/2,d(d−2)/4,d(d−2)/4). Rows/cols are cocliques. A clique of size d is necessarily transversal, exactly a trade; a partition of all cells into d Delsarte cliques (spread) is precisely our t=2 extremal construction. Golubyatnikov Dec12 arXiv:2612.20076 https://arxiv.org/html/2612.20076v1 already uses same rectangle-product matrix (Lemma2), constructs recursively SRGs with two orthogonal *clique* spreads but not rectangle-product form for enlarged graph; H_j tensor product in his theorem does not solve our requirement. Cite prior matrix identity. Potential future direction derive non-tensor recursive family or seek literature on spreads in this specific SRG, not assume general SRGs with spreads suffice.

## Reproduction

Run `python verify-witnesses.py` from this directory to check the explicit data in `witnesses.json` directly. The order-16 matrix is credited to the McKay catalogue; the certificate checks the partition in that individual matrix, not catalogue completeness.
