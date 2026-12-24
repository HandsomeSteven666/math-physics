# MacMahon's segmented numbers (Erdős problem 359): partial results and structural bounds

**Author:** Xiuzhi Yang  
**Status:** research in progress; neither of the two original limits has been established.

## 1. Problem and notation

Set $a_1=1$, $P_0=0$, $P_j=\sum_{i=1}^j a_i$, and
$
D_j=\{P_k-P_i:0\le i<k\le j\},\qquad a_{j+1}=\min(\mathbb N\setminus D_j).
$
The two questions are whether $a_j/j\to\infty$ and whether $a_j/j^{1+c}\to0$ for every $c>0$. Define $A(x)=\#\{j:a_j\le x\}$, $K(x)=\max\{j:P_j\le x\}$. The defining mex rule implies $[1,a_{j+1}-1]\subset D_j$; every selected integer has exactly its singleton representation in the entire sequence. In particular $a_j\ge j$ and $a_{j+1}\le j(j+1)/2+1$. The statements below concern the actual greedy sequence unless otherwise specified. They are partial results, not a proof of either original limit.

## 2. Arbitrary-depth inverse-window bound

**Theorem 1.** Fix integers $r\ge0$, $C\ge16\max(1,r)$. For any $m$, define $m_0=m$ and $m_{i+1}=\min(m_i,A(Cm_i))$, for $0\le i<r$. Then
$
a_{m+1}\le\max\{16m+1,\;2P_{A(2A(4m_r))}+2\}.
$

*Proof.* Take $T=a_{m+1}-1$. The first $m$ starting rows of the difference set cover all of $[1,T]$. Remove starting rows above $m_{i+1}$ at step $i$, without truncating the endpoints, which remain at most $m$. A removed row has initial term exceeding $Cm_i$; it contributes at most $T/(Cm_i)$ possible labels, because the length of a block multiplied by its first term does not exceed its sum. Thus each step discards at most $T/C$ labels. With $p=m_r$, at most $rT/C$ labels are lost in total.

If $T<16p$, the first bound suffices. Otherwise partition the upper half of $[1,T]$ into full windows of length $4p$, dropping a final remainder. The full windows have combined length at least $T/4$, so one window is at least three-quarters covered by the retained rows. Let $b$ be the smallest index with $P_b\ge\lfloor T/2\rfloor$. All representations in this window end at an index at least $b$; the labels in a fixed starting row are therefore spaced by at least $a_b$. Moreover a row starting with a term greater than $4p$ can contribute at most one label to the window. The number of represented distinct labels is consequently at most
$
p+A(4p)\frac{4p}{a_b}.
$
It is at least $3p$, giving $a_b\le2A(4p)$ and $\lfloor T/2\rfloor\le P_{A(2A(4p))}$. The claimed bound follows. $\square$

If a growth exponent exists, i.e. $a_m=m^{q+o(1)}$, this theorem already forces $q=1$. Indeed for $q>1$ and each fixed $r,C$, inversion yields $m_r=m^{q^{-r}+o(1)}$; the theorem gives
$
q\le\max\{1,(q+1)/q^{r+2}\},
$
impossible for arbitrarily large fixed $r$. This consequence is consistent with Porubský's earlier subsequence results, and is not a proof that the limiting exponent exists. In particular the iteration may stagnate at earlier dense prefixes.

## 3. Terminal-band holes

**Theorem 2.** For integers $j\ge1$ and $h\ge0$, the number of integers in $(P_{j-1},P_j)$ missing from $D_{j+h}$ is at least
$
a_j-1-\sqrt{2a_j}-h-2\sqrt{a_jh}.
$

*Proof.* Before adding any endpoint beyond $j$, a represented label in this band must be $P_j-P_u$, with $0<P_u<a_j$. There are at most $\sqrt{2a_j}$ such indices, since $P_u\ge u(u+1)/2$.

At a later endpoint $j+l$, a representation of a label in the same band requires $P_u$ to lie in an interval of width less than $a_j$ with lower endpoint at least $l a_j$. Since $P_u\le u a_u\le a_u^2$, the candidate prefix values are spaced by at least $\sqrt{l a_j}$. The endpoint can therefore cover at most $1+\sqrt{a_j/l}$ labels of the band. Summing for $1\le l\le h$ gives at most $h+2\sqrt{a_j h}$; subtract these from the initial number of holes. $\square$

For example, if $h\le a_j/100$ and $a_j$ is large, at least $0.7 a_j$ labels of the band remain uncovered. This is a local-in-value survival estimate; the terminal bands can lie above the complete coverage interval, so it cannot be used as a global density conclusion.

## 4. An exact inverse-prefix target for the second limit

**Theorem 3.** The assertion $a_m/m^{1+c}\to0$ for all $c>0$ is equivalent to
$
\limsup_{m\to\infty}\frac{\log K(a_m/2)}{\log m}\le\tfrac12.
$

*Proof.* The second limit is equivalent to $a_m=m^{1+o(1)}$. In that case $P_j=j^{2+o(1)}$, so inversion gives $K(a_m/2)=m^{1/2+o(1)}$. Conversely put $L_m=K(a_m/2)$ and $p=\limsup\log a_m/\log m\in[1,2]$, which is finite by the elementary mex bound. We have
$
a_m<2P_{L_m+1}\le2(L_m+1)a_{L_m+1}.
$
Under the stated upper bound on the inverse exponent, taking limsup exponents gives $p\le(1+p)/2$. Thus $p=1$. $\square$

The crucial upper bound on $K(a_m/2)$ itself remains unproved.

A pointwise interpretation of this target is available from a splice count. For a genuine representation $t=P_e-P_v$ define
$
w(v,e)=\#\{1\le l\le e-v:P_{v+l}-P_v<a_{e+1}\}.
$
Define $e(t)$ as the sum of $w(v,e)-1$ over all representations of $t$; these are integer counts, not probabilities. If $L_e=K(a_e/2)\ge4$, the labels $t_{e,v}=P_e-P_v$, $0\le v\le\lfloor L_e/2\rfloor$, are mutually distinct and lie in $(P_{e-1},P_e]$. Moreover $w(v,e)\ge L_e-v$, since $P_{L_e}\le a_e/2<a_{e+1}$. Hence
$
\sum_{t\le P_m}e(t)^q\ge\tfrac12 4^{-q}\sum_{e\le m, L_e\ge4}L_e^{q+1}\quad(q>0).
$
Disjoint terminal bands ensure distinct labels even across different $e$. Thus a sufficient moment bound would be $\sum_{t\le P_m}e(t)^q\le m^{(q+3)/2+o(1)}$ for some fixed $q>0$: monotonicity of $L_e$ then yields the inverse exponent in Theorem 3. No such moment upper bound is established.

## 5. Ordered matchings and adjacent-band forests

**Theorem 4.** Fix an origin cutoff $J$, and restrict to genuine representations $P_k-P_j$ with $j\ge J$, in a label band of width $W<a_{J+1}$. Sorting representation pairs by origin strictly sorts their endpoints as well. Their lengths $h=k-j$ are nonincreasing; within a fixed length layer the target labels increase by at least $h$ times the origin-rank increment.

*Proof.* Distinct pairs cannot share either endpoint within the band: the difference of the two target values then contains at least one selected term of size at least $a_{J+1}$. If origins increase but endpoints do not, the later interval is contained in the earlier one, again forcing a target difference of at least $a_{J+1}$. If lengths increase with origin, the later longer block contributes an extra term of at least that size. Finally, same-length blocks compared term by term use the strict integer increase of the $a_i$, giving the claimed spacing. $\square$

Take integer $d\le a_{J+1}$ and pair consecutive bands $[2bd,(2b+1)d-1]$, $[(2b+1)d,(2b+2)d-1]$, for nonnegative integers $b$. For each pair form a bipartite graph of genuine late representations, with separate copies of origin and endpoint ranks and with the two bands as edge colors.

**Theorem 5.** Each such paired-band graph is a disjoint union of paths. A nontrivial path alternates between low-color blocks of fixed length $h$ and high-color blocks of length $h+1$. Across all disjoint paired bands up to a cutoff $X$, if $Q$ is the number of edges and $C$ the total number of connected components, then
$
0\le Q-C\le D(D-1)/2+D K(X),\qquad D=\max(0,A(2d-1)-J).
$

*Proof.* Each color is a matching by Theorem 4. If low edge $(j,k)$ meets a high edge at its origin, the high edge must be $(j,k+1)$, because more than one added term would increase its label by at least $2d$. Likewise if it meets a high edge at its endpoint, the latter is $(j-1,k)$. Alternation through an origin and then an endpoint therefore advances both indices by one between successive low edges; reversing the direction decreases both indices by one. A cycle is impossible. The two lengths and path assertion follow.

An internal vertex is a cross-color contact. The number of such contacts is exactly $Q-C$. An origin contact requires $a_{k+1}<2d$, giving at most $D(D-1)/2$ possible pairs of ranks $(j,k)$. An endpoint contact requires $a_j<2d$ and $J+1\le j\le A(2d-1)$. Its high edge has length at most $K(X)$; hence at most $D K(X)$ such contacts. Every contact occurs in at most one of the disjoint band pairs. $\square$

In particular at any cutoff $X$, with $d=o(\sqrt X)$ and $J=A(d-1)$, the count of contacts is $o(X)$. There are at most $J K(X)=o(X)$ earlier-origin representations. Complete mex covers all labels; deleting earlier-origin edges and at most one fewer edge than the size of every path, and omitting the final incomplete paired band, leaves matchings that still cover $X-o(X)$ distinct labels in total. This is a simultaneous local matching statement, not an injection across different label bands. It does not imply a contradiction with any positive-density assumption.

## 6. Computational checks and limitations

The standalone JavaScript files in this package generate the true sequence through 500,000 by marking new consecutive sums after each greedy choice. In each case the first 110,808 selected integers are generated. Run with Node.js; the expected JSON files provide exact outputs for comparison. The code checks finite instances of the above statements, not asymptotic hypotheses.

- `verify-bounds.js`: inverse-window inequality and terminal-band hole lower bounds.
- `verify-spikes.js`: distinct terminal labels and moment lower bounds from Section 4.
- `verify-forests.js`: all real representations in complete paired bands, alternating-path structure and aggregate contact budgets.

For example, at cutoff 500,000, $K(X)=587$ and $P_{587}=498939$. The terminal spike replay certifies 5,871 mutually distinct labels. At origin cutoff $J=1000$ and $d=3166$, the paired-band replay finds 549,344 genuine representation edges and 502,342 connected components, with 22,152 origin and 24,850 endpoint contacts. Every checked assertion passes.

These proofs and finite verifications leave both original limits open. In particular, neither a subsequential growth estimate, a uniform terminal-band survival bound, nor the matching structure establishes the missing pointwise inverse upper bound. The existence of a limiting growth exponent is also not established.

## References and attribution

- [Erdős Problem 359](https://www.erdosproblems.com/359), original problem and bibliographic context.
- G. E. Andrews, “Mac Mahon's Prime Numbers of Measurement,” *American Mathematical Monthly* 82 (1975), 922–923.
- Š. Porubský, “On MacMahon's segmented numbers and related sequences,” *Nieuw Arch. Wisk.* (3) 25 (1977), 403–408. The historical subsequence and counting estimates are prior results.
- [Davis, MacMahon–Andrews research notes](https://itsdavis.com/solved-conjectures/docs/macmahon-andrews-research/), partial results including exact dyadic hole recurrences and local density witnesses. No claim is made here to originate these recurrence results.
- [Erdős Problem 839](https://www.erdosproblems.com/839), related non-greedy consecutive-sum avoidance problem; distinct from the exact greedy sequence studied here.

**AI assistance and review:** The mathematical exploration and computational checks were assisted by OpenAI language models. These partial results have not been independently peer-reviewed or formally verified in a proof assistant.
