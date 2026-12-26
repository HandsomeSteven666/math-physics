# Finite-window linear complexity and simultaneous source reuse

**Author:** Xiuzhi Yang  
**Status:** AI-assisted research draft (GPT; OpenAI), not externally peer reviewed. Neither original pointwise limit of Erdős problem #359 is proved.

Let $a_1=1$, $P_0=0$, $P_n=\sum_{i=1}^n a_i$, $D_n=\{P_j-P_i:0\le i<j\le n\}$, $a_{n+1}=\min(\mathbb N_{>0}\setminus D_n)$, $A(x)=\#\{i:a_i\le x\}$, and $K(x)=\max\{i:P_i\le x\}$. Every positive integer is eventually represented, and each selected integer has only its singleton representation. All sums counting representations with multiplicity are identified as such. The conjectures are $a_n/n\to\infty$ and $a_n/n^{1+c}\to0$ for every $c>0$.

## Part I. Linear recurrence obstruction

Let a_i be the true increasing mex sequence, P_i its cumulative sums including P_0=0. Define b(t)=1 if t is a selected value and zero otherwise, for positive integers t. The true singleton property says b(P_v-P_u)=1 exactly when v=u+1, for v>u. In particular any block of two or more terms has a nonselected total. Full mex also implies every positive integer has a representation.

## 1. Positive-only triangular partial translation matrix
Take integers 1<=L<=U and an actual contiguous rank segment p+1,...,q with a_(p+1)>=L and P_q-P_p<=U; put M=q-p. For p<=j<=i<q,
    b(P_(i+1)-P_j)=1 if i=j, 0 if i>j.
All these arguments lie in the positive value window [L,U]. The lower triangular entries, including the diagonal, are fixed; the upper triangular entries can be arbitrary elements of any field (their arguments may be zero or negative). Every completion of this partial matrix is upper triangular with determinant 1 and rank M. Thus any translation-kernel description that factors into r separated terms on these specified entries must have r>=M. For example, an exponential-polynomial or finite Fourier-mode model with separated translation rank r cannot reproduce this actual local value word exactly if r<M. No assumption about negative-index b is made.

## 2. Any constant-coefficient linear recurrence on a finite window
Suppose the finite word b(L),...,b(U) satisfies a recurrence of order r over any field:
    b(t+r)=sum_{j=0}^{r-1} c_j b(t+j), L<=t<=U-r.
If there is no active equation (r>=U-L+1), r>=M trivially, because all M distinct gap values of the rank segment are in [L,U]. If r=0 then b=0, impossible when M>0.

If all c_j=0, the recurrence forces b(t)=0 for L+r<=t<=U. In case M>r, strict integer increase gives a_(p+r+1)>=L+r while a_(p+r+1)<=P_q-P_p<=U, contradiction. Thus r>=M.

Otherwise let s=min{j:c_j!=0}. Reindex the active equations to obtain the order d=r-s recurrence on the suffix value interval [L+s,U], with nonzero constant coefficient c_s. This suffix has at least d entries. Its initial d entries determine a unique bilateral extension f:Z->field satisfying the new recurrence everywhere, forward via leading coefficient 1 and backward via c_s!=0. By induction f agrees with b on the entire suffix [L+s,U], not necessarily on earlier values or any negative arguments.

In the given rank segment, at most s of the strictly increasing integer gaps lie in [L,L+s-1]. Delete that initial part (at most s ranks), retaining a contiguous segment of M' >= M-s gaps with smallest >=L+s and span <=U. If M<=s, already r>=M. Otherwise M'>0. On its matrix f(P_(i+1)-P_j), all specified lower triangular entries agree with b because their argument lies in [L+s,U]. They are zero below the diagonal and one on it. Unspecified upper entries are whatever bilateral extension supplies. Therefore rank M'. But the column functions z->f(z-P_j) all belong to the d-dimensional solution vector space of the bilateral recurrence (d consecutive values determine any solution); evaluation at z=P_(i+1) gives matrix rank <=d. Hence r-s=d>=M'>=M-s, so r>=M, with no need for invertibility of the original recurrence.

In particular for L=1 and U=X, choose p=0, q=K(X)=max{j:P_j<=X}. The finite linear recurrence order of the selection indicator on [1,X] is at least K(X) over every field, including coefficients depending on X. The same local theorem yields a period restriction: if b is exactly periodic of period d on [L,U] in the finite-window sense, the sum of the first d+1 actual selected values >=L must exceed U (otherwise the contiguous rank segment has length d+1).

A density peak A(T)>=delta*T yields at least floor(delta*T/2) terms in a rank interval with all gap values >=delta*T/2 and total <=T^2, so even the word restricted to [ceil(delta*T/2),T^2] has order at least floor(delta*T/2) (adjusting the lower endpoint by one if necessary). This does not exclude the peak itself.

## 3. Complete mex gives the same obstruction for frozen non-singleton support
For any integer X>=1, let n=A(X) and let g_X(t) be 1 when t is representable by a non-singleton consecutive block entirely within the true first n terms, zero otherwise. For all 1<=t<=X, exact greedy coverage gives
    g_X(t)=1-b(t).
Every t is covered within first n: since a_(n+1)>X, all t below that mex are already covered. Selected values have only the singleton; all others must have non-singleton witnesses. This equality is exact, not a raw multiplicity proxy.

If g_X satisfies a finite recurrence of order r on [1,X], then b satisfies one of order at most r+1: write its monic annihilating polynomial in forward shift as Q(E), so Q(E)g_X=0 where defined. Then (E-1)Q(E)b=0 on [1,X-r-1], because Q(E)(1) is constant and Q(E)g_X vanishes on the corresponding active range. If r+1 is at least the word length it is vacuous and still enough. Section 2 therefore forces r>=K(X)-1. Full coverage also gives X<=A(X)K(X): at most A(X) possible starting ranks and K(X) possible lengths for any actual block of total<=X. Thus the frozen support recurrence order obeys the genuine pointwise bound
    r >= K(X)-1 >= X/A(X)-1.
In a hypothetical near-square sparse valley A(X)<=C sqrt(X), this rules out every o(sqrt(X))-order linear recurrence description of the actual frozen non-singleton support, over arbitrary fields. This is a real nonlocal complete-coverage constraint rather than a local gap estimate.

## 4. Finite computational checks
Replay greedy mex through X=5000, yielding 1506 terms, and check exact full coverage plus b+g_X=1 at every label. In six value windows, construct the actual triangular entries and verify these identities; independently compute and verify minimal finite recurrence orders via Berlekamp–Massey over F2,F3,F5. The replay includes recurrences with zero lowest coefficients (e.g. F2 on [1,1000], order 503, s=2), so we do not assume invertibility. Results are finite only; for [1,2500] the actual K=47 lower bound is far below measured linear complexities 1250–1252. For [100,3000] rank segment length 22 yields lower bound 22; measured orders 1451–1452. The theoretical estimate is not a numerical fit.

Limitation: there is no demonstrated upper bound on the actual selection-word recurrence complexity of the needed scale, and positive density or sparse valleys need not entail a low recurrence order. Hence this excludes simple linear-spectral/periodic finite-word models with small order, not arbitrary full mex, and does not imply either original asymptotic limit. Do not recast this as a growth proof. The one-sided rank argument even allows entirely arbitrary upper triangular completions; it does not rely on extrapolating the true word to negative integers.

## Part II. Simultaneous-window span bound

Let a_i be the true increasing mex sequence, P_i cumulative sums including P_0=0, A(x) selected count, D_p the positive difference support of P_0,...,P_p. Let n be any positive integer, Y=a_(n+1)-1. Every positive integer <=Y is truly represented in D_n. Freeze p<n, b=a_(p+1). Consider any collection of disjoint integer windows inside a mother interval [T,U] subset [1,Y], where W=U-T+1, k=ceil(W/b). We count H genuine labels in their union that are absent from D_p. Each such label has a true late representation (terminal rank e>p); choose one (for instance the earliest). The bounds below hold for any such choices.

## 1. Common source budget; charge actual extra endpoints, not arbitrary pairs

For every starting cumulative rank i, order its chosen hole labels within [T,U]. Each chosen late endpoint is determined by its label and i. Consecutive late cumulative marks are spaced by at least a_(p+2)>b (if there is only one late endpoint the same bound is immediate). Thus each source receives at most k labels in the mother interval. Charge its first label free and every subsequent label as an extra. There are at most n free labels, one per source i in [0,n-1]. This counts all windows jointly.

An extra with actual terminal e has a previous chosen endpoint f<e from the same source, with f>p, so e>=p+2. The label separation is P_e-P_f >= a_e, and the total span of labels is W-1. Consequently a_e<=W-1. In addition the previous hit has value >=T, so P_i<=P_f-T<=P_(e-1)-T, while the extra hit has value <=U so P_i>=P_e-U. The actual source for this extra is constrained to the exact interval
   J_e=[P_e-U,P_(e-1)-T],
of diameter W-1-a_e. For each fixed eligible endpoint e, sources i>=p lie on distinct cumulative marks spaced by >=b; thus at most floor((W-1-a_e)/b)+1=ceil((W-a_e)/b) such late sources can occur there. The early sources i<p are charged at most k-1 each across **all** windows, not independently for each endpoint.

Therefore the total extras obey
    extras <= (k-1)p + sum_{e=p+2}^{A(W-1)} ceil((W-a_e)/b).
If k=1 there are no extras. If k>=2, rewrite the sum by counting the integers j>=0 with a_e<=W-1-jb. Write W=(k-1)b+r with 1<=r<=b. The largest possibly contributing j is k-2, and W-1-(k-2)b=b+r-1>=b=a_(p+1), so every A(W-1-jb)-p-1 is nonnegative. The p terms cancel exactly, giving
    H <= n + sum_{j=0}^{k-2} [A(W-1-jb)-1]
      <= n + (k-1)A(W-1).
An empty sum is zero. If there are no actual eligible extra endpoints then H<=n directly (the theorem still holds). No label is counted multiple times as a hole, and no same source is treated as independent across the windows. The actual J_e corridor can replace the crude ceil bound, and actual free source corridor can also reduce n.

For k=2 there is further exact geometry: any reused source has exactly two possible chosen hits and their endpoints must be adjacent (two late gaps would sum to >2b). Consequently their shift is a selected a_e. The source corridors J_e are pairwise disjoint because the lower end of J_(e+1) minus the upper end of J_e is a_e+a_(e+1)-(W-1)>0. At most one late source per J_e, while every early source is charged at most once globally. This is not an estimate that adds window capacities.

## 2. An unconditional nested cumulative span inequality

Choose any integer W>n, put q=A(W-1)>0, s=floor(W q/(W-n)), p=A(s). If p>=n, then P_p>=P_n>=Y, so the conclusion below holds directly. Otherwise b=a_(p+1)>s implies b>W q/(W-n). Suppose Y>=P_p+W. The entire interval [P_p+1,P_p+W] is absent from D_p because it lies above the old span, but fully covered by D_n. Thus the joint budget must satisfy
    W <= n + (ceil(W/b)-1) q < n + (W/b) q < W,
impossible. Here ceil(z)-1<z for every positive z. If p<n and W>Y the conclusion holds directly too. Therefore
    a_(n+1) <= P_(A(floor(W A(W-1)/(W-n)))) + W,  for every integer W>n.
In particular W=2n gives
    a_(n+1) <= P_(A(2 A(2n-1))) + 2n.
This is a pointwise exact cumulative-span nested bound, not just product count. It is related in scale to the earlier published [nested source bound](../stage-report-2026-12-25/pointwise-and-log-density.md), not an assertion that all such ideas are new. Early dense prefixes can still make the right side large. It does not prove either original limit. Conditional on A(x)=o(x), it gives a_n=o(n^2) again, which was already known, not the requested stronger second limit.

A refined sparse-valley necessary condition follows. Suppose a_(n+1)/n^2 tends along a subsequence to gamma>0. Along a further subsequence F_n(x)=A(nx)/n converges locally uniformly to a nondecreasing 1-Lipschitz F(x) with 0<=F<=1 on (0,infinity): finite scale arguments eventually lie below a_(n+1), and monotonic integer counting gives equicontinuity up to 1/n. Let J(beta)=beta F(beta)-integral_0^beta F(x)dx, the limit of P_(A(floor(beta n)))/n^2 by partial summation. If J(beta)<gamma for beta>0, put p=A(floor(beta n)), b=a_(p+1)>beta n, and W=floor(lambda n) for lambda>1. Then p<n eventually (otherwise J>=gamma), and Y>=P_p+W eventually. The mother interval above D_p is all holes, so the exact stepped surcharge, divided by n and taking limits, implies
    lambda-1 <= sum_{j=0}^{ceil(lambda/beta)-2} F(lambda-j beta).
The index cap is safe even at integral ratios since W/b<lambda/beta; the exact sum can be extended with nonnegative A terms to this cap. If lambda<=beta the empty sum gives a contradiction, as expected for a span already too short. This is a stronger multi-scale source constraint than a single raw n quota, but an early dense F can satisfy it; no forced conflict at arbitrary gamma is known.

## 3. Finite computational checks
True mex through 10000, enumerate 450 actual multi-window configurations over six n values, five frozen cuts, five mother-width multiples, and three disjoint-window selections. For each true hole assign its earliest real late witness, count actual first/free and extra labels; verify each extra terminal's actual two-sided corridor, per-source <=k, each late source-count surcharge, exact stepped bound, and k=2 adjacent-endpoint restriction. 162 configurations have actual source reuse, with 7617 total extras (1434 early-source, 6183 late-source). Of 108 k=2 configurations 33 exhibit reuse. 6762 pointwise span-bound tests for four W choices (skip unavailable thresholds) all pass. Actual n2200,p110,b309,W2472,k8 has 1661 true holes and 428 actual extras, which is compatible with the capacity. At n1500, W3000, the new span bound is much larger than actual a_(n+1); do not interpret finite tests as sharp growth evidence.

Limitation: even exact common-source charging cannot prevent a sufficiently large early dense prefix span. The proof makes no independence assumptions, no late-label-to-source injectivity between distinct windows, and no claim to either original pointwise limit. The missing ingredient is an independent constraint on the early-prefix span and support.

## Part III. A compatible abstract profile (not a greedy counterexample)

The stepped limiting inequality just proved is not sufficient on its own to exclude a positive quadratic subsequential coefficient. Take $0<c\le d\le1$, $c\le1/2$, and $F(x)=\min(cx,d)$, so that $F$ is nondecreasing and 1-Lipschitz. Its cumulative span functional is $J(\beta)=c\beta^2/2$ for $\beta\le d/c$ and $J(\beta)=d^2/(2c)$ afterward. Take $0<\gamma<c^3/2$. Then $J(\beta)<\gamma$ forces $\beta<c$ (since $d/c\ge1$). For $\lambda>1$ and $0<\beta<c$, put $m=\lceil\lambda/\beta\rceil-1$. The right sum of the theorem contains $m$ terms $F(\lambda-j\beta)$, $0\le j\le m-1$. Multiplying by $\beta$, this is at least the integral of $F$ from $\lambda-m\beta$ to $\lambda$, and hence at least $\int_1^\lambda F(x)dx\ge c(\lambda-1)$. Indeed $\lambda-m\beta\le\beta<1$ and $F(x)\ge c$ for $x\ge1$. Division by $\beta$ proves the required inequality. Thus the necessary stepped constraint admits compatible profiles even for arbitrarily small positive $c$ and $\gamma$. This does not realize any such profile by the greedy integer sequence and is not a counterexample to either conjecture.
