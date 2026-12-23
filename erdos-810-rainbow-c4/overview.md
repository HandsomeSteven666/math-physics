# Research overview and remaining mathematical gap

Xiuzhi Yang — research working note, December 2026.

**Scope:** This is a partial investigation related to Erdős Problem 810, not a solution of the original problem. ChatGPT assisted the derivations and verification. Not peer reviewed or formally verified.

## Scope and results examined

- In the unrestricted problem, no construction with fixed positive density or proof of subquadratic edge count is known here. A constant density ceiling does not prove subquadratic growth.
- For perfect B-colorings (regular balanced bipartite graphs with one perfect matching per color), the finite investigations give f(6)=14 and f(8)=16, f(12)=24 and f(16)=32. Deleting one color of a valid construction preserves the rainbow condition. An extensive cyclotomic norm calculation supports f(d)≥2d+2 for odd 5≤d≤1501, leading with deletion to f(11)=24 and f(15)=32. The finite range is not a proof for every odd degree. At d=9 only 20≤f(9)≤24 is established in these working notes.
- The even-degree argument uses nontrivial permutation eigenspaces and parity of cycle multiplicities. Its lower bound is linear, which alone does not settle the asymptotic problem.
- A rectangle with at least two rows and two columns is necessarily rainbow throughout, not just on its four-cycles. This yields interval, laminar and VC-dimensional restrictions in the accompanying notes; a general graph need not have bounded VC dimension.
- Structured obstructions explored include fixed algebraic-character hosts, group-product labels, repeated Latin templates, finite regular languages, bounded-rank voltage matrices, Hamming thresholds, and finite-field incidence predicates. They are restrictions, not a reduction of every possible dense coloring.
- Finiteness of a template family and exclusion of low-rank lifts do not exclude arbitrary colorings or hosts.
- Random Bernoulli matrix fooling matchings concern a related but distinct probabilistic model.

## The unsolved step

A complete positive solution must construct graphs of bounded-gap sizes with a uniform positive quadratic edge density using at most n colors (padding to every larger size in each bounded-ratio gap), or otherwise cover all sufficiently large n. A complete negative solution must rule out every fixed positive density, without assumptions such as regularity, properness, bounded VC dimension, translation symmetries or fixed templates.

The main obstacle is moving from restrictions on individual color classes and structured incidences to uniform control of arbitrary colored graphs. The explicit finite extremal examples and exclusions only test special mechanisms.
