# An unconditional nested pointwise growth bound

**Author:** Xiuzhi Yang  
**Status:** AI-assisted mathematical research draft. Neither original limit of Erdős problem 359 is proved. The following estimates are partial deterministic deductions; computational replay checks finite cases and is not proof of asymptotic statements.

Notation: \(a_j\) is the actual increasing greedy sequence, \(P_0=0\), \(P_j=\sum_{i\le j}a_i\), \(D_j=\{P_k-P_i:0\le i<k\le j\}\), with \(a_1=1\) and \(a_{j+1}\) the least positive integer outside \(D_j\). Write \(A(x)=\#\{j:a_j\le x\}\), \(K(x)=\max\{j:P_j\le x\}\), \(K_+(x)=\min\{j:P_j\ge x\}\), and \(f(x)=a_{K_+(x)}\) for positive x. Every positive integer is eventually represented, and selected labels have only their singleton representation. The original two limits are \(a_n/n\to\infty\) and \(a_n/n^{1+c}\to0\) for every \(c>0\).

Two versions are proved: the stronger one uses the published Coppersmith–Phillips finite-density bound, and a weaker version is wholly elementary and self-contained. Constants are deliberately generous.

## Preliminary elementary bounds and audit of prior quadratic input

For integer N≥1, let k=A(floor(N/2)). The k−1 adjacent two-term sums of the selected entries ≤N/2 are strictly increasing, each ≤N and each globally nonselected by singleton uniqueness. Therefore A(N)+k−1≤N (trivial if k=0). Also k≥A(N)−ceil(N/2); hence A(N)≤(3/4)N+O(1). Thus a_j≥(4/3)j−O(1), P_j≥(2/3)j²−O(j). For f(t)=a_{K_+(t)} with k=K_+(t), use the correct inequality P_{k−1}<t (not the other direction of P_k≥t), so k²≤(3/2+o(1))t.

Strong version: Appendix A below proves limsup a_j/j²≤16713/100000 using the Coppersmith–Phillips singleton-unique density theorem (SIAM J. Discrete Math. 9 (1996), 173–177, DOI 10.1137/S0895480193244139). This does not assume the first limit or regular variation. Combining with the elementary P_{k−1} lower bound just proved gives limsup f(t)/t≤(3/2)(.16713)=.250695. Thus f(t)≤.252t for all sufficiently large integer t.

## Self-contained quadratic input for weaker version

For completeness the weaker result below needs only d=3/4 from the preceding elementary density argument. Suppose the limsup of a_{m+1}/m² exceeds λ, where 0<λ<1/2. Fix ε>0 and infinitely many m with a_{m+1}>(λ+ε)m². Every label in [λm²,(λ+ε)m²] is represented by the first m entries. For a start i that hits this interval, let j be its first endpoint crossing λm². Its representation count in the window is at most 1+εm²/a_j, since subsequent increments ≥a_j. With u=i/m, w=(j−i)/m, the integer gap inequality P_j−P_i≤(j−i)a_j−(j−i)(j−i−1)/2 gives a_j/m≥λ/w+w/2−O(1/m). The global a_j≥j/d−O(1) gives simultaneously a_j/m≥(u+w)/d−O(1/m). Set
g_λ(u)=min_{0<w≤1−u} max((u+w)/d, λ/w+w/2).
Consequently exact coverage, summation of this representation upper bound (overcounting repeats safely), division by εm², and the Riemann sum yield 1≤∫_0^1 du/g_λ(u). The reciprocal error is uniform because g≥λ, and 1/g extends continuously to zero at u=1 from g≥λ/(1−u). The strict increasing/exponential precision is not needed.

Put c=1−d/2. The two expressions intersect at the positive root w_* of c w²+u w=dλ. Since w_*≤sqrt(dλ/c)<sqrt(2λ), the decreasing second expression dominates below root, and the increasing first dominates above; the constrained optimizer is min(w_*,1−u). At u=0 its root is w0=sqrt(dλ/c)<1. Boundary root wb∈(0,1) solves wb−(d/2)wb²=dλ, and transition u=1−wb; existence and uniqueness follow from its increasing left side on [0,1], since c>dλ for d=3/4, λ<1/2. In the interior substitute u=dλ/w−c w, from w0 down to wb; du=−(dλ/w²+c)dw. Thus
I1=∫_wb^w0 (dλ+c w²)/(w(λ+w²/2)) dw
=d log(w0/wb)+(1−d)log((λ+w0²/2)/(λ+wb²/2)).
The remaining boundary contribution I2=∫_0^wb w/(λ+w²/2)dw=log((λ+wb²/2)/λ). Using λ+w0²/2=λ/c and λ+wb²/2=wb/d gives
I1+I2=−(d/2)log(dλ)−c log c.
Therefore limsup a_{m+1}/m²≤exp(−2/d)c^(−2c/d)/d, by continuity and strict decrease of integral in λ. The elementary raw difference bound provides limsup≤1/2 so the allowed λ range suffices; (m+1)/m asymptotic shift harmless. At d=3/4 the cube of this coefficient equals (64/27)e^(−8)(8/5)^5. It is strictly below (.203)^3 because
Σ_{j=0}^{17}8^j/j! > (64/27)(8/5)^5(1000/203)^3,
an exact rational inequality checked independently: partial sum numerator 1058598901380644864 / denominator 355687428096000 versus target numerator 2097152000000000 / denominator 705832903125. This is a lower bound for e^8 by positive remaining series terms. Thus elementary C<.203 unconditionally. The preceding correct cumulative inverse bound gives limsup f(t)/t≤1.5*.203=.3045, hence f(t)≤.305t for all sufficiently large integer t. This entire weak input is self-contained.

## Adaptive maximal L removes the first-limit assumption

Fix sufficiently large integer X. Let L be the largest integer 0≤L≤floor(X/2) such that L<f(X−L). It exists as f positive. L→∞ as X→∞ since every fixed L eventually satisfies. Suppose f(t)≤c0 t eventually, with c0=.252 (strong) or c0=.305 (self-contained). Since X−L≥X/2 large, L<c0(X−L), hence L<c0 X/(1+c0), strictly below the cap by a linear margin. The next integer choice L+1 fails, yielding **f(X−L−1)≤L+1**, even across jumps of f. Define W=X−L−1≥X/(1+c0)−1, k=K_+(W). Then k=A(f(W))≤.75(L+1)+O(1), and P_k≥W. Let Y=floor((1+η)X), D=K(Y). Since averages P_j/j are nondecreasing, if D≥k then P_D/D≥P_k/k≥W/k and D≤Yk/W; if D<k the same inequality is trivial as Y>W. In particular
limsup D/L ≤ (3/4)(1+c0)(1+η).
With c0=.252, η=1/64, right side=.953671875<.96. With c0=.305, η=1/128, right side=.986396484375<.99. Thus the respective eventual ratios D/L≤.96 and D/L≤.99 are rigorous, not from first-limit asymptotics. Also W≥ceil(X/2) eventually, so L≥f(ceil(X/2))−1. No implicit smoothness of f or selected sequence.

## Uniform long-lag loss even if Z/D is small

The exact all-integer residual path/complete mex reasoning applies to every T∈[X,Y] with this fixed L: L<f(X−L)≤f(T−L), and X−L>0. We recall details to ensure no omitted assumptions. Prefix n=A(T−1) covers all t<T. Define v(u)=min(n,K(P_u+T)), d=v−u≥1, r=P_u+T−P_v≥0 for 0≤u<n. Zero visits at unselected T are permitted. The strict increase of a_j gives v(u+1)−v(u)∈{0,1}, so lag nonincreasing, same-lag positive low visits contiguous and decrease by a_{u+d}−a_u≥d. Each r∈[1,L] occurs: represent T−r in prefix n, then the next term after witnessing endpoint (if any) exceeds r since its index≥K_+(T−L); thus the endpoint is v(u). This uses genuine all-label coverage, and validates the path even with zero residuals. For any H≥1 and M>0, classify visits with d≥H, 1≤r≤L. First low visits in each lag at most D−H+1 if H≤D. Fast same-lag transitions (decrease≥Md) at most (L−1)Σ_{d=H}^D1/d / M. Slow transitions have unique endpoint rank v (v increases by one at each such transition, never decreases globally), and a_v<T/d+Md≤Y/H+MD. Hence if Y/H+MD≤Z, the number of distinct positive residuals admitting ANY long witness ≤D−H+1 +(L−1)Σ1/d/M +A(Z). If H>D no such witness and the bound is exactly zero. Subtracting these counts from L is safe even when residuals have multiple reps.

Let C>1 integer, Z=a_{floor(ε_0 L)} with fixed 0<ε_0<1 and X large enough rank positive. It satisfies A(Z)=floor(ε_0 L); also Z≤X−1 because all L low residuals at cutoff T=X have one per distinct origin, so A(X−1)≥L. Choose H=ceil(CY/Z) and M=(1−1/C)Z/D. Both are well-defined even M<1. Then Y/H+MD≤Z. If H≤D, the elementary D²≤2Y gives
D/H≤DZ/(CY)≤2Z/(CD)=w, w≥1.
The harmonic sum is at most 1+log(D/H)≤1+log w. Thus fast fraction
(1/M)Σ_{d=H}^D1/d ≤ (2/(C−1))(1+log w)/w ≤2/(C−1),
since (1+log w)/w decreases on [1,∞). No assumption Z/D→∞ required. In H>D case all long counts zero, whatever M does.

Finally choose T_j=X+jL for j=0,..,floor((Y−X)/L), including the first predecessor strip [X−L,X−1]. Their L-length strips are disjoint even when L exceeds Y−X, and total length JL>Y−X with J=floor((Y−X)/L)+1. Every strip label with no long witness has genuine representation length <H ending at actual term ≤Y−1. A pair (end,length) determines the label, so across these disjoint strips the number of such labels ≤(H−1)A(Y−1).

Strong constants: η=1/64, ε_0=1/100, C=401. For all sufficiently large X, D/L≤.96. Long labels fraction ≤.96+.01+2/400=.975, even including overcounted first/fast/slow contributions. Therefore at least .025L short-only labels per strip, safely ≥L/50. JL>Y−X≥X/128 for large X. Since H−1<CY/Z, 
A(Y) ≥ X/[6400(H−1)] > XZ/(6400·401Y) ≥ Z/2606500.
In particular, with these generous constants,
a_{floor((f(ceil(X/2))−1)/100)} ≤ a_{floor(L/100)} ≤ 3,000,000 A(floor(65X/64)).
UNCONDITIONAL for all sufficiently large X. No first-limit premise.

Self-contained constants: η=1/128, ε_0=1/1000, C=2001. Now D/L≤.99 and long fraction≤.99+.001+.001=.992, short ≥.008L safely ≥L/200. JL>Y−X≥X/256. H−1<CY/Z yields A(Y)>Z/(51200·2001·129/128)=Z/103251600. Hence eventually
a_{floor((f(ceil(X/2))−1)/1000)} ≤ 110,000,000 A(floor(129X/128)).
No reliance on any earlier research or external theorem beyond the explicit elementary proof above.

## Pointwise nested growth consequences, not original closure

For the stronger version let m=A(Y), B=A(3,000,000m). The chosen Z≤3,000,000m implies floor(L/100)≤B, so f(W)≤L+1≤100B+100≤200B for B≥1. Since W≥X/2 and P_k≤k f(W), k=A(f(W))≤A(200B), one gets
X≤400 A(3,000,000 A(Y))·A(200 A(3,000,000 A(Y))).
All hypotheses now unconditional for large X. Similarly weak elementary constants give coefficient 4000, inner 110,000,000 and second 2000. Choosing X=floor((a_{n+1}−1)/(65/64)) makes Y≤a_{n+1}−1, m≤n and X comparable a_{n+1}; hence eventually
a_{n+1}≤800 B_n A(200 B_n), B_n=A(3,000,000 n).
This refines earlier universal square inverse when the second count is sparse. For actual high peak a_{n+1}≥c n^p, c>0,p>1, it forces B_n A(200B_n) ≥c n^p/800. Thus B_n≥c' n^{p/2} and either B_n>n^{p/2+δ} or the secondary value scale 200B_n has A(200B_n)≥(c/800)n^{p/2−δ}; relative logarithmic exponent there is at least (p/2−δ)/(p/2+δ)−o(1). This is a genuine two-level precursor dichotomy under irregular growth, not assuming exponent exists. It does not remove the possibility of isolated high waves backed by nearlinear earlier sources. For a hypothetical fixed power-order A(X)=X^{α+o(1)}, the unconditional coupling entails α²(1+α)≥1, without the first premise (the earlier stage report's arbitrary-depth estimate gives the stronger conclusion α=1 when a fixed exponent exists). No claim of stronger pointwise exponent bound here.

## Exact replay and remaining limits

Replay actual greedy through 150000, maximal L via binary search, boundary f(W), convex D inequality, every positive predecessor label at adaptive cutoffs in X=200,1000,5000,20000,60000 for both constant sets, including H>D, M<1, n=A(T−1) and zero residuals. Third test variant C=8,Z=X exercises H≤D with actual nonzero long/slow visits, exact fast universal bound and unique endpoint/length across disjoint strips. In strong X60000,Y60937,L578,D211,J2, Z8,H3054468>D, 1156 different short labels and 5 zero visits; active test H9 yields 440 short-only and 716 long labels (760 slow long visits), all checks passed. Finite chosen Z rank in tiny samples is clamped to ≥1 for diagnostic only, no impact on eventual theorem. Independently checks exact rational exponential comparison. These finite cases are not evidence for asymptotic constants; all asymptotic inequalities above proved separately. Neither original limit is proved, and the nested coupling by itself has no demonstrated way to exclude irregular growth envelopes. 


## Appendix A. Quadratic coefficient for the stronger numerical version

The only external input here is Coppersmith and Phillips, *On a Question of Erdős on Subsequence Sums*, SIAM Journal on Discrete Mathematics 9 (1996), 173–177, [DOI 10.1137/S0895480193244139](https://doi.org/10.1137/S0895480193244139). For increasing selected integers in [1,x] with the exclusion that no selected term is a sum of two or more consecutive earlier terms, their upper bound gives
\[
 A(x)\le d x+O(\log(x+1)),\quad d=\frac23-\frac1{512}=\frac{1021}{1536}.
\]
The actual full prefix has precisely this exclusion. The elementary quadratic upper bound then gives \(a_j\ge j/d-O(\log(m+1))\) uniformly for \(j\le m\).

Use the same terminal-window argument in the self-contained quadratic input above, replacing its fixed error by \(e_m=O(\log m/m)\). The integral computation is unchanged: write \(c=1-d/2\), and \(I(\lambda)=-(d/2)\log(d\lambda)-c\log c\). If \(a_{m+1}>(\lambda+\varepsilon)m^2\) for infinitely many m with fixed positive lambda and epsilon, define an active start's first reaching endpoint j(i), \(u_i=i/m,w_i=(j(i)-i)/m,v_i=u_i+w_i,b_i=a_{j(i)}/m,C_i=1/b_i\), and zero C_i for inactive starts. The actual whole window coverage implies mean C_i≥1−o(1). Also \(C_i\le Q_\lambda(u_i)+O(e_m)\), where \(Q=1/g\) and g is the minimized envelope in the quadratic argument.

We prove strict coefficient bound \(\lambda=16713/100000\), improving the uncoupled integral root by enforcing the shared actual endpoint profile. Set \(\tau=.003\), and call i good if \(C_i\ge Q_\lambda(u_i)-\tau\). Take windows \(U_1=[.02,.04],U_2=[.25,.27]\). All decimals in this appendix denote exact rationals. The optimizing intersection \(w_*(u)\) is interior in both windows; \(v_*=u+w_*\) increases since \(v_*'=1-w_*/(u+2cw_*)>0\). The signs of \(c(v-u)^2+u(v-u)-d\lambda\) at the four pairs \((u,v)=(.02,.413),(.04,.420),(.25,.511),(.27,.524)\) are respectively negative, positive, negative, positive, by rational substitution. Thus on U1, \(.413<v_*<.420,w_*<.400,g=v_*/d<.633\), and on U2, \(.511<v_*<.524,w_*<.274,g<.790\).

For a good start, \(b_i\le g/(1-\tau g)\). The increase over g is <.0013 in U1 and <.002 in U2. The increasing part of the envelope gives \(v_i\le v_*+d(b_i-g+e_m)\). The decreasing part \(\lambda/w+w/2\) gives \(v_i>.410\) for U1 (otherwise its increase from the minimum is at least \(.003(\lambda/.400^2-.5)>.00163\)), and \(v_i>.509\) for U2 (otherwise at least \(.002(\lambda/.274^2-.5)>.00345\)). Thus any good starts in both windows have \(.410<v_1<.422\), \(.509<v_2<.526\), \(b_1<.635\), \(b_2>.509/.665-e_m\). In particular \(i_2<j_1<j_2\).

The actual shared endpoint profile introduces a strict loss in the second block. Since integer gaps are at least one, for \(i_2<r\le j_1\),
\[
a_r\le a_{j_1}-(j_1-r)=a_{j_2}-(j_2-r)-B_m,\quad
B_m=a_{j_2}-a_{j_1}-(j_2-j_1).
\]
For other r in the second block the ordinary endpoint bound applies. The rational bounds give \(B_m/m>.509/.665-.635-(.526-.410)-e_m>.014\) eventually. At least .140m entries of the second block are before j_1. Hence its normalized mass loses more than .00196. On the other hand, its ordinary endpoint-envelope mass \(w_2 b_2-w_2^2/2+O(1/m)\) is at most \(\lambda+\delta[(1-d)w_*+dg]+\delta^2dc+o(1)\) with \(\delta=.002\): use \(b_2\le g+.002\), \(w_2\le w_*+d\delta+o(1)\), and monotonicity in w over this range. Substitution of \(w_*<.274,g<.790,1-d<.336,d<.665,c<.668\) puts the increase below .0013. The actual shared loss .00196 contradicts the first-reaching mass at least \(\lambda m^2\). Thus at least one window has no good start.

Consequently the mean C_i is at most \(I(\lambda)-.003(.02)+o(1)\). The finite rational certificate in the companion replay verifies \(1.00004368<I(\lambda)<1.00004369<1.00006\): for rational x=dλ and c, it evaluates \(2\sum_{n=0}^{80}z^{2n+1}/(2n+1)\), \(z=(x-1)/(x+1)\), with error bounded by \(2|z|^{163}/(163(1-z^2))\). This contradicts mean C_i≥1−o(1). Therefore the asserted coefficient upper bound follows. The argument provides an explicit partial quadratic coefficient, not a subquadratic limit.

The nested bound and stronger numerical coefficient use this appendix; the separate elementary version above does not.
