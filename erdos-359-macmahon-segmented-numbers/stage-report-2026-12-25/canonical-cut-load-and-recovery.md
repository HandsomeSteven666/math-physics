# Inverse-value cut loads and genuine canonical repair

**Author:** Xiuzhi Yang  
**Status:** AI-assisted research in progress; neither original pointwise limit of Erdős #359 is proved. The following are exact inequalities and equivalences. Finite computations do not imply global growth.

## Inverse-value cut load and equivalent pointwise targets

Both original pointwise growth limits remain unproved. This section gives equivalent inverse-value load targets, uniform localization, and a true-mex canonical/overlap decomposition. The equivalences alone hold for all strictly increasing positive integer sequences; the singleton separation and complete canonical charge use actual greediness.

Let a_i be the greedy sequence, P_0=0, P_j=sum_{r=1}^j a_r. For cut s>=1 define
W_s=sum_{0<=i<s<=j<infinity} 1/(P_j-P_i).
A selected value has only its singleton representation; every positive integer has a representation, and the earliest terminating rank is unique because positive prefix sums strictly increase. All inequalities below hold for finite truncations as upper bounds as well.

### Uniform convergence and two-sided bound

Put h=j-s>=0 and d=s-i in [1,s]. Since a_r>=r,
P_j-P_i >= (j-i)(i+j+1)/2 >= (d+h)(s+h)/2.
Thus W_s <=2 sum_{h>=0} 1/(s+h) sum_{d=1}^s 1/(d+h).
For 0<=h<s, the double sum of 1/(d+h) is <=2s: group by d+h and each group contributes at most one. This part is <=4. For h>=s the inner sum is <=s/h and sum_{h>=s}h^(-2)<=2/s, so this part is <=4. Hence W_s<=8 uniformly, and in particular converges. For L>=2, the tail j>Ls is <=4s sum_{j>Ls}j^(-2) <=4s/floor(Ls). When Ls is integral this is <=4/L; in general use <=8/L (or <=4s/floor(Ls)). This uniform truncated tail is relative to s, not an assertion that truncation at a fixed absolute rank works simultaneously for all cuts.

For s>=2 put b=a_floor(s/2). At least half the terms in any crossing block have index >=floor(s/2), because j>=s. Thus P_j-P_i >= (j-i)b/2, and also >=(j-i)j/2. For s<=j<2s the previous d,h grouping gives <=4s/b. For j>=2s sum_{i=0}^{s-1} 1/(j-i)<=2s/j. The remaining contribution is at most 4s sum_{j>=2s} 1/(j max(b,j)) <=4s/b (2+log_+(b/s)); split at b, using the integral comparison for decreasing reciprocal sums. Therefore
s/(4 a_(2s)) <= W_s <=16 (s/b)(1+log_+(b/s)).
The lower bound comes from 0<=i<=floor(s/2) and s<=j<=2s: at least s^2/2 pairs and denominators <=2s a_(2s).

Consequences for the ORIGINAL two limits:
1. a_n/n -> infinity iff W_s ->0. Forward follows from the upper bound and z^(-1)(1+log z)->0. Conversely if infinitely a_n<=C n, take s=floor(n/2), so 2s<=n, a_(2s)<=Cn; lower bound gives a fixed positive W_s for arbitrarily large s. More strongly for every integer s in [ceil(n/4),floor(3n/4)], take i=0,...,floor(n/4)-1 and j=ceil(3n/4),...,n. For n>=20 there are >=n^2/25 such pairs, and their denominators are <=Cn^2. Thus the whole middle cut band has W_s>=1/(25C). This does not establish that such dense peaks stop.
2. For every c>0, a_n/n^(1+c)->0 iff for every eta>0, W_s>=s^(-eta) for all sufficiently large s. Forward use c=eta/2 and the lower bound, absorbing fixed constants. Reverse: if some c>0 and epsilon>0 have infinitely a_n>=epsilon n^(1+c), use s=2n and b=a_n. The function (1+log z)/z is decreasing on z>=1; the upper bound then gives W_(2n)=O_{epsilon,c}(n^(-c) log n), contradicting the W lower bound with eta=c/2. No polynomial growth upper bound is needed for this implication. Together the desired limits are equivalent to W_s->0 and log W_s/log s->0 (uniform boundedness supplies the upper side).

### Value localization

For t=P_j-P_i<=epsilon s^2 crossing s, h'=j-i<=2epsilon s. There are at most h' pairs of length h' crossing s, and 1/t<=2/(h's). So the sum of these small-value loads is <=4epsilon. For t>Ms^2 and M>=4, split j>Ls at L=sqrt(M), where the tail is <=8/L; and j<=Ls, where there are <=Ls^2 pairs, each reciprocal <1/(Ms^2). Total <=9/sqrt(M). If L is integral the bound improves to 5/sqrt(M). These estimates are uniform for every s, and apply separately to each nonnegative load below. The cut target cannot be achieved merely by manipulating very short or arbitrarily far values.

### True canonical and union split

For finite q>=s, W_s(q) counts all pairs ending <=q. Let C_s(q) count only the earliest representation of each positive t in D_q. This is the same earliest representation as in the full sequence. Let U_s(q) count 1/t only once if ANY representation of t ending <=q crosses cut s. Thus 0<=C<=U<=W. For q->infinity, each of the three converges monotonically, bounded by W_s. The two differences are nonnegative and converge as well (not both need be monotone).
For label t, sort the representations (i_k,j_k] by increasing end j_k. Starts are strictly increasing because P_(i_k)=P_(j_k)-t. Their actual cumulative-coordinate intervals [P_(i_k),P_(j_k)] have equal length t. The union length is exactly
t+sum_{k>=2} min(t,P_(j_k)-P_(j_(k-1))).
This follows by adding the new interval: previous rightmost end is P_(j_(k-1)), so the new part is the entire interval if disjoint, otherwise the right-hand excess. Shared endpoints have zero length.
Integrate over the actual partition cells (P_(s-1),P_s] with lengths a_s. Then
sum_{s<=q} a_s W_s(q)=q(q+1)/2,
sum_{s<=q} a_s C_s(q)=|D_q|,
sum_{s<=q} a_s(U_s(q)-C_s(q))=sum_t sum_{k>=2} min(1,(P_(j_k)-P_(j_(k-1)))/t),
sum_{s<=q} a_s(W_s(q)-U_s(q))=sum_t sum_{k>=2} [1-min(1,(P_(j_k)-P_(j_(k-1)))/t)].
Hence raw redundancy splits exactly into nonoverlap/extension and overlap charge (not a pair-energy bound). All sums finite. If restrict every load to label t<=T and take q=A(T), full mex guarantees all T integers have an actual canonical witness by q; consequently the first two masses are R(T) and T, respectively. Selected labels contribute precisely their singleton cell with weight 1/a_s, and no redundancy. This use of full mex cannot be inferred for an arbitrary convex sequence.

Singleton uniqueness gives j_k-j_(k-1)>=2 and i_k-i_(k-1)>=2 for all equal-label consecutive witnesses: if either difference of indices were 1, equality of the two cumulative endpoint shifts would express an actually selected a_r as a different nonempty consecutive block, including the possibility of a different singleton, both impossible. The two index ranges cannot be identical, since i<j and equal shifts with shared interval endpoints would force initial and final labels zero. Thus the union-extension contribution for each repeated witness is >= min(1,(a_(j_(k-1)+1)+a_(j_(k-1)+2))/t). In particular a duplicate with t<=H a_(j_(k-1)+1), H>=2, has extension charge >=2/H. The sum of these lower bounds is a true additional constraint, but it is much smaller than the total redundancy and does not prove a global bound on W_s, C_s, or the two redundant channels.

### Reproducible check and limitation

replay.js directly runs exact mex to q=1200 (a_q=3828, P_q=2218300), enumerates all actual 720600 pairs and 586151 distinct labels. Each representation is counted once; canonical assignment by increasing end; union contribution directly extends its cumulative interval; verifies singleton rank separation and every extension lower bound. Actual overlap charge 49393.919136, union extension charge 85055.080864; sum equals raw redundancy 134449. The singleton forced extension lower bound 3082.577372 is insufficient to dominate. Finite floating point checks concern only these weighted sums, not the exact mex or pair count. At s=400 finite raw W=.610839052, canonical=.515487840, extension=.047964647, overlap=.047386565: both redundant channels genuinely remain. These are finite examples, not asymptotic evidence for either original limit.

The equivalences/localization supply a new bounded inverse-value functional with explicit tail control. What is missing is a GREEDY-specific independent vanishing estimate on W_s and lower bound preventing polynomial decay (or on its canonical and union components); uniform boundedness, raw mass, singleton separation, and nonnegative splitting are not such estimates. Both original limits are still OPEN.

## Canonical pure-later repair and nested forward recharge

Neither original pointwise limit is proved. The following uses full greedy mex, not merely a convex raw count, and gives an independent necessary condition when the the cut-load lemma inverse-value cut load is small.

Notation: a_j is the true increasing greedy sequence, P_j=sum_{i<=j}a_i, D_s its difference support, A(T)=#{j:a_j<=T}, H_s(T)=#{1<=t<=T:t not in D_s}. E(t),I(t) are the true earliest terminating rank and corresponding start-prefix rank. Since the sequence is increasing, all t<=T have E(t)<=A(T). This follows directly from full mex (the prefix after all selected values <=T covers [1,T]). Earliest start is unique by strict prefix monotonicity. W_s=sum_{i<s<=j}1/(P_j-P_i) as in the cut-load lemma. Finite canonical cut load C_s(T)=sum_{t<=T:I(t)<s<=E(t)}1/t<=W_s.

### Actual repair cohorts and source-side peeling

Take integer T>=1, ranks s<=r<=A(T), and let B=H_s(T)-H_r(T). Exactly B labels have s<E(t)<=r. For such label either I(t)<s (crossing old cut) or I(t)>=s (purely after cut). The number of crossing labels is at most T times the sum of their reciprocals, which is <=T C_s(T). Denote the actual crossing sum of reciprocals by V_{s,r}(T); it is <=C_s(T). There are at least B-T V genuine old-hole labels with purely later canonical witness. This is not a claim about all new raw labels being fresh.

For any purely later canonical label whose first term rank is j=I(t)+1>s, the witness has length h with h a_j<=T. For a fixed start j there is at most one raw block of each length, hence at most floor(T/a_j) distinct candidates. Consequently
sum_{s<j<=r}1/a_j >= B/T - V_{s,r}(T).
For r=A(T), B=H_s(T), and this is a genuine forward repair inequality involving W_s. If s>A(T) then H_s(T)=0 and no nontrivial assertion is made.

More strongly fix ANY finite depth d>=0 (can depend on s,T), any real K_0,...,K_(d-1)>=1, and recursively set p_0=r, p_(k+1)=min(p_k,A(K_k p_k)). If p_k=0 use p_(k+1)=0. Initially retain exactly the pure later canonical cohort. At stage k retain only starts j<=p_k. A lost start j>p_(k+1) has a_j>K_k p_k; if p_(k+1)=p_k there are no losses. In the other case each such j allows <=T/(K_k p_k) raw lengths, and there are at most p_k possible starts. So at most T/K_k actual labels are lost at this stage. Already removed labels are not charged again. At the end all retained labels are actual oldest witnesses, with s<j<=p_d and at most T/a_j possibilities for each j. This proves the fully quantified inequality
V_{s,r}(T)+sum_{k<d}1/K_k+sum_{s<j<=p_d}1/a_j >= (H_s(T)-H_r(T))/T.
Empty sums are zero, and one may replace V by C_s(T) or W_s to obtain weaker valid bounds. This is source-side peeling, not shrinking the actual terminating prefix to p_d: all retained witnesses still end by original r and may end much later than p_d. No raw counts are treated as distinct fills; they merely upper-bound the actual canonical subsets.

### Application to true terminal span (self-contained earlier the terminal-hole lemma bound)

For s>=512, H_s(P_s)>=P_s/512. Recall proof: the band (P_(m-1),P_m] of length a_m contains no label from rows ending before m. Row m gives at most K(a_m-1)+1<=sqrt(2a_m)+1 labels, where K(x)=max{j:P_j<=x}. Row m+h, h>=1, needs a start prefix point P_i in an interval of width a_m with left endpoint P_(m+h)-P_m>=h a_m. Such points have successive gaps >=sqrt(h a_m), because P_i<=i a_i<=a_i², and later adjacent prefix gaps only grow. Thus through rank s the band has >=a_m-[sqrt(2a_m)+1]-(s-m)-2sqrt(a_m(s-m)) holes. For a_m>=256 and s-m<=a_m/64 this is >=a_m/2. Apply to the last floor(s/128)>=s/256 disjoint bands; they contain at least P_s/256 total length by increasing a_m, giving the stated bound.

Take T=P_s,r=A(T), and p_k as above. This is legitimate since each of first s terms<=P_s. For every s>=512,
W_s+sum_{k<d}1/K_k+sum_{s<j<=p_d}1/a_j >=1/512.
If W_s<=1/2048 and sum 1/K_k<=1/2048, the forward harmonic recharge is >=1/1024. In particular p_d>=s+a_(s+1)/1024 (the number of included ranks times 1/a_(s+1) bounds their mass). For fixed depth d choose e.g. all K_k=2048*max(1,d). No interchange of fixed-depth limits: the inequality is uniform for any finite d, but adaptive choices must respect the explicit sum of losses. For all sufficiently high sparse-growth peaks a_n>=epsilon*n^(1+c), c>0 (if the SECOND conjecture fails), the cut-load lemma at s=2n gives W_s=O(n^-c log n)<1/2048. Thus every such finite nested forward cutoff at T=P_(2n) must have p_d>=2n+a_(2n+1)/1024. In particular it requires many actual pure later source ranks. This condition is not a contradiction and permits very distant future recovery.

Under the FIRST conjecture A(x)=o(x), the cut-load lemma gives W_s->0, so the recharge holds for every sufficiently large s. Moreover for any fixed d with the above loss bound,
p_d/a_s -> infinity.
Indeed if p_d<=M a_s along a subsequence for fixed M, split the included terms at L a_s (L>1 fixed). Those <=L a_s number <=A(L a_s)=o(a_s), and each reciprocal <=1/a_s. The others number <=M a_s, contributing <=M/L. Choose L arbitrarily large, contradicting recharge >=1/1024. This proof applies even if the depth varies with s and losses satisfy the same bound. In particular A(P_s)/a_s->infinity and A(min(P_s,K A(P_s)))/a_s->infinity for a large fixed K. This is conditional on the FIRST conjecture and yields no proof of either one.

The exact overlap cohort version at arbitrary r gives a same-target disjoint-slab inequality. If s_0<s_1<...<s_l<=A(T), the cohorts with s_i<E(t)<=s_(i+1) are distinct. Their retained pure starts lie within (s_i,s_(i+1)] (indeed capped further), so the harmonic intervals are disjoint. One can add the inequalities with separate V, losses, and actual H differences. The telescope on the right is at most H_s0(T)/T<=1, not a growing lower bound. For different target scales T_i=P_(s_i), disjointness of retained starts (hence labels) follows if s_(i+1)>=p_d(s_i); under the first conjecture this gives successive positive harmonic recharge intervals, but the global reciprocal series is known to diverge, so there is no exhausted budget. No general disjointness is asserted.

### Disjoint value windows and actual start reuse

Even without separated source intervals, one can ensure labels do not repeat by using separated value windows. For any of finitely many cuts s>=512 with W_s<=1/2048, take T=P_s and restrict to t in (T/2048,T]. Old holes outside that window number <=T/2048, and crossing old holes <=T/2048. Thus at least T/1024 old holes in this upper window have true pure later canonical witnesses (using terminal H_s>=T/512). For cuts with T_next>2048 T, these windows are disjoint, so each such label can be charged once by 1/T<=1/t. For a fixed first term rank j>s of a pure later witness, t<=P_s<=P_(j-1), and raw labels from start j-1 have successive gaps >=a_j. Their total inverse-label weight for t<=P_(j-1) is at most sum_{h<=P_(j-1)/a_j}1/(h a_j)<=(1+log j)/a_j, using P_(j-1)<=j a_j. Hence if there are M such separated cut windows,
M/1024 <=sum_{j in union of actual used first ranks}(1+log j)/a_j.
This bound accounts for all reused starts, but the logarithmically weighted reciprocal resource can diverge. The argument has not established a stronger bounded charge per start; earlier/sparser cuts may reuse the same true source.

Actual finite counterexamples: t=1735 has true canonical (303,305], a genuine non-singleton old hole at both s=200 (P_s=54189) and s=300 (P_s=124273), with the same pure later witness. Also disjoint half-upper value windows (P_200/2,P_200] and (P_400/2,P_400] contain actual pure canonical old-hole labels 51434=(P_917-P_899) and 112635=(P_938-P_899). Both use start prefix index 899. This disproves generic disjoint-window start injection, not the specific choice of 2048-separated extreme scales.

### Exact finite replay

replay.js generates actual greedy values and canonical witnesses through 600000. For six actual cuts s=100,...,600 with T=P_s it verifies genuine hole, crossing and pure partition; both first-moment inequalities; all 48 nested peel tests (two caps: full A(T) and minimal rank repairing half the holes; four initial K values 2,4,16,2048; second K=2), every actual loss bound, and each retained harmonic capacity. It finds both explicit reuse examples. At s=600,T=522013 there are H=375965 holes; 37122 crossing ones (inverse reciprocal charge .121486860), 338843 true purely later; full after-cut harmonic mass 1.393636569. The minimal half-repair cap r=4538 has 150873 pure canonical repairs, drops to 117290 at first-rank cap p1=2572, then 81242 at p2=1540, with 36048 actual second losses. This verifies the actual finite decomposition, not applicability of asymptotic small-W hypotheses at finite scales.

Main open issue: the inequalities force true forward nested recharge when W_s vanishes or is polynomially small, but do not independently force W_s->0 or W_s>=s^{-o(1)}. Because genuine recovery intervals may grow very far and share roots unless explicitly separated, no contradiction with the full required limits is established.

## Reverse load injection and actual transport

Both original pointwise limits remain open. This is a direct reverse relation between the the cut-load lemma inverse-value load and true the canonical-repair lemma pure later repair, using actual canonical witnesses and no root injection assumption.

Notation as before: true greedily selected increasing a_i, partial sums P_i, A(T), H_s(T), earliest endpoint E(t), start prefix I(t). Complete mex supplies E(t)<=A(T) for each t<=T. W_s=sum_{0<=i<s<=e}1/(P_e-P_i). Write U(s,m)=sum_{s-m<=i<s<=e}1/(P_e-P_i) for 0<=m<=s, with U(s,0)=0. Finite endpoint cap r may equally be imposed on these loads whenever all considered canonical witnesses end<=r.

### Near-old-start cut loads

For s>=1 and 1<=m<=s, set d=s-i in [1,m], h=e-s>=0. Since a_i>=i,
P_e-P_i >= (d+h)(s+h)/2.
For 0<=h<m, group d+h to bound sum of reciprocal factors by 2m. For m<=h<s use sum_d 1/(d+h)<=m/h, whose sum is <=1+m log(s/m). Divide by s+h>=s and multiply by 2. For h>=s use 2m/h² and sum<=4m/s. Combining (and absorbing 1<=m) yields
U(s,m) <= 12(m/s)(1+log(s/m)).
This holds for the infinite load, and proves uniform convergence for fixed s. Also, directly using P_e-P_i>=(h+1)a_s (all those terms indexed from s up) for 0<=h<=a_s, and >=h²/2 afterwards, gives U(s,m)<= (m/a_s)(3+log(a_s+1)). This second bound at m=s is useful for isolated high a_s, without a lower bound on a_floor(s/2).

### True endpoint injection, arbitrary value T

Assume a_(s+1)<=T<=s a_(s+1), s>=1, integer T. If T<a_(s+1), full mex gives H_s(T)=0, so no assertion needed. Let mp=floor(T/a_(s+1))<=s, mc=min(s,floor(2T/s)); then mp<=mc. Use Up=U(s,mp), Uc=U(s,mc), both <=W_s. 
Take any finite cohort of actual canonical labels F with t<=T, I(t)>=s, E(t)>s; they are genuine holes of D_s (because their earliest end exceeds s). They may also be restricted by an end cap r and any number of the canonical-repair lemma source-side peeling steps, provided every retained label obeys these requirements. Let N=|F| and let all its first ranks j=I(t)+1 lie in (s,b], so b>=s if nonempty.
At each actual endpoint e>s, every such block consists only of terms >=a_(s+1), and has length <=mp. Distinct t at the same e have distinct start indices, so there are m_e<=mp<=s labels. Assign those m_e labels bijectively to distinct old start-prefix slots k=s-1,...,s-m_e, independently for each e. Each assigned pair (k,e) is an ACTUAL raw positive block crossing s, and all such pairs are different, because we used distinct k at fixed e. Moreover P_s-P_k<=m_e a_s<=mp a_s<=T. Consequently
Up >= sum_{t in F} 1/(P_E-P_s+T)
   >= sum_{t in F} 1/(P_I-P_s+2T).
This is a true injection into weighted raw edges, not an assumption that different raw labels are fresh. The second inequality uses t=P_E-P_I<=T. The denominators are relative cumulative distances from the genuine old cut, not ranks; no condition P_s=T is necessary. The weaker W_s>=sum_F 1/P_E also follows by simply bounding assigned denominator P_e-P_k<=P_e.

For comparison the crossing OLD canonical cohort with I(t)<s<E(t) and t<=T has s-I<=E-I<=2T/s from a_i>=i; these witnesses lie in Uc, so their number <=T Uc. We use Up and Uc separately as upper bounds; their underlying edges can overlap, so never claim the two injections have disjoint resources.

### Actual inverse moment and source-peel constraint

Write b_j=#labels F starting at j divided by T. The start-length bound gives 0<=b_j<=1/a_j, sum b_j=N/T. The injection proves a genuine Stieltjes-type transport inequality
sum_{s<j<=b} b_j/(2+(P_(j-1)-P_s)/T) <= Up.
In particular (i) at most (Lambda+2) T Up labels in F have P_I-P_s<=Lambda T, and (ii) P_b-P_s >= (N/(T Up)-2)T for N>0. The latter follows since P_I<=P_b. If N>=theta T and Up<=theta/8, then with Lambda=theta/(4Up), at least theta T/2 labels have actual canonical start beyond P_s+theta T/(4Up). Their actual first ranks (after the same nested peeling, if applied) therefore carry reciprocal mass >=theta/2, restricted to just these far positions.

For Cauchy, each start j yields at most T/a_j labels and P_(j-1)-P_s<= (j-s-1)a_j. Thus
sum_F(P_E-P_s+T) <= sum_F(P_I-P_s)+2TN
                   <= T L(L-1)/2+2TN, L=b-s>=0.
From inverse denominators and Cauchy,
N² <= Up [T L(L-1)/2+2TN].
Solving the quadratic and weakening L(L-1)<=L² yields N<=2T Up+L sqrt(T Up/2). The statement is trivial for N=0. If N>=theta T and Up<=theta/4, then L>=theta sqrt(T/(2Up)). This is an actual reverse lower bound on the number of new first ranks, in addition to the canonical-repair lemma harmonic recharge.

For any r between s and A(T), the true newly repaired cohort has size H_s(T)-H_r(T). Discard crossing old canonical labels at cost <=T Uc. Apply arbitrary the canonical-repair lemma finite depth with p0=r, p_(k+1)=min(p_k,A(K_k p_k)), K_k>=1. The true pure labels lost per step are <=T/K_k, each only charged once. If p_d<s, the final cohort is empty and set L=max(0,p_d-s)=0. The reverse inequality therefore gives
H_s(T)-H_r(T) <= T Uc+T sum_{k<d}1/K_k+2T Up+max(0,p_d-s) sqrt(T Up/2).
For d=0, r=A(T), using Uc,Up<=W_s, obtain
H_s(T) <= 3T W_s +(A(T)-s) sqrt(T W_s/2).
This is an explicit greedy constraint even for interior target windows, not merely a raw load reformulation.

For T>=P_s within the upper restriction T<=s a_(s+1), the terminal-hole lemma terminal holes imply H_s(T)>=T/512 for s>=512: H_s(P_s)>=P_s/512 and all t>P_s old holes. In particular T=P_s is valid (unless T<a_(s+1), impossible for s>=512 by the terminal-hole conclusion; mex is <=P_s+1 but terminal holes ensure <=P_s). If W_s+sum1/K_k <=1/1024, at least T/1024 pure labels remain, independently of first-limit assumptions. If also Up is sufficiently small, both far-coordinate and reverse rank bounds hold with theta=1/1024. For every fixed d one obtains the combined forward nested harmonic and reverse load constraints at polynomial high-growth peaks. The direct U upper bound at m=s, a_s>=epsilon*s^(1+c) (a SECOND-limit failure), gives W_s=O(s^-c log s), so these constraints apply at s itself, not only at 2s.

### Subquadratic target and strict comparison with ordinary raw capacity

If T=o(s²) with T>=a_(s+1), then mp<=mc=O(T/s) and Uc,Up=O((T/s²)(1+log(s²/T))) ->0 uniformly, regardless of whether W_s vanishes. If a fixed fraction of labels are genuine newly repaired holes, after small peeling loss a fixed fraction must be pure with cumulative start beyond P_s+Omega(T/Up), at least the displayed s²/log(s²/T) scale. However the elementary per-start raw cap already forces many such starts >s+c*a_(s+1), and hence cumulative displacement Omega(a_(s+1)²), which in this subquadratic regime is stronger than the displayed lower based just on the universal upper bound for Up. No breakthrough is claimed there. The reciprocal injection can be stronger when the ACTUAL Up is much smaller than its universal upper bound, or when its detailed transport measure is combined with other information; it does not magically supersede ordinary row/length capacity. The new feature is the explicit exact reverse load relation with actual first-rank mass and arbitrary depth, not a claim of improved asymptotic growth exponent.

### Across-cut reuse

For geometric separated terminal scales T_k=P_(s_k) with T_next>=lambda T, lambda>1, form any retained actual pure cohorts as above; they may reuse identical labels or starts across cuts. For a fixed first rank j used at cut k, j>s_k so P_(j-1)>=T_k. Its weighted inverse charge in the Stieltjes relation is
b_(j,k) T_k/(P_(j-1)+T_k) <= T_k/(a_j P_(j-1)).
Summing over all such k (even if same canonical label participates repeatedly) is <=lambda/((lambda-1)a_j) by the geometric spacing. Thus this WEIGHTED load charge has bounded source reuse across these scales. This does not bound the unweighted pure repair mass across cuts: the canonical-repair lemma gives actual shared start reuse, including disjoint value windows. Also the weighted total reciprocal resource may diverge and the individual inverse charges can be tiny when sources are distant. No global contradiction follows.

### Actual replay

The script directly generates the true sequence and earliest witnesses through 150000. Twelve actual windows for cuts 50,100,200,300 use T=max(a_(s+1),4s), 12s and P_s; each tests full actual cutoff and half-hole repair cutoff, each with unpeeled and twice-peeled source caps (K=2). Every actual label in each pure cohort is explicitly assigned to a distinct old raw slot at the same endpoint, checked for support and denominator bound; the numerical load, Cauchy, source sum, far count and global hole inequality are verified. For s=300,T=3600, H=968, crossing=2, mp=4, mc=24, finite Up=.024920369, Uc=.104995548, W=.669581158. Full cap q=1124 has 966 true pure labels, of which only 18 start within cumulative 2T of P_s; twice-peeled b=492 retains303. For s=300,T=P_s=124273, H=87774, crossing=9304, finite Up=.469414340, W=.824919856; full pure N=78470, inverse relative total .066908303 and injected actual weight .117106151. Twice-peeled b=7675 retains53592. These finite results verify the mechanisms, not any asymptotic W hypothesis.

Neither original limit is proved. Weighted inverse-charge control does not prevent widely separated genuine pure later recovery. The remaining obstacle is an independent constraint on these future resources.

## Recovery measure and global budget comparison

Neither original pointwise limit is solved. This section establishes positive logarithmic mass of genuinely near-linear selected ranks after anomalously small W, and proves that the global harmonic-weighted cut load is equivalent, up to absolute constants and controlled endpoints, to the known divergent selected reciprocal resource. Thus the attempted finite cumulative budget cannot be obtained from this load itself. Exit this recovery route rather than refine constants.

Notation: a_j is the true increasing greedy sequence, P_j its partial sums, W_s=sum_{i<s<=e}1/(P_e-P_i) of the cut-load lemma, A(X)=#{a_j<=X}. C_s, U_s denote canonical-only and one-per-label union cut loads (the cut-load lemma; not the local-start load U(s,m) of the reverse-load lemma). We use a_i>=i and full mex. the cut-load lemma proves W_s<=8 and W_s>=s/(4a_(2s)); the latter also holds s=1 directly.

### Actual forward rank recovery, positive logarithmic mass

By the canonical-repair lemma, for s>=512, target T=P_s, p0=A(T), and any finite peeling depth with p_(k+1)=min(p_k,A(K_k p_k)), K_k>=1, the actual true pure-after-s canonical labels initially include at least H_s(T)-T W_s and lose at most T/K_k at each step, retaining start rank j<=p_d. Terminal H_s(P_s)>=T/512. If W_s+sum1/K_k<=1/1024, at least theta T retained labels remain, theta=1/1024. Hence their true harmonic first-rank resource satisfies sum_{s<j<=p_d}1/a_j>=theta. More generally the same following result holds for any actual pure-after-s cohort at target T=P_s with N>=theta T labels, true first rank<=b, where b<=A(T); then take b in place of p_d.

Remove the first L=floor(theta a_(s+1)/2) ranks after s. Their total reciprocal weight <=L/a_(s+1)<=theta/2, leaving sum_{j0<=j<=b}1/a_j>=theta/2, j0=s+L+1 and in particular j0<=b. Put r0=floor(j0/2), r1=floor(b/2) and define B_r=r/(4a_(2r)), r>=1. It is an ACTUAL inverse-growth parameter, always B_r<=1/8 and W_r>=B_r. Each r has at most two j with floor(j/2)=r, and a_(2r)<=a_j. Thus
sum_{r0<=r<=r1} B_r/r = (1/4) sum_{r0<=r<=r1}1/a_(2r) >= (1/8)sum_{j0<=j<=b}1/a_j >=theta/16.

Let Hlog=1+log(r1/r0); then sum_{r0..r1}1/r<=Hlog. With eta=theta/(32 Hlog), those r with B_r<eta contribute <=theta/32 to the displayed weighted sum. Therefore the actual set G={r0<=r<=r1:B_r>=eta} contributes >=theta/32, and since B_r<=1/8,
sum_{r in G}1/r>=theta/4.
These are true even selected ranks k=2r satisfying
a_k/k=1/(8 B_r)<=4Hlog/theta,
with sum_{k in 2G}1/k>=theta/8. This is stronger than merely finding one later small term.

For fixed theta>0 and s large with a_(s+1)>=4/theta, L>=theta a_(s+1)/4, so r0>=theta a_(s+1)/8. Also r1<=A(P_s)/2<=P_s/2<=s a_s/2. Thus r1/r0<=4s/theta. Consequently for any finite depth satisfying the loss budget above, all its true retained first ranks are confined to s<j<=p_d, yet that interval contains a genuine later collection of even ranks k with harmonic mass>=theta/8 and a_k/k<=4(1+log(4s/theta))/theta, at k>=Omega_theta(a_(s+1)). No upper bound on the distance between a_sparse rank and all these later recovering ranks stronger than the given interval is asserted. The statement remains valid with variable finite peeling depth as long as total losses satisfy the explicit bound. the reverse-load lemma gives W_s<= (s/a_s)(3+log(a_s+1)); if the SECOND conjecture fails with a_s>=epsilon*s^(1+c) infinitely, W_s is polynomially small at those s and the recovery above applies (fixed depth and sufficiently large K_k). Such a polynomially sparse term therefore forces later actual log-linear ranks of positive harmonic measure, but this does not exclude widely separated isolated sparse peaks. Under the FIRST conjecture W_s->0 this same recovery applies at every large cut. This is conditional, not a proof of either.

### Global load budget equals the divergent reciprocal budget

For any integers 1<=M<=N and L>=2,
(1/8)sum_{j=2M}^{2N+1}1/a_j <= sum_{s=M}^N W_s/s
 <=12 sum_{j=max(1,floor(M/2))}^{floor(LN/2)}1/a_j +8/L+1_{M=1}.

Lower: W_s/s>=1/(4a_(2s)), including s=1; pair consecutive terms 2s,2s+1 using monotonicity. Upper: all nonnegative, so sum by actual raw endpoint e>=M and start i<e. Inner weight for any pair is sum_{M<=s<=min(N,e), i<s}1/s. If 2<=e<=LN, bound by H_e-H_i<=1+log(e/(i+1)). Put a_mid=a_floor(e/2). For i<=floor(e/2), P_e-P_i>=(e/2)a_mid. Sum of the displayed log upper bound over all i<e is <=2e, by integral comparison for log(e/x) on [0,e]. Thus these starts contribute at most 4/a_mid. For i>e/2, h=e-i, inner weight<=2h/e and denominator>=h a_mid. Sum over starts <=2/a_mid. Entire row <=6/a_mid. At most two e have given floor(e/2), giving the main upper bound. Row e=1 contributes at most 1 if M=1. For e>LN>=2N, any contributing i<N<e/2, denominator>=e*a_floor(e/2)/2>=e²/8. The sum over all i<N of the inner weights is exactly sum_{s=M}^N s/s=N-M+1<=N. Tail <=8N sum_{e>LN}1/e²<=8/L. This also audits all infinite tails uniformly. No return of a conditional first-limit premise.
In particular, choosing M=1,L=2 and comparing all j<=N, the global sum of W_s/s is finite iff sum1/a_j is finite, and their partial sums are comparable up to absolute constants and an additive constant. The true sequence has divergent sum1/a_j, derived directly from full coverage: for all t<=T, there is a start j with at most floor(T/a_j) possible lengths. If sum1/a_j converged, discard finitely many early starts, whose number of actual blocks of sum<=T is O(sqrt(T)) per fixed start from a_i>=i; choose tail reciprocal sum<1/2. Total raw blocks then <T eventually, violating full coverage. Thus no unconditional finite harmonic W budget can be used to force the rare recovery peaks to terminate. This proves the structural reason to stop that line, not just failure of one constant. The localized comparison also rules out treating a change of cutoff as eliminating the entire tail without the explicit error.

### Uniform local modulus and unconditional anti-gap

For s<r=s+d<=2s, the raw blocks crossing just s (not r) have i<s<=e<r. Write h=e-s<d and k=s-i in [1,s]. Their inverse masses sum <=(2/s)sum_{h=0}^{d-1}sum_{k=1}^s1/(k+h) <=(2d/s)(2+log(s/d)); group k<=d with h<d (<=2d) and sum k>d by integral. The blocks crossing just r have starts i>=s and are contained in the reverse-load lemma local U(r,d), bounded by 12(d/r)(1+log(r/d)). Together symmetric-difference weight <=20(d/s)(1+log(s/d)). Consequently absolute differences of W_s,W_r, C_s,C_r, and one-per-label U_s,U_r each satisfy this uniform bound. For C only canonical interval contributes; for U a label with different crossing indicator must have at least one raw interval crossing exactly one cut. Hence this is not an invalid assumption of monotonic canonical/union loads. Finite endpoint truncations satisfy the same modulus, and tail bounds give the infinite version.

If W_s>=1/2048, choose an absolute delta>0 small enough that 20 delta(1+log(1/delta))<=1/4096. For all sufficiently large s, all r in [s,s+floor(delta s)] then have W_r>=1/4096, giving a fixed positive sum W_r/r on that interval. If W_s<1/2048, use the actual terminal repair recovery above with d=0, theta=1/1024. Its r interval lies inside [floor(s/2),P_s/2], and weighted W mass >=theta/16. Since mex a_s<=s(s-1)/2+1 (the first s-1 rows have at most (s-1)s/2 positive sums), P_s<=s³ for s>=1. Thus unconditionally for every sufficiently large s, the interval [floor(s/2),s³] has at least an absolute positive harmonic W mass. One can choose disjoint such windows by s_next=2(s³+1), implying sum_{r<=N}W_r/r>=c log log N eventually. This recovers a lower budget consistent with, not stronger than, the earlier reciprocal divergence/lower results. The anti-gap exponent 3 and fixed harmonic mass do not eliminate isolated polynomially low W values or establish pointwise second limit. Positive first-limit failure W spikes can also remain rare and still comply.

### Exact replay and status

The JS regenerates true greedy selections and first witnesses through 600000. It enumerates all pairs through q=1200 to build raw, canonical and union cut functions, validates 1,080,000 local modulus inequalities, every localized budget upper/lower test (three endpoint-tail parameters each), and 24 actual pure canonical cohort recoveries on six terminal cuts with full/half-repair end caps and two source peeling levels. Finite bounds use true rectangular lower B_r for recovery even when W_s is not small; the asymptotic threshold need not apply to these finite cuts. For s600,T522013, cap115399, twice-peeled b25669 retains235415 actual pure labels, theta=.450975359, r0=502,r1=12834, tail harmonic .880509191, weighted B sum .110121934, good-r logarithmic measure 3.242288364. Local budget example M500,N600 finite q1200 gives .094027091, rigorous lower .007226286. No extrapolation from numerics.

Conclusion: the cut-load lemma--588 establish true full-mex two-way cut constraints, including polynomially low W forcing actual later near-linear rank mass, but global weighted W and reciprocal budgets are provably comparable and diverge. No accumulation contradiction is available. Both conjectures remain OPEN. The comparison explains why this weighted budget itself cannot rule out isolated peaks.
