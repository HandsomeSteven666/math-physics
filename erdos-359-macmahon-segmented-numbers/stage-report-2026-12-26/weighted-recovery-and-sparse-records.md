# Weighted excess, recovery ranks and sparse-record corridors

**Author:** Xiuzhi Yang  
**Status:** AI-assisted research draft (GPT; OpenAI), not externally peer reviewed. Neither original pointwise limit of Erdős problem #359 is proved.

Let $a_1=1$, $P_0=0$, $P_n=\sum_{i=1}^n a_i$, $D_n=\{P_j-P_i:0\le i<j\le n\}$, $a_{n+1}=\min(\mathbb N_{>0}\setminus D_n)$, $A(x)=\#\{i:a_i\le x\}$, and $K(x)=\max\{i:P_i\le x\}$. Every positive integer is eventually represented, and each selected integer has only its singleton representation. All sums counting representations with multiplicity are identified as such. The conjectures are $a_n/n\to\infty$ and $a_n/n^{1+c}\to0$ for every $c>0$.

## Part I. Reverse reciprocal estimates

Notation: a is the original greedy increasing positive integer sequence. A(X) counts its terms <=X; H_A(X)=sum_{a<=X}1/a. Let r(t) count all consecutive representations of t; actual full mex implies r(t)>=1 and selected t have r(t)=1. Put e(t)=r(t)-1, E1(X)=sum_{t<=X}e(t)/t, and W(X)=sum_{t<=X}e(t)/[t L(t)], L(t)=log(2t)+4 . Write H_k=sum_{j=1}^k1/j for the ordinary harmonic number. These are distinct notations for sequence reciprocal sum and ordinary harmonic number.

## 1. Direct global inverse inequality

For each fixed length h, consecutive block sums are strictly increasing, so all are distinct within that length. Whenever its last term a_j<=X/h and j>=h, the block sum <=h a_j<=X and its reciprocal >=1/(h a_j). Hence the weighted raw count for that length is at least
 [H_A(X/h)-sum_{j<h}1/a_j]/h
 (if negative, the nonnegative actual sum still satisfies this). Since the sequence consists of distinct positive integers, a_j>=j and sum_{j<h}1/a_j<=1+log h. Also for 1<=h<=X,
 H_A(X)-H_A(X/h)<=sum_{X/h<k<=X}1/k<=log h+h/X.
The last bound is decreasing-integrand comparison with the first possible summand bounded separately. For integer 1<=K<=X, summing all fixed lengths h<=K, the raw reciprocal representation sum through X is at least
 H_K H_A(X)-2 sum_{h<=K}(log h)/h-H_K-K/X.
The count is raw, so all repeated labels are counted with correct multiplicity. By true complete coverage the raw reciprocal sum equals H_floor(X)+E1(X). Subtracting ordinary harmonic mass at most 1+log X, using H_K in [log K,1+log K] and sum_{h<=K}(log h)/h <= .5(log K)^2+1 (separate h=1,2,3 and integrate thereafter), yields
 E1(X) >= H_A(X)log K-(log K)^2-log K-log X-5
 for integer X>=3. Take K=floor(exp(H_A(X)/2)); since H_A(X)<=1+log X, 1<=K<=X for X>=3 (or directly K<=sqrt(eX)<X for X>=3). Then log K lies between H_A(X)/2-log2 and H_A(X)/2. Completing the square gives
 E1(X) >= H_A(X)^2/4-log X-H_A(X)/2-6.                      (1)
In particular H_A(X)^2/4 <= L(X) W(X)+log X+H_A(X)/2+6, a genuine independent upper of reciprocal mass in terms of actual weighted excess, since e(t)>=0 and L(t)<=L(X).

If W(X)=o(log X), (1) gives H_A(X)=o(log X). If W(infinity)<infinity, E1(X)/log X->0 by dominated convergence applied to the convergent series sum e(t)/(t L(t)), using factors 1_{t<=X}L(t)/log X uniformly bounded for X>=3 and tending zero at each fixed t. Then (1) yields H_A(X)<=(2+o(1))sqrt(log X). Positive upper logarithmic density therefore forces W(X) of linear order in log X along some subsequence; it does not follow that ordinary upper density zero, since isolated dense peaks may have small reciprocal mass.

## 2. Stronger exact local reverse budget

Choose integers 2<=U<=V, let M=sum_{U<=a<=V}1/a. This is the reciprocal mass of the actual selected terms in a consecutive source rank interval. For h=1,...,U, consider all length-h blocks entirely contained in that interval. Their labels lie in [U, UV]. For fixed h, the ending terms of such blocks comprise all selected terms in that interval except possibly its first h-1 entries, so their total harmonic weight is at least M/h-(h-1)/(hU). This inequality also holds if there are fewer than h entries and the right side is negative. Sum h<=U: the raw reciprocal mass of these actual blocks is at least H_U M-1. They are a subset of the genuine representations of labels in [U, UV]. The ordinary harmonic sum of labels in [U,UV] is <=log V+1/U. By true complete mex,
 sum_{U<=t<=UV} e(t)/t >= H_U M-log V-2.                  (2)
Define W([U,UV]) as the sum of e(t)/(t L(t)) on just this interval (not its cumulative value). Since L(t)<=L(UV), we obtain the exact independent reverse budget
 H_U M <= log V + 2 + L(UV) W([U,UV]).                     (3)
No assumption on the density in the source band or on earlier weighted surplus. This uses actual raw representations, not a distinct-label claim for different lengths.

Fix b>1 and V=floor(U^b). Along integer U->infinity,
 M <= b+o(1)+(1+b+o(1)) W([U,UV]).
If W is summable globally, its tail W([U,UV]) tends zero uniformly as U grows. Hence every such power annulus has selected reciprocal mass <=b+o(1). Partition the value line into successive power annuli U_j approximately exp(b^j), using integer rounding (overlapping boundary values only enlarge upper estimates). At complete endpoints or any final truncated annulus (V<=U_j^b+O(1)), applying (3) shows
 H_A(X) <= (b/log b+o(1))log log X
 whenever W(infinity)<infinity. In particular take b=e for coefficient e. This is stronger than the global sqrt(log X) bound above and does not require bounded Davis reciprocal surplus. Both original limits remain open.

More generally the corresponding target intervals [U_j,U_j V_j] have bounded overlap for fixed b: in logarithmic coordinates they lie in [s_j,(1+b+o(1))s_j], with s_(j+1)/s_j->b>1. Their overlap multiplicity is at most a constant depending only on b, with finitely many initial intervals harmless. All such target intervals through a final truncated source band ending at X are contained in [1,X^2]. Do not assume a better endpoint exponent for arbitrary X. Summing (3) gives the unconditional bound
 H_A(X) <= O_b(log log X)+O_b(W(X^2)).
If W(X)=o(loglog X), the finite-overlap argument contributes only o(loglog X), yielding the same coefficient b/log b. This inequality does not prove W summable or establish ordinary density convergence. Nor would a reciprocal upper alone exclude isolated ordinary-density peaks. No unproved upper on the surplus is inserted.

## Computational checks

Original true sequence generated through Xmax=120000, n=28691. Verify r(t)>=1 and A disjoint from pair support; exact partition A,S_2,L_3 labelwise. Numeric diagnostic: X=120000, H_A=5.12252986745, E1=3.65508105487, W=.287232727410, max test K=floor(exp(H_A/2))=12; global analytic inequalities checked at 1000,10000,40000,80000,120000. The coarse explicit quadratic lower is negative at these finite sizes; no positive lower claim from those numbers. For six source bands U,V including 40,1600 and 50,2000, enumerate every real consecutive block of lengths<=U fully within band; actual masses exceed H_U M−1 and satisfy (2),(3). At U=40,V=1600, source reciprocal M=1.2844206021, H_U=4.27854303894, actual restricted raw reciprocal=5.12122802763 vs lower4.49544882629; target E1=3.16650713175,W=.25313059751. At U=50,V=2000, corresponding masses M=1.24061733785, raw5.21768193599 vs lower4.58179214926. All endpoint and true partition assertions pass. These floating evaluations are diagnostics; inequalities are proved analytically above.

## Part II. Recovery rank and cross-scale anti-saturation

Let a be the original increasing greedy sequence, P_n its partial sums, A(x) its counting function. For integer x>=2, put p=A(x), m=m(x)=max{n:P_n/n<x}, k=m-p. If p>=2 then m>=p because the mean of the first p distinct terms is <x; in the original list p>=2 for x>=2. Set
 D(x)=x p-P_p=sum_{a_j<=x}(x-a_j),   Delta(x)=D(x)-k(k+1)/2.
D here is a cumulative source-value deficit, not the difference set . The strict defining inequality P_m<x m gives
 sum_{j=1}^k (a_(p+j)-x)<D(x).
Since a_(p+j)>=x+j, we have k(k+1)/2<D(x) and Delta(x)>=0 (indeed positive). Also D(x)<=x A(x), hence
 A(x)<=m(x)<=A(x)+sqrt(2x A(x))<=(1+sqrt2)sqrt(x A(x)).       (1)
The last uses A(x)<=x. No true density limit assumed.

## 1. Direct equivalence of the two original pointwise limits to the recovery kernel

For a=a_i, i>=2, define beta_i=log(a_i/i)/log a_i and eta_i=log(a_i/m(a_i)). From (1)
 .5 log(a_i/i)-log(1+sqrt2) <= eta_i <= log(a_i/i).
Consequently m(a_i)/a_i->0 iff a_i/i->infinity, and log m(a_i)/log a_i->1 iff log i/log a_i->1, which is the original all-positive-power upper limit a_i/i^(1+c)->0 for every c>0 (the lower exponent bound follows from a_i>=i). In particular, a future dense recovery can enlarge m compared to i, but cannot turn polynomial sparsity into exponent one.

Define kappa_i=log(1+log m(a_i)/log a_i). Then
 log2-kappa_i=-log(1-eta_i/(2log a_i)).
Using -log(1-u)>=u for u<1, and kappa_i>=log(2-beta_i) since m>=i, gives
 beta_i/4-O(1/log a_i) <= log2-kappa_i <= -log(1-beta_i/2)<=beta_i.
Thus the original first limit is equivalent to log a_i times (log2-kappa_i) tending to positive infinity; the original second limit is equivalent to kappa_i->log2. Both equivalences are genuine pointwise statements, but no claimed proof of convergence.

## 2. Actual recovery deficit detects missing integers

Write the offsets of the k next selected terms as b_j=a_(p+j)-x, j=1,...,k. They are strictly increasing positive integers and
 sum_(j<=k)(b_j-j)<Delta(x).
For integers 1<=L<=k let M_x(L)=number of nonselected integers in (x,x+L]. Among the first j integer offsets j-M_x(j) are selected, so b_j-j>=M_x(j). Summing the first k gives the exact weighted inequality
 Delta(x)>=sum_{y:1<=y<=k, x+y not selected}(k-y+1)
 >=(k-L+1) M_x(L).                                        (2)
In particular near-saturation Delta(x)=o(k^2) implies the first half of this recovery-value interval is near-full selected, without assuming bounded gaps or a random model.

## 3. True cross-scale anti-saturation

Let h>=2 integer, k'=k(hx), and choose integer L>=1 with L<=k(x), hL<=k'. The selected values in (x,x+L] form a single consecutive rank block. Its h-term consecutive sums, when present, are distinct (strict increase) and lie in (hx,hx+hL]. By actual singleton uniqueness none is selected. Their count is max(0,L-M_x(L)-h+1). Apply (2) on both scales:
 Delta(hx)>=(k'-hL+1) M_hx(hL)
 >=(k'-hL+1) [L-M_x(L)-h+1]_+
 >=(k'-hL+1) [L-Delta(x)/(k-L+1)-h+1]_+.                 (3)
The middle inequality is a real support count, not a raw count with possible multiple same-length labels. This constitutes an independent cross-scale restriction on actual recovery efficiency beyond the scalar kernel. It uses genuine selected-value uniqueness, not an arbitrary monotone envelope.

## 4. Global dyadic packing consequence

Fix H=2^J, J>=1. Say an integer scale x is epsilon-good if Delta(x)<=epsilon*k(x)^2. For small fixed epsilon<=1/(32H) and sufficiently large good x, D(x) lies between k^2/2 and k^2, because D=.5 k(k+1)+Delta and k->infinity on good scales (D(x)>=x-1). For h=2,...,H, D(hx)>=h D(x) by t<=x terms alone. If both x,hx good, k'=k(hx)>=sqrt(h/2) k>=k. Take L=floor(min(k/2,k'/(2h))). When k>=16H^2, L>=k/(4H), Delta(x)/(k-L+1)<=2epsilon k<=k/(16H), h-1<=k/(16H). Therefore bracket in (3) is at least k/(8H) and outside factor at least k'/2. We obtain
 Delta(hx)>=k k'/(16H).
If both good, epsilon k'^2>=k k'/(16H), so k'/k>=1/(16H epsilon), and D(hx)/D(x)>=1/(512 H^2 epsilon^2).

On the actual dyadic orbit x_j=2^j x0, fixed integer x0>=2, count good indices through N. Discard finitely many where k<16H^2. For consecutive good indices with gap d<=J, h=2^d and the preceding bound improves normal log2 growth by at least
 B_(J,epsilon)=2log2(1/epsilon)-9-3J,
positive if epsilon sufficiently small. For all other intervals D grows at least by the scale ratio, and total D(x_N)<=x_N^2. The consecutive good-to-good intervals are disjoint, so if s of those gaps are <=J, multiplying the actual D growth ratios gives D(x_N)>=D(x0)2^N2^(s B), with at most harmless finite prefix omitted. Thus s<=N/B+O_{x0,J,epsilon}(1). The number of remaining long good gaps is <=N/(J+1). Number of good indices differs from total consecutive gaps by at most one. Therefore
 limsup_(N->infinity) #{j<=N: x_j epsilon-good}/N <=1/(J+1)+1/B_(J,epsilon).
Let epsilon decrease to zero at fixed J and then J->infinity. This proves near-saturated recovery scales have vanishing limiting upper dyadic frequency as saturation tolerance approaches zero, on every fixed dyadic orbit. No assertion of ordinary or logarithmic density over all integers is made, and we do not assume actual sparse/dense peaks require this near-saturation. Thus it cannot yet rule out either original limit failure.

## 5. Finite computational checks

Generate original greedy mex through 120000, n=28691. Test all selected starts with full recovered m available: 14419, all verify (1) and coefficient bounds. Largest observed m/sqrt(a*i)=1.39334638242, largest kappa deficit .03289137239. For 1763 integer-scale tests x=20,...,10000 step17 and h=2,3,4, L=floor(min(k/2,k'/(2h)))>=h, verify exact recovery weighted deficit and true consecutive-block forbidden target support. Actual forced short-sum demand positive in 1761 cases; the coarser deficit-only right-hand side of (3) is zero in all these finite cases, explicitly retained. Actual normalized Delta/k^2 on the sampled orbit starting20 ranges from .5 to 1.4577933842, not near-saturated. These diagnostic facts do not prove eventual lack of saturation. The theorem is analytic and tests use exact integer support, with floating calculations only for coefficient comparisons. Both original limits remain open.

## Part III. Sparse records force actual weighted recovery holes

Let a be the original greedy sequence, P_n its cumulative sums, A(y) its counting function. For integer y>=2 put p=A(y), m=max{n:P_n/n<y}, k=m-p, D(y)=yp-P_p=sum_{a<=y}(y-a), Delta(y)=D(y)-k(k+1)/2. These are the preceding recovery quantities. Define unused residual U(y)=ym-P_m>0. Since P_(m+1)>=(m+1)y, U(y)<=a_(m+1)-y. The exact identity is
 Delta(y)=U(y)+ C(y),       C(y)=sum_{j=1}^k (a_(p+j)-y-j).
Thus C(y) is actual weighted missing-label cost, not potential unused capacity. Indeed if B is the true complement of selected values and t ranges over B intersect (y,a_m], then
 C(y)=sum_t [m-A(t)].
Each summand counts actual later selected terms in the recovery rank window. To verify, the j-th recovery offset has exactly a_(p+j)-y-j missing integers before it, and all such pairs (missing label, later selected term) can be counted instead by their missing label. The missing labels have genuine non-singleton representations by complete mex. In particular C(y)<=k M(y), where M(y)=number of nonselected integers in (y,a_m]. No claim of distinct repair endpoints for these holes.

## 1. Record-sparse choice and exact corridor

Suppose the second original limit fails. This implies there is beta<1 with A(X)<=X^beta for arbitrarily large integers X: use the equivalence between all positive-power bounds for a_i and A(X)=X^(1-o(1)), allowing X=a_i-1 and adjusting beta slightly to absorb fixed constants. The usual true quadratic bound ensures beta may be chosen in (1/2,1). Fix beta' with beta<beta'<1. For each such X choose an integer x in [1,X] minimizing A(t)/t^beta' (break ties arbitrarily). Positivity A(t)>=1 gives that x->infinity as X->infinity along these choices, since the record minimum is <=X^(beta-beta')->0. Because x<=X and beta-beta'<0,
 A(x)/x^beta' <= X^(beta-beta') <= x^(beta-beta'),
so p0=A(x)<=x^beta. By the very choice of record, for every integer 1<=y<=x,
 A(y)>=p0 (y/x)^beta'.
Choose any fixed gamma<1 satisfying
 gamma>max(beta,(1+beta)/2,(beta+beta')/(1+beta')).
Such gamma exists. On ALL integer scales y in [ceil(x^gamma),x], A(y)<=p0<=x^beta=o(y) uniformly, and
 D(y)=sum_{u=0}^{y-1}A(u) >= c p0 x^(-beta') y^(1+beta')
by restricting to u in [y/2,y). Here c>0 depends only on beta'; the lower bound is uniform at all sufficiently large y. Consequently
 D(y)/A(y)^2 >= c x^[gamma(1+beta')-beta'-beta] -> infinity
uniformly in the corridor. This derives large mean-prefix deficit relative to current selected rank from an ACTUAL record condition, not from ordinary sparsity at every arbitrary point.

The preceding recovery comparison gives m(y)<=A(y)+sqrt(2y A(y))=O(sqrt(x p0))=o(y) uniformly (the chosen gamma is stronger than necessary for this particular estimate). Also A(y)=o(y). By the previously published [nested pointwise upper bound](../stage-report-2026-12-25/pointwise-and-log-density.md), unconditionally for all sufficiently large rank n,
 a_(n+1)<=5 A(20n) A(17 A(20n)).
This bound is unconditional and uses shared endpoint capacity. For n=m(y) it applies uniformly as x->infinity because y->infinity and m(y)>=A(y)->infinity. Since 20m(y)<=y and 17 A(20m(y))<=17 A(y)<=y eventually, the actual next selected value obeys
 a_(m(y)+1)<=5 A(y)^2.
Thus U(y)<=5 A(y)^2=o(D(y)) uniformly throughout this entire polynomially long corridor, and the actual recovery endpoint a_m<=5A(y)^2 too. This does not mean a_m<=2y, nor does it establish any selected density recovery. In particular the residual cannot masquerade as all of a large Delta in this record corridor.

## 2. Local dyadic packing with record-controlled resource

Let y0=ceil(x^gamma), y_j=2^j y0, j=0,...,N, where N=floor(log2(x/y0)). N->infinity proportionally to log x. Exact lower bound above gives D(y0)>=c p0 x^(-beta') y0^(1+beta'), while D(y_N)<=x p0. Therefore
 D(y_N)/D(y0)<=C(x/y0)^(1+beta')<=C' 2^[(1+beta')N].
This is an actual LOCAL record growth budget, eliminating the additive O(log x0) issue in a generic dyadic orbit estimate.

Say a scale is epsilon-good if Delta(y)<=epsilon k(y)^2. For fixed integer J>=1 and sufficiently small epsilon, the preceding anti-saturation theorem proves that if two such good scales have dyadic separation d in [1,J], then D at the later scale grows by at least 2^(d+B), where B=2log2(1/epsilon)-9-3J>0. This uses only real forbidden consecutive sums, proved above. Its lower-k conditions hold uniformly on good scales here since D(y)>=D(y0)->infinity and good implies D<=k² for large k. Every other scale step grows D at least by its dyadic scale ratio, because D(2y)>=2D(y). For successive good points, the short good-to-good intervals (gap<=J) are disjoint. Multiplying actual ratios over all steps and intervals gives, for their number s,
 D(y_N)/D(y0)>=2^(N+s B),
so s<=beta' N/B+O(1). Long good gaps exceed J and number at most N/(J+1). Hence the number G of epsilon-good scales satisfies
 G/N <=1/(J+1)+beta'/B+o(1).
Given any prescribed small fraction, choose fixed large J then fixed sufficiently small epsilon, before taking x->infinity. Consequently a fixed positive majority, or any fixed fraction below one by such choices, of these record-corridor dyadic scales are not epsilon-good. This is a corridor-specific conclusion, stronger than a theorem only along one fixed dyadic orbit.

At a non-good scale Delta>epsilon k². Uniform U=o(D) and Delta=D-k(k+1)/2 imply k cannot be zero eventually: if k=0 then C=0, Delta=D=U contradiction. Since k>=1, D<=Delta+k²<(1+1/epsilon)Delta. Thus for all these scales
 C(y)=Delta(y)-U(y)>=[epsilon/(2(1+epsilon))] D(y)
eventually. This is a forced actual, rank-weighted missing-label demand, not just a deficit from the average-threshold overshoot. Also
 M(y)>=C(y)/k>=c_epsilon sqrt(D(y))>>A(y),
since k<=sqrt(2D), D/A(y)^2->infinity. The recovery contains an actual number of missing labels much larger than the old selected rank. Full mex must cover each of these genuine holes by earlier non-singleton witnesses; there is no claim that these witnesses are distinct in endpoint or independent across different y.

Neither the true old support capacity nor the current weighted excess bound contradicts this high demand. For example M(y) can be supplied by early deep witnesses, and a_m can be much larger than y. The actual width and weight of the recovery interval cannot simply be replaced by k or y. On this sparse corridor every selected a is >=x^gamma with rank<=p0, so the coefficient exponent deficit beta_i>=1-beta/gamma>0. Yet the total source reciprocal mass on the entire corridor is <=p0/x^gamma=o(1). Thus this particular source's weighted kernel cost alone can vanish even at a polynomially sparse record. This is the precise remaining obstruction to a naive integral-only contradiction.

## 3. Additional exact crossing resource, distinct from the high-deficit implication

For any integer y and 1<=Q<=min(k(y),y-1), freeze the genuine small prefix p0=A(Q), B=P_p0. For each prefix-mark start s with P_s<=B-y-1 (none if B<=y), take the first end j>s with P_j-P_s>y; it exists with j<=p0. By last gap a_j<=Q the label lies in (y,y+Q], and is nonselected because it is a real non-singleton old witness (its sum >y>Q, so length at least two). All starts are distinct actual representations. Number of starts is K(B-y-1)+1 when B>y. Let M_y(Q) be genuine nonselected count of that target window. Then the excess in the prefix p0 restricted to the window is at least
 [K(B-y-1)+1-M_y(Q)]_+.
The proof simply subtracts the maximum number of distinct nonselected labels from the actual crossing representations; no distinctness of labels is assumed. If B>=2y then K(B-y-1) is at least floor((p0-1)/2) by strict increasing gaps, so a sufficiently low M_y(Q) forces substantial old repetitions. If instead B=O(y), then A(Q)=O(sqrt(y)) by the universal cumulative lower bound. Near-saturated recovery with Q comparable sqrt(y A(y)) would therefore either transfer sparsity downward or create a collision resource, subject to a sufficiently small absolute hole count in the latter branch. No assertion that record sparse corridors are near-saturated; part 2 actually excludes prolonged near-saturation. This additional crossing constraint is kept separate.

## 4. Finite replay and limitations

Generate original greedy mex through 120000 (28691 entries). At scales y=100,200,1000,3000,10000,20000 verify the exact strict residual bound, identity C=Delta-U, and sum over genuine nonselected labels weighted by m-A(t). At y=10000, p=2810,m=5565,k=2755,D=14767446,Delta=10971056,U=8825,C=10962231, holes8034; at y=20000, p=5364,m=10575,k=5211,D=55737264,Delta=42157398,U=6786,C=42150612, holes16364. R498's sufficient nested-domain conditions 20m<=y,17A(20m)<=y are FALSE for these finite samples; not used as numerical evidence of asymptotic application. The record check beta=.9,beta'=.95,gamma=.97 through30000 finds 971 records satisfying A(x)<=x^.9. For last record x=25976,p6806, y0=19149, minimum D/(p y^(1+beta')/x^beta')=.5211426882, max actual U/D=.00039994978, finite corridor length insufficient for the asymptotic dyadic theorem. These are diagnostics, not proof of second-limit failure.

Crossing checks at Q=floor(k/2): y=1000 starts57, distinct46, excess11; y=3000 starts159, distinct116, excess43; y=10000 starts461, distinct354, excess107; y=20000 starts831, distinct646, excess185. The simple lower [starts-M]_+ is zero in every test (because actual missing counts are large), explicitly not claimed to certify positive excess there even though repeated labels are verified directly. All assertions pass. The analytic record-corridor implication is the main result; finite replay does not establish existence of infinitely many such records.
