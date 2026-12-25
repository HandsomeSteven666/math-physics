# MacMahon's segmented numbers: nested growth bounds and logarithmic density

**Author:** Xiuzhi Yang  
**Status:** AI-assisted mathematical research in progress; not peer reviewed. Neither original pointwise limit of Erdős problem #359 has been proved. This supplement records deterministic results beyond the earlier December 24 report. Finite replay is not a substitute for asymptotic proof.

## 1. Notation

Let $a_1=1$, $P_0=0$, $P_n=\sum_{i=1}^n a_i$, $D_n=\{P_j-P_i:0\le i<j\le n\}$, and $a_{n+1}=\min(\mathbb N_{>0}\setminus D_n)$. Put $A(X)=\#\{j:a_j\le X\}$, $K(X)=\max\{i:P_i\le X\}$, $f(X)=a_{\min\{i:P_i\ge X\}}$ for positive $X$. The sequence increases strictly; every positive integer is eventually represented, and every selected integer has only its singleton representation. For an integer $t>0$, let $E(t)$ be its earliest representing endpoint and $I(t)$ the corresponding starting prefix index; $\ell(t)=E(t)-I(t)$. Every label $t\le X$ has $E(t)\le A(X)$. The start at fixed endpoint is unique. All raw counts below count representations with multiplicity.

The original limits, $a_n/n\to\infty$ and $a_n/n^{1+c}\to0$ for every $c>0$, remain open; see [Erdős problem 359](https://www.erdosproblems.com/359).

## 2. Terminal-cell transportation and a nested pointwise upper bound

**Theorem 1.** For all sufficiently large $n$,
$$
a_{n+1}\le 5 A(20n)A(17A(20n)).
$$
This is unconditional and requires no external density bounds. The proof also supplies a genuine shared-endpoint triangular capacity estimate.

Fix $\tau=1/16$ and the terminal cell (I_m=(P_{m-1},P_m]) of length (b=a_m). No row ending before (m) represents a label in this cell. Row (m) covers at most (K(b-1)+1\le\sqrt{2b}+1) labels there. Row (m+r), (r\ge1), requires its starting prefix point to lie in an interval of width (b-1) with left endpoint (P_{m+r}-P_m\ge rb). Consecutive prefix-point gaps in that interval are at least (f(rb)). Since (P_i\le a_i(a_i+1)/2), we have (f(u)\ge\sqrt{2u}-1/2). Thus through row (m+H) the number of distinct covered labels in (I_m) is at most
$$
K(b-1)+1+H+b\sum_{r=1}^H 1/f(rb).
$$
For $H=\lfloor\tau b\rfloor$ this divided by $b$ is at most $\tau+\sqrt{2\tau}+o(1)<1/2$, by the integral bound $\sum_{r\le H}r^{-1/2}\le2\sqrt H$. Hence every sufficiently late cell contains at least $a_m/2$ actual labels with $E(t)>m+\tau a_m$; call them late. The finitely many initial cells cost $O(1)$.

Take $T=P_M$, $p=A(T)$ and $v(e)=\max\{m\le M:m+\tau a_m<e\}$, with zero if empty. Every late label first represented at row $e$ lies below $P_{v(e)}$. The actual common starting prefix window is $[P_e-P_{v(e)},P_e-1]$, so when $v=v(e)>0$ its total capacity over *all* source cells is at most
$$
e-1-K(P_e-P_v-1)\le v-1
$$
because $e>v$ and $P_e-P_v>P_{e-v}$. This is not an assertion that rows serve only one cell. For instance row 9 of the actual sequence first covers 31 in cell 7 and 45 in cell 8, both late. A magnitude-sensitive capacity is $1+(P_v-1)/f(P_e-P_v)$, by the same prefix spacing.

Discard canonical labels of length at most $L\ge0$; their number is at most $Lp$ since end and length determine the actual block. Each remaining label has $E(t)\le q=A(T/(L+1))+L$, because the first of its last $L+1$ terms is at most (T/(L+1)). Consequently
$$
T/2-Lp-O(1)\le\sum_{e\le q}v(e).
$$
Putting $J=v(q)$, exact pair counting gives
$$
\sum_{e\le q}v(e)=\sum_{m=1}^J(q-\lfloor m+\tau a_m\rfloor)
\le qJ-J(J+1)/2-\tau P_J+J.
$$
Also $P_J\ge T-2Lp-O(1)$, since each late label from cells after $J$ was necessarily discarded. These are simultaneous actual span and rank constraints.

Choose $L=\lfloor T/(20p)\rfloor$. Eventually $0.44T\le\sum_{e\le q}v(e)\le q(q+1)/2$, so $q\ge0.935\sqrt T$ for large $T$. Full coverage gives $p(p+1)/2\ge T$; hence $L/q\le0.038$ eventually. With $B=A(20p)$, $q\le B+L\le1.04B$, and $v(e)\le A(16e)$. This proves
$$
0.44T\le\sum_{e\le\lfloor1.04B\rfloor}A(16e),\qquad
T\le2.4B A(17B).
$$
For arbitrary $n$ take $x=a_{n+1}-1$, $M=K(x)$, $T=P_M$. The mex bound $a_{M+1}\le P_M+1$ yields $x\le2T$; also $A(T)\le n$. The claimed pointwise bound follows, allowing for the (+1) at large $n$. If the first conjecture holds, the bound implies $a_{n+1}=o(n^2)$; it does not imply the second conjecture.

For example, if $p=A(X)\le C\sqrt X$ along large integers $X$, take $F(X)=5p A(17p)$. The same bound with $n=\lfloor X/20\rfloor$ shows $A(Y)>X/20$ for every $Y\ge F(X)$. In particular $X<F(X)\le5C^2X$ eventually and there can be no $C'\$-near-square-root counting point $Y$ with $F(X)\le Y\le X^2/(400C'^2)$. This is a true forbidden recovery interval, not a contradiction to arbitrarily distant isolated peaks.

## 3. Strict raw row dissipation

Let $R(X)$ count all consecutive representations of integers at most $X$, and let $\mu(X)=R(X)/X\ge1$ by full coverage.

**Theorem 2.** For positive integers $X\ge4Y\ge4$, $p=A(X)$,
$$
\mu(Y)-\mu(X)\ge
\frac{(R(X)-4p)_+^3}{8X^2p^2}-\frac pY.
$$

For each start $i\le p$, let $S_i(s)$ be its linearly interpolated cumulative block sum as a function of length $s\ge0$, and put $w=S_i^{-1}(X),v=S_i^{-1}(Y)$. Then $w^2\le2X$ and the normalized average $S_i(s)/s$ increases with length, so $v/Y\ge w/X$. Write $a_{i+k}=a_i+k+b_k$ with $b_k\ge0$ nondecreasing. The normalized contribution of $k$ is $(s-1)/2+\{s\}(1-\{s\})/(2s)$, with correction between zero and (1/2), also when $s<1$. The $b_k$ average is nondecreasing. Hence $S_i(w)/w-S_i(v)/v\ge(w-v)/2-1/2$.

If $w\ge4,v\le w/2$, the mean difference is at least $w/8$; multiplication by $(v/Y)(w/X)\ge(w/X)^2$ gives $v/Y-w/X\ge w^3/(8X^2)$. If $v>w/2$, then $v/Y-w/X>w/(2Y)-w/X\ge w/(4Y)\ge w^3/(8X^2)$. For $w<4$ the deficit is still nonnegative. Sum and apply Jensen, using $\sum w\ge R(X)$ and removing at most (4p) from the total length of short rows. At $Y$, each row has count $\lfloor v\rfloor$, including rows not yet born at $Y$, so $\sum v\le R(Y)+p$. These inequalities give the theorem.

## 4. Logarithmic sparsity of near-square-root counting scales

**Theorem 3.** Uniformly for $C\ge1,T\ge3$,
$$
\sum_{x\le T:\,A(x)\le C\sqrt x}\frac1x
\ll 1+\log C+C^2(1+\log\log T).
$$
In particular, $A(x)>\sqrt{x\log x/(\log\log x\,\log\log\log x)}$ on a set of integers of logarithmic density one.

Put $B=(128C^3)^2$. For two actual low points $X,Y\$ with $Y\ge2B,4Y\le X\le Y^2/B$, Theorem 2 applies and $4p\le R(X)/2$, $p/Y\le1/(128C^2)$. Thus
$$
\mu(Y)-\mu(X)\ge\mu(X)^3/(128C^2).
$$
Also $1\le\mu(X)\le\sqrt2C$, each start contributing at most $\sqrt{2X}$ representations. It follows, putting $u=\mu(X),D=128C^2$, that the gain in reciprocal square from $Y$ to $X$ is at least
$$
u^{-2}[1-(1+u^2/D)^{-2}]\ge1/(D+u^2)\ge1/(130C^2).
$$
Every sequence of successive such jumps has at most $130C^2$ edges.

Greedily take the first low integer $x_1\ge\lceil2B\rceil$ and thereafter the first low integer at least $4x_j$, until exceeding $T$. These representatives cover all low integers in the tail by intervals $[x_j,4x_j$), each of bounded harmonic weight. Call an edge giant if $x_{j+1}>x_j^2/B$. On giant edges the positive variable $\log(x_j/B)\ge\log2$ more than doubles, and on others it increases. Thus there are $O(1+\log\log T)$ giant edges with absolute constant. Every run of nongiant edges has at most $130C^2$ edges by the reciprocal-square argument. The initial range contributes $O(1+\log C)$ harmonic weight. This proves the uniform assertion.

For large $T$ choose $C(T)=\sqrt{\log T/(\log\log T\,\log\log\log T)}$, eventually increasing by differentiating its logarithm. The exceptional harmonic measure up to $T$ is $O(\log T/\log\log\log T)=o(\log T)$; finitely many small arguments of iterated logarithms are immaterial. This proves the stated density-one result.

An equivalent useful index-side weaker upper estimate is: on a set of indices of logarithmic density one,
$$
a_k\le4k^2\log\log k\,\log\log\log k/\log k.
$$
Indeed put $g(k)$ equal to the right side. It is eventually increasing and $(\log g)'(k)=(2+o(1))/k$. If $a_k>g(k)$, all integers in ((g(k-1),g(k)]) have (A(x)\le k-1), while the density-one lower threshold for (A(x)) is increasing and asymptotic to \(\sqrt8,k\) at the left endpoint. These disjoint intervals are exceptional and have harmonic mass asymptotic to (2/k) (integer endpoint errors are (O(1/g(k-1))=o(1/k))). Summing them proves the index assertion and an exceptional weight (O(\log N/\log\log\log N)).

The result does not bound every index. Monotonicity of $A$ alone does not force a long cluster of fixed-$C$ low points from a single low point; isolated peaks can be separated far enough to escape this argument.

## 5. Finite verification and limitations

The companion replay selects actual earliest-cover terminal-cell transportation and raw strict-dissipation checks. The terminal replay enumerates genuine labels through 450000. The dissipation replay generates selected values through 1200000 and checks 18 windows through 600000, using integer cross multiplication for each applicable cubic row bound and total inequality. At $X=600000,Y=41929$, actual $p=131946,R(X)=1027968,R(Y)=66664$; the proved lower bound is negative in that finite test. The scale-extraction replay checks nine values of $C$, but none of the tested edges reaches the deliberately conservative asymptotic eligibility cutoff. No finite observation is used to infer the density-one theorem or either original pointwise limit.
