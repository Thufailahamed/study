-- A/L Chemistry (English medium) enriched study notes: 14 units, 69 subtopics
-- Totals: 124 Worked examples, 114 Checkpoints, 11 interactive Formula labs

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-1', 'al-nie-2017-chemistry-1-1', '1.1 Models of atomic structure', 'Trace atomic models from Dalton and Thomson through Rutherford''s nuclear atom to quantum orbitals, isotopes and mass spectrometry.', 'Core concept
Our modern picture of the atom developed through four landmark experiments:
• Dalton (1808): Matter consists of indivisible, indestructible spheres; atoms of an element are identical in mass and properties.
• J.J. Thomson (1897): Cathode-ray deflection in electric and magnetic fields proved negatively charged electrons (`e/m_e = 1.76 × 10¹¹ C kg⁻¹`) are universal constituents of matter, leading to the "plum-pudding" model.
• Ernest Rutherford (1911): Gold-foil α-particle scattering showed:
  1. Most α-particles passed straight through → the atom is mostly empty space.
  2. A few deflected through small angles → positive charge is concentrated, repelling α²⁺.
  3. ~1 in 8000 bounced back (>90°) → the nucleus is tiny, dense, and contains nearly all the atomic mass.
• James Chadwick (1932) discovered the neutral neutron, explaining nuclear mass without altering nuclear charge.

Subatomic particles & isotopes
• Atomic number (`Z`) = number of protons (defines the element).
• Mass number (`A`) = protons + neutrons (`Z + N`).
• Isotopes: atoms of the same element (same `Z`, same electron configuration, identical chemical properties) with different neutron numbers `N` (different physical properties such as density, boiling point, and rate of diffusion).
• Relative atomic mass (`A_r`): weighted average mass of an element''s naturally occurring isotopes relative to `1/12` the mass of a `¹²C` atom.

Watch out
Isotopes react identically in chemical reactions because chemical reactivity depends on valence electrons, not nuclear mass — only kinetic isotope effects or physical rates (effusion/density) differ slightly.

Worked example
Problem: An ion `⁵⁶₂₆Fe³⁺` has mass number 56 and atomic number 26. Find the number of protons, neutrons, and electrons.
Solution:
1. Protons = `Z = 26`.
2. Neutrons = `A − Z = 56 − 26 = 30`.
3. A neutral Fe atom has 26 electrons; a `3+` charge means 3 electrons were lost, leaving `26 − 3 = 23` electrons.

Worked example
Problem: Naturally occurring chlorine consists of `75.77%` `³⁵Cl` (mass `34.969 u`) and `24.23%` `³⁷Cl` (mass `36.966 u`). Calculate the relative atomic mass `A_r` of chlorine to 2 decimal places.
Solution:
`A_r(Cl) = (0.7577 × 34.969) + (0.2423 × 36.966) = 26.496 + 8.957 = 35.45`.

Checkpoint
Q: Which observation from Rutherford''s α-scattering experiment proved that the nucleus is tiny and massive?
A) Most α-particles passed straight through the gold foil
B) A tiny fraction (~1 in 8000) deflected back through angles greater than 90°
C) Electrons were ejected from the gold foil
D) The gold foil glowed uniformly on the zinc sulfide screen
Answer: B
Explain: Only a concentrated, positively charged, massive core can repel fast, heavy α-particles straight back; passing straight through proves empty space.

Checkpoint
Q: Two species `¹⁴₆C` and `¹⁴₇N⁺` have the same:
A) Number of protons
B) Number of neutrons
C) Number of electrons
D) Chemical properties
Answer: C
Explain: `¹⁴₆C` has 6 electrons (and 8 neutrons); `¹⁴₇N⁺` has `7 − 1 = 6` electrons (and 7 neutrons), so they are isoelectronic.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-2', 'al-nie-2017-chemistry-1-1', '1.2 Electromagnetic radiation', 'Relate wavelength, frequency, wavenumber and photon energy (E = hν = hc/λ) across the electromagnetic spectrum.', 'Core concept
Electromagnetic radiation consists of oscillating, mutually perpendicular electric and magnetic fields propagating through vacuum at `c = 3.00 × 10⁸ m s⁻¹`:
• Wave relation: `c = ν λ`, where `ν` is frequency (`Hz` or `s⁻¹`) and `λ` is wavelength (`m`).
• Wavenumber: `ν̄ = 1 / λ` (`m⁻¹` or `cm⁻¹`), directly proportional to frequency and energy (`E = h c ν̄`).
• Planck–Einstein quantum relation: Light behaves as discrete packets of energy (photons): `E = h ν = h c / λ`, where `h = 6.626 × 10⁻³⁴ J s`.
• Spectrum in increasing energy (decreasing `λ`): Radio < Microwave < Infrared < Visible (700 nm red → 400 nm violet) < Ultraviolet < X-rays < γ-rays.

Key equations
Wave speed: c = ν λ
Photon energy: E = h ν = hc / λ
Molar photon energy: E_mol = N_A h ν

Exam tip
Always convert wavelength from `nm` to `m` (`1 nm = 10⁻⁹ m`) and `Å` to `m` (`1 Å = 10⁻¹⁰ m`) before using `E = hc / λ`. For energy per mole of photons, multiply by `N_A = 6.022 × 10²³ mol⁻¹` and divide by `1000` for `kJ mol⁻¹`.

Formula lab
Title: Wave relation (c = ν × λ)
Formula: c = ν × λ
Op: div
Var: c|Speed of light|×10⁸ m s⁻¹|3|3|0|3
Var: λ|Wavelength|×10⁻⁷ m|1|10|0.5|5
Out: Frequency ν (×10¹⁵)|Hz

Worked example
Problem: A green laser emits light of wavelength `532 nm`. Calculate the energy of (a) one photon in Joules, and (b) one mole of photons in `kJ mol⁻¹`.
Solution:
1. `λ = 532 × 10⁻⁹ m`.
2. `E = hc / λ = (6.626 × 10⁻³⁴ × 3.00 × 10⁸) / (532 × 10⁻⁹) = 3.74 × 10⁻¹⁹ J`.
3. `E_mol = 3.74 × 10⁻¹⁹ × 6.022 × 10²³ = 2.25 × 10⁵ J mol⁻¹ = 225 kJ mol⁻¹`.

Worked example
Problem: A spectral line appears at wavenumber `ν̄ = 1.52 × 10⁶ m⁻¹`. Calculate its frequency `ν` and identify whether it lies in the UV, visible, or IR region.
Solution:
1. `λ = 1 / ν̄ = 1 / (1.52 × 10⁶) = 6.58 × 10⁻⁷ m = 658 nm` (red visible light, Balmer H-α!).
2. `ν = c × ν̄ = 3.00 × 10⁸ × 1.52 × 10⁶ = 4.56 × 10¹⁴ Hz`.

Checkpoint
Q: Which region of the electromagnetic spectrum has photons of higher energy than visible violet light (400 nm)?
A) Infrared
B) Microwave
C) Ultraviolet
D) Radio waves
Answer: C
Explain: Ultraviolet radiation has shorter wavelengths (< 400 nm) and higher frequencies than visible violet light, so `E = hc/λ` is higher.

Checkpoint
Q: If the wavelength of radiation is halved, what happens to the energy of one mole of photons?
A) Halved
B) Doubled
C) Quadrupled
D) Unchanged
Answer: B
Explain: `E = hc/λ` is inversely proportional to `λ`, so halving `λ` doubles both single-photon and molar photon energy.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-3', 'al-nie-2017-chemistry-1-1', '1.3 Evidence for electron energy levels', 'Interpret hydrogen line emission spectra (Lyman, Balmer, Paschen) and successive ionisation energy jumps.', 'Core concept
Two independent lines of evidence prove electrons occupy **discrete, quantised energy shells** rather than having continuous energies:
1. **Atomic line emission spectra:** When excited hydrogen gas emits light through a prism, only sharp coloured lines appear (not a continuous rainbow).
   - Electrons jump from a higher level `n_2` to a lower level `n_1`, emitting a photon `ΔE = E_{n2} − E_{n1} = hν`.
   - **Lyman series** (`n_2 → n_1 = 1`): UV region (largest energy gaps).
   - **Balmer series** (`n_2 → n_1 = 2`): Visible region (red, cyan, blue, violet lines).
   - **Paschen series** (`n_2 → n_1 = 3`): Infrared region.
   - Notice lines **converge** at high frequency (`n_2 → ∞`), giving the **convergence limit** from which ionisation energy (`IE = hν_∞`) is calculated!
2. **Successive ionisation energies (IE):** Plotting `log(IE)` vs number of electrons removed from an atom shows **gradual rises within a shell** and **huge jumps** whenever an electron is removed from a closer inner shell.

Key equations
Rydberg equation (H): 1/λ = R_H (1/n₁² − 1/n₂²)
Energy level (H): E_n = −1312 / n² kJ mol⁻¹
Ionisation from convergence: IE = N_A h ν_∞

Watch out
In successive IE tables, a large jump between the `k`-th and `(k+1)`-th ionisation energy means the atom has **`k` valence electrons** (belongs to Group `k` or `10+k` for main-group elements). Also, `IE₁` across a period has small dips at Group 13 (`np¹` vs `ns²`) and Group 16 (spin-pairing repulsion in `np⁴`).

Worked example
Problem: The first five ionisation energies of element X (in `kJ mol⁻¹`) are: 786, 1577, 3232, 4356, 16091. Deduce the group of element X in the Periodic Table.
Solution:
Compare consecutive ratios/jumps:
`IE₁ → IE₂` (~2×), `IE₂ → IE₃` (~2×), `IE₃ → IE₄` (~1.35×), **`IE₄ → IE₅` (~3.7× jump, +11,735 kJ mol⁻¹!)**.
Removing the 5th electron breaks into a stable inner shell, so X has **4 valence electrons** (Group 14, e.g. Silicon).

Worked example
Problem: Calculate the wavelength (in nm) of the first line of the Balmer series (`n_2 = 3 → n_1 = 2`) using `R_H = 1.097 × 10⁷ m⁻¹`.
Solution:
`1/λ = 1.097 × 10⁷ × (1/2² − 1/3²) = 1.097 × 10⁷ × (1/4 − 1/9) = 1.097 × 10⁷ × (5/36) = 1.524 × 10⁶ m⁻¹`.
`λ = 1 / (1.524 × 10⁶) = 6.56 × 10⁻⁷ m = 656 nm` (red H-α line).

Checkpoint
Q: In the hydrogen emission spectrum, which transition produces a line in the ultraviolet (Lyman) series?
A) n = 3 → n = 2
B) n = 4 → n = 2
C) n = 2 → n = 1
D) n = 4 → n = 3
Answer: C
Explain: Transitions ending at `n = 1` belong to the Lyman series (UV); `n = 2` is Balmer (visible) and `n = 3` is Paschen (IR).

Checkpoint
Q: Why do lines in each hydrogen spectral series get closer together at shorter wavelengths?
A) Photons lose energy as they travel
B) Higher energy levels `n` get progressively closer in energy as `n → ∞`
C) The nucleus attracts outer electrons more strongly
D) Electrons move faster in outer shells
Answer: B
Explain: Since `E_n ∝ −1/n²`, the spacing `E_{n+1} − E_n` shrinks rapidly as `n` increases, converging at the ionisation limit (`n = ∞`).', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-4', 'al-nie-2017-chemistry-1-1', '1.4 Ground state electron configurations', 'Apply quantum numbers (n, l, m_l, m_s), orbital shapes, Aufbau, Pauli and Hund''s rules, including Cr and Cu exceptions.', 'Core concept
Electrons occupy **atomic orbitals** (regions of >90% probability) described by four quantum numbers:
• Principal (`n = 1, 2, 3…`): shell size and energy (max `2n²` electrons per shell).
• Azimuthal (`l = 0` to `n−1`): subshell shape (`s`: `l=0` spherical; `p`: `l=1` dumbbell; `d`: `l=2` cloverleaf/torus).
• Magnetic (`m_l = −l … +l`): spatial orientation (`1` s-orbital, `3` p-orbitals, `5` d-orbitals).
• Spin (`m_s = +½` or `−½`): intrinsic spin orientation.

Filling rules
1. **Aufbau principle:** Fill lowest energy subshells first (`1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p`).
2. **Pauli exclusion principle:** No two electrons in an atom can have the same four quantum numbers (max 2 electrons per orbital with opposite spins).
3. **Hund''s rule:** In degenerate orbitals (`p`, `d`, `f`), electrons occupy orbitals singly with parallel spins before pairing up (minimizes electron–electron repulsion).

Watch out
• **Cr (`Z=24`):** `[Ar] 3d⁵ 4s¹` (half-filled `3d⁵` symmetry/exchange stability), NOT `3d⁴ 4s²`.
• **Cu (`Z=29`):** `[Ar] 3d¹⁰ 4s¹` (fully filled `3d¹⁰` stability), NOT `3d⁹ 4s²`.
• **Transition metal cations:** Even though `4s` fills before `3d`, **`4s` electrons are removed FIRST** when forming cations (e.g. `Fe²⁺` is `[Ar] 3d⁶`, `Cu⁺` is `[Ar] 3d¹⁰`).

Worked example
Problem: Write the full ground-state electron configuration and number of unpaired electrons for (a) `Cr` (`Z=24`), and (b) `Mn²⁺` (`Z=25`).
Solution:
(a) `Cr`: `1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹` → five unpaired `3d` electrons + one `4s` = **6 unpaired electrons**.
(b) Neutral `Mn`: `[Ar] 3d⁵ 4s²`. Remove two `4s` electrons first → `Mn²⁺`: `1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵` → **5 unpaired electrons**.

Worked example
Problem: Identify the set of quantum numbers `(n, l, m_l, m_s)` that is IMPOSSIBLE: (i) `(3, 2, -2, +1/2)`, (ii) `(2, 2, 0, -1/2)`, (iii) `(4, 1, +1, -1/2)`.
Solution:
Set (ii) `(2, 2, 0, -1/2)` is impossible because when `n = 2`, `l` can only be `0` (`2s`) or `1` (`2p`); `l = 2` (`2d`) does not exist!

Checkpoint
Q: How many electrons in a ground-state phosphorus atom (`Z = 15`) have `l = 1`?
A) 3
B) 6
C) 9
D) 12
Answer: C
Explain: `P` is `1s² 2s² 2p⁶ 3s² 3p³`. Subshells with `l = 1` are p-orbitals: `2p⁶` + `3p³` = 9 electrons.

Checkpoint
Q: What is the ground-state electron configuration of `Fe³⁺` (`Z = 26`)?
A) `[Ar] 3d³ 4s²`
B) `[Ar] 3d⁵`
C) `[Ar] 3d⁴ 4s¹`
D) `[Ar] 3d⁶`
Answer: B
Explain: Neutral Fe is `[Ar] 3d⁶ 4s²`. Ionisation removes the two `4s` electrons first, then one `3d` electron, leaving `[Ar] 3d⁵`.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-1-5', 'al-nie-2017-chemistry-1-1', '1.5 The periodic table and periodic trends', 'Explain periodic trends in atomic/ionic radii, first ionisation energy, electron affinity and Pauling electronegativity across Periods 2–3.', 'Core concept
Periodic properties arise from the balance between **nuclear charge (`Z`)**, **shielding/screening (`S`)** by inner-shell electrons, and **atomic distance (shell number `n`)**, summarized as effective nuclear charge `Z_eff ≈ Z − S`:
• **Atomic radius:** Decreases left → right across a period (same shell, increasing `Z_eff` pulls valence shell inward); increases top → bottom down a group (new electron shell added).
• **Ionic radius:** Cations are much smaller than parent atoms (lost outer shell, higher `Z/e⁻` pull); anions are larger than parent atoms (extra electron–electron repulsion). In an **isoelectronic series** (`N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺`), radius decreases as `Z` increases.
• **First ionisation energy (`IE₁`):** Generally increases across a period and decreases down a group.
  - **Group 2 → 13 dip (Be > B, Mg > Al):** The `np¹` electron is higher in energy and better shielded by `ns²` than an `ns` electron.
  - **Group 15 → 16 dip (N > O, P > S):** The fourth `np⁴` electron enters an already occupied p-orbital, experiencing **spin-pairing repulsion**.
• **Electron affinity (`EA₁`):** Generally more exothermic across a period (exceptions: Group 2, Group 15, Group 18 have endothermic/weak `EA₁`; `Cl` has more exothermic `EA₁` than `F` due to compact `2p` repulsion in F).
• **Electronegativity:** Increases across a period and up a group (`F > O > N ≈ Cl > Br > C ≈ S ≈ I > H`).

Exam tip
When asked why `IE₁(O) < IE₁(N)` or `IE₁(S) < IE₁(P)`, explicitly state **paired electrons in the same `2p`/`3p` orbital experience inter-electronic repulsion**, making removal easier than from a half-filled `p³` subshell.

Worked example
Problem: Arrange the isoelectronic species `S²⁻`, `Cl⁻`, `K⁺`, and `Ca²⁺` in order of increasing ionic radius, and explain why.
Solution:
All four have the `[Ar]` 18-electron configuration. Nuclear charge `Z` increases from `S (16) < Cl (17) < K (19) < Ca (20)`, pulling the 18 electrons closer.
Increasing radius: `Ca²⁺ < K⁺ < Cl⁻ < S²⁻`.

Worked example
Problem: Explain why the first ionisation energy of aluminium (`578 kJ mol⁻¹`) is lower than that of magnesium (`738 kJ mol⁻¹`).
Solution:
`Mg` is `[Ne] 3s²`, whereas `Al` is `[Ne] 3s² 3p¹`. The outer `3p` electron of `Al` is at a higher energy level and is further shielded by the filled `3s²` subshell, requiring less energy to remove despite `Al` having one extra proton.

Checkpoint
Q: Which element in Period 3 has the highest first ionisation energy?
A) Chlorine
B) Argon
C) Phosphorus
D) Sodium
Answer: B
Explain: Argon has the largest effective nuclear charge in Period 3 with a stable, complete `3s² 3p⁶` octet, giving the highest `IE₁`.

Checkpoint
Q: Why is the first electron affinity of fluorine (`−328 kJ mol⁻¹`) slightly less exothermic than that of chlorine (`−349 kJ mol⁻¹`)?
A) Fluorine has a smaller nuclear charge
B) The incoming electron enters a very small `2p` shell in F, causing strong electron–electron repulsion
C) Chlorine is more electronegative than fluorine
D) Fluorine has empty `3d` orbitals
Answer: B
Explain: Although F is more electronegative, its compact `2p` orbitals suffer intense inter-electronic repulsion when adding an extra electron.', 13, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-2-1', 'al-nie-2017-chemistry-1-2', '2.1 Primary interactions: covalent, ionic and metallic bonding', 'Compare ionic, covalent, coordinate and metallic bonding, Fajans'' rules (polarizing power), Lewis structures and resonance.', 'Core concept
Atoms form primary bonds to achieve lower potential energy:
• **Ionic bonding:** Electrostatic attraction between oppositely charged ions formed by electron transfer (`ΔEN > ~1.7`, e.g. `NaCl`, `MgO`). Forms giant 3D ionic lattices: high melting points, brittle (like-charge planes align on shear), conduct electricity only when **molten or aqueous**.
• **Covalent bonding:** Mutual electrostatic attraction of two nuclei for a shared pair of electrons (`σ` head-on overlap; `π` sideways overlap).
  - **Coordinate (dative) covalent bond:** Both shared electrons originate from one donor atom (e.g. `NH4⁺`, `H3O⁺`, `CO`, `Al2Cl6`). Once formed, it is identical in length/strength to an ordinary covalent bond.
  - **Bond polarity:** Unequal sharing creates a dipole (`δ+` to `δ−`).
• **Fajans'' rules (covalent character in ionic bonds):** A small, highly charged cation (high charge density = high **polarizing power**, e.g. `Be²⁺`, `Al³⁺`, `Li⁺`) distorts the electron cloud of a large, **polarizable** anion (`I⁻ > Br⁻ > Cl⁻ > F⁻`), introducing covalent character (explaining why `AlCl3` is a low-melting covalent dimer).
• **Metallic bonding:** Electrostatic attraction between a lattice of positive metal ions and a sea of delocalized valence electrons (stronger with higher ionic charge and smaller radius: `Al > Mg > Na`).
• **Resonance:** When two or more valid Lewis structures differ only in π/lone-pair positions (e.g. `CO3²⁻`, `NO3⁻`, `O3`, `C6H6`), the true species is a **resonance hybrid** with equal, intermediate bond lengths.

Watch out
Never confuse **polarizability** (how easily an anion''s cloud is distorted) with **polarizing power** (how strongly a cation distorts an anion).

Worked example
Problem: Draw the Lewis structure of `CO3²⁻` and explain why all three C–O bond lengths are identical (`129 pm`) rather than one C=O (`121 pm`) and two C–O (`143 pm`).
Solution:
Carbon has 4 valence e⁻, three oxygens have 18 e⁻, plus 2⁻ charge = 24 valence e⁻ (12 pairs). Placing one C=O and two C–O⁻ gives three equivalent resonance contributors where the double bond delocalizes equally over all three oxygens. Bond order = `4/3 ≈ 1.33`, so all three bonds have equal intermediate length.

Worked example
Problem: Using Fajans'' rules, explain why anhydrous `AlCl3` sublimes at `180 °C` as `Al2Cl6` dimers whereas `MgCl2` melts at `714 °C` as an ionic lattice.
Solution:
`Al³⁺` has a very small ionic radius and `+3` charge, giving it extremely high charge density (polarizing power). It strongly polarizes the `Cl⁻` electron cloud, pulling electron density between Al and Cl so the bonding becomes predominantly covalent (`Al2Cl6` molecules).

Checkpoint
Q: Which species contains BOTH ionic and covalent (including coordinate) bonds?
A) NaCl
B) NH4Cl
C) CH4
D) Al2Cl6
Answer: B
Explain: `NH4Cl` consists of `NH4⁺` and `Cl⁻` ions (ionic), while inside `NH4⁺` nitrogen forms three covalent N–H bonds and one coordinate N→H⁺ bond.

Checkpoint
Q: Which ionic halide has the GREATEST covalent character according to Fajans'' rules?
A) NaF
B) MgF2
C) LiI
D) KCl
Answer: C
Explain: `Li⁺` is a very small cation (high polarizing power) and `I⁻` is a very large, easily distorted anion (high polarizability), maximizing covalent character.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-2-2', 'al-nie-2017-chemistry-1-2', '2.2 Shapes of molecules and ions', 'Predict molecular geometry, bond angles and polarity using VSEPR theory and sp/sp²/sp³ hybridization.', 'Core concept
**VSEPR theory** predicts 3D geometry by minimizing repulsion among electron pairs (bonding pairs `BP` and lone pairs `LP`) around the central atom:
**Repulsion order:** `LP–LP > LP–BP > BP–BP`.
• `2 BP` → Linear (`180°`, e.g. `BeCl2`, `CO2`).
• `3 BP` → Trigonal planar (`120°`, e.g. `BF3`, `CO3²⁻`); `2 BP + 1 LP` → Bent/V-shaped (`~119°`, e.g. `SO2`, `O3`).
• `4 BP` → Tetrahedral (`109.5°`, e.g. `CH4`, `NH4⁺`); `3 BP + 1 LP` → Trigonal pyramidal (`107°`, `NH3`); `2 BP + 2 LP` → Bent (`104.5°`, `H2O`).
• `5 BP` → Trigonal bipyramidal (`90°, 120°`, `PCl5`); `4 BP + 1 LP` → Seesaw (`SF4`); `3 BP + 2 LP` → T-shaped (`ClF3`); `2 BP + 3 LP` → Linear (`I3⁻`, `XeF2`).
• `6 BP` → Octahedral (`90°`, `SF6`); `5 BP + 1 LP` → Square pyramidal (`BrF5`); `4 BP + 2 LP` → Square planar (`XeF4`).

Hybridization & polarity
• Count steric number (`σ bonds + lone pairs` on central atom): `2 → sp` (linear), `3 → sp²` (trigonal planar), `4 → sp³` (tetrahedral).
• **Net dipole moment (`μ`):** Symmetrical molecules (`CO2`, `BF3`, `CCl4`, `PF5`, `SF6`, `XeF4`) have bond dipoles that cancel (`μ = 0`, non-polar). Asymmetrical molecules (`NH3`, `H2O`, `CHCl3`, `SF4`) have a non-zero net dipole (`μ ≠ 0`, polar).

Exam tip
In trigonal bipyramidal (`5` electron domains), **lone pairs ALWAYS occupy equatorial positions** (only two 90° repulsions instead of three at axial sites). In octahedral (`6` domains), **two lone pairs sit trans (180° apart)** to give a square planar shape (`XeF4`).

Worked example
Problem: Determine the electron-pair geometry, molecular shape, and approximate bond angle of (a) `ICl4⁻`, and (b) `NH2⁻`.
Solution:
(a) `I` has 7 valence e⁻ + 4 from Cl + 1⁻ = 12 e⁻ = `4 BP + 2 LP` (6 domains → octahedral). Lone pairs sit trans → **square planar**, `90°` angles, non-polar.
(b) `N` has 5 valence e⁻ + 2 from H + 1⁻ = 8 e⁻ = `2 BP + 2 LP` (4 domains → tetrahedral). Two lone pairs compress H–N–H → **bent (V-shaped)**, `~104.5°`.

Worked example
Problem: Compare the H–X–H bond angles in `CH4` (`109.5°`), `NH3` (`107°`), and `H2O` (`104.5°`).
Solution:
All three have 4 electron domains around the central atom (`sp³`, tetrahedral electron geometry), but the number of lone pairs increases `0 → 1 → 2`. Because `LP–BP` repulsion exceeds `BP–BP` repulsion, increasing lone pairs squeezes the bonding pairs closer together (`109.5° > 107° > 104.5°`).

Checkpoint
Q: Which molecule has polar bonds yet a ZERO net dipole moment?
A) NH3
B) CHCl3
C) BF3
D) SF4
Answer: C
Explain: `BF3` has three polar B–F bonds arranged symmetrically at 120° in a trigonal plane, so the three bond dipole vectors cancel completely.', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-2-3', 'al-nie-2017-chemistry-1-2', '2.3 Secondary interactions', 'Distinguish London dispersion, dipole–dipole, ion–dipole and hydrogen bonding, and explain anomalous properties of water.', 'Core concept
Intermolecular (secondary) forces govern melting/boiling points, viscosity, surface tension, and solubility in molecular substances:
1. **London dispersion (instantaneous dipole–induced dipole):** Present in **all** atoms and molecules; increases with total electron count (molar mass) and surface area (straight-chain alkanes > branched isomers).
2. **Dipole–dipole & dipole–induced dipole:** Between polar molecules (`HCl`, `CH3COCH3`).
3. **Ion–dipole:** Attraction between ions and polar solvent dipoles (`Na⁺···OH2`), driving dissolution of ionic salts in water.
4. **Hydrogen bonding (`X–H···:Y`):** A particularly strong dipole–dipole interaction (`~10–40 kJ mol⁻¹`) formed when H is covalently bonded to a small, highly electronegative atom (**F, O, or N**) and interacts with a lone pair on F, O, or N.

Why water is anomalous
• Each `H2O` molecule has 2 H atoms and 2 O lone pairs → forms up to **4 hydrogen bonds** in a 3D tetrahedral network (higher boiling point than `H2S`, `HF`, `NH3`).
• In ice, open hexagonal cages hold molecules further apart than in liquid water → **ice is less dense than liquid water** (floats!).
• **Intramolecular vs intermolecular H-bonding:** 2-nitrophenol forms internal H-bonds (steam-volatile, lower b.p.), whereas 4-nitrophenol forms intermolecular H-bonds (higher b.p., more water-soluble).

Watch out
`H2O` (`100 °C`) boils higher than `HF` (`19.5 °C`) even though F–H is more polar than O–H! Why? `H2O` averages 2 H-bonds per molecule (4 interactions), whereas `HF` forms zig-zag chains averaging only 1 H-bond per molecule.

Worked example
Problem: Arrange `CH4`, `SiH4`, `NH3`, `PH3`, and `H2O` in order of increasing boiling point, explaining the trends.
Solution:
`CH4 (−161 °C) < SiH4 (−112 °C) < PH3 (−88 °C) < NH3 (−33 °C) < H2O (100 °C)`.
`CH4 < SiH4 < PH3` follows increasing molar mass (stronger London forces) and polarity (`PH3`). `NH3` and `H2O` jump sharply due to intermolecular hydrogen bonding, with `H2O` highest because it forms more H-bonds per molecule.

Checkpoint
Q: Which pair of molecules CANNOT form hydrogen bonds with each other in a pure mixture?
A) Ethanol and water
B) Propanone (`CH3COCH3`) and water
C) Trichloromethane (`CHCl3`) and propanone
D) Pure ethanal (`CH3CHO`) with itself
Answer: D
Explain: `CH3CHO` has a lone pair on oxygen (H-bond acceptor) but NO H attached to F, O, or N (no H-bond donor), so pure ethanal cannot hydrogen-bond with itself.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-3-1', 'al-nie-2017-chemistry-1-3', '3.1 Formulae, moles and composition', 'Calculate moles, molar mass, empirical/molecular formulae, ppm and molarity/molality concentrations.', 'Core concept
The **mole (`n`)** is the SI amount of substance containing `N_A = 6.022 × 10²³` elementary entities (atoms, molecules, ions, or electrons):
• `n = m / M` (mass `g` / molar mass `g mol⁻¹`).
• `n = N / N_A` (number of particles).
• `n = C × V` (molarity `mol dm⁻³` × volume `dm³`).
• `n = V / V_m` (for gases at STP: `22.4 dm³ mol⁻¹` at 273 K, 1 atm; or `24.0 dm³ mol⁻¹` at RTP).
• **Empirical vs Molecular formula:** Empirical formula is the simplest whole-number mole ratio of elements; Molecular formula `= (Empirical formula)_k`, where `k = M / Empirical formula mass`.
• **Trace concentrations:** `1 ppm = 1 mg solute per kg solution` (`≈ 1 mg dm⁻³` for dilute aqueous solutions).

Key equations
Moles from mass: n = m / M
Molarity: C = n / V (V in dm³)
Dilution: C₁ V₁ = C₂ V₂

Formula lab
Title: Molar concentration (C = n / V)
Formula: C = n / V
Op: div
Var: n|Moles of solute|mol|0.05|2.0|0.05|0.25
Var: V|Solution volume|dm³|0.1|2.0|0.1|0.5
Out: Concentration C|mol dm⁻³

Worked example
Problem: An organic compound contains `40.0% C`, `6.7% H`, and `53.3% O` by mass, and its molar mass is `180 g mol⁻¹`. Find its empirical and molecular formulae.
Solution:
In 100 g:
`n(C) = 40.0 / 12.0 = 3.33 mol`; `n(H) = 6.7 / 1.0 = 6.7 mol`; `n(O) = 53.3 / 16.0 = 3.33 mol`.
Divide by `3.33`: `C : H : O = 1 : 2 : 1` → Empirical formula = `CH2O` (mass `= 12 + 2 + 16 = 30 g mol⁻¹`).
`k = 180 / 30 = 6` → Molecular formula = `C6H12O6`.

Worked example
Problem: What volume of `2.00 mol dm⁻³` `H2SO4` is needed to prepare `500 cm³` of `0.150 mol dm⁻³` `H2SO4`?
Solution:
Using `C₁V₁ = C₂V₂`: `2.00 × V₁ = 0.150 × 500` → `V₁ = 75.0 / 2.00 = 37.5 cm³`.

Checkpoint
Q: How many oxygen atoms are present in `0.25 mol` of `CuSO4·5H2O`?
A) `1.5 × 10²³`
B) `6.0 × 10²³`
C) `1.35 × 10²⁴`
D) `5.4 × 10²⁴`
Answer: C
Explain: Each formula unit has `4 + 5 = 9` O atoms. Total O atoms `= 0.25 × 9 × 6.02 × 10²³ = 1.35 × 10²⁴`.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-3-2', 'al-nie-2017-chemistry-1-3', '3.2 Balancing equations', 'Assign oxidation numbers and balance ionic redox equations in acidic and basic media using half-reactions.', 'Core concept
Chemical equations must conserve **both atoms and total electric charge**.
• **Oxidation number rules:** Free elements = 0; monoatomic ion = charge; `F = −1`; `O = −2` (except `−1` in peroxides `H2O2`, `+2` in `OF2`); `H = +1` (except `−1` in metal hydrides `NaH`).
• **Half-equation method (acidic medium):**
  1. Split into oxidation and reduction half-reactions.
  2. Balance atoms other than O and H.
  3. Balance O by adding `H2O`.
  4. Balance H by adding `H⁺`.
  5. Balance charge by adding `e⁻`.
  6. Multiply to equalize `e⁻`, add, and cancel common species.
• **Basic medium:** Balance as in acidic medium first, then add an equal number of `OH⁻` to **both sides** to neutralize every `H⁺` (`H⁺ + OH⁻ → H2O`), cancelling excess `H2O`.

Watch out
**Disproportionation** occurs when a single species is simultaneously oxidized and reduced (e.g. `Cl2 + 2OH⁻ → Cl⁻ + ClO⁻ + H2O`, where Cl goes from `0` to `−1` and `+1`).

Worked example
Problem: Balance the redox equation in acidic solution: `MnO4⁻(aq) + Fe²⁺(aq) → Mn²⁺(aq) + Fe³⁺(aq)`.
Solution:
Reduction: `MnO4⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H2O`
Oxidation: `5 × (Fe²⁺ → Fe³⁺ + e⁻)`
Add together: `MnO4⁻(aq) + 5Fe²⁺(aq) + 8H⁺(aq) → Mn²⁺(aq) + 5Fe³⁺(aq) + 4H2O(l)`.

Worked example
Problem: Balance the disproportionation of bromine in hot aqueous alkali: `Br2(l) + OH⁻(aq) → Br⁻(aq) + BrO3⁻(aq) + H2O(l)`.
Solution:
Reduction: `Br2 + 2e⁻ → 2Br⁻` (×5)
Oxidation: `Br2 + 12OH⁻ → 2BrO3⁻ + 6H2O + 10e⁻` (×1)
Sum and divide by 2: `3Br2 + 6OH⁻ → 5Br⁻ + BrO3⁻ + 3H2O`.

Checkpoint
Q: In the reaction `2S2O3²⁻ + I2 → S4O6²⁻ + 2I⁻`, what is the average oxidation state change of sulfur?
A) +2 to +2.5 (oxidation)
B) +4 to +2.5 (reduction)
C) +6 to +4 (reduction)
D) 0 to −1 (reduction)
Answer: A
Explain: In `S2O3²⁻`, `2x − 6 = −2` so `S = +2`. In `S4O6²⁻`, `4x − 12 = −2` so `S = +2.5` (average), meaning thiosulfate is oxidized.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-3-3', 'al-nie-2017-chemistry-1-3', '3.3 Stoichiometry', 'Solve limiting reagent, percentage yield, back-titration and redox titration stoichiometry problems.', 'Core concept
Stoichiometric calculations convert a known quantity into moles, apply the balanced mole ratio, and convert to the desired target:
• **Limiting reactant:** Compute `moles / stoichiometric coefficient` for each reactant; the **smallest** value identifies the limiting reactant that determines maximum product (`theoretical yield`).
• **Percentage yield:** `% yield = (actual yield / theoretical yield) × 100%`.
• **Percentage purity:** `% purity = (mass of pure substance / mass of impure sample) × 100%`.
• **Back titration:** Add a known **excess** of reagent A to an insoluble/slow sample (e.g. `CaCO3` + excess `HCl`), then titrate the remaining unreacted A with standard reagent B (`NaOH`). Moles reacted with sample = `n_initial(A) − n_remaining(A)`.

Exam tip
In redox titrations (`KMnO4` vs `Fe²⁺` or `C2O4²⁻`, `I2` vs `S2O3²⁻`), always write the exact mole ratio (`1 MnO4⁻ : 5 Fe²⁺`, `2 MnO4⁻ : 5 C2O4²⁻`, `1 I2 : 2 S2O3²⁻`) before plugging in `n = C × V`.

Formula lab
Title: Titration moles (n = C × V)
Formula: n = C × V
Op: mul
Var: C|Molarity|mol dm⁻³|0.02|0.5|0.02|0.10
Var: V|Titre volume|dm³|0.005|0.050|0.005|0.025
Out: Moles reacted n|mol

Worked example
Problem: `25.0 cm³` of `0.0200 mol dm⁻³` acidified `KMnO4` exactly oxidized `20.0 cm³` of `FeSO4` solution. Calculate the molarity of `FeSO4`.
Solution:
`n(MnO4⁻) = 0.0200 × (25.0 / 1000) = 5.00 × 10⁻⁴ mol`.
From `MnO4⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H2O`, `n(Fe²⁺) = 5 × 5.00 × 10⁻⁴ = 2.50 × 10⁻³ mol`.
`[FeSO4] = 2.50 × 10⁻³ / 0.0200 = 0.125 mol dm⁻³`.

Worked example
Problem: A `1.50 g` impure limestone sample (`CaCO3`) is dissolved in `50.0 cm³` of `1.00 mol dm⁻³` `HCl`. Excess `HCl` required `24.0 cm³` of `1.00 mol dm⁻³` `NaOH` for neutralization. Find the `%` purity of `CaCO3` (`M = 100 g mol⁻¹`).
Solution:
Total `n(HCl) = 1.00 × 0.0500 = 0.0500 mol`.
Excess `n(HCl) = n(NaOH) = 1.00 × 0.0240 = 0.0240 mol`.
`n(HCl)` reacted with `CaCO3 = 0.0500 − 0.0240 = 0.0260 mol`.
Since `CaCO3 + 2HCl → CaCl2 + CO2 + H2O`, `n(CaCO3) = 0.0260 / 2 = 0.0130 mol`.
Mass `CaCO3 = 0.0130 × 100 = 1.30 g` → `% purity = (1.30 / 1.50) × 100 = 86.7%`.

Checkpoint
Q: `10.0 g` of `H2` reacts with `32.0 g` of `O2` (`2H2 + O2 → 2H2O`). Which is the limiting reactant and what mass of `H2O` forms?
A) `H2` is limiting; `90.0 g H2O`
B) `O2` is limiting; `36.0 g H2O`
C) `H2` is limiting; `36.0 g H2O`
D) Neither is limiting; `42.0 g H2O`
Answer: B
Explain: `n(H2) = 10.0/2.0 = 5.0 mol` (`5.0/2 = 2.5`); `n(O2) = 32.0/32.0 = 1.0 mol` (`1.0/1 = 1.0`). `O2` is limiting, producing `2.0 mol H2O = 36.0 g`.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-1', 'al-nie-2017-chemistry-1-4', '4.1 The three states of matter', 'Compare particle arrangement, motion, compressibility and heating curves across solids, liquids and gases.', 'Core concept
Matter exists in three classical physical states determined by the competition between **average thermal kinetic energy** and **intermolecular attractions**:
• **Solids:** Particles tightly packed in fixed positions, vibrating in place; fixed shape and volume; incompressible; high density.
• **Liquids:** Particles close together with short-range order, free to slide past each other; fixed volume but takes container shape; nearly incompressible.
• **Gases:** Particles far apart moving rapidly in random straight lines; fills container completely; highly compressible; very low density.

Heating curves & phase changes
• During melting (`ΔH_fus`) and boiling (`ΔH_vap`), temperature remains **constant** because added heat breaks intermolecular attractions (increases potential energy) rather than increasing average kinetic energy.
• Always `ΔH_vap > ΔH_fus` because vaporization separates molecules completely into gas, whereas melting only loosens rigid packing.

Watch out
Boiling occurs throughout the liquid when vapour pressure equals external atmospheric pressure; evaporation occurs only at the surface at any temperature below the boiling point.

Worked example
Problem: Explain why `100 °C` steam causes much more severe skin burns than `100 °C` liquid water of the same mass.
Solution:
When steam at `100 °C` condenses on skin to liquid water at `100 °C`, it first releases its large latent heat of vaporization (`~2260 J g⁻¹`) before cooling down, transferring far more thermal energy than `100 °C` water alone.

Checkpoint
Q: During the melting of pure ice at `0 °C`, added heat energy:
A) Increases the average kinetic energy of water molecules
B) Breaks intermolecular hydrogen bonds, increasing potential energy at constant temperature
C) Breaks covalent O–H bonds
D) Decreases the entropy of the system
Answer: B
Explain: At the melting point, absorbed enthalpy (`ΔH_fus`) overcomes lattice hydrogen bonds so temperature stays constant until all solid melts.', 9, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-2', 'al-nie-2017-chemistry-1-4', '4.2 The ideal gas', 'Combine Boyle''s, Charles'' and Avogadro''s laws into pV = nRT, and solve molar mass and gas density problems.', 'Core concept
The **ideal gas equation** unifies Boyle''s (`p ∝ 1/V`), Charles'' (`V ∝ T`), and Avogadro''s (`V ∝ n`) laws:
`p V = n R T`
• **SI units (MUST match!):** `p` in `Pa` (`N m⁻²`, `1 atm = 101325 Pa`, `1 bar = 10⁵ Pa`), `V` in `m³` (`1 dm³ = 10⁻³ m³`, `1 cm³ = 10⁻⁶ m³`), `T` in `K` (`°C + 273.15`), `R = 8.314 J K⁻¹ mol⁻¹`.
• **Molar mass & density forms:**
  - `M = m R T / (p V)`
  - `ρ = m / V = p M / (R T)` (gas density is directly proportional to pressure and molar mass, and inversely proportional to Kelvin temperature).
• **Combined gas law (fixed `n`):** `p₁ V₁ / T₁ = p₂ V₂ / T₂`.

Key equations
Ideal gas law: pV = nRT
Gas density: ρ = pM / (RT)
Combined gas law: p₁V₁ / T₁ = p₂V₂ / T₂

Formula lab
Title: Ideal gas pressure (p = nRT / V)
Formula: p = n R T / V
Op: ideal_p
Var: n|Moles of gas|mol|0.5|5|0.5|1
Var: V|Volume|m³|0.01|0.10|0.01|0.025
Var: T|Temperature|K|200|500|25|300
Out: Pressure p|Pa

Worked example
Problem: `0.540 g` of a volatile liquid vaporizes completely into a `250 cm³` flask at `100 °C` and `1.01 × 10⁵ Pa`. Calculate its molar mass `M`.
Solution:
`V = 250 × 10⁻⁶ m³ = 2.50 × 10⁻⁴ m³`; `T = 100 + 273 = 373 K`.
`n = pV / (RT) = (1.01 × 10⁵ × 2.50 × 10⁻⁴) / (8.314 × 373) = 25.25 / 3101 = 8.14 × 10⁻³ mol`.
`M = m / n = 0.540 / (8.14 × 10⁻³) = 66.3 g mol⁻¹`.

Worked example
Problem: Calculate the density of `CO2` gas (`M = 44.0 g mol⁻¹ = 0.0440 kg mol⁻¹`) at `27 °C` and `1.00 × 10⁵ Pa`.
Solution:
`T = 27 + 273 = 300 K`.
`ρ = p M / (R T) = (1.00 × 10⁵ × 0.0440) / (8.314 × 300) = 4400 / 2494 = 1.76 kg m⁻³` (`1.76 g dm⁻³`).

Checkpoint
Q: A sample of ideal gas at `27 °C` and `100 kPa` is heated to `327 °C` while its volume is halved. What is the new pressure?
A) 100 kPa
B) 200 kPa
C) 400 kPa
D) 50 kPa
Answer: C
Explain: `T₁ = 300 K`, `T₂ = 600 K` (doubled!), and `V₂ = V₁/2` (halved!). From `p₂ = p₁ (T₂/T₁)(V₁/V₂) = 100 × 2 × 2 = 400 kPa`.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-3', 'al-nie-2017-chemistry-1-4', '4.3 Kinetic molecular theory of gases', 'Derive gas pressure from molecular collisions, relate KE to Kelvin temperature, and apply Graham''s law of effusion.', 'Core concept
The **Kinetic Molecular Theory (KMT)** explains ideal gas laws from microscopic motion based on 5 assumptions:
1. Gas molecules have negligible volume compared to the container.
2. No intermolecular attractions or repulsions exist between molecules.
3. Molecules move continuously in random straight lines colliding elastically (no kinetic energy lost).
4. Pressure results from molecular collisions with container walls.
5. **Average translational kinetic energy is directly proportional ONLY to Kelvin temperature:** `KE_avg = (3/2) k_B T` (or `(3/2) R T` per mole).

Key equations
Kinetic pressure: pV = (1/3) N m c̄²
Root-mean-square speed: c_rms = √(3RT / M)
Graham''s effusion law: r₁ / r₂ = √(M₂ / M₁)

Exam tip
At the **same temperature**, ALL gases (`H2`, `N2`, `CO2`) have the **exact same average kinetic energy** (`3/2 RT` per mole). Lighter molecules simply move faster (`c_rms ∝ 1/√M`)!

Worked example
Problem: Calculate the ratio of the rate of effusion of `H2` (`M = 2 g mol⁻¹`) to `O2` (`M = 32 g mol⁻¹`) at the same temperature and pressure.
Solution:
`r(H2) / r(O2) = √(M(O2) / M(H2)) = √(32 / 2) = √16 = 4 : 1`. `H2` effuses 4 times faster than `O2`.

Worked example
Problem: If the Kelvin temperature of `N2` gas is increased fourfold from `250 K` to `1000 K`, by what factor does `c_rms` increase?
Solution:
Since `c_rms = √(3RT / M) ∝ √T`, quadrupling `T` increases `c_rms` by `√4 = 2` times.

Checkpoint
Q: Equal moles of `He` (`M = 4`) and `CH4` (`M = 16`) are in identical flasks at `300 K`. Which statement is true?
A) `He` has higher average kinetic energy than `CH4`
B) `CH4` molecules have higher `c_rms` than `He`
C) Both gases have the same average kinetic energy, and `He` moves twice as fast on average
D) `He` exerts double the pressure of `CH4`
Answer: C
Explain: Average KE depends only on `T` (so equal); `c_rms(He)/c_rms(CH4) = √(16/4) = 2`.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-4', 'al-nie-2017-chemistry-1-4', '4.4 Dalton''s law of partial pressures', 'Calculate partial pressures from mole fractions and correct gas volumes collected over water.', 'Core concept
For a mixture of non-reacting ideal gases in a single container:
• **Dalton''s law:** `p_total = p_1 + p_2 + p_3 + …`
• **Partial pressure from mole fraction (`x_i = n_i / n_total`):** `p_i = x_i × p_total`.
• **Collecting gas over water:** Wet gas contains both the desired gas and saturated water vapour (`p_H2O`, which depends only on temperature). Therefore:
  `p_dry gas = p_total − p_H2O(sat)`.

Key equations
Total pressure: p_total = Σ p_i
Partial pressure: p_i = x_i p_total

Formula lab
Title: Partial pressure (p_i = x_i × p_total)
Formula: p_i = x_i × p_total
Op: mul
Var: x_i|Mole fraction x_i|—|0.1|1.0|0.1|0.4
Var: p_total|Total pressure|kPa|50|500|50|200
Out: Partial pressure p_i|kPa

Worked example
Problem: A `5.0 dm³` cylinder holds `0.40 mol N2` and `0.60 mol O2` at `300 K`. Find the total pressure and the partial pressure of `N2`.
Solution:
`n_total = 0.40 + 0.60 = 1.00 mol`; `V = 5.0 × 10⁻³ m³`.
`p_total = (1.00 × 8.314 × 300) / (5.0 × 10⁻³) = 4.99 × 10⁵ Pa = 499 kPa`.
`x(N2) = 0.40 / 1.00 = 0.40` → `p(N2) = 0.40 × 499 = 200 kPa`.

Worked example
Problem: `250 cm³` of oxygen is collected over water at `25 °C` and `101.3 kPa` total pressure. Given saturated vapour pressure of water at `25 °C` is `3.2 kPa`, find the moles of dry `O2`.
Solution:
`p(dry O2) = 101.3 − 3.2 = 98.1 kPa = 9.81 × 10⁴ Pa`.
`n(O2) = pV / (RT) = (9.81 × 10⁴ × 2.50 × 10⁻⁴) / (8.314 × 298) = 9.90 × 10⁻³ mol`.

Checkpoint
Q: A flask contains `1.0 mol H2` and `3.0 mol He` at a total pressure of `120 kPa`. What is the partial pressure of `H2`?
A) 20 kPa
B) 30 kPa
C) 40 kPa
D) 90 kPa
Answer: B
Explain: `x(H2) = 1.0 / (1.0 + 3.0) = 0.25`. Thus `p(H2) = 0.25 × 120 = 30 kPa`.', 11, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-4-5', 'al-nie-2017-chemistry-1-4', '4.5 Real gases', 'Explain deviations from ideal behaviour (Z = pV/nRT ≠ 1) using the van der Waals equation and liquefaction.', 'Core concept
Real gases deviate from ideal behaviour (`Z = pV / nRT ≠ 1`) because two KMT assumptions break down:
1. **Attractive intermolecular forces** pull colliding molecules inward, reducing wall impact pressure (`Z < 1` at moderate pressures; dominant for polar/large molecules like `NH3`, `CO2`, `SO2`).
2. **Finite molecular volume** leaves less free space (`V − nb`), increasing collision rate and making the gas less compressible (`Z > 1` at very high pressures, or at all pressures for tiny `H2` / `He` at room temperature).

Approaching ideality & van der Waals equation
• Real gases behave **most ideally** at **high temperature** (high KE overcomes attractions) and **low pressure** (large volume makes molecular size negligible).
• **Van der Waals equation:** `(p + a n²/V²)(V − nb) = nRT`, where `a` measures intermolecular attraction strength and `b` measures excluded molecular volume.

Watch out
`CO2` and `NH3` dip steeply below `Z = 1` at moderate pressures because of strong intermolecular forces (large `a`), whereas `H2` and `He` have `Z > 1` almost immediately at `298 K` because `a` is tiny and `b` dominates.

Worked example
Problem: Rank `He`, `N2`, and `NH3` in order of increasing van der Waals constant `a`, and explain which deviates most from ideal behaviour at `298 K` and `10 atm`.
Solution:
`a(He) < a(N2) < a(NH3)`. `NH3` is polar with hydrogen bonding (strongest intermolecular attractions, largest `a`), so it deviates most strongly (`Z < 1` dips deepest) at `298 K`, `10 atm`.

Checkpoint
Q: Under which conditions does carbon dioxide gas behave MOST like an ideal gas?
A) 200 K and 100 atm
B) 200 K and 0.1 atm
C) 800 K and 0.1 atm
D) 800 K and 100 atm
Answer: C
Explain: High temperature (800 K) minimizes intermolecular attractions, and low pressure (0.1 atm) makes finite molecular volume negligible.', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-1', 'al-nie-2017-chemistry-1-5', '5.1 Enthalpy concepts', 'Distinguish exothermic/endothermic reactions, system vs surroundings, calorimetry (q = mcΔT) and enthalpy diagrams.', 'Core concept
**Enthalpy (`H`)** is the heat content of a system at constant pressure (`ΔH = q_p = H_products − H_reactants`):
• **Exothermic (`ΔH < 0`):** Heat flows from system to surroundings (`T_surroundings` rises); products sit lower in enthalpy than reactants (stronger bonds formed than broken).
• **Endothermic (`ΔH > 0`):** Heat flows from surroundings into system (`T_surroundings` drops); products sit higher in enthalpy.
• **Standard conditions (`°`):** `298 K` (`25 °C`), `100 kPa` (or `1 atm`), `1.0 mol dm⁻³` solutions, substances in their most stable physical state.
• **Calorimetry:** `q = m c ΔT`, where `m` is total solution mass (`g` or `kg`), `c(H2O) = 4.18 J g⁻¹ K⁻¹`, and `ΔH = −q / n_limiting` (in `kJ mol⁻¹`).

Key equations
Heat transferred: q = m c ΔT
Molar enthalpy: ΔH = −q / n

Formula lab
Title: Calorimetry heat (q = m × c × ΔT)
Formula: q = m × c × ΔT
Op: mul3
Var: m|Solution mass|g|50|500|50|100
Var: c|Specific heat|J g⁻¹ K⁻¹|4.18|4.18|0|4.18
Var: ΔT|Temp rise ΔT|K|1|25|1|6.5
Out: Heat released q|J

Worked example
Problem: Mixing `50.0 cm³` of `1.00 mol dm⁻³` `HCl` with `50.0 cm³` of `1.00 mol dm⁻³` `NaOH` raises the temperature from `25.0 °C` to `31.8 °C`. Calculate `ΔH_neut` (assume density `= 1.00 g cm⁻³`, `c = 4.18 J g⁻¹ K⁻¹`).
Solution:
Total mass `m = 50.0 + 50.0 = 100 g`; `ΔT = 31.8 − 25.0 = 6.8 K`.
`q = 100 × 4.18 × 6.8 = 2842 J = 2.842 kJ`.
`n(H2O formed) = 1.00 × 0.0500 = 0.0500 mol`.
`ΔH_neut = −2.842 / 0.0500 = −56.8 kJ mol⁻¹`.

Checkpoint
Q: In an enthalpy profile diagram for an endothermic reaction, which is true?
A) `H_products < H_reactants` and `ΔH < 0`
B) `H_products > H_reactants` and `ΔH > 0`
C) Activation energy `E_a` is negative
D) Surroundings gain heat and warm up
Answer: B
Explain: Endothermic reactions absorb enthalpy from the surroundings (`ΔH > 0`), leaving products at higher enthalpy than reactants.', 11, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-2', 'al-nie-2017-chemistry-1-5', '5.2 Enthalpy changes and Hess''s law', 'Define ΔH°_f, ΔH°_c, ΔH°_neut, ΔH°_at and bond enthalpies, and solve Hess''s law cycles.', 'Core concept
**Hess''s Law** states that the total enthalpy change of a reaction depends only on the initial and final states, independent of the pathway taken (consequence of conservation of energy).
• **Standard enthalpy of formation (`ΔH°_f`):** Enthalpy change when **1 mol** of a compound forms from its constituent elements in their standard states (`ΔH°_f(element) = 0`).
  `ΔH°_rxn = Σ ΔH°_f(products) − Σ ΔH°_f(reactants)`.
• **Standard enthalpy of combustion (`ΔH°_c`):** Enthalpy change when **1 mol** of substance burns completely in excess `O2` (`ΔH°_rxn = Σ ΔH°_c(reactants) − Σ ΔH°_c(products)`).
• **Mean bond enthalpy (`ΔH_bond`):** Average energy to break **1 mol** of a specific covalent bond in the **gaseous state** (always endothermic):
  `ΔH_rxn ≈ Σ BE(bonds broken) − Σ BE(bonds formed)`.

Watch out
Bond enthalpy calculations are approximate because tabulated values are **averages** across many molecules and apply only to **gaseous** species (ignore latent heats of vaporization/fusion if not included).

Worked example
Problem: Given `ΔH°_f(CO2(g)) = −394`, `ΔH°_f(H2O(l)) = −286`, and `ΔH°_f(CH4(g)) = −75 kJ mol⁻¹`, calculate `ΔH°_c(CH4)`.
Solution:
`CH4(g) + 2O2(g) → CO2(g) + 2H2O(l)`
`ΔH°_c = [−394 + 2(−286)] − [−75 + 0] = −966 − (−75) = −891 kJ mol⁻¹`.

Worked example
Problem: Estimate `ΔH` for `H2(g) + Cl2(g) → 2HCl(g)` given bond enthalpies: `H–H = 436`, `Cl–Cl = 242`, `H–Cl = 431 kJ mol⁻¹`.
Solution:
Bonds broken = `436 + 242 = 678 kJ`. Bonds formed = `2 × 431 = 862 kJ`.
`ΔH = 678 − 862 = −184 kJ mol⁻¹` (`−92 kJ mol⁻¹` of `HCl` formed).

Checkpoint
Q: Which equation represents the standard enthalpy of formation `ΔH°_f` of liquid ethanol (`C2H5OH`)?
A) `2C(s, graphite) + 3H2(g) + 1/2 O2(g) → C2H5OH(l)`
B) `2C(g) + 6H(g) + O(g) → C2H5OH(l)`
C) `4C(s) + 6H2(g) + O2(g) → 2C2H5OH(l)`
D) `C2H4(g) + H2O(l) → C2H5OH(l)`
Answer: A
Explain: `ΔH°_f` forms exactly 1 mol of compound from elements in their standard states at 298 K and 100 kPa (graphite, `H2(g)`, `O2(g)`).', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-3', 'al-nie-2017-chemistry-1-5', '5.3 Born–Haber cycles', 'Construct Born–Haber cycles to calculate lattice enthalpy, and relate lattice/hydration enthalpies to ionic radius, charge and solubility.', 'Core concept
A **Born–Haber cycle** applies Hess''s Law to an ionic crystal (`M⁺X⁻`), linking `ΔH°_f` to gaseous ion formation and **lattice enthalpy**:
`ΔH°_f = ΔH°_at(M) + IE(M) + ΔH°_at(X) + EA(X) + ΔH°_latt(formation)`
• **Lattice formation enthalpy (`ΔH°_latt < 0`):** `M⁺(g) + X⁻(g) → MX(s)` (exothermic; magnitude `∝ |q⁺ q⁻| / (r⁺ + r⁻)`). Larger ionic charge and smaller ionic radii give much stronger lattices (e.g. `MgO >> NaCl`).
• **Enthalpy of solution (`ΔH°_sol`):** `ΔH°_sol = ΔH°_latt(dissociation, >0) + Σ ΔH°_hyd(ions, <0)`.
• **Covalent character check:** If experimental `|ΔH°_latt|` (from Born–Haber) is significantly larger than the purely ionic theoretical value, the compound has substantial **covalent character** (Fajans'' rules, e.g. `AgI`, `AlCl3`).

Exam tip
Remember `ΔH°_at(Cl2)` is for forming **1 mol of gaseous Cl atoms** (`1/2 Cl2(g) → Cl(g)`), whereas bond enthalpy `BE(Cl–Cl)` is for **1 mol of Cl2 molecules** (`BE = 2 × ΔH°_at`)!

Worked example
Problem: For `NaCl(s)`: `ΔH°_f = −411`, `ΔH°_at(Na) = +107`, `IE₁(Na) = +496`, `ΔH°_at(Cl) = +122`, `EA₁(Cl) = −349 kJ mol⁻¹`. Calculate the lattice formation enthalpy of `NaCl`.
Solution:
`−411 = 107 + 496 + 122 + (−349) + ΔH°_latt`
`−411 = +376 + ΔH°_latt` → `ΔH°_latt = −411 − 376 = −787 kJ mol⁻¹`.

Worked example
Problem: Explain why `MgO` (`m.p. 2852 °C`) has a much more exothermic lattice enthalpy than `NaF` (`m.p. 993 °C`) even though their inter-ionic distances are similar.
Solution:
`MgO` has `+2` and `−2` ions (`|q⁺ q⁻| = 4`), whereas `NaF` has `+1` and `−1` ions (`|q⁺ q⁻| = 1`). Since lattice energy scales with `|q⁺ q⁻| / (r⁺ + r⁻)`, `MgO`''s lattice enthalpy is roughly 4× larger.

Checkpoint
Q: Which step in a Born–Haber cycle for `MgCl2(s)` is exothermic?
A) Second ionisation energy of Mg
B) Atomization of `Cl2`
C) First electron affinity of Cl (`Cl(g) + e⁻ → Cl⁻(g)`)
D) Sublimation of Mg
Answer: C
Explain: Adding the first electron to a neutral Cl atom releases energy (`EA₁ = −349 kJ mol⁻¹`). Atomization and ionisation are always endothermic.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-5-4', 'al-nie-2017-chemistry-1-5', '5.4 Spontaneity: entropy and Gibbs energy', 'Predict entropy signs (ΔS), calculate ΔG° = ΔH° − TΔS°, and determine temperature thresholds for spontaneity.', 'Core concept
• **Entropy (`S`, `J K⁻¹ mol⁻¹`):** Measure of energy dispersal / disorder among particles (`S_gas >> S_liquid > S_solid`).
  - `ΔS > 0` when: solid → liquid → gas, moles of gas increase (`Δn_g > 0`), temperature rises, or a solid dissolves.
  - `ΔS°_rxn = Σ S°(products) − Σ S°(reactants)`.
• **Gibbs Free Energy (`ΔG`):** Combines enthalpy and entropy to predict thermodynamic spontaneity at constant `T` and `P`:
  `ΔG° = ΔH° − T ΔS°`
  - `ΔG < 0`: **spontaneous** (feasible) in forward direction.
  - `ΔG = 0`: at **equilibrium** (`T_eq = ΔH° / ΔS°`).
  - `ΔG > 0`: **non-spontaneous** forward (spontaneous in reverse).

Four sign combinations
1. `ΔH < 0, ΔS > 0` → Always spontaneous (`ΔG < 0` at all `T`).
2. `ΔH > 0, ΔS < 0` → Never spontaneous (`ΔG > 0` at all `T`).
3. `ΔH < 0, ΔS < 0` → Spontaneous only at **low `T`** (`T < ΔH/ΔS`).
4. `ΔH > 0, ΔS > 0` → Spontaneous only at **high `T`** (`T > ΔH/ΔS`, e.g. `CaCO3 → CaO + CO2`).

Watch out
**Unit trap!** `ΔH°` is usually given in `kJ mol⁻¹` while `ΔS°` is in `J K⁻¹ mol⁻¹`. Always divide `ΔS°` by `1000` (to `kJ K⁻¹ mol⁻¹`) before calculating `ΔG° = ΔH° − TΔS°`!

Worked example
Problem: For `CaCO3(s) → CaO(s) + CO2(g)`, `ΔH° = +178 kJ mol⁻¹` and `ΔS° = +161 J K⁻¹ mol⁻¹`. Find `ΔG°` at `298 K` and the minimum temperature for spontaneous decomposition.
Solution:
At `298 K`: `ΔG° = +178 − 298 × (161/1000) = 178 − 48.0 = +130 kJ mol⁻¹` (non-spontaneous at 298 K).
At equilibrium (`ΔG° = 0`): `T = ΔH° / ΔS° = 178 / 0.161 = 1106 K` (`833 °C`). Above `1106 K`, `ΔG° < 0` and limestone decomposes spontaneously.

Checkpoint
Q: A reaction has `ΔH° = −45 kJ mol⁻¹` and `ΔS° = −120 J K⁻¹ mol⁻¹`. Under which condition is it thermodynamically spontaneous?
A) At all temperatures
B) Only at high temperatures (`T > 375 K`)
C) Only at low temperatures (`T < 375 K`)
D) Never spontaneous
Answer: C
Explain: `ΔG° = −45 − T(−0.120) < 0` when `0.120 T < 45`, i.e., `T < 375 K`.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-1', 'al-nie-2017-chemistry-1-6', '6.1 s block elements', 'Compare Group 1 and Group 2 reactivity with O2/H2O/N2, flame colours, and thermal stability of nitrates and carbonates.', 'Core concept
**s-Block elements** (Group 1 `ns¹`, Group 2 `ns²`) are electropositive metals with low ionisation energies that form `+1` and `+2` cations:
• **Reactivity:** Increases down both groups (easier electron loss as atomic radius increases). Group 1 > Group 2 in same period.
• **Reaction with water:**
  - Group 1: `2M + 2H2O → 2MOH + H2` (vigorous, increases `Li < Na < K`).
  - Group 2: `Be` does not react; `Mg` reacts slowly with cold water / vigorously with steam (`→ MgO + H2`); `Ca, Sr, Ba` react briskly with cold water (`→ M(OH)2 + H2`).
• **Reaction with `O2`:** `Li → Li2O` (normal oxide), `Na → Na2O2` (peroxide), `K/Rb/Cs → MO2` (superoxides). `Li` and Group 2 metals also form nitrides (`3Mg + N2 → Mg3N2`, `6Li + N2 → 2Li3N`).
• **Flame colours:** `Li⁺` crimson red, `Na⁺` golden yellow, `K⁺` lilac, `Ca²⁺` brick red, `Sr²⁺` crimson, `Ba²⁺` apple green (`Mg` and `Be` give NO visible flame colour — high `IE`!).
• **Thermal stability of carbonates & nitrates:** Increases **down** both groups (`Be < Mg < Ca < Sr < Ba`) because larger cations have lower charge density (lower polarizing power) and distort the `CO3²⁻`/`NO3⁻` anion cloud less.
  - Group 2 nitrates: `2M(NO3)2 → 2MO + 4NO2 + O2` (brown `NO2` fumes).
  - Group 1 nitrates (except `LiNO3`!): `2MNO3 → 2MNO2 + O2` (no `NO2`).

Exam tip
Diagonal relationship: `Li` resembles `Mg` (forms `Li2O`, `Li3N`, decomposes `Li2CO3 → Li2O + CO2`, decomposes `LiNO3 → Li2O + NO2 + O2`) because `Li⁺` and `Mg²⁺` have similar high charge density!

Worked example
Problem: Explain why `MgCO3` decomposes at `~540 °C` whereas `BaCO3` requires `~1360 °C`.
Solution:
`Mg²⁺` is much smaller than `Ba²⁺` with the same `+2` charge, giving `Mg²⁺` far higher charge density (polarizing power). It strongly distorts the `CO3²⁻` electron cloud, weakening a C–O bond and making decomposition to `MgO + CO2` much easier.

Checkpoint
Q: Which nitrate decomposes on heating to yield metal oxide, brown `NO2` gas, and `O2` gas?
A) `NaNO3`
B) `KNO3`
C) `LiNO3`
D) `RbNO3`
Answer: C
Explain: Due to `Li⁺`''s small size and high polarizing power (diagonal similarity to `Mg²⁺`), `LiNO3` decomposes like Group 2 nitrates: `4LiNO3 → 2Li2O + 4NO2 + O2`.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-2', 'al-nie-2017-chemistry-1-6', '6.2 p block elements and their compounds', 'Review Group 13–18 trends, allotropes, nitrogen/sulfur oxoacids, halogens disproportionation and halide tests.', 'Core concept
**p-Block elements** (Groups 13–18, `ns² np¹⁻⁶`) span non-metals, metalloids, and post-transition metals:
• **Group 13 (`Al`):** Amphoteric metal/oxide/hydroxide (`Al2O3`, `Al(OH)3` dissolve in both `HCl` and `NaOH` to give `[Al(OH)4]⁻`). `AlCl3` is a covalent Lewis acid dimer (`Al2Cl6`).
• **Group 14:** Carbon allotropes (diamond `sp³` giant insulator; graphite `sp²` layered conductor). **Inert pair effect** down the group stabilizes `+2` over `+4` (`Pb²⁺` is stable, `PbO2` is a strong oxidant; `CO2` is gas, `SiO2` is giant covalent).
• **Group 15 (`N`, `P`):** `N2` is inert due to `N≡N` (`945 kJ mol⁻¹`). `NH3` (pyramidal, weak base). `HNO3` acts as both strong acid and strong oxidant (`Cu + 4HNO3(conc) → Cu(NO3)2 + 2NO2 + 2H2O`).
• **Group 16 (`O`, `S`):** Conc. `H2SO4` is a strong dehydrating agent (chars sucrose) and hot oxidant. `SO2` bleaches by reduction.
• **Group 17 (Halogens):** Oxidizing power decreases down the group (`F2 > Cl2 > Br2 > I2`); reducing power of halides increases (`I⁻ > Br⁻ > Cl⁻ > F⁻`).
  - `Cl2 + cold NaOH → NaCl + NaClO + H2O`; `3Cl2 + hot NaOH → 5NaCl + NaClO3 + 3H2O`.
  - Solid `NaBr/NaI + conc. H2SO4`: `Br⁻` gives `Br2 + SO2`; `I⁻` reduces `H2SO4` all the way to `H2S` + purple `I2`!
• **Group 18:** Noble gases (`XeF4` square planar, `XeF2` linear).

Watch out
With `AgNO3(aq)` followed by `NH3(aq)`: `AgCl` (white) dissolves in **dilute** `NH3`; `AgBr` (cream) dissolves only in **conc.** `NH3`; `AgI` (yellow) is **insoluble** in conc. `NH3`.

Worked example
Problem: Write balanced equations for what is observed when solid `NaI` reacts with concentrated `H2SO4`, contrasting it with `NaCl`.
Solution:
• `NaCl + H2SO4 → NaHSO4 + HCl(g)` (acid–base only; steamy white fumes; `Cl⁻` cannot reduce `H2SO4`).
• `I⁻` is a strong reducing agent: besides `HI`, it reduces `H2SO4 (+6)` to `SO2 (+4)`, `S (0)`, and `H2S (−2)`:
  `8NaI + 9H2SO4 → 8NaHSO4 + 4I2 + H2S + 4H2O` (purple `I2` vapour, yellow `S`, rotten-egg `H2S`).

Checkpoint
Q: Chlorine gas bubbled into hot concentrated `NaOH(aq)` produces:
A) `NaCl` and `NaClO`
B) `NaCl` and `NaClO3`
C) `NaClO` and `NaClO3`
D) `NaCl` and `HClO`
Answer: B
Explain: Cold dilute `NaOH` gives hypochlorite (`NaClO`); hot concentrated `NaOH` drives disproportionation of `ClO⁻` further to chlorate(V) (`NaClO3`).', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-3', 'al-nie-2017-chemistry-1-6', '6.3 Trends in s and p block compounds', 'Compare solubility of Group 2 hydroxides/sulfates and acid-base character of Period 3 oxides and chlorides.', 'Core concept
Systematic trends across **Period 3** (`Na → Cl`) and down **Group 2**:
• **Group 2 solubility rules (OPPOSITE trends!):**
  - **Hydroxides (`M(OH)2`):** Solubility **increases** down the group (`Mg(OH)2` sparingly soluble → `Ba(OH)2` fairly soluble).
  - **Sulfates (`MSO4`):** Solubility **decreases** down the group (`MgSO4` soluble → `BaSO4` completely insoluble — used as the `SO4²⁻` test with acidified `BaCl2`).
  - Why? For large `SO4²⁻`, lattice enthalpy stays fairly constant while hydration enthalpy of `M²⁺` drops sharply down the group (`ΔH_sol` becomes more endothermic). For small `OH⁻`, lattice enthalpy drops faster than hydration enthalpy.
• **Period 3 oxides:**
  - `Na2O, MgO` (ionic, **basic**) → `Al2O3` (ionic/covalent, **amphoteric**) → `SiO2` (giant covalent, **acidic** with hot conc. `NaOH`) → `P4O10, SO2, SO3, Cl2O7` (simple covalent, **acidic**).
• **Period 3 chlorides with water:**
  - `NaCl, MgCl2` dissolve cleanly (slight hydrolysis for `Mg²⁺`, pH ~ 6.5).
  - `AlCl3` hydrolyses vigorously (`[Al(H2O)6]³⁺`, pH ~ 3).
  - `SiCl4, PCl3, PCl5` hydrolyse rapidly with steamy `HCl(g)` fumes (pH ~ 1–2).

Exam tip
Remember the solubility mnemonic for Group 2: **H**ydroxides get **H**igher down the group; **S**ulfates **S**ink (decrease) down the group!

Worked example
Problem: Write equations showing the amphoteric behaviour of aluminium oxide (`Al2O3`) with `HCl(aq)` and `NaOH(aq)`.
Solution:
With acid: `Al2O3(s) + 6HCl(aq) → 2AlCl3(aq) + 3H2O(l)`.
With alkali: `Al2O3(s) + 2NaOH(aq) + 3H2O(l) → 2Na[Al(OH)4](aq)`.

Checkpoint
Q: Which Period 3 oxide does NOT react with water at room temperature, yet reacts with hot concentrated `NaOH(aq)`?
A) `Na2O`
B) `P4O10`
C) `SiO2`
D) `SO3`
Answer: C
Explain: `SiO2` is an insoluble giant covalent network (inert to cold water), but as an acidic oxide it reacts with hot concentrated alkali: `SiO2 + 2NaOH → Na2SiO3 + H2O`.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-4', 'al-nie-2017-chemistry-1-6', '6.4 d block elements', 'Explain transition metal properties: variable oxidation states, coloured ions (d–d splitting), catalysis and paramagnetism.', 'Core concept
A **transition element** (d-block element, `Sc–Zn` in Period 4) is defined strictly as an element that forms **at least one stable ion with an incomplete `d` subshell** (`3d¹–3d⁹`).
• **Why `Sc` and `Zn` are NOT transition metals:** `Sc³⁺` is `3d⁰` and `Zn²⁺` is `3d¹⁰` — neither has a partially filled d-subshell, so their salts are white and diamagnetic.
• **Four signature properties of transition metals:**
  1. **Variable oxidation states:** Small energy difference between `4s` and `3d` orbitals allows loss of varying numbers of electrons (e.g. `Mn`: `+2` to `+7`; `Fe`: `+2, +3`).
  2. **Coloured ions:** Ligands split the 5 degenerate d-orbitals into two energy levels (`ΔE_oct`). Electrons absorb visible photons (`ΔE = hν`) to jump from lower to higher d-orbitals (**d–d transition**); the **complementary colour** is transmitted. (`d⁰` and `d¹⁰` ions are colourless!)
  3. **Catalytic activity:** Ability to change oxidation states (homogeneous, e.g. `Fe²⁺/Fe³⁺`) and adsorb reactants onto empty/partially filled d-orbitals (heterogeneous, e.g. `Fe`, `V2O5`, `Ni`).
  4. **Paramagnetism & Complex formation:** Unpaired `3d` electrons create magnetic moments; small, highly charged cations accept lone pairs from ligands.

Watch out
`Cu⁺` (`3d¹⁰`, e.g. `Cu2O`, `CuI`) is colourless, whereas `Cu²⁺` (`3d⁹`) is blue in aqueous solution because `3d⁹` has an incomplete d-subshell allowing d–d transitions!

Worked example
Problem: Explain why aqueous `[Ti(H2O)6]³⁺` is purple whereas aqueous `TiO2` (`Ti⁴⁺`) and `ZnSO4` (`Zn²⁺`) are colourless/white.
Solution:
`Ti³⁺` (`[Ar] 3d¹`) has one unpaired 3d electron that absorbs green-yellow visible light (~500 nm) to undergo a d–d transition, appearing purple. `Ti⁴⁺` (`3d⁰`) has no d-electrons and `Zn²⁺` (`3d¹⁰`) has a full d-subshell with no empty d-orbital to promote into, so neither undergoes d–d transitions.

Checkpoint
Q: Which ion is BOTH paramagnetic AND coloured in aqueous solution?
A) `Sc³⁺`
B) `Zn²⁺`
C) `Cu⁺`
D) `Fe³⁺`
Answer: D
Explain: `Fe³⁺` is `[Ar] 3d⁵` (5 unpaired electrons → strongly paramagnetic, incomplete d-subshell → coloured). `Sc³⁺` (`3d⁰`) and `Zn²⁺`/`Cu⁺` (`3d¹⁰`) have no unpaired d-electrons.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-5', 'al-nie-2017-chemistry-1-6', '6.5 d block compounds: oxides and oxoanions', 'Relate d-block oxidation states to acid-base/redox behaviour of Cr, Mn, Fe, Cu oxides and MnO4⁻/Cr2O7²⁻ reactions.', 'Core concept
As oxidation state increases in d-block oxides (`+2 → +3 → +6/+7`), bonding shifts from **ionic & basic** (`MnO`, `CrO`) through **amphoteric** (`Cr2O3`) to **covalent & acidic** (`CrO3`, `Mn2O7`):
• **Chromium (`Cr`):**
  - `Cr³⁺(aq)` (violet/green): amphoteric `Cr(OH)3` precipitates with `OH⁻`/`NH3`, redissolving in excess `NaOH` to green `[Cr(OH)4]⁻`.
  - **Chromate(VI) / Dichromate(VI) equilibrium:**
    `2CrO4²⁻ (yellow) + 2H⁺ ⇌ Cr2O7²⁻ (orange) + H2O` (NOT redox — `Cr` stays `+6`!).
  - Acidified `Cr2O7²⁻` oxidizes `Fe²⁺`, `I⁻`, `SO2`, 1°/2° alcohols, turning orange → green `Cr³⁺`.
• **Manganese (`Mn`):**
  - `MnO4⁻` (purple, `+7`) is a powerful oxidant:
    - Acidic (`H2SO4`): `MnO4⁻ + 8H⁺ + 5e⁻ → Mn²⁺ (pale pink/colourless) + 4H2O`.
    - Neutral/alkaline: reduces to dark brown `MnO2(s)` (`+4`).
• **Iron (`Fe²⁺` vs `Fe³⁺`) & Copper (`Cu²⁺`):**
  - `Fe²⁺(aq)` (pale green) + `NaOH` → green `Fe(OH)2` (oxidizes to brown `Fe(OH)3` in air).
  - `Fe³⁺(aq)` (yellow-brown) + `SCN⁻` → deep blood-red `[Fe(SCN)(H2O)5]²⁺`.
  - `Cu²⁺(aq)` (blue) + `I⁻` → white `CuI(s)` + brown `I2`!

Exam tip
Never use `HCl` to acidify `KMnO4` titrations because `MnO4⁻` oxidizes `Cl⁻` to `Cl2(g)`! Always use dilute `H2SO4`.

Worked example
Problem: Predict the colour change when excess `NaOH(aq)` is added to orange `K2Cr2O7(aq)`, and state whether this is a redox reaction.
Solution:
Adding `OH⁻` removes `H⁺`, shifting `2CrO4²⁻ + 2H⁺ ⇌ Cr2O7²⁻ + H2O` to the left: the solution turns from **orange to yellow**. It is an acid–base equilibrium (not redox; Cr remains `+6`).

Checkpoint
Q: What is observed when excess `KI(aq)` is added to aqueous `CuSO4`?
A) Deep blue solution forms
B) White precipitate of `CuI` in a brown `I2` solution
C) Brick-red `Cu2O` precipitate forms
D) No reaction occurs
Answer: B
Explain: `2Cu²⁺ + 4I⁻ → 2CuI(s) (white) + I2(aq) (brown)` — `Cu²⁺` oxidizes `I⁻` to `I2` and precipitates as insoluble `Cu(I)` iodide.', 12, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-6-6', 'al-nie-2017-chemistry-1-6', '6.6 d block complex compounds', 'Name complexes by IUPAC rules, identify monodentate/bidentate/EDTA ligands, geometry, ligand exchange and stereoisomerism.', 'Core concept
A **complex ion** consists of a central metal ion bonded via **coordinate (dative) covalent bonds** to surrounding **ligands** (Lewis bases donating lone pairs):
• **Coordination number (CN):** Total number of coordinate bonds to the central metal (typically 6 = octahedral, 4 = tetrahedral or square planar, 2 = linear `[Ag(NH3)2]⁺`).
• **Ligand types:**
  - **Monodentate (1 donor):** `H2O`, `NH3`, `Cl⁻`, `CN⁻`, `OH⁻`, `SCN⁻`.
  - **Bidentate (2 donors):** `en` (`H2NCH2CH2NH2`), `C2O4²⁻` (ethanedioate).
  - **Hexadentate (6 donors):** `EDTA⁴⁻`.
• **Chelate effect:** Multidentate ligands replace monodentate ligands (`[M(H2O)6]²⁺ + 3en → [M(en)3]²⁺ + 6H2O`) because increasing the number of free particles (`4 → 7`) gives a large positive **`ΔS > 0`** (`ΔG < 0`).
• **Isomerism in complexes:**
  - **Cis–trans (geometric):** Square planar `[Pt(NH3)2Cl2]` (cisplatin is anti-cancer active; transplatin is inactive) and octahedral `[MA4B2]`.
  - **Optical:** Non-superimposable mirror images in octahedral chelates like `[Co(en)3]³⁺` or `cis-[Cr(C2O4)2(H2O)2]⁻`.
• **Ligand exchange:** `[Cu(H2O)6]²⁺` (pale blue) + `4NH3` → `[Cu(NH3)4(H2O)2]²⁺` (deep royal blue); + excess conc. `HCl` → `[CuCl4]²⁻` (yellow-green, tetrahedral).

Watch out
When writing IUPAC names: list ligands **alphabetically** (ignoring `di-, tri-, bis-`), end anionic ligands in `-o` (`chloro/chlorido`, `cyano/cyanido`, `hydroxo`, `aqua`, `ammine`), and add `-ate` to the metal if the complex is an **anion** (e.g. `K3[Fe(CN)6]` = potassium hexacyanoferrate(III)).

Worked example
Problem: Give the IUPAC name, coordination number, geometry, and oxidation state of the metal in (a) `[Cr(NH3)4Cl2]Cl` and (b) `Na2[PtCl4]`.
Solution:
(a) `Cl⁻` outside is counterion → complex is `+1`. With two `Cl⁻` (`−2`) and four `NH3` (`0`), `Cr = +3`. CN = `6` (octahedral). Name: **tetraamminedichlorochromium(III) chloride**.
(b) Complex is `[PtCl4]²⁻` → `Pt = +2`, CN = `4` (`Pt²⁺` `d⁸` → square planar). Name: **sodium tetrachloroplatinate(II)**.

Checkpoint
Q: Why does `[Ni(H2O)6]²⁺` react almost completely with `EDTA⁴⁻` to form `[Ni(EDTA)]²⁻ + 6H2O`?
A) `EDTA⁴⁻` is a smaller ligand than `H2O`
B) Replacing 6 `H2O` molecules with 1 `EDTA⁴⁻` increases the number of free particles in solution (`ΔS > 0`, chelate effect)
C) `Ni²⁺` changes oxidation state to `Ni⁴⁺`
D) `EDTA⁴⁻` lowers the coordination number to 2
Answer: B
Explain: Going from 2 reactant particles to 7 product particles creates a large positive entropy change (`ΔS >> 0`), making `ΔG = ΔH − TΔS` strongly negative.', 13, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-1', 'al-nie-2017-chemistry-1-7', '7.1 Organic chemistry as a field', 'Explain carbon''s catenation, tetravalence, sp³/sp²/sp hybridization, bond angles and curly-arrow reaction types.', 'Core concept
Carbon forms millions of organic compounds because of two key properties:
1. **Tetravalence** (4 valence electrons → 4 strong covalent bonds) and small atomic size (strong C–C `347 kJ mol⁻¹` and `pπ–pπ` multiple bonds).
2. **Catenation:** Ability to bond stably to itself into chains, branched skeletons, and rings.

Hybridization & bond geometry
• **`sp³` (4 σ bonds):** Tetrahedral, `109.5°` (alkanes, e.g. `CH4`).
• **`sp²` (3 σ + 1 π bond):** Trigonal planar, `120°` (alkenes, carbonyls, benzene).
• **`sp` (2 σ + 2 π bonds):** Linear, `180°` (alkynes, nitriles `–C≡N`).

Bond cleavage & reagents
• **Homolytic fission:** Equal splitting (one electron each, half-headed fishhook arrows) → **free radicals** (promoted by UV/heat/peroxides).
• **Heterolytic fission:** Unequal splitting (both electrons go to one atom, full curly arrow) → **carbocations (`R⁺`)** and **carbanions (`R:⁻`)**.
• **Electrophile:** Electron-pair acceptor (`H⁺`, `NO2⁺`, `Br⁺`, `AlCl3`).
• **Nucleophile:** Electron-pair donor (`OH⁻`, `CN⁻`, `NH3`, `H2O`, alkene `π` bond).

Exam tip
A curly arrow ALWAYS starts at an **electron source** (lone pair or covalent bond) and points to the **electron sink** (electrophilic atom or new bond site) — never the reverse!

Worked example
Problem: Count the total number of σ bonds, π bonds, and the hybridization of each carbon in `CH2=CH–C≡N` (propenenitrile).
Solution:
• `C1 (CH2=)`: `sp²` (3 σ: two C–H, one C–C).
• `C2 (=CH–)`: `sp²` (3 σ: C–C, C–H, C–C).
• `C3 (–C≡N)`: `sp` (2 σ: C–C, C–N).
Total `σ` bonds = `3 (C–H) + 2 (C–C) + 1 (C–N) = 6 σ` bonds. Total `π` bonds = `1 (C=C) + 2 (C≡N) = 3 π` bonds.

Checkpoint
Q: Which statement correctly describes heterolytic fission of a `C–Br` bond in `CH3–Br`?
A) Each atom takes one bonding electron, forming `CH3·` and `Br·`
B) Both bonding electrons move to the more electronegative Br atom, forming `CH3⁺` and `Br⁻`
C) Both bonding electrons stay on carbon, forming `CH3⁻` and `Br⁺`
D) It requires UV light at room temperature
Answer: B
Explain: Because Br is more electronegative than C, heterolytic cleavage puts both shared electrons onto Br to yield a carbocation (`CH3⁺`) and bromide ion (`Br⁻`).', 10, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-2', 'al-nie-2017-chemistry-1-7', '7.2 Functional groups', 'Identify functional groups, homologous series trends and intermolecular forces across major organic families.', 'Core concept
A **functional group** is the reactive atom or bond arrangement that determines a molecule''s characteristic chemical reactions, while a **homologous series** shares the same functional group, general formula, and increments by `–CH2–` (`14 g mol⁻¹`):
• **Hydrocarbons:** Alkane (`C–C`), Alkene (`C=C`), Alkyne (`C≡C`), Arene (aromatic ring).
• **Halogen / Nitrogen:** Haloalkane (`R–X`), Amine (`R–NH2`), Nitrile (`R–C≡N`), Nitro (`–NO2`).
• **Oxygen-containing:** Alcohol (`–OH`), Phenol (`Ar–OH`), Ether (`R–O–R''`), Aldehyde (`–CHO`), Ketone (`–CO–`), Carboxylic acid (`–COOH`), Ester (`–COOR''`), Acyl chloride (`–COCl`), Acid anhydride (`–CO–O–CO–`), Amide (`–CONH2`).

Physical property trends
• Boiling point increases with chain length (stronger London forces) and with stronger polarity / H-bonding (`RCOOH > ROH > RCHO/RCOR'' > R–X > alkane` at comparable molar mass).
• Water solubility increases when the functional group can form H-bonds with water (`–OH`, `–COOH`, `–NH2`) and decreases as the hydrophobic hydrocarbon chain lengthens.

Watch out
Don''t confuse an **alcohol** (`–OH` on `sp³` carbon) with **phenol** (`–OH` directly attached to a benzene ring) or a **carboxylic acid** (`–COOH`) — their acidities and reactions differ dramatically!

Worked example
Problem: Arrange `CH3CH2CH2CH3` (`M=58`), `CH3CH2CHO` (`M=58`), and `CH3CH2CH2OH` (`M=60`) in order of increasing boiling point, explaining why.
Solution:
`Butane (−0.5 °C) < Propanal (49 °C) < Propan-1-ol (97 °C)`.
All have similar molar mass (similar dispersion forces). Butane is non-polar; propanal is polar (`C=O` dipole–dipole); propan-1-ol forms strong intermolecular O–H···O hydrogen bonds.

Checkpoint
Q: Which functional group is present in `CH3COOCH2CH3`?
A) Ketone
B) Carboxylic acid
C) Ester
D) Ether
Answer: C
Explain: `R–COO–R''` is the ester functional group (ethyl ethanoate).', 10, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-3', 'al-nie-2017-chemistry-1-7', '7.3 Naming aliphatic compounds', 'Apply IUPAC nomenclature rules: principal group suffix, longest chain, lowest locants, alphabetical prefixes and E/Z.', 'Core concept
Systematic **IUPAC naming** follows a strict 4-step algorithm:
1. **Identify the principal functional group** (gets the suffix and lowest possible locant!).
   Priority order: `–COOH > –COOR > –COCl > –CONH2 > –CN > –CHO > –CO– > –OH > –NH2 > C=C / C≡C > –X / –NO2 / –R`.
2. **Find the longest continuous carbon chain** containing the principal functional group (and multiple bonds).
3. **Number the chain** from the end giving the **lowest locant** to the principal functional group (or first point of difference for substituents).
4. **Assemble prefixes alphabetically** (`bromo`, `chloro`, `ethyl`, `fluoro`, `hydroxy`, `methyl`, `oxo` — ignore `di-, tri-, tetra-` when alphabetizing!).

Exam tip
When `–CHO`, `–COOH`, or `–CN` is the principal group, its carbon is **always C-1** (do not write `1-oic acid` or `1-al`), whereas ketone `–CO–` or alcohol `–OH` requires a locant (e.g. `propan-2-ol`, `butan-2-one`).

Worked example
Problem: Give the systematic IUPAC name of `CH3–CH(OH)–CH(CH3)–COOH`.
Solution:
1. Principal group: `–COOH` (`oic acid`, C-1).
2. Longest chain containing `–COOH`: 4 carbons → `butanoic acid`.
3. Numbering from `–COOH`: C-2 has `–CH3` (`methyl`); C-3 has `–OH` (`hydroxy` prefix since `–COOH` takes priority).
4. Alphabetical prefixes (`h` before `m`): **3-hydroxy-2-methylbutanoic acid**.

Worked example
Problem: Write the structural formula of `4-bromo-2-methylpent-2-ene`.
Solution:
Parent: 5-carbon chain with `C=C` between C-2 and C-3: `CH3–C(CH3)=CH–CH(Br)–CH3`.

Checkpoint
Q: What is the correct IUPAC name for `CH3–CO–CH2–CH(Cl)–CH3`?
A) 2-chloro-4-oxopentane
B) 4-chloropentan-2-one
C) 2-chloropentan-4-one
D) 4-chloro-2-pentanal
Answer: B
Explain: The ketone (`–CO–`) is the principal functional group, so numbering starts from the left to give C-2 (`pentan-2-one`), placing `–Cl` at C-4: `4-chloropentan-2-one`.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-7-4', 'al-nie-2017-chemistry-1-7', '7.4 Isomerism', 'Classify structural isomers (chain, positional, functional) and stereoisomers (cis/trans, E/Z, optical enantiomers).', 'Core concept
Isomers share the same molecular formula but differ in connectivity or 3D spatial arrangement:
1. **Structural (constitutional) isomers:** Differ in atom connectivity:
   - **Chain:** different carbon skeleton (e.g. `butane` vs `2-methylpropane`).
   - **Positional:** same functional group at different positions (e.g. `propan-1-ol` vs `propan-2-ol`).
   - **Functional group:** different functional groups (e.g. `ethanol` vs `methoxymethane`; `propanal` vs `propanone`).
2. **Stereoisomers:** Same connectivity, different 3D arrangement:
   - **Geometric (`cis/trans` or `E/Z`):** Restricted rotation about `C=C` (or ring) where **each** doubly bonded carbon carries two different groups. (`E` = high-priority Cahn–Ingold–Prelog groups on opposite sides; `Z` = same side.)
   - **Optical isomers (enantiomers):** Non-superimposable mirror images caused by a **chiral centre** (tetrahedral carbon attached to 4 different groups). Pure enantiomers rotate plane-polarized light equally in opposite directions; a 50:50 mixture is a **racemic mixture** (optically inactive).

Watch out
Having a chiral centre does not always guarantee optical activity if the molecule has an internal plane of symmetry (**meso compound**, e.g. meso-tartaric acid)!

Worked example
Problem: Determine whether `CH3–CH=CH–CH(OH)–CH3` shows geometric isomerism, optical isomerism, or both, and state the total number of stereoisomers.
Solution:
1. Double bond `C2=C3`: C2 has `(H, CH3)` and C3 has `(H, CH(OH)CH3)` — two different groups on each carbon → **cis/trans (`E/Z`) isomerism**.
2. C4 carries four different groups (`–H`, `–OH`, `–CH3`, `–CH=CHCH3`) → **chiral centre (optical isomerism)**.
3. Total stereoisomers = `2 (E/Z) × 2 (R/S) = 4` stereoisomers.

Checkpoint
Q: Which molecule exhibits BOTH cis–trans (geometric) isomerism AND optical isomerism?
A) `CH2=CH–CH(OH)–CH3`
B) `CH3–CH=CH–CH(Cl)–CH3`
C) `CH3–CH=C(CH3)2`
D) `CH3–CH2–CH(Cl)–CH3`
Answer: B
Explain: In `CH3–CH=CH–CH(Cl)–CH3`, each `C=C` carbon has two distinct groups (allowing cis/trans), AND `C4` has four different groups (`H, Cl, CH3, –CH=CHCH3`), making it chiral.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Ethyne contains an sp-hybridized C≡C triple bond (180° bond angle, bond length ≈ 120 pm), shorter and stronger than C=C (134 pm) or C–C (154 pm).

Worked example
Problem: Draw and name the two geometric isomers of 1,2-dibromoethene, and explain why 1,1-dibromoethene has no geometric isomer.
Solution:
In `CHBr=CHBr`, each `sp²` carbon carries two different groups (`–H` and `–Br`), and restricted `π` rotation gives *cis*-1,2-dibromoethene (`Z`, same side) and *trans*-1,2-dibromoethene (`E`, opposite sides). In `CBr2=CH2`, both carbons carry two identical groups (`Br, Br` and `H, H`), so swapping them produces the identical molecule.

Checkpoint
Q: How many σ and π bonds are present in a molecule of propyne (`CH3–C≡CH`)?
A) 4 σ and 2 π
B) 6 σ and 2 π
C) 5 σ and 3 π
D) 6 σ and 1 π
Answer: B
Explain: Count every single bond (3 C–H on CH3, 1 C–C, 1 C–C≡, 1 ≡C–H) = 6 σ bonds, plus 2 perpendicular π bonds in the triple bond.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Both alkynes decolourize Br2/CCl4 and KMnO4, and both hydrogenate. Only a terminal alkyne (but-1-yne) has an acidic ≡C–H proton that forms a white silver acetylide precipitate with [Ag(NH3)2]+.

Worked example
Problem: Write the three stages (initiation, propagation, termination) of the free-radical monochlorination of methane under UV light.
Solution:
Initiation: `Cl2 --(UV)--> 2Cl·` (homolytic fission).
Propagation: `Cl· + CH4 → HCl + CH3·`; then `CH3· + Cl2 → CH3Cl + Cl·`.
Termination: `Cl· + Cl· → Cl2`, `CH3· + Cl· → CH3Cl`, or `CH3· + CH3· → C2H6` (trace ethane proves radical mechanism!).

Checkpoint
Q: Which reagent converts but-2-yne selectively into *cis*-but-2-ene?
A) H2 / Ni at 150 °C
B) H2 / Lindlar catalyst (Pd/CaCO3 poisoned with Pb(OAc)2)
C) Na in liquid NH3
D) Br2 in CCl4
Answer: B
Explain: Lindlar''s poisoned Pd catalyst performs *syn*-addition of H2 to an alkyne and stops at the *cis*-alkene.', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Retaining the closed loop of 6 delocalized π electrons preserves ~152 kJ mol⁻¹ of resonance stabilization; addition destroys aromaticity.

Worked example
Problem: Compare the C–C bond lengths in ethane (`154 pm`), ethene (`134 pm`), and benzene (`139 pm`) and explain why benzene''s bonds are all equal.
Solution:
In benzene, each `sp²` carbon''s unhybridized `2p_z` orbital overlaps equally with BOTH neighbours around the ring, giving a delocalized 6-π-electron ring with bond order `1.5` — intermediate between a single bond (`154 pm`) and a double bond (`134 pm`).

Checkpoint
Q: What is the hybridization and C–C–C bond angle of every carbon atom in benzene (`C6H6`)?
A) sp³, 109.5°
B) sp², 120°
C) sp, 180°
D) Alternating sp² and sp³
Answer: B
Explain: Every carbon in benzene is `sp²` hybridized with 3 trigonal planar σ bonds (`120°`) and one `2p_z` orbital in the delocalized π cloud.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Hot KMnO4 cleaves the alkyl side chain at the benzylic carbon (provided at least one benzylic C–H bond exists), yielding benzoate salt, which acidifies to benzoic acid (C6H5COOH).

Worked example
Problem: Explain why Friedel–Crafts alkylation of benzene with 1-chloropropane (`CH3CH2CH2Cl / AlCl3`) gives mainly isopropylbenzene (cumene) rather than propylbenzene.
Solution:
The initially formed primary propyl carbocation (`CH3CH2CH2⁺`) rapidly undergoes a 1,2-hydride shift to the more stable secondary carbocation (`CH3–CH⁺–CH3`), which then attacks the benzene ring.

Checkpoint
Q: Which electrophile attacks the benzene ring during nitration using conc. HNO3 and conc. H2SO4?
A) NO2⁻
B) NO2⁺ (nitronium ion)
C) NO⁺
D) HNO3⁺
Answer: B
Explain: H2SO4 protonates HNO3 and dehydrates it to generate the linear nitronium electrophile `O=N⁺=O` (`NO2⁺`).', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Halogens like –Cl withdraw electrons inductively (−I, making the ring less reactive than benzene) but donate lone-pair electron density by resonance (+M) during ortho/para attack.

Worked example
Problem: Predict the major product(s) when methylbenzene (toluene) is nitrated with conc. HNO3/H2SO4 at 30 °C, and explain why it reacts faster than benzene.
Solution:
Major products: 2-nitromethylbenzene and 4-nitromethylbenzene (ortho/para). The `–CH3` group releases electron density inductively (`+I`) and by hyperconjugation, activating the ring and stabilizing the arenium ion intermediate at ortho/para positions.

Checkpoint
Q: To synthesize 4-bromonitrobenzene cleanly from benzene, what is the correct reaction order?
A) Nitrate first, then brominate
B) Brominate first (`Br2/FeBr3`), then nitrate (`HNO3/H2SO4`)
C) React benzene with `Br2` and `HNO3` simultaneously
D) Perform Friedel–Crafts alkylation first
Answer: B
Explain: `–Br` is ortho/para-directing, guiding incoming `–NO2` mainly to position 4 (and 2). Nitrating first puts meta-directing `–NO2` on the ring, giving 3-bromonitrobenzene.', 12, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Grignard addition to a ketone (CH3COCH3) forms a tertiary alkoxide with the ethyl group attached to the carbonyl carbon, giving 2-methylbutan-2-ol upon acid workup.

Worked example
Problem: Why must all glassware and diethyl ether be strictly dry when preparing and using a Grignard reagent (`RMgX`)?
Solution:
In `R^(δ−)–Mg^(δ+)X`, carbon acts as a very strong base. Traces of water (or alcohols/acids) immediately protonate the carbanion-like `R` group (`RMgX + H2O → R–H + Mg(OH)X`), destroying the Grignard reagent.

Checkpoint
Q: Heating 1-bromobutane with hot ethanolic `KOH` gives primarily:
A) Butan-1-ol
B) But-1-ene (elimination)
C) Butane
D) 1-ethoxybutane
Answer: B
Explain: Hot ethanolic `KOH` favours `E2` elimination of `HBr` to yield an alkene (`CH3CH2CH=CH2`), whereas warm aqueous `NaOH` favours nucleophilic substitution to alcohol.', 13, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: 2-bromo-2-methylpropane is a tertiary haloalkane forming a stable tertiary carbocation in the rate-determining step (SN1), so the rate depends only on [(CH3)3CBr].

Worked example
Problem: Why does the rate of `SN1` hydrolysis of `(CH3)3CBr` stay unchanged when `[OH⁻]` is doubled, whereas `SN2` hydrolysis of `CH3CH2Br` doubles in rate?
Solution:
In `SN1`, the slow rate-determining step is unimolecular ionization `(CH3)3C–Br → (CH3)3C⁺ + Br⁻`; `OH⁻` enters only in the fast second step. In `SN2`, both `CH3CH2Br` and `OH⁻` collide in the single concerted transition state (`Rate = k[CH3CH2Br][OH⁻]`).

Checkpoint
Q: Rank the rates of `SN2` reaction with `CN⁻` from FASTEST to SLOWEST:
A) `(CH3)3CBr > (CH3)2CHBr > CH3CH2Br > CH3Br`
B) `CH3Br > CH3CH2Br > (CH3)2CHBr > (CH3)3CBr`
C) `(CH3)2CHBr > CH3Br > CH3CH2Br > (CH3)3CBr`
D) All react at the exact same rate
Answer: B
Explain: `SN2` requires backside nucleophilic attack; less steric hindrance around the carbon (`CH3Br > 1° > 2° >> 3°`) gives a faster `SN2` rate.', 13, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Ethanol (CH3CH2OH) is the only primary alcohol containing the CH3CH(OH)– motif, so it gives yellow CHI3 and oxidizes to ethanoic acid.

Worked example
Problem: Write balanced equations for the dehydration of butan-2-ol with hot conc. `H2SO4`, identifying the major alkene product.
Solution:
`CH3CH(OH)CH2CH3 --(conc. H2SO4, 170 °C)--> CH3CH=CHCH3` (but-2-ene, major by Zaitsev''s rule — more substituted alkene) + `CH2=CHCH2CH3` (but-1-ene, minor) + `H2O`.

Checkpoint
Q: Heating a tertiary alcohol such as 2-methylpropan-2-ol with acidified `K2Cr2O7` results in:
A) Aldehyde formation and orange → green colour change
B) Ketone formation
C) No oxidation (solution stays orange)
D) Carboxylic acid formation
Answer: C
Explain: Tertiary alcohols have no hydrogen atom on the carbinol carbon (`C–OH`), so mild/moderate oxidants like acidified `Cr2O7²⁻` cannot oxidize them.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Phenol is weaker than H2CO3, so it cannot displace CO2 from NaHCO3(aq), whereas benzoic acid (pK_a 4.2) readily liberates CO2.

Worked example
Problem: Write equations for the reaction of phenol with (a) sodium metal, (b) aqueous `NaOH`, and (c) ethanoyl chloride (`CH3COCl`).
Solution:
(a) `2C6H5OH + 2Na → 2C6H5O⁻Na⁺ + H2(g)`
(b) `C6H5OH + NaOH(aq) → C6H5O⁻Na⁺(aq) + H2O`
(c) `C6H5OH + CH3COCl → CH3COOC6H5` (phenyl ethanoate) `+ HCl(g)`.

Checkpoint
Q: Arrange water (`H2O`), ethanol (`C2H5OH`), phenol (`C6H5OH`), and ethanoic acid (`CH3COOH`) in order of INCREASING acidity:
A) `C2H5OH < H2O < C6H5OH < CH3COOH`
B) `H2O < C2H5OH < C6H5OH < CH3COOH`
C) `C6H5OH < C2H5OH < H2O < CH3COOH`
D) `C2H5OH < C6H5OH < H2O < CH3COOH`
Answer: A
Explain: `+I` ethyl destabilizes `EtO⁻` (weaker acid than water); phenoxide delocalizes charge into the ring (`pK_a ~ 10`); carboxylate delocalizes negative charge equally onto two O atoms (`pK_a 4.74`).', 11, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Strong +M activation by –OH allows rapid trisubstitution at both ortho and the para positions without a catalyst.

Worked example
Problem: How can 2-nitrophenol and 4-nitrophenol (formed by nitrating phenol with dilute `HNO3`) be separated cleanly?
Solution:
Use **steam distillation**: 2-nitrophenol forms intramolecular H-bonds, making it volatile with low intermolecular attraction, so it distils over with steam. 4-Nitrophenol forms strong intermolecular H-bonds and remains non-volatile in the flask.

Checkpoint
Q: Adding benzenediazonium chloride (`C6H5N2⁺Cl⁻`) to an ice-cold alkaline solution of phenol produces:
A) Phenolphthalein
B) 4-hydroxyazobenzene (an orange-red azo dye)
C) 2,4,6-tribromophenol
D) Phenyl benzoate
Answer: B
Explain: Phenoxide (`C6H5O⁻`) is strongly activated at the para position and undergoes electrophilic diazo coupling at 0–5 °C to give the conjugated `–N=N–` azo dye.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Propanal (an aliphatic aldehyde) reduces Cu²⁺ in Fehling''s solution to a brick-red Cu2O precipitate, whereas propanone (a ketone) and aromatic aldehydes like benzaldehyde do not react.

Worked example
Problem: Outline the nucleophilic addition mechanism of `HCN` (trace `CN⁻` catalyst) to propanal (`CH3CH2CHO`), and explain why the product is optically inactive.
Solution:
1. `CN⁻` attacks the planar `sp²` carbonyl carbon from either top or bottom face with equal probability → `CH3CH2CH(O⁻)CN`.
2. Protonation by `HCN`/`H2O` yields `CH3CH2CH(OH)CN` (2-hydroxybutanenitrile).
Because attack occurs equally from both faces of the planar carbonyl, a 50:50 racemic mixture of `(R)` and `(S)` enantiomers forms (optically inactive).

Checkpoint
Q: Which reagent gives a positive silver-mirror test with propanal (`CH3CH2CHO`)?
A) 2,4-DNP
B) Tollens'' reagent (`[Ag(NH3)2]⁺ / OH⁻`, warm)
C) `NaBH4` in methanol
D) `I2 / NaOH(aq)`
Answer: B
Explain: Tollens'' reagent oxidizes aldehydes to carboxylate salts while reducing `Ag⁺` to metallic silver (`Ag(s)` mirror); ketones do not react.', 14, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Carboxylic acids require the strong reducing agent LiAlH4 (with anhydrous ether, then aqueous acid workup) to reduce –COOH to –CH2OH.

Worked example
Problem: Why does ethanoic acid have a relative molecular mass of `120` (instead of `60`) when measured in the vapour phase or in non-polar benzene?
Solution:
In the vapour phase and in non-polar solvents, two `CH3COOH` molecules pair up via two strong intermolecular `O–H···O=C` hydrogen bonds to form a stable cyclic dimer `(CH3COOH)2` of molar mass `120 g mol⁻¹`.

Checkpoint
Q: Which acid is the STRONGEST in aqueous solution?
A) `CH3COOH`
B) `ClCH2COOH`
C) `Cl2CHCOOH`
D) `Cl3CCOOH`
Answer: D
Explain: Three strongly electronegative `–Cl` atoms exert a powerful `−I` inductive pull, dispersing negative charge in `Cl3CCOO⁻` most effectively.', 12, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: In RCOCl, Cl⁻ is a weak base/excellent leaving group and –I withdrawal makes the carbonyl carbon strongly δ+, whereas –OEt donates π density (+M) and EtO⁻ is a poorer leaving group.

Worked example
Problem: Compare the products of hydrolysing ethyl propanoate (`CH3CH2COOCH2CH3`) with (a) dilute `H2SO4` under reflux, and (b) `NaOH(aq)` under reflux.
Solution:
(a) Acid hydrolysis (reversible): `CH3CH2COOH + CH3CH2OH`.
(b) Alkaline hydrolysis (irreversible): `CH3CH2COO⁻Na⁺ + CH3CH2OH` (acidifying afterwards liberates `CH3CH2COOH`).

Checkpoint
Q: Which carboxylic acid derivative is the LEAST reactive toward nucleophilic acyl substitution (hydrolysis)?
A) Ethanoyl chloride (`CH3COCl`)
B) Ethanoic anhydride (`(CH3CO)2O`)
C) Ethyl ethanoate (`CH3COOC2H5`)
D) Ethanamide (`CH3CONH2`)
Answer: D
Explain: Strong `+M` lone-pair donation from nitrogen into `C=O` lowers carbonyl electrophilicity and `NH2⁻` is a very poor leaving group.', 13, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Hofmann bromamide degradation removes the carbonyl carbon as carbonate, shortening the chain by one carbon (C3 amide → C2 amine). LiAlH4 would give propylamine.

Worked example
Problem: Write equations to distinguish ethylamine (`CH3CH2NH2`) from aniline (`C6H5NH2`) using nitrous acid (`NaNO2 + HCl`) at `0–5 °C`.
Solution:
• `CH3CH2NH2 + HNO2 → CH3CH2OH + N2(g) + H2O` (brisk colourless `N2` effervescence immediately at `0–5 °C`).
• `C6H5NH2 + NaNO2 + 2HCl --(0–5 °C)--> C6H5N2⁺Cl⁻ + NaCl + 2H2O` (no gas evolved at `0–5 °C`; forms clear diazonium solution that couples with alkaline 2-naphthol/phenol to give an orange-red dye).

Checkpoint
Q: Reducing propanenitrile (`CH3CH2CN`) with `LiAlH4` in dry ether followed by water yields:
A) Ethylamine
B) Propylamine (`CH3CH2CH2NH2`)
C) Propanamide
D) Propanoic acid
Answer: B
Explain: `LiAlH4` reduces `–C≡N` to `–CH2NH2`, retaining all 3 carbons to form propylamine.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Delocalization of the nitrogen lone pair over the aromatic ring reduces electron density on N and is lost upon protonation, making aniline a much weaker base.

Worked example
Problem: Explain why 4-nitroaniline is an even weaker base than aniline, whereas 4-methoxyaniline is stronger than aniline.
Solution:
In 4-nitroaniline, the strongly electron-withdrawing `–NO2` group (`−M, −I`) pulls even more electron density out of the `–NH2` lone pair, making protonation less favourable. In 4-methoxyaniline, `–OCH3` donates electron density by resonance (`+M`), increasing electron density on nitrogen.

Checkpoint
Q: Which order correctly ranks aqueous basicity from STRONGEST to WEAKEST?
A) `(CH3)2NH > CH3NH2 > NH3 > C6H5NH2`
B) `C6H5NH2 > NH3 > CH3NH2 > (CH3)2NH`
C) `NH3 > CH3NH2 > (CH3)2NH > C6H5NH2`
D) `(CH3)2NH > C6H5NH2 > CH3NH2 > NH3`
Answer: A
Explain: Alkyl `+I` groups and solvation make `(CH3)2NH > CH3NH2 > NH3`, while ring delocalization makes aniline (`C6H5NH2`) far weaker.', 11, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Arenediazonium ions hydrolyse on warming above 5–10 °C: C6H5N2⁺ + H2O → C6H5OH + N2(g) + H⁺.

Worked example
Problem: Propose a multi-step synthesis of 3-chlorophenol starting from benzene (notice `–Cl` and `–OH` are meta to each other!).
Solution:
1. Nitrate benzene (`HNO3/H2SO4`) → nitrobenzene (`–NO2` is meta-directing).
2. Chlorinate (`Cl2/FeCl3`) → 3-chloronitrobenzene.
3. Reduce (`Sn/HCl`, then `NaOH`) → 3-chloroaniline.
4. Diazotize (`NaNO2/HCl, 0–5 °C`) → 3-chlorobenzenediazonium chloride; warm with `H2O` → **3-chlorophenol**.

Checkpoint
Q: Which reagent converts benzenediazonium chloride directly back to benzene?
A) `CuCN / KCN`
B) `H3PO2` (phosphinic acid) or ethanol
C) `KI(aq)`
D) Alkaline phenol
Answer: B
Explain: Hypophosphorous acid (`H3PO2`) reduces `ArN2⁺` to `Ar–H` with evolution of `N2(g)`.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: -(1/3)d[H2]/dt = +(1/2)d[NH3]/dt = 0.20, so -d[H2]/dt = 3 × 0.20 = 0.60 mol dm⁻³ s⁻¹.

Worked example
Problem: In `CaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g)`, sketch/describe how the total mass of the flask changes with time and how initial rate is found.
Solution:
As `CO2(g)` escapes, mass drops rapidly at first (`t = 0`, steepest negative tangent = **initial rate**), then slows as `[HCl]` decreases, and finally levels off horizontally when the limiting reactant is consumed.

Checkpoint
Q: Which method is BEST for continuously monitoring the rate of `Br2(aq) + HCOOH(aq) → 2Br⁻(aq) + 2H⁺(aq) + CO2(g)` without disturbing the reaction?
A) Titrating with NaOH every minute
B) Colourimetry (measuring absorbance of brown `Br2` over time)
C) Weighing the precipitate formed
D) Measuring density
Answer: B
Explain: `Br2(aq)` is reddish-brown while all products are colourless; a colourimeter tracks `[Br2]` continuously in real time.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: A catalyst does not alter molecular energies or temperature; it provides an alternative pathway with lower activation energy E_a, moving the vertical E_a line left so a larger fraction of collisions succeed.

Worked example
Problem: Using the Arrhenius equation `k = A e^(−E_a/RT)`, explain how `E_a` is determined graphically from rate constants measured at several temperatures.
Solution:
Take natural logs: `ln k = ln A − (E_a / R)(1 / T)`. Plotting `ln k` (y-axis) against `1 / T` (x-axis, Kelvin) gives a straight line with gradient `m = −E_a / R`, so `E_a = −m × R` (`J mol⁻¹`).

Checkpoint
Q: Raising temperature from `300 K` to `310 K` roughly doubles the rate of many reactions mainly because:
A) Activation energy `E_a` is halved
B) Collision frequency doubles
C) The fraction of molecules with `E ≥ E_a` (`e^(−E_a/RT)`) roughly doubles
D) `ΔH` becomes more negative
Answer: C
Explain: Collision frequency rises only slightly (~1.6% from `√T`), whereas the Boltzmann factor `e^(−E_a/RT)` increases exponentially.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-11-3', 'al-nie-2017-chemistry-1-11', '11.3 Rate laws and order', 'Determine reaction order and rate constant k from initial-rate data and recognize zero-, first- and second-order half-lives.', 'Core concept
The **rate law** (determined experimentally, NOT from stoichiometry) has the form:
`Rate = k [A]^m [B]^n`
• `m`, `n`: partial orders with respect to A, B; `m + n` = overall order.
• Units of `k`: `mol^(1 - order) dm^(3(order - 1)) s⁻¹` (e.g. 0th: `mol dm⁻³ s⁻¹`; 1st: `s⁻¹`; 2nd: `mol⁻¹ dm³ s⁻¹`).
• **Half-life (`t_{1/2}`):**
  - Zero order: `t_{1/2} = [A]_0 / (2k)` (decreases as reaction proceeds; `[A]` vs `t` is linear).
  - First order: `t_{1/2} = ln 2 / k = 0.693 / k` (**constant**, independent of `[A]_0`; `ln[A]` vs `t` is linear).
  - Second order: `t_{1/2} = 1 / (k[A]_0)` (doubles each half-life; `1/[A]` vs `t` is linear).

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
Explain: Only a first-order reaction has a constant half-life (`t_{1/2} = 0.693/k`) independent of initial concentration.

Formula lab
Title: Second-order rate (Rate = k × [A] × [B])
Formula: Rate = k × [A] × [B]
Op: mul3
Var: k|Rate constant k|dm³ mol⁻¹ s⁻¹|0.01|0.20|0.01|0.04
Var: [A]|Concentration [A]|mol dm⁻³|0.1|1.0|0.1|0.2
Var: [B]|Concentration [B]|mol dm⁻³|0.1|1.0|0.1|0.4
Out: Initial rate|mol dm⁻³ s⁻¹

Worked example
Problem: A first-order reaction has rate constant `k = 1.155 × 10⁻² s⁻¹`. What fraction of reactant remains after `180 s`?
Solution:
`t_{1/2} = 0.693 / (1.155 × 10⁻²) = 60.0 s`.
Number of half-lives `n = 180 / 60.0 = 3`.
Fraction remaining `= (1/2)³ = 1/8 = 0.125` (`12.5%`).

Checkpoint
Q: For a reaction with rate law `Rate = k[X][Y]²`, what are the units of `k`?
A) `s⁻¹`
B) `mol dm⁻³ s⁻¹`
C) `mol⁻¹ dm³ s⁻¹`
D) `mol⁻² dm⁶ s⁻¹`
Answer: D
Explain: Overall order = `1 + 2 = 3`. Units of `k` = `(mol dm⁻³ s⁻¹) / (mol dm⁻³)³ = mol⁻² dm⁶ s⁻¹`.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Catalysts lower E_a equally for forward and reverse steps, helping the system reach equilibrium faster without changing the position of equilibrium or K_c.

Worked example
Problem: Distinguish homogeneous from heterogeneous catalysis using `Fe²⁺/Fe³⁺` in the `S2O8²⁻ + 2I⁻` reaction vs `Pt/Rh` in car exhaust converters.
Solution:
In `S2O8²⁻ + 2I⁻`, both catalyst (`Fe²⁺/Fe³⁺`) and reactants are in the **same aqueous phase** (homogeneous: `2Fe²⁺ + S2O8²⁻ → 2Fe³⁺ + 2SO4²⁻`, then `2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I2`). In catalytic converters, solid `Pt/Rh` (solid phase) adsorbs gaseous `CO` and `NO` (gas phase) — **heterogeneous catalysis**.

Checkpoint
Q: Why does a catalyst increase the rate of a reaction without affecting the equilibrium composition?
A) It increases `ΔH`
B) It lowers `E_a` equally for both the forward and reverse reactions
C) It increases temperature inside the vessel
D) It is consumed to push equilibrium right
Answer: B
Explain: Both `k_f` and `k_r` increase by the same factor, so `K_c = k_f / k_r` stays constant while equilibrium is reached faster.', 11, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Step 1 is the slow RDS involving two NO2 molecules colliding, so Rate = k[NO2]²; CO enters only in the fast step after the RDS.

Worked example
Problem: Given the mechanism: Step 1 (fast equilibrium): `NO + Br2 ⇌ NOBr2`; Step 2 (slow RDS): `NOBr2 + NO → 2NOBr`. Derive the overall rate law.
Solution:
From RDS: `Rate = k_2[NOBr2][NO]`. Since `NOBr2` is an intermediate, substitute from fast Step 1 (`K = [NOBr2] / ([NO][Br2])` → `[NOBr2] = K[NO][Br2]`):
`Rate = k_2 K [NO]² [Br2] = k_obs [NO]² [Br2]` (third order overall).

Checkpoint
Q: In a multi-step mechanism, what is an intermediate?
A) A catalyst added at the start and recovered at the end
B) A species produced in an earlier step and consumed in a subsequent step
C) Any reactant appearing in the balanced equation
D) The transition state at the energy peak
Answer: B
Explain: Intermediates occupy local energy minima between transition states — they are formed and consumed during the mechanism and do not appear in the net stoichiometric equation.', 12, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Only temperature alters K_p. Because the forward reaction is endothermic (ΔH > 0), raising temperature shifts equilibrium right and increases K_p.

Worked example
Problem: For `2SO2(g) + O2(g) ⇌ 2SO3(g)` (`ΔH = −197 kJ mol⁻¹`), predict the effect on `SO3` yield and `K_p` of (a) increasing pressure, (b) increasing temperature, and (c) adding `V2O5` catalyst.
Solution:
(a) Fewer gas moles on right (`3 → 2`), so higher pressure shifts right (more `SO3`), `K_p` unchanged.
(b) Forward is exothermic, so higher `T` shifts left (less `SO3`) AND **decreases `K_p`**.
(c) `V2O5` speeds up attainment of equilibrium; yield and `K_p` are unchanged.

Checkpoint
Q: For `CaCO3(s) ⇌ CaO(s) + CO2(g)`, what is the correct `K_p` expression?
A) `K_p = P(CO2) × P(CaO) / P(CaCO3)`
B) `K_p = P(CO2)`
C) `K_p = 1 / P(CO2)`
D) `K_p = [CaO][CO2]`
Answer: B
Explain: Pure solids (`CaCO3(s)` and `CaO(s)`) have constant activity (`1`) and are omitted from heterogeneous `K_c` and `K_p` expressions.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-chemistry-en-12-2', 'al-nie-2017-chemistry-1-12', '12.2 Acids, bases and ionic equilibria', 'Calculate pH, pOH, Ka, Kb and pKw, and choose indicators for strong/weak acid-base titrations.', 'Core concept
• **Water auto-ionization:** `2H2O ⇌ H3O⁺ + OH⁻`, `K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶` at 25 °C (`pH + pOH = 14`). Since auto-ionization is endothermic, `K_w` increases and neutral pH drops below 7 at higher T (yet `[H⁺] = [OH⁻]`, so water stays neutral!).
• **Strong acids/bases:** Fully dissociated (e.g. 0.01 M HCl → pH = 2).
• **Weak acids (`HA ⇌ H⁺ + A⁻`):** `K_a = [H⁺][A⁻]/[HA] ≈ [H⁺]²/c` (valid when dissociation < 5%), so `[H⁺] ≈ √(K_a c)`. Similarly `[OH⁻] ≈ √(K_b c)` for weak bases, and `K_a × K_b = K_w` for a conjugate pair.
• **Salt hydrolysis:**
  - Strong acid + strong base (NaCl): pH = 7.
  - Weak acid + strong base (CH3COONa): basic (pH > 7).
  - Strong acid + weak base (NH4Cl): acidic (pH < 7).
• **Indicators:** Choose an indicator whose `pK_In ± 1` transition range falls on the steep vertical pH jump at the equivalence point (phenolphthalein 8.3–10.0 for weak acid/strong base; methyl orange 3.1–4.4 for strong acid/weak base).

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
Explain: At the equivalence point of NH3 + HCl, NH4⁺ hydrolyses to give an acidic solution (pH ~ 5.3) with a steep drop from ~7 to ~3, matching methyl orange.

Formula lab
Title: Weak acid [H+] (c vs Ka) — approx check: [H+]²/c = Ka
Formula: K_w = [H⁺] × [OH⁻]
Op: mul
Var: [H⁺]|Hydrogen ion (×10⁻⁷)|mol dm⁻³|0.5|10|0.5|1.0
Var: [OH⁻]|Hydroxide ion (×10⁻⁷)|mol dm⁻³|0.5|10|0.5|1.0
Out: Ion product (×10⁻¹⁴)|mol² dm⁻⁶

Worked example
Problem: Calculate the pH of a solution made by mixing `25.0 cm³` of `0.100 M HCl` with `15.0 cm³` of `0.100 M NaOH`.
Solution:
`n(H⁺) = 0.100 × 0.0250 = 2.50 × 10⁻³ mol`; `n(OH⁻) = 0.100 × 0.0150 = 1.50 × 10⁻³ mol`.
Excess `n(H⁺) = 1.00 × 10⁻³ mol` in total volume `V = 40.0 cm³ = 0.0400 dm³`.
`[H⁺] = 1.00 × 10⁻³ / 0.0400 = 0.0250 mol dm⁻³` → `pH = −log₁₀(0.0250) = 1.60`.

Checkpoint
Q: Pure water at `60 °C` has `K_w = 9.6 × 10⁻¹⁴ mol² dm⁻⁶`. What is its pH and is it acidic, neutral, or basic?
A) pH = 6.51, acidic
B) pH = 6.51, neutral (`[H⁺] = [OH⁻]`)
C) pH = 7.00, neutral
D) pH = 7.49, basic
Answer: B
Explain: `[H⁺] = [OH⁻] = √(9.6 × 10⁻¹⁴) = 3.10 × 10⁻⁷ M`, so `pH = 6.51`. Because `[H⁺] = [OH⁻]`, hot pure water is still strictly neutral!', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: When pH = pK_a, log10([A⁻]/[HA]) = 0, so [A⁻]/[HA] = 1.0.

Worked example
Problem: A `1.0 dm³` buffer contains `0.10 mol NH3` (`pK_b = 4.75`) and `0.10 mol NH4Cl`. Calculate its pH at `25 °C`.
Solution:
`pOH = pK_b + log₁₀([NH4⁺]/[NH3]) = 4.75 + log₁₀(0.10/0.10) = 4.75`.
`pH = 14.00 − 4.75 = 9.25` (basic buffer).

Checkpoint
Q: Which mixture forms an acidic buffer solution?
A) `50 cm³` of `0.1 M HCl` + `50 cm³` of `0.1 M NaCl`
B) `50 cm³` of `0.2 M CH3COOH` + `50 cm³` of `0.1 M NaOH`
C) `50 cm³` of `0.1 M CH3COOH` + `50 cm³` of `0.1 M NaOH`
D) `50 cm³` of `0.1 M H2SO4` + `50 cm³` of `0.1 M NaOH`
Answer: B
Explain: Half-neutralizing excess weak acid (`0.2 M CH3COOH`) with `0.1 M NaOH` leaves equal moles of unreacted `CH3COOH` and its conjugate salt `CH3COONa`.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Mixing equal volumes halves each concentration to 1.0 × 10⁻⁴ M. Thus Q_sp = (1.0 × 10⁻⁴)² = 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰, so AgCl precipitates.

Worked example
Problem: A solution contains `0.010 M Cl⁻` and `0.010 M CrO4²⁻`. `AgNO3` is added dropwise (`K_sp(AgCl) = 1.8 × 10⁻¹⁰`, `K_sp(Ag2CrO4) = 1.1 × 10⁻¹²`). Which precipitates first?
Solution:
For `AgCl`: `[Ag⁺] needed = 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ M`.
For `Ag2CrO4`: `[Ag⁺] needed = √(1.1 × 10⁻¹² / 0.010) = 1.05 × 10⁻⁵ M`.
White `AgCl` precipitates first (requires far lower `[Ag⁺]`); red `Ag2CrO4` only appears at the end-point (Mohr''s method!).

Checkpoint
Q: For a sparingly soluble salt `M(OH)2` with molar solubility `s`, what is the expression for `K_sp`?
A) `s²`
B) `2s³`
C) `4s³`
D) `27s⁴`
Answer: C
Explain: `M(OH)2(s) ⇌ M²⁺ + 2OH⁻` gives `[M²⁺] = s` and `[OH⁻] = 2s`, so `K_sp = s(2s)² = 4s³`.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: By Le Chatelier''s principle, increasing pressure favours the phase with smaller molar volume (higher density): liquid water for H2O.

Worked example
Problem: Using the phase diagram of water, explain why ice skates glide smoothly on ice near `0 °C`.
Solution:
The narrow blade concentrates body weight into high pressure on ice. Because water''s solid–liquid boundary has a negative slope (`dP/dT < 0`), higher pressure lowers the melting point slightly, helping form a thin lubricating liquid film (assisted by frictional heating).

Checkpoint
Q: Above the critical temperature (`T_c`) of a substance:
A) Solid, liquid, and gas coexist
B) The gas cannot be liquefied no matter how much pressure is applied
C) Vapour pressure equals zero
D) The substance sublimes spontaneously
Answer: B
Explain: Above `T_c`, the distinction between liquid and gas disappears and only a single supercritical fluid phase exists.', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: New C=O···H–CCl3 hydrogen bonds stabilize the liquid mixture, reducing escaping tendency and lowering vapour pressure below Raoult''s law.

Formula lab
Title: Raoult''s law partial pressure (P_A = x_A × P_A°)
Formula: P_A = x_A × P_A°
Op: mul
Var: x_A|Liquid mole fraction x_A|—|0.1|1.0|0.1|0.5
Var: P_A°|Pure vapour pressure P_A°|kPa|5|50|5|15
Out: Partial pressure P_A|kPa

Worked example
Problem: Explain why a `95.6%` ethanol / `4.4%` water mixture (minimum-boiling azeotrope at `78.1 °C`) cannot be separated into `100%` pure ethanol by simple fractional distillation.
Solution:
Ethanol–water exhibits positive deviation from Raoult''s law, forming an azeotrope at `95.6%` ethanol where the vapour has the **exact same composition** as the boiling liquid (`y = x`). Further distillation yields no further enrichment.

Checkpoint
Q: An ideal binary solution of liquids A (`P_A° = 80 kPa`) and B (`P_B° = 40 kPa`) has `x_A = 0.25`. What is the total vapour pressure?
A) 40 kPa
B) 50 kPa
C) 60 kPa
D) 70 kPa
Answer: B
Explain: `x_B = 1 − 0.25 = 0.75`. `P_total = x_A P_A° + x_B P_B° = 0.25(80) + 0.75(40) = 20 + 30 = 50 kPa`.', 13, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Multiple smaller portions repeatedly re-establish equilibrium with fresh solvent, leaving a smaller fraction `[V_aq / (V_aq + K_D V_org)]^n` behind.

Worked example
Problem: Continuing the previous `I2` problem (`K_D = 85`, `1.00 g I2` in `100 cm³` water), show how much `I2` remains if we extract **twice** with `10 cm³` portions of `CCl4` instead of once with `20 cm³`.
Solution:
Fraction remaining `= [100 / (100 + 85 × 10)]² = (100 / 950)² = 0.0111`.
Mass remaining `= 1.00 × 0.0111 = 0.0111 g` (5× better extraction than `0.0556 g` from a single `20 cm³` portion!).

Checkpoint
Q: Why does `K_D = [CH3COOH]_benzene / [CH3COOH]_water` vary with concentration when ethanoic acid is partitioned between benzene and water?
A) Benzene and water become miscible
B) Ethanoic acid dimerizes in benzene and ionizes partially in water, changing its molecular form
C) Temperature changes during shaking
D) `K_D` only applies to gases
Answer: B
Explain: Nernst''s law `K_D = C_1/C_2` holds constant only when the solute exists in the same unassociated molecular state in both solvents.', 12, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Fewer ions per unit volume lowers specific conductivity κ, while increased degree of ionization α causes molar conductivity Λ_m to rise sharply.

Formula lab
Title: Molar conductivity (Λ_m = κ / c)
Formula: Λ_m = κ / c
Op: div
Var: κ|Specific conductivity κ|mS m⁻¹|1|100|5|20
Var: c|Concentration c|mol m⁻³|1|50|5|10
Out: Molar conductivity Λ_m|mS m² mol⁻¹

Worked example
Problem: Using Kohlrausch''s law and `Λ_m°` values (`HCl = 426`, `CH3COONa = 91`, `NaCl = 126 S cm² mol⁻¹`), calculate `Λ_m°` for weak acid `CH3COOH`.
Solution:
`Λ_m°(CH3COOH) = Λ_m°(HCl) + Λ_m°(CH3COONa) − Λ_m°(NaCl) = 426 + 91 − 126 = 391 S cm² mol⁻¹` (cannot be measured directly by extrapolation because weak electrolytes curve sharply at low `c`!).

Checkpoint
Q: Why does `Λ_m` of a strong electrolyte like `KCl(aq)` increase slightly on dilution?
A) `KCl` ionizes more on dilution
B) Inter-ionic attractions decrease as ions move further apart, increasing ionic mobility
C) Water becomes more viscous
D) More `K⁺` and `Cl⁻` ions are created
Answer: B
Explain: Strong electrolytes are already 100% dissociated; dilution reduces Debye–Hückel inter-ionic drag so ions move faster.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: The SHE uses a platinized Pt electrode in 1.0 mol dm⁻³ H⁺(aq) with H2(g) at 1 atm and 298 K, assigned E° = 0.00 V by convention.

Worked example
Problem: Distinguish the function of a platinum electrode in the SHE (`Pt | H2 | H⁺`) from a copper electrode in `Cu²⁺ | Cu`.
Solution:
In `Cu²⁺ | Cu`, copper metal actively participates in the half-reaction (`Cu²⁺ + 2e⁻ ⇌ Cu`). In the SHE, platinized Pt is an **inert** electronic conductor that catalyses `2H⁺ + 2e⁻ ⇌ H2` and provides high surface area for gas–ion equilibrium without dissolving.

Checkpoint
Q: If a half-reaction `Fe³⁺(aq) + e⁻ ⇌ Fe²⁺(aq)` has `E° = +0.77 V`, what is `E°` for `2Fe³⁺(aq) + 2e⁻ ⇌ 2Fe²⁺(aq)`?
A) +1.54 V
B) +0.77 V
C) +0.385 V
D) −0.77 V
Answer: B
Explain: Electrode potential `E°` is energy per unit charge (`J C⁻¹`), an **intensive** property independent of stoichiometric coefficients.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: E°_cell = E°(Fe³⁺/Fe²⁺) − E°(I2/I⁻) = 0.77 − 0.54 = +0.23 V > 0, so Fe³⁺ spontaneously oxidizes I⁻ to brown I2.

Worked example
Problem: Calculate `ΔG°` (in `kJ mol⁻¹`) for the Daniell cell (`Zn + Cu²⁺ → Zn²⁺ + Cu`, `E°_cell = +1.10 V`, `F = 96500 C mol⁻¹`).
Solution:
Here `n = 2` moles of electrons transferred.
`ΔG° = −n F E°_cell = −2 × 96500 × 1.10 = −212,300 J mol⁻¹ = −212.3 kJ mol⁻¹` (spontaneous!).

Checkpoint
Q: In the galvanic cell `Mg(s) | Mg²⁺(aq) || Ag⁺(aq) | Ag(s)` (`E°(Mg²⁺/Mg) = −2.37 V`, `E°(Ag⁺/Ag) = +0.80 V`), which way do electrons flow in the external wire?
A) From Ag to Mg
B) From Mg (anode) to Ag (cathode)
C) Through the salt bridge from Ag⁺ to Mg²⁺
D) No electrons flow
Answer: B
Explain: Mg has the lower `E°` so it is oxidized at the anode (`Mg → Mg²⁺ + 2e⁻`), sending electrons through the external circuit to the Ag cathode.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Neither Na⁺ nor SO4²⁻ discharges in water; water reduces to H2 at the cathode and oxidizes to O2 at the anode in a 2:1 molar/volume ratio.

Formula lab
Title: Faraday charge (Q = I × t)
Formula: Q = I × t
Op: mul
Var: I|Current I|A|0.5|10|0.5|2.0
Var: t|Time t|s|100|3000|100|965
Out: Charge Q|C

Worked example
Problem: Two cells containing `AgNO3(aq)` and `CuSO4(aq)` are connected in series. If `1.08 g` of Ag (`M = 108 g mol⁻¹`) deposits in the first cell, what mass of Cu (`M = 63.5 g mol⁻¹`) deposits in the second?
Solution:
Same charge `Q` passes through both: `n(e⁻) = n(Ag) = 1.08 / 108 = 0.0100 mol`.
For `Cu²⁺ + 2e⁻ → Cu`, `n(Cu) = 0.0100 / 2 = 0.00500 mol` → mass Cu `= 0.00500 × 63.5 = 0.318 g`.

Checkpoint
Q: When concentrated brine (`NaCl(aq)`) is electrolysed using inert platinum electrodes, the main anode product is:
A) `O2(g)`
B) `Cl2(g)`
C) `Na(l)`
D) `H2(g)`
Answer: B
Explain: High `[Cl⁻]` and oxygen overpotential at the anode favour `2Cl⁻ → Cl2(g) + 2e⁻` over water oxidation.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: NH4Cl reacts with Ca(OH)2 (from limestone decomposition) to regenerate NH3 gas: 2NH4Cl + Ca(OH)2 → 2NH3 + CaCl2 + 2H2O.

Worked example
Problem: Write the three key equations of the Solvay process showing `NaHCO3` precipitation, calcination to `Na2CO3`, and `NH3` recovery.
Solution:
1. `NaCl + NH3 + CO2 + H2O → NaHCO3(s) + NH4Cl(aq)`
2. `2NaHCO3(s) --(heat)--> Na2CO3(s) + CO2(g) + H2O(g)`
3. `2NH4Cl(aq) + Ca(OH)2 → 2NH3(g) + CaCl2(aq) + 2H2O`.

Checkpoint
Q: Why is `CaCl2` added to molten `NaCl` in the Downs cell for extracting sodium metal?
A) To oxidize `Cl⁻` faster
B) To lower the melting point from `801 °C` to `~600 °C`, saving energy and preventing Na vaporization
C) To produce `Ca` instead of `Na`
D) To act as a catalyst for `Na⁺` reduction
Answer: B
Explain: Adding `CaCl2` depresses the freezing point of `NaCl` (eutectic), cutting fuel costs and avoiding sodium fogging/corrosion at `801 °C`.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Vanadium(V) oxide (V2O5) at ~450 °C and 1–2 atm gives >98% conversion of SO2 to SO3 at an economical rate.

Worked example
Problem: Write the balanced equations for all three steps of converting ammonia into nitric acid in the Ostwald process.
Solution:
1. `4NH3(g) + 5O2(g) --(Pt–Rh, 850 °C)--> 4NO(g) + 6H2O(g)`
2. `2NO(g) + O2(g) → 2NO2(g)`
3. `4NO2(g) + O2(g) + 2H2O(l) → 4HNO3(aq)`.

Checkpoint
Q: In the Haber process (`N2 + 3H2 ⇌ 2NH3`, `ΔH = −92 kJ mol⁻¹`), why is `450 °C` used instead of `100 °C` even though `100 °C` gives a higher equilibrium yield?
A) Iron catalyst is inactive at `100 °C` and the reaction rate would be far too slow
B) `NH3` decomposes below `450 °C`
C) `K_p` increases at `450 °C`
D) `H2` freezes at `100 °C`
Answer: A
Explain: `450 °C` is a kinetic–thermodynamic compromise so the iron catalyst achieves an economical reaction rate.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Carbon monoxide (CO), generated by CO2 + C → 2CO, reduces iron(III) oxide to molten iron: Fe2O3 + 3CO → 2Fe + 3CO2.

Worked example
Problem: Write equations for the chloride process that refines Sri Lankan ilmenite/rutile sands into pure white `TiO2` pigment.
Solution:
1. Chlorination: `2FeTiO3 + 6C + 7Cl2 --(900 °C)--> 2TiCl4(g) + 2FeCl3(g) + 6CO(g)` (separate `TiCl4`, b.p. `136 °C`, by fractional distillation).
2. Oxidation: `TiCl4(g) + O2(g) --(1000 °C)--> TiO2(s) + 2Cl2(g)` (`Cl2` is recycled!).

Checkpoint
Q: What is the primary chemical role of `CaCO3` (limestone) in the blast furnace extraction of iron?
A) To reduce `Fe2O3` to `Fe`
B) To decompose into `CaO`, which reacts with acidic `SiO2` impurities to form molten `CaSiO3` slag
C) To oxidize carbon to `CO2`
D) To dissolve iron into steel
Answer: B
Explain: Basic `CaO` removes acidic silica (`SiO2`) as low-density molten calcium silicate slag floating atop molten iron.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Short sulfur bridges (–S_x–) anchor adjacent polyisoprene chains together so the network snaps back when tension is released.

Worked example
Problem: Draw the repeating unit of poly(propene) (an addition polymer) vs PET / Terylene (a condensation polymer from `HOCH2CH2OH` and `HOOC–C6H4–COOH`).
Solution:
• Poly(propene): `–[CH2–CH(CH3)]–_n` (C=C opens, no atoms lost).
• PET (Terylene): `–[O–CH2CH2–O–CO–C6H4–CO]–_n` (ester linkage formed with loss of `H2O`).

Checkpoint
Q: Which pair of properties distinguishes Bakelite (thermoset) from poly(ethene) (thermoplastic)?
A) Bakelite melts easily on reheating; poly(ethene) chars
B) Bakelite has 3D covalent cross-links and does not melt on heating; poly(ethene) has linear/branched chains and softens on heating
C) Bakelite is an addition polymer; poly(ethene) is a condensation polymer
D) Both are biodegradable polyesters
Answer: B
Explain: Covalent cross-links lock thermoset networks permanently so they char rather than melt when heated.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Because P_total = P°_water + P°_oil reaches 1 atm below 100 °C, volatile organic compounds distil safely without charring.

Worked example
Problem: Explain how soap (`RCOO⁻Na⁺`) removes oily dirt from fabric in water, and why its efficiency drops in hard water (`Ca²⁺/Mg²⁺`).
Solution:
Soap anions are amphiphilic: hydrophobic hydrocarbon tails dissolve inside oil droplets while hydrophilic `–COO⁻` heads face water, forming suspended **micelles** that rinse away. In hard water, `Ca²⁺` and `Mg²⁺` precipitate insoluble `(RCOO)2Ca/Mg` scum, wasting soap.

Checkpoint
Q: Which chemical process converts vegetable oil triglycerides and methanol into biodiesel?
A) Saponification
B) Transesterification
C) Hydrogenation
D) Steam cracking
Answer: B
Explain: Base-catalysed transesterification swaps the glycerol backbone of triglycerides for methyl groups, yielding fatty acid methyl esters (biodiesel).', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: UV photolysis of NO2 produces atomic oxygen (`NO2 → NO + O·`), which reacts with O2 to form ground-level ozone and initiates smog reactions with VOCs.

Worked example
Problem: Why do `CO2` and `CH4` absorb infrared radiation (causing the greenhouse effect) whereas `N2` and `O2` do not?
Solution:
IR absorption requires a molecular vibration that changes the molecule''s **net dipole moment**. Homonuclear diatomics (`N2`, `O2`) have zero dipole moment at any bond length, whereas asymmetric stretching/bending in `CO2` and `CH4` produces oscillating dipoles that absorb Earth''s outgoing IR radiation.

Checkpoint
Q: Which pair of gases is the MAIN cause of acid rain (`pH < 5.6`)?
A) `CO` and `CH4`
B) `SO2` and `NO_x` (`NO/NO2`)
C) `CFCs` and `O3`
D) `N2` and `Ar`
Answer: B
Explain: `SO2` and `NO_x` oxidize and hydrate in the atmosphere to strong acids (`H2SO4` and `HNO3`), lowering rainwater pH well below `5.6`.', 12, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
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
Explain: Eutrophication triggers rapid algal growth; when the algae die, aerobic decomposers consume the dissolved oxygen, suffocating fish.

Worked example
Problem: Compare `BOD` and `COD` for an effluent containing both glucose (biodegradable) and plastics/dyes (non-biodegradable), stating which is larger.
Solution:
`COD > BOD`. Strong acidic `K2Cr2O7` oxidizes BOTH glucose and refractory synthetic dyes/organics, whereas aerobic microbes in the 5-day `BOD` test only decompose biodegradable glucose.

Checkpoint
Q: What happens to dissolved oxygen (`DO`) and aquatic life when high-`BOD` sewage enters a slow-moving river?
A) `DO` rises because bacteria produce oxygen
B) `DO` drops sharply as microbes consume `O2` decomposing organic waste, suffocating fish
C) `BOD` drops to zero immediately
D) Water temperature drops to `0 °C`
Answer: B
Explain: High `BOD` means heavy oxygen demand by aerobic decomposers, creating hypoxic/anaerobic conditions that kill fish and release foul `H2S`/`CH4`.', 12, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf');
