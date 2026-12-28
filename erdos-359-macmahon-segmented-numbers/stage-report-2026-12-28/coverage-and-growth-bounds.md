# coverage and growth bounds

**Author:** Xiuzhi Yang  
**Status:** AI-assisted ongoing mathematical research (GPT, OpenAI assisted exploration, proof drafting and finite diagnostics). Not externally peer reviewed or formally verified. The two original limits remain open.

Notation: $a_1=1$, $P_0=0$, $P_n=\sum_{i=1}^n a_i$, and $a_{n+1}$ is the smallest positive integer not in the positive-difference set of $P_0,\ldots,P_n$. Let $A(x)=\#\{i:a_i\le x\}$, $K(x)=\max\{i:P_i\le x\}$, $F(x)=\sum_{a_i\le x}1/a_i$, and $V(x)=\sum_{a_i\le x}a_i$ unless the local section explicitly reuses a symbol. A selected integer has its singleton representation only. Conditional results, avoidance-only constructions, and numerical diagnostics are distinguished from true greedy results. Section numbers are research iteration identifiers; only selected proof sections are reproduced here.

## R958 — true global greedy partition, harmonic mass recovery and bounded polynomial-sparsity excursions

This round genuinely uses the full mex coverage property, unlike R951–R957. No reliance on density-limit exchange, transport injectivity, or covariance cancellation. Let A(x)=# selected positive integers≤x in the actual greedy sequence. Every integer t≤X has a representation as a nonempty consecutive selected block (singleton if itself selected); all members then ≤X. This is exact, since any skipped t was already expressible at its own scan time, and later terms cannot enter a sum equal to it.

### 1. Exact three-part count across an arbitrary cutoff
Fix integers 1≤T<X, n=A(T), m=A(X)−n, and list old selected elements a_1,...,a_n. Write s_i=Σ_{k=i}^n a_k, i=1,...,n (old suffix sums). Partition every consecutive selected block with sum≤X into:
- Old only: at most n(n+1)/2 candidates including singleton, and distinct targets also at most S_n or X. Write O=min(n(n+1)/2,S_n,X).
- Crossing cutoff: joins exactly one old suffix of sum s_i to a nonempty prefix of the new list; every new term≥T+1, so number for each i at most max(0,min(m,floor((X−s_i)/(T+1)))). Sum these =C. In particular C≤n min(m,floor(X/(T+1))). This uses the fixed cutoff and exact contiguous requirement, not arbitrary subset choices.
- New only: if it starts at a_j>T, length≤min(A(X)−j+1,floor(X/a_j)). A sharper optional length bound follows from h a_j+h(h−1)/2≤X by strict increase. Sum the simpler length cap over new starts =H. In particular H≤X Σ_{T<a_j≤X} 1/a_j.
Since these classes cover every t≤X, **X≤O+C+H**. Multiplicities do not hurt the direction of this inequality. In particular
 **Σ_{T<a≤X} 1/a ≥ 1−n(n+1)/(2X)−n/(T+1)** (and the exact O,C bound is stronger). This is a compulsory harmonic mass in an interval AFTER a specified past cutoff, independent of any asymptotic density hypothesis. It imposes a concrete cross-scale coverage condition missing in R957's local-saturation countermodel. For its previous spike endpoint T≈2M_prev, n=M_prev, and X=M_new−1≈1.5n² before the new spike, the right side tends to 1/6 while the left side is identically zero. Its global coverage failure is detected even without relying on the more direct count deficit.

### 2. Uniform quantitative recovery from a sparse prefix, at an adaptive upper scale
At an arbitrary large integer T with n=A(T)≥2 and n/T≤1/8, choose X=2n², which exceeds T (global triangular coverage at T gives T≤n(n+1)/2). Then n(n+1)/(2X)=(n+1)/(4n)≤3/8, and n/(T+1)≤1/8. Hence the harmonic mass of NEW elements in (T,2n²] is ≥1/2. With B(y)=A(y)−n on [T,X], exact Stieltjes/partial summation gives
 Σ_{T<a≤X} 1/a = B(X)/X + ∫_T^X B(y) y^(−2) dy.
Thus max_{T<y≤X} B(y)/y ≥ 1/[2(1+log(X/T))]. It is attained at a selected value y=a_k, with k>n because B is strictly positive at a maximizer. Consequently **for every such sparse prefix, some k>n has a_k≤2n² and a_k/(k−n)≤2(1+log(2n²/T))**. In particular k≤2n² and a_k/k obeys the same bound. This improves merely proving that the sequence is near-linear along some unspecified subsequence: the recovery is guaranteed at an explicit history-adaptive scale and refers to *new* ranks, not existing density mass.

If n/T>1/8 then T already has A(T)/T>1/8. Combining the cases gives a near-linear-density hit in every value window [T,2T²] (and the sparser case uses the much smaller upper scale 2A(T)²), with density at least min{1/8,1/[2(1+log(2T))]}. Thus liminf a_k/k^(1+c)=0 for every c>0, but this is NOT the original pointwise second limit.

More strongly, for any fixed 0<ε<1/2 and all sufficiently large integer T with A(T)≤T^(1−ε), there must be a y between T and 2T^(2−2ε) at which NEW selected density is ≥1/[2(1+log(2T))]. There cannot be an uninterrupted polynomially sparse excursion A(y)≤y^(1−ε) on the whole adaptive window [T,2A(T)²], since the harmonic mass would then be bounded by (1+1/ε)T^(−ε). No convergence rate for A(T)/T is assumed. This is a rigorous quantified restriction on long-lived sparse growth phases, not a proof of no isolated sparse phases.

Remaining gap: recovery alone permits occasional dense returns separated by sparse ranges; no mechanism yet prevents such oscillation. It also does not yield an opposite upper on R956 covariance in the dense scenario, since the new harmonic inequality is only a lower coverage requirement. Both original limits remain open; do not claim novelty compared with literature without screening. Next target: use O,C,H inequalities on many disjoint scales and dense-window exclusions together, rather than estimating one cutoff in isolation.

### Exact diagnostic
Actual greedy prefix through 4000 (1251 elements), 5279 exact old/cross/new partition tests; strict cross-suffix refinement for all 5279; and 42 adaptive harmonic bridge checks at positive general threshold γ=1−n(n+1)/(2X)−n/(T+1), using BigInt rational inequality. Printed logarithmic density margin is only a numerical sanity check; proof above is exact. PASS.

## R959 — exact upper-median capacity and direct pointwise self-scale growth bounds

R958 cutoff harmonic inequalities distinguish true greedy coverage from avoidance; here we obtain pointwise inequalities coupling each greedy term to earlier value-scale densities, with stronger cutoff geometry, not just an existence of later recovery. These are exact true-greedy consequences, not a full solution. No literature novelty assertion.

### 1. Exact median budget (new mechanism)
Let X≥1 integer, n=A(X), and represent all integers t≤X by nonempty consecutive blocks within the first n terms, possible by exact mex saturation. For a block [i,j], define its upper median index m=ceil((i+j)/2). An odd-length block has length 2r+1 (r≥0) and r+1 terms at indices m,...,j, each ≥a_m. Its admissible r obeys r≤m−1, r≤n−m, r+1≤floor(X/a_m). Thus the number of odd candidates with median m is at most O_m=min(m,n−m+1,floor(X/a_m)). An even-length block has length 2r (r≥1), upper median m, exactly r terms from m through j, and r≤m−1, r≤n−m+1, r≤floor(X/a_m). Its count is at most E_m=min(m−1,n−m+1,floor(X/a_m)). Each parity and radius uniquely specifies the endpoints. Optional sharper radii use strict increasing values: the right half of L terms has sum at least L a_m+L(L−1)/2, so replace floor(X/a_m) by the largest integer L satisfying that inequality. This refinement is not needed for conclusions.

All target integers are covered by the block list; therefore **X≤Σ_{m=1}^n (O_m+E_m)**. We may bound the contribution m≤k by Σ(2m−1)=k² (not the old-only triangular budget, because it also covers crossing blocks with early median), and the contribution m>k by 2X/a_m. Consequently for every 0≤k≤n,
 **X≤k²+2X Σ_{m=k+1}^n 1/a_m.**
For k<√X this gives an actual *rank-tail* harmonic lower bound ≥(1−k²/X)/2 without any separate crossing loss. This can be stronger than R958 for dense old value cutoffs, and is independent of any asymptotic hypothesis. For 0<β<1, k=floor(sqrt(β X)), the rank-tail sum≥(1−β)/2. Since each tail reciprocal ≤1/a_{k+1},
 **a_{k+1} ≤ 2(n−k)/(1−β)**.
In particular k=floor(sqrt X/2), β=1/4, gives a_{k+1}≤8(n−k)/3, a direct inherited density constraint on earlier ranks. (Such k<n because X≤n(n+1)/2 for true coverage.)

### 2. Direct finite pointwise self-scale bound
Set X=a_n (n≥2). Let T≥1 and k=A(T) with T≤X. All m>k have a_m>T; the rank-tail sum≤(n−k)/T. Hence
 **a_n [1−2(n−k)/T] ≤ k²**.
This is valid even when bracket≤0, although only useful positive. At T=2n and k=A(2n)>0, bracket=k/n, giving the unusually simple **a_n ≤ n A(2n)**. If 2n>a_n then A(2n)≥n and the same inequality trivially holds since n²≥2n. More generally for any C>2, choose T=Cn (round upward if nonintegral), get
 **a_n ≤ [C/(C−2)] A(Cn)²** (take integer C to avoid rounding; if Cn>a_n, trivial from A(Cn)≥n and triangular bound). At C=4 this is **a_n≤2A(4n)²**. No liminf or subsequence: these hold for every n≥2. They directly cap an isolated large term via the number of actual greedy selections at an earlier value scale O(n), not through future density recovery.

Quantitative consequences: If a_n≥u n² at any n, then A(4n)/(4n)≥sqrt(u/32). Thus a quadratic-order sparse spike quantitatively forces an earlier dense spike. If the original first limit A(x)/x→0 were established, the pointwise bound would immediately yield a_n=o(n²), still much weaker than the requested a_n/n^(1+c)→0 for every c>0. More generally a density bound A(x)=O(x L(x)) directly yields pointwise a_n=O(n² L(4n)²). This is a real connection between the two original limits and a direct bound, but it does NOT prevent intermittent sparsity n^{1+c} with c<1, nor produce the needed density-zero result. Exact coverage is used only via count; improving median capacity by distinct-target overlap or shape-specific forbidden blocks remains open.

### 3. Exact diagnostic
Actual greedy cap 12000, 3325 selected; 158444 parity-specific median-class upper-bound checks, 6604 BigInt exact reciprocal-tail checks, 2999 pointwise n A(2n) and 2A(4n)² checks, all pass. All pointwise squared checks were strict in this finite sample. The minimum n A(2n)−a_n was 4. Exact proof is above; diagnostics do not constitute closure.

## R965 — split-scale harmonic potential telescopes the crossing loss; unconditional improved coefficient

R964 gave omega/log2 as unconditional harmonic coefficient and 1/log2 conditional on first density limit. This round upgrades the latter to an UNCONDITIONAL global bound by separating early obligatory coverage mass from late density accumulation on an adaptive scale. It is a real improvement, not simply optimizing Jensen, while still not proving either original pointwise limit.

### 1. Three-cut potential with a density-square penalty
Define F(t)=Σ_{a_i≤t}1/a_i, d(t)=A(t)/(t+1), G(t)=F(t)−d(t), for positive integer t. G is nondecreasing: at t→t+1 let e=A(t+1)−A(t)∈{0,1}; then F increment=e/(t+1) and d increment=e/(t+2)−A(t)/[(t+1)(t+2)]≤e/(t+2).
Fix arbitrary positive integers T<X<Y and n=A(T). The genuine full-history partition from R958 forces EARLY mass
 F(X)−F(T)≥1−n(n+1)/(2X)−d(T).
The LATE mass in the disjoint interval (X,Y] is at least m/(Y+1), where m=A(Y)−A(X). More sharply, its minimum at fixed m occurs when selected values occupy the m largest integers ≤Y, so by the integral bound F(Y)−F(X)≥−log(1−p)≥p+p²/2, p=m/(Y+1). Put d_Y=d(Y), r=X/(Y+1); since A(X)≤X, p≥max(0,d_Y−r). As d_Y≤1, p²≥d_Y²−2r (if d_Y<r the right side is nonpositive). Thus
 F(Y)−F(X)≥d_Y+d_Y²/2−2r.
Adding disjoint EARLY and LATE lower bounds and subtracting d_Y−d(T) yields the exact flexible inequality
 **G(Y)−G(T) ≥ 1 − n(n+1)/(2X) − 2X/(Y+1) + d(Y)²/2.**
The density cost from the old cutoff is paid by separate late mass, so no double claim on one interval. Without the square term one may use simpler late counting and error X/(Y+1). With Y≫n² choose X near sqrt(n(n+1)(Y+1)/4) to balance the two errors (integer rounding allowed), giving cost O(n/sqrt Y). This is a genuine potential increment across adaptive scales, valid regardless of sparse/dense oscillations.

### 2. Global telescoping and near-linear liminf, now with no first-limit assumption
Choose T_0≥2; let n_j=A(T_j), D_j=(j+2)^2, X_j=D_j n_j², T_(j+1)=D_j² n_j². These are strictly increasing with T_j<X_j<T_(j+1) because triangular mex coverage gives T_j≤n_j². The two errors in the potential estimate are at most 1/D_j and 2/D_j; their sum across j converges. Telescoping gives
 **G(T_J) ≥ J + (1/2) Σ_{j=1}^J d(T_j)² − O(1).**
This explicitly penalizes persistent dense returns along the adaptive schedule, instead of assuming density goes to zero. As in R964, log T_(j+1)≤2log T_j+2log D_j, so log T_J≤K 2^J. For any X between T_J and T_(J+1), monotonicity gives F(X)≥G(X)≥G(T_J), and log log X≤(J+1)log2+log K. Hence
 **Σ_{a_i≤X}1/a_i ≥ (1/log 2) log log X − O(1)** UNCONDITIONALLY.
This improves R964's 0.818215 to 1.442695 as the coefficient (and captures the previous conditional bound with a uniform additive constant). It also rules out harmonic increment oscillations consuming the full density loss: the density after the intermediate scale has its own compulsory mass. If positive density persists on a nonzero fraction of these cutoffs, the square penalty strengthens the harmonic lower bound quantitatively; this is not an upper bound and cannot by itself exclude such persistence.

By F(X)=A(X)/X+∫_1^X A(t)t^(−2)dt, it follows **limsup_{X→∞} (A(X)/X)log X≥1/log2**. As in R964, taking such a density-log witnessing sequence and n=A(X), use a_n≤X and log X/log n→1 to conclude
 **liminf_{n→∞} a_n/(n log n) ≤ log 2≈0.693147.**
In particular for each c>0, liminf a_n/n^(1+c)=0, but this still does NOT imply the original full limit. We have not proved the density-zero first limit either. A sparse isolated excursion of pointwise size n^(1+c) need not be excluded by this compulsory aggregate mass; to convert to pointwise one would require shortening the adaptive scale jump from O(n²) towards n^(1+o(1)), or an independent obstruction to sparse excursions. No novelty assertion vs literature. ### Exact diagnostic
Actual greedy cap 20000, 5364 selected terms; 560 triples of T<X<Y tested with exact BigInt rational early/late potential inequalities, including stronger late mass p+p²/2, and 19999 single-step potential monotonicity checks. PASS. Numerical slack is sanity check only. Exact proof above.

## R966 — literature comparison and adaptive-cutoff weighted coverage bound

### Literature calibration (important correction)
Porubský, Š., “On MacMahon’s segmented numbers and related sequences,” Nieuw Arch. Wisk. (3), 25 (1977), no. 3, 403–408, MR0485763. Bibliographic record: https://oeis.org/A002048. Public problem account https://erdosproblems.ai/wiki/problems/integer_sequences/E0359 and SciNet background https://api.scinet.pub/p/f5fdaa68-a044-4c97-9299-8aafd7a2d049 report Porubský proved limsup A(x)/π(x)≥1/log 2 and infinitely many k with a_k<(log k)^ε k log k/loglog k for each ε>0. By PNT and inverse-count conversion, the first is equivalent to R965's liminf a_n/(n log n)≤log2. Therefore that conclusion is a recovery of an established result, NOT novelty or improvement. Primary Porubský article full text was not located in this bounded search, so its precise other bounds remain uninspected. erdosproblems.com direct fetch blocked by robots. Also Cinna Davis/Codex public page https://itsdavis.com/solved-conjectures/docs/macmahon-andrews-research/ explicitly gives the same global harmonic F(X)≥loglog X/log2−O(1), with a local version F(X)−F(sqrt Y)≥(loglog X−loglog Y)/log2−O(1/log Y) uniformly X≥Y≥2. This posted proof uses weighted coverage and does not claim original pointwise limits. R965's global harmonic coefficient is therefore also not claimed new. The adaptive potential/density-square formulation may differ but do not claim priority without full literature.

### Adapt the Davis weighted argument to an arbitrary actual prefix count (not a fixed sqrt-value cutoff)
Let F(t)=Σ_{a_i≤t}1/a_i. Define L(x)=log(2x)+4, g(x)=1/[xL(x)], w(x)=−g'(x)=(1+1/L(x))/(x²L(x)). Use actual complete greedy coverage R(x)≥floor(x) for real x≥1, where R counts all nonempty consecutive blocks with sum≤x. (For integer x this is R(x)≥x.) For a block starting at actual term a and length h, sum≥max(ah,h²/2). Davis's per-start weighted upper bound is reproduced here for calibration, not presented as ours: by splitting h at 2a and integral comparison, aΣ_{h≥1}g(max(ah,h²/2))≤1/(L(a))+log((2log(2a)+4)/(log(2a)+4))+1/(2log(2a)+4)≤log2. The final inequality follows −log(1−2/L(a))≥2/L(a). In particular each new start a contributes at most log2/a to the weighted block count integral on any [Y,X].

Now fix arbitrary positive integer T with n=A(T), and X≥Y≥1, T≤X. All starts a≤T, regardless of their values, contribute at most n sqrt(2x) actual blocks at any x (strict increase gives h²/2≤x). Thus their weighted integral on [Y,X] is at most
 **B(n,Y)=2sqrt(2)n(1+1/L(Y))/(sqrt(Y)L(Y))**,
using w(x)≤(1+1/L(Y))/(x² L(Y)) for x≥Y. The remaining starts a>T contribute at most log2 [F(X)−F(T)]. Coverage gives lower ∫_Y^X R(x)w(x)dx≥∫_Y^X (x−1)w(x)dx = log(L(X)/L(Y))+1/L(Y)−1/L(X)−g(Y)+g(X). Consequently the rigorous finite inequality is
 **log2 [F(X)−F(T)] ≥ log(L(X)/L(Y))+1/L(Y)−1/L(X)−g(Y)+g(X)−B(A(T),Y).**
The floor correction is explicit and necessary for real x; it is negligible at scale Y and never silently ignored. This extends the Davis local cutoff by ACTUAL prefix count: choose Y=n² (triangular coverage implies T≤n²), then for X≥n² the early-source cost is O(1/log n), even if T≫n. So
 **F(X)−F(T) ≥ log[L(X)/L(n²)]/log2 − O(1/log n), uniformly in an arbitrary prefix cutoff T.**
Unlike using sqrt(Y)=n as the VALUE cutoff, this bounds harmonic mass strictly after the potentially much larger a_n=T, not counting already selected starts in (n,T]. The improvement is in adaptive localization, without claiming the general weighting trick as new. No evidence that this implication is previously published; novelty not claimed without primary literature examination.

### Direct pointwise relation across arbitrary rank bursts
Set T=a_n, X=a_m≥n², m≥n≥2. Rearranging the explicit finite inequality and dropping nonnegative 1/L(Y)−1/L(X), bounding floor correction by g(Y), yields with absolute C
 **log(2a_m)+4 ≤ (2log n+C) 2^{Σ_{i=n+1}^m1/a_i}.**
Indeed L(n²)≤2log n+constant and multiplying by exp(O(1/L(n²))) increases it by an absolute additive constant. For X<n² the same inequality holds trivially with enlarged C. If a_i/i≥K for all n<i≤m, then Σ 1/a_i≤(1/K)log(m/n), giving
 **log(2a_m)+4 ≤ (2log n+C)(m/n)^{(log2)/K}.**
This is a continuous burst budget: any proposed very sparse rank excursion must remain below the exponent bound generated from its entry rank n and actual reciprocal mass. In particular, if K≫log(m/n), then a_m≤n^{2+o(1)}; when n is much smaller than sqrt(a_m) this excludes a low-harmonic-mass intervening burst. More generally, at an isolated sparse spike a_m≥m^(1+c), fixed 0<c<1, and any n=floor(m^β) with 0<β<(1+c)/2, the intervening harmonic mass must be at least log((1+c)/(2β))/log2−o(1). This latter bound can be arbitrarily large by choosing β small, unlike a single median-cut constant. It does not exclude a spike preceded by enough dense ranks, and the first density-zero limit and the second full subpower limit remain open. This is an adaptive cross-scale necessary condition, not a claimed new Porubský bound.

### Diagnostic
Greedy cap 30000, 7836 selected. Enumerated 47090 actual blocks with sums≤cap, verified exact integer inequalities sum≥ah, 2sum≥h² and prefix complete coverage. 223 adaptive cutoff numerical weighted bounds passed; all with significant positive slack even before applying the explicit −g(Y)+g(X) floor correction (which only weakens the tested RHS). Integral/exponential part is an analytic exact argument, not a numeric certification. Maximum difference between actual cutoff T and sqrt Y in tests: 212.

## R972 — complete-greedy activation depth incidence; logarithmically summable late-source exceptions

R971 showed avoidance geometry alone allows noninteger flat collisions with arbitrarily large multiplicity, and identified exact coverage in factor-two bands as the missing property. This round turns that actual complete history property into a global incidence theorem: except for a quantitatively small set of holes, a target either has a short representation or can be activated using only substantially earlier selected terms. This is a genuinely distinct full-greedy constraint; it is not yet a proof of either original limit or a collision upper. No priority claim (Porubský/Davis context R966).

### 1. Exact k-band crossing capacity
For each hole t∉A (unselected positive integer), true mex gives at least one nontrivial consecutive block representation. Define M(t)=minimum possible largest selected value of such a representation, and ℓ(t)=minimum possible block length (these minima need not be attained by the same block). For integers U≥1 and k≥2 consider t in [U,kU−1] with ℓ(t)≥k and M(t)≥U. Every representation of such t must use some selected value≥U (by M), but cannot consist entirely of such values (≥k terms, forcing sum≥kU). Thus it crosses the cutoff U. All cross blocks consist of exactly one old suffix of selected terms <U and one new prefix of selected terms ≥U. The new length r≤k−1 because t<kU. The old suffix sum≤kU; its possible lengths are at most floor((sqrt(8kU+1)−1)/2)≤sqrt(2kU), since strictly increasing positive integers have any h-term sum≥h(h+1)/2. Each pair of lengths determines at most one actual crossing block. Consequently the number of these DISTINCT late-activated holes is at most **(k−1) sqrt(2kU)**, uniformly in U,k. This exact cap uses true coverage to ensure each hole has a representation; avoidance alone cannot infer it for omitted integers. k=2 says every hole in [U,2U−1] not old-only activated comes from the first new selected term plus one old suffix, as R971 observed.

### 2. Summing cutoff incidences gives finite weighted excess (all fixed k)
For each t with ℓ(t)≥k, M(t)≤t. Every integer cutoff floor(t/k)+1≤U≤M(t) satisfies U≤t<kU and M≥U. Thus this hole is counted by every such cutoff. Nonnegative summation and t≥U give
 **Σ_(t∉A,ℓ(t)≥k) [(M(t)−floor(t/k))_+]/t² ≤ Σ_(U≥1) (k−1)sqrt(2kU)/U² <∞.**
In particular at k=2 ALL holes qualify, so for any δ>0 the set with M(t)>(1/2+δ)t has finite sum of reciprocals. This is stronger than just an o(X) count on an octave: it gives logarithmically summable exceptions over ALL scales. The finite cumulative sum of positive excess is at most O_k(X^{3/2}) through X from the same cutoff counts. No hypothesis of density or periodicity. This is a genuine full-history activation delay theorem rather than a direct density bound.

### 3. Stronger uniform dyadic bound with possibly growing k (near-square-root range)
Fix integers X≥k≥2 and 0<δ≤1 with δ X/k≥2. Let Bad count holes t∈[X,2X) for which ℓ(t)≥k and M(t)>(1+δ)t/k. For each bad t all integer U with floor(t/k)+1≤U≤floor((1+δ)t/k) are eligible cutoffs counted above, since t<kU, U≤t (k≥2, δ≤1), U<M(t). The number per t is ≥δ t/k−1≥δ X/(2k). Across all such t, U lies between X/k and 4X/k; there are at most 5X/k integer candidates. For each U cross cap≤k sqrt(2kU)≤k sqrt(8X). Double count incidences to get the rigorous **Bad≤30 k sqrt(X)/δ**. This is stronger than summing all U to X, and uniform for growing k. On dyadic bands X=2^j, take k_j≤X^α, any fixed α<1/2, δ fixed. Then sum_j Bad/X≤30/δ Σ_j 2^{(α−1/2)j}<∞ (ignore finite initial invalid thresholds), so except for a set with finite harmonic sum every unselected t satisfies EITHER ℓ(t)<k_j OR M(t)≤(1+δ)t/k_j. Thus when no short representation exists, almost all such targets are provably generated at much earlier value scales, not just from arbitrary rank density motifs. It does not force any minimum-length distribution; short representations may dominate.

### 4. Actual majority earlier coverage at isolated sparse cutoffs (not just count capacity)
Write n=A(2X), and fix small ε>0, δ=1. If k=floor(ε X/n)≥2, then at most (k−2)n≤ε X holes can have ℓ<k (for each fixed length 2,...,k−1, at most n blocks up to 2X). The uniform Bad bound contributes ≤30 k sqrt X≤30 ε X sqrt X/n≤30 ε X, since triangular whole-history coverage gives 2X≤n(n+1)/2≤n². For any remaining hole t∈[X,2X), M(t)≤2t/k≤4X/k≤8n/ε. If δ X/k≥2 fails, trivial finite small cases can be dropped (with n≥1, ε≤1/2 it always holds). If k<2, n>ε X/2 and the claimed value cutoff 8n/ε exceeds 2X, making it trivially true for every hole. Hence **all but O(ε X) holes of the entire target octave admit an actual representation whose values are all ≤8A(2X)/ε**. This upgrades R959's mere earlier-count inequality to nearly complete actual earlier-source coverage for sparse prefixes. In particular if A(2X)=o(X), one can choose ε→0 slowly with A(2X)/ε=o(X), and almost every hole in [X,2X) is already covered by blocks whose members are o(X). But this still permits an earlier dense phase generating most later gaps. To rule out oscillations one needs an actual upper on DISTINCT coverage from that earlier dense history (R963/R969 obstacles), or use the activation-depth theorem to constrain collision overlap among these nearly early representations. No proof of original first natural-density zero or second full pointwise subpower growth; 

### Exact diagnostic
Actual greedy prefix cap 24000, 6330 selected. Enumerated true minimum largest source M(t) and minimum length ℓ(t) separately for every t≤cap, exact coverage and avoidance checked. 715 exact crossing-capacity cases, 143 dyadic k,δ incidence/count bounds (δ=1,1/2,1/4) including 312 actual bad target instances, max 69 per case; all passed integer arithmetic.

## R979 — dyadic weighted avoidance packing improves actual greedy quadratic coefficient to 1127/2880

R978's a_n≤V(n)+O(n^(3/2)) converts any true bound on weighted selected mass V(x)=Σ_{a≤x}a to pointwise growth. This round gives an improved unconditional V bound via disjoint dyadic pair constraints plus a triple-block deficit correction. It uses avoidance for V, genuine mex through R978 for a_n. Still no original limit closure or priority claim.

For B_j=(X/2^(j+1),X/2^j], put V_j=Σ selected a in B_j a, T_j=Σ all integers in B_j. Pair sums of consecutive selected within B_(j+1) are distinct holes in B_j. Summing their values counts each interior twice and endpoints once, so **V_j+2V_(j+1)≤T_j+E_j**, E_j=first+last selected in B_(j+1) if nonempty, 0 otherwise. Σ E_j=O(X). Similarly counts c_j+c_(j+1)≤|B_j|+1, sum over even j yields A(X)≤(2/3)X+O(log X), sharpening prior 3/4. Weighted even bands alone yield V(X)≤Σ_{j even}T_j+O(X)=(3/8)/(1−1/16) X²+O(X)=2X²/5+O(X). No need density extremizer approximation.

Define nonnegative paired deficits D_j=T_j+E_j−V_j−2V_(j+1) for even j. Define L=Σ_{j even}(T_j+E_j)−V(X)=Σ D_j+Σ_{j odd}V_j≥0. For even j missing weighted mass M_j=T_j−V_j=D_j+2V_(j+1)−E_j. Then **M_0+3M_2≤6L** exactly, since all deficits and odd masses nonnegative, and max coefficient 6 (for V_3). Now use J=(X/6,X/4]⊂B_2. Triple sums of consecutive selected terms entirely in J lie in (X/2,3X/4]⊂B_0, are distinct holes, and their total weight≥3V(J)−O(X) (only endpoint multiplicity loss, also true with <3 terms). Thus M_0≥3V(J)−O(X)≥3[T(J)−M_2]−O(X), where T(J)=sum all integer values in J=(5/288)X²+O(X). Consequently **6L≥M_0+3M_2≥(5/96)X²−O(X)**, so L≥(5/576)X²−O(X). This proves **V(X)≤(2/5−5/576)X²+O(X)=1127/2880 X²+O(X)**. R978 compact cutoff gives unconditional **a_n≤(1127/2880)n²+O(n^(3/2))** (coefficient≈0.391319, improves 15/32≈0.46875). R978 reservoir then also gives liminf S_n/a_n≥2+(9/50)/(1127/2880)>2.45. All claims pointwise upper but quadratic, no assertion full subpower or density zero. This weighted packing is stronger than just count upper because alternating fully filled dyadic extremizers are penalized by triple sums; constant 2/3 density itself still meets the single-length count inequalities, so this proof does not exclude it. Need additional genuine collision/greedy geometry to close either original limit.

Diagnostic: cap 20000, 5364 selected; 239 exact dyadic pair/weighted deficit checks and 58959 triple hole mass instances, PASS.

## R992 — terminal middle-block omission count forces >2.19X earlier cumulative reservoir at sparse cutoff

Current open-status check inherited R991 same accessible erdosproblems.ai E0359 and SciNet still partial/open; no exhaustive new source assertion. This round improves actual R991 cumulative lower using localized tail coverage near the TOP of a sparse cutoff and exact omissions from both ends of the same middle source list. Unconditional for any sparse subsequence, no circular first-limit assumption. Both original pointwise limits remain open; Let Y→∞ along A(Y)=n=o(Y), fixed 0<β<1, u=ceil(βY), I=[u,Y] integer length L=(1−β)Y+O(1), m=K(u−1)=max{j:P_j≤u−1}, U=a_(m+1). Thus P_(m−1)<u and P_m+U≥u, m≤sqrt(2Y). Choose T=C(Y)n=o(Y), C→∞ slowly. R988 local exception bound implies at least L−m(1+L/U) targets in I have a tail-only representation using ranks >m. R979 A≤2x/3+O(logx) gives m/U≤2/3+o(1). Discard all targets with ANY block reaching above T (cross/high-only cap ≤2nY/T=o(Y)); subtract selected t (≤n=o(Y)). Therefore **R≥[(1−β)/3−o(1)]Y distinct holes in I have an actual representation entirely in the middle rank band m+1,...,b=A(T)**. Positive R enforces U≤T=o(Y); hence P_m=(β+o(1))Y. This is the localized R990 step and does not conflate separately existing early/late reps.

Put S=P_b−P_m, the total of this middle list. Any such representing block of sum≥u is obtained by omitting p terms at beginning and q terms at end. Every omitted term≥U, so p+q≤floor((S−u)/U)=r. There are at most (r+1)(r+2)/2 such ordered omission pairs, independently of collisions. Thus **R≤(r+1)(r+2)/2**, giving **S≥u+U(sqrt(2R)−2)**. Unlike R991's simple maximum target bound, this forces substantial reservoir ABOVE the lower target even where distinct target coverage is positive but not full. Now R979 weighted packing V(U)≤γ U²+O(U), γ=1127/2880, and P_m≤V(U). Since P_m=(β+o)Y, **U≥(sqrt(β/γ)−o)sqrt Y**. Combine to obtain
 **P_(A(T))/Y ≥2β+sqrt[2β(1−β)/(3γ)]−o(1)**.
Choosing β=23/25 gives 46/25+sqrt(92/(1875γ))>2.19. Thus for EVERY sparse-prefix sequence of cutoffs Y (A(Y)=o(Y)), with T=C A(Y)=o(Y) as above, the earlier value cutoff must carry **P_(A(T))≥(2.19−o(1))Y**, far larger than merely reaching Y. This is a cumulative reserve in actually used middle-source history, not assumed density behavior. It cannot exceed T A(T), so gives a quantitative count constraint but still permits sparse polynomial peaks with large older history.

If FIRST original limit already held, m/U=o(1), so R≥(1−β−o)Y; also P_m/m²→∞ implies m=o(sqrt Y) and U≥u/(m+1)≫sqrt Y. Then omission bound forces **P_(A(T))/Y→∞** along such sparse cutoffs. This conditional amplification is stronger than R991, but cannot be used to prove the first limit and does not imply the full pointwise second limit. Actual earlier dense mass and collisions remain unbounded in the needed direction. Both original limits open.

Exact diagnostic: greedy cap 20000, 18 target/cutoff instances, 6143 distinct middle targets; checked exact local tail/high coverage and omission triangular capacity PASS. ## R993 — unconditional three-scale product constraint linking count, early count and cumulative inverse

Scope/status: R991 recent accessible E0359 and SciNet still report both original limits open; no exhaustive fresh status beyond that near-current check. R992 reservoir lower can be converted into an actual unconditional scalar inequality across three adaptive scales, rather than only a conditional sparse-phase assertion. It remains insufficient for both limits. For all sufficiently large integer Y, put n=A(Y), m=K(floor(Y/2)), U=a_(m+1), choose fixed C=1000, T=Cn, b=A(T). We claim **n b (m+1) ≥ c0 Y^(3/2)** with absolute c0>0. In particular since b≤n if Cn≤Y, **A(Y)^2 (K(Y/2)+1)≥c0 Y^(3/2)** in that case. Proof splits without assuming any first/second limit. If n>Y/(2C), then T>Y/2 and triangular full coverage b(b+1)/2≥floor(Y/2) gives b≫sqrt Y. Hence product≫Y^(3/2) directly (m+1≥1). Otherwise n≤Y/(2C) and T≤Y/2. Use I=[ceil(Y/2),Y], whose length L=Y/2+O(1) and lies above P_(m−1). By R988 at most m(1+L/U) targets lack tail-only representation; m≤sqrt(2Y) and R979 density bound m/U≤2/3+o(1) give at least (1/6−o)Y tail targets. Discard every target having ANY block reaching above T (≤2nY/T=2Y/C); discard selected values (≤n≤Y/(2C)). Thus for large Y at least Y/10 distinct holes in I have one actual middle representation all source ranks m+1..b. Positivity implies b>m. Write S=P_b−P_m≤T b=Cn b. Since every represented t≥Y/2, omit p,q end terms of middle source, each omitted term≥U. Number of candidate omission pairs ≤(r+1)(r+2)/2 with r≤(S−Y/2+1)/U. R≥Y/10 therefore S≥U(sqrt(Y/5)−2) (drop positive lower target). And P_(m+1)>floor(Y/2) implies U>floor(Y/2)/(m+1). Combining gives C n b≥c Y^(3/2)/(m+1), as desired. All constants can be weakened e.g. c0=1/10000 for large Y, and the dense-case bound supports that. This uses actual coverage of EVERY target and same-representation middle localization, not a circular sparse-density premise.

Consequently anytime A(Y) is much smaller than linear, earlier value-scale count A(1000 A(Y)) and cumulative inverse K(Y/2) must jointly be large. E.g. along a hypothetical quadratic-size sparse cutoff n=O(sqrt Y), b≤n implies m=Ω(sqrt Y); early cumulative inverse cannot be o(root-Y), independently recovering a necessary dense early history. More generally if a power-law count exponent were globally uniform α (not assumed), the three-scale inequality would force α+α²+α/(1+α)≥3/2 by standard sum inversion; but Porubský already precludes uniform exponent<1, and actual oscillations invalidate substitution of one exponent across all scales. This is an actual universal functional constraint useful against oscillatory profiles but still admits earlier dense phases, so neither pointwise limit is established. Analytic exact proof (ingredients R988/R990/R992 exact replay), .

## R999 — actual greedy middle-source harmonic and rank-product constraint at sparse target scales

Return to complete global coverage after R998's local countermodel. This sharpens R993's three-scale product n b (m+1)≳X^{3/2} to a two-factor relation with the middle-source count, in the sparse regime, and imposes actual reservoir mass proportional to U² rather than U√X. Original pointwise limits still open.

Let integer X≥2, n=A(2X), m=K(X−1) (so P_m<X≤P_{m+1}), U=a_{m+1}, and B≥U a source ceiling, b=A(B) with B≤2X. For all X≤t<2X complete greediness guarantees representation, whereas the old-only prefix through rank m cannot represent t. Discard selected targets (at most n). The number of distinct targets having any crossing block across rank m is ≤m[1+floor((X−1)/U)] by fixed old start and end-increment spacing at least U. Also discard targets having any representation whose max source>B: all-high blocks have length <2X/B and at most n starts, and crossing the value-B cutoff permits at most 2X/B later endpoints and n starts. Hence total distinct high-source targets ≤4nX/B. All remaining targets have some same actual block of length≥2 whose terms lie in [U,B]. Write R for their number. Exactly
  R ≥ X − n − m[1+floor((X−1)/U)] − 4nX/B.
When B=2X the high-source term is zero. A useful upper is stronger than the total-block count: for fixed first source a_i≥U, the number of blocks of sum<2X starting there is at most (2X−1)/a_i, so
  R/(2X) ≤ Σ_{i=m+1}^b 1/a_i ≤ Σ_{j=0}^{b-m-1}1/(U+j) ≤ log(1+(b−m)/U)+1/U.
The last inequality uses strict integer increase and integral comparison. Thus b−m ≥ U(exp(R/(2X)−1/U)−1). The total actual middle-source mass V(B)−P_m is at least (b−m)U+(b−m)(b−m−1)/2.

**Consequences at sparse scales:** Suppose n=o(X), choose B=C n with C→∞ sufficiently slowly so B=o(X), and if B<U the good blocks cannot exist and the same lower count contradicts this (hence eventually U≤B). We have m≤√(2X), U→∞, and m/U ≤ A(U−1)/U ≤2/3+o(1) via R979's elementary global avoidance bound. Therefore R≥(1/3−o(1))X. In particular
  (b−m)/U ≥ e^{1/6}−1−o(1),
  (b−m)(m+1) ≥ (e^{1/6}−1−o(1))X,
  V(B)−P_m ≥ ((e^{1/3}−1)/2−o(1))U².
Here U(m+1)≥P_{m+1}≥X, and e^{1/6}−1≈0.18136, (e^{1/3}−1)/2≈0.19781. With fixed C sufficiently large the same estimates hold replacing 1/6 by 1/6−2/C. The b*m product strengthens R993 whenever n≫√X, and requires the middle source population itself, not the overall n, to be large. If the first desired density limit A(t)/t→0 holds, m/U=o(1), so replace 1/6 by 1/2 and 1/3 by 1, giving (b−m)(m+1)≥(√e−1−o(1))X and V(B)−P_m≥((e−1)/2−o(1))U². This is conditional and not a proof of that limit.

This uses full global coverage in actual octave and does not apply to R998's locally saturated extension. It still allows oscillatory rank profiles and cannot force either original limit. The actual missing bridge is an upper bound on the required middle population/mass at these internally linked scales. No priority claim.

Exact diagnostic: generated true greedy membership through 100000, checked 14 combinations X=500,1000,2000,5000,10000,20000,40000 and B=floor(1.9X),2X; counted actual cross/high/middle distinct block targets independently and confirmed coverage and capacity inequalities. For X=40000,B=80000, m=172,U=472; actual middle targets 27695, old crossing 9670, lower count after actual exclusions 10782. Numerical scales are not asymptotically sparse enough to illustrate the limit constants.

## R1000 — genuine full-history tail-horizon budget at every rank cut

R999 gave a required middle-source harmonic reservoir using a value cutoff. This round switches to an endogenous cumulative-sum horizon, obtaining simultaneous constraints for every intervening rank cut and a positive-length forward rank plateau. This is not just changing R999's constants. Both original pointwise limits remain open.

For integer X≥2, let n=A(2X), m=K(X−1), U=a_{m+1}, and for m≤i≤n define
  H_i = max {h∈[0,n−i] : P_{i+h}−P_i < 2X}.
These H_i are nonincreasing in i because the selected terms strictly increase, and H_n=0. They describe exact remaining cumulative mass capacity, not simply 2X/a_i.

Among X target integers X≤t<2X, discard selected targets (≤n) and every target having any crossing block across rank m (≤m[1+floor((X−1)/U)] by fixed old start and spacing ≥U). Old-only blocks can't represent t because P_m<X. By full global greediness all remaining targets have a tail-only representation, so their number R_0 obeys
  R_0 ≥ X−n−m[1+floor((X−1)/U)].
For ANY additional rank cut m≤b≤n put Q_b=Σ_{i=m}^{b−1} min(b−i,H_i). This counts all possible blocks of sum<2X starting and ending in ranks m+1,...,b. If a tail-only block crosses b, its endpoint rank is b+j with j≤H_b, since the prefix of its terms after b alone has sum<2X. There are b−m possible starts, hence at most (b−m)H_b such blocks. For blocks fully after b the exact count bound is Σ_{i=b}^{n−1}H_i. Distinct targets cannot exceed the number of blocks; thus the simultaneous family
  Q_b+(b−m)H_b+Σ_{i=b}^{n−1}H_i ≥ R_0,
  Q_b+(n−m)H_b ≥ R_0
holds for every b, the second by monotonicity of H. This is an actual lower constraint on the whole future-horizon graph, including every cut instead of a preselected upper source ceiling. The first sum may be much sharper than the pointwise relaxation.

At sparse target scales n=o(X), R_0≥(1/3−o(1))X by m/U≤2/3+o. And Q_b≤2X Σ_{i=m+1}^b1/a_i≤2X[log(1+(b−m)/U)+1/U] as in R999. Choose any fixed α∈(0,e^{1/6}−1), and set b=m+floor(αU). This b is eventually <n, since the same harmonic count at b=n would otherwise fail R_0. Let θ=1/3−2log(1+α)>0. Then
  H_b ≥ (θ−o(1))X/n.
This is stronger than a mere population lower bound: the actual sum of the next H_b selected terms beyond b is strictly below 2X. In particular, taking L=floor((θ/2)X/n), J=floor(L/2) (both diverge since n=oX), eventually H_b≥L and monotonicity gives
  a_{b+J} < 2X/(L−J+1) ≤ (8/θ+o(1))n.
Thus for every fixed C>8/θ,
  A(Cn) ≥ m + floor(αU) + floor(floor((θ/2)X/n)/2).
It constrains a positive forward rank interval beyond m+αU to remain in the low-value O(n) reservoir, derived from actual chronological full coverage. For α=1/10, θ≈0.14271; the additional rank interval has length asymptotically at least 0.03567 X/n. If the first target density limit were already known, replace 1/3 by 1 and α<√e−1, with the same proofs. No such density limit is assumed in the unconditional sparse-scale result.

The new integrated horizon relation invites an opposite global upper on Σ H_i or an incompatibility of simultaneously forced plateaus across sparse scales. However arbitrary oscillations still not excluded; no proof of either original limit. The result specifically uses global completeness and fails on R998's local-mex-only model. No claim of priority.

Exact diagnostic: true terms through 80000, 5 target octaves and 6 rank cuts each, 30 checked exact horizon/cross-tail capacity inequalities (20 with positive R_0−Q_b), largest actual R_0=20987.

## R1001 — near-unit reservoir over arbitrary dilation and conditional global exponent theorem

R999–1000 used the fixed octave [X,2X). Here varying the target dilation λ and using a shared high-source start partition obtains reservoir mass arbitrarily close to 1, not merely 1/6 or 1/2. Combining this with a uniform finite prime-density envelope yields an explicit conditional pointwise growth exponent all the way to exponent 1 at the sharp Porubský coefficient. It is a genuine cross-scale global implication; the needed envelope is unproved and likely not the Andrews-predicted scale, so neither original limit is solved unconditionally.

Fix integer λ≥2, Y=λX, n=A(Y), m=K(X−1), U=a_{m+1}; B≤Y source ceiling, b=A(B). In [X,Y) old-only blocks cannot appear. Discard at most n selected targets and at most m[1+floor((Y−X−1)/U)] targets with a crossing block across rank m. For high source >B, crossing b has at most floor((Y−1)/B) later endpoints, times b starts; entirely after b has at most that many lengths times n−b starts. Summing these disjoint start populations gives high-source count ≤n floor((Y−1)/B), sharper than adding two independent n factors. Every remaining actual target has a middle block of length≥2 with all terms between U,B. Per-first-term block count ≤(Y−1)/a_i. Therefore if B≥U,
  Σ_{i=m+1}^b 1/a_i ≥ (λ−1)/λ · (1−m/U) − (n+m)/(λX) − n/B.
If B<U, the same counting lower is ≤0, since the middle target set is empty. In sparse scales where n=o(X), take B=Cn for fixed integer C>1 (eventually B<Y), and under density-zero assumption m/U=o(1) obtain
  F(B)−F(U^−) ≥ 1−1/λ−1/C−o(1).
Hence λ,C may be fixed arbitrarily large, giving near-unit lower harmonic mass. This does not exchange varying constants with finite-X estimates.

**Exact local envelope bridge, no density assumption needed:** Partial summation gives
  F(B)−F(U^−) = A(B)/B−m/U+∫_U^B A(t)/t² dt.
If D=sup_{U≤t≤B} A(t)/t, combine with preceding lower to get
  D[1+log(B/U)] ≥ (λ−1)/λ +(m/U)/λ −(n+m)/(λX)−n/B.
The negative m/U from crude crossing discard cancels in part against the initial subtraction, giving a positive +(m/U)/λ. For sparse scales and B=Cn (with λ,C fixed large) the right side is bounded away from zero, and in particular if D→0 the available scale ratio B/U must grow exponentially in 1/D. Since U(m+1)≥X, this is a cross-scale lower on Cn(m+1)/X. It is not a uniform upper bound on D.

**Conditional global theorem:** Suppose for some finite K>0, A(t)≤(K+o(1))t/log t as t→∞ (a uniform eventual upper, not a liminf bound). Then n=o(X), m/U=o(1), and U≥X/(m+1)≥(1−o)√(X/2). For fixed λ,C large, the positive lower ensures B≥U. By partial summation and the envelope,
  F(B)−F(U^−) ≤ (K+o(1)) log(log B/log U)+o(1).
This uses a uniform o(1) on t≥U, and the integral ratio remains bounded because U≳√X and B≤λX. Thus
  liminf_{X→∞} log A(λX)/log X ≥ (1/2) exp[(1−1/λ−1/C)/K].
Taking λ,C→∞ after each fixed-parameter liminf (replacing λX by t does not change liminf exponent, monotonicity fills rounding gaps), obtain
  liminf_{t→∞} log A(t)/log t ≥ (1/2) e^{1/K}.
In particular K<1/log 2 impossible, recovering the scale of Porubský's known lower limsup coefficient (not a new priority claim). If K=1/log 2, lower exponent is at least 1, while A(t)≤t gives upper exponent≤1. Then both original limits follow: first directly from the envelope, second since for every c>0 one may choose δ>0 with 1/(1−δ)<1+c and use n=A(a_n)≥a_n^{1−δ} eventually. More generally larger finite K yields a weaker explicit pointwise power improvement. The local argument also bounds a single sparse peak when the envelope holds only on its linked interval [U,B].

The assumption of finite K is not known here, and Andrews's predicted a_k~k log k/loglog k would in fact imply unbounded A(t)log t/t. Thus this conditional implication is not a proposed equivalent formulation or a proof of that prediction. It isolates one alternative sufficient route (sharp eventual prime-density cap), but a genuine breakthrough needs a substantially different or weaker envelope. No claim of priority versus Porubský/Davis. Earlier Davis global reciprocal bound and R966 weighted cutoff do not by themselves establish this eventual envelope.

Exact diagnostic: true terms through 120000, 4 starting scales, λ=2,3,5, three source fractions B=.7Y,.95Y,Y, 36 nontrivial verified target discard and harmonic inequalities; additionally checked exact partial-summation identity numerically to <1e−9 (all combinatorial counts exact integers; harmonic checks are floating diagnostics, proof analytic).

## R1002 — unconditional rank-adaptive local harmonic recurrence and local prime-density peaks

R1001's upper envelope was conditional and likely not the anticipated asymptotic. This round instead proves an unconditional recurring lower constraint on the normalized density in every rank-adaptive logarithmic scale window, without assuming A(t)/t→0 or discarding selected singletons. It gives a rigorous global obstruction to long intervals with small normalized density, but does not control upper spikes.

Fix integer Y, n=A(Y), and 1≤m<n. Let T=a_m, and H_m(Y)=max{h: P_{m+h}−P_m≤Y}, at most n−m. By increasing positive integer terms H_m(Y)≤K(Y)≤floor((√(8Y+1)−1)/2). Every integer t∈[1,Y] has a representation by complete greediness. Discard all targets having an old-only block (≤m(m+1)/2 distinct) and all targets of crossing blocks across rank m (≤m H_m(Y), since the last endpoint is one of H_m(Y), and there are m starts). Every remaining target has a tail-only block; crucially, selected singletons after m need not be discarded, because they too use the tail. Fixed first source a_i permits at most Y/a_i block lengths. Hence exact global inequality
  F(Y)−F(T)=Σ_{i=m+1}^n 1/a_i ≥ 1−m(m+1)/(2Y)−m H_m(Y)/Y.
This improves the older R958 crossing estimate mY/(T+1) on low-rank cutoffs; the actual H_m or K(Y) yields ≤m√(2Y) instead. In particular for ANY growing m=o(√Y), we eventually have m<n (since coverage of [1,Y] needs ≥√(2Y) marks), T<Y, and the harmonic difference is ≥1−o(1), uniformly with no density-zero premise. Also m can be an arbitrary fixed small proportion of √Y, yielding a nonvanishing explicit coefficient rather than only an adaptive scale average.

Define g(t)=A(t)log(t)/t and D(T,Y)=sup_{T≤t≤Y}g(t). For T>1, exact partial summation gives
  F(Y)−F(T) = A(Y)/Y − m/T + ∫_T^Y A(t)/t² dt
  ≤ D(T,Y)[1/log Y + log(log Y/log T)] − m/T.
Thus for every actual rank cut,
  D(T,Y) ≥ [1−m(m+1)/(2Y)−m H_m(Y)/Y + m/T] / [1/log Y + log(log Y/log T)].
Negative lower numerator is harmless. Choosing m=floor(√Y/log Y), we have log T≥log m=(1/2−o(1))log Y; therefore (unconditionally)
  sup_{a_floor(√Y/log Y)≤t≤Y} A(t)log(t)/t ≥ 1/log 2−o(1)
as Y→∞, not just along some subsequence. In particular the same holds on [√Y/log Y−1,Y]. More adaptively, if this actual lower rank value satisfies log T/log Y≥p>1/2 along any subsequence, the local peak is at least 1/log(1/p)−o(1); if p→1 it must diverge. This provides a localized compensating density spike at every scale and increases its required strength when earlier ranks are unusually sparse. It does not exclude such compensating spikes or establish that any actual density peak is small. The familiar global Porubský limsup coefficient 1/log 2 is recovered, not claimed as novelty; the rank-window strengthening follows directly from the exact full-cover inequality. Compare R966/Davis's different weighted adaptive cutoff.

Potential implications: no interval of fixed log-log width slightly larger than log 2 can have normalized density uniformly below 1/log 2−ε eventually; a sparse-rank obstruction forces a shorter window with even higher normalized density. This is a genuine global recurrence but in the lower-envelope direction. To close #359 still need an unconditional upper control or incompatibility between nested compensation peaks. No artificial envelope assumed.

Exact diagnostic: true terms through 100000; 5 scales and 3 rank proportions, 15 exact distinct-old/cross/tail counts and crossing horizon bounds passed, partial-summation upper checked numerically. At Y=100000, m=63, T=165, exact remaining-target lower 85898, actual harmonic tail 1.83713 and conservative analytic lower 0.69886.

## R1003 — compensatory density must occur below actual target population scale

Combines full-history crossing of R1002 with the endogenous high-source partition of R1001, but without a density-zero hypothesis or upper envelope. For Y,n=A(Y), low rank m<n, T=a_m, and B=Cn≤Y (C>1 fixed), discard all targets with old-only blocks (≤m(m+1)/2), crossing rank m (≤mH_m(Y), H_m≤√(2Y)), or any high-source block (≤n floor(Y/B) by splitting starts before/after rank A(B), as R1001). Every remaining integer in [1,Y] has a complete-greedy representation entirely in ranks m+1 through A(B), including singleton if selected. Per-start length count ≤Y/a_i. Consequently
  F(B)−F(T) ≥ 1−m(m+1)/(2Y)−mH_m(Y)/Y−n/B.
If T≥B, the same lower must be nonpositive. For m=floor(√Y/log Y) this is ≥1−1/C−o, so T<B eventually. Let D=max_{T≤t≤B}A(t) log t/t. By exact partial summation,
  D[1/log B+log(log B/log T)] ≥ 1−1/C−o + m/T.
In a polynomial sparse-peak subsequence n≤Y^{p+o(1)}, 1/2≤p<1, we have log B≤(p+o)log Y, log T≥(1/2−o)log Y. Thus for p>1/2,
  liminf_{subsequence} sup_{a_m≤t≤C A(Y)} A(t)log t/t ≥ (1−1/C)/log(2p).
For p=1/2 the same supremum diverges for every fixed C>1. At any sharper actual log T/log Y≥q>1/2 replace 2p by p/q; if p≤q divergence or impossibility (p<q contradicts T<B). The key strengthening is that compensatory density must arise below O(A(Y)), potentially a polynomially smaller scale than Y, not just somewhere in [sqrt Y,Y]. Taking C arbitrarily large after a fixed-C estimate almost removes the numerator loss, but changes the upper endpoint by a fixed factor. This imposes a local anti-oscillation condition: polynomial sparse target peaks cannot coexist with a uniformly small normalized density on their linked lower window. It does not exclude compensatory dense peaks, and neither original pointwise limit is closed. No priority claim.

Exact diagnostic on true sequence through 80000, five target ceilings and C=2,3,4; 15/15 nontrivial exact old/cross/high/middle coverage counts and harmonic/integral comparisons passed.

## R1004 — universal forward rank-mass barrier before a compensation reservoir is filled

To address oscillation, use actual cumulative mass and all rank cuts instead of a value ceiling (R1003), and the entire target [1,Y] including singleton rather than only an octave (R1000). This gives an unconditional bound on rapid upward jumps in the future rank trajectory until the required lower harmonic reservoir is filled. It does not exclude arbitrary oscillations.

For Y,n=A(Y), low rank m<n and arbitrary m≤b≤n, define H_i=max{h≤n−i:P_{i+h}−P_i≤Y}, decreasing in i. Discard from [1,Y] every target with an old-only rep of endpoint ≤m (≤m(m+1)/2) and every target having a crossing rep across m (≤mH_m). For all remaining targets actual greedy provides a tail-only rep. Those whose chosen reps lie entirely between ranks m+1 and b have count ≤Y[F(a_b)−F(a_m)] by fixed start and length bound Y/a_i. All tail reps with endpoint >b consist of crossing b (≤(b−m)H_b) and entirely later starts (≤Σ_{i=b}^{n−1}H_i). Consequently for every b simultaneously,
  (b−m)H_b+Σ_{i=b}^{n−1}H_i ≥ Y[1−F(a_b)+F(a_m)]−m(m+1)/2−mH_m.
Since H_i≤H_b for i≥b, if the right side G_b is positive,
  H_b ≥ ceil(G_b/(n−m)), and P_{b+ceil(G_b/(n−m))}−P_b ≤Y.
This is a deterministic forward rank-mass barrier for real greedy. It is stronger than a value threshold because it detects a fast cumulative increase over the next several ranks even if a_{b+1} itself is small.

In particular choose m=floor(√Y/log Y); cost m(m+1)/(2Y)+mH_m/Y=o(1), with no density assumption. For every cut b where F(a_b)−F(a_m)≤1−δ for fixed δ>0, there must be at least (δ−o)Y/(n−m) further ranks, whose total is ≤Y. If L=floor((δ/2)Y/n) and L→∞ (sparse scale), this includes a_{b+floor(L/2)}≤(4/δ+o)n by monotonicity. Therefore even at arbitrary intermediate rank cuts, a rapid jump to much greater than n is impossible until harmonic mass almost one has accumulated. Conversely, define b_ε as the least b≥m with H_b≤εY/(n−m), which exists at n. Then F(a_{b_ε})−F(a_m)≥1−ε−o. The compensation window may now end at actual early jump rank b_ε rather than fixed Cn; use R1003's partial summation to place a required density peak in that shorter window. For example if the next floor(εY/n)+1 terms after a rank b already sum>Y, H_b≤floor(εY/n), forcing this near-unit harmonic reservoir by b. The inequality is full-history, so R998's locally saturated countermodel does not satisfy it. This is a new all-cut near-unit barrier connecting actual fast growth events to earlier compensatory density, but the compensation can still occur and no global prohibition established. Both original limits remain open.

Exact diagnostic through 60000, six internal rank cuts per five ceilings; 30 checks, 20 positive G_b, all exact cumulative sum horizon conditions passed (harmonic deficit real comparison by numerical evaluation, analytic proof exact).

## R1005 — global logarithmic exponent profiles and explicit obstruction to exponent-only closure

Instead of another cutoff refinement, extract a global necessary shape theorem from actual coverage, then test whether it alone can eliminate oscillations. It cannot: a scale-dyadic stepped profile satisfies these exponent conditions. This identifies precisely why purely exponent-level monotonicity/compensation arguments are insufficient.

Take any base sequence X_j→∞. By diagonal subsequence on positive rational u, extract limits of log A(X_j^u)/log X_j, and define f(u) by their right-continuous monotone extension (right limit, including at jumps). At continuity points u the original scaled counts converge by rational squeeze. We have u/2≤f(u)≤u, the first from complete difference pair capacity, the second A(t)≤t. At each continuity s with f(s)<s, call Y_j=floor(X_j^s), n_j=A(Y_j), m_j=floor(√Y_j/log Y_j), T_j=a_{m_j}, B_j=Cn_j with fixed C>1. R1003 ensures F(B_j)−F(T_j)≥1−1/C−o. Pass to subsequence with log T_j/log X_j→τ (bounded since T_j≤B_j eventually). Then τ≥s/2, τ≤f(s), and f(τ)≥s/2 by A(T_j)=m_j and rational upper squeeze. Partial summation with D_j=sup_{T_j≤t≤B_j}A(t)/t gives D_j≥c/(1+log(B_j/T_j))≥c'/log X_j. Pick t_j nearly maximizing this D_j and pass to limit v=lim log t_j/log X_j∈[τ,f(s)]. Since A(t_j)≥c' t_j/(2log X_j), rational upper squeeze gives f(v)≥v, hence f(v)=v. Thus every sparse continuity s has an exponent-one contact
  v∈[r_0(s/2), f(s)], where r_0(z)=inf{u:f(u)≥z};
  in particular v≥s/2.
This is a global shape condition on all subsequential exponent limits, not an independence/random assumption. It implies no contact-free interval (a,b) with b>2a: select continuity s between 2a and b, then f(s)<s and [s/2,f(s)]⊂(a,b), contradiction.

A second shape constraint uses actual cumulative sum inverse K. Define r(s)=inf{u>0:f(u)+u≥s}, with s/2≤r(s)≤2s/3 by profile bounds. Then lim_j log K(X_j^s)/log X_j=s−r(s). Indeed for any value cutoff X_j^u, K is at least min(A(X_j^u),floor(X_j^{s-u})) (all such earliest terms ≤X_j^u) and at most A(X_j^u)+X_j^{s-u} (later terms each >X_j^u). Take continuity u just above r for lower exponent s−u, just below r for upper exponent s−u, then let u→r; strict crossing holds on either side even at profile jumps. R999's true middle population product (A(C A(Y_j))−K(Y_j/2−1))(K(Y_j/2−1)+1)≥cY_j on sparse scales (apply with X=Y_j/2, fixed sufficiently large C) gives
  f(f(s)) + s−r(s) ≥ s, hence f(f(s))≥r(s).
For the inner count the upper right-continuous squeeze is sufficient even if f(s) is a jump location. Constant factors in target/key cutoffs do not affect these inverse exponents, by the same squeeze.

**Exponent-only counterprofile:** define f(u)=2^k for 2^k≤u<2^{k+1}, k∈Z, using right continuity. It obeys u/2≤f(u)≤u, has contacts at every dyadic power, and for a sparse s∈(d,2d), d=2^k, f(s)=d, r_0(s/2)=d, so the required contact v=d exists. Also r(s)=s−d/2 if d<s<1.5d, and r(s)=d if 1.5d≤s<2d; hence f(f(s))=d≥r(s). Thus all these global exponent constraints allow repeated density-exponent drops arbitrarily close to 1/2 between contacts. This monotone profile is even obtainable at continuity s from a generic counting function defined by filled bursts [M_k/10,M_k] with M_k=2^{2^k} (round endpoints; use X_j=M_j), but that is not avoidance-valid or greedy, and no assertion is made that it satisfies all exact real-density/harmonic constraints. It only shows the exponent-level system is not sufficient for closure. The next needed ingredient must involve actual arithmetic structure within contact plateaus or a proof of incompatibility at finer-than-exponent density scale. Both original limits remain OPEN. No numerical diagnostic needed for this exact analytic profile; simple piecewise formula provides a fully checkable model.
