-- A/L Chemistry (English medium) study notes: 14 units, 69 subtopics (one page per subtopic)
-- Generated from chem_notes_1.py + chem_notes_2.py

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-1', 'al-nie-2017-chemistry-1-1', '1.1 Models of atomic structure', 'Atomic models evolved from Dalton''s indivisible spheres through Thomson''s plum-pudding and Rutherford''s nuclear atom to quantum orbitals.', 'Core concept
Dalton proposed atoms as indivisible spheres; J.J. Thomson discovered electrons (cathode rays) and proposed positive spheres with embedded electrons. Rutherford''s gold-foil α-scattering experiment showed most of the atom is empty space with a tiny, dense, positively charged nucleus containing protons and (later discovered by Chadwick) neutrons.

Key quantities
Atomic number Z = number of protons; mass number A = Z + N (protons + neutrons).
Isotopes have the same Z but different N (e.g. ¹²C and ¹⁴C), giving identical chemical properties and slightly different physical properties.

Exam tip
In Rutherford''s experiment, most α-particles passed straight through (empty space), a few deflected at large angles (small positive nucleus), and ~1 in 8000 bounced back (dense nucleus).

Worked example
Problem: An ion ⁵⁶₂₆Fe³⁺ has mass number 56 and atomic number 26. Find the number of protons, neutrons, and electrons.
Solution:
1. Protons = Z = 26.
2. Neutrons = A − Z = 56 − 26 = 30.
3. Neutral Fe has 26 electrons; Fe³⁺ has lost 3 electrons → 26 − 3 = 23 electrons.

Checkpoint
Q: Which observation from Rutherford''s α-scattering experiment proved the nucleus is very small and dense?
A) Most α-particles passed straight through
B) A very small fraction deflected through > 90°
C) Electrons were emitted from the gold foil
D) Gold foil glowed uniformly
Answer: B
Explain: Large-angle back-scattering of heavy α-particles requires a concentrated, massive, positively charged core.', 10, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-2', 'al-nie-2017-chemistry-1-1', '1.2 Electromagnetic radiation', 'Electromagnetic radiation travels at c in vacuum and behaves as both waves (λ, ν) and quantised photons (E = hν).', 'Core concept
Electromagnetic waves obey c = λν, where c = 3.00 × 10⁸ m s⁻¹. Max Planck and Albert Einstein showed radiation energy is quantised in photons of energy E = hν = hc / λ (h = 6.626 × 10⁻³⁴ J s).

Exam tip
Always convert λ from nm to m (1 nm = 10⁻⁹ m) before substituting into E = hc / λ.

Worked example
Problem: Calculate the energy (in J and kJ mol⁻¹) of a photon of wavelength 500 nm (N_A = 6.02 × 10²³ mol⁻¹).
Solution:
1. E = hc / λ = (6.626 × 10⁻³⁴ × 3.00 × 10⁸) / (500 × 10⁻⁹) = 3.98 × 10⁻¹⁹ J.
2. Per mole: 3.98 × 10⁻¹⁹ × 6.02 × 10²³ ≈ 2.39 × 10⁵ J mol⁻¹ = 239 kJ mol⁻¹.

Checkpoint
Q: As wavelength λ of electromagnetic radiation increases, its frequency ν and photon energy E:
A) Both increase
B) Both decrease
C) ν increases, E decreases
D) Remain constant
Answer: B
Explain: Since ν = c/λ and E = hc/λ, both ν and E are inversely proportional to λ.', 10, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-3', 'al-nie-2017-chemistry-1-1', '1.3 Evidence for electron energy levels', 'Atomic line emission spectra and successive ionisation energies prove that electrons occupy discrete quantised energy levels.', 'Core concept
Excited hydrogen atoms emit discrete line spectra (Lyman UV, Balmer visible, Paschen IR) corresponding to electron transitions between quantised shells: ΔE = E_high − E_low = hν.
The convergence limit of the Lyman series gives the first ionisation energy of hydrogen: E_n = −R_H / n².

Successive ionisation energies
Large jumps in successive ionisation energies (IE₁, IE₂, IE₃, ...) occur when an electron is removed from a new, inner shell closer to the nucleus.

Exam tip
A sharp jump between IE_k and IE_{k+1} indicates the element has k valence electrons (Group k or 10+k in the periodic table).

Worked example
Problem: An element''s first four ionisation energies (kJ mol⁻¹) are 738, 1451, 7733, 10540. Which group is it in?
Solution:
1. The huge jump occurs between IE₂ (1451) and IE₃ (7733).
2. Thus it has 2 valence electrons and belongs to Group 2 (e.g. Mg).

Checkpoint
Q: The Balmer series of the hydrogen emission spectrum arises from electron transitions ending at:
A) n = 1
B) n = 2
C) n = 3
D) n = ∞
Answer: B
Explain: Transitions to n = 2 emit visible light (Balmer series); transitions to n = 1 emit UV (Lyman series).', 11, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-4', 'al-nie-2017-chemistry-1-1', '1.4 Ground state electron configurations', 'Quantum numbers (n, l, m_l, m_s), the Aufbau principle, Pauli exclusion principle, and Hund''s rule determine electron configurations.', 'Core concept
Four quantum numbers describe an electron: principal n (shell), azimuthal l (0=s, 1=p, 2=d, 3=f), magnetic m_l (−l to +l), and spin m_s (±½).
- Pauli exclusion: max 2 electrons per orbital with opposite spins.
- Hund''s rule: degenerate orbitals are filled singly with parallel spins before pairing.
- Aufbau order: 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p ...

Watch out
- Exceptions: Cr (Z=24) is [Ar] 3d⁵ 4s¹ and Cu (Z=29) is [Ar] 3d¹⁰ 4s¹ due to extra stability of half-filled and fully-filled d-subshells.
- When transition metals form cations, 4s electrons are removed BEFORE 3d electrons (e.g. Fe²⁺ is [Ar] 3d⁶).

Worked example
Problem: Write the ground-state electron configuration of Mn²⁺ (Z = 25).
Solution:
1. Neutral Mn: [Ar] 3d⁵ 4s².
2. Remove two 4s electrons first: Mn²⁺ = [Ar] 3d⁵ (5 unpaired electrons).

Checkpoint
Q: How many orbitals are in the n = 3 principal shell?
A) 3
B) 6
C) 9
D) 18
Answer: C
Explain: n = 3 has 3s (1) + 3p (3) + 3d (5) = 9 orbitals (n² = 3² = 9), holding up to 18 electrons.', 11, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-5', 'al-nie-2017-chemistry-1-1', '1.5 The periodic table and periodic trends', 'Effective nuclear charge and shielding explain periodic trends in atomic radius, ionisation energy, electron affinity, and electronegativity.', 'Core concept
Across a period (left → right), nuclear charge increases while shielding stays roughly constant, so Z_eff increases: atomic radius decreases, first ionisation energy (IE₁) generally increases, and electronegativity increases.
Down a group, added shells increase distance and shielding: atomic radius increases, IE₁ decreases, and electronegativity decreases.

Watch out
- Across Period 2/3, IE₁ dips at Group 13 (Be → B, Mg → Al: outer electron enters higher-energy p orbital) and at Group 16 (N → O, P → S: spin-pairing repulsion in a p orbital).

Worked example
Problem: Explain why IE₁ of oxygen (1314 kJ mol⁻¹) is lower than that of nitrogen (1402 kJ mol⁻¹).
Solution:
1. N is 1s² 2s² 2p³ (half-filled p subshell, 3 unpaired electrons).
2. O is 1s² 2s² 2p⁴ (one 2p orbital has a pair of electrons).
3. Inter-electronic repulsion between the paired 2p electrons in O makes removing one easier than in N.

Checkpoint
Q: Which species has the largest ionic radius among N³⁻, O²⁻, F⁻, and Na⁺ (all isoelectronic with 10 electrons)?
A) Na⁺
B) F⁻
C) O²⁻
D) N³⁻
Answer: D
Explain: All have 10 electrons; N³⁻ has the fewest protons (Z=7), so weakest nuclear pull and largest radius.', 11, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-2-1', 'al-nie-2017-chemistry-1-2', '2.1 Primary interactions: covalent, ionic and metallic bonding', 'Electronegativity differences govern whether atoms form ionic, polar covalent, non-polar covalent, or metallic bonds.', 'Core concept
- Ionic bonding: electrostatic attraction between oppositely charged ions formed by electron transfer (typically ΔEN > 1.7, metal + non-metal). High melting points; conduct when molten or aqueous.
- Covalent bonding: sharing of electron pairs via orbital overlap (σ head-on, π sideways). Coordinate (dative) bonds form when one atom donates both electrons (e.g. NH₄⁺).
- Metallic bonding: lattice of positive metal cations in a sea of delocalised valence electrons.

Exam tip
Double bond = 1σ + 1π; triple bond = 1σ + 2π. σ-bonds allow free rotation; π-bonds restrict rotation.

Worked example
Problem: Count the total σ and π bonds in ethene (CH₂=CH₂) and ethyne (HC≡CH).
Solution:
1. Ethene: 4 C–H σ + 1 C–C σ + 1 C–C π = 5σ, 1π.
2. Ethyne: 2 C–H σ + 1 C–C σ + 2 C–C π = 3σ, 2π.

Checkpoint
Q: Which molecule contains a dative (coordinate) covalent bond?
A) CH₄
B) NH₃
C) NH₄⁺
D) H₂O
Answer: C
Explain: In NH₄⁺, the nitrogen lone pair in NH₃ is donated to an H⁺ ion to form a coordinate bond.', 11, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-2-2', 'al-nie-2017-chemistry-1-2', '2.2 Shapes of molecules and ions', 'VSEPR theory and hybridisation (sp, sp², sp³) predict three-dimensional molecular geometries and bond angles.', 'Core concept
Valence Shell Electron Pair Repulsion (VSEPR): electron pairs around a central atom repel to maximise separation. Repulsion order: lone pair–lone pair > lone pair–bond pair > bond pair–bond pair.

Common geometries
- 2 BP, 0 LP (sp): linear, 180° (BeCl₂, CO₂).
- 3 BP, 0 LP (sp²): trigonal planar, 120° (BF₃).
- 4 BP, 0 LP (sp³): tetrahedral, 109.5° (CH₄).
- 3 BP, 1 LP (sp³): trigonal pyramidal, 107° (NH₃).
- 2 BP, 2 LP (sp³): bent/V-shaped, 104.5° (H₂O).
- 5 BP, 0 LP: trigonal bipyramidal, 90° & 120° (PCl₅).
- 6 BP, 0 LP: octahedral, 90° (SF₆).

Worked example
Problem: Predict the shape, hybridisation of S, and approximate bond angle in SO₂.
Solution:
1. S has 6 valence electrons; two O atoms form double bonds (2σ + 2π), leaving 1 lone pair on S (3 electron domains → sp²).
2. With 2 bond pairs and 1 lone pair, SO₂ is bent (V-shaped) with bond angle slightly less than 120° (~119°).

Checkpoint
Q: Why is the H–O–H bond angle in H₂O (104.5°) smaller than the H–N–H angle in NH₃ (107°)?
A) Oxygen is less electronegative
B) H₂O has two lone pairs on O, giving stronger LP–LP repulsion than the single LP in NH₃
C) Water is linear
D) Hydrogen bonds inside one molecule compress it
Answer: B
Explain: Both are based on tetrahedral sp³ geometry, but two lone pairs on O compress the bond angle more than one lone pair on N.', 12, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-2-3', 'al-nie-2017-chemistry-1-2', '2.3 Secondary interactions', 'London dispersion forces, dipole–dipole attractions, and hydrogen bonding govern boiling points, solubility, and molecular crystal properties.', 'Core concept
Secondary (intermolecular) forces are much weaker than covalent/ionic bonds:
1. London dispersion forces (instantaneous dipole–induced dipole): present in ALL molecules; increase with molar mass / electron count and surface area.
2. Dipole–dipole attractions: between permanent polar molecules (e.g. HCl, CH₃Cl).
3. Hydrogen bonding: strong attraction between δ+ H (bonded to F, O, or N) and a lone pair on F, O, or N (e.g. HF, H₂O, NH₃).

Worked example
Problem: Why does H₂O (M = 18) have a much higher boiling point (100 °C) than H₂S (M = 34, −60 °C)?
Solution:
1. H₂O forms strong intermolecular hydrogen bonds between O–H and lone pairs on O.
2. H₂S has only weak dipole–dipole and dispersion forces, requiring much less energy to vaporise.

Checkpoint
Q: Which liquid has the highest boiling point due to extensive 3D hydrogen bonding?
A) CH₄
B) H₂S
C) H₂O
D) PH₃
Answer: C
Explain: Each H₂O molecule can form up to 4 hydrogen bonds (2 donors, 2 lone-pair acceptors), giving an unusually high boiling point.', 10, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-3-1', 'al-nie-2017-chemistry-1-3', '3.1 Formulae, moles and composition', 'The mole links mass, particle count, and empirical/molecular formulae via Avogadro''s constant and molar mass.', 'Core concept
1 mole contains N_A = 6.022 × 10²³ entities.
Number of moles n = m / M (mass / molar mass) = N / N_A.
Empirical formula gives the simplest whole-number ratio of atoms; molecular formula = n × (empirical formula).

Formula lab
Title: Moles from mass (n = m / M)
Formula: n = m / M
Op: div
Out: Moles n | mol
Var: m | Sample mass (m) | g | 1 | 200 | 1 | 36
Var: M | Molar mass (M) | g/mol | 2 | 100 | 2 | 18

Worked example
Problem: A compound contains 40.0% C, 6.7% H, and 53.3% O by mass, with molar mass 180 g mol⁻¹. Find its empirical and molecular formulae.
Solution:
1. Moles in 100 g: C = 40.0/12 = 3.33; H = 6.7/1 = 6.7; O = 53.3/16 = 3.33.
2. Divide by 3.33 → C₁H₂O₁ (empirical formula CH₂O, empirical mass = 30).
3. Multiplier = 180 / 30 = 6 → molecular formula C₆H₁₂O₆.

Checkpoint
Q: How many moles of oxygen atoms are in 0.50 mol of Ca(NO₃)₂?
A) 1.0 mol
B) 2.0 mol
C) 3.0 mol
D) 6.0 mol
Answer: C
Explain: Each formula unit has 6 O atoms, so 0.50 × 6 = 3.0 mol of O atoms.', 11, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-3-2', 'al-nie-2017-chemistry-1-3', '3.2 Balancing equations', 'Chemical and redox equations conserve both atoms of every element and total electric charge.', 'Core concept
In any balanced equation, atom counts on both sides are equal and net charge is conserved. For redox equations in acidic medium, balance using half-reactions:
1. Balance atoms other than O and H.
2. Balance O by adding H₂O; balance H by adding H⁺.
3. Balance charge by adding electrons (e⁻), equalise e⁻ between oxidation and reduction halves, and add.

Worked example
Problem: Balance the oxidation of Fe²⁺ by MnO₄⁻ in acidic solution: MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺.
Solution:
1. Reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.
2. Oxidation (×5): 5Fe²⁺ → 5Fe³⁺ + 5e⁻.
3. Add: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.

Checkpoint
Q: What is the oxidation number of Cr in Cr₂O₇²⁻?
A) +3
B) +5
C) +6
D) +7
Answer: C
Explain: 2x + 7(−2) = −2 → 2x = +12 → x = +6.', 10, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-3-3', 'al-nie-2017-chemistry-1-3', '3.3 Stoichiometry', 'Stoichiometric mole ratios, limiting reactants, concentration (mol dm⁻³), and titration calculations quantify reaction yields.', 'Core concept
Concentration C = n / V (mol dm⁻³, where V is in dm³; 1 dm³ = 1000 cm³).
For titrations: n_A / a = n_B / b → (C_A V_A) / a = (C_B V_B) / b.
Percentage yield = (actual yield / theoretical yield) × 100%.

Worked example
Problem: 25.0 cm³ of 0.100 mol dm⁻³ NaOH neutralises 20.0 cm³ of H₂SO₄. Find the concentration of H₂SO₄.
Solution:
1. 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O (ratio NaOH : H₂SO₄ = 2 : 1).
2. n(NaOH) = 0.100 × 0.0250 = 2.50 × 10⁻³ mol → n(H₂SO₄) = 1.25 × 10⁻³ mol.
3. C(H₂SO₄) = 1.25 × 10⁻³ / 0.0200 = 0.0625 mol dm⁻³.

Checkpoint
Q: 2.0 mol of H₂ reacts with 2.0 mol of O₂ via 2H₂ + O₂ → 2H₂O. Which is the limiting reactant and how much H₂O forms?
A) O₂ is limiting; 4.0 mol H₂O
B) H₂ is limiting; 2.0 mol H₂O
C) Neither; 2.0 mol H₂O
D) H₂ is limiting; 1.0 mol H₂O
Answer: B
Explain: 2.0 mol H₂ needs only 1.0 mol O₂, so H₂ runs out first and forms 2.0 mol H₂O.', 12, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-1', 'al-nie-2017-chemistry-1-4', '4.1 The three states of matter', 'Particle spacing, kinetic energy, and intermolecular attractions distinguish solids, liquids, and gases.', 'Core concept
- Solids: particles vibrate about fixed lattice positions; definite shape and volume.
- Liquids: particles slide past one another; definite volume, takes container shape.
- Gases: particles move rapidly and randomly with large separations; compressible, fills container.

Worked example
Problem: Explain why gases are easily compressed compared to liquids and solids.
Solution:
1. Gas molecules occupy a tiny fraction of the container volume with large empty spaces between them, whereas liquid and solid particles are already closely packed.

Checkpoint
Q: Which state of matter has particles with the highest average kinetic energy at a given substance''s boiling point?
A) Solid
B) Liquid
C) Gas (if at higher T) — at the exact boiling point, liquid and vapour have equal mean KE
D) Plasma only
Answer: C
Explain: Mean molecular KE depends only on temperature, so at the boiling point liquid and vapour have equal average KE while gas has higher potential energy.', 8, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-2', 'al-nie-2017-chemistry-1-4', '4.2 The ideal gas', 'Boyle''s, Charles''s, and Avogadro''s laws combine into pV = nRT, allowing molar mass and gas density calculations.', 'Core concept
pV = nRT (P in Pa, V in m³, T in K, R = 8.314 J mol⁻¹ K⁻¹).
Since n = m / M, density ρ = m / V = PM / (RT).

Formula lab
Title: Ideal gas equation (P = nRT / V)
Formula: P = n R T / V
Op: ideal_p
Out: Pressure P | Pa
Var: n | Moles (n) | mol | 0.5 | 5 | 0.5 | 1
Var: V | Volume (V) | m³ | 0.01 | 0.2 | 0.01 | 0.05
Var: T | Temperature (T) | K | 200 | 600 | 25 | 300

Worked example
Problem: Find the molar mass of a gas whose density is 1.96 g dm⁻³ at 273 K and 1.01 × 10⁵ Pa.
Solution:
1. ρ = 1.96 kg m⁻³. M = ρRT / P = (1.96 × 8.314 × 273) / (1.01 × 10⁵) ≈ 0.044 kg mol⁻¹ = 44 g mol⁻¹ (CO₂).

Checkpoint
Q: What volume does 1.0 mol of an ideal gas occupy at STP (273.15 K, 100 kPa)?
A) 22.4 dm³
B) 22.7 dm³
C) 24.0 dm³
D) 11.2 dm³
Answer: B
Explain: At IUPAC STP (100 kPa, 273.15 K), V = RT/P = 8.314 × 273.15 / 100,000 ≈ 0.0227 m³ = 22.7 dm³.', 11, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-3', 'al-nie-2017-chemistry-1-4', '4.3 Kinetic molecular theory of gases', 'Kinetic theory derives pV = (1/3)Nm c_rms² and explains Graham''s law of effusion/diffusion.', 'Core concept
Postulates: negligible molecular volume, zero intermolecular forces, random elastic collisions, mean KE ∝ T.
Graham''s law: rate of diffusion/effusion r ∝ 1 / √M (at constant T and P).

Worked example
Problem: Compare the effusion rate of H₂ (M = 2) to O₂ (M = 32) at the same temperature and pressure.
Solution:
1. r(H₂) / r(O₂) = √(M_O₂ / M_H₂) = √(32 / 2) = √16 = 4. H₂ effuses 4 times faster.

Checkpoint
Q: Which gas diffuses fastest at 298 K?
A) CO₂ (M = 44)
B) N₂ (M = 28)
C) CH₄ (M = 16)
D) SO₂ (M = 64)
Answer: C
Explain: CH₄ has the lowest molar mass (16 g mol⁻¹), giving the highest molecular speed.', 10, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-4', 'al-nie-2017-chemistry-1-4', '4.4 Dalton''s law of partial pressures', 'Total pressure of a non-reacting gas mixture equals the sum of partial pressures: p_i = x_i P_total.', 'Core concept
P_total = p₁ + p₂ + p₃ + ...
Partial pressure of component i: p_i = (n_i / n_total) P_total = x_i P_total, where x_i is mole fraction.

Worked example
Problem: A flask contains 2.0 mol N₂ and 3.0 mol O₂ at total pressure 250 kPa. Find the partial pressure of O₂.
Solution:
1. Mole fraction x(O₂) = 3.0 / (2.0 + 3.0) = 0.60.
2. p(O₂) = 0.60 × 250 = 150 kPa.

Checkpoint
Q: When a gas is collected over water at 25 °C, how do you find the pressure of the dry gas?
A) Add the vapour pressure of water
B) Subtract the saturated vapour pressure of water at 25 °C
C) Multiply by 273/298
D) Ignore water vapour
Answer: B
Explain: P_total = P_gas + P_water_vapour, so P_gas = P_total − SVP(H₂O).', 9, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-5', 'al-nie-2017-chemistry-1-4', '4.5 Real gases', 'Real gases deviate from ideal behaviour at high pressure and low temperature due to finite molecular volume and intermolecular attractions.', 'Core concept
Compressibility factor Z = pV / (nRT) = 1 for an ideal gas.
- At high pressure: molecular volume b is significant (Z > 1, harder to compress).
- At low temperature / moderate pressure: intermolecular attractions a pull molecules inward (Z < 1).
Van der Waals equation: (P + a n² / V²)(V − nb) = nRT.

Worked example
Problem: Why does NH₃ deviate much more from ideal gas behaviour than He at 298 K and 50 atm?
Solution:
1. NH₃ has strong hydrogen bonding and dipole–dipole attractions (large ''a'') and larger molecular volume (''b''), whereas He is small and non-polar with tiny dispersion forces.

Checkpoint
Q: Under which conditions does a real gas behave most like an ideal gas?
A) High pressure, low temperature
B) Low pressure, high temperature
C) High pressure, high temperature
D) Low pressure, low temperature
Answer: B
Explain: At low P molecules are far apart (volume negligible); at high T kinetic energy overcomes intermolecular attractions.', 10, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-1', 'al-nie-2017-chemistry-1-5', '5.1 Enthalpy concepts', 'Exothermic reactions release heat (ΔH < 0) and endothermic reactions absorb heat (ΔH > 0), measured by calorimetry.', 'Core concept
Enthalpy change ΔH = H_products − H_reactants at constant pressure.
Standard conditions: 298 K (25 °C), 100 kPa, 1 mol dm⁻³ solutions.
Calorimetry: q = m c ΔT, and ΔH = −q / n (exothermic if T rises).

Formula lab
Title: Heat absorbed/released (q = m c ΔT)
Formula: q = m c ΔT
Op: mul3
Out: Heat q | J
Var: m | Solution mass (g) | g | 25 | 250 | 25 | 100
Var: c | Specific heat (J/gK) | J/gK | 4.18 | 4.2 | 0.02 | 4.18
Var: ΔT | Temp change (ΔT) | K | 1 | 30 | 1 | 10

Worked example
Problem: Mixing 50.0 cm³ of 1.0 mol dm⁻³ HCl with 50.0 cm³ of 1.0 mol dm⁻³ NaOH raises temperature from 25.0 °C to 31.8 °C (c = 4.18 J g⁻¹ K⁻¹, ρ = 1.0 g cm⁻³). Find ΔH_neut.
Solution:
1. q = 100 × 4.18 × 6.8 = 2842.4 J.
2. n(H₂O formed) = 0.050 mol → ΔH = −2842.4 / 0.050 = −56.8 kJ mol⁻¹.

Checkpoint
Q: In an endothermic reaction, which statement is true?
A) ΔH < 0 and surroundings warm up
B) ΔH > 0 and products have higher enthalpy than reactants
C) Bonds formed are stronger than bonds broken
D) ΔH = 0
Answer: B
Explain: Endothermic reactions absorb energy from surroundings, so H_products > H_reactants and ΔH > 0.', 11, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-2', 'al-nie-2017-chemistry-1-5', '5.2 Enthalpy changes and Hess''s law', 'Hess''s law states that total enthalpy change is independent of the pathway between initial and final states.', 'Core concept
Hess''s Law: ΔH_rxn = Σ ΔH°_f(products) − Σ ΔH°_f(reactants) = Σ ΔH°_c(reactants) − Σ ΔH°_c(products).
Using bond enthalpies: ΔH ≈ Σ(bonds broken) − Σ(bonds formed).

Worked example
Problem: Given ΔH°_f[CO₂(g)] = −394, ΔH°_f[H₂O(l)] = −286, ΔH°_f[CH₄(g)] = −75 kJ mol⁻¹, calculate ΔH°_c[CH₄(g)].
Solution:
1. CH₄ + 2O₂ → CO₂ + 2H₂O.
2. ΔH° = [−394 + 2(−286)] − [−75 + 0] = −966 + 75 = −891 kJ mol⁻¹.

Checkpoint
Q: Why do bond enthalpy calculations give only approximate ΔH values?
A) Hess''s law fails for gases
B) Average bond enthalpies are used and refer to gaseous molecules only
C) Entropy is ignored
D) Temperature is not 298 K
Answer: B
Explain: Tabulated bond enthalpies are averages across many molecules in the gas phase.', 11, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-3', 'al-nie-2017-chemistry-1-5', '5.3 Born–Haber cycles', 'Born–Haber cycles apply Hess''s law to ionic solids, linking lattice enthalpy to atomisation, ionisation, and electron affinity.', 'Core concept
Lattice enthalpy ΔH°_lat is the enthalpy change when 1 mole of an ionic solid forms from its gaseous ions (exothermic, < 0; or reverse if defined as dissociation).
Magnitude of lattice enthalpy increases with higher ionic charge and smaller ionic radii: |ΔH_lat| ∝ q₁q₂ / (r₊ + r₋).

Worked example
Problem: Explain why MgO (m.p. 2852 °C) has a much higher lattice enthalpy than NaCl (m.p. 801 °C).
Solution:
1. Mg²⁺ and O²⁻ carry ±2 charges vs ±1 for Na⁺ and Cl⁻, and Mg²⁺/O²⁻ have smaller ionic radii, giving ~4× stronger electrostatic attraction.

Checkpoint
Q: Which step in a Born–Haber cycle for NaCl(s) is exothermic?
A) Atomisation of Na(s)
B) First ionisation energy of Na(g)
C) First electron affinity of Cl(g)
D) Atomisation of Cl₂(g)
Answer: C
Explain: Adding an electron to a neutral Cl(g) atom releases energy (first electron affinity is exothermic).', 11, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-4', 'al-nie-2017-chemistry-1-5', '5.4 Spontaneity: entropy and Gibbs energy', 'A process is thermodynamically spontaneous when Gibbs free energy change ΔG = ΔH − TΔS is negative.', 'Core concept
Entropy S measures disorder (J K⁻¹ mol⁻¹): S_gas ≫ S_liquid > S_solid.
Gibbs free energy: ΔG = ΔH − TΔS.
- ΔG < 0: spontaneous (feasible).
- ΔG = 0: equilibrium (e.g. melting/boiling point T = ΔH / ΔS).
- ΔG > 0: non-spontaneous in forward direction.

Worked example
Problem: For a reaction, ΔH = +120 kJ mol⁻¹ and ΔS = +150 J K⁻¹ mol⁻¹. Above what temperature is it spontaneous?
Solution:
1. Set ΔG = 0: T = ΔH / ΔS = 120,000 / 150 = 800 K.
2. Since ΔS > 0, ΔG < 0 for T > 800 K.

Checkpoint
Q: A reaction has ΔH < 0 and ΔS > 0. Under what temperature conditions is it spontaneous?
A) Only at high T
B) Only at low T
C) At all temperatures
D) Never spontaneous
Answer: C
Explain: Both ΔH (< 0) and −TΔS (< 0) are negative at every temperature, so ΔG < 0 always.', 11, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-1', 'al-nie-2017-chemistry-1-6', '6.1 s block elements', 'Group 1 and Group 2 metals are reactive reducing agents with characteristic flame colours and predictable compound trends.', 'Core concept
Group 1 (ns¹) and Group 2 (ns²) metals have low ionisation energies and form +1 and +2 cations.
Reactivity with water increases down both groups; Be does not react with water, Mg reacts slowly with cold water and rapidly with steam.
Flame colours: Li (crimson), Na (yellow), K (lilac), Ca (brick-red), Sr (crimson), Ba (apple-green).

Worked example
Problem: Explain why thermal stability of Group 2 carbonates (MCO₃ → MO + CO₂) increases down the group (MgCO₃ → BaCO₃).
Solution:
1. Down the group, cation radius increases while charge remains +2, so charge density (polarising power) decreases.
2. Larger cations polarise the large CO₃²⁻ ion less, making the carbonate more thermally stable.

Checkpoint
Q: Which Group 2 hydroxide is the most soluble in water?
A) Mg(OH)₂
B) Ca(OH)₂
C) Sr(OH)₂
D) Ba(OH)₂
Answer: D
Explain: Group 2 hydroxide solubility increases down the group (whereas sulfate solubility decreases).', 11, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-2', 'al-nie-2017-chemistry-1-6', '6.2 p block elements and their compounds', 'p-block elements span metals, metalloids, and non-metals, exhibiting variable oxidation states and important oxoacids and halides.', 'Core concept
- Group 13–14: Al₂O₃ is amphoteric; CO₂ is acidic; inert pair effect stabilises lower oxidation state (+2 in PbCl₂ vs +4 in CCl₄).
- Group 15–16: Nitrogen shows −3 to +5 (NH₃, NO, NO₂, HNO₃); H₂SO₄ is a strong dibasic acid and dehydrating/oxidising agent.
- Group 17 (Halogens): oxidising power decreases down the group (F₂ > Cl₂ > Br₂ > I₂). Cl₂ disproportionates in cold NaOH (to Cl⁻ and ClO⁻) and hot NaOH (to Cl⁻ and ClO₃⁻).

Worked example
Problem: Write balanced equations for Cl₂ reacting with cold and hot aqueous NaOH.
Solution:
1. Cold: Cl₂ + 2NaOH → NaCl + NaClO + H₂O.
2. Hot: 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O.

Checkpoint
Q: Which halogen oxidises Br⁻(aq) to Br₂(aq) but cannot oxidise Cl⁻(aq)?
A) F₂
B) Cl₂
C) I₂
D) None
Answer: B
Explain: Standard reduction potentials follow Cl₂ > Br₂ > I₂, so Cl₂ oxidises Br⁻ (and I⁻) while I₂ oxidises neither.', 12, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-3', 'al-nie-2017-chemistry-1-6', '6.3 Trends in s and p block compounds', 'Across Period 3, chlorides and oxides shift from ionic basic lattices to covalent acidic molecules.', 'Core concept
Period 3 oxides:
- Na₂O, MgO: ionic, basic (form alkaline solutions / react with acids).
- Al₂O₃: ionic with covalent character, amphoteric (reacts with both HCl and NaOH).
- SiO₂ (giant covalent), P₄O₁₀, SO₂, SO₃, Cl₂O₇: acidic oxides.
Period 3 chlorides: NaCl (neutral), MgCl₂ (slightly acidic), AlCl₃/SiCl₄/PCl₅ (hydrolyse vigorously releasing HCl fumes).

Worked example
Problem: Write equations showing the amphoteric nature of Al₂O₃.
Solution:
1. With acid: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O.
2. With alkali: Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄].

Checkpoint
Q: Which Period 3 oxide is insoluble in water yet reacts with both hot concentrated NaOH and HCl?
A) MgO
B) Al₂O₃
C) SiO₂
D) P₄O₁₀
Answer: B
Explain: Al₂O₃ is amphoteric, reacting with both acids and strong alkalis.', 10, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-4', 'al-nie-2017-chemistry-1-6', '6.4 d block elements', 'First-row transition metals (Sc–Zn) have partially filled 3d subshells, giving variable oxidation states, coloured ions, and catalytic activity.', 'Core concept
A transition element forms at least one stable ion with an incomplete d-subshell (so Sc and Zn are d-block but not strictly transition elements: Sc³⁺ is 3d⁰, Zn²⁺ is 3d¹⁰).
Properties: variable oxidation states (similar 4s and 3d energies), coloured aqueous ions (d–d electron transitions), paramagnetism, complex formation, and catalysis (Fe in Haber, V₂O₅ in Contact process).

Worked example
Problem: Why is [Cu(H₂O)₆]²⁺ blue while [Zn(H₂O)₆]²⁺ is colourless?
Solution:
1. Cu²⁺ is [Ar] 3d⁹ (incomplete 3d subshell): d–d transitions absorb orange-red light, appearing blue.
2. Zn²⁺ is [Ar] 3d¹⁰ (completely full 3d): no d–d transitions can occur, so it is colourless.

Checkpoint
Q: Which ion is colourless in aqueous solution?
A) Ti³⁺ (3d¹)
B) Fe²⁺ (3d⁶)
C) Cu²⁺ (3d⁹)
D) Sc³⁺ (3d⁰)
Answer: D
Explain: Sc³⁺ has an empty 3d⁰ subshell, so no d–d electronic transitions are possible.', 11, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-5', 'al-nie-2017-chemistry-1-6', '6.5 d block compounds: oxides and oxoanions', 'Higher oxidation-state d-block oxides and oxoanions (MnO₄⁻, Cr₂O₇²⁻) act as powerful oxidising agents with pH-dependent equilibria.', 'Core concept
Acidic vs basic character: lower oxides (MnO, CrO) are basic; intermediate (Cr₂O₃) are amphoteric; high oxides (Mn₂O₇, CrO₃) are acidic.
Chromate–dichromate equilibrium: 2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O.
MnO₄⁻ (purple) in acid reduces to Mn²⁺ (colourless/pale pink); in neutral/alkaline it forms MnO₂ (brown precipitate).

Worked example
Problem: What colour change occurs when dilute H₂SO₄ is added to yellow K₂CrO₄(aq)?
Solution:
1. H⁺ shifts 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O to the right: solution turns from yellow to orange.

Checkpoint
Q: In acidic redox titrations, potassium manganate(VII) (MnO₄⁻) is reduced to:
A) MnO₂ (brown)
B) MnO₄²⁻ (green)
C) Mn²⁺ (pale pink/colourless)
D) Mn metal
Answer: C
Explain: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O in acidic solution.', 10, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-6', 'al-nie-2017-chemistry-1-6', '6.6 d block complex compounds', 'Transition metal ions act as Lewis acids accepting electron pairs from ligands to form coordinate complexes with specific geometries.', 'Core concept
A complex consists of a central metal ion surrounded by ligands (Lewis bases donating lone pairs).
Coordination number (CN) = number of coordinate bonds to the central metal:
- CN = 6: octahedral (e.g. [Fe(H₂O)₆]³⁺, [Cu(NH₃)₄(H₂O)₂]²⁺).
- CN = 4: tetrahedral ([CuCl₄]²⁻ yellow-green) or square planar ([Pt(NH₃)₂Cl₂] cisplatin).
- CN = 2: linear ([Ag(NH₃)₂]⁺).
Bidentate ligands (en, C₂O₄²⁻) and hexadentate EDTA⁴⁻ form stable chelate complexes.

Worked example
Problem: Determine the oxidation state of Co and its coordination number in [Co(NH₃)₄Cl₂]Cl.
Solution:
1. Outside counter-ion is Cl⁻, so complex ion is [Co(NH₃)₄Cl₂]⁺.
2. x + 4(0) + 2(−1) = +1 → Co oxidation state = +3.
3. 4 NH₃ + 2 Cl⁻ monodentate ligands → coordination number = 6 (octahedral).

Checkpoint
Q: What is the shape and colour of [CuCl₄]²⁻ formed when excess concentrated HCl is added to aqueous Cu²⁺?
A) Octahedral, pale blue
B) Tetrahedral, yellow-green
C) Square planar, deep blue
D) Linear, colourless
Answer: B
Explain: Four large Cl⁻ ligands arrange tetrahedrally around Cu²⁺, forming yellow-green [CuCl₄]²⁻.', 11, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-1', 'al-nie-2017-chemistry-1-7', '7.1 Organic chemistry as a field', 'Carbon''s tetravalency and catenation (single, double, triple C–C bonds) produce millions of organic structures.', 'Core concept
Carbon (1s² 2s² 2p²) forms 4 covalent bonds and undergoes catenation (bonding to itself in chains, branches, and rings).
Hybridisation of carbon:
- sp³ (4 single bonds, tetrahedral, 109.5°)
- sp² (1 double + 2 single, trigonal planar, 120°)
- sp (1 triple + 1 single or 2 double, linear, 180°).

Worked example
Problem: Identify the hybridisation of each carbon in CH₃–CH=CH–C≡N.
Solution:
1. CH₃: sp³; CH=CH: both sp²; C≡N: sp.

Checkpoint
Q: What is the C–C≡C bond angle in propyne (CH₃–C≡CH)?
A) 109.5°
B) 120°
C) 180°
D) 90°
Answer: C
Explain: sp-hybridised alkyne carbons have linear 180° geometry.', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-2', 'al-nie-2017-chemistry-1-7', '7.2 Functional groups', 'Functional groups are reactive atom groupings that dictate the characteristic chemical reactions of organic families.', 'Core concept
A homologous series shares the same functional group, same general formula, gradual physical trends, and similar chemical properties (successive members differ by –CH₂–).
Key groups: alkene (C=C), alkyne (C≡C), haloalkane (–X), alcohol (–OH), aldehyde (–CHO), ketone (>C=O), carboxylic acid (–COOH), ester (–COOR), acyl chloride (–COCl), amide (–CONH₂), amine (–NH₂), nitrile (–C≡N).

Worked example
Problem: Identify all functional groups in aspirin (2-acetoxybenzoic acid).
Solution:
1. Benzene ring (aromatic), carboxylic acid (–COOH), and ester (–OCOCH₃).

Checkpoint
Q: Which functional group is present in all aldehydes?
A) –COOH
B) –CHO
C) –COOR
D) –OH
Answer: B
Explain: Aldehydes contain the terminal formyl group –CHO.', 9, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-3', 'al-nie-2017-chemistry-1-7', '7.3 Naming aliphatic compounds', 'IUPAC nomenclature assigns unambiguous names from the longest principal chain, functional group suffix, and lowest locants.', 'Core concept
Steps for IUPAC naming:
1. Identify the highest-priority functional group (COOH > ester > acyl halide > amide > nitrile > aldehyde > ketone > alcohol > amine > alkene/alkyne).
2. Find the longest continuous carbon chain containing that principal group.
3. Number from the end giving the principal group the lowest locant.
4. List substituents alphabetically (ignoring di-, tri-, etc.).

Worked example
Problem: Name CH₃–CH(OH)–CH₂–COOH according to IUPAC rules.
Solution:
1. Principal group: –COOH (C1). Chain length = 4 (butanoic acid).
2. –OH at C3 is a substituent: 3-hydroxybutanoic acid.

Checkpoint
Q: What is the IUPAC name of CH₃–CH(CH₃)–CH=CH₂?
A) 2-methylbut-3-ene
B) 3-methylbut-1-ene
C) 3-methylbut-2-ene
D) 2-methylbut-1-ene
Answer: B
Explain: Number from the alkene end so C=C gets locant 1; methyl is then at C3.', 10, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-4', 'al-nie-2017-chemistry-1-7', '7.4 Isomerism', 'Isomers share a molecular formula but differ in connectivity (structural) or 3D spatial arrangement (stereoisomerism).', 'Core concept
- Structural isomerism: chain, position, and functional-group isomers (e.g. ethanol C₂H₅OH and methoxymethane CH₃OCH₃).
- Geometrical (cis–trans / E–Z) isomerism: requires restricted rotation (C=C) and two different groups on each double-bonded carbon.
- Optical isomerism (enantiomers): molecules with a chiral carbon (4 different groups attached) that are non-superimposable mirror images and rotate plane-polarised light equally in opposite directions.

Worked example
Problem: Which of but-1-ene and but-2-ene shows geometrical (cis–trans) isomerism?
Solution:
1. But-1-ene (CH₂=CHCH₂CH₃) has two identical H atoms on C1 → NO cis–trans isomerism.
2. But-2-ene (CH₃CH=CHCH₃) has H and CH₃ on both C2 and C3 → YES, cis-but-2-ene and trans-but-2-ene.

Checkpoint
Q: A carbon atom bonded to four different atoms or groups is called:
A) An sp² carbon
B) A chiral centre
C) A carbocation
D) A conjugated carbon
Answer: B
Explain: A tetrahedral carbon with four distinct substituents is a chiral centre, producing optical isomers.', 11, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-1', 'al-nie-2017-chemistry-1-8', '8.1 Structure of aliphatic hydrocarbons', 'Classify alkanes, alkenes and alkynes by hybridization, bond angles, sigma/pi bonding and isomerism.', 'Core concept
Aliphatic hydrocarbons are open-chain compounds containing only carbon and hydrogen:
• Alkanes (C_nH_{2n+2}): saturated; every C is sp³ hybridized with tetrahedral geometry (109.5°) and free rotation about C–C σ bonds.
• Alkenes (C_nH_{2n}): unsaturated with C=C (one σ, one π); doubly bonded carbons are sp² hybridized, trigonal planar (120°). Restricted rotation about C=C gives cis–trans (E/Z) diastereomers when each alkene carbon carries two different groups.
• Alkynes (C_nH_{2n-2}): unsaturated with C≡C (one σ, two perpendicular π bonds); triply bonded carbons are sp hybridized, linear (180°).

Structural & stereoisomerism
• Chain, positional, and functional group isomerism (e.g. alkenes vs cycloalkanes).
• Geometric (cis/trans) isomerism requires restricted rotation and two distinct substituents on each sp² carbon.

Watch out
Terminal alkynes (R–C≡C–H) are weakly acidic (pK_a ≈ 25) because the sp-hybridized carbon holds the lone pair closer to the nucleus (50% s character) than sp² (33%) or sp³ (25%).

Worked example
Problem: How many structural and stereoisomeric acyclic alkenes have the molecular formula C4H8?
Solution:
1. Carbon skeletons: straight chain (butene) and branched (methylpropene).
2. Straight chain positions: but-1-ene (CH2=CHCH2CH3, no cis/trans) and but-2-ene (CH3CH=CHCH3, exists as cis-but-2-ene and trans-but-2-ene).
3. Branched: 2-methylpropene ((CH3)2C=CH2, no cis/trans).
Total acyclic alkenes = 4 (3 structural isomers, 4 including cis/trans).

Checkpoint
Q: Which hydrocarbon has the shortest carbon–carbon bond and linear geometry at the multiple bond?
A) Ethane
B) Ethene
C) Ethyne
D) Propene
Answer: C
Explain: Ethyne contains an sp-hybridized C≡C triple bond (180° bond angle, bond length ≈ 120 pm), shorter and stronger than C=C (134 pm) or C–C (154 pm).', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-2', 'al-nie-2017-chemistry-1-8', '8.2 Reactions of alkanes, alkenes and alkynes', 'Contrast free-radical substitution of alkanes with electrophilic addition of alkenes/alkynes and terminal alkyne acidity.', 'Core concept
• Alkanes: Low polarity and strong C–C/C–H σ bonds make alkanes unreactive toward acids, bases, and oxidizing agents at room temperature. They undergo combustion and free-radical substitution with Cl2/Br2 under UV light (initiation, propagation, termination).
• Alkenes: Electron-rich π bond attacks electrophiles (electrophilic addition):
  - H2 / Ni (heat) → alkane.
  - Br2 in CCl4 → vicinal dibromide (red-brown Br2 decolourizes — test for unsaturation).
  - HX → haloalkane following Markovnikov''s rule (H adds to the C with more H atoms, via the more stable carbocation).
  - Cold dilute KMnO4 (or alkaline KMnO4) → syn-diol (purple decolourizes, brown MnO2).
  - Ozonolysis (1. O3, 2. Zn/H2O) → cleaves C=C into aldehydes/ketones.
• Alkynes: Undergo stepwise addition (2 mol H2/Ni → alkane; H2/Lindlar catalyst → cis-alkene; Br2/CCl4 → tetrabromide). Acid-catalysed hydration (H2O, H2SO4, HgSO4) gives an enol that tautomerizes to a ketone (ethyne → ethanal). Terminal alkynes react with NaNH2 or ammoniacal AgNO3 / CuCl to give acetylide precipitates.

Exam tip
Propene + HBr gives 2-bromopropane as the major product via the secondary carbocation. In the presence of peroxides (ROOR), HBr adds anti-Markovnikov via a free-radical mechanism to give 1-bromopropane.

Worked example
Problem: Propene reacts with cold dilute alkaline KMnO4, and separately with excess O3 followed by Zn/H2O. Name the organic products in each case.
Solution:
• With cold dilute alkaline KMnO4: syn-dihydroxylation yields propane-1,2-diol (CH3CH(OH)CH2OH).
• With O3 then Zn/H2O: oxidative cleavage of CH3CH=CH2 breaks the C=C bond to give ethanal (CH3CHO) and methanal (HCHO).

Checkpoint
Q: Which reagent distinguishes but-1-yne from but-2-yne at room temperature?
A) Br2 in CCl4
B) Cold alkaline KMnO4
C) Ammoniacal AgNO3
D) H2 / Ni
Answer: C
Explain: Both alkynes decolourize Br2/CCl4 and KMnO4, and both hydrogenate. Only a terminal alkyne (but-1-yne) has an acidic ≡C–H proton that forms a white silver acetylide precipitate with [Ag(NH3)2]+.', 11, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-3', 'al-nie-2017-chemistry-1-8', '8.3 Bonding in benzene', 'Explain the Kekulé vs delocalized π-cloud model of benzene using bond lengths, enthalpy of hydrogenation and stability.', 'Core concept
Benzene (C6H6) is a planar, regular hexagon with all C–C–C and H–C–C bond angles equal to 120°.
• Each carbon is sp² hybridized, forming three σ bonds (two to adjacent C, one to H).
• The six unhybridized 2p_z orbitals overlap sideways around the entire ring to form a continuous, delocalized 6-electron π system above and below the plane.
• Evidence against alternating single/double bonds (Kekulé structure):
  1. All six C–C bond lengths are identical (139 pm), intermediate between C–C (154 pm) and C=C (134 pm).
  2. Enthalpy of hydrogenation: cyclohexene = −120 kJ mol⁻¹; hypothetical cyclohexa-1,3,5-triene ≈ −360 kJ mol⁻¹; observed benzene = −208 kJ mol⁻¹. The difference (152 kJ mol⁻¹) is the delocalization (resonance) energy.
  3. Benzene resists addition (e.g. does not decolourize Br2/CCl4) and instead undergoes electrophilic substitution to preserve the aromatic sextet.

Watch out
Benzene does NOT decolourize Br2 in CCl4 or cold dilute KMnO4 in the dark — never confuse aromatic unsaturation with alkene unsaturation.

Worked example
Problem: Using ΔH°(hydrogenation of cyclohexene) = −120 kJ mol⁻¹ and ΔH°(hydrogenation of benzene) = −208 kJ mol⁻¹, calculate the resonance stabilization energy of benzene.
Solution:
Expected ΔH° for three isolated C=C bonds = 3 × (−120) = −360 kJ mol⁻¹.
Observed ΔH° = −208 kJ mol⁻¹ (less exothermic, meaning benzene is lower in energy).
Resonance stabilization energy = 360 − 208 = 152 kJ mol⁻¹.

Checkpoint
Q: Why does benzene undergo electrophilic substitution rather than electrophilic addition?
A) Benzene has no π electrons
B) Addition would destroy the stable delocalized π sextet
C) Benzene carbons are sp³ hybridized
D) Substitution is always faster than addition in all hydrocarbons
Answer: B
Explain: Retaining the closed loop of 6 delocalized π electrons preserves ~152 kJ mol⁻¹ of resonance stabilization; addition destroys aromaticity.', 8, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-4', 'al-nie-2017-chemistry-1-8', '8.4 Reactions of benzene', 'Master electrophilic aromatic substitution: nitration, halogenation, Friedel–Crafts alkylation/acylation and side-chain oxidation.', 'Core concept
Benzene reacts with strong electrophiles (E⁺) via electrophilic aromatic substitution (SEAr):
1. Formation of electrophile E⁺.
2. Slow nucleophilic attack of the π ring on E⁺ to form a resonance-stabilized arenium ion (Wheland intermediate).
3. Fast loss of H⁺ to restore aromaticity.

Key reactions:
• Nitration: conc. HNO3 + conc. H2SO4 at 50–55 °C → nitrobenzene (E⁺ = NO2⁺).
• Halogenation: Cl2/FeCl3 (or Fe) or Br2/FeBr3 (or Fe) → chlorobenzene/bromobenzene (E⁺ = Cl⁺/Br⁺ complex).
• Friedel–Crafts alkylation: RCl + anhydrous AlCl3 → alkylbenzene (R⁺; can rearrange; polysubstitution occurs).
• Friedel–Crafts acylation: RCOCl + anhydrous AlCl3 → aryl ketone (R–C≡O⁺; no rearrangement; deactivates ring).
• Side-chain reactions of alkylbenzenes: hot alkaline KMnO4 followed by H⁺ oxidizes any alkyl side chain having at least one benzylic H directly to –COOH (benzoic acid); Cl2 + UV light substitutes at the benzylic carbon.

Exam tip
Write the exact equation generating the nitronium ion: HNO3 + 2H2SO4 → NO2⁺ + H3O⁺ + 2HSO4⁻.

Worked example
Problem: Outline how to convert benzene into 1-phenylethanone (acetophenone) without carbocation rearrangement.
Solution:
React benzene with ethanoyl chloride (CH3COCl) in the presence of anhydrous AlCl3.
The acylium ion [CH3–C≡O]⁺ acts as the electrophile (Friedel–Crafts acylation) to give C6H5COCH3 + HCl.

Checkpoint
Q: Oxidation of ethylbenzene (C6H5CH2CH3) with hot alkaline KMnO4 followed by acidification with H2SO4 gives:
A) Phenylethanoic acid
B) Benzoic acid
C) Benzaldehyde
D) Phenol
Answer: B
Explain: Hot KMnO4 cleaves the alkyl side chain at the benzylic carbon (provided at least one benzylic C–H bond exists), yielding benzoate salt, which acidifies to benzoic acid (C6H5COOH).', 10, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-5', 'al-nie-2017-chemistry-1-8', '8.5 Directing effects in monosubstituted benzene', 'Predict ortho/para vs meta orientation and ring activation/deactivation in disubstituted benzene synthesis.', 'Core concept
A substituent already on benzene controls both the **rate** (activating vs deactivating) and the **position** (ortho/para vs meta) of a second electrophilic substitution:
• Ortho/para-directing & activating: –NH2, –NHR, –NR2, –OH, –OR, –NHCOCH3, –R (alkyl). Lone-pair donation (+M) or inductive/hyperconjugative release (+I) stabilizes the arenium ion at ortho and para positions.
• Ortho/para-directing & deactivating: –F, –Cl, –Br, –I. Strong electronegativity (−I) slows reaction, while weak lone-pair resonance (+M) still favours ortho/para attack.
• Meta-directing & deactivating: –NO2, –CN, –SO3H, –COOH, –CHO, –COR, –NH3⁺. Electron withdrawal (−M / −I) destabilizes ortho/para intermediates strongly, leaving meta as the least unfavourable position.

Synthetic strategy
Order of introduction matters! To make 3-nitrochlorobenzene (meta), nitrate first (–NO2 is meta-directing), then chlorinate. To make 4-nitrochlorobenzene (para), chlorinate first (–Cl is o/p-directing), then nitrate.

Watch out
Aniline (–NH2) and phenol (–OH) are so strongly activating that Br2(aq) gives 2,4,6-tribromo products, and conc. HNO3/H2SO4 protonates –NH2 to meta-directing –NH3⁺ (or oxidizes phenol).

Worked example
Problem: Propose a two-step synthesis of 3-bromonitrobenzene starting from benzene.
Solution:
Step 1: Nitrate benzene using conc. HNO3 / conc. H2SO4 at 55 °C to form nitrobenzene.
Step 2: Brominate nitrobenzene with Br2 / FeBr3 (heat). Since –NO2 is meta-directing, Br enters at position 3 to give 3-bromonitrobenzene.

Checkpoint
Q: Which substituent is ortho/para-directing yet deactivating toward electrophilic aromatic substitution?
A) –CH3
B) –NO2
C) –Cl
D) –OCH3
Answer: C
Explain: Halogens like –Cl withdraw electrons inductively (−I, making the ring less reactive than benzene) but donate lone-pair electron density by resonance (+M) during ortho/para attack.', 9, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-6', 'al-nie-2017-chemistry-1-8', '8.6 Alkyl halides and Grignard reagents', 'Prepare haloalkanes, use nucleophilic substitutions/eliminations, and synthesize alcohols/acids with Grignard reagents.', 'Core concept
Haloalkanes (R–X, X = Cl, Br, I) have a polar C^(δ+)–X^(δ−) bond. Reactivity increases down the group (R–I > R–Br > R–Cl > R–F) because C–X bond enthalpy decreases.
• Nucleophilic substitution (R–X + Nu⁻ → R–Nu + X⁻):
  - aq. OH⁻ → alcohols (R–OH)
  - KCN (aq/EtOH) → nitriles (R–CN, adds one carbon!)
  - excess NH3 (EtOH, pressure) → primary amines (R–NH2)
  - R''O⁻ → ethers (R–O–R'')
• Elimination (E): hot ethanolic KOH removes HX to form alkenes (major product follows Zaitsev''s rule: more substituted alkene).
• Grignard reagents (R–MgX): Prepared from R–X + dry Mg turnings in **dry ether** (anhydrous!). Because C^(δ−)–Mg^(δ+) acts as a strong carbanion nucleophile/base:
  - R–MgX + H2O / ROH / NH3 → R–H (alkane, hence dry conditions needed!).
  - R–MgX + HCHO then H3O⁺ → 1° alcohol (RCH2OH).
  - R–MgX + R''CHO then H3O⁺ → 2° alcohol.
  - R–MgX + R''COR'''' then H3O⁺ → 3° alcohol.
  - R–MgX + CO2(s) then H3O⁺ → carboxylic acid (RCOOH).

Exam tip
To test for halide ions released on warming R–X with aq. NaOH: acidify with dilute HNO3 first, then add AgNO3(aq) (Cl⁻ white, Br⁻ cream, I⁻ yellow).

Worked example
Problem: Starting from bromoethane, show how to synthesize propanoic acid by two different methods.
Solution:
Method 1 (Nitrile): CH3CH2Br + KCN (EtOH/H2O, heat) → CH3CH2CN; then acid hydrolysis (H3O⁺, heat) → CH3CH2COOH.
Method 2 (Grignard): CH3CH2Br + Mg (dry ether) → CH3CH2MgBr; bubble dry CO2 (or dry ice), then H3O⁺ → CH3CH2COOH.

Checkpoint
Q: Reacting ethylmagnesium bromide (CH3CH2MgBr) with propanone followed by dilute H2SO4 yields:
A) Pentan-3-ol
B) 2-methylbutan-2-ol
C) Butan-2-ol
D) Pentan-2-one
Answer: B
Explain: Grignard addition to a ketone (CH3COCH3) forms a tertiary alkoxide with the ethyl group attached to the carbonyl carbon, giving 2-methylbutan-2-ol upon acid workup.', 10, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-8-7', 'al-nie-2017-chemistry-1-8', '8.7 One-step and two-step nucleophilic substitution', 'Compare SN2 (bimolecular, inversion) and SN1 (unimolecular, carbocation, racemization) mechanisms and factors.', 'Core concept
Haloalkanes undergo nucleophilic substitution via two limiting mechanisms:
1. **SN2 (Bimolecular, one-step):**
   - Rate = k[R–X][Nu⁻]; second order overall.
   - Concerted backside attack through a 5-coordinate trigonal bipyramidal transition state.
   - Causes complete **inversion of configuration** (Walden inversion) at a chiral carbon.
   - Favoured by: 1° (and CH3X) haloalkanes (low steric hindrance), strong nucleophiles, polar aprotic solvents.
2. **SN1 (Unimolecular, two-step):**
   - Step 1 (slow, RDS): R–X → R⁺ + X⁻ (carbocation intermediate).
   - Step 2 (fast): R⁺ + Nu⁻ → R–Nu.
   - Rate = k[R–X]; first order overall (independent of [Nu⁻]).
   - Planar sp² carbocation allows attack from either face → **racemization** (loss of optical activity).
   - Favoured by: 3° haloalkanes (stable 3° carbocation due to +I / hyperconjugation), polar protic solvents (H2O/EtOH).

Watch out
Vinyl halides (CH2=CH–Cl) and aryl halides (C6H5Cl) do NOT undergo SN1 or SN2 under normal conditions because the C–X bond has partial double-bond character from lone-pair resonance and sp² C is resistant to backside attack.

Worked example
Problem: Optically active (R)-2-bromobutane is warmed with aqueous NaOH under conditions favouring SN2, and separately with aqueous ethanol under SN1 conditions. Predict the stereochemical outcome of each.
Solution:
• Under SN2: backside attack by OH⁻ inverts the stereocentre completely, giving optically active (S)-butan-2-ol.
• Under SN1: ionization forms a planar secondary carbocation attacked equally from both sides by H2O, yielding a racemic mixture (±)-butan-2-ol.

Checkpoint
Q: Which rate equation applies to the hydrolysis of 2-bromo-2-methylpropane in aqueous ethanol?
A) Rate = k[(CH3)3CBr][OH⁻]
B) Rate = k[(CH3)3CBr]
C) Rate = k[OH⁻]
D) Rate = k[(CH3)3CBr]²
Answer: B
Explain: 2-bromo-2-methylpropane is a tertiary haloalkane forming a stable tertiary carbocation in the rate-determining step (SN1), so the rate depends only on [(CH3)3CBr].', 10, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-9-1', 'al-nie-2017-chemistry-1-9', '9.1 Alcohols', 'Relate alcohol structure and hydrogen bonding to boiling points, acidity, oxidation, dehydration and Lucas test.', 'Core concept
Alcohols (R–OH) have higher boiling points than comparable alkanes or haloalkanes due to intermolecular O–H···O hydrogen bonding; lower alcohols (C1–C3) are miscible with water.
• **Acidity / Na reaction:** 2R–OH + 2Na → 2R–O⁻Na⁺ + H2(g) (weaker acids than water: R–OH < H2O < phenol < RCOOH; alkoxide stability decreases 1° > 2° > 3°).
• **Oxidation (acidified K2Cr2O7 or KMnO4):**
  - 1° alcohol → aldehyde (distil) → carboxylic acid (reflux).
  - 2° alcohol → ketone (no further mild oxidation).
  - 3° alcohol → resists oxidation.
• **Dehydration:** conc. H2SO4 (170 °C) or Al2O3 (350 °C) gives alkenes (ease: 3° > 2° > 1°).
• **Conversion to R–X:** PCl5 (steamy HCl fumes), SOCl2, or HX.
• **Lucas test (conc. HCl / anhydrous ZnCl2):** 3° → immediate turbidity; 2° → turbidity in ~5 min; 1° → no turbidity at room temperature.
• **Iodoform test (I2 + NaOH(aq)):** Positive (yellow CHI3 precipitate) for CH3CH(OH)–R (including ethanol!).

Exam tip
PCC (pyridinium chlorochromate) or distilling with acidified Cr2O7²⁻ stops 1° alcohol oxidation at the aldehyde; refluxing with Cr2O7²⁻ or MnO4⁻ drives it to the carboxylic acid.

Worked example
Problem: An alcohol C4H10O gives no immediate turbidity with Lucas reagent, forms a ketone on oxidation with acidified K2Cr2O7, and gives a yellow precipitate with I2/NaOH. Identify the alcohol.
Solution:
Oxidation to a ketone proves it is a secondary alcohol: butan-2-ol (CH3CH(OH)CH2CH3). It contains the CH3CH(OH)– group (positive iodoform test) and reacts slowly with Lucas reagent.

Checkpoint
Q: Which alcohol gives a positive iodoform test (yellow CHI3 precipitate with I2/NaOH) AND can be oxidized to a carboxylic acid with the same number of carbons?
A) Methanol
B) Ethanol
C) Propan-2-ol
D) Propan-1-ol
Answer: B
Explain: Ethanol (CH3CH2OH) is the only primary alcohol containing the CH3CH(OH)– motif, so it gives yellow CHI3 and oxidizes to ethanoic acid.', 10, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-9-2', 'al-nie-2017-chemistry-1-9', '9.2 Phenol', 'Explain the stronger acidity of phenol compared to alcohols and its reactions at the –OH group.', 'Core concept
Phenol (C6H5OH) is a weak acid (pK_a ≈ 10) — much stronger than alcohols (pK_a ≈ 16–18) and water (pK_a = 15.7), yet weaker than carbonic acid (pK_a ≈ 6.4) and carboxylic acids (pK_a ≈ 4–5).
• **Why phenol is acidic:** The phenoxide ion (C6H5O⁻) is stabilized by delocalization of the negative charge into the aromatic π system (four resonance contributors), whereas alkoxide ions (RO⁻) have localized charge destabilized by +I alkyl groups.
• **Diagnostic solubility:**
  - Dissolves in NaOH(aq): C6H5OH + NaOH → C6H5O⁻Na⁺ + H2O.
  - Does NOT dissolve in NaHCO3(aq) or liberate CO2(g) (unlike carboxylic acids).
• **Other –OH reactions:**
  - Reacts with Na metal to liberate H2(g).
  - Forms esters with acyl chlorides (RCOCl) or acid anhydrides (cannot be esterified efficiently with RCOOH + H⁺).
  - Gives a characteristic violet/purple complex with neutral FeCl3(aq).

Watch out
Phenol does NOT react with HX or PCl5 cleanly to give chlorobenzene because the C–O bond has partial double-bond character from lone-pair delocalization into the ring.

Worked example
Problem: Describe a simple chemical test-tube scheme to separate a mixture of phenol and benzoic acid dissolved in ether.
Solution:
1. Shake the ether solution with aqueous NaHCO3: only benzoic acid reacts to form water-soluble sodium benzoate (with CO2 effervescence). Separate the aqueous layer and acidify with HCl to precipitate benzoic acid.
2. Shake the remaining ether layer with aqueous NaOH: phenol forms water-soluble sodium phenoxide. Separate and acidify with HCl (or CO2) to regenerate phenol.

Checkpoint
Q: Which reagent reacts with benzoic acid with effervescence but does NOT react with phenol?
A) Na metal
B) NaOH(aq)
C) NaHCO3(aq)
D) Neutral FeCl3(aq)
Answer: C
Explain: Phenol is weaker than H2CO3, so it cannot displace CO2 from NaHCO3(aq), whereas benzoic acid (pK_a 4.2) readily liberates CO2.', 8, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-9-3', 'al-nie-2017-chemistry-1-9', '9.3 Reactivity of the ring in phenol', 'Understand strong ortho/para activation of the benzene ring in phenol during bromination, nitration and diazo coupling.', 'Core concept
The –OH group is a powerful **activating, ortho/para-directing** group (+M resonance donation of an oxygen lone pair outweighs −I electronegativity).
• **Bromination:** Phenol decolourizes Br2(aq) immediately at room temperature without any Lewis acid catalyst, forming a white precipitate of **2,4,6-tribromophenol**. (In non-polar CCl4 at 0 °C, monobromination gives mainly 4-bromophenol.)
• **Nitration:** Reacts with dilute HNO3 at room temperature to give a mixture of 2-nitrophenol (steam-volatile, intramolecular H-bonding) and 4-nitrophenol (higher boiling, intermolecular H-bonding). Conc. HNO3 gives 2,4,6-trinitrophenol (picric acid) alongside oxidation.
• **Kolbe–Schmitt / Reimer–Tiemann / Diazo coupling:** Phenoxide ion (C6H5O⁻, in cold alkaline solution) is even more activated and couples with benzenediazonium chloride at the para position to form orange/red azo dyes.

Exam tip
2-Nitrophenol has a lower boiling point than 4-nitrophenol because 2-nitrophenol forms **intramolecular** hydrogen bonds, whereas 4-nitrophenol forms **intermolecular** hydrogen bonds.

Worked example
Problem: Explain why bromination of benzene requires Br2 + FeBr3 and heating, whereas phenol reacts instantly with aqueous Br2 at room temperature to give 2,4,6-tribromophenol.
Solution:
In phenol, lone-pair resonance (+M) from –OH increases π electron density at the ortho and para positions and stabilizes the carbocation intermediate. Furthermore, in aqueous solution a small equilibrium concentration of phenoxide ion (C6H5O⁻) exists, which activates the ring even more strongly.

Checkpoint
Q: Treating phenol with excess bromine water at room temperature produces:
A) Bromobenzene
B) 3-bromophenol
C) 2,4,6-tribromophenol (white precipitate)
D) No reaction without FeBr3
Answer: C
Explain: Strong +M activation by –OH allows rapid trisubstitution at both ortho and the para positions without a catalyst.', 8, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-9-4', 'al-nie-2017-chemistry-1-9', '9.4 Aldehydes and ketones', 'Compare nucleophilic addition to C=O, Brady''s test, Tollens''/Fehling''s oxidation tests, iodoform and reduction.', 'Core concept
The carbonyl group (C=O) is planar (sp², 120°) and strongly polar (C^(δ+)=O^(δ−)), so it undergoes **nucleophilic addition** (e.g. HCN, NaBH4, LiAlH4, Grignard reagents) and **condensation** (addition–elimination with NH2–G).
• **Reactivity:** Aldehydes (RCHO) are more reactive than ketones (R2CO) because aldehydes have less steric hindrance and only one electron-donating (+I) alkyl group.
• **Key reactions:**
  - **2,4-DNP (Brady''s reagent):** Orange/yellow/red precipitate with BOTH aldehydes and ketones (confirms C=O).
  - **HCN (KCN + dilute H2SO4):** Gives cyanohydrins (RCH(OH)CN); racemic if chiral.
  - **Reduction:** NaBH4 (in MeOH/H2O) or LiAlH4 (dry ether, then H3O⁺) reduces aldehydes → 1° alcohols and ketones → 2° alcohols.
  - **Aldol condensation:** Aldehydes/ketones with an α-H react in dilute NaOH to form β-hydroxy carbonyls (and α,β-unsaturated carbonyls on warming).
• **Distinguishing aldehydes from ketones:**
  - **Tollens'' reagent ([Ag(NH3)2]⁺):** Silver mirror with aldehydes only.
  - **Fehling''s solution (Cu²⁺ tartrate):** Brick-red Cu2O precipitate with aliphatic aldehydes (negative with benzaldehyde and ketones).
  - **Iodoform test (I2/NaOH):** Yellow CHI3 precipitate for methyl ketones (CH3CO–R) and ethanal (CH3CHO).

Watch out
NaBH4 reduces aldehydes and ketones selectively without reducing carboxylic acids or esters, whereas LiAlH4 reduces all four.

Worked example
Problem: An organic compound C3H6O gives an orange precipitate with 2,4-DNP, no silver mirror with Tollens'' reagent, and a yellow precipitate with I2/NaOH. Identify it and write the equation for its reaction with HCN.
Solution:
2,4-DNP + negative Tollens'' proves it is a ketone: propanone (CH3COCH3), which also has CH3CO– for the iodoform test.
With HCN: CH3COCH3 + HCN → (CH3)2C(OH)CN (2-hydroxy-2-methylpropanenitrile).

Checkpoint
Q: Which pair of compounds can be distinguished using Fehling''s solution on warming?
A) Propanal and propanone
B) Propanone and butanone
C) Benzaldehyde and propanone
D) Ethanoic acid and ethanol
Answer: A
Explain: Propanal (an aliphatic aldehyde) reduces Cu²⁺ in Fehling''s solution to a brick-red Cu2O precipitate, whereas propanone (a ketone) and aromatic aldehydes like benzaldehyde do not react.', 11, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-9-5', 'al-nie-2017-chemistry-1-9', '9.5 Carboxylic acids', 'Explain carboxylic acid dimerization and acidity trends, esterification, acyl chloride formation and reduction.', 'Core concept
Carboxylic acids (RCOOH) form hydrogen-bonded cyclic dimers in liquid/vapour phases, giving them higher boiling points than alcohols of similar molar mass.
• **Acidity (pK_a ≈ 4–5):** Dissociation yields the carboxylate ion (RCOO⁻), where the negative charge is equally delocalized over two electronegative oxygen atoms.
  - Electron-withdrawing groups (−I, e.g. Cl3CCOOH > ClCH2COOH > CH3COOH) stabilize RCOO⁻ and **increase** acidity.
  - Electron-donating groups (+I, e.g. CH3) destabilize RCOO⁻ and **decrease** acidity (HCOOH > CH3COOH).
• **Reactions:**
  - With NaOH / Na2CO3 / NaHCO3 → carboxylate salt (+ CO2 effervescence with carbonates).
  - Esterification: RCOOH + R''OH ⇌ RCOOR'' + H2O (conc. H2SO4 catalyst, reflux).
  - Acyl chloride formation: PCl5, PCl3, or SOCl2 → RCOCl.
  - Reduction: LiAlH4 (dry ether, then H3O⁺) → 1° alcohol (RCH2OH). (NaBH4 does NOT reduce RCOOH.)
  - Methanoic acid (HCOOH) is unusual: it contains an aldehyde-like H–C=O unit and reduces Tollens''/KMnO4 to CO2 + H2O.

Exam tip
When comparing acidities, always draw the two resonance structures of RCOO⁻ and state how substituents stabilize or destabilize the conjugate base.

Worked example
Problem: Arrange ethanoic acid, chloroethanoic acid, and phenol in order of increasing acidity, and justify your answer.
Solution:
Phenol < ethanoic acid < chloroethanoic acid.
Phenoxide delocalizes charge onto carbon atoms (less stable than carboxylate where charge sits on two O atoms). In chloroethanoic acid, the electronegative –Cl atom pulls electron density away (−I), further stabilizing ClCH2COO⁻.

Checkpoint
Q: Which reagent reduces benzoic acid (C6H5COOH) directly to phenylmethanol (C6H5CH2OH)?
A) NaBH4 in ethanol
B) H2 / Ni at room temperature
C) LiAlH4 in dry ether, followed by H3O⁺
D) Cold acidified K2Cr2O7
Answer: C
Explain: Carboxylic acids require the strong reducing agent LiAlH4 (with anhydrous ether, then aqueous acid workup) to reduce –COOH to –CH2OH.', 9, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-9-6', 'al-nie-2017-chemistry-1-9', '9.6 Acid derivatives', 'Compare reactivity of acyl chlorides, acid anhydrides, esters and amides in nucleophilic acyl substitution.', 'Core concept
Carboxylic acid derivatives (R–CO–Z) undergo **nucleophilic acyl substitution** (addition–elimination).
• **Reactivity order:** Acyl chloride (RCOCl) > acid anhydride ((RCO)2O) > ester (RCOOR'') > amide (RCONH2).
  Why? Cl⁻ is the best leaving group and Cl withdraws electrons strongly (−I), whereas –NH2 donates its lone pair strongly into C=O (+M), lowering carbonyl electrophilicity and making NH2⁻ a poor leaving group.
• **Acyl chlorides (RCOCl):** React vigorously at room temperature:
  - + H2O → RCOOH + HCl(g) (steamy white fumes)
  - + R''OH → RCOOR'' + HCl (irreversible esterification)
  - + 2NH3 → RCONH2 + NH4Cl (or with 1°/2° amines → N-substituted amides)
• **Esters (RCOOR''):** Pleasant fruity smells.
  - Acid hydrolysis (dilute H2SO4, reflux): reversible → RCOOH + R''OH.
  - Alkaline hydrolysis / saponification (NaOH(aq), reflux): irreversible → RCOO⁻Na⁺ + R''OH.
• **Amides (RCONH2):** Neutral (lone pair delocalized into C=O). Dehydrated by P2O5/SOCl2 to nitriles (RCN); hydrolysed by hot acid or hot alkali; Hofmann bromamide degradation (Br2 + NaOH(aq)) shortens chain by one carbon: RCONH2 → RNH2.

Watch out
Alkaline hydrolysis of an ester is irreversible because the carboxylic acid formed is immediately deprotonated to the resonance-stabilized carboxylate ion (RCOO⁻).

Worked example
Problem: Write balanced equations for the reaction of ethanoyl chloride with (a) water, (b) excess ammonia, and (c) ethanol.
Solution:
(a) CH3COCl + H2O → CH3COOH + HCl
(b) CH3COCl + 2NH3 → CH3CONH2 + NH4Cl
(c) CH3COCl + CH3CH2OH → CH3COOCH2CH3 + HCl

Checkpoint
Q: Why is ethanoyl chloride far more reactive toward water than ethyl ethanoate?
A) Ethanoyl chloride has a higher molar mass
B) Cl⁻ is a much better leaving group and –Cl withdraws electrons strongly from the carbonyl carbon
C) Ethyl ethanoate has hydrogen bonding
D) Ethanoyl chloride reacts by an SN1 mechanism
Answer: B
Explain: In RCOCl, Cl⁻ is a weak base/excellent leaving group and –I withdrawal makes the carbonyl carbon strongly δ+, whereas –OEt donates π density (+M) and EtO⁻ is a poorer leaving group.', 10, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-10-1', 'al-nie-2017-chemistry-1-10', '10.1 Amines and aniline', 'Prepare aliphatic amines and aniline, and compare their reactions with acyl chlorides, haloalkanes and nitrous acid.', 'Core concept
Amines are organic derivatives of ammonia: primary (RNH2), secondary (R2NH), tertiary (R3N), and aromatic (aniline, C6H5NH2).
• **Preparation:**
  - Aliphatic 1° amines: reduction of nitriles (RCN + LiAlH4 or H2/Ni) or amides (RCONH2 + LiAlH4), or Hofmann degradation of amides (RCONH2 + Br2 + 4NaOH → RNH2 + Na2CO3 + 2NaBr + 2H2O). (Alkylation of NH3 with R–X gives a mixture of 1°, 2°, 3° amines and 4° ammonium salts.)
  - Aniline: reduction of nitrobenzene with Sn + conc. HCl (followed by NaOH(aq) to liberate free C6H5NH2 from C6H5NH3⁺).
• **Reactions:**
  - Acid-base: form soluble salts with HCl(aq), regenerated by NaOH(aq).
  - Acylation: RNH2 + R''COCl → N-substituted amide (R''CONHR).
  - **With HNO2 (NaNO2 + HCl, 0–5 °C):**
    - Aliphatic 1° amine → unstable R–N2⁺ → N2(g) + alcohols/alkenes.
    - Aromatic 1° amine (aniline) → stable **benzenediazonium chloride** (C6H5N2⁺Cl⁻) at 0–5 °C.

Exam tip
To stop polysubstitution when converting a haloalkane to a pure primary amine with one extra carbon, react R–X with KCN then reduce R–CN with LiAlH4 or H2/Ni.

Worked example
Problem: How is nitrobenzene converted to aniline in the laboratory, and why is NaOH added at the end?
Solution:
Reflux nitrobenzene with tin (Sn) and concentrated HCl. Because the medium is strongly acidic, aniline forms soluble anilinium chloride (C6H5NH3⁺Cl⁻). Adding excess NaOH(aq) neutralizes the salt to liberate free aniline (C6H5NH2).

Checkpoint
Q: Which reagent converts propanamide (CH3CH2CONH2) into ethylamine (CH3CH2NH2)?
A) LiAlH4 in dry ether
B) Br2 and aqueous NaOH (Hofmann degradation)
C) P2O5 on heating
D) NaNO2 + HCl at 0 °C
Answer: B
Explain: Hofmann bromamide degradation removes the carbonyl carbon as carbonate, shortening the chain by one carbon (C3 amide → C2 amine). LiAlH4 would give propylamine.', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-10-2', 'al-nie-2017-chemistry-1-10', '10.2 Basicity of amines', 'Rank gas-phase and aqueous basicity of ammonia, 1°/2°/3° aliphatic amines, aniline and amides.', 'Core concept
Amines act as Brønsted–Lowry bases (accept H⁺) and Lewis bases (donate the N lone pair). Base strength depends on how available the lone pair is and how well the conjugate acid (RNH3⁺) is stabilized.
• **Aliphatic amines vs NH3 (in water):**
  - Methyl/ethyl amines are stronger bases than NH3 because +I alkyl groups push electron density toward N and stabilize the ammonium ion.
  - In aqueous solution, hydration of the ammonium ion competes with +I inductive effect and steric hindrance: typically **2° > 1° > 3° > NH3** (e.g. (CH3)2NH > CH3NH2 > (CH3)3N > NH3).
• **Aniline (C6H5NH2) vs NH3:**
  - Aniline is a **much weaker** base than NH3 and aliphatic amines (pK_b ≈ 9.4 vs ~3.3 for CH3NH2) because the nitrogen lone pair is delocalized into the benzene π ring, reducing availability for protonation.
  - Electron-donating groups (e.g. 4-CH3O–) increase aniline basicity; electron-withdrawing groups (e.g. 4-NO2–) decrease it further.
• **Amides (RCONH2):** Essentially neutral in water because the lone pair is strongly delocalized into the electronegative carbonyl oxygen.

Watch out
Never confuse gas-phase basicity (3° > 2° > 1° > NH3, purely +I) with aqueous basicity (where solvation of RNH3⁺ by H-bonding drops 3° amines below 2° and 1°).

Worked example
Problem: Arrange in order of increasing basicity in aqueous solution: ethanamide (CH3CONH2), aniline (C6H5NH2), ammonia (NH3), ethylamine (CH3CH2NH2), diethylamine ((CH3CH2)2NH).
Solution:
CH3CONH2 (neutral, lone pair delocalized into C=O) < C6H5NH2 (lone pair delocalized into benzene ring) < NH3 < CH3CH2NH2 (+I alkyl stabilization) < (CH3CH2)2NH (two +I groups and good solvation).

Checkpoint
Q: Why is aniline (C6H5NH2) a weaker base than cyclohexylamine (C6H11NH2)?
A) Aniline has a higher molar mass
B) The nitrogen lone pair in aniline is delocalized into the benzene π system
C) Cyclohexylamine cannot form hydrogen bonds
D) Aniline is insoluble in dilute HCl
Answer: B
Explain: Delocalization of the nitrogen lone pair over the aromatic ring reduces electron density on N and is lost upon protonation, making aniline a much weaker base.', 8, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-10-3', 'al-nie-2017-chemistry-1-10', '10.3 Diazonium salts', 'Prepare benzenediazonium chloride at 0–5 °C and use its replacement and azo-coupling reactions in synthesis.', 'Core concept
Primary aromatic amines react with nitrous acid (NaNO2 + HCl) at **0–5 °C** to form relatively stable **arenediazonium salts**:
`C6H5NH2 + NaNO2 + 2HCl → C6H5N2⁺Cl⁻ + NaCl + 2H2O` (0–5 °C).
The –N≡N⁺ group is stabilized by resonance with the benzene ring only below ~5 °C; above 5 °C it decomposes to phenol and N2(g).

Two major reaction classes:
1. **Replacement reactions (loss of N2(g)):**
   - Warm with H2O → phenol (C6H5OH).
   - CuCl / HCl or CuBr / HBr (Sandmeyer reaction) → chlorobenzene / bromobenzene.
   - KI(aq) → iodobenzene.
   - CuCN / KCN → benzonitrile (C6H5CN, hydrolyses to benzoic acid!).
   - H3PO2 (or EtOH) → benzene (removes –NH2!).
   - HBF4, heat (Schiemann) → fluorobenzene.
2. **Azo coupling (retains –N=N–):**
   - Reacts with activated rings like alkaline phenol (C6H5O⁻) or aniline at 0–5 °C to give brightly coloured **azo dyes** (e.g. 4-hydroxyazobenzene, orange solid).

Exam tip
Diazonium salts let you introduce –F, –I, –CN, or –OH onto benzene cleanly, or remove an –NH2 group after using it as a strong ortho/para director!

Worked example
Problem: Starting from benzenediazonium chloride, write reagents to prepare (a) iodobenzene, (b) benzoic acid, and (c) an orange azo dye.
Solution:
(a) Warm with KI(aq) → C6H5I + N2 + KCl.
(b) React with CuCN/KCN → C6H5CN; reflux with dilute H2SO4 → C6H5COOH.
(c) Add to phenol dissolved in cold NaOH(aq) at 0–5 °C → 4-hydroxyazobenzene (orange).

Checkpoint
Q: What happens if benzenediazonium chloride solution is warmed above 10 °C with water?
A) Aniline is regenerated
B) Phenol and nitrogen gas are formed
C) Nitrobenzene is formed
D) An orange azo dye precipitates
Answer: B
Explain: Arenediazonium ions hydrolyse on warming above 5–10 °C: C6H5N2⁺ + H2O → C6H5OH + N2(g) + H⁺.', 9, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-11-1', 'al-nie-2017-chemistry-1-11', '11.1 Reaction rate and the factors affecting it', 'Define average vs instantaneous rate, relate stoichiometric rates, and measure rates experimentally.', 'Core concept
For a general reaction `aA + bB → cC + dD`, the rate of reaction is always positive and normalized by stoichiometric coefficients:
`Rate = -(1/a) d[A]/dt = -(1/b) d[B]/dt = +(1/c) d[C]/dt = +(1/d) d[D]/dt` (units: mol dm⁻³ s⁻¹).
• **Average rate:** `Δ[P]/Δt` over a finite interval.
• **Instantaneous rate:** slope of the tangent to the concentration–time curve at time t; **initial rate** is the tangent at t = 0.
• **Factors increasing rate:** higher concentration/pressure (more frequent collisions), higher temperature (higher fraction of molecules with E ≥ E_a), larger surface area (for solids), and a positive catalyst (lowers E_a).
• **Measurement methods:** gas volume/pressure change, mass loss, titration of quenched samples, colourimetry (absorbance), or electrical conductivity.

Watch out
When a question asks for the "rate of disappearance of A" (`-d[A]/dt`), do NOT divide by its stoichiometric coefficient `a`; divide by `a` only when computing the overall "rate of reaction".

Worked example
Problem: In `2N2O5(g) → 4NO2(g) + O2(g)`, O2 forms at 0.015 mol dm⁻³ s⁻¹. Find the rate of disappearance of N2O5 and rate of formation of NO2.
Solution:
Rate of reaction = d[O2]/dt = 0.015 mol dm⁻³ s⁻¹.
Rate of disappearance of N2O5 = 2 × 0.015 = 0.030 mol dm⁻³ s⁻¹.
Rate of formation of NO2 = 4 × 0.015 = 0.060 mol dm⁻³ s⁻¹.

Checkpoint
Q: For `N2(g) + 3H2(g) → 2NH3(g)`, if NH3 is produced at 0.40 mol dm⁻³ s⁻¹, what is the rate of consumption of H2?
A) 0.20 mol dm⁻³ s⁻¹
B) 0.40 mol dm⁻³ s⁻¹
C) 0.60 mol dm⁻³ s⁻¹
D) 0.80 mol dm⁻³ s⁻¹
Answer: C
Explain: -(1/3)d[H2]/dt = +(1/2)d[NH3]/dt = 0.20, so -d[H2]/dt = 3 × 0.20 = 0.60 mol dm⁻³ s⁻¹.', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-11-2', 'al-nie-2017-chemistry-1-11', '11.2 Collision theory', 'Use Maxwell–Boltzmann distribution, activation energy and Arrhenius ideas to explain temperature and catalyst effects.', 'Core concept
According to **collision theory**, a reaction occurs only when reactant particles collide with:
1. Energy ≥ **activation energy (`E_a`)**, and
2. Correct **steric orientation** (probability factor p).
• **Maxwell–Boltzmann distribution:** Shows the spread of molecular kinetic energies at temperature T.
  - Raising T shifts the peak right and lowers its height (total area = total molecules remains constant).
  - Crucially, the shaded area beyond `E_a` (fraction of molecules with E ≥ E_a, `e^(-E_a/RT)`) increases **exponentially** — a 10 K rise near room temperature typically doubles the rate, mostly via `e^(-E_a/RT)` rather than collision frequency.
• **Arrhenius equation:** `k = A e^(-E_a/RT)`, or `ln k = ln A − E_a/(RT)`. A plot of `ln k` vs `1/T` is linear with gradient `-E_a/R`.

Exam tip
When sketching two Maxwell–Boltzmann curves (T1 < T2), both curves MUST start at the origin (0, 0), the T2 peak must be lower and shifted right, and the curves cross once so T2 is higher in the high-energy tail.

Worked example
Problem: State two reasons why increasing temperature increases the rate of a gas-phase reaction, and identify which one dominates.
Solution:
1. Molecules move faster, increasing collision frequency (minor effect, proportional to √T).
2. A much larger fraction of molecules possess energy ≥ E_a (major effect, increases exponentially via e^(-E_a/RT)).

Checkpoint
Q: In a Maxwell–Boltzmann distribution, what happens when a catalyst is added at constant temperature?
A) The peak shifts to the right
B) The total area under the curve increases
C) The curve is unchanged, but the E_a threshold moves to the left
D) The average kinetic energy increases
Answer: C
Explain: A catalyst does not alter molecular energies or temperature; it provides an alternative pathway with lower activation energy E_a, moving the vertical E_a line left so a larger fraction of collisions succeed.', 9, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-11-3', 'al-nie-2017-chemistry-1-11', '11.3 Rate laws and order', 'Determine reaction order and rate constant k from initial-rate data and recognize zero-, first- and second-order half-lives.', 'Core concept
The **rate law** (determined experimentally, NOT from stoichiometry) has the form:
`Rate = k [A]^m [B]^n`
• `m`, `n`: partial orders with respect to A, B; `m + n` = overall order.
• Units of `k`: `mol^(1 - order) dm^(3(order - 1)) s⁻¹` (e.g. 0th: `mol dm⁻³ s⁻¹`; 1st: `s⁻¹`; 2nd: `mol⁻¹ dm³ s⁻¹`).
• **Half-life (`t_{1/2}`):**
  - Zero order: `t_{1/2} = [A]_0 / (2k)` (decreases as reaction proceeds; `[A]` vs `t` is linear).
  - First order: `t_{1/2} = ln 2 / k = 0.693 / k` (**constant**, independent of `[A]_0`; `ln[A]` vs `t` is linear).
  - Second order: `t_{1/2} = 1 / (k[A]_0)` (doubles each half-life; `1/[A]` vs `t` is linear).

Formula lab
Title: Rate equation explorer (Rate = k × [A]^m × [B]^n)
Op: mul3
A: Rate constant k | 0.04 | dm³ mol⁻¹ s⁻¹
B: [A] | 0.25 | mol dm⁻³
C: [B] | 0.40 | mol dm⁻³
Out: Reaction rate | mol dm⁻³ s⁻¹
Note: Models a first-order-in-A, first-order-in-B rate law (Rate = k[A][B]); doubling [A] doubles the rate.

Worked example
Problem: For `A + B → C`, doubling [A] at fixed [B] quadruples the initial rate; doubling [B] at fixed [A] doubles the rate. When [A] = 0.10 and [B] = 0.20 mol dm⁻³, initial rate = 4.0 × 10⁻⁴ mol dm⁻³ s⁻¹. Find the rate law and k.
Solution:
Order in A = 2 (2² = 4); order in B = 1 (2¹ = 2). Rate = k[A]²[B].
k = 4.0 × 10⁻⁴ / [(0.10)²(0.20)] = 4.0 × 10⁻⁴ / 0.0020 = 0.20 mol⁻² dm⁶ s⁻¹.

Checkpoint
Q: A reaction has successive half-lives of 40 s, 40 s, and 40 s. What is the overall order of the reaction?
A) Zero order
B) First order
C) Second order
D) Third order
Answer: B
Explain: Only a first-order reaction has a constant half-life (`t_{1/2} = 0.693/k`) independent of initial concentration.', 10, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-11-4', 'al-nie-2017-chemistry-1-11', '11.4 Physical nature and catalysts', 'Distinguish homogeneous and heterogeneous catalysis, surface adsorption, and autocatalysis.', 'Core concept
A **catalyst** increases reaction rate by providing an alternative pathway with lower activation energy (`E_a`) without being permanently consumed; it speeds up forward and reverse reactions equally and does **not** change `ΔH` or `K_c`.
• **Homogeneous catalysis:** Catalyst and reactants are in the same phase, acting via an intermediate species (e.g. Fe²⁺/Fe³⁺ catalysing `S2O8²⁻ + 2I⁻ → 2SO4²⁻ + I2`; conc. H2SO4 in esterification).
• **Heterogeneous catalysis:** Catalyst is in a different phase (typically solid catalyst with gases/liquids), operating via:
  1. Adsorption of reactants onto active sites (weakening internal bonds),
  2. Surface reaction,
  3. Desorption of products.
  Examples: Fe in Haber process, V2O5 in Contact process, Pt/Pd/Rh in catalytic converters.
• **Autocatalysis:** A product catalyses the reaction itself (e.g. Mn²⁺ in `MnO4⁻ + C2O4²⁻ + H⁺`, where rate starts slow, accelerates, then slows as reactants deplete).

Watch out
Catalyst poisoning occurs when impurities (e.g. Pb or S compounds) bind irreversibly to active sites on a heterogeneous catalyst, blocking reactant adsorption.

Worked example
Problem: Explain why adding MnSO4 at the start eliminates the induction period in the reaction between acidified KMnO4 and ethanedioic acid (H2C2O4).
Solution:
The uncatalysed reaction between two negatively charged ions (MnO4⁻ and C2O4²⁻) has a high activation energy due to electrostatic repulsion. Mn²⁺ formed in situ acts as an autocatalyst (oxidized to Mn³⁺ by MnO4⁻, which then oxidizes C2O4²⁻ back to Mn²⁺). Adding Mn²⁺ initially provides this low-E_a pathway immediately.

Checkpoint
Q: Which statement about a catalyst is FALSE?
A) It lowers the activation energy of both forward and reverse reactions
B) It increases the equilibrium constant K_c
C) It may form a temporary intermediate or surface-adsorbed species
D) It leaves the enthalpy change ΔH unchanged
Answer: B
Explain: Catalysts lower E_a equally for forward and reverse steps, helping the system reach equilibrium faster without changing the position of equilibrium or K_c.', 8, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-11-5', 'al-nie-2017-chemistry-1-11', '11.5 Reaction mechanisms', 'Relate elementary steps, molecularity and the rate-determining step to experimental rate laws.', 'Core concept
Most reactions occur as a sequence of **elementary steps** (unimolecular, bimolecular, or rarely termolecular).
• **Molecularity:** Number of species colliding in a single elementary step (always a positive integer; applies ONLY to elementary steps).
• **Order:** Experimental exponent in the rate law (can be zero or fractional; applies to the overall reaction).
• **Rate-determining step (RDS):** The slowest elementary step in the mechanism. The overall rate law is governed by the RDS (and any fast pre-equilibria preceding it).
  - An **intermediate** is formed in one step and consumed in a later step; it must NOT appear in the final overall rate law.
  - If an intermediate appears in the RDS, substitute for its concentration using a fast equilibrium expression.

Exam tip
If the experimental rate law differs from the stoichiometric equation, the reaction MUST proceed by a multi-step mechanism!

Worked example
Problem: For `2NO2(g) + F2(g) → 2NO2F(g)`, the experimental rate law is `Rate = k[NO2][F2]`. Propose a consistent two-step mechanism.
Solution:
Step 1 (slow, RDS): `NO2 + F2 → NO2F + F` (rate = k1[NO2][F2], matches experimental rate law!).
Step 2 (fast): `NO2 + F → NO2F`.
Sum: `2NO2 + F2 → 2NO2F`, with `F` as the reactive intermediate.

Checkpoint
Q: Consider the mechanism: Step 1 (slow): `NO2 + NO2 → NO3 + NO`; Step 2 (fast): `NO3 + CO → NO2 + CO2`. What is the rate law?
A) Rate = k[NO2][CO]
B) Rate = k[NO2]²[CO]
C) Rate = k[NO2]²
D) Rate = k[NO3][CO]
Answer: C
Explain: Step 1 is the slow RDS involving two NO2 molecules colliding, so Rate = k[NO2]²; CO enters only in the fast step after the RDS.', 9, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-1', 'al-nie-2017-chemistry-1-12', '12.1 Chemical equilibrium', 'Write Kc and Kp expressions, apply Le Chatelier''s principle, and explain why only temperature changes K.', 'Core concept
At **dynamic equilibrium**, forward and reverse reaction rates are equal and macroscopic concentrations stay constant.
• For `aA + bB ⇌ cC + dD`:
  - `K_c = ([C]^c [D]^d) / ([A]^a [B]^b)` (omit pure solids and pure liquids!).
  - For gases: `K_p = (P_C^c P_D^d) / (P_A^a P_B^b)`, related by `K_p = K_c (RT)^{Δn_g}` where `Δn_g = (c + d) - (a + b)` for gaseous species only.
• **Reaction quotient Q:** Compare `Q` with `K`: if `Q < K` (shifts right); `Q > K` (shifts left); `Q = K` (at equilibrium).
• **Le Chatelier''s principle:**
  - Concentration/pressure/volume changes shift the equilibrium position, leaving `K_c` and `K_p` **unchanged**.
  - **Only temperature** changes `K`: increasing T increases `K` for endothermic (`ΔH > 0`) reactions and decreases `K` for exothermic (`ΔH < 0`) reactions.

Watch out
Adding an inert gas at constant volume does NOT shift equilibrium because all reactant and product partial pressures stay unchanged.

Worked example
Problem: For `N2(g) + 3H2(g) ⇌ 2NH3(g)` (ΔH = −92 kJ mol⁻¹), an equilibrium mixture in a 2.0 dm³ vessel contains 0.40 mol N2, 0.60 mol H2, and 0.40 mol NH3. Calculate K_c.
Solution:
[N2] = 0.40/2.0 = 0.20 mol dm⁻³; [H2] = 0.60/2.0 = 0.30 mol dm⁻³; [NH3] = 0.40/2.0 = 0.20 mol dm⁻³.
K_c = [NH3]² / ([N2][H2]³) = (0.20)² / [0.20 × (0.30)³] = 0.040 / 0.0054 = 7.41 mol⁻² dm⁶.

Checkpoint
Q: For `PCl5(g) ⇌ PCl3(g) + Cl2(g)` (ΔH > 0), which change increases the equilibrium constant K_p?
A) Increasing total pressure
B) Adding more PCl5
C) Increasing temperature
D) Adding a catalyst
Answer: C
Explain: Only temperature alters K_p. Because the forward reaction is endothermic (ΔH > 0), raising temperature shifts equilibrium right and increases K_p.', 10, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-2', 'al-nie-2017-chemistry-1-12', '12.2 Acids, bases and ionic equilibria', 'Calculate pH, pOH, Ka, Kb and pKw, and choose indicators for strong/weak acid-base titrations.', 'Core concept
• **Water auto-ionization:** `2H2O ⇌ H3O⁺ + OH⁻`, `K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶` at 25 °C (`pH + pOH = 14`). Since auto-ionization is endothermic, `K_w` increases and neutral pH drops below 7 at higher T (yet `[H⁺] = [OH⁻]`, so water stays neutral!).
• **Strong acids/bases:** Fully dissociated (e.g. 0.01 M HCl → pH = 2).
• **Weak acids (`HA ⇌ H⁺ + A⁻`):** `K_a = [H⁺][A⁻]/[HA] ≈ [H⁺]²/c` (valid when dissociation < 5%), so `[H⁺] ≈ √(K_a c)`. Similarly `[OH⁻] ≈ √(K_b c)` for weak bases, and `K_a × K_b = K_w` for a conjugate pair.
• **Salt hydrolysis:**
  - Strong acid + strong base (NaCl): pH = 7.
  - Weak acid + strong base (CH3COONa): basic (pH > 7).
  - Strong acid + weak base (NH4Cl): acidic (pH < 7).
• **Indicators:** Choose an indicator whose `pK_In ± 1` transition range falls on the steep vertical pH jump at the equivalence point (phenolphthalein 8.3–10.0 for weak acid/strong base; methyl orange 3.1–4.4 for strong acid/weak base).

Formula lab
Title: Dilute solution [H+] from pH check (Kw = [H+] × [OH-])
Op: div
A: Kw (25 °C) | 1e-14 | mol² dm⁻⁶
B: [OH⁻] | 0.001 | mol dm⁻³
Out: [H⁺] | mol dm⁻³
Note: At 25 °C, pH = -log10([H+]). Pure water has [H+] = [OH-] = 1e-7 mol dm⁻³ (pH 7).

Worked example
Problem: Calculate the pH of 0.10 mol dm⁻³ ethanoic acid (`K_a = 1.8 × 10⁻⁵ mol dm⁻³`) at 25 °C.
Solution:
[H⁺] = √(K_a × c) = √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ mol dm⁻³.
pH = −log₁₀(1.34 × 10⁻³) = 2.87.

Checkpoint
Q: Which indicator is most suitable for titrating aqueous ammonia (weak base) with hydrochloric acid (strong acid)?
A) Phenolphthalein (pH 8.3–10.0)
B) Methyl orange (pH 3.1–4.4)
C) Thymol blue (pH 8.0–9.6)
D) Alizarin yellow (pH 10.1–12.0)
Answer: B
Explain: At the equivalence point of NH3 + HCl, NH4⁺ hydrolyses to give an acidic solution (pH ~ 5.3) with a steep drop from ~7 to ~3, matching methyl orange.', 11, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-3', 'al-nie-2017-chemistry-1-12', '12.3 Buffer solutions', 'Explain how acidic and basic buffers resist pH change and calculate buffer pH using the Henderson–Hasselbalch equation.', 'Core concept
A **buffer solution** resists large changes in pH upon adding small amounts of strong acid or strong base, or upon moderate dilution.
• **Acidic buffer:** Weak acid + its conjugate base salt (e.g. CH3COOH + CH3COONa).
  - Added H⁺ is removed by conjugate base: `CH3COO⁻ + H⁺ → CH3COOH`.
  - Added OH⁻ is removed by weak acid: `CH3COOH + OH⁻ → CH3COO⁻ + H2O`.
• **Basic buffer:** Weak base + its conjugate acid salt (e.g. NH3 + NH4Cl).
• **Henderson–Hasselbalch equations:**
  - Acidic buffer: `pH = pK_a + log₁₀([A⁻]/[HA]) = pK_a + log₁₀(n_{A⁻}/n_{HA})`.
  - Basic buffer: `pOH = pK_b + log₁₀([BH⁺]/[B])`.
• Maximum buffer capacity occurs when `[A⁻] = [HA]`, giving `pH = pK_a`.

Exam tip
Because `[A⁻]/[HA] = (n_{A⁻}/V)/(n_{HA}/V) = n_{A⁻}/n_{HA}`, moderate dilution with water changes `V` equally for both components and leaves buffer pH unchanged!

Worked example
Problem: Calculate the pH of a buffer containing 0.20 mol dm⁻³ CH3COOH (`pK_a = 4.74`) and 0.40 mol dm⁻³ CH3COONa.
Solution:
pH = pK_a + log₁₀([CH3COO⁻]/[CH3COOH]) = 4.74 + log₁₀(0.40 / 0.20) = 4.74 + 0.30 = 5.04.

Checkpoint
Q: An acidic buffer made from HA (pK_a = 4.8) and NaA has pH = 4.8. What is the ratio [A⁻]/[HA]?
A) 0.1
B) 1.0
C) 4.8
D) 10
Answer: B
Explain: When pH = pK_a, log10([A⁻]/[HA]) = 0, so [A⁻]/[HA] = 1.0.', 9, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-4', 'al-nie-2017-chemistry-1-12', '12.4 Solubility product', 'Calculate Ksp from molar solubility, predict precipitation with Qsp, and explain the common-ion effect.', 'Core concept
For a sparingly soluble ionic solid `A_x B_y(s) ⇌ xA^(y+)(aq) + yB^(x-)(aq)`:
`K_sp = [A^(y+)]^x [B^(x-)]^y` (units depend on `x + y`; depends only on temperature).
• Relating molar solubility `s` (mol dm⁻³) to `K_sp`:
  - `AB` (e.g. AgCl): `K_sp = s²`
  - `AB2` / `A2B` (e.g. CaF2, Ag2CrO4): `K_sp = 4s³`
  - `AB3`: `K_sp = 27s⁴`
• **Precipitation criterion:** Compare ionic product `Q_sp` with `K_sp`:
  - `Q_sp > K_sp`: precipitation occurs until `Q_sp = K_sp`.
  - `Q_sp ≤ K_sp`: no precipitate forms.
• **Common-ion effect:** Adding a soluble salt containing a common ion shifts `A_x B_y(s) ⇌ xA^(y+) + yB^(x-)` left, drastically **decreasing** solubility `s` while `K_sp` remains constant.

Watch out
When two solutions are mixed, always calculate the **new diluted concentrations** using total volume (`V1 + V2`) before computing `Q_sp`!

Worked example
Problem: `K_sp` of PbI2 at 25 °C is `1.4 × 10⁻⁸ mol³ dm⁻⁹`. Calculate its molar solubility in (a) pure water, and (b) 0.10 mol dm⁻³ KI(aq).
Solution:
(a) In pure water: PbI2 ⇌ Pb²⁺ + 2I⁻ → `K_sp = s(2s)² = 4s³ = 1.4 × 10⁻⁸`.
`s = (3.5 × 10⁻⁹)^(1/3) = 1.5 × 10⁻³ mol dm⁻³`.
(b) In 0.10 M KI: `[I⁻] ≈ 0.10 + 2s ≈ 0.10 mol dm⁻³`.
`s'' = [Pb²⁺] = K_sp / [I⁻]² = 1.4 × 10⁻⁸ / (0.10)² = 1.4 × 10⁻⁶ mol dm⁻³` (1000× less soluble!).

Checkpoint
Q: Equal volumes of 2.0 × 10⁻⁴ M AgNO3 and 2.0 × 10⁻⁴ M NaCl are mixed (`K_sp(AgCl) = 1.8 × 10⁻¹⁰`). Does AgCl precipitate?
A) No, because Q_sp < K_sp
B) Yes, because Q_sp = 1.0 × 10⁻⁸ > K_sp
C) Yes, because Q_sp = 4.0 × 10⁻⁸ > K_sp
D) No, because NaNO3 dissolves AgCl
Answer: B
Explain: Mixing equal volumes halves each concentration to 1.0 × 10⁻⁴ M. Thus Q_sp = (1.0 × 10⁻⁴)² = 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰, so AgCl precipitates.', 10, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-5', 'al-nie-2017-chemistry-1-12', '12.5 Phase equilibria in one-component systems', 'Interpret P–T phase diagrams of water and CO2, triple point, critical point and Clausius–Clapeyron slope.', 'Core concept
A one-component **P–T phase diagram** maps the stable regions of solid, liquid, and vapour:
• **Phase boundaries (curves):** Two phases coexist in equilibrium (solid–liquid melting curve, liquid–vapour vapour-pressure curve, solid–vapour sublimation curve).
• **Triple point:** Unique (T, P) where solid, liquid, and vapour all coexist in equilibrium (`H2O`: 0.01 °C, 611 Pa; `CO2`: −56.6 °C, 5.11 atm).
• **Critical point:** End of the liquid–vapour curve (`T_c, P_c`); above `T_c`, gas cannot be liquefied by pressure alone (supercritical fluid).
• **Water vs CO2:**
  - Most substances (e.g. CO2): solid is denser than liquid, so the solid–liquid line has a **positive slope** (higher P raises melting point).
  - Water: ice is less dense than liquid water, so the solid–liquid line has a **negative slope** (higher P lowers melting point).
• **CO2 at 1 atm:** 1 atm is below the triple-point pressure (5.11 atm), so solid CO2 (dry ice) sublimes directly to gas at −78.5 °C without melting.

Exam tip
Always check whether 1 atm lies above or below the triple-point pressure: if below, the solid sublimes directly on heating at 1 atm.

Worked example
Problem: Using the phase diagram of CO2 (triple point 5.11 atm, −56.6 °C), describe what happens when solid CO2 at 1 atm is heated from −100 °C to 25 °C.
Solution:
At 1 atm (below 5.11 atm), there is no liquid region on the isobar. Solid CO2 warms until −78.5 °C, where it crosses the solid–vapour curve and sublimes directly into CO2 gas.

Checkpoint
Q: Why does the solid–liquid boundary of water have a negative slope (dP/dT < 0)?
A) Water is a polar molecule
B) Liquid water is denser than ice, so increasing pressure favours the denser liquid phase
C) Ice has a higher vapour pressure than water
D) The triple point of water is above 1 atm
Answer: B
Explain: By Le Chatelier''s principle, increasing pressure favours the phase with smaller molar volume (higher density): liquid water for H2O.', 8, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-6', 'al-nie-2017-chemistry-1-12', '12.6 Binary liquid systems', 'Apply Raoult''s law to ideal solutions, interpret positive/negative deviations, azeotropes and fractional distillation.', 'Core concept
For an **ideal binary mixture** of volatile liquids A and B (A–B interactions equal A–A and B–B interactions, `ΔH_{mix} = 0`, `ΔV_{mix} = 0`):
• **Raoult''s law:** `P_A = x_A P_A°` and `P_B = x_B P_B°`, where `x_A + x_B = 1` and `P_{total} = P_A + P_B`.
• **Vapour composition:** The vapour is always richer in the more volatile component (`y_A = P_A / P_{total}`), enabling separation by **fractional distillation**.
• **Non-ideal deviations:**
  - **Positive deviation** (e.g. ethanol + cyclohexane): A–B attractions are weaker than A–A/B–B (`ΔH_{mix} > 0`), raising total vapour pressure above ideal. Can form a **minimum-boiling azeotrope** (e.g. 95.6% ethanol + 4.4% water).
  - **Negative deviation** (e.g. propanone + trichloromethane, HCl + H2O): stronger A–B attraction such as new H-bonding (`ΔH_{mix} < 0`), lowering vapour pressure. Can form a **maximum-boiling azeotrope**.
• An **azeotrope** boils at constant temperature with identical liquid and vapour compositions, so it cannot be separated further by simple fractional distillation.

Watch out
Do not confuse mole fraction in the liquid (`x_A`) with mole fraction in the vapour (`y_A = P_A / P_{total}`).

Worked example
Problem: At 25 °C, pure benzene has `P° = 12.6 kPa` and pure toluene has `P° = 3.8 kPa`. An equimolar ideal mixture (`x_B = 0.50, x_T = 0.50`) is prepared. Find the total vapour pressure and mole fraction of benzene in the vapour.
Solution:
P_B = 0.50 × 12.6 = 6.3 kPa; P_T = 0.50 × 3.8 = 1.9 kPa.
P_total = 6.3 + 1.9 = 8.2 kPa.
y_B = P_B / P_total = 6.3 / 8.2 = 0.77 (vapour is enriched in benzene).

Checkpoint
Q: A mixture of propanone and trichloromethane shows negative deviation from Raoult''s law because:
A) Propanone molecules repel trichloromethane molecules
B) Hydrogen bonding forms between CHCl3 and (CH3)2C=O, making A–B attractions stronger than A–A and B–B
C) Both liquids are completely immiscible
D) ΔH_mix is strongly positive
Answer: B
Explain: New C=O···H–CCl3 hydrogen bonds stabilize the liquid mixture, reducing escaping tendency and lowering vapour pressure below Raoult''s law.', 10, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-7', 'al-nie-2017-chemistry-1-12', '12.7 Partition between immiscible liquids', 'Apply the Nernst distribution law (KD) to single and multiple solvent extractions.', 'Core concept
When a solute X distributes between two immiscible solvents (e.g. organic layer and water) at constant temperature, and X exists in the **same molecular state** in both phases:
`K_D = [X]_{org} / [X]_{aq}` (Nernst distribution / partition coefficient, dimensionless).
• **Solvent extraction efficiency:** Using **several small portions** of extracting solvent removes significantly more solute than a single extraction with the same total volume.
  For `n` successive extractions with volume `V_{org}` from aqueous volume `V_{aq}`:
  `Fraction remaining in water = [ V_{aq} / (V_{aq} + K_D V_{org}) ]^n`.

Watch out
If the solute dissociates in water or dimerizes in the organic layer (like ethanoic acid dimerizing in benzene), simple `K_D = C_{org}/C_{aq}` fails unless expressed for the unassociated monomer.

Worked example
Problem: `K_D` of iodine between CCl4 and water is 85. An aqueous solution (100 cm³) containing 1.00 g of I2 is shaken with 20 cm³ of CCl4. Calculate the mass of I2 remaining in the aqueous layer.
Solution:
Let `m` = mass remaining in water; `(1.00 - m)` = mass extracted into CCl4.
`K_D = [(1.00 - m)/20] / [m/100] = 85` → `5(1.00 - m)/m = 85` → `1.00 - m = 17m` → `18m = 1.00` → `m = 0.0556 g`.

Checkpoint
Q: Which statement about solvent extraction is correct?
A) Extracting once with 60 cm³ of ether removes more solute than three extractions with 20 cm³ each
B) Three extractions with 20 cm³ each remove more solute than one extraction with 60 cm³
C) K_D increases if more solvent is added
D) Extraction works best when the two solvents are completely miscible
Answer: B
Explain: Multiple smaller portions repeatedly re-establish equilibrium with fresh solvent, leaving a smaller fraction `[V_aq / (V_aq + K_D V_org)]^n` behind.', 9, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-13-1', 'al-nie-2017-chemistry-1-13', '13.1 Conductivity of solutions', 'Distinguish metallic vs electrolytic conduction, specific conductivity (κ), molar conductivity (Λm) and Kohlrausch''s law.', 'Core concept
• **Metallic conduction:** carried by delocalized electrons; decreases with rising T (lattice vibrations scatter electrons).
• **Electrolytic conduction:** carried by mobile ions; increases with rising T (lower viscosity, greater ion mobility).
• **Specific conductivity (`κ`):** `κ = G × (l/A)` where `G = 1/R` and `l/A` is the cell constant (units: `S m⁻¹` or `S cm⁻¹`).
• **Molar conductivity (`Λ_m`):** `Λ_m = κ / c` (in SI: `κ` in `S m⁻¹`, `c` in `mol m⁻³` → `S m² mol⁻¹`).
• **Effect of dilution:**
  - `κ` **decreases** on dilution (fewer ions per unit volume).
  - `Λ_m` **increases** on dilution: slowly for strong electrolytes (reduced inter-ionic attraction, Kohlrausch: `Λ_m = Λ_m° − A√c`), and sharply for weak electrolytes (degree of ionization `α = Λ_m / Λ_m°` increases steeply).
• **Kohlrausch''s law of independent migration:** `Λ_m° = ν_+ λ_+° + ν_- λ_-°`.

Exam tip
Always convert concentration from `mol dm⁻³` to `mol m⁻³` (`× 1000`) when computing `Λ_m = κ / c` in SI units (`S m² mol⁻¹`).

Worked example
Problem: At 25 °C, a 0.010 mol dm⁻³ solution of CH3COOH has `κ = 1.65 × 10⁻² S m⁻¹` and `Λ_m° = 3.91 × 10⁻² S m² mol⁻¹`. Calculate `Λ_m` and degree of dissociation `α`.
Solution:
`c = 0.010 mol dm⁻³ = 10 mol m⁻³`.
`Λ_m = κ / c = 1.65 × 10⁻² / 10 = 1.65 × 10⁻³ S m² mol⁻¹`.
`α = Λ_m / Λ_m° = (1.65 × 10⁻³) / (3.91 × 10⁻²) = 0.0422` (4.22%).

Checkpoint
Q: Upon diluting a weak electrolyte solution with water:
A) Both κ and Λ_m increase
B) Both κ and Λ_m decrease
C) κ decreases while Λ_m increases sharply
D) κ increases while Λ_m stays constant
Answer: C
Explain: Fewer ions per unit volume lowers specific conductivity κ, while increased degree of ionization α causes molar conductivity Λ_m to rise sharply.', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-13-2', 'al-nie-2017-chemistry-1-13', '13.2 Electrodes and electrode reactions', 'Classify electrode types (M/M^n+, gas, redox, insoluble-salt) and define standard electrode potential (E°).', 'Core concept
An electrode establishes a potential difference at the interface between an electronic conductor and an ionic solution:
• **Metal / metal-ion electrode:** `M^(n+)(aq) + ne⁻ ⇌ M(s)` (e.g. `Zn²⁺ | Zn`).
• **Gas electrode:** Inert Pt wire in contact with gas at 1 atm and its ions (e.g. Standard Hydrogen Electrode, SHE: `Pt(s) | H2(g, 1 atm) | H⁺(aq, 1 M)`, defined as `E° = 0.00 V` at 298 K).
• **Redox electrode:** Inert Pt dipping into a solution containing two oxidation states (e.g. `Pt | Fe³⁺(aq), Fe²⁺(aq)`).
• **Metal / sparingly soluble salt electrode:** e.g. `Ag(s) | AgCl(s) | Cl⁻(aq)` or calomel electrode.
• **Standard electrode potential (`E°`):** Measured at 298 K, 1.0 mol dm⁻³ ion concentration, 1 atm (100/101.3 kPa) gas pressure relative to the SHE, always written as a **reduction** potential.

Watch out
`E°` is an intensive property: multiplying a half-equation by 2 or 3 does **NOT** multiply `E°`!

Worked example
Problem: Write the IUPAC cell notation and half-reaction for a standard chlorine gas electrode.
Solution:
Half-reaction (reduction): `Cl2(g) + 2e⁻ ⇌ 2Cl⁻(aq)` (`E° = +1.36 V`).
Notation: `Pt(s) | Cl2(g, 1 atm) | Cl⁻(aq, 1 M)`.

Checkpoint
Q: Which conditions define the Standard Hydrogen Electrode (SHE) at 298 K?
A) [H⁺] = 0.1 M, P(H2) = 1 atm, E° = +1.00 V
B) [H⁺] = 1.0 M, P(H2) = 1 atm, Pt electrode, E° = 0.00 V
C) [H⁺] = 1.0 M, P(H2) = 10 atm, Cu electrode, E° = 0.00 V
D) Pure water at pH 7, P(H2) = 1 atm, E° = 0.00 V
Answer: B
Explain: The SHE uses a platinized Pt electrode in 1.0 mol dm⁻³ H⁺(aq) with H2(g) at 1 atm and 298 K, assigned E° = 0.00 V by convention.', 9, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-13-3', 'al-nie-2017-chemistry-1-13', '13.3 Electrochemical cells', 'Construct galvanic cells, calculate E°cell = E°cathode - E°anode, predict feasibility and apply ΔG° = -nFE°cell.', 'Core concept
A **galvanic (voltaic) cell** converts chemical energy into electrical energy via a spontaneous redox reaction:
• **Anode (oxidation, negative in galvanic cell):** Half-cell with the **more negative** (lower) `E°`. Written on the **left** in cell notation.
• **Cathode (reduction, positive in galvanic cell):** Half-cell with the **more positive** (higher) `E°`. Written on the **right**.
• **Salt bridge:** Maintains electrical neutrality (e.g. saturated KNO3 or KCl; use KNO3 if Ag⁺ or Pb²⁺ is present!).
• **Standard EMF:** `E°_cell = E°_cathode − E°_anode`.
• **Thermodynamic link:** `ΔG° = −n F E°_cell` (`F = 96500 C mol⁻¹`). A reaction is thermodynamically feasible when `E°_cell > 0` (`ΔG° < 0`).
• **Nernst equation (298 K):** `E_cell = E°_cell − (0.0592 / n) log₁₀ Q`.

Exam tip
Kinetic barriers (high `E_a`) or non-standard concentrations can prevent a reaction with `E°_cell > 0` from occurring visibly at room temperature.

Worked example
Problem: Given `E°(Cu²⁺/Cu) = +0.34 V` and `E°(Zn²⁺/Zn) = −0.76 V`, write the Daniell cell notation, overall reaction, and `E°_cell`.
Solution:
Zn has the lower `E°`, so Zn is oxidized (anode) and Cu²⁺ is reduced (cathode).
Cell notation: `Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)`.
Overall: `Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)`.
`E°_cell = +0.34 − (−0.76) = +1.10 V`.

Checkpoint
Q: Using `E°(Fe³⁺/Fe²⁺) = +0.77 V` and `E°(I2/I⁻) = +0.54 V`, what happens when aqueous Fe³⁺ is mixed with KI(aq)?
A) No reaction occurs
B) Fe³⁺ oxidizes I⁻ to I2, with E°_cell = +0.23 V
C) I2 oxidizes Fe²⁺ to Fe³⁺
D) Fe³⁺ is oxidized to FeO4²⁻
Answer: B
Explain: E°_cell = E°(Fe³⁺/Fe²⁺) − E°(I2/I⁻) = 0.77 − 0.54 = +0.23 V > 0, so Fe³⁺ spontaneously oxidizes I⁻ to brown I2.', 10, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-13-4', 'al-nie-2017-chemistry-1-13', '13.4 Electrolysis', 'Predict selective ion discharge at inert/active electrodes and solve Faraday''s law stoichiometry problems.', 'Core concept
**Electrolysis** uses external electrical energy to drive a non-spontaneous redox reaction (`ΔG > 0`):
• **Anode is POSITIVE** (oxidation occurs here); **Cathode is NEGATIVE** (reduction occurs here).
• **Selective discharge (inert electrodes like Pt/C):**
  - At cathode: species with the **most positive `E°`** reduces first (e.g. Cu²⁺ before H2O; H2O before Na⁺/K⁺).
  - At anode: species with the **most negative `E°`** oxidizes first (note: concentrated Cl⁻ discharges as Cl2 before H2O due to oxygen overpotential).
  - With **active electrodes** (e.g. Cu anode in CuSO4(aq)): the metal anode itself oxidizes (`Cu → Cu²⁺ + 2e⁻`).
• **Faraday''s laws:**
  - Total charge `Q = I × t` (coulombs).
  - Moles of electrons `n(e⁻) = Q / F`, where `F = 96500 C mol⁻¹`.
  - Moles of substance `n = Q / (z F)`, where `z` is electrons per mole of product.

Formula lab
Title: Faraday charge calculator (Q = I × t)
Op: mul
A: Current I | 2.5 | A
B: Time t | 1930 | s
Out: Charge Q | C
Note: Divide Q by F = 96500 C mol⁻¹ to find moles of electrons; for Cu²⁺ + 2e⁻ → Cu, moles of Cu = Q / (2F).

Worked example
Problem: A steady current of 2.00 A is passed through aqueous CuSO4 for 965 s using inert electrodes. Calculate the mass of Cu deposited at the cathode (`M(Cu) = 63.5 g mol⁻¹`, `F = 96500 C mol⁻¹`).
Solution:
Q = I × t = 2.00 × 965 = 1930 C.
n(e⁻) = 1930 / 96500 = 0.0200 mol.
Since `Cu²⁺ + 2e⁻ → Cu`, n(Cu) = 0.0200 / 2 = 0.0100 mol.
Mass of Cu = 0.0100 × 63.5 = 0.635 g.

Checkpoint
Q: Electrolysing dilute aqueous Na2SO4 between platinum electrodes produces which gases at the cathode and anode respectively?
A) Na and SO2
B) H2 at cathode, O2 at anode (volume ratio 2:1)
C) O2 at cathode, H2 at anode
D) H2 at cathode, SO3 at anode
Answer: B
Explain: Neither Na⁺ nor SO4²⁻ discharges in water; water reduces to H2 at the cathode and oxidizes to O2 at the anode in a 2:1 molar/volume ratio.', 10, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-1', 'al-nie-2017-chemistry-1-14', '14.1 Industries based on s block elements', 'Understand the Solvay process (Na2CO3), chlor-alkali membrane cell (NaOH/Cl2) and Downs cell (Na).', 'Core concept
Key Sri Lankan / A/L s-block chemical industries use NaCl and CaCO3:
• **Chlor-alkali industry (Membrane cell):** Electrolysis of purified saturated brine (`NaCl(aq)`):
  - Anode (Ti): `2Cl⁻ → Cl2(g) + 2e⁻`
  - Cathode (Ni/steel): `2H2O + 2e⁻ → H2(g) + 2OH⁻`
  - Cation-exchange membrane lets `Na⁺` pass to the cathode compartment while blocking `Cl⁻` and `OH⁻` from mixing (producing pure `NaOH(aq)` without `NaCl` or `NaClO` contamination; replaced toxic Hg and asbestos diaphragm cells).
• **Solvay process (Na2CO3):** Ammoniated brine reacts with `CO2` (from `CaCO3 → CaO + CO2`) to precipitate `NaHCO3`, which is heated to `Na2CO3`. `NH3` is recovered by heating `NH4Cl` with `Ca(OH)2`, leaving `CaCl2` as the main by-product.
• **Downs cell (metallic Na):** Electrolysis of molten `NaCl` + `CaCl2` (lowers melting point from 801 °C to ~600 °C).

Exam tip
In Sri Lanka, solar evaporation of seawater in salterns (Puttalam, Hambantota, Elephant Pass) crystallizes CaSO4 first, then NaCl, while bitterns retain MgCl2 and MgSO4.

Worked example
Problem: State why a cation-exchange membrane is used in the modern chlor-alkali cell instead of a simple porous diaphragm.
Solution:
The membrane selectively allows Na⁺ ions to migrate to the cathode chamber while preventing Cl⁻ from entering the cathode (giving chloride-free NaOH) and preventing OH⁻ from reaching the anode (preventing Cl2 + 2OH⁻ → Cl⁻ + ClO⁻ + H2O).

Checkpoint
Q: In the Solvay process for manufacturing sodium carbonate, which compound is recycled back into the process using Ca(OH)2?
A) CaCl2
B) NH3 (from NH4Cl)
C) NaCl
D) Na2SO4
Answer: B
Explain: NH4Cl reacts with Ca(OH)2 (from limestone decomposition) to regenerate NH3 gas: 2NH4Cl + Ca(OH)2 → 2NH3 + CaCl2 + 2H2O.', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-2', 'al-nie-2017-chemistry-1-14', '14.2 Industries based on p block elements', 'Review the Haber process (NH3), Ostwald process (HNO3) and Contact process (H2SO4) conditions and catalysts.', 'Core concept
Three foundational p-block industrial processes balance thermodynamics (yield) against kinetics (rate) and cost:
1. **Haber process (`N2(g) + 3H2(g) ⇌ 2NH3(g)`, ΔH = −92 kJ mol⁻¹):**
   - Catalyst: Finely divided Fe (with K2O/Al2O3 promoters).
   - Compromise conditions: 450 °C (high enough for rate), 200 atm (high yield and rate), recycling unreacted N2/H2.
2. **Ostwald process (HNO3 from NH3):**
   - `4NH3 + 5O2 → 4NO + 6H2O` (Pt–Rh gauze catalyst, 850–900 °C).
   - `2NO + O2 → 2NO2`, then `4NO2 + O2 + 2H2O → 4HNO3`.
3. **Contact process (H2SO4):**
   - `S + O2 → SO2` (or roasting sulphide ores).
   - `2SO2(g) + O2(g) ⇌ 2SO3(g)` (`ΔH = −197 kJ mol⁻¹`), `V2O5` catalyst, ~450 °C, 1–2 atm.
   - `SO3` is absorbed in **98% H2SO4** to form **oleum (`H2S2O7`)**, then diluted carefully with water (`H2S2O7 + H2O → 2H2SO4`). Never add SO3 directly to water (forms a corrosive acid mist!).

Watch out
Never write "higher temperature gives higher yield" for Haber or Contact — both forward reactions are exothermic, so 450 °C is a **kinetic compromise** for the catalyst!

Worked example
Problem: Why is SO3 dissolved in concentrated H2SO4 rather than directly in water during the Contact process?
Solution:
Direct reaction of SO3 with water is violently exothermic and produces a dense, corrosive mist of H2SO4 droplets that is difficult to condense. Absorbing SO3 in 98% H2SO4 forms oleum (H2S2O7), which is safely diluted with water.

Checkpoint
Q: Which catalyst and temperature are used in the conversion of SO2 to SO3 in the Contact process?
A) Fe catalyst at 200 °C
B) V2O5 catalyst at ~450 °C
C) Pt–Rh gauze at 900 °C
D) Ni catalyst at 300 °C
Answer: B
Explain: Vanadium(V) oxide (V2O5) at ~450 °C and 1–2 atm gives >98% conversion of SO2 to SO3 at an economical rate.', 9, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-3', 'al-nie-2017-chemistry-1-14', '14.3 Industries based on d block elements', 'Outline iron extraction in the blast furnace, steelmaking and titanium dioxide extraction from ilmenite.', 'Core concept
• **Extraction of Iron (Blast Furnace):** Haematite (`Fe2O3`), coke (`C`), and limestone (`CaCO3`) are fed at the top; hot air enters at the bottom.
  - Heat & reducing gas: `C + O2 → CO2`, `CO2 + C → 2CO`.
  - Reduction: `Fe2O3 + 3CO → 2Fe + 3CO2` (and direct reduction with C in hotter lower zone).
  - Slag formation: `CaCO3 → CaO + CO2`, then `CaO + SiO2 → CaSiO3(l)` (removes acidic silica impurity).
• **Steelmaking (Basic Oxygen Furnace):** Pure O2 oxidizes excess C, Si, P, Mn in molten pig iron; CaO removes acidic oxides as slag.
• **Titanium / TiO2 (Sri Lankan Pulmoddai mineral sands — ilmenite `FeTiO3`, rutile `TiO2`):**
  - Chloride process converts TiO2/ilmenite with C and Cl2 at ~900 °C to volatile `TiCl4`, purified by fractional distillation, then oxidized with O2 to pure white `TiO2` pigment (or reduced with Mg in Ar — Kroll process — to Ti metal).

Exam tip
Remember both roles of limestone in the blast furnace: thermal decomposition to basic CaO, which neutralizes acidic SiO2 sand into molten CaSiO3 slag.

Worked example
Problem: Write the balanced equation for the removal of silicon dioxide (SiO2) impurity in the blast furnace.
Solution:
CaCO3(s) → CaO(s) + CO2(g)
CaO(s) + SiO2(s) → CaSiO3(l) (calcium silicate slag).

Checkpoint
Q: Which species is the primary reducing agent for Fe2O3 in the upper/middle region of the blast furnace?
A) CaO
B) CO
C) CO2
D) SiO2
Answer: B
Explain: Carbon monoxide (CO), generated by CO2 + C → 2CO, reduces iron(III) oxide to molten iron: Fe2O3 + 3CO → 2Fe + 3CO2.', 8, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-4', 'al-nie-2017-chemistry-1-14', '14.4 Polymers', 'Distinguish addition vs condensation polymerization, thermoplastics vs thermosets, and vulcanization of natural rubber.', 'Core concept
• **Addition polymerization:** Unsaturated monomers (C=C) join without losing any atoms (empirical formula = monomer):
  - Poly(ethene) (LDPE/HDPE), PVC (`CH2=CHCl`), Polystyrene (`C6H5CH=CH2`), PTFE (`CF2=CF2`).
• **Condensation polymerization:** Bifunctional monomers join with elimination of small molecules (H2O, HCl):
  - Polyesters (e.g. PET/Terylene: ethane-1,2-diol + benzene-1,4-dicarboxylic acid).
  - Polyamides (e.g. Nylon-6,6: hexane-1,6-diamine + hexanedioic acid; Kevlar).
  - Bakelite (phenol + methanal → cross-linked thermoset).
• **Thermoplastics vs Thermosets:** Thermoplastics have linear/branched chains with weak intermolecular forces (soften on heating, recyclable); thermosets have covalent 3D cross-links (char rather than melt).
• **Natural rubber:** Cis-1,4-polyisoprene (from *Hevea brasiliensis* latex, coagulated by methanoic acid). **Vulcanization** heats rubber with 1–3% sulfur to form S–S cross-links between chains, increasing strength, elasticity, and wear resistance.

Watch out
Hydrolysis breaks down condensation polymers (polyesters and polyamides) in hot acid/alkali, making them potentially biodegradable or chemically recyclable, whereas addition polyalkenes resist hydrolysis.

Worked example
Problem: Draw the repeating unit of Nylon-6,6 formed from `H2N(CH2)6NH2` and `HOOC(CH2)4COOH`, and name the small molecule eliminated.
Solution:
Repeating unit: `–[NH–(CH2)6–NH–CO–(CH2)4–CO]–` (amide linkage `–NH–CO–`).
Small molecule eliminated: water (`H2O`).

Checkpoint
Q: Why does vulcanized rubber return to its original shape after stretching far better than raw natural rubber?
A) Sulfur converts cis double bonds to triple bonds
B) Covalent sulfur cross-links prevent polymer chains from slipping permanently past one another
C) Sulfur increases the molar mass of each monomer
D) Vulcanization removes all double bonds by hydrogenation
Answer: B
Explain: Short sulfur bridges (–S_x–) anchor adjacent polyisoprene chains together so the network snaps back when tension is released.', 9, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-5', 'al-nie-2017-chemistry-1-14', '14.5 Industries based on plant materials', 'Summarize extraction and chemistry of essential oils (steam distillation), biodiesel (transesterification), ethanol and soap.', 'Core concept
Plant biomass supplies renewable feedstocks for Sri Lankan and global chemical industries:
• **Essential oils** (e.g. cinnamon leaf/bark oil, citronella): Extracted by **steam distillation**. Immiscible oil + water boil when `P_water + P_oil = P_atm` — below 100 °C — preventing thermal decomposition of delicate terpenes/phenols (like eugenol and cinnamaldehyde).
• **Ethanol fermentation:** Sucrose/starch hydrolysed to glucose (`C6H12O6 → 2C2H5OH + 2CO2` via yeast enzymes at ~30–35 °C, anaerobic), concentrated by fractional distillation.
• **Soap (Saponification):** Triglyceride fats/oils (plant esters) boiled with `NaOH(aq)` → glycerol + sodium carboxylates (soap). Soap cleans via micelles (hydrophobic tail in grease, hydrophilic `–COO⁻` head in water).
• **Biodiesel:** **Transesterification** of vegetable oil triglycerides with methanol (`CH3OH`) using NaOH/KOH catalyst → fatty acid methyl esters (FAME) + glycerol.

Exam tip
In steam distillation, the two liquids are immiscible so each exerts its own full vapour pressure independently of mole fraction (`P_total = P°_water + P°_oil`).

Worked example
Problem: Write a general word equation for making biodiesel from a plant triglyceride oil, and explain why it is cleaner than petrodiesel.
Solution:
Triglyceride + 3 Methanol --(NaOH catalyst)--> 3 Fatty acid methyl esters (Biodiesel) + Glycerol.
Biodiesel is biodegradable, virtually sulfur-free (no SO2 acid rain), and largely carbon-neutral over its plant growth cycle.

Checkpoint
Q: Why is steam distillation preferred over simple distillation for extracting cinnamon oil?
A) Steam acts as a reducing agent
B) The immiscible mixture boils below 100 °C, avoiding thermal decomposition of heat-sensitive oil components
C) Steam increases the boiling point of the oil
D) Cinnamon oil is completely miscible with water
Answer: B
Explain: Because P_total = P°_water + P°_oil reaches 1 atm below 100 °C, volatile organic compounds distil safely without charring.', 8, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-6', 'al-nie-2017-chemistry-1-14', '14.6 Air pollution from industry', 'Explain greenhouse effect, acid rain, photochemical smog, ozone depletion (CFCs) and catalytic converters.', 'Core concept
Key atmospheric environmental issues:
• **Global warming (Greenhouse effect):** Gases (`CO2`, `CH4`, `N2O`, `CFCs`) absorb outgoing **infrared (IR)** radiation via bond vibrations (dipolar changes) and re-radiate heat back toward Earth.
• **Acid rain (pH < 5.6):** Normal rain is ~pH 5.6 (dissolved CO2). `SO2` (fossil fuels, `2SO2 + O2 → 2SO3 → H2SO4`) and `NO/NO2` (high-T engines, `NO2 + OH· → HNO3`) drop rain pH below 5.6, corroding limestone (`CaCO3`) and acidifying lakes.
• **Photochemical smog:** Sunlight drives `NO2 → NO + O·`, `O· + O2 → O3` (tropospheric ozone, a respiratory irritant) alongside VOCs to form PAN (peroxyacyl nitrates).
• **Stratospheric ozone depletion:** UV light breaks C–Cl bonds in CFCs (`CF2Cl2 → CF2Cl· + Cl·`). Chlorine radicals catalytically destroy ozone:
  `Cl· + O3 → ClO· + O2` and `ClO· + O· → Cl· + O2` (net: `O3 + O· → 2O2`).
• **Catalytic converters (Pt/Pd/Rh):** Convert `2CO + 2NO → 2CO2 + N2` and oxidize unburnt hydrocarbons to `CO2 + H2O` (leaded petrol poisons the catalyst).

Watch out
Distinguish **stratospheric** ozone (beneficial UV-B/UV-C shield) from **tropospheric** ozone (toxic pollutant in photochemical smog).

Worked example
Problem: Write the two propagation steps showing how a chlorine radical destroys stratospheric ozone without being consumed.
Solution:
1. `Cl· + O3 → ClO· + O2`
2. `ClO· + O· → Cl· + O2`
Overall: `O3 + O· → 2O2` (Cl· is regenerated, destroying thousands of O3 molecules).

Checkpoint
Q: Which gas is primarily responsible for photochemical smog formation when acted on by UV sunlight in the presence of volatile organic compounds?
A) CO2
B) NO2
C) Ar
D) SO3
Answer: B
Explain: UV photolysis of NO2 produces atomic oxygen (`NO2 → NO + O·`), which reacts with O2 to form ground-level ozone and initiates smog reactions with VOCs.', 9, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-14-7', 'al-nie-2017-chemistry-1-14', '14.7 Water pollution from industry', 'Evaluate BOD, COD, eutrophication, dissolved oxygen, heavy-metal toxicity and water quality parameters.', 'Core concept
Industrial and agricultural effluents degrade freshwater quality through oxygen depletion, nutrient overload, and toxins:
• **Dissolved Oxygen (DO):** Essential for aquatic life (~8–9 mg dm⁻³ at 20 °C); solubility decreases as water temperature rises (thermal pollution).
• **BOD (Biochemical Oxygen Demand):** Mass of O2 (mg dm⁻³ or ppm) consumed by aerobic microorganisms decomposing biodegradable organic matter in water over 5 days at 20 °C in the dark. High BOD → severe organic pollution → DO crashes → anaerobic decay (`H2S, CH4, NH3`).
• **COD (Chemical Oxygen Demand):** Total O2 equivalent required to oxidize both biodegradable and non-biodegradable organic matter using a strong oxidizing agent (`K2Cr2O7 / H2SO4`). Always `COD ≥ BOD`.
• **Eutrophication:** Excess `NO3⁻` and `PO4³⁻` from fertilizers/detergents triggers algal blooms; algae block sunlight, die, and aerobic bacteria consume DO while decomposing them, killing fish.
• **Heavy metals:** `Hg²⁺`, `Pb²⁺`, `Cd²⁺`, `Cr(VI)`, `As` bind strongly to enzyme `–SH` groups and bioaccumulate in food chains.

Exam tip
Remember: `COD ≥ BOD` for any water sample because chemical dichromate oxidation breaks down refractory organics that microbes cannot digest in 5 days.

Worked example
Problem: A 25.0 cm³ industrial effluent sample is diluted to 250 cm³ with oxygen-saturated water. Initial DO = 9.0 mg dm⁻³; after 5 days at 20 °C in the dark, DO = 3.0 mg dm⁻³. Calculate the BOD of the original effluent.
Solution:
DO consumed in diluted sample = 9.0 − 3.0 = 6.0 mg dm⁻³.
Dilution factor = 250 / 25.0 = 10.
BOD of original effluent = 6.0 × 10 = 60 mg dm⁻³ (60 ppm).

Checkpoint
Q: Why does excessive nitrate and phosphate runoff into a lake eventually cause fish death?
A) Nitrates react directly with fish gills
B) Algal blooms die and their microbial decomposition depletes dissolved oxygen (lowers DO)
C) Phosphates turn the water strongly alkaline (pH 14)
D) Algae consume all nitrogen gas in the air
Answer: B
Explain: Eutrophication triggers rapid algal growth; when the algae die, aerobic decomposers consume the dissolved oxygen, suffocating fish.', 9, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
