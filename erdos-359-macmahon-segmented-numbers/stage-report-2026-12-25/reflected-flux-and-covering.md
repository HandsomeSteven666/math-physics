# Reflected support, spatial flux, and an initial-shift covering target

**Author:** Xiuzhi Yang  
**Status:** AI-assisted mathematical research in progress; both original Erdős #359 limits remain open. The finite birth-support observation is not a theorem. The explicit sufficient condition below is an unproved route to the second limit.

## Reflected support renewal and global distinct-label flux

Both original pointwise growth limits remain OPEN. This section exits the inverse-value W_s mechanism entirely. The independent exact state below admits a global spatial flux of true distinct labels across each fixed threshold, with controlled absorption sites; however fluxes across different thresholds cannot be added without accounting for reuse. Public status check: the Erdős catalogue https://erdosproblems.ai/wiki/problems/integer_sequences/E0359 still describes both limits as open. The recent primary Hegyvári--Pach--Tang preprint, https://arxiv.org/abs/2611.30462 (v1, 23 November 2026), Proposition 4.1 reconstructs an increasing sequence from its multiset of non-singleton interval sums. That method uses multiplicities when removing earlier rows; it is not a reconstruction theorem from support alone and gives no direct proof for actual greedy #359.

### Reflected nonprefix particle dynamics

Let the actual strictly increasing greedily selected a_n have prefix sums P_n, P_0=0. D_n is the set of positive nonempty consecutive sums. A selected a_n is represented only by its singleton: all earlier blocks omit it by mex; any later block including a later term exceeds it; positivity also rules out longer blocks containing a_n. Define the reflected state R_n={P_n-t:t in D_n union {0}}, and prefix set Q_n={P_i:0<=i<=n}. Q_n is contained in R_n, since each reflected prefix comes from a suffix (or 0). Let Z_n=R_n minus Q_n. It is important not to confuse the nonprefix reflected state with unrepresented labels. In real label coordinates t=P_n-x, x in Z_n is a label already represented but NOT a suffix ending n. We have Z_1 empty.

At step n>=2, new suffixes give Q_n in reflected coordinates, and the old reflected state translates by a_n:
R_n=Q_n union (a_n+R_(n-1)).
If a_n+P_i=P_j with 0<=i<=n-1, 0<=j<=n, the actual selected singleton uniqueness forces i=n-1,j=n. Thus
Z_n=(a_n+Q_(n-2)) disjoint-union [(a_n+Z_(n-1)) minus Q_n].
Indeed a_n+Q_(n-1) and a_n+Z_(n-1) disjoint before exclusion, and the former meets Q_n only at P_n. All n-1 particles at a_n+P_i, i<=n-2, are guaranteed genuine births, surviving that step; every old particle translates synchronously by exactly a_n, never colliding with other old particles or with births. An old particle landing on an actual prefix point P_j is absorbed. The actual label t=P_n-x is invariant during movement (because both P_n and x gain the same a_n). Prefix uniqueness ensures no extra cancellation assumptions.

For any 0<z<1, write Q_n(z)=sum_{i<=n}z^{P_i}, Z_n(z)=sum_{x in Z_n}z^x. The exact recurrence is
Z_n(z)=z^{a_n}(Q_(n-2)(z)+Z_(n-1)(z))-J_n(z),
where J_n(z) is sum z^x over translated old particles absorbed on Q_n. In particular 0<=J_n(z)<=z^{a_n}Z_(n-1)(z), and
Q_(n-2)(z)<=z^{-a_n}Z_n(z)<=Q_(n-2)(z)+Z_(n-1)(z).
Minimum Z_n is a_n for n>=2 by explicit births and positivity of old particle positions. Therefore Z_(n-1)(z)<=z^{a_(n-1)}/(1-z) for n>=3. For each fixed z, the normalized error has limit
z^{-a_n} Z_n(z) -> sum_{i>=0}z^{P_i}.
The series converges from P_i>=i(i+1)/2. This also gives a uniform absolute error for varying z when z^{a_(n-1)}/(1-z)->0, relative to Q_(n-2)(z)>=1. It describes fixed reflected-coordinate scale, not the unknown deep internal coverage. For x<a_n+a_(n-1), old particles cannot contribute, so Z_n in that range consists precisely of births a_n+P_i with P_i<a_(n-1). This is an exact local terminal signature, non-singleton shadow rather than global growth.

Actual label t has strictly ordered raw representation endpoints e1<e2<... (finite, since a_j grows and exceeds t eventually). At each e_k it is on Q_(e_k) (its reflected coordinate is its prefix starting point) and absent from Z_(e_k). At the next step, if it was a suffix ending e_k, it is a birth in Z_(e_k+1). Its label remains invariant until new absorption at e_(k+1). Singleton uniqueness implies consecutive equal-sum representations' ending ranks differ at least 2 (if 1, the endpoint displacement is one selected value, equality of first-coordinate displacement represents it differently). Thus every nonfinal birth really survives a nonempty interval of ranks. A selected label a_j has one raw representation at j, then is born at j+1 with x=a_(j+1)+P_(j-1) and never absorbed.

### Global spatial flux with real label de-duplication

For each integer X>=1, track particles only at positions x<=X. Let q=A(X), K(y)=max{i:P_i<=y}. Birth at step n>=2 is at x=a_n+P_i for i<=n-2, so total births inside X are exactly
B(X)=sum_{2<=n<=q}(1+min(n-2,K(X-a_n))).
There is no birth inside X for n>q. An old particle translated to y<=X and hitting a prefix mark P_j is counted as internal absorption M(X); one translated to y>X from old x<=X is counted as exit F(X), even if it hits a prefix mark beyond X at that same step. These categories are disjoint and account for all losses. At n=q+1, a_n>X, hence every remaining particle inside X exits and there is no birth inside X. Later none can return from farther positions because all shifts positive. The initial state is empty, so summing exact bookkeeping gives
B(X)=M(X)+F(X).

A crucial distinction: while B and M count events with multiplicity, **F(X) counts pairwise DISTINCT real labels**. For label t at every step its possible position is P_n-t, strictly increasing over global n even when a particle is dormant on a prefix mark. It can move from <=X to >X at most once. Thus no label can appear in two exit events at the same X, even if repeatedly absorbed and reborn. This is not a generic injectivity assumption for raw sums.

If an internal absorption is at P_j<=X at time n, the old label becomes t=P_n-P_j represented by a suffix ending n. If a_n>P_j, then t>P_(n-1), impossible for an old particle. Hence n<=A(P_j). Also j<=n-2: j=n-1 would be unique selected singleton a_n, impossible for old; j=n would give t=0, never a particle. At fixed site and time there is at most one particle. Consequently
M(X)<=sum_{1<=j<=K(X)} max(0,A(P_j)-j-1),
with no double count. In particular B minus that sum is a global lower bound on distinct-label flux (truncate at zero if negative). Both quantities are explicit in true selected A and P.

When X/2<a_n<=X, every birth at that step inside X must exit at next shift, because a_(n+1)>a_n>X/2. All these births therefore supply distinct real labels across all such steps:
F(X)>=sum_{n>=2:X/2<a_n<=X} [1+min(n-2,K(X-a_n))].
The corresponding t=P_(n-1)-P_i are true contiguous sums; exclude i=n-2 to ensure non-singletons (all other i give length>=2), and hence nonselected. This is a genuine global distinct forbidden label family, not claiming every birth is new in original mex time. Selected exits have exact count #{j>=1:P_(j-1)+a_(j+1)<=X}, by permanent-birth property above.

Although each fixed X has unique exit labels, there is NO monotonicity or injectivity across different X. Example from true prefix: t=29 first occurs at (1,6] (P_6=30,P_1=1), next at (6,8] (P_8=59,P_6=30). It is active at n=7 at x=44-29=15, hits P_6=30 at n=8, and is born again at n=9 at x=75-29=46. Thus it exits threshold X=29 in the movement 15->30, is absorbed at X=30 (and does not exit 30), and exits X=46 at the next movement from its new birth. This counterexample explicitly prevents summing fixed-threshold distinct-label flux as if labels never repeated across scales. In fact actual total F(29)=46 and F(30)=45, so even total flux is nonmonotone.

### Replay and open issue

replay.js generates actual mex through 50000, runs the spatial-particle process for nine thresholds from 29 to 20000, checks every active coordinate equals P_n-t, exact births, distinct old movements, no birth collision, all absorption deadlines and site counts, B=M+F, exact formula for selected exits, forced-exit family and its non-singleton qualification, and checks direct reflected sets through min(q+1,60) at each threshold independently. At X=20000 actual q=5364, B=452422, internal absorptions=6472, F=445950 all unique labels, forced exits156584 (all non-singletons in this finite case), crude site upper212780, selected exits122, peak active sites5984. Thresholds29,30,46 verify the nonmonotone label and total example. These are exact integer identities, not asymptotic evidence.

This independent flux mechanism differs from inverse-value W recovery, and has genuine across-time label de-duplication at a fixed spatial threshold. However no independent upper bound on F(X) sufficiently strong to rule out any sparse growth peak or positive density peak has been proved; flux across different X has genuine reuse. Fixed-z reflected mass asymptotics are not deep interior coverage estimates. Both original limits remain open. Cross-threshold injection would require an additional argument.

## Cross-threshold constraints and a direct covering target

Both original conjectures remain OPEN. A new sufficient covering condition for the second is identified. Numerical support of the stronger birth completeness statement is not a proof. This section treats the independent the reflected-flux lemma reflected particle flux, not the W-cut load.

Notation: a_n actual greedy selected sequence (strict increasing, singleton globally unique), P_i cumulative sums, P_0=0, A(X)=#{a_n<=X}, K(X)=max{i:P_i<=X}, D_n ordinary difference support, true canonical earliest end E(t) and corresponding start prefix I(t). Full mex gives all t<=X represented by A(X). the reflected-flux lemma reflected nonprefix particles have actual births at a_n+P_i, n>=2,0<=i<=n-2, then positions P_m-t for invariant label t; all translated synchronous, absorbed only on prefix P_i. At fixed threshold X, B(X) count births inside, M(X) count internal absorption events, and F(X) unique-label exits from <=X to >X, including those absorbed just outside; exact F=B-M.

### True cross-threshold set transition

Write Fset(X) for the actual labels counted in F(X). Their potential coordinates P_m-t increase strictly with m even when the label is dormant on a prefix point. For integer 1<=X<Y, if t belongs to Fset(X) but not Fset(Y), it has previously been active and crossed X. Consider the unique rank m with P_(m-1)-t<=Y<P_m-t. Because t does not exit Y, it is not active at m-1. Its earlier exit ensures it has already been represented; the only dormant state is an actual raw suffix at m-1, i.e. absorption on some P_i=P_(m-1)-t in (X,Y]. (It crossed X earlier or at that absorption, so this coordinate >X.) Thus t is charged to a genuine absorption event at a site in (X,Y]. Distinct t give distinct events. Therefore
|Fset(X) minus Fset(Y)|<=M(Y)-M(X).
For the other direction, t in Fset(Y) minus Fset(X) must have had a birth in (X,Y] before exiting Y. Indeed if it had never been represented before its coordinate first crossed X, the first birth is already >X. If previously represented but dormant at crossing X, the next birth likewise lands >X; if active it would exit X, contradiction. Since it later exits Y, some such birth was <=Y. Uniquely charge the earliest such birth for each t. Hence
|Fset(Y) minus Fset(X)|<=B(Y)-B(X).
The proof is valid even if the label crosses X before any representation or first birth. Birth and absorption counters are cumulative in spatial threshold, though F is not.

Write b(x)=#{(n,i):n>=2,0<=i<=n-2,a_n+P_i=x}. No birth coordinate can equal any prefix point P_j: equality P_j-P_i=a_n would make (i,j)=(n-1,n) by global singleton uniqueness, impossible with i<=n-2. All internal absorption sites are prefix points. Thus at nonprefix x, Fset(x-1) subset Fset(x) and the difference size is exactly b(x); at prefix point x=P_j, Fset(x) subset Fset(x-1), and number removed is exactly absorptions at that site. This follows from the inequalities and exact F=B-M. In particular total variation of scalar F over integer thresholds is B+M (starting at X=0, empty). This identifies exact cross-threshold additions/losses, not monotone F on the entire axis. The old genuine t=29 example gives F(29)=46, F(30)=45, F(46)=90 and label 29 present/absent/present; the new script independently verifies the transition.

### Global distinct flux lower from symmetric prefix margins

Set q=K(X). Reindex births by prefix start:
B(X)=sum_{i=0}^q [A(X-P_i)-i-1]_+.
the reflected-flux lemma true internal site bound gives M(X)<=sum_{i=0}^q [A(P_i)-i-1]_+.
Since P_i+P_(q-i)<=P_q<=X, B(X)>=sum_i[A(P_(q-i))-i-1]_+. Reversely matching the nondecreasing array A(P_i) against the nondecreasing penalties i+1 maximizes sum of positive parts: for u>=v, c>=d,
(u-d)_+ +(v-c)_+ >=(u-c)_+ +(v-d)_+,
by monotonicity in u of (u-d)_+ -(u-c)_+. This proves
sum_i[A(P_(q-i))-i-1]_+ >=sum_i[A(P_i)-i-1]_+.
Further, if 2i<q, then A(P_(q-i))>=q-i>=i+1, so the extra actual increase A(X-P_i)-A(P_(q-i)) enters B without truncation. For all other i its extra contribution is nonnegative. Consequently the globally distinct-label flux satisfies
F(X)>=sum_{0<=i,2i<q} [A(X-P_i)-A(P_(q-i))]
    >=sum_{0<=i,2i<q} [A(P_(q-i)+i(q-i)+X-P_q)-A(P_(q-i))].
The margin follows from integer strict increasing: P_q-P_i-P_(q-i)=sum_{h=1}^{q-i}(a_(i+h)-a_h)>=i(q-i). This is a true global lower bound assembled from actual selected counts (some selected values can occur in several summands; we did NOT assume those selected sets disjoint, but used event capacity and true exit-label de-duplication). It does not yield an adequately strong independent upper bound; F(X) remains at most |D_(A(X)-1)| by birth labels being suffixes of earlier rows. At X=1000 actual F=6759, lower=1835, margin lower=1031; X=3000 F=32264, lower=8723, margin=4036. No growth exponent claimed.

### Birth support completeness conjectural, sharper direct sufficient condition

Define Bsupport={a_n+P_i:n>=2,0<=i<=n-2}; it is disjoint from P by the proven singleton argument. The computation below finds no x in [1,1200000] outside P union Bsupport. It is NOT a proven infinite covering theorem. In particular a random-like additive coverage phenomenon might account for finite success. Even infinite completeness alone would only give the square-root baseline by counting all available prefix shifts: (K(T)+1)A(T)>=T-K(T), K(T)<=sqrt(2T). It does not prove the original conjectures.

A stronger direct target for the SECOND original limit is as follows. For fixed epsilon>0 let V_epsilon(T) count distinct x<=T with true birth representation x=a_n+P_i, i<=floor(T^epsilon) and i<=n-2. If for every epsilon>0 one can prove V_epsilon(T)>=c_epsilon T for all large T, or even V_epsilon(T)>=T^(1-o(1)) for each fixed epsilon, then
A(T)>=V_epsilon(T)/(1+floor(T^epsilon))=T^(1-epsilon-o(1)),
so A(T)=T^(1-o(1)) and a_n/n^(1+c)->0 for every c>0. The inverse uses A(a_n)=n: for any fixed c>0, apply exponent 1-delta with delta<c/(1+c) to give a_n=o(n^(1+c)) (strict margin). Conversely failure of second entails arbitrarily large T with A(T)<=T^(1-delta) for some delta>0 (if a_n>=c0 n^(1+c) use T=a_n and slightly smaller delta). On such T, the first floor(T^(delta/2)) shifts cover at most (1+T^(delta/2)) A(T)=o(T). Thus a positive fraction of targets from very few true initial prefix shifts would specifically exclude EVERY polynomial sparse peak, without assuming first limit or birth completeness.

Numerically through T=1200000, actual K(T)=893, A(T)=256026, all nonprefix integer values have some allowed birth representation, and among these the maximum of their MINIMUM possible prefix indices i is only 59, attained first at x=311952=P_59+307768, P_59=4184 (all later values checked, no larger min index at this horizon). This is finite evidence ONLY, not a subpolynomial bound. It motivates the stated covering target, which is substantially weaker than full completeness and more directly relevant. No extrapolation.

### Necessary exact transition at a hypothetical birth hole; limitation of local argument

If x is a nonprefix value outside Bsupport, let k=K(x), so P_k<x<P_(k+1), k>=2 (k=1 leaves x=2, a birth). For each i<k, r_i=x-P_i>a_(i+1). If r_i were selected, its index n>=i+2 would give a birth, contradiction. Thus full mex supplies a genuine non-singleton canonical interval (j_i,e_i] for r_i, length>=2. Since P_e-P_j=x-P_i, necessarily j_i!=i (or x=P_e). Further e_i>k iff j_i>i; e_i<=k iff j_i<i. At i=0 one has e_0>k since x>P_k; at i=k-1, r_i=a_k+x-P_k<a_k+a_(k+1) so any non-singleton representation must end<=k (a block of length>=2 ending>=k+1 has sum>=a_k+a_(k+1)). Hence there exists an adjacent right-to-left transition. Write i with e=e_i>k,j=j_i>i, and i+1 with f=e_(i+1)<=k,l=j_(i+1)<i+1. Then j>=i+1>l, e>f, f>l; exact subtraction gives
P_e-P_f = P_j-P_l + a_(i+1).
The lower interval includes the selected a_(i+1). If e-f>=j-l+1, the first j-l terms of the later interval (f,e] strictly exceed corresponding terms of (l,j], because f>l. Its extra next term is indexed f+(j-l)+1>j>=i+1 and exceeds a_(i+1). Contradiction. Therefore e-f<=j-l, equivalently e-j<=f-l. This is a true restriction at any hypothetical birth hole, but not a contradiction: such switches exist in finite singleton-free modified-greedy examples even where every residual in question is covered.

Diagnostic: generate by the same mex rule but forbid one actual selected value permanently. Through 50000, skipping 2 produces only D-hole 2 yet birth holes 2,18. For x18,k4, all r_i,i<k are non-singleton represented; the transition i=1 has y=17 canonical (4,6], and i=2 has y=14 canonical (1,4]. Skipping5 produces only D-hole5 but birth holes6,30; x30 similarly has all tested residuals. Skipping10 produces only D-hole10 but birth holes10,13,54,82,323, with complete non-singleton residual transitions at54,82,323. These are NOT counterexamples to actual greedy #359 or the unproved completeness conjecture: they isolate the need for full history, and show one cannot close by the local necessary transition alone or merely ignore isolated earlier defects. Skipping4/8 also tested. These variants are singleton-free by construction (never select a previously covered value, all later terms exceed any selected earlier value).

### Replay and status

replay.js directly generates exact true mex through 1200000 (no larger computation needed), fills birth support and minimal prefix index for every label, verifies the finite disjoint partition, all record indices, five modified-greedy diagnostics through50000, actual transitions and length inequalities, and full flux exit-set transitions for all X=2..200 plus larger flux lower bounds. All counts are exact integers; no extrapolation. The primary question remains the two original pointwise limits. Small initial-prefix shift coverage at every fixed power cutoff remains an explicit sufficient condition.
