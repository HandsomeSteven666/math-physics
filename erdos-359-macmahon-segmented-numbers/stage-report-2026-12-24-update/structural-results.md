# MacMahon's segmented numbers: structural results after the earlier stage report

**Author:** Xiuzhi Yang  
**Status:** AI-assisted research in progress, not externally peer reviewed. Neither original pointwise limit is proved.

This is a supplement to the earlier December 24 stage report. It records deterministic partial results and selected failure diagnoses. The companion pointwise-bounds document supplies the separate unconditional nested growth estimate. All computations can be replayed with the supplied Node.js programs; finite tests are not asymptotic evidence.

## 1. Notation and problem status

Let $a_1=1$, $P_0=0$, $P_n=\sum_{j=1}^n a_j$, $D_n=\{P_j-P_i:0\le i<j\le n\}$, and $a_{n+1}=\min(\mathbb N_{>0}\setminus D_n)$, with $A(x)=\#\{j:a_j\le x\}$ and $K(x)=\max\{j:P_j\le x\}$. Positivity and the defining rule imply complete consecutive-sum coverage of positive integers, strict increase, and that every selected value has precisely its singleton representation. The original limits $a_n/n\to\infty$ (equivalently $A(x)=o(x)$) and $a_n/n^{1+c}\to0$ for all $c>0$ remain open. See [Erdős problem 359](https://www.erdosproblems.com/359).

Raw counts below count representations with multiplicity, not distinct covered labels. Fixed-layer sums are strictly increasing with consecutive gap $a_{i+h}-a_i\ge h$; at most one representation of a given label has any fixed length h.

## 2. Whole-band actual early-prefix prediction

For integer $X\ge1$, put $p=A(X)$. Every nonsingleton representation of $X<t\le2X$ ends at rank $j\le p+1$: its penultimate value is $<t/2\le X$. If its length is h, $a_i\ge i$ implies $t\ge hj/2$, so $h\le4X/j$, and also $h\le K(2X)$.

For any $0\le q\le p$, predict the selected labels in $(X,2X]$ by holes of $D_q$. There are no false negatives by unique singleton representation. Every false-positive label has a nonsingleton witness ending after q and no later than p+1. Hence their number is at most
\[
E_q(X)=\sum_{j=q+1}^{p+1}\min(K(2X),\lfloor4X/j\rfloor).
\]
For $q=\lfloor(1-\eta)p\rfloor$, $0<\eta\le1/2$, this is at most $8\eta X+16X/p$. The same bound counts all nonsingleton witnesses with $j\ge(1-\eta)A(t)$, not just distinct labels. A fixed absolute lag $A(t)-j\le H$ has at most $(H+2)K(2X)$ witnesses in the band. For every intermediate $X\le Y\le2X$, the count of predicted holes minus the actual number $A(Y)-p$ is between zero and $E_q(X)$; their cumulative-value difference is between zero and $2X E_q(X)$. This is a comparison to the actual future, not a claim that a separate regeneration from the truncated prefix reproduces the sequence.

For completeness the same endpoint bound proves an unconditional fractional inverse-lag moment. For $0<\theta<1$, weight a nonsingleton representation ending at j of t by
\[
 ((A(t)+1)/(A(t)-j+1))^\theta-1.
\]
Its sum over all such actual representations with $t\le T$ is $O_\theta(T)$. In a dyadic band let $M=p+1$. For $j\le M/2$, the weight is at most $\theta2^{\theta+1}j/M$ by the mean value theorem; multiplying by row count $4X/j$ and summing gives $O_\theta(X)$. For $M/2<j\le p$, use weight $\le (M/(M-j))^\theta$, and sum $8X M^{\theta-1}\sum_{v\le M/2}v^{-\theta}=O_\theta(X)$. The exceptional row p+1 contributes at most $4X(p+2)^\theta/(p+1)=O(X)$. Summing dyadic bands proves the claim. No consequent original growth limit is established.

## 3. Conditional flatness and raw harmonic uniformity

Here, and only where explicitly stated, assume the first limit $A(T)=o(T)$. Then $K(T)=o(\sqrt T)$ by the last-half lower bound on $P_j$.

**Geometric crossing lemma (unconditional).** For increasing positive integer terms, at most $O_\epsilon(T^2/B^2)$ candidate blocks with starting term $a_i\ge B$ and hypothetical product $h a_i\le T$ have terminal/initial ratio $>1+\epsilon$. Assign each such block to the first geometric threshold $x=B(1+\epsilon/2)^m$ strictly above its initial term. It crosses that rank cut, and has length $\le(1+\epsilon/2)T/x$. The number of possible start/end pairs at the cut is at most its length bound squared. Summing the geometric series proves the estimate.

Under the first-limit assumption, for fixed M all actual blocks of sum $\le T$ with $P_{i-1}\le MT$ number at most $(K(MT)+1)K((M+1)T)=o_M(T)$. Others have $a_i>\sqrt{MT}$, so the preceding lemma bounds nonflat blocks by $O_\epsilon(T/M)$. Taking T large then M large proves that for each fixed positive epsilon all but $o(T)$ raw representations are flat. This applies to all witnesses of all but $o(T)$ distinct labels, not only a chosen witness.

Let $R_n(T)$ count raw representations ending by rank n, and
\[
H_n(T)=\sum_{K(T)<i\le n,\ a_i\le T}1/a_i.
\]
Then, still conditional on the first limit, uniformly over arbitrary n,
\[
\frac{|R_n(T)/T-H_n(T)|}{1+H_n(T)}\to0.
\]
For the upper bound, early starts cost $o(T)$, others contribute at most $\lfloor T/a_i\rfloor$. For the lower bound take candidate products $ha_i\le T/(1+\epsilon)$ after rank K(T) up to n. Their count is at least $TH_n/(1+\epsilon)-A(T)$. Remove early cumulative starts at most MT; they contribute at most $(K(MT)+1)\sqrt T=o_M(T)$ candidates since $a_{K(T)+1}>\sqrt T$. Remove nonflat candidates by the crossing lemma, costing $O_\epsilon(T/M)$. Remaining actual sums fit T. Any remaining block crossing the end cut n has length $\le(1+\epsilon)\sqrt{T/M}$, hence at most $O_\epsilon(T/M)$ start/end pairs crossing that cut are removed. This is uniform over n and handles candidates actually ending later than n. Divide by $T(1+H_n)$, take T large then M large then epsilon small.

Moving from T to any fixed positive multiple cT changes $H_n$ by $o(1)$ uniformly: changed lower-cut ranks are $o(\sqrt T)$ with terms $\gg\sqrt T$, and changed upper-value ranks are $o(T)$ with terms $\gg T$. Thus for fixed $0<\alpha<\beta$,
\[
 R_n(\beta T)-R_n(\alpha T)=(\beta-\alpha)T H_n(T)+o(T(1+H_n(T))).
\]
For the full count coverage gives $H(T)\ge1-o(1)$, so raw labels normalized by $TH(T)$ are macroscopically uniform. It is incorrect to infer distinct-label coverage or $H(T)\to1$. In particular Andrews's stronger conjecture is consistent with divergent H. A harmonic-poor prefix with $H_n\le1-\delta$ necessarily leaves at least $(\delta(\beta-\alpha)-o(1))T$ genuine holes in each fixed macro band, but harmonic mass above one alone proves no coverage.

### Integer-floor refinement without the global first limit

At scales satisfying only $K(T)=o(\sqrt T)$ the same nonflat argument works, since $K(cT)=O_c(K(T)+1)$ from increasing $P_n/n$. Use terminal rows instead of starts: for $j>K(U)$, all $\lfloor U/a_j\rfloor$ shorter backward suffixes fit, while a flat block has length at most $\lfloor(1+\epsilon)U/a_j\rfloor$. For any subset of rows J with bounded own harmonic mass, the difference of these floor sums is controlled by splitting at $a_j=U/H_0$ for fixed H0. The low-value part costs at most $\epsilon U H_J+U/H_0$. For the high-value part each added integer threshold ell requires $U/\ell<a_j\le(1+\epsilon)U/\ell$, with $\ell\le2H_0$; total at most $\epsilon U\sum_{\ell\le2H_0}1/\ell+2H_0$. Early endpoints and nonflat blocks cost $o(T)$. Let H0 grow after taking epsilon small and T large. Shifting the lower K cutoff between fixed scales costs $o(T)$ by $O(o(\sqrt T))$ affected ranks with values $\gg\sqrt T$. Thus
\[
R_J((\alpha T,\beta T])=
\sum_{j\in J,j>K(T)}(\lfloor\beta T/a_j\rfloor-\lfloor\alpha T/a_j\rfloor)+o(T)
\]
uniformly over bounded-mass terminal subsets. Here $R_J$ denotes a raw terminal-row count, not $R_n$. Integer phase terms are retained even on a positive-density subsequence.

For high terminal values $a_j\ge uT$ with u>0 fixed, the same floor law holds unconditionally without the K-sparsity condition. Suffixes below the initial threshold $uT/2$ that reach these endpoints are confined to $O_{u,\beta}(1)$ terminal rows just above $A(uT/2)$, since at most $2\beta/u$ final terms exceed $uT/2$. They contribute $O_{u,\beta}(\sqrt T)$ raw exceptions. Other nonflat blocks cost $O_{\epsilon,u,\beta}(1)$ by the geometric lemma, early high end rows contribute $O_{u,\beta}(\sqrt T)$, and the relevant mass is bounded. Thus the floor law for high rows is an unconditional raw profile, not a claim of independent support.

## 4. Exact doubled-cell, birth and hole-death dynamics

The following finite results are unconditional. Let source $J=[b,c]$, $c<3b/2$, old rank $q=A(2c/3)+2$. For successive source ranks r..s beyond q lying in J, let $I=[2a_r,2a_s]$. All representations of length at least three of labels $\le2c$ end by q: later terminal rank would put the final three terms each above $2c/3$. Within $I$, length-two markers are precisely $m_i=a_i+a_{i+1}$, $i=r,\ldots,s-1$, strictly between $2a_i,2a_{i+1}$, separated by at least two. They cannot be selected. Write old hole bit u(t)=1 if $t\notin D_q$, and actual selected bit v(t). Because the old selected terms are below I, full mex gives exact v=u except at old-hole markers, where v=0. Such markers are globally unique length-two representations, first covered by their pair row.

Let H count old holes, S selected terms, F fresh markers in I. Then H=S+F. Total variation along internal adjacent integer edges satisfies
\[
\operatorname{TV}(v)=\operatorname{TV}(u)+2\sum_{m\text{ fresh}}(u(m-1)+u(m+1)-1).
\]
All fresh markers are interior; incident edges of nonadjacent markers do not overlap. Every nonisolated old hole is selected or adjacent to a selected old hole, so there are at most 3S such holes, and at least F−2S isolated fresh markers. A sparse target with substantial F therefore requires actual old support to have many precisely located isolated holes.

If m is such a marker, old witnesses of m−1 and m+1 have distinct lengths at least three (neither neighbor is a pair marker, and a fixed layer of length at least three has gap>2). Same-end old witnesses require start difference two, necessarily the genuine singleton 2, so m=$P_j-2$ and there are only $O(\sqrt{\max I})$ such cases. Same-start cannot yield large labels, and proper nesting would require two disjoint margin blocks of sum one, impossible. Otherwise witness order is the same at both ends and the two ordered margin values differ by exactly two. There is no global one-margin injection: for actual isolated fresh markers 26587 and 85431, old start margin ranks (103,191) have common prefix values (13785,49336), difference 35551, and both other signed margin values are 35553, obtained at distinct end pairs (173,236) and (269,312). These genuine counterexamples rule out extending local margin injection over many scales.

### Birth and retention on general dyadic bands

For aligned bands J and 2J, let N,N' be true selected counts; R the count of selected doubled source values retained in 2J; B=N'−R the number of births. Then $N'\le N+B$. Hence a fixed positive-density target band forces linearly many births at some one of finitely many preceding dyadic steps: choose r with $2^r\ge4/\kappa$ where target count is at least κ times width, start r halvings earlier and telescope.

Every even birth 2v has nonselected half v. Every odd birth 2v+1 has at least one nonselected integer among v,v+1; if both were selected their pair would contradict singleton uniqueness. Choose the floor half if nonselected, otherwise ceil. Discard at most two boundary cases. By full mex each chosen half has a genuine nonsingleton witness ending by $p=A(c/2)+1$. A given half can be charged by at most three births. Define additionally $q'=A(4c/3)+2$, $q''=A(8c/3)+2$. Since $2b>4c/3$, at most two target selected values are at ranks <=q'. After removing these, each birth is missing in both $D_q$ and $D_{q'}$ but its charged nonselected half is already in $D_p$. This is actual old coverage paired with a persistent doubled hole; no doubling closure is assumed.

All nonsingleton labels in 2J are covered by $q'$ (a pair's penultimate value is < or equal to c, longer reps already old at q). Thus advancing q→q' fills precisely the fresh pair holes and at most two actual singleton holes; all remaining holes are genuine selected labels beyond q'. Advancing to q'' fills them as well. This is disappearance from evolving prefix-hole sets, not loss of selected status. An actual reentry example is 100 selected, 200 nonselected, 400 selected, so membership along doubling is not monotone.

A target edge between retained doubled values spans exactly twice a chain of source gaps. For $z>0$ define $G_z(J)$ as sum of inverse z-th powers of internal adjacent selected gaps. Charge each retained-endpoint target edge to its first parent gap (distinct across edges); other edges touch a birth, at most 2B. This proves $G_z(2J)\le2^{-z}G_z(J)+2B$. At least $\max(0,2R-N-1-B)$ actual source edges survive unchanged as doubled target edges: at most $2(N-R)$ parent edges lose endpoints, and a birth can split one remaining parent edge. No bound making B negligible has been obtained.

## 5. Shared old cut and exact fixed-length stages

Fix k≥2, source J=[b,c] with $c/b<(k+1)/k$, and common old cutoff $q=A(kc/(k+1))+k$. Take actual source ranks r..s beyond q in J. Its h-dilation bands hJ, h=1..k, are disjoint. All length>h representations of labels <=hc end by q. Shorter-than-h blocks ending by s cannot reach hb, since $(h-1)c<hb$. Any gap rows between q and r with terminal <b cannot reach hb with length h either. Therefore the only representations reaching hJ while appending source rows r..s have length h. Each is genuinely first-covered there iff missing from the same old $D_q$. Consecutive h-layer markers strictly increase. At least N−h+1 complete source blocks occur for N=s−r+1≥k, plus at most h−1 boundary blocks. Old-covered marker charges are distinct across the disjoint bands, giving $\sum F_h\ge kN-k(k-1)/2-q(q+1)/2$, where F_h counts actual fresh source markers.

For a target I=[L,U] with $U/L<(k+1)/k$, define nested ranks
\[
Q_h=\max_{v=h,\ldots,k}(A(U/(v+1))+v),\quad h=0,\ldots,k.
\]
All reps of length>=h+1 are covered by Q_h. A length-h target representation ending by Q_h has terminal value >=L/h>U/(h+1), so at most k exceptional ranks supply at most k such labels. Remove the union over h=1..k (at most k² labels). For every remaining label, each length-h representation occurs strictly after Q_h and by Q_(h−1) because its terminal rank <=A(U/h)+h−1. Thus the actual first coverage stage is its maximal representation length if <=k; labels with a longer witness were already old. This precisely assigns collisions to the earlier length stage; no sum of different layer cardinalities is asserted to count distinct labels.

Let $Z_h=|hJ\setminus D_s|$ after completing source, h≥2. All selected target labels lie beyond source. A remaining nonsingleton witness has length<=h; if equal h, its later terminal lies in one of at most h−1 boundary rows. Other lengths ell<h, ell≥2, have terminal values in $[hb/\ell,hc/\ell]$ except at most ell−1 rows. Therefore
\[
 Z_h\le |A\cap hJ|+\sum_{\ell=2}^{h-1}|A\cap(hJ/\ell)|+h(h-1)/2.
\]
Different length representations may coincide, so this is only an upper bound. All intermediate bands here are strictly beyond source. A positive residual fraction with a sparse target forces positive density in one of those intermediate bands. Conversely, if all those bands are sparse, $D_s$ must be nearly full on hJ; this branch is not ruled out.

The binary midpoint exclusion does not generalize to other lengths: for triple source gaps $g_i=a_{i+1}-a_i$, the cell $[3a_i,3a_{i+1})$ admits only triple starts i−1 and i, respectively iff $g_i\ge g_{i-1}$ and $g_{i+1}<g_i$. Equality of adjacent gaps gives 3a_i a nonsingleton witness and forbids tripled retention. Actual examples: 45=14+15+16 with 15 selected; 84=16+21+22+25 with 21 selected. Distinct h-layers can overlap (e.g. 3033 has length3, length2 and other earlier representations).

## 6. Shared earlier long-witness budget for all source markers

Continue with the common-cut source of Section 5, tighten targets to $I_h=[ha_r,ha_s]$ of width $W_h$. Write C_h=F_h+S_h for all source-generated length-h markers in I_h, fresh and stale respectively; $Z_h=|I_h\setminus D_s|$. Old holes are exactly fresh markers plus residuals. Every old representation of a label in I_h has length >=h+1 because its terms are below a_r.

Fix h≤K≤2h−2 and any source h-marker m (fresh OR stale) with radius h−1 neighborhood inside I_h. At most two markers are excluded by the endpoints. No noncentral neighbor can be another source h-marker (gaps ≥h); hence any old hole among neighbors is residual. Among 2h−2 neighbors, each fixed old short length ell in [h+1,K] can represent at most two (spacing ≥ell). Therefore if there are R_m residual neighbors, at least $2(2h-K-1)-R_m$ neighbors are old-covered but have NO old representation of length<=K. They are covered within prefix
$p_h=\min(q,A(ha_s/(K+1))+K)$.
Each residual label is charged by at most two marker neighborhoods, and each forced old-long-only label is likewise reused at most twice. Thus at least
\[
[(2h-K-1)(C_h-2)-Z_h]_+
\]
distinct labels in I_h are genuine old-long-only values in D_(p_h). A later short representation is not excluded. The residual cost is one actual label, not destruction of an entire neighborhood, and no freshness fraction is assumed.

Set $K_h=\lceil3h/2\rceil-1$, $K_{\max}=\lceil3k/2\rceil-1$, and $p=\min(q,A(2a_s/3)+K_{\max})$. Then all these labels across h lie in the common D_p. If $N_{ann}$ counts genuine old selected values in $(2a_r/3,a_r)$, a stale h-marker having ANY old witness length<=K_h can be assigned one actual terminal-length pair there (terminal>=h a_r/K_h>2a_r/3, terminal<a_r). Since stale labels across h are distinct, the number of short-stale labels is at most $K_{\max}N_{ann}$. All remaining stale labels lie in D_p as genuinely old-long-only. Stale centers are never within radius h−1 of any other source h-marker, so NONE is charged as a neighbor. Thus the following common earlier-prefix resource is additive:
\[
\sum_{h=2}^k[\lfloor h/2\rfloor(C_h-2)-Z_h]_+
 +(\sum_{h=2}^k S_h-K_{\max}N_{ann})_+
 \le |D_p\cap\bigcup_h I_h|\le p(p+1)/2.
\]
This improves on a separate capacity for each scale and on formulas requiring fresh markers; nevertheless large earlier p or earlier annulus remains possible.

An independent whole-band variant: old cover count is $W_h+1-F_h-Z_h$. The union of short layers h+1..K_h contains at most $B_h=\sum_{\ell=h+1}^{K_h}(\lfloor W_h/\ell\rfloor+1)$ labels by spacing. Thus at least $[W_h+1-F_h-Z_h-B_h]_+$ labels lie in D_p with no short old representations. Under stronger narrowness $c/b<K_{\max}/(K_{\max}-1)$, regular short terminal bands for each length within a fixed target I_h are disjoint; each length has at most ell−1 exceptional rows, so one may also use the per-band short bound $N_{ann}+\sum(\ell-1)$. This latter estimate is PER target band, not a common endpoint count across h. Sum the unduplicated target charges and take the maximum with the neighborhood/stale estimate; these two charging methods must not be added to each other.

For h=3 and K=3 the same neighborhood argument yields a focused alternative. Full source triples give $C_3\ge N-2$, and Section 5 gives $Z_3\le N(3J)+N(1.5J)+3$ (using actual source endpoints here). Hence
\[
 |D_{\min(q,A(3a_s/4)+3)}\cap I_3|\ge [2N-N(3J)-N(1.5J)-11]_+.
\]
When source density is positive, target 3J sparse, and this earlier support count negligible, the actual 1.5J density is at least 4/3 of the source density up to o(1). This is a conditional density amplification, NOT unconditional proof of density zero: earlier support may instead be substantial. A larger k also requires a narrower source and control of all growing boundary terms; no unverified limiting passage in k is claimed.

## 7. Explicit limit diagnoses and current obstacle

**Singleton exclusion alone is insufficient.** There is a deterministic increasing, non-greedy sequence with upper density exactly 1/2, every selected value uniquely a singleton, and the weak rule next value <= previous cumulative span+1. Start with 1. At a prefix with cumulative span P and N terms, put B=P+1 and append all integers in [B,2B−1] except B+nonempty old suffix sums. These N distinct deletions leave N_new=B. No new selected label is an old sum (P<B), or a block with >=2 new terms (sum>=2B); a mixed block with just one new term must be B+old suffix, explicitly deleted. Old singleton uniqueness is preserved. Since N=O(sqrt B), the new span is $(3/2)B²+O(B^{3/2})$, by summing the interval and its deleted terms. End-of-block density tends to 1/2, and gap density to zero; the within-block count bound gives limsup exactly 1/2. Yet at least $(1+o(1))B²$ values in [2B,new span] remain unrepresented by pair count, and the next appended value is new span+1, so these holes are permanent. Full coverage plus singleton uniqueness is precisely equivalent to the genuine greedy mex rule: every t below the next selected must have an earlier representation, and that next selected itself must be absent. The counterexample therefore is NOT an example against the original problem.

**Raw parity capacity does not force zero upper density.** An instructive non-greedy count profile is obtained by averaging the dyadic atomic measures $\sum_{k\in\mathbb Z}s2^{k-1}\delta_{s2^k}$ over $s\in[1,1.1]$ and scaling by $\lambda=2/11$. Binary digits give exactly $\sum_{k:s2^k\le x}s2^{k-1}1_{\lfloor x/(s2^k)\rfloor\text{ odd}}=x/2$. The resulting cumulative G is 1-Lipschitz, and for $x=2^k y$ with $1\le y<2$ equals $2^k(5/11)(y²-79/100)$ if $y\le1.1$, otherwise $2^k(21/110)$. Its upper density is 21/121. Rounding G(n) down creates an actual integer subset with that density and limiting odd-floor count at 2T divided by T equal to 2/11 (truncate at a fixed number of parity intervals, then use their disjoint tail below T/H; integer rounding error is finite per interval). Relative to density the parity count coefficient is 22/21<log3. The model violates singleton uniqueness, e.g. 17+18=35 all selected. It refutes only a proposed raw parity/envelope inference, not the genuine problem.

The remaining obstruction is a truly distinct-label and first-coverage restriction capable of ruling out repeated, separated dense source peaks backed by early prefix support. Neither raw uniformity, the multi-scale finite resource bounds, nor non-greedy model exclusions establish the first or second original limit.

### Reproduction

Run the companion replay-selected.js with Node.js. It contains independent exact generation checks for the numerical pointwise argument, dyadic prediction, conditional flatness candidate bounds, raw floor rows, actual two-stage births, fixed-length filtration, common old budget, remote reuse counterexample, and the deterministic non-greedy diagnoses. Expected outputs are supplied separately. Floating values in those finite tests are diagnostics only; analytic proofs and the explicit rational certificate carry the asymptotic statements. The earlier stage report remains available for foundational definitions and other previously recorded partial results.
