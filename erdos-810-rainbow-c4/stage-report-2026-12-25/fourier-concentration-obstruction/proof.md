# quantitative translation-support obstruction in any finite abelian group

Let G be a finite abelian group of order N, let D be a subset of size m=δN,
and suppose a,b:D→G are injective, a(d)+b(d)=d and for distinct d,e,
at least one of a(e)+b(d), a(d)+b(e) lies outside D. This is precisely the
translation-equivariant rainbow-rectangle condition of translation-equivariant-mappings. It is not
assumed in the general Erdős problem.

**Weighted packing theorem.** For any nonempty S⊂G, s=|S|, define
r(h)=|S∩(S+h)|, B(h)=|{d∈D:d+h∉D}|. Then
`m²s²/N - ms ≤ 2 Σ_h r(h) B(h)`.
In particular for normalized Fourier coefficients on G and μ the uniform
probability on S,
`Σ_χ |f̂(χ)|² (1-|E_{u∈S}χ(u)|²) ≥ δ²/2 - δ/(2s)`,
where f=1_D.

Proof: write P(x)=Σ_d 1_{a(d)+S}(x). Cauchy gives Σ_x P(x)²≥(ms)²/N.
Expand: Σ_x P(x)²=ms+Σ_{d≠e}r(a(e)-a(d)).
For every ordered distinct pair put h=a(e)-a(d). Its two mixed sums are
d+h and e-h. Thus 1≤1_{d+h∉D}+1_{e-h∉D}. After multiplication by r(h)
and summation the two terms are identical on interchanging d,e, since
r(-h)=r(h). For fixed h and d, there is at most one e with the requisite
a(e)=a(d)+h, by injectivity. The first term is therefore bounded by
Σ_h r(h)B(h), proving the real inequality. No assumption about how the
injections are chosen, no asymptotic exchange. Fourier: B(h)/N =
δ-E_x f(x)f(x+h). Plancherel and the fact that r(h)/s² is the law of the
difference of two independent uniform S elements give the claimed result.

**Subgroups.** For any subgroup H⊂G of size s, choosing S=H shows
`Σ_{χ∉H^⊥}|f̂(χ)|² ≥ δ²/2 - δ/(2s)`.
Equivalently, if p_C=|D∩C|/s for cosets C of H,
E_C p_C(1-p_C)≥δ²/2-δ/(2s).
If D differs from a union of H cosets by ηN points, the variance is at most
η: p(1-p)≤min(p,1-p)≤ distance to the chosen coset indicator.
Therefore η≥δ²/2-δ/(2s). This is a quantitative robust obstruction for
arbitrary group subgroups and arbitrary choice of a,b, not just intervals.

**Fourier concentration obstruction (all finite abelian groups).**
Fix δ≥ε>0. Suppose a subset of K characters contains all but at most
ε²/8 of the Fourier L² energy of f. Divide the circle into J equal angular
bins, with J≥8π/√ε (a fixed integer depending only on ε). Partition G by
the K bin labels, and choose a largest cell S, so s≥N/J^K.
For each selected χ, all χ(u),u∈S lie in an arc length 2π/J, so rotating
by the bin midpoint gives real part at least cos(π/J). Thus
1-|E_S χ|² ≤ sin²(π/J) ≤ π²/J² ≤ ε/64.
Weighted loss on selected coefficients is ≤(ε/64)δ≤δ²/64;
loss on the unselected is ≤ε²/8≤δ²/8. Together ≤9δ²/64.
If s≥4/ε, the lower bound is at least 3δ²/8, a contradiction.
Hence N/J^K <4/ε, or K>log_J(εN/4).
In particular no constant-density translation-invariant construction can
have its indicator approximated to squared L² error ε²/8 by a fixed
number of Fourier modes; logarithmically many significant modes in
this aggregate sense are required. (No individual coefficient lower
bound is asserted.)
For elementary abelian 2-groups one can take the annihilator of the K
chosen characters; its size is ≥N/2^K, giving the sharper coefficient
base 2. Since no Fourier concentration condition is known for arbitrary
D, neither this nor translation-equivariant-mappings proves the original conjecture.

The complementary case of dispersed Fourier energy remains unresolved.
