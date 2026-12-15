-- Upgrade all 62 NIE 2017 A/L Physics (English medium) study notes with worked examples, checkpoints, and interactive formula labs
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-1', 'al-nie-2017-physics-1-1', '1.1 Scope of physics and the scientific method', 'Physics studies matter, energy, and their interactions from subatomic particles to the cosmos using the scientific method.', 'Core concept
Physics investigates the fundamental laws governing matter, energy, space, and time. Its scale spans from femtometre-scale nuclear particles (10⁻¹⁵ m) to astronomical distances across the observable Universe (10²⁶ m).

Scientific method
Scientific inquiry follows a cyclic process: careful observation, formulating a testable hypothesis, designing controlled experiments, collecting quantitative data, analysing results with uncertainties, and refining or rejecting the hypothesis to build laws and theories.

Applications in society
Physical principles underpin modern transport, telecommunications (fibre optics, satellites), power generation (hydro, solar, nuclear), medical imaging (X-rays, MRI, ultrasound), and space exploration.

Watch out
- Hypotheses must be falsifiable: a statement that cannot be tested by observation or measurement is outside experimental physics.
- Scientific laws describe consistent patterns (often mathematically), whereas theories explain why those patterns occur.

Worked example
Problem: A student notices that a metal pendulum bob takes slightly longer to swing on a hot afternoon than on a cold morning. Formulate a testable hypothesis and outline how to test it using the scientific method.
Solution:
1. Observation: Period T increases when ambient temperature rises.
2. Hypothesis: Thermal expansion increases the length l of the metal rod, and since T = 2π√(l/g), T increases.
3. Controlled test: Keep the bob mass and release angle (< 10°) constant; measure T over 20 oscillations at several controlled temperatures while measuring l with a vernier scale.
4. Analysis: Plot T² against l; if gradient equals 4π²/g, the hypothesis is supported.

Checkpoint
Q: Which sequence best represents the scientific method in physics?
A) Theory → Guess → Measurement → Conclusion
B) Observation → Hypothesis → Controlled experiment → Analysis
C) Formula → Experiment → Hypothesis → Observation
D) Hypothesis → Law → Observation → Prediction
Answer: B
Explain: Physics begins with observation, proposes a testable hypothesis, tests it under controlled conditions, and analyses data to refine models.', 9, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-2', 'al-nie-2017-physics-1-1', '1.2 Using units appropriately', 'SI base units, derived units, and metric prefixes provide a universal standard for expressing physical quantities.', 'Core concept
Every physical measurement consists of a numerical magnitude and a unit. The International System of Units (SI) defines seven base quantities: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), and luminous intensity (candela, cd).

Derived units and prefixes
Derived units combine base units (for example, 1 N = 1 kg m s⁻², 1 J = 1 N m = 1 kg m² s⁻², 1 W = 1 J s⁻¹). Standard prefixes scale measurements cleanly: nano (n, 10⁻⁹), micro (μ, 10⁻⁶), milli (m, 10⁻³), kilo (k, 10³), mega (M, 10⁶), giga (G, 10⁹).

Exam focus
Always convert values to base SI units before substituting into equations, and use negative-index notation (m s⁻¹, kg m⁻³) rather than slashes.

Common mistakes
- Never mix cm or mm with m inside F = ma, E = ½mv², or pV = nRT. Convert first: 1 cm² = 10⁻⁴ m², 1 cm³ = 10⁻⁶ m³, 1 g cm⁻³ = 10³ kg m⁻³.

Worked example
Problem: Express the density of mercury, 13.6 g cm⁻³, in SI base units (kg m⁻³).
Solution:
1. 1 g = 10⁻³ kg and 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³.
2. 13.6 g cm⁻³ = 13.6 × (10⁻³ kg) / (10⁻⁶ m³) = 13.6 × 10³ kg m⁻³ = 1.36 × 10⁴ kg m⁻³.

Checkpoint
Q: Which of the following is an SI base unit?
A) Newton (N)
B) Joule (J)
C) Kelvin (K)
D) Coulomb (C)
Answer: C
Explain: Kelvin (K) is one of the 7 SI base units. Newton, Joule, and Coulomb (1 C = 1 A s) are derived units.', 9, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-3', 'al-nie-2017-physics-1-1', '1.3 Investigating physical quantities with dimensions', 'Dimensional analysis checks equation homogeneity, derives unit relationships, and identifies dimensionless constants.', 'Core concept
The dimension of a physical quantity expresses how it depends on the fundamental dimensions [M] (mass), [L] (length), [T] (time), [I] (current), and [Θ] (temperature). For example, velocity has [L T⁻¹], force has [M L T⁻²], and energy has [M L² T⁻²].

Principle of homogeneity
In any physically valid equation, every additive term must have the same dimensions. If s = ut + ½at², then [s] = [L], [ut] = [L T⁻¹][T] = [L], and [½at²] = [L T⁻²][T²] = [L].

Limitations
Dimensional analysis cannot determine pure numerical constants (such as ½ or 2π), cannot distinguish quantities with identical dimensions (like torque and work), and cannot handle sums of different functions unless each term''s dimensions match.

Common mistakes
- Angles (radians) and pure numbers (2π, ½, e) are dimensionless: [θ] = 1.
- Exponents in e^(−λt) or arguments of sin(ωt) must be dimensionless, so [λ] = [T⁻¹] and [ω] = [T⁻¹].

Worked example
Problem: The viscous drag on a sphere is F = 6π η r v. Find the dimensions and SI unit of coefficient of viscosity η.
Solution:
1. Rearrange: η = F / (6π r v). Since 6π is dimensionless, [η] = [F] / ([r][v]).
2. [F] = M L T⁻², [r] = L, [v] = L T⁻¹.
3. [η] = (M L T⁻²) / (L · L T⁻¹) = M L⁻¹ T⁻¹.
4. SI unit: kg m⁻¹ s⁻¹ (equivalently N s m⁻² or Pa s).

Checkpoint
Q: In the van der Waals equation (P + a/V²)(V − b) = RT, what are the dimensions of a/V²?
A) [M L⁻¹ T⁻²]
B) [M L² T⁻²]
C) [L³]
D) [M L⁻³]
Answer: A
Explain: By dimensional homogeneity, a/V² must have the same dimensions as pressure P, which is Force/Area = [M L T⁻²]/[L²] = [M L⁻¹ T⁻²].', 10, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-4', 'al-nie-2017-physics-1-1', '1.4 Taking accurate measurements and minimising errors', 'Vernier calipers, micrometer screw gauges, spherometers, and travelling microscopes reduce uncertainty through least counts and zero-error correction.', 'Core concept
Random errors cause scatter around the true value and are reduced by repeating measurements and taking the mean. Systematic errors (such as zero error) shift all readings in one direction and must be measured and subtracted.

Key equations & instruments
Least count (LC) = 1 main-scale division − 1 vernier-scale division.
Vernier caliper: LC = 0.1 mm (0.01 cm). Micrometer screw gauge: LC = pitch / divisions = 0.5 mm / 50 = 0.01 mm.
Fractional error of y = k aⁿ bᵐ / cᵖ: Δy/y = n(Δa/a) + m(Δb/b) + p(Δc/c).

Practical focus
Always check for zero error before measuring, avoid parallax error by viewing scales perpendicularly, and choose instruments whose least count keeps percentage error small (e.g. micrometer for wire diameter, travelling microscope for capillary bore).

Practical focus
- Vernier caliper (0.1 mm): Read main scale just before zero of vernier, then find the coinciding vernier mark × 0.1 mm. Subtract zero error algebraically.
- Micrometer screw gauge (0.01 mm): Never over-tighten; use the ratchet. Check if zero on thimble sits above or below datum line.
- Travelling microscope (0.01 mm): Always turn the screw in one direction to avoid backlash error.

Worked example
Problem: A wire''s diameter is measured with a micrometer as 2.46 mm ± 0.01 mm, and its length as 1.200 m ± 0.002 m. Calculate the percentage error in its cross-sectional area A = πd²/4.
Solution:
1. Percentage error in d: (Δd / d) × 100% = (0.01 / 2.46) × 100% ≈ 0.41%.
2. Since A ∝ d², percentage error in A = 2 × (Δd / d) × 100% = 2 × 0.41% = 0.82%.

Checkpoint
Q: To minimise percentage error when measuring the internal diameter of a 1.5 mm capillary tube, which instrument is most suitable?
A) Metre rule
B) Vernier caliper
C) Travelling microscope
D) Spherometer
Answer: C
Explain: A travelling microscope (LC = 0.01 mm) measures small internal bores without touching the fragile glass and gives < 1% error.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-5', 'al-nie-2017-physics-1-1', '1.5 Vector addition and resolution', 'Vectors have both magnitude and direction and combine using triangle, parallelogram, or perpendicular-component methods.', 'Core concept
Scalars (mass, speed, energy, temperature) have magnitude only; vectors (displacement, velocity, force, momentum) have both magnitude and direction.

Key equations & components
For a vector F at angle θ to the x-axis:
Fₓ = F cos θ,  Fᵧ = F sin θ.
Resultant of perpendicular components: R = √(Rₓ² + Rᵧ²) and direction tan α = Rᵧ / Rₓ.
Two vectors A and B at angle θ: R = √(A² + B² + 2AB cos θ).

Exam focus
Resolve all forces along two mutually perpendicular axes (such as parallel and perpendicular to an inclined plane) before summing components.

Worked example
Problem: Two forces of 6.0 N and 8.0 N act at a point with an angle of 60° between them. Find the magnitude of their resultant.
Solution:
1. Use R = √(A² + B² + 2AB cos θ).
2. R = √(6.0² + 8.0² + 2 × 6.0 × 8.0 × cos 60°).
3. Since cos 60° = 0.5: R = √(36 + 64 + 48) = √148 ≈ 12.2 N.

Checkpoint
Q: A force of 20 N acts at 30° above the horizontal. What are its horizontal and vertical components?
A) 10.0 N and 17.3 N
B) 17.3 N and 10.0 N
C) 14.1 N and 14.1 N
D) 20.0 N and 10.0 N
Answer: B
Explain: F_x = 20 cos 30° = 17.3 N and F_y = 20 sin 30° = 10.0 N.', 10, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-1', 'al-nie-2017-physics-1-2', '2.1 Motion in one and two dimensions', 'Kinematics describes displacement, velocity, and acceleration using motion graphs, SUVAT equations, and projectile trajectories.', 'Core concept
Displacement s is the vector change in position; velocity v = ds/dt; acceleration a = dv/dt. On a v–t graph, the gradient gives acceleration and the area under the curve gives displacement.

Key equations (constant acceleration)
v = u + at
s = ½(u + v)t
s = ut + ½at²
v² = u² + 2as

Projectile motion
Horizontal motion has zero acceleration (vₓ = u cos θ, x = u cos θ · t). Vertical motion has constant downward acceleration g (vᵧ = u sin θ − gt, y = u sin θ · t − ½gt²). Time of flight T = 2u sin θ / g; horizontal range R = u² sin(2θ) / g (maximum at θ = 45°).

Exam tip
- At maximum height of a projectile, vertical velocity v_y = 0, while horizontal velocity v_x = u cos θ is unchanged and acceleration remains g downward!

Formula lab
Title: Projectile range
Formula: R = u² sin(2θ) / g
Op: proj_range
Out: Horizontal range | m
Var: u | Launch speed | m/s | 5 | 50 | 5 | 20
Var: θ | Launch angle | deg | 10 | 80 | 5 | 45

Worked example
Problem: A ball is thrown horizontally at 15 m s⁻¹ from the top of a 45 m cliff (g = 10 m s⁻²). How far from the base does it land?
Solution:
1. Vertical motion (u_y = 0): s_y = ½ g t² → 45 = ½(10)t² → t² = 9 → t = 3.0 s.
2. Horizontal motion (constant speed): x = u_x t = 15 × 3.0 = 45 m.

Checkpoint
Q: On a velocity–time graph, what do the gradient and the area under the graph represent?
A) Displacement and acceleration
B) Acceleration and displacement
C) Speed and force
D) Momentum and impulse
Answer: B
Explain: Gradient dv/dt is acceleration; area ∫v dt is displacement.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-2', 'al-nie-2017-physics-1-2', '2.2 Resultant forces, moments and centre of gravity', 'Forces produce translation while moments produce rotation; the centre of gravity is the effective point where weight acts.', 'Core concept
The moment (torque) of a force F about a pivot is τ = F d⊥, where d⊥ is the perpendicular distance from the pivot to the line of action of F. A couple consists of two equal, opposite, parallel forces separated by distance d, producing pure torque τ = F d.

Centre of gravity
The centre of gravity (CG) is the point through which the resultant weight of a body acts. For uniform regular laminas it lies at the geometric centre; for irregular laminas it is found experimentally using a plumb line suspended from two or more points.

Exam focus
Always draw a clean free-body diagram showing all forces and perpendicular distances from your chosen pivot before taking moments.

Worked example
Problem: A uniform metre rule of mass 120 g is pivoted at the 30 cm mark. What mass hung at the 10 cm mark balances it horizontally?
Solution:
1. Weight of rule acts at its CG (50 cm mark), distance 50 − 30 = 20 cm from pivot.
2. Hanging mass m is at 10 cm mark, distance 30 − 10 = 20 cm on the opposite side.
3. Taking moments about pivot: m g × 20 = 120 g × 20 → m = 120 g.

Checkpoint
Q: A couple of two 15 N forces acts in opposite directions along parallel lines 0.40 m apart. What is the torque?
A) 6.0 N m
B) 12.0 N m
C) 37.5 N m
D) 0 N m
Answer: A
Explain: Torque of a couple = F × perpendicular separation = 15 × 0.40 = 6.0 N m (independent of pivot).', 11, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-3', 'al-nie-2017-physics-1-2', '2.3 Newton''s laws of motion', 'Newton''s three laws link net force to acceleration, impulse, and conservation of linear momentum.', 'Core concept
First law: A body remains at rest or in uniform motion unless acted on by a resultant external force (inertia).
Second law: Rate of change of momentum is proportional to the resultant force: F = dp/dt = ma (for constant mass).
Third law: Action and reaction forces are equal in magnitude, opposite in direction, and act on different bodies.

Key equations & conservation
Momentum p = mv (kg m s⁻¹). Impulse = F Δt = Δp = mv − mu.
Conservation of linear momentum: when net external force is zero, total initial momentum equals total final momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.

Exam focus
In collisions, momentum is always conserved (if external impulse is zero), whereas kinetic energy is conserved only in elastic collisions.

Formula lab
Title: Force and acceleration
Formula: F = m a
Op: mul
Out: Net force | N
Var: m | Mass | kg | 1 | 50 | 1 | 5
Var: a | Acceleration | m/s² | 1 | 20 | 1 | 4

Worked example
Problem: A 2.0 kg trolley moving at 4.0 m s⁻¹ collides and sticks to a stationary 6.0 kg trolley on a frictionless track. Find their common speed after collision.
Solution:
1. Total momentum before: p_i = 2.0 × 4.0 + 6.0 × 0 = 8.0 kg m s⁻¹.
2. Total momentum after: p_f = (2.0 + 6.0) v = 8.0 v.
3. By conservation of momentum: 8.0 v = 8.0 → v = 1.0 m s⁻¹.

Checkpoint
Q: In an inelastic collision with no external forces, which quantities are conserved?
A) Kinetic energy only
B) Both momentum and kinetic energy
C) Total linear momentum only
D) Neither momentum nor kinetic energy
Answer: C
Explain: Linear momentum is always conserved in an isolated system; kinetic energy is partly converted to heat/sound in inelastic collisions.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-4', 'al-nie-2017-physics-1-2', '2.4 Conditions for equilibrium', 'Static equilibrium requires zero resultant force in all directions and zero resultant torque about any point.', 'Core concept
A rigid body is in complete mechanical equilibrium when two conditions hold simultaneously:
1. Translational equilibrium: ΣFₓ = 0 and ΣFᵧ = 0 (force polygon closes).
2. Rotational equilibrium: Στ = 0 about any chosen pivot (sum of clockwise moments = sum of anticlockwise moments).

Three coplanar forces
If a body is in equilibrium under three non-parallel coplanar forces, their lines of action must be concurrent (meet at a single point), and they satisfy Lami''s theorem: F₁/sin α = F₂/sin β = F₃/sin γ.

States of equilibrium
Stable (CG rises when displaced), unstable (CG falls when displaced), and neutral (CG height stays constant).

Worked example
Problem: A uniform ladder of weight 200 N leans against a smooth vertical wall at 60° to a rough horizontal floor. Find the normal reaction at the wall.
Solution:
1. Smooth wall exerts only a horizontal normal force R_w at the top (length L).
2. Take moments about the base on the floor (eliminates floor normal and friction):
   200 × (L/2) cos 60° = R_w × L sin 60°.
3. R_w = (100 × 0.5) / 0.866 ≈ 57.7 N.

Checkpoint
Q: For a rigid body to be in complete static equilibrium, what must be true?
A) Net force is zero only
B) Net torque is zero only
C) Both net force and net torque about any point are zero
D) Velocity is zero
Answer: C
Explain: Zero net force prevents translation; zero net torque prevents rotation.', 10, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-5', 'al-nie-2017-physics-1-2', '2.5 Work, energy and power', 'Work transfers energy mechanically; total mechanical energy is conserved when only conservative forces do work.', 'Core concept
Work done by a constant force F over displacement s at angle θ is W = Fs cos θ (in joules, J). Energy is the capacity to do work. Kinetic energy Eₖ = ½mv²; gravitational potential energy Eₚ = mgh; elastic potential energy Eₑ = ½kx².

Key equations
Work–energy theorem: W_net = ΔEₖ = ½mv² − ½mu².
Power P = W/t = Fv (in watts, W).
Efficiency η = (useful power output / total power input) × 100%.

Exam focus
When friction is present, mechanical energy is not conserved: initial Eₖ + Eₚ = final Eₖ + Eₚ + work done against friction.

Formula lab
Title: Kinetic energy
Formula: E_k = ½ m v²
Op: half_mul_sq
Out: Kinetic energy | J
Var: m | Mass | kg | 1 | 20 | 1 | 4
Var: v | Speed | m/s | 1 | 30 | 1 | 5

Worked example
Problem: A 1200 kg car accelerates from rest to 20 m s⁻¹ in 8.0 s on a level road. Find the average useful power developed.
Solution:
1. Work done = ΔE_k = ½ × 1200 × 20² = 2.4 × 10⁵ J.
2. Average power P = W / t = 2.4 × 10⁵ / 8.0 = 3.0 × 10⁴ W (30 kW).

Checkpoint
Q: A stone of mass m is dropped from height h. Neglecting air resistance, what is its speed just before hitting the ground?
A) √(gh)
B) √(2gh)
C) 2gh
D) ½gh
Answer: B
Explain: Equating mgh = ½mv² gives v = √(2gh), independent of mass.', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-6', 'al-nie-2017-physics-1-2', '2.6 Rotational motion and circular motion', 'Uniform circular motion requires centripetal acceleration; rigid-body rotation uses angular analogues of mass and force.', 'Core concept
Angular displacement θ (rad), angular velocity ω = dθ/dt = 2πf = 2π/T, and linear speed v = rω. Even at constant speed, circular motion has centripetal acceleration a = v²/r = rω² directed toward the centre, requiring centripetal force F = mv²/r = mrω².

Rotational dynamics
Moment of inertia I = Σmᵢrᵢ² plays the role of mass. Torque τ = Iα, angular momentum L = Iω (conserved when external torque is zero), and rotational kinetic energy Eₖ = ½Iω².

Exam focus
On a banked track or conical pendulum, resolve the normal reaction or tension vertically (to balance mg) and horizontally (to provide mv²/r).

Worked example
Problem: A 0.50 kg stone is whirled in a horizontal circle of radius 0.80 m at 3.0 revolutions per second. Find the horizontal tension in the string.
Solution:
1. Angular velocity ω = 2πf = 2π × 3.0 = 6π rad s⁻¹ ≈ 18.85 rad s⁻¹.
2. Centripetal force F = m r ω² = 0.50 × 0.80 × (18.85)² ≈ 142 N.

Checkpoint
Q: A car rounds a flat circular bend of radius r at constant speed v. What provides the centripetal force?
A) Engine thrust
B) Normal reaction
C) Static friction between tyres and road
D) Weight
Answer: C
Explain: On a flat road, static friction directed toward the centre of the circle provides mv²/r.', 12, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-7', 'al-nie-2017-physics-1-2', '2.7 Fluids at rest (hydrostatics)', 'Hydrostatic pressure increases with depth and produces upthrust equal to the weight of displaced fluid.', 'Core concept
Pressure P = F/A (Pa = N m⁻²). In an incompressible fluid of density ρ at depth h beneath a surface at pressure P₀, total pressure is P = P₀ + hρg. Pascal''s principle states that pressure applied to an enclosed fluid transmits undiminished throughout the fluid.

Archimedes'' principle & flotation
Upthrust U equals the weight of fluid displaced: U = V_submerged ρ_fluid g. A floating body displaces its own weight of fluid (U = mg).

Practical focus
U-tube manometers compare fluid densities using h₁ρ₁ = h₂ρ₂ at the same horizontal level in a continuous fluid.

Worked example
Problem: A block of wood of density 600 kg m⁻³ floats in water (density 1000 kg m⁻³). What fraction of its volume is submerged?
Solution:
1. For flotation, weight = upthrust: V_total ρ_wood g = V_sub ρ_water g.
2. V_sub / V_total = ρ_wood / ρ_water = 600 / 1000 = 0.60 (60%).

Checkpoint
Q: At 10 m depth in freshwater (ρ = 1000 kg m⁻³, g = 10 m s⁻²), what is the gauge pressure?
A) 10 kPa
B) 100 kPa
C) 1000 kPa
D) 1 kPa
Answer: B
Explain: Gauge pressure ΔP = hρg = 10 × 1000 × 10 = 100,000 Pa = 100 kPa.', 11, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-8', 'al-nie-2017-physics-1-2', '2.8 Flowing fluids (fluid dynamics)', 'Steady incompressible flow obeys the continuity equation and Bernoulli''s principle linking pressure, speed, and height.', 'Core concept
In steady streamline flow of an incompressible, non-viscous fluid, mass conservation gives the equation of continuity:
A₁v₁ = A₂v₂ (volume flow rate Q = Av is constant).

Bernoulli''s equation
Along a streamline: P + ½ρv² + ρgh = constant.
Where fluid speed increases (e.g. through a Venturi constriction or over an aerofoil), static pressure decreases.

Exam focus
Remember Bernoulli applies strictly to steady, incompressible, non-viscous (irrotational) flow along a streamline.

Worked example
Problem: Water flows through a horizontal pipe whose diameter narrows from 4.0 cm to 2.0 cm. If speed in the wide section is 1.5 m s⁻¹, find the speed in the narrow section.
Solution:
1. Continuity equation: A₁v₁ = A₂v₂ → (π d₁²/4) v₁ = (π d₂²/4) v₂.
2. v₂ = v₁ (d₁ / d₂)² = 1.5 × (4.0 / 2.0)² = 1.5 × 4 = 6.0 m s⁻¹.

Checkpoint
Q: In a horizontal Venturi tube carrying steady incompressible flow, where is the static pressure lowest?
A) At the widest cross-section
B) At the narrowest throat
C) Pressure is equal everywhere
D) At the inlet only
Answer: B
Explain: By continuity, speed is highest at the narrowest throat; by Bernoulli''s equation (P + ½ρv² = const), pressure is lowest there.', 11, 8, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-1', 'al-nie-2017-physics-1-3', '3.1 Oscillations and simple harmonic motion', 'Simple harmonic motion occurs when acceleration is proportional to displacement and directed toward equilibrium.', 'Core concept
A body executes SHM when a = −ω²x, where ω = 2πf = 2π/T is angular frequency and x is displacement from equilibrium. Solutions take the form x = A sin(ωt + φ) or A cos(ωt + φ).

Key equations
Velocity: v = ±ω√(A² − x²), maximum v_max = ωA at x = 0.
Kinetic energy Eₖ = ½mω²(A² − x²); potential energy Eₚ = ½mω²x²; total energy E = ½mω²A².
Simple pendulum: T = 2π√(l/g). Mass–spring: T = 2π√(m/k).

Resonance
Damping reduces amplitude over time. Forced oscillations reach maximum amplitude (resonance) when the driving frequency equals the natural frequency.

Formula lab
Title: Simple pendulum period
Formula: T = 2π √(l / g)
Op: pendulum_T
Out: Period T | s
Var: l | Length | m | 0.2 | 3.0 | 0.2 | 1.0

Worked example
Problem: A particle executes SHM with amplitude 0.05 m and frequency 4.0 Hz. Find its maximum speed and maximum acceleration.
Solution:
1. ω = 2πf = 8π rad s⁻¹ ≈ 25.1 rad s⁻¹.
2. v_max = ωA = 25.1 × 0.05 ≈ 1.26 m s⁻¹.
3. a_max = ω²A = (25.1)² × 0.05 ≈ 31.6 m s⁻².

Checkpoint
Q: In SHM, where is the kinetic energy maximum and potential energy zero?
A) At maximum displacement x = ±A
B) At the equilibrium position x = 0
C) At x = A/2
D) Everywhere
Answer: B
Explain: At x = 0, speed is maximum (v_max = ωA) so E_k is maximum and E_p = ½mω²x² = 0.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-2', 'al-nie-2017-physics-1-3', '3.2 Types of wave motion', 'Progressive waves transfer energy without net matter transport as either transverse or longitudinal vibrations.', 'Core concept
A progressive wave propagates a disturbance carrying energy and momentum without transporting the medium itself.
Transverse waves (e.g. light, water surface waves, waves on a string) oscillate perpendicular to propagation and can be polarised.
Longitudinal waves (e.g. sound in air) oscillate parallel to propagation as compressions and rarefactions.

Key equation
Wave speed v = fλ = λ/T, where f is frequency, λ is wavelength, and T is period. Phase difference Δφ = (2π/λ)Δx.

Formula lab
Title: Wave speed
Formula: v = f λ
Op: wave_v
Out: Wave speed | m/s
Var: f | Frequency | Hz | 100 | 2000 | 100 | 500
Var: λ | Wavelength | m | 0.1 | 2.0 | 0.1 | 0.68

Worked example
Problem: A sound wave of frequency 680 Hz travels at 340 m s⁻¹. Find the phase difference between two points 0.125 m apart along the direction of travel.
Solution:
1. Wavelength λ = v / f = 340 / 680 = 0.50 m.
2. Phase difference Δφ = (2π / λ) Δx = (2π / 0.50) × 0.125 = π/2 rad (90°).

Checkpoint
Q: Which wave property proves that light is a transverse wave?
A) Reflection
B) Refraction
C) Diffraction
D) Polarisation
Answer: D
Explain: Only transverse waves can be polarised; longitudinal waves cannot.', 9, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-3', 'al-nie-2017-physics-1-3', '3.3 Properties of waves', 'Waves undergo reflection, refraction, diffraction, interference, and form stationary waves by superposition.', 'Core concept
Superposition principle: when two or more waves overlap, the resultant displacement equals the vector sum of individual displacements.

Key phenomena
Reflection reverses direction; refraction changes speed and wavelength (n₁ sin i = n₂ sin r, frequency stays constant); diffraction spreads waves through apertures comparable to λ.
Constructive interference occurs for path difference nλ; destructive interference for (n + ½)λ.
Stationary waves form when two identical waves travel in opposite directions, creating fixed nodes (zero amplitude) spaced λ/2 apart and antinodes midway between them.

Worked example
Problem: Two coherent sources emit waves of wavelength 0.04 m. At point P, the distances from the sources are 0.50 m and 0.60 m. Is interference at P constructive or destructive?
Solution:
1. Path difference Δx = 0.60 − 0.50 = 0.10 m.
2. Δx / λ = 0.10 / 0.04 = 2.5 = (2 + ½).
3. Since path difference is (n + ½)λ, interference at P is destructive.

Checkpoint
Q: What is the distance between two adjacent nodes in a stationary wave of wavelength λ?
A) λ
B) λ/2
C) λ/4
D) 2λ
Answer: B
Explain: Adjacent nodes (and adjacent antinodes) are separated by λ/2.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-4', 'al-nie-2017-physics-1-3', '3.4 Vibration of strings', 'Stretched strings vibrate in standing-wave harmonics whose frequencies depend on length, tension, and mass per unit length.', 'Core concept
A string of length l fixed at both ends supports stationary waves with nodes at both ends, so l = n(λₙ/2) for harmonic n = 1, 2, 3, ...

Key equations
Wave speed on a string: v = √(T/μ), where T is tension and μ is mass per unit length (kg m⁻¹).
Harmonic frequencies: fₙ = (n / 2l)√(T/μ) = n f₁, where f₁ is the fundamental frequency.

Practical focus
In a sonometer experiment, verify f ∝ 1/l at constant T by plotting f against 1/l (straight line through origin).

Worked example
Problem: A 0.80 m guitar string of mass 4.0 g is stretched to a tension of 180 N. Find its fundamental frequency.
Solution:
1. Mass per unit length μ = m / l = 0.0040 / 0.80 = 5.0 × 10⁻³ kg m⁻¹.
2. Wave speed v = √(T / μ) = √(180 / 0.005) = √36000 ≈ 189.7 m s⁻¹.
3. Fundamental f₁ = v / (2l) = 189.7 / (2 × 0.80) ≈ 118.6 Hz.

Checkpoint
Q: If the tension in a stretched string is quadrupled while length and μ remain constant, how does the fundamental frequency change?
A) Halves
B) Doubles
C) Quadruples
D) Unchanged
Answer: B
Explain: Since f₁ ∝ √T, quadrupling T multiplies f₁ by √4 = 2.', 10, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-5', 'al-nie-2017-physics-1-3', '3.5 Vibration of air columns', 'Closed and open pipes resonate at specific harmonics, with an end correction accounting for antinodes slightly beyond the open end.', 'Core concept
An open end of an air column is a displacement antinode (pressure node); a closed end is a displacement node (pressure antinode).

Key equations
Closed pipe (one end closed): only odd harmonics form, fₙ = (2k − 1)v / [4(l + e)], fundamental f₁ = v / [4(l + e)].
Open pipe (both ends open): all harmonics form, fₙ = nv / [2(l + 2e)], fundamental f₁ = v / [2(l + 2e)].
Here e ≈ 0.6r is the end correction.

Practical focus
Using a resonance tube with a tuning fork of known frequency f, measure two consecutive resonance lengths l₁ and l₂: λ/2 = l₂ − l₁, so v = 2f(l₂ − l₁) eliminates e.

Worked example
Problem: In a resonance tube experiment with a 512 Hz tuning fork, the first two resonances occur at air column lengths 15.8 cm and 49.0 cm. Find the speed of sound in air and the end correction.
Solution:
1. λ/2 = l₂ − l₁ = 49.0 − 15.8 = 33.2 cm → λ = 66.4 cm = 0.664 m.
2. v = f λ = 512 × 0.664 ≈ 340 m s⁻¹.
3. End correction: l₁ + e = λ/4 = 16.6 cm → e = 16.6 − 15.8 = 0.8 cm.

Checkpoint
Q: Which harmonics are present in a pipe closed at one end and open at the other?
A) All harmonics (1, 2, 3, ...)
B) Only even harmonics
C) Only odd harmonics (1, 3, 5, ...)
D) Only the fundamental
Answer: C
Explain: A node at the closed end and antinode at the open end restrict standing waves to odd multiples of λ/4.', 10, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-6', 'al-nie-2017-physics-1-3', '3.6 Doppler effect', 'Relative motion between a wave source and observer shifts the observed frequency.', 'Core concept
When a source and observer move toward each other, wavefronts are compressed and observed frequency increases; when they move apart, observed frequency decreases.

Key equation
f'' = f · (v ± v_o) / (v ∓ v_s)
where v is wave speed in the medium, v_o is observer speed, and v_s is source speed. Use top signs (+ numerator, − denominator) for approach and bottom signs for recession.

Exam focus
Check your sign choice intuitively: approaching must give f'' > f, receding must give f'' < f.

Formula lab
Title: Doppler (source approaching)
Formula: f'' = f × 340 / (340 − v_s)
Op: doppler_app
Out: Observed frequency | Hz
Var: f | Source frequency | Hz | 200 | 1000 | 50 | 500
Var: v_s | Source speed | m/s | 0 | 100 | 5 | 20

Worked example
Problem: An ambulance siren emits 700 Hz while moving toward a stationary listener at 20 m s⁻¹ (speed of sound = 340 m s⁻¹). Find the observed frequency.
Solution:
1. Source approaching stationary observer: f'' = f · v / (v − v_s).
2. f'' = 700 × 340 / (340 − 20) = 700 × 340 / 320 ≈ 743.8 Hz.

Checkpoint
Q: A train whistle sounds lower in pitch after the train passes a stationary observer because:
A) The speed of sound decreases
B) The wavefronts behind the train are stretched (larger apparent λ)
C) The amplitude drops
D) The train''s whistle changes frequency
Answer: B
Explain: As the source recedes, wavefronts spread out, increasing apparent wavelength and lowering observed frequency.', 10, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-7', 'al-nie-2017-physics-1-3', '3.7 Characteristics of sound', 'Pitch, loudness, and quality distinguish sounds; intensity obeys the inverse-square law and is measured on the decibel scale.', 'Core concept
Pitch depends on fundamental frequency, loudness depends on intensity (amplitude²), and quality (timbre) depends on the waveform and relative strengths of overtones.

Key equations
Intensity I = P / A = P / (4πr²) for a point source in free space (W m⁻²).
Intensity level β = 10 log₁₀(I / I₀) dB, where threshold of hearing I₀ = 10⁻¹² W m⁻².
Doubling intensity increases β by 3 dB; multiplying intensity by 10 increases β by 10 dB.

Worked example
Problem: At 2.0 m from a small loudspeaker, the sound intensity is 4.0 × 10⁻⁴ W m⁻². What is the intensity at 4.0 m?
Solution:
1. Intensity obeys inverse-square law: I ∝ 1/r².
2. Doubling distance (2.0 m → 4.0 m) reduces intensity by factor 2² = 4.
3. I₂ = 4.0 × 10⁻⁴ / 4 = 1.0 × 10⁻⁴ W m⁻².

Checkpoint
Q: Increasing the sound intensity by a factor of 100 increases the intensity level in decibels by:
A) 2 dB
B) 10 dB
C) 20 dB
D) 100 dB
Answer: C
Explain: Δβ = 10 log₁₀(100) = 10 × 2 = 20 dB.', 9, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-8', 'al-nie-2017-physics-1-3', '3.8 Electromagnetic waves', 'Electromagnetic waves are transverse oscillations of electric and magnetic fields travelling at c in vacuum.', 'Core concept
Electromagnetic (EM) waves consist of mutually perpendicular oscillating E and B fields, both perpendicular to the direction of travel. They require no medium and travel in vacuum at c = 3.0 × 10⁸ m s⁻¹.

EM spectrum (increasing frequency, decreasing wavelength)
Radio waves → Microwaves → Infrared → Visible light (400–700 nm) → Ultraviolet → X-rays → Gamma rays.
All obey c = fλ and E = hf.

Worked example
Problem: A radio station broadcasts at 100 MHz. Calculate the wavelength of its electromagnetic waves in vacuum (c = 3.0 × 10⁸ m s⁻¹).
Solution:
1. λ = c / f = (3.0 × 10⁸) / (100 × 10⁶) = 3.0 m.

Checkpoint
Q: Which electromagnetic radiation has the shortest wavelength?
A) Infrared
B) Ultraviolet
C) X-rays
D) Gamma rays
Answer: D
Explain: Gamma rays have the highest frequency and shortest wavelength in the EM spectrum.', 9, 8, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-9', 'al-nie-2017-physics-1-3', '3.9 Refraction of light (geometrical optics)', 'Light bends at boundaries according to Snell''s law, undergoing total internal reflection above the critical angle and forming images through lenses and prisms.', 'Core concept
Refractive index n = c/v. Snell''s law: n₁ sin θ₁ = n₂ sin θ₂. When light travels from denser to rarer medium (n₁ > n₂), total internal reflection occurs for θ₁ > θ_c where sin θ_c = n₂ / n₁.

Prisms and thin lenses
Prism deviation: D = i₁ + i₂ − A, with A = r₁ + r₂. At minimum deviation D_min: n = sin[(A + D_min)/2] / sin(A/2).
Thin lens equation (real-is-positive): 1/f = 1/u + 1/v; linear magnification m = v/u. Lens power P = 1/f (dioptres when f is in metres).

Practical focus
Determine glass refractive index via real/apparent depth, critical angle, or spectrometer minimum deviation.

Worked example
Problem: A glass block has refractive index 1.50. Calculate its critical angle in air (n_air = 1.00).
Solution:
1. sin θ_c = n_air / n_glass = 1.00 / 1.50 = 0.667.
2. θ_c = arcsin(0.667) ≈ 41.8°.

Checkpoint
Q: An object is placed 30 cm in front of a converging lens of focal length 20 cm. Where does the real image form?
A) 12 cm
B) 40 cm
C) 60 cm
D) 50 cm
Answer: C
Explain: 1/v = 1/f − 1/u = 1/20 − 1/30 = 1/60 → v = 60 cm.', 13, 9, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-10', 'al-nie-2017-physics-1-3', '3.10 Human eye and defects of vision', 'The eye focuses light onto the retina by accommodation; myopia and hypermetropia are corrected with diverging and converging lenses.', 'Core concept
For a normal eye, the near point (least distance of distinct vision) is D ≈ 25 cm and the far point is infinity. Accommodation adjusts the focal length of the eye lens via ciliary muscles.

Defects and corrections
Myopia (short-sightedness): far point is closer than infinity; image forms in front of retina. Corrected with a diverging (concave) lens of focal length f = −(far point).
Hypermetropia (long-sightedness): near point is farther than 25 cm; image forms behind retina. Corrected with a converging (convex) lens placing an object at 25 cm to form a virtual image at the person''s near point.

Worked example
Problem: A myopic person cannot see objects clearly beyond 2.0 m. What power lens is needed to see distant objects clearly?
Solution:
1. Object at u = ∞ should form virtual image at far point v = −2.0 m.
2. 1/f = 1/∞ + 1/(−2.0) = −0.50 D.
3. A diverging lens of power −0.50 D (f = −2.0 m) is required.

Checkpoint
Q: Which lens corrects hypermetropia (long-sightedness)?
A) Diverging lens
B) Converging lens
C) Cylindrical lens
D) Plane glass
Answer: B
Explain: Hypermetropia focuses near objects behind the retina; a converging lens adds focusing power.', 9, 10, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-11', 'al-nie-2017-physics-1-3', '3.11 Optical instruments', 'Simple microscopes, compound microscopes, and astronomical telescopes increase angular magnification at the eye.', 'Core concept
Angular magnification M = β / α, where β is the angle subtended at the eye by the final image and α is the angle subtended by the object at the near point (or naked eye for distant objects).

Key equations
Simple microscope (image at near point D): M = 1 + D/f; (at infinity): M = D/f.
Compound microscope (normal adjustment, image at D): M = (v_o / u_o)(1 + D / f_e).
Astronomical telescope (normal adjustment, image at infinity): M = f_o / f_e, tube length = f_o + f_e.

Worked example
Problem: An astronomical telescope in normal adjustment has objective focal length 80 cm and eyepiece focal length 4.0 cm. Find its angular magnification and tube length.
Solution:
1. Angular magnification M = f_o / f_e = 80 / 4.0 = 20.
2. Tube length L = f_o + f_e = 80 + 4.0 = 84 cm.

Checkpoint
Q: In a compound microscope, which lens has the shorter focal length?
A) Objective lens
B) Eyepiece lens
C) Both have equal focal length
D) Neither
Answer: A
Explain: The objective has a very short focal length to produce high linear magnification; the eyepiece acts as a magnifying glass.', 11, 11, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-1', 'al-nie-2017-physics-1-4', '4.1 Temperature and thermometry', 'Temperature measures thermal equilibrium; thermometric properties define empirical and thermodynamic Kelvin scales.', 'Core concept
Zeroth law of thermodynamics: if A is in thermal equilibrium with B, and B with C, then A and C are at the same temperature. Heat flows spontaneously from higher to lower temperature.

Key equations
Kelvin scale: T(K) = θ(°C) + 273.15.
Triple point of water is defined at 273.16 K (0.01 °C).
On a constant-volume gas thermometer, T = 273.16 × (P / P_tr).

Worked example
Problem: A constant-volume gas thermometer reads 40.0 kPa at the triple point of water (273.16 K) and 54.6 kPa in an oil bath. Find the bath temperature in Kelvin.
Solution:
1. T = 273.16 × (P / P_tr) = 273.16 × (54.6 / 40.0) ≈ 372.9 K (99.7 °C).

Checkpoint
Q: What is 27 °C on the thermodynamic Kelvin scale?
A) 246.15 K
B) 273.15 K
C) 300.15 K
D) 327.15 K
Answer: C
Explain: T(K) = θ(°C) + 273.15 = 27 + 273.15 = 300.15 K.', 9, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-2', 'al-nie-2017-physics-1-4', '4.2 Thermal expansion of solids and liquids', 'Solids and liquids expand on heating according to linear, area, and volume expansivities.', 'Core concept
Increased thermal vibration increases average interatomic separation, causing solids and liquids to expand when heated.

Key equations
Linear expansion: Δl = α l₀ ΔT.
Area expansion: ΔA = β A₀ ΔT, where β ≈ 2α.
Volume expansion: ΔV = γ V₀ ΔT, where γ ≈ 3α.
For a liquid in a vessel: γ_real = γ_apparent + γ_vessel.
Thermal stress when expansion is prevented: σ = E α ΔT.

Worked example
Problem: A steel rail of length 20.0 m is laid at 15 °C. How much does it expand if the temperature rises to 45 °C? (α_steel = 1.2 × 10⁻⁵ K⁻¹)
Solution:
1. ΔT = 45 − 15 = 30 K.
2. Δl = α l₀ ΔT = 1.2 × 10⁻⁵ × 20.0 × 30 = 7.2 × 10⁻³ m = 7.2 mm.

Checkpoint
Q: If a metal''s linear expansivity is α, its volume expansivity γ is approximately:
A) α
B) 2α
C) 3α
D) α³
Answer: C
Explain: Volume expands in three perpendicular dimensions, so γ ≈ 3α.', 10, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-3', 'al-nie-2017-physics-1-4', '4.3 Gas laws', 'Boyle''s, Charles''s, and pressure laws combine into the ideal gas equation pV = nRT.', 'Core concept
An ideal gas obeys pV = nRT = Nk_B T, where n is moles, R = 8.31 J mol⁻¹ K⁻¹, N is number of molecules, and k_B = R / N_A = 1.38 × 10⁻²³ J K⁻¹.

Special cases (fixed mass)
Boyle''s law (constant T): p₁V₁ = p₂V₂.
Charles''s law (constant p): V₁/T₁ = V₂/T₂.
Pressure law (constant V): p₁/T₁ = p₂/T₂.
Always convert temperature to Kelvin before applying any gas law.

Formula lab
Title: Ideal gas pressure
Formula: P = n R T / V
Op: ideal_p
Out: Pressure | Pa
Var: n | Moles (n) | mol | 1 | 10 | 1 | 2
Var: V | Volume (V) | m³ | 0.05 | 1.0 | 0.05 | 0.1
Var: T | Temperature (T) | K | 200 | 600 | 50 | 300

Worked example
Problem: A fixed mass of gas at 27 °C and 100 kPa has volume 2.0 L. If heated to 327 °C at constant pressure, find the new volume.
Solution:
1. T₁ = 27 + 273 = 300 K; T₂ = 327 + 273 = 600 K.
2. Charles''s law: V₂ = V₁ (T₂ / T₁) = 2.0 × (600 / 300) = 4.0 L.

Checkpoint
Q: In pV = nRT, doubling both the Kelvin temperature and the volume of a fixed amount of ideal gas causes pressure to:
A) Double
B) Halve
C) Stay the same
D) Quadruple
Answer: C
Explain: P = nRT/V; multiplying both T and V by 2 cancels out, leaving P unchanged.', 10, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-4', 'al-nie-2017-physics-1-4', '4.4 Kinetic theory of gases', 'Microscopic molecular collisions explain macroscopic gas pressure and link average translational kinetic energy to Kelvin temperature.', 'Core concept
Kinetic theory assumes point-mass molecules in random elastic motion with negligible intermolecular forces except during brief collisions.

Key equations
Pressure: p = (1/3) ρ c_rms² = (1/3)(Nm/V) c_rms².
Mean translational kinetic energy per molecule: ½m c_rms² = (3/2) k_B T.
Root-mean-square speed: c_rms = √(3k_B T / m) = √(3RT / M).
Internal energy of n moles of monatomic ideal gas: U = (3/2) nRT.

Worked example
Problem: At 300 K, the r.m.s. speed of oxygen molecules is 484 m s⁻¹. Estimate the r.m.s. speed at 1200 K.
Solution:
1. Since c_rms = √(3RT/M), c_rms ∝ √T.
2. Temperature increases by factor 1200 / 300 = 4, so c_rms doubles: 484 × 2 = 968 m s⁻¹.

Checkpoint
Q: The average translational kinetic energy of an ideal gas molecule depends only on:
A) Pressure
B) Volume
C) Molar mass
D) Absolute temperature
Answer: D
Explain: ½m c_rms² = (3/2) k_B T depends solely on Kelvin temperature T.', 11, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-5', 'al-nie-2017-physics-1-4', '4.5 Heat capacity and heat exchange', 'Specific heat capacity quantifies energy needed per kilogram per kelvin; calorimetry balances heat lost and gained.', 'Core concept
Heat capacity C = Q / ΔT (J K⁻¹). Specific heat capacity c = Q / (m ΔT) (J kg⁻¹ K⁻¹).

Method of mixtures
In an insulated calorimeter: heat lost by hot body = heat gained by cold body + heat gained by calorimeter.
Electrical method: IVt = mc ΔT + h (cooling correction).

Exam focus
When using Newton''s law of cooling or cooling correction, ensure temperature excess above surroundings is small.

Worked example
Problem: 0.50 kg of water at 20 °C is heated by an immersion heater rated at 1000 W for 2.0 minutes (c = 4200 J kg⁻¹ K⁻¹). Neglecting losses, find the final temperature.
Solution:
1. Energy supplied Q = Pt = 1000 × 120 = 1.20 × 10⁵ J.
2. ΔT = Q / (mc) = 1.20 × 10⁵ / (0.50 × 4200) ≈ 57.1 K.
3. Final temperature = 20 + 57.1 = 77.1 °C.

Checkpoint
Q: Why is water used as a coolant in car radiators?
A) Low density
B) High specific heat capacity
C) Low boiling point
D) High thermal conductivity
Answer: B
Explain: Water''s high specific heat capacity (4200 J kg⁻¹ K⁻¹) lets it absorb large heat energy with a small temperature rise.', 10, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-6', 'al-nie-2017-physics-1-4', '4.6 Change of state and latent heat', 'Latent heat supplies energy to overcome intermolecular bonds during melting or vaporisation at constant temperature.', 'Core concept
During a phase change (solid ↔ liquid or liquid ↔ gas), supplied thermal energy changes potential energy rather than average molecular kinetic energy, so temperature remains constant.

Key equations
Q = mL, where L is specific latent heat (J kg⁻¹): L_f for fusion, L_v for vaporisation.
Typically L_v ≫ L_f because vaporisation completely separates molecules against intermolecular forces and does work p ΔV against atmospheric pressure.

Worked example
Problem: Calculate the heat needed to convert 0.20 kg of ice at 0 °C into water at 50 °C (L_f = 3.34 × 10⁵ J kg⁻¹, c_water = 4200 J kg⁻¹ K⁻¹).
Solution:
1. Melt ice at 0 °C: Q₁ = m L_f = 0.20 × 3.34 × 10⁵ = 66,800 J.
2. Warm water 0 °C → 50 °C: Q₂ = m c ΔT = 0.20 × 4200 × 50 = 42,000 J.
3. Total Q = 66,800 + 42,000 = 1.088 × 10⁵ J.

Checkpoint
Q: During boiling at constant pressure, supplied thermal energy goes into:
A) Increasing average molecular kinetic energy
B) Increasing molecular speed
C) Overcoming intermolecular attraction and doing expansion work
D) Raising the thermometer reading
Answer: C
Explain: Latent heat increases potential energy and does pΔV work while temperature (and mean KE) stays constant.', 10, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-7', 'al-nie-2017-physics-1-4', '4.7 Vapour and humidity', 'Saturated vapour pressure depends only on temperature; relative humidity compares actual vapour pressure to SVP.', 'Core concept
A vapour in dynamic equilibrium with its liquid exerts saturated vapour pressure (SVP), which increases with temperature and is independent of container volume (as long as liquid remains). Boiling occurs when SVP equals external atmospheric pressure.

Key equations
Relative humidity (RH) = (actual vapour pressure / SVP at same temperature) × 100% = (SVP at dew point / SVP at room temperature) × 100%.

Exam focus
Unsaturated vapour obeys the ideal gas law; saturated vapour does not obey Boyle''s law when compressed at constant temperature because vapour condenses.

Worked example
Problem: On a day when room temperature is 30 °C (SVP = 31.8 mmHg), the dew point is 20 °C (SVP = 17.5 mmHg). Find the relative humidity.
Solution:
1. RH = (SVP at dew point / SVP at room temperature) × 100%.
2. RH = (17.5 / 31.8) × 100% ≈ 55.0%.

Checkpoint
Q: If saturated vapour in contact with its liquid is compressed slowly at constant temperature, its pressure:
A) Doubles
B) Halves
C) Remains constant (some vapour condenses)
D) Drops to zero
Answer: C
Explain: SVP depends only on temperature; compressing forces excess vapour to condense so pressure stays constant.', 10, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-8', 'al-nie-2017-physics-1-4', '4.8 Thermodynamics', 'The first law of thermodynamics relates heat supplied, internal energy change, and work done by a gas.', 'Core concept
First law of thermodynamics: ΔQ = ΔU + ΔW, where ΔQ is heat supplied to the system, ΔU is increase in internal energy, and ΔW = p ΔV is work done by the system (area under a p–V curve).

Key processes
Isobaric (constant p): W = p(V₂ − V₁).
Isochoric (constant V): W = 0, so ΔQ = ΔU = n C_v ΔT.
Isothermal (constant T): ΔU = 0, so ΔQ = ΔW = nRT ln(V₂/V₁).
Adiabatic (ΔQ = 0): ΔU = −ΔW, and pV^γ = constant, with C_p − C_v = R and γ = C_p / C_v.

Worked example
Problem: A gas absorbs 500 J of heat while expanding at constant pressure of 1.0 × 10⁵ Pa from 2.0 × 10⁻³ m³ to 4.0 × 10⁻³ m³. Find the change in internal energy.
Solution:
1. Work done by gas ΔW = p ΔV = 1.0 × 10⁵ × (4.0 − 2.0) × 10⁻³ = 200 J.
2. First law: ΔU = ΔQ − ΔW = 500 − 200 = +300 J.

Checkpoint
Q: In an isothermal expansion of an ideal gas, which quantity is zero?
A) Heat absorbed ΔQ
B) Work done ΔW
C) Change in internal energy ΔU
D) Pressure change ΔP
Answer: C
Explain: Internal energy of an ideal gas depends only on temperature, so at constant T, ΔU = 0.', 11, 8, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-9', 'al-nie-2017-physics-1-4', '4.9 Heat transfer', 'Thermal energy transfers by conduction, convection, and radiation; steady-state conduction follows Fourier''s law.', 'Core concept
Conduction transfers heat through lattice vibrations and free electrons without bulk motion; convection involves bulk fluid movement; radiation transfers energy via electromagnetic waves even through vacuum.

Key equations
Steady-state conduction: dQ/dt = −k A (dT/dx), where k is thermal conductivity (W m⁻¹ K⁻¹).
For rods in series, the same heat current dQ/dt flows through each section in steady state.
Newton''s law of cooling: rate of heat loss is proportional to temperature excess (T − T₀) for small excesses.

Worked example
Problem: A copper rod of cross-sectional area 2.0 × 10⁻⁴ m² and length 0.50 m has ends kept at 100 °C and 20 °C (k = 400 W m⁻¹ K⁻¹). Find the steady-state heat flow rate.
Solution:
1. dQ/dt = k A ΔT / L = 400 × 2.0 × 10⁻⁴ × (100 − 20) / 0.50.
2. dQ/dt = 400 × 2.0 × 10⁻⁴ × 160 = 12.8 W.

Checkpoint
Q: Which heat transfer mechanism does not require a material medium?
A) Conduction
B) Convection
C) Radiation
D) Advection
Answer: C
Explain: Thermal radiation travels as electromagnetic waves, even through a vacuum.', 10, 9, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-5-1', 'al-nie-2017-physics-1-5', '5.1 Newton''s law of gravitation and gravitational field', 'Gravitational force between point masses obeys an inverse-square law, defining gravitational field strength and potential.', 'Core concept
Newton''s law of universal gravitation: every pair of point masses M and m separated by distance r attracts each other with force F = G M m / r², where G = 6.67 × 10⁻¹¹ N m² kg⁻².

Key equations
Gravitational field strength: g = F/m = GM / r² (N kg⁻¹ or m s⁻²).
Gravitational potential: V = −GM / r (J kg⁻¹, zero at infinity).
Gravitational potential energy: U = mV = −GMm / r.

Exam focus
Gravitational potential is always negative and increases (becomes less negative) as r increases toward infinity.

Formula lab
Title: Gravitational field strength
Formula: g = G M / r²
Op: grav_g
Out: Field strength g | m/s²
Var: M | Mass (×10²⁴ kg) | ×10²⁴ kg | 1 | 20 | 1 | 6
Var: r | Distance (×10⁶ m) | ×10⁶ m | 2 | 20 | 1 | 6.4

Worked example
Problem: Find the gravitational field strength at a distance of 2R from the centre of Earth (radius R), given surface gravity g₀ = 9.8 m s⁻².
Solution:
1. g = GM / r² ∝ 1/r².
2. At r = 2R, g = g₀ / 2² = 9.8 / 4 = 2.45 m s⁻².

Checkpoint
Q: Where is the gravitational potential defined as zero?
A) At the centre of the Earth
B) At the Earth''s surface
C) At infinity
D) Halfway to the Moon
Answer: C
Explain: By convention, gravitational potential V = −GM/r approaches 0 as r → ∞.', 11, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-5-2', 'al-nie-2017-physics-1-5', '5.2 Earth''s gravitational field and satellites', 'Orbital motion balances gravitational attraction with centripetal force, yielding orbital speed, period, and escape velocity.', 'Core concept
Outside a uniform spherical Earth of mass M and radius R, gravity acts as if all mass were at the centre: g₀ = GM / R² ≈ 9.81 m s⁻², and at height h, g = g₀ R² / (R + h)².

Key equations
Circular orbit at radius r = R + h: GMm / r² = mv² / r → orbital speed v = √(GM / r).
Orbital period: T² = (4π² / GM) r³ (Kepler''s third law).
Geostationary satellite: orbits above the equator, west-to-east, with T = 24 hours.
Escape velocity from Earth''s surface: ½mv_e² = GMm / R → v_e = √(2GM / R) = √(2g₀R) ≈ 11.2 km s⁻¹.

Worked example
Problem: A satellite orbits Earth at height h = R above Earth''s surface (R = 6400 km, g₀ = 9.8 m s⁻²). Find its orbital speed.
Solution:
1. Orbit radius r = R + h = 2R.
2. v = √(GM / r) = √(g₀ R² / 2R) = √(g₀ R / 2).
3. v = √(9.8 × 6.4 × 10⁶ / 2) ≈ 5.60 × 10³ m s⁻¹ (5.60 km s⁻¹).

Checkpoint
Q: What is the orbital period of a geostationary satellite?
A) 12 hours
B) 24 hours
C) 365 days
D) 90 minutes
Answer: B
Explain: A geostationary satellite orbits above the equator west-to-east with period 24 hours to match Earth''s rotation.', 11, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-1', 'al-nie-2017-physics-1-6', '6.1 Electrostatic force and field', 'Coulomb''s law gives the force between point charges; electric field strength is force per unit positive test charge.', 'Core concept
Coulomb''s law: the electrostatic force between point charges Q₁ and Q₂ separated by r in a medium of permittivity ε is F = Q₁Q₂ / (4πεr²), where ε = ε₀εᵣ and 1/(4πε₀) ≈ 9.0 × 10⁹ N m² C⁻².

Key equations
Electric field strength: E = F/q = Q / (4πεr²) (N C⁻¹ or V m⁻¹).
Uniform field between parallel plates separated by d at potential difference V: E = V/d.
Electric field lines start on positive charges, end on negative charges, and never cross.

Formula lab
Title: Coulomb''s law
Formula: F = k Q₁ Q₂ / r²
Op: coulomb
Out: Force | N
Var: Q₁ | Charge 1 (μC) | μC | 1 | 20 | 1 | 4
Var: Q₂ | Charge 2 (μC) | μC | 1 | 20 | 1 | 5
Var: r | Distance | m | 0.1 | 2.0 | 0.1 | 0.3

Worked example
Problem: Two point charges +3.0 μC and −4.0 μC are 0.30 m apart in air. Find the magnitude of the electrostatic force between them.
Solution:
1. F = (9.0 × 10⁹) × (3.0 × 10⁻⁶) × (4.0 × 10⁻⁶) / (0.30)².
2. F = 0.108 / 0.09 = 1.2 N (attractive).

Checkpoint
Q: Parallel metal plates 5.0 mm apart have a potential difference of 200 V. What is the electric field strength between them?
A) 1000 V m⁻¹
B) 40,000 V m⁻¹
C) 40 V m⁻¹
D) 0.025 V m⁻¹
Answer: B
Explain: E = V / d = 200 / (5.0 × 10⁻³) = 40,000 V m⁻¹.', 10, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-2', 'al-nie-2017-physics-1-6', '6.2 Electric flux and Gauss''s theorem', 'Total electric flux through a closed surface is proportional to the enclosed charge.', 'Core concept
Electric flux through a small area ΔA with outward normal at angle θ to electric field E is ΔΦ = E ΔA cos θ.

Gauss''s theorem
The total electric flux through any closed Gaussian surface equals the net enclosed charge divided by permittivity:
Φ = Σ E ΔA cos θ = Q_enclosed / ε.

Applications
Infinite line charge (linear density λ): E = λ / (2πεr).
Infinite plane sheet (surface density σ): E = σ / (2ε).
Charged conducting sphere (radius R): E = 0 inside (r < R), and E = Q / (4πεr²) outside (r ≥ R).

Worked example
Problem: A point charge of +8.85 μC sits at the centre of a spherical Gaussian surface of radius 0.50 m in vacuum (ε₀ = 8.85 × 10⁻¹² F m⁻¹). Find the total electric flux through the sphere.
Solution:
1. By Gauss''s theorem, Φ = Q_enclosed / ε₀.
2. Φ = (8.85 × 10⁻⁶) / (8.85 × 10⁻¹²) = 1.0 × 10⁶ N m² C⁻¹.

Checkpoint
Q: Inside a hollow uniformly charged conducting sphere in electrostatic equilibrium, the electric field is:
A) Proportional to r
B) Proportional to 1/r²
C) Zero everywhere
D) Equal to σ/ε₀
Answer: C
Explain: Any Gaussian surface inside encloses zero charge, so E = 0 everywhere inside.', 10, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-3', 'al-nie-2017-physics-1-6', '6.3 Electric potential and potential energy', 'Electric potential is work done per unit positive charge from infinity; equipotentials are always perpendicular to field lines.', 'Core concept
Electric potential V at a point is the work done per unit positive charge in bringing a small test charge from infinity to that point without acceleration (unit: volt, 1 V = 1 J C⁻¹).

Key equations
Point charge: V = Q / (4πεr).
Potential energy of two charges: U = qV = Qq / (4πεr).
Relation between field and potential: E = −dV/dr (field points toward decreasing potential).
Inside a charged conductor in electrostatic equilibrium, V is constant everywhere and E = 0.

Worked example
Problem: How much work is done in moving a +2.0 μC charge from a point at +10 V to a point at +60 V?
Solution:
1. W = q ΔV = (2.0 × 10⁻⁶) × (60 − 10) = 1.0 × 10⁻⁴ J.

Checkpoint
Q: What is the angle between equipotential surfaces and electric field lines?
A) 0°
B) 45°
C) 90°
D) 180°
Answer: C
Explain: Moving along an equipotential requires zero work (W = qE Δx cos θ = 0), so E is always perpendicular (90°) to equipotentials.', 10, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-4', 'al-nie-2017-physics-1-6', '6.4 Capacitors', 'Capacitors store electrical energy in an electric field; capacitance depends on geometry and dielectric permittivity.', 'Core concept
Capacitance C = Q / V (farad, F = C V⁻¹). For a parallel-plate capacitor of area A, separation d, and relative permittivity εᵣ: C = ε₀εᵣ A / d.

Key equations
Energy stored: E = ½CV² = ½QV = Q² / (2C).
Capacitors in parallel: C_eq = C₁ + C₂ + ... (same V).
Capacitors in series: 1/C_eq = 1/C₁ + 1/C₂ + ... (same Q).
RC charging/discharging time constant: τ = RC; during discharge, Q = Q₀ e^(−t/RC).

Formula lab
Title: Energy in a capacitor
Formula: E = ½ C V²
Op: cap_energy
Out: Stored energy | J
Var: C | Capacitance (μF) | μF | 10 | 500 | 10 | 100
Var: V | Voltage | V | 2 | 50 | 2 | 12

Worked example
Problem: A 4.0 μF capacitor and a 12 μF capacitor are connected in series across a 24 V battery. Find the charge on each capacitor.
Solution:
1. 1/C_eq = 1/4.0 + 1/12 = 4/12 → C_eq = 3.0 μF.
2. Charge Q = C_eq V = 3.0 μF × 24 V = 72 μC on each capacitor.

Checkpoint
Q: In an RC circuit, after one time constant t = RC during discharge, the remaining charge is approximately:
A) 50% of Q₀
B) 37% of Q₀
C) 63% of Q₀
D) 10% of Q₀
Answer: B
Explain: Q = Q₀ e⁻¹ ≈ 0.368 Q₀ (37%).', 11, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-7-1', 'al-nie-2017-physics-1-7', '7.1 Force on currents and moving charges', 'A magnetic field exerts a perpendicular force on moving charges and current-carrying conductors.', 'Core concept
Magnetic flux density B is measured in tesla (T = N A⁻¹ m⁻¹). A conductor of length l carrying current I at angle θ to B experiences force F = B I l sin θ, with direction given by Fleming''s left-hand rule.

Moving charges
A charge q moving with velocity v at angle θ to B experiences Lorentz force F = Bqv sin θ.
When v ⊥ B, the charge moves in a circle of radius r = mv / (Bq) with period T = 2πm / (Bq), independent of speed.
Velocity selector (crossed E and B fields): qE = Bqv → v = E/B.

Formula lab
Title: Magnetic force on wire
Formula: F = B I l
Op: mul3
Out: Force | N
Var: B | Flux density | T | 0.1 | 2.0 | 0.1 | 0.5
Var: I | Current | A | 1 | 20 | 1 | 4
Var: l | Wire length | m | 0.1 | 2.0 | 0.1 | 0.5

Worked example
Problem: An electron (q = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg) enters a 0.010 T magnetic field perpendicularly at 2.0 × 10⁶ m s⁻¹. Find the radius of its circular path.
Solution:
1. r = mv / (Bq) = (9.1 × 10⁻³¹ × 2.0 × 10⁶) / (0.010 × 1.6 × 10⁻¹⁹).
2. r = 1.82 × 10⁻²⁴ / 1.6 × 10⁻²¹ ≈ 1.14 × 10⁻³ m (1.14 mm).

Checkpoint
Q: A charged particle enters a uniform magnetic field parallel to the field lines (θ = 0°). What is the magnetic force on it?
A) Bqv
B) Zero
C) Bqv/2
D) Centripetal force
Answer: B
Explain: F = Bqv sin 0° = 0; magnetic force acts only on velocity components perpendicular to B.', 11, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-7-2', 'al-nie-2017-physics-1-7', '7.2 Magnetic fields produced by currents', 'Electric currents generate magnetic fields whose magnitude and direction follow the Biot–Savart and right-hand grip rules.', 'Core concept
Moving charges and steady currents produce magnetic fields circling the current according to the right-hand grip rule.

Key equations (in vacuum / air, μ₀ = 4π × 10⁻⁷ T m A⁻¹)
Long straight wire at perpendicular distance r: B = μ₀I / (2πr).
Centre of circular coil (N turns, radius r): B = μ₀NI / (2r).
Inside a long solenoid (n turns per unit length): B = μ₀nI.
Force per unit length between two parallel wires separated by d: F/l = μ₀I₁I₂ / (2πd) (attractive for same direction).

Worked example
Problem: A long solenoid has 500 turns over a length of 0.25 m and carries 2.0 A. Find the magnetic flux density inside its core (μ₀ = 4π × 10⁻⁷ T m A⁻¹).
Solution:
1. Turns per unit length n = N / l = 500 / 0.25 = 2000 m⁻¹.
2. B = μ₀ n I = (4π × 10⁻⁷) × 2000 × 2.0 ≈ 5.03 × 10⁻³ T (5.03 mT).

Checkpoint
Q: Two long parallel wires carry currents in the same direction. The magnetic force between them is:
A) Repulsive
B) Attractive
C) Zero
D) Upward
Answer: B
Explain: Parallel currents in the same direction attract; opposite currents repel.', 10, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-7-3', 'al-nie-2017-physics-1-7', '7.3 Torque on current loops', 'A current-carrying coil in a magnetic field experiences a torque proportional to current, area, turns, and flux density.', 'Core concept
Opposite sides of a rectangular coil carrying current I in a uniform magnetic field B experience equal and opposite forces forming a couple.

Key equations
Torque: τ = B I A N cos α (where α is the angle between the plane of the coil and B) = B I A N sin θ (where θ is the angle between the normal to the coil and B).
This principle drives moving-coil galvanometers (radial field keeps τ = BIAN proportional to I, balanced by hairspring torque kφ) and DC electric motors.

Worked example
Problem: A rectangular coil of 50 turns and area 0.020 m² carries 3.0 A in a uniform 0.40 T field. Find the maximum torque on the coil.
Solution:
1. Maximum torque occurs when the plane of the coil is parallel to B (α = 0°, cos α = 1).
2. τ_max = B I A N = 0.40 × 3.0 × 0.020 × 50 = 1.2 N m.

Checkpoint
Q: Why do moving-coil galvanometers use curved pole pieces and a soft-iron cylinder?
A) To reduce coil resistance
B) To create a radial magnetic field so torque is proportional to current
C) To increase eddy currents
D) To eliminate hairspring torque
Answer: B
Explain: A radial field keeps the coil plane parallel to B at all angles, making deflection strictly proportional to current.', 10, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-1', 'al-nie-2017-physics-1-8', '8.1 Current, resistance and Ohm''s law', 'Electric current is charge flow rate; resistance depends on resistivity, length, area, and temperature.', 'Core concept
Current I = dQ/dt = nAvq, where n is charge-carrier density, A is cross-sectional area, v is drift velocity, and q is carrier charge.
Ohm''s law: for a metallic conductor at constant temperature, current is directly proportional to potential difference (V = IR).

Key equations
Resistance: R = ρl / A, where ρ is resistivity (Ω m).
Temperature dependence: R_θ = R₀(1 + αθ).
Resistors in series: R_eq = R₁ + R₂ + ...
Resistors in parallel: 1/R_eq = 1/R₁ + 1/R₂ + ...

Formula lab
Title: Ohm''s law
Formula: I = V / R
Op: div
Out: Current | A
Var: V | Voltage | V | 1 | 24 | 1 | 12
Var: R | Resistance | Ω | 1 | 20 | 1 | 4

Worked example
Problem: A copper wire of length 2.0 m and cross-sectional area 1.0 × 10⁻⁶ m² has resistivity 1.7 × 10⁻⁸ Ω m. Find its resistance.
Solution:
1. R = ρ l / A = (1.7 × 10⁻⁸ × 2.0) / (1.0 × 10⁻⁶) = 0.034 Ω.

Checkpoint
Q: If a wire is stretched uniformly to double its original length (volume constant), its resistance becomes:
A) 2R
B) 4R
C) R/2
D) R/4
Answer: B
Explain: Doubling length halves area (since V = Al is constant), so R = ρ(2l)/(A/2) = 4R.', 11, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-2', 'al-nie-2017-physics-1-8', '8.2 Energy and power in DC circuits', 'Electrical energy converts to heat or mechanical work at rate P = VI = I²R = V²/R.', 'Core concept
When charge Q moves through potential difference V, electrical energy transferred is W = VQ = VIt.

Key equations
Power: P = VI = I²R = V²/R (watts, W).
Commercial electrical energy unit: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.

Exam focus
Use I²R when comparing resistors in series (same I) and V²/R when comparing resistors in parallel (same V).

Worked example
Problem: A 230 V, 1000 W electric kettle is used for 15 minutes. How much electrical energy does it consume in kWh?
Solution:
1. Power = 1.0 kW; time = 15 / 60 = 0.25 h.
2. Energy = 1.0 kW × 0.25 h = 0.25 kWh (= 9.0 × 10⁵ J).

Checkpoint
Q: Two resistors R₁ = 2 Ω and R₂ = 6 Ω are connected in series. What is the ratio of power dissipated P₁ : P₂?
A) 1 : 3
B) 3 : 1
C) 1 : 9
D) 9 : 1
Answer: A
Explain: In series, current I is identical, so P = I²R ∝ R → 2 : 6 = 1 : 3.', 9, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-3', 'al-nie-2017-physics-1-8', '8.3 Electromotive force and internal resistance', 'Real cells have internal resistance r that drops terminal potential difference as current increases.', 'Core concept
Electromotive force (e.m.f., E) is the total energy supplied per unit charge by a source. Terminal potential difference V is the energy delivered to the external circuit per unit charge.

Key equations
E = I(R + r) → V = E − Ir.
Maximum power transfer to an external load R occurs when R = r, giving P_max = E² / (4r).

Practical focus
Plotting terminal V against I yields a straight line with y-intercept E and gradient −r.

Formula lab
Title: Terminal voltage
Formula: V = E − I r
Op: emf_v
Out: Terminal voltage | V
Var: E | Cell e.m.f. (E) | V | 3 | 24 | 1 | 12
Var: I | Current (I) | A | 0 | 5 | 0.5 | 2
Var: r | Internal res. (r) | Ω | 0.2 | 3.0 | 0.2 | 1.0

Worked example
Problem: A battery of e.m.f. 12 V and internal resistance 1.0 Ω is connected to a 5.0 Ω resistor. Find the current and terminal potential difference.
Solution:
1. I = E / (R + r) = 12 / (5.0 + 1.0) = 2.0 A.
2. Terminal p.d. V = E − Ir = 12 − (2.0 × 1.0) = 10 V.

Checkpoint
Q: When is maximum power delivered to an external resistor R by a cell of internal resistance r?
A) R = 0
B) R = r
C) R = 2r
D) R → ∞
Answer: B
Explain: Maximum power transfer occurs when load resistance matches internal resistance (R = r).', 10, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-4', 'al-nie-2017-physics-1-8', '8.4 Kirchhoff''s laws', 'Kirchhoff''s current and voltage laws solve multi-loop DC networks using charge and energy conservation.', 'Core concept
Kirchhoff''s First Law (junction rule, conservation of charge): at any junction, ΣI_in = ΣI_out.
Kirchhoff''s Second Law (loop rule, conservation of energy): around any closed loop, algebraic sum of e.m.f.s equals algebraic sum of IR drops (ΣE = ΣIR).

Exam focus
Assign current directions consistently at the start. If a solved current comes out negative, the actual current flows opposite to the assumed arrow.

Worked example
Problem: At a circuit junction, currents of 3.0 A and 2.5 A enter, while 1.8 A and I_x leave. Find I_x.
Solution:
1. By Kirchhoff''s First Law: ΣI_in = ΣI_out.
2. 3.0 + 2.5 = 1.8 + I_x → I_x = 5.5 − 1.8 = 3.7 A.

Checkpoint
Q: Kirchhoff''s Second Law (loop rule) is a direct consequence of conservation of:
A) Charge
B) Momentum
C) Energy
D) Mass
Answer: C
Explain: Summing e.m.f.s and potential drops around a closed loop reflects conservation of energy per unit charge.', 10, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-5', 'al-nie-2017-physics-1-8', '8.5 Electrical measuring instruments', 'Potentiometers, Wheatstone/metre bridges, ammeters, and voltmeters measure electrical quantities accurately.', 'Core concept
Ammeters (low resistance, connected in series) use a small parallel shunt S = I_g R_g / (I − I_g). Voltmeters (high resistance, connected in parallel) use a large series multiplier R_s = V/I_g − R_g.

Bridge and potentiometer methods
Balanced Wheatstone bridge: R₁/R₂ = R₃/R₄ (null galvanometer deflection).
Potentiometer: compares e.m.f.s without drawing current at balance, E₁/E₂ = l₁/l₂, and measures internal resistance r = R(l₁ − l₂)/l₂.

Worked example
Problem: In a potentiometer experiment, a standard cell of e.m.f. 1.50 V balances at 60.0 cm, and an unknown cell balances at 72.0 cm. Find the unknown e.m.f.
Solution:
1. E₂ / E₁ = l₂ / l₁ → E₂ = 1.50 × (72.0 / 60.0) = 1.80 V.

Checkpoint
Q: Why is a potentiometer more accurate than a moving-coil voltmeter for measuring a cell''s e.m.f.?
A) It has lower resistance
B) At null balance it draws zero current from the cell
C) It uses AC instead of DC
D) It measures internal resistance directly
Answer: B
Explain: Drawing zero current at balance means V = E − Ir = E with no internal-resistance voltage drop.', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-6', 'al-nie-2017-physics-1-8', '8.6 Electromagnetic induction and alternating current', 'Changing magnetic flux induces e.m.f. according to Faraday''s and Lenz''s laws, powering AC generators and transformers.', 'Core concept
Magnetic flux Φ = B A cos θ (weber, Wb); flux linkage NΦ.
Faraday''s law: magnitude of induced e.m.f. E = |d(NΦ)/dt|.
Lenz''s law: induced current opposes the change in flux producing it (energy conservation).

AC and transformers
Sinusoidal AC: V = V₀ sin ωt, with V_rms = V₀ / √2 and I_rms = I₀ / √2.
Ideal transformer: V_s / V_p = N_s / N_p = I_p / I_s (power V_p I_p = V_s I_s).
Self-inductance: E = −L (dI/dt); motional e.m.f. in a moving rod: E = Blv.

Worked example
Problem: An ideal transformer steps down 240 V AC to 12 V AC. If the secondary supplies 4.0 A, find the primary current and turns ratio N_p : N_s.
Solution:
1. N_p / N_s = V_p / V_s = 240 / 12 = 20 : 1.
2. Ideal power: V_p I_p = V_s I_s → I_p = (12 × 4.0) / 240 = 0.20 A.

Checkpoint
Q: Why is alternating current used for national grid power transmission at high voltage?
A) Transformers only work with AC, and high voltage lowers current and I²R line losses
B) AC travels faster than DC
C) High voltage reduces wire length
D) AC has zero resistance
Answer: A
Explain: Stepping up voltage reduces current (I = P/V), slashing I²R resistive heating in cables.', 12, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-1', 'al-nie-2017-physics-1-9', '9.1 Semiconductor diodes', 'p–n junction diodes conduct in forward bias and block in reverse bias, enabling rectification and voltage regulation.', 'Core concept
Intrinsic semiconductors (Si, Ge) have equal electrons and holes. Doping with pentavalent donors gives n-type (majority electrons); trivalent acceptors give p-type (majority holes).

Diode operation
Forward bias (p positive, n negative): depletion layer narrows and current rises sharply above ~0.7 V (Si).
Reverse bias: depletion layer widens, only tiny leakage current flows until breakdown.
Applications: half-wave and full-wave bridge rectifiers (with capacitor smoothing), Zener diodes for voltage regulation, LEDs, and photodiodes.

Worked example
Problem: A silicon diode (forward drop 0.7 V) is connected in series with a 430 Ω resistor across a 5.0 V DC supply. Find the circuit current.
Solution:
1. Voltage across resistor V_R = 5.0 − 0.7 = 4.3 V.
2. I = V_R / R = 4.3 / 430 = 0.010 A = 10 mA.

Checkpoint
Q: Which diode is designed to operate in reverse breakdown for voltage regulation?
A) LED
B) Photodiode
C) Zener diode
D) Rectifier diode
Answer: C
Explain: A Zener diode maintains a nearly constant reverse voltage across its terminals once breakdown is reached.', 10, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-2', 'al-nie-2017-physics-1-9', '9.2 Transistors', 'Bipolar junction transistors amplify small base currents into larger collector currents or act as electronic switches.', 'Core concept
An NPN (or PNP) bipolar junction transistor has three regions: heavily doped Emitter, thin lightly doped Base, and moderately doped Collector.

Key equations (common-emitter mode)
I_E = I_B + I_C.
Current gain β = I_C / I_B (typically 50–300).
Input threshold V_BE ≈ 0.7 V (silicon).
Switching: cut-off (I_B = 0, V_CE ≈ V_CC) vs saturation (large I_B, V_CE ≈ 0.2 V).

Worked example
Problem: An NPN transistor with current gain β = 120 has a base current of 25 μA. Find the collector current and emitter current.
Solution:
1. I_C = β I_B = 120 × 25 μA = 3000 μA = 3.0 mA.
2. I_E = I_B + I_C = 0.025 + 3.0 = 3.025 mA.

Checkpoint
Q: In an NPN transistor operating in the active region, which relation holds?
A) I_B = I_C + I_E
B) I_E = I_B + I_C
C) I_C = I_E + I_B
D) I_B > I_C
Answer: B
Explain: Emitter current supplies both the small base current and the large collector current: I_E = I_B + I_C.', 10, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-3', 'al-nie-2017-physics-1-9', '9.3 Operational amplifiers', 'Ideal op-amps have infinite open-loop gain and input impedance, enabling precise inverting and non-inverting amplifiers.', 'Core concept
An ideal operational amplifier has infinite open-loop voltage gain A_OL, infinite input resistance (zero input current), zero output resistance, and infinite bandwidth. With negative feedback, the inverting (−) and non-inverting (+) inputs are at virtually the same potential (V₋ ≈ V₊).

Key circuits
Inverting amplifier: V_out / V_in = −R_f / R_in.
Non-inverting amplifier: V_out / V_in = 1 + R_f / R₁.
Voltage follower: V_out = V_in.
Comparator (open-loop): V_out saturates to +V_sat if V₊ > V₋, or −V_sat if V₊ < V₋.

Formula lab
Title: Inverting op-amp
Formula: V_out = −(R_f / R_in) V_in
Op: opamp_inv
Out: Output V_out | V
Var: R_f | Feedback R_f | kΩ | 10 | 200 | 10 | 100
Var: R_in | Input R_in | kΩ | 5 | 50 | 5 | 10
Var: V_in | Input V_in | V | -2 | 2 | 0.5 | 0.5

Worked example
Problem: An inverting op-amp has R_in = 10 kΩ and R_f = 150 kΩ. If V_in = +0.40 V, find V_out.
Solution:
1. Closed-loop gain A_v = −R_f / R_in = −150 / 10 = −15.
2. V_out = −15 × 0.40 = −6.0 V.

Checkpoint
Q: Why is the inverting input (−) of an inverting op-amp with negative feedback called a "virtual earth"?
A) It is physically wired to ground
B) Infinite open-loop gain forces V₋ ≈ V₊ = 0 V
C) Output voltage is always zero
D) Feedback resistor is zero
Answer: B
Explain: With V₊ grounded and finite V_out, infinite gain means V₊ − V₋ ≈ 0, holding V₋ at 0 V.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-4', 'al-nie-2017-physics-1-9', '9.4 Logic gates and digital circuits', 'Boolean logic gates process binary states (0 and 1) to build combinational circuits and bistable memory elements.', 'Core concept
Digital circuits represent logic levels using voltage ranges (LOW = 0, HIGH = 1). Basic gates are NOT, AND, OR, NAND, NOR, and XOR.

Key rules
NAND and NOR are universal gates (any logic function can be built from either alone).
De Morgan''s laws: NOT(A · B) = (NOT A) + (NOT B); NOT(A + B) = (NOT A) · (NOT B).
SR flip-flop (latch): cross-coupled NOR or NAND gates store 1 bit of memory.

Worked example
Problem: Determine the output of a 2-input NAND gate followed by a NOT gate for inputs A = 1, B = 0.
Solution:
1. NAND(1, 0) = NOT(1 AND 0) = NOT(0) = 1.
2. NOT(1) = 0. (Together, NAND + NOT acts as an AND gate.)

Checkpoint
Q: Which two gates are called "universal gates" because either alone can build any logic function?
A) AND and OR
B) XOR and NOT
C) NAND and NOR
D) OR and NOT
Answer: C
Explain: Both NAND and NOR are functionally complete (any Boolean circuit can be built using only NANDs or only NORs).', 10, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-10-1', 'al-nie-2017-physics-1-10', '10.1 Elasticity of solids', 'Hooke''s law and Young''s modulus relate tensile stress to strain up to the proportional limit.', 'Core concept
Tensile stress σ = F / A (Pa); tensile strain ε = Δl / l₀ (dimensionless). Within the proportional limit, Hooke''s law states F = k Δl.

Key equations
Young''s modulus: E = stress / strain = (F l₀) / (A Δl) (Pa).
Elastic strain energy stored: U = ½ F Δl = ½ k (Δl)²; energy per unit volume = ½ σ ε.

Practical focus
In Searle''s apparatus, a reference wire compensates for temperature changes and support sagging.

Worked example
Problem: A steel wire of length 2.0 m and cross-sectional area 1.0 × 10⁻⁶ m² stretches by 1.0 mm under a 100 N load. Find Young''s modulus.
Solution:
1. Stress σ = F/A = 100 / 1.0 × 10⁻⁶ = 1.0 × 10⁸ Pa.
2. Strain ε = Δl/l₀ = 1.0 × 10⁻³ / 2.0 = 5.0 × 10⁻⁴.
3. E = σ/ε = 1.0 × 10⁸ / 5.0 × 10⁻⁴ = 2.0 × 10¹¹ Pa.

Checkpoint
Q: What does the area under a force–extension graph up to the elastic limit represent?
A) Young''s modulus
B) Breaking stress
C) Elastic strain energy stored
D) Tensile strain
Answer: C
Explain: Work done stretching the wire is ∫F dx = ½F Δl, the area under the F–Δl graph.', 10, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-10-2', 'al-nie-2017-physics-1-10', '10.2 Viscosity', 'Viscous drag opposes relative motion between fluid layers; spheres reach terminal velocity according to Stokes'' law.', 'Core concept
Viscosity is internal fluid friction. Newton''s law of viscosity: tangential stress F/A = η (dv/dy), where η is coefficient of viscosity (Pa s or N s m⁻²).

Key equations
Stokes'' law for a sphere of radius r moving at speed v: viscous drag F = 6π η r v.
Terminal velocity v_t when weight = upthrust + drag:
v_t = 2 r² (ρ_s − ρ_f) g / (9 η).
Poiseuille''s formula for laminar pipe flow: Q = π P r⁴ / (8 η l).

Worked example
Problem: A small steel sphere of radius 1.0 mm falls at terminal velocity 0.040 m s⁻¹ through oil of viscosity 0.90 Pa s. Find the viscous drag force.
Solution:
1. Stokes'' law: F = 6π η r v = 6π × 0.90 × (1.0 × 10⁻³) × 0.040.
2. F ≈ 6.79 × 10⁻⁴ N.

Checkpoint
Q: In Poiseuille''s equation Q = πPr⁴ / (8ηl), doubling the radius r of a pipe at constant pressure gradient multiplies volume flow rate Q by:
A) 2
B) 4
C) 8
D) 16
Answer: D
Explain: Flow rate Q is proportional to r⁴, so 2⁴ = 16.', 10, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-10-3', 'al-nie-2017-physics-1-10', '10.3 Surface tension', 'Surface tension arises from unbalanced cohesive forces at a liquid surface, causing excess pressure in drops and capillary rise.', 'Core concept
Surface tension T (or γ) is the force per unit length acting in the surface perpendicular to a line (N m⁻¹), numerically equal to surface energy per unit area (J m⁻²).

Key equations
Excess pressure inside a liquid drop (1 surface): ΔP = 2T / r.
Excess pressure inside a soap bubble (2 surfaces): ΔP = 4T / r.
Capillary rise: h = 2T cos θ / (r ρ g), where θ is contact angle (θ < 90° gives rise; θ > 90° like mercury gives depression).

Worked example
Problem: Water rises 3.0 cm in a clean glass capillary tube (θ = 0°, ρ = 1000 kg m⁻³, T = 0.073 N m⁻¹, g = 9.8 m s⁻²). Estimate the tube''s internal radius.
Solution:
1. h = 2T cos θ / (r ρ g) → r = 2T / (h ρ g).
2. r = (2 × 0.073) / (0.030 × 1000 × 9.8) ≈ 4.97 × 10⁻⁴ m ≈ 0.50 mm.

Checkpoint
Q: Why is excess pressure inside a soap bubble 4T/r rather than 2T/r?
A) Soap has twice the density of water
B) A soap bubble has two air–liquid surfaces (inner and outer)
C) Surface tension doubles in soap
D) Gravity doubles the pressure
Answer: B
Explain: Both the inner and outer spherical surfaces contribute 2T/r each, totalling 4T/r.', 11, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-1', 'al-nie-2017-physics-1-11', '11.1 Black body radiation', 'Black bodies emit continuous thermal spectra governed by Stefan–Boltzmann''s law and Wien''s displacement law.', 'Core concept
An ideal black body absorbs all incident radiation and emits a spectrum depending only on its absolute temperature T. Planck''s quantum hypothesis (E = hf) resolved the classical ultraviolet catastrophe.

Key equations
Stefan–Boltzmann law: total power emitted P = ε σ A T⁴, where σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴ (ε = 1 for black body).
Wien''s displacement law: λ_max T = constant ≈ 2.90 × 10⁻³ m K (hotter bodies peak at shorter wavelengths).

Worked example
Problem: A black body peaks at wavelength 500 nm at temperature T₁. If its temperature doubles to 2T₁, what is the new peak wavelength and how does total radiated power change?
Solution:
1. Wien''s law: λ_max T = constant → doubling T halves λ_max: 500 / 2 = 250 nm.
2. Stefan–Boltzmann law: P ∝ T⁴ → doubling T increases power by 2⁴ = 16 times.

Checkpoint
Q: Which law explains why a hotter star appears bluer than a cooler star?
A) Stefan–Boltzmann law
B) Wien''s displacement law
C) Planck''s law only
D) Coulomb''s law
Answer: B
Explain: Higher T shifts λ_max = b/T toward shorter (bluer) wavelengths.', 10, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-2', 'al-nie-2017-physics-1-11', '11.2 Photoelectric effect', 'Photons eject electrons from metal surfaces above a threshold frequency, confirming light''s particle nature.', 'Core concept
Wave theory could not explain why photoelectric emission is instantaneous, why a threshold frequency f₀ exists regardless of intensity, or why maximum kinetic energy depends only on frequency.

Einstein''s photoelectric equation
hf = Φ + E_k(max) = hf₀ + e V_s
where h = 6.63 × 10⁻³⁴ J s, Φ = hf₀ is work function, and V_s is stopping potential.
Plotting E_k(max) or eV_s against f gives a straight line of gradient h (or h/e) and x-intercept f₀.

Formula lab
Title: Photoelectric max KE
Formula: E_k(max) = h f − Φ
Op: photo_k
Out: Max KE | eV
Var: f | Frequency (×10¹⁴ Hz) | ×10¹⁴ Hz | 4 | 15 | 0.5 | 8
Var: Φ | Work function (Φ) | eV | 1.0 | 5.0 | 0.5 | 2.0

Worked example
Problem: Light of frequency 8.0 × 10¹⁴ Hz strikes a metal of work function 2.1 eV (h = 6.63 × 10⁻³⁴ J s, 1 eV = 1.6 × 10⁻¹⁹ J). Find the maximum kinetic energy of emitted photoelectrons in eV.
Solution:
1. Photon energy E = hf = 6.63 × 10⁻³⁴ × 8.0 × 10¹⁴ = 5.304 × 10⁻¹⁹ J.
2. In eV: E = 5.304 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ = 3.315 eV.
3. E_k(max) = 3.315 − 2.1 ≈ 1.22 eV.

Checkpoint
Q: Increasing the intensity of monochromatic light (above threshold frequency) in the photoelectric effect:
A) Increases maximum kinetic energy of each electron
B) Increases stopping potential
C) Increases the rate of photoelectron emission (photocurrent)
D) Lowers the threshold frequency
Answer: C
Explain: Higher intensity means more photons per second, ejecting more electrons per second without changing each photon''s energy hf.', 11, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-3', 'al-nie-2017-physics-1-11', '11.3 Wave-particle duality', 'Matter particles exhibit wave behaviour with de Broglie wavelength λ = h / p, verified by electron diffraction.', 'Core concept
Louis de Broglie proposed that every particle with momentum p = mv has an associated wavelength:
λ = h / p = h / (mv).

Key equation
For an electron of mass m_e and charge e accelerated through potential V:
½m_e v² = eV → p = √(2 m_e e V), so λ = h / √(2 m_e e V).
Electron diffraction through polycrystalline graphite confirms wave behaviour of electrons.

Worked example
Problem: Find the de Broglie wavelength of an electron accelerated from rest through 100 V (h = 6.63 × 10⁻³⁴ J s, m_e = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C).
Solution:
1. p = √(2 m_e e V) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 100) ≈ 5.40 × 10⁻²⁴ kg m s⁻¹.
2. λ = h / p = 6.63 × 10⁻³⁴ / 5.40 × 10⁻²⁴ ≈ 1.23 × 10⁻¹⁰ m (0.123 nm).

Checkpoint
Q: If the momentum of a particle is doubled, its de Broglie wavelength:
A) Doubles
B) Halves
C) Quadruples
D) Remains unchanged
Answer: B
Explain: λ = h/p is inversely proportional to momentum p.', 9, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-4', 'al-nie-2017-physics-1-11', '11.4 X-rays', 'Fast electrons striking a metal target produce continuous bremsstrahlung and characteristic line X-ray spectra.', 'Core concept
In an X-ray tube, thermionic electrons are accelerated through high voltage V (typically 20–100 kV) and strike a high-melting-point metal target (e.g. tungsten).

Key equations
Minimum cut-off wavelength (all electron kinetic energy becomes one photon):
eV = hf_max = hc / λ_min → λ_min = hc / (eV).
Continuous spectrum comes from deceleration (bremsstrahlung); sharp characteristic peaks arise from inner-shell electron transitions in target atoms.

Worked example
Problem: An X-ray tube operates at 50 kV. Calculate the minimum wavelength of the emitted X-rays (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m s⁻¹, e = 1.6 × 10⁻¹⁹ C).
Solution:
1. λ_min = hc / (eV) = (6.63 × 10⁻³⁴ × 3.0 × 10⁸) / (1.6 × 10⁻¹⁹ × 50,000).
2. λ_min = 1.989 × 10⁻²⁵ / 8.0 × 10⁻¹⁵ ≈ 2.49 × 10⁻¹¹ m (0.0249 nm).

Checkpoint
Q: In an X-ray spectrum, increasing the tube accelerating voltage V:
A) Leaves λ_min unchanged
B) Decreases λ_min (shifts cut-off to shorter wavelength)
C) Increases λ_min
D) Eliminates bremsstrahlung
Answer: B
Explain: Since λ_min = hc/(eV), higher voltage gives higher maximum photon energy and a shorter cut-off wavelength.', 10, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-5', 'al-nie-2017-physics-1-11', '11.5 Radioactivity', 'Unstable nuclei decay randomly and spontaneously by alpha, beta, or gamma emission following exponential decay.', 'Core concept
Radioactive decay is spontaneous (unaffected by temperature, pressure, or chemical state) and random.
Alpha (⁴₂He): A decreases by 4, Z by 2.
Beta-minus (⁰₋₁e): A unchanged, Z increases by 1.
Gamma (γ): excess nuclear energy emitted as high-frequency photon; A and Z unchanged.

Key equations
N = N₀ e^(−λt), Activity A = λN = A₀ e^(−λt) (becquerel, Bq = 1 decay s⁻¹).
Half-life: T_½ = ln(2) / λ ≈ 0.693 / λ. After n half-lives, N = N₀ / 2ⁿ.

Formula lab
Title: Radioactive decay
Formula: N = N₀ × (1/2)^(t / T_½)
Op: decay_n
Out: Remaining nuclei | ×10⁶
Var: N₀ | Initial (×10⁶) | ×10⁶ | 10 | 200 | 10 | 80
Var: T_½ | Half-life | h | 1 | 24 | 1 | 6
Var: t | Elapsed time | h | 0 | 48 | 3 | 12

Worked example
Problem: A radioactive sample has a half-life of 8.0 hours and initial activity 640 Bq. What is its activity after 24 hours?
Solution:
1. Number of half-lives n = 24 / 8.0 = 3.
2. A = A₀ / 2ⁿ = 640 / 2³ = 640 / 8 = 80 Bq.

Checkpoint
Q: When a nucleus emits a beta-minus (⁰₋₁e) particle, its atomic number Z and mass number A:
A) Z decreases by 2, A decreases by 4
B) Z increases by 1, A stays unchanged
C) Z decreases by 1, A stays unchanged
D) Both Z and A stay unchanged
Answer: B
Explain: A neutron converts to a proton + electron + antineutrino, so Z increases by 1 while total nucleons A stay constant.', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-6', 'al-nie-2017-physics-1-11', '11.6 Nuclear energy', 'Mass defect and binding energy explain energy release in nuclear fission of heavy nuclei and fusion of light nuclei.', 'Core concept
A nucleus has slightly less mass than the sum of its free protons and neutrons; this mass defect Δm corresponds to binding energy ΔE = Δm c² (1 u ≈ 931.5 MeV).

Fission and fusion
Binding energy per nucleon peaks near iron-56.
Nuclear fission splits a heavy nucleus (e.g. U-235) into medium-mass fragments with higher binding energy per nucleon, releasing ~200 MeV per fission.
Nuclear fusion combines light nuclei (e.g. deuterium + tritium → helium + neutron) at extreme temperature and pressure, releasing even more energy per nucleon.

Worked example
Problem: In a nuclear reaction, the total mass defect is 0.020 u. Calculate the energy released in MeV (1 u = 931.5 MeV).
Solution:
1. ΔE = 0.020 × 931.5 = 18.63 MeV.

Checkpoint
Q: Why do both fission of heavy nuclei (like U-235) and fusion of light nuclei (like H-2) release energy?
A) Both move toward iron-56, increasing binding energy per nucleon
B) Both destroy electric charge
C) Both occur only at room temperature
D) Neither involves mass defect
Answer: A
Explain: Moving toward higher binding energy per nucleon means the products are more tightly bound and have less total mass.', 10, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-7', 'al-nie-2017-physics-1-11', '11.7 Fundamental particles and interactions', 'Standard Model classifies matter into quarks and leptons interacting via four fundamental forces.', 'Core concept
Four fundamental interactions (from strongest to weakest):
1. Strong nuclear force (binds quarks and nucleons, short range ~10⁻¹⁵ m, carrier: gluon).
2. Electromagnetic force (acts on electric charge, infinite range, carrier: photon).
3. Weak nuclear force (causes beta decay, short range ~10⁻¹⁸ m, carriers: W⁺, W⁻, Z⁰).
4. Gravitational force (acts on mass-energy, infinite range).

Quarks and leptons
Leptons (electron, muon, tau, and their neutrinos) are fundamental and do not feel the strong force.
Hadrons are made of quarks: baryons (3 quarks, e.g. proton uud, neutron udd) and mesons (quark + antiquark).

Worked example
Problem: Using quark charges u = +2/3 e and d = −1/3 e, verify the total charge of a proton (uud) and a neutron (udd).
Solution:
1. Proton (uud): (+2/3 + 2/3 − 1/3)e = +1e.
2. Neutron (udd): (+2/3 − 1/3 − 1/3)e = 0.

Checkpoint
Q: Which fundamental force is responsible for beta decay?
A) Strong nuclear force
B) Electromagnetic force
C) Weak nuclear force
D) Gravitational force
Answer: C
Explain: Beta decay changes quark flavour (d → u or u → d) via the weak nuclear interaction.', 9, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
