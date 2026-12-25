# high additive energy of the partial mapping is incompatible with dense rainbow translation models over F_2

Let V=F_2^n, N=2^n. The actual translation-equivariant-mappings legal model has D⊂V, a,b:D→V
injective, a(d)+b(d)=d; for distinct d,e the crossed sums cannot
both belong to D. All constants below are uniform in the maps.

**Affine-agreement theorem.** For every ε>0, when n is sufficiently
large depending only on ε, no such model has a subset Y⊂D of size
≥εN on which a(d)=Ld+c with L:V→V linear and c fixed.

Define E={(u,v)∈V²: Lu+(I−L)v∈Y}. Its density is |Y|/N:
(u,v)=(h+v,v) implies Lu+(I−L)v=Lh+v, which runs through V
once for each h. Regard V² as {00,01,10,11}^n. Density Hales–Jewett
for alphabet 4 gives a combinatorial line in E for sufficiently large n.
Writing h as the nonzero indicator vector of its variable coordinates,
the four words are exactly (u,v),(u+h,v),(u,v+h),(u+h,v+h).
Their four images under the linear map are x, x+Lh, x+(I−L)h, x+h,
where x=Lu+(I−L)v. All are in Y. Put d=x,e=x+h. They are distinct.
On Y, a(d)=Ld+c, b(d)=(I−L)d−c, so the actual two crossed sums
are x+Lh and x+(I−L)h. Both in D contradict legality. This argument
does not assume L or I−L is invertible; it only uses the actual
agreement on Y. The same proof applies F_p^n with fixed p using
alphabet p² and the four letters (0,0),(1,0),(0,1),(1,1) within
the line. This is a theorem about the original graph subclass, not an
artificial relaxation.

**Energy consequence over F_2.** Let Γ={(d,a(d)):d∈D}⊂V² and
E_+(Γ)=#{(g1,g2,g3,g4)∈Γ⁴:g1+g2=g3+g4}.
For any sequence of legal models with n→∞,
E_+(Γ)/N³→0. More generally, for every κ>0 there is a dimension threshold
depending on κ alone beyond which E_+(Γ)<κN³.

Proof by contradiction at κ fixed. Since |Γ|=|D|≤N and E_+(Γ)≤|Γ|³,
we have |Γ|≥κ^(1/3)N. Also E_+(Γ)≥κ|Γ|³. The standard
Balog–Szemerédi–Gowers theorem yields Γ'⊂Γ, |Γ'|≥c_κN,
|Γ'+Γ'|≤K_κ|Γ'| for positive constants depending only on κ.
The now-proved characteristic-two polynomial Freiman–Ruzsa theorem
gives a subgroup H≤V², |H|≤|Γ'|≤N, and at most C_κ translates
covering Γ'. Some coset z+H contains at least c_κ/C_κ * N points
Γ'' of Γ'. Put α=c_κ/C_κ. The projection π onto the first V
coordinate is injective on Γ'' and so |πH|≥αN. Its vertical
kernel W={w:(0,w)∈H} has order |H|/|πH|≤1/α.
Choose a linear section of π:H→πH, writing it as (d,L_0 d)
on πH. Then H={(d,L_0 d+w):d∈πH,w∈W}. Extend L_0 to a linear map
L on V by extending a basis. For every (d,a(d))∈Γ'', with z=(z1,z2),
we have d−z1∈πH and a(d)=z2+L(d−z1)+w for some w∈W.
Partition by w. One piece has at least |Γ''|/|W|≥α²N points.
On its projection Y, a(d)=Ld+c for a common constant c. This contradicts
the affine-agreement theorem when n is sufficiently large. No uniform
asymptotic assumption about individual fibers or the density of D is
used: the energy hypothesis itself forces sufficient density.

In particular, all dense legal candidate models must have genuinely
nonlinear partial maps in the strong additive-energy sense, AND by
fourier-concentration-obstruction their support cannot have bounded Fourier complexity. Neither
establishes that such models cannot exist. BSG and qualitative Freiman
already suffice for the asymptotic implication; using PFR provides
efficient explicit covering dependence, not a claim it was necessary.

**Dependencies:** standard BSG theorem, in Green–Tao,
"A note on the Freiman and Balog–Szemerédi–Gowers theorems in finite fields",
https://www.cambridge.org/core/journals/journal-of-the-australian-mathematical-society/article/note-on-the-freiman-and-balogszemeredigowers-theorems-in-finite-fields/8E37982D2B650217A200B521D3D968EE ;
Gowers–Green–Manners–Tao, "On a conjecture of Marton",
https://arxiv.org/abs/2311.05762 (theorem covering A by boundedly many
cosets with |H|≤|A|; proof and formal library
https://teorth.github.io/pfr/docs/PFR/Main.html);
Furstenberg–Katznelson density Hales–Jewett, elementary proof in
Polymath, Annals 175 (2012) https://annals.math.princeton.edu/2012/175-3/p06.
We do not claim to reprove these theorems or attain useful quantitative
thresholds. The logical reductions above are explicit.

**Prediction corollary.** For each input difference h, choose a list of at most K output differences, where K is fixed. Among ordered pairs d,e in D, let r(h,z) count pairs with d+e=h and a(d)+a(e)=z. The total correctly predicted pairs is at most (KN E_+(Γ))^(1/2)=o(N²), by Cauchy–Schwarz over the at most KN chosen pairs of labels. This is a further consequence of the energy theorem, not a new assumption.
