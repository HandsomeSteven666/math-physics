# R120 — Singular-mode capacity for random fooling matchings
December 23, 19:15 Beijing. Strengthens the R119 negative spectral test by using the matching constraints, rather than treating the covariance as an arbitrary positive matrix with bounded trace.

Keep R119's retained random partial matching matrix M, mean R and q=E|I|. Let A=U diag(s_i)V^T be an SVD of the host. Write B=U^T M V, D=E B. In singular-mode coordinates the full conflict operator X->AX^TA has negative basis vectors (E_ij-E_ji)/sqrt(2), i<j, with magnitudes s_i s_j. Put
w_ij=Var((B_ij-B_ji)/sqrt(2)) for i<j, symmetrically w_ji=w_ij.
The exact quadratic identity of R119 gives q-r^THr=tr(T Cov M); ignoring its nonnegative spectral contributions yields
sum_{i<j} s_i s_j w_ij >= r^THr-q >= alpha^4 n^2/(16L^2)-n.

The row/column structure of a partial matching implies M M^T=diag(row membership indicators) and M^T M=diag(column membership indicators). Let rho_x=Pr(row x is used), gamma_y=Pr(column y is used). Then
sum_j Var(B_ij)=sum_x rho_x U_xi^2 - ||R^T U_i||^2,
sum_j Var(B_ji)=sum_y gamma_y V_yi^2 - ||R V_i||^2.
Since Var((X-Y)/sqrt(2)) <= Var(X)+Var(Y),
sum_{j != i} w_ij <= d_i,
d_i = sum_x rho_x U_xi^2+sum_y gamma_y V_yi^2 - ||R^T U_i||^2-||R V_i||^2 - 2 Var(B_ii) <=2.
In addition each w_ij<=L from R119 and sum_{i<j} w_ij<=q. Unlike the unrestricted Ky Fan mode budget, the total variance attached to a single left/right singular-mode pair index cannot exceed 2. In particular many negative products sharing the same top singular index cannot independently receive full covariance mass.

A useful fractional weighted matching upper bound now follows: for any nonnegative z_i satisfying z_i+z_j>=s_i s_j for every distinct pair,
sum_{i<j} s_i s_j w_ij <= sum_i z_i d_i.
Combining with the earlier positive lower bound gives an explicit infeasibility certificate whenever such dual weights have total cost o(n^2). Choosing z_i=s_i^2/2 gives sum_i s_i^2 d_i/2, often better after actual marginal restrictions. For sorted singular values and any k, a simpler general bound on cross pairs with i<=k<j is 2s_{k+1} sum_{i<=k}s_i; tail pairs have total budget <=sum_{i>k} s_i^2. This controls modes that share a dominant singular vector, not just the number of top negative eigenvalues.

In a square biregular host A with degree d=s_1>0, choose U_1=V_1=ones/sqrt(n). Then B_1j=(1/sqrt(n)) sum_{y used} V_yj and B_j1=(1/sqrt(n)) sum_{x used} U_xj. The summed centered variances over j>=2 each are at most (1/n) sum Var(membership indicator)<=1/4. Hence d_1<=1/2 for this actual variance bound, and the leading-mode negative contribution is <=s_1 s_2/2 instead of <=2s_1 s_2. For perfect random matching (or fixed row and column membership in this coordinate choice) it is identically zero. These bounds are fully independent of any spectral mixing assumption.

This develops a strict mechanism to exclude purported constructions whose covariance budget depends on repeating a dominant singular mode. It does not force a contradiction for arbitrary dense hosts with broad spectral tails, and therefore does not close the original problem. The original problem remains open.