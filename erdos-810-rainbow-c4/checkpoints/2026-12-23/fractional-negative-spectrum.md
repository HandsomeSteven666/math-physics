# R119 — Negative-spectrum budget of the ambient weighted conflict operator
December 23, 19:05 Beijing. This is a new necessary spectral test from the fractional-overlap reformulation R118; it is not a global solution.

Let A be the 0/1 adjacency matrix of any bipartite host with sides of size at most n (pad with isolated vertices). Its edge-indexed symmetric matrix H has H_(x,y),(u,v)=A_(x,v) A_(u,y) for occupied edges (x,y),(u,v). In particular diagonal entries are 1; pairs sharing an endpoint have H=1. A fooling matching I (independent in the actual ambient conflict graph) satisfies v_I^T H v_I=|I|. Suppose a R118 distribution has sum p_e >= alpha n and sum p_e^2 <= K, where p_e=Pr(e in I). Put L=max(1,2K/alpha). Discard all edges with p_e>L/n from each drawn matching; these discarded marginals sum at most Kn/L, and the remaining marginals r have sum at least alpha n/2 with r_e<=L/n. Denote the retained random indicator vector by v and its expectation by r, q=E|I_ret|<=n. Extend r by zeros to all cells.

Let W=n r/L (entrywise in [0,1] and bounded by A), with mean at least alpha/(2L). Then
r^T H r = (L/n)^2 sum_(x,u,y,v) W_xy W_uv A_xv A_uy >= (L/n)^2 sum W_xy W_uv W_xv W_uy >= alpha^4 n^2/(16 L^2).
The last inequality is the weighted bipartite C4 Sidorenko inequality, two applications of Jensen: sum_x,u (sum_y W_xy W_uy)^2 >= n^-2 (sum_y (sum_x W_xy)^2)^2 >= n^-4 (sum_xy W_xy)^4. All sums include coincident indices, as H does.

C=E[(v-r)(v-r)^T] is positive semidefinite; trace C<=q<=n. For any f, f^T C f<=E[(sum_{e in I_ret} f_e)^2]<= n sum r_e f_e^2<=L ||f||_2^2 by Cauchy and |I_ret|<=n, hence 0<=C<=L Identity.
Since tr(H C)=q-r^T H r <= n-alpha^4 n^2/(16L^2), if negative eigenvalue magnitudes of H are mu_1>=mu_2>=...>=0 (pad zero), then
sum_j mu_j <u_j,C u_j> >= alpha^4 n^2/(16L^2)-n.
Each coefficient is between 0 and L and their sum at most n. Greedy linear-program maximization yields
L sum_{j<=floor(n/L)} mu_j + (n-L floor(n/L)) mu_{floor(n/L)+1} >= alpha^4 n^2/(16L^2)-n.
Also mu_1 >= alpha^4 n/(16L^2)-1. Thus only the largest O(n) negative spectral modes suffice to test for the necessary macroscopic budget; a host whose sum of this many negative magnitudes is o(n^2) cannot realize the fractional criterion at any fixed alpha,K.

For a direct upper bound on those modes, full-cell T is the self-adjoint map on n-by-n real matrices X given by X -> A X^T A. If A=U diag(s_i) V^T, under X=U Y V^T this becomes Y -> diag(s_i) Y^T diag(s_i). It has eigenvalues s_i^2 on diagonal basis, plus +s_i s_j and -s_i s_j on symmetric and antisymmetric bases, i<j. H is its principal compression to occupied cells, so interlacing bounds mu_j by the j-th largest distinct-index product s_i s_j (with multiplicity). Therefore sum of top ceil(n/L) such products must be Omega(n^2) in any dense solution.

This is exact for arbitrary host and partial independent matchings, not an assumption of full perfect color permutations. It provides a spectral dual infeasibility diagnostic and retains the bounded-marginal second-moment freedom of R118. It does not yet exclude hosts with enough negative spectrum (including many random-looking full spectra).

The original question remains open. This checkpoint records a partial spectral obstruction, not a claimed solution.
