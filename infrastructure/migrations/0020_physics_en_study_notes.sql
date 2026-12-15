-- Seed 62 NIE 2017 A/L Physics (English medium) subtopic study notes
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-1', 'al-nie-2017-physics-1-1', '1.1 Scope of physics and the scientific method', 'Physics studies matter, energy, and their interactions from subatomic particles to the cosmos using the scientific method.', 'Core concept
Physics investigates the fundamental laws governing matter, energy, space, and time. Its scale spans from femtometre-scale nuclear particles (10⁻¹⁵ m) to astronomical distances across the observable Universe (10²⁶ m).

Scientific method
Scientific inquiry follows a cyclic process: careful observation, formulating a testable hypothesis, designing controlled experiments, collecting quantitative data, analysing results with uncertainties, and refining or rejecting the hypothesis to build laws and theories.

Applications in society
Physical principles underpin modern transport, telecommunications (fibre optics, satellites), power generation (hydro, solar, nuclear), medical imaging (X-rays, MRI, ultrasound), and space exploration.', 6, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-2', 'al-nie-2017-physics-1-1', '1.2 Using units appropriately', 'SI base units, derived units, and metric prefixes provide a universal standard for expressing physical quantities.', 'Core concept
Every physical measurement consists of a numerical magnitude and a unit. The International System of Units (SI) defines seven base quantities: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), and luminous intensity (candela, cd).

Derived units and prefixes
Derived units combine base units (for example, 1 N = 1 kg m s⁻², 1 J = 1 N m = 1 kg m² s⁻², 1 W = 1 J s⁻¹). Standard prefixes scale measurements cleanly: nano (n, 10⁻⁹), micro (μ, 10⁻⁶), milli (m, 10⁻³), kilo (k, 10³), mega (M, 10⁶), giga (G, 10⁹).

Exam focus
Always convert values to base SI units before substituting into equations, and use negative-index notation (m s⁻¹, kg m⁻³) rather than slashes.', 6, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-3', 'al-nie-2017-physics-1-1', '1.3 Investigating physical quantities with dimensions', 'Dimensional analysis checks equation homogeneity, derives unit relationships, and identifies dimensionless constants.', 'Core concept
The dimension of a physical quantity expresses how it depends on the fundamental dimensions [M] (mass), [L] (length), [T] (time), [I] (current), and [Θ] (temperature). For example, velocity has [L T⁻¹], force has [M L T⁻²], and energy has [M L² T⁻²].

Principle of homogeneity
In any physically valid equation, every additive term must have the same dimensions. If s = ut + ½at², then [s] = [L], [ut] = [L T⁻¹][T] = [L], and [½at²] = [L T⁻²][T²] = [L].

Limitations
Dimensional analysis cannot determine pure numerical constants (such as ½ or 2π), cannot distinguish quantities with identical dimensions (like torque and work), and cannot handle sums of different functions unless each term''s dimensions match.', 7, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-4', 'al-nie-2017-physics-1-1', '1.4 Taking accurate measurements and minimising errors', 'Vernier calipers, micrometer screw gauges, spherometers, and travelling microscopes reduce uncertainty through least counts and zero-error correction.', 'Core concept
Random errors cause scatter around the true value and are reduced by repeating measurements and taking the mean. Systematic errors (such as zero error) shift all readings in one direction and must be measured and subtracted.

Key equations & instruments
Least count (LC) = 1 main-scale division − 1 vernier-scale division.
Vernier caliper: LC = 0.1 mm (0.01 cm). Micrometer screw gauge: LC = pitch / divisions = 0.5 mm / 50 = 0.01 mm.
Fractional error of y = k aⁿ bᵐ / cᵖ: Δy/y = n(Δa/a) + m(Δb/b) + p(Δc/c).

Practical focus
Always check for zero error before measuring, avoid parallax error by viewing scales perpendicularly, and choose instruments whose least count keeps percentage error small (e.g. micrometer for wire diameter, travelling microscope for capillary bore).', 9, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-1-5', 'al-nie-2017-physics-1-1', '1.5 Vector addition and resolution', 'Vectors have both magnitude and direction and combine using triangle, parallelogram, or perpendicular-component methods.', 'Core concept
Scalars (mass, speed, energy, temperature) have magnitude only; vectors (displacement, velocity, force, momentum) have both magnitude and direction.

Key equations & components
For a vector F at angle θ to the x-axis:
Fₓ = F cos θ,  Fᵧ = F sin θ.
Resultant of perpendicular components: R = √(Rₓ² + Rᵧ²) and direction tan α = Rᵧ / Rₓ.
Two vectors A and B at angle θ: R = √(A² + B² + 2AB cos θ).

Exam focus
Resolve all forces along two mutually perpendicular axes (such as parallel and perpendicular to an inclined plane) before summing components.', 7, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-1', 'al-nie-2017-physics-1-2', '2.1 Motion in one and two dimensions', 'Kinematics describes displacement, velocity, and acceleration using motion graphs, SUVAT equations, and projectile trajectories.', 'Core concept
Displacement s is the vector change in position; velocity v = ds/dt; acceleration a = dv/dt. On a v–t graph, the gradient gives acceleration and the area under the curve gives displacement.

Key equations (constant acceleration)
v = u + at
s = ½(u + v)t
s = ut + ½at²
v² = u² + 2as

Projectile motion
Horizontal motion has zero acceleration (vₓ = u cos θ, x = u cos θ · t). Vertical motion has constant downward acceleration g (vᵧ = u sin θ − gt, y = u sin θ · t − ½gt²). Time of flight T = 2u sin θ / g; horizontal range R = u² sin(2θ) / g (maximum at θ = 45°).', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-2', 'al-nie-2017-physics-1-2', '2.2 Resultant forces, moments and centre of gravity', 'Forces produce translation while moments produce rotation; the centre of gravity is the effective point where weight acts.', 'Core concept
The moment (torque) of a force F about a pivot is τ = F d⊥, where d⊥ is the perpendicular distance from the pivot to the line of action of F. A couple consists of two equal, opposite, parallel forces separated by distance d, producing pure torque τ = F d.

Centre of gravity
The centre of gravity (CG) is the point through which the resultant weight of a body acts. For uniform regular laminas it lies at the geometric centre; for irregular laminas it is found experimentally using a plumb line suspended from two or more points.

Exam focus
Always draw a clean free-body diagram showing all forces and perpendicular distances from your chosen pivot before taking moments.', 8, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-3', 'al-nie-2017-physics-1-2', '2.3 Newton''s laws of motion', 'Newton''s three laws link net force to acceleration, impulse, and conservation of linear momentum.', 'Core concept
First law: A body remains at rest or in uniform motion unless acted on by a resultant external force (inertia).
Second law: Rate of change of momentum is proportional to the resultant force: F = dp/dt = ma (for constant mass).
Third law: Action and reaction forces are equal in magnitude, opposite in direction, and act on different bodies.

Key equations & conservation
Momentum p = mv (kg m s⁻¹). Impulse = F Δt = Δp = mv − mu.
Conservation of linear momentum: when net external force is zero, total initial momentum equals total final momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.

Exam focus
In collisions, momentum is always conserved (if external impulse is zero), whereas kinetic energy is conserved only in elastic collisions.', 9, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-4', 'al-nie-2017-physics-1-2', '2.4 Conditions for equilibrium', 'Static equilibrium requires zero resultant force in all directions and zero resultant torque about any point.', 'Core concept
A rigid body is in complete mechanical equilibrium when two conditions hold simultaneously:
1. Translational equilibrium: ΣFₓ = 0 and ΣFᵧ = 0 (force polygon closes).
2. Rotational equilibrium: Στ = 0 about any chosen pivot (sum of clockwise moments = sum of anticlockwise moments).

Three coplanar forces
If a body is in equilibrium under three non-parallel coplanar forces, their lines of action must be concurrent (meet at a single point), and they satisfy Lami''s theorem: F₁/sin α = F₂/sin β = F₃/sin γ.

States of equilibrium
Stable (CG rises when displaced), unstable (CG falls when displaced), and neutral (CG height stays constant).', 7, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-5', 'al-nie-2017-physics-1-2', '2.5 Work, energy and power', 'Work transfers energy mechanically; total mechanical energy is conserved when only conservative forces do work.', 'Core concept
Work done by a constant force F over displacement s at angle θ is W = Fs cos θ (in joules, J). Energy is the capacity to do work. Kinetic energy Eₖ = ½mv²; gravitational potential energy Eₚ = mgh; elastic potential energy Eₑ = ½kx².

Key equations
Work–energy theorem: W_net = ΔEₖ = ½mv² − ½mu².
Power P = W/t = Fv (in watts, W).
Efficiency η = (useful power output / total power input) × 100%.

Exam focus
When friction is present, mechanical energy is not conserved: initial Eₖ + Eₚ = final Eₖ + Eₚ + work done against friction.', 8, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-6', 'al-nie-2017-physics-1-2', '2.6 Rotational motion and circular motion', 'Uniform circular motion requires centripetal acceleration; rigid-body rotation uses angular analogues of mass and force.', 'Core concept
Angular displacement θ (rad), angular velocity ω = dθ/dt = 2πf = 2π/T, and linear speed v = rω. Even at constant speed, circular motion has centripetal acceleration a = v²/r = rω² directed toward the centre, requiring centripetal force F = mv²/r = mrω².

Rotational dynamics
Moment of inertia I = Σmᵢrᵢ² plays the role of mass. Torque τ = Iα, angular momentum L = Iω (conserved when external torque is zero), and rotational kinetic energy Eₖ = ½Iω².

Exam focus
On a banked track or conical pendulum, resolve the normal reaction or tension vertically (to balance mg) and horizontally (to provide mv²/r).', 9, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-7', 'al-nie-2017-physics-1-2', '2.7 Fluids at rest (hydrostatics)', 'Hydrostatic pressure increases with depth and produces upthrust equal to the weight of displaced fluid.', 'Core concept
Pressure P = F/A (Pa = N m⁻²). In an incompressible fluid of density ρ at depth h beneath a surface at pressure P₀, total pressure is P = P₀ + hρg. Pascal''s principle states that pressure applied to an enclosed fluid transmits undiminished throughout the fluid.

Archimedes'' principle & flotation
Upthrust U equals the weight of fluid displaced: U = V_submerged ρ_fluid g. A floating body displaces its own weight of fluid (U = mg).

Practical focus
U-tube manometers compare fluid densities using h₁ρ₁ = h₂ρ₂ at the same horizontal level in a continuous fluid.', 8, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-2-8', 'al-nie-2017-physics-1-2', '2.8 Flowing fluids (fluid dynamics)', 'Steady incompressible flow obeys the continuity equation and Bernoulli''s principle linking pressure, speed, and height.', 'Core concept
In steady streamline flow of an incompressible, non-viscous fluid, mass conservation gives the equation of continuity:
A₁v₁ = A₂v₂ (volume flow rate Q = Av is constant).

Bernoulli''s equation
Along a streamline: P + ½ρv² + ρgh = constant.
Where fluid speed increases (e.g. through a Venturi constriction or over an aerofoil), static pressure decreases.

Exam focus
Remember Bernoulli applies strictly to steady, incompressible, non-viscous (irrotational) flow along a streamline.', 8, 8, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-1', 'al-nie-2017-physics-1-3', '3.1 Oscillations and simple harmonic motion', 'Simple harmonic motion occurs when acceleration is proportional to displacement and directed toward equilibrium.', 'Core concept
A body executes SHM when a = −ω²x, where ω = 2πf = 2π/T is angular frequency and x is displacement from equilibrium. Solutions take the form x = A sin(ωt + φ) or A cos(ωt + φ).

Key equations
Velocity: v = ±ω√(A² − x²), maximum v_max = ωA at x = 0.
Kinetic energy Eₖ = ½mω²(A² − x²); potential energy Eₚ = ½mω²x²; total energy E = ½mω²A².
Simple pendulum: T = 2π√(l/g). Mass–spring: T = 2π√(m/k).

Resonance
Damping reduces amplitude over time. Forced oscillations reach maximum amplitude (resonance) when the driving frequency equals the natural frequency.', 9, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-2', 'al-nie-2017-physics-1-3', '3.2 Types of wave motion', 'Progressive waves transfer energy without net matter transport as either transverse or longitudinal vibrations.', 'Core concept
A progressive wave propagates a disturbance carrying energy and momentum without transporting the medium itself.
Transverse waves (e.g. light, water surface waves, waves on a string) oscillate perpendicular to propagation and can be polarised.
Longitudinal waves (e.g. sound in air) oscillate parallel to propagation as compressions and rarefactions.

Key equation
Wave speed v = fλ = λ/T, where f is frequency, λ is wavelength, and T is period. Phase difference Δφ = (2π/λ)Δx.', 6, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-3', 'al-nie-2017-physics-1-3', '3.3 Properties of waves', 'Waves undergo reflection, refraction, diffraction, interference, and form stationary waves by superposition.', 'Core concept
Superposition principle: when two or more waves overlap, the resultant displacement equals the vector sum of individual displacements.

Key phenomena
Reflection reverses direction; refraction changes speed and wavelength (n₁ sin i = n₂ sin r, frequency stays constant); diffraction spreads waves through apertures comparable to λ.
Constructive interference occurs for path difference nλ; destructive interference for (n + ½)λ.
Stationary waves form when two identical waves travel in opposite directions, creating fixed nodes (zero amplitude) spaced λ/2 apart and antinodes midway between them.', 8, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-4', 'al-nie-2017-physics-1-3', '3.4 Vibration of strings', 'Stretched strings vibrate in standing-wave harmonics whose frequencies depend on length, tension, and mass per unit length.', 'Core concept
A string of length l fixed at both ends supports stationary waves with nodes at both ends, so l = n(λₙ/2) for harmonic n = 1, 2, 3, ...

Key equations
Wave speed on a string: v = √(T/μ), where T is tension and μ is mass per unit length (kg m⁻¹).
Harmonic frequencies: fₙ = (n / 2l)√(T/μ) = n f₁, where f₁ is the fundamental frequency.

Practical focus
In a sonometer experiment, verify f ∝ 1/l at constant T by plotting f against 1/l (straight line through origin).', 7, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-5', 'al-nie-2017-physics-1-3', '3.5 Vibration of air columns', 'Closed and open pipes resonate at specific harmonics, with an end correction accounting for antinodes slightly beyond the open end.', 'Core concept
An open end of an air column is a displacement antinode (pressure node); a closed end is a displacement node (pressure antinode).

Key equations
Closed pipe (one end closed): only odd harmonics form, fₙ = (2k − 1)v / [4(l + e)], fundamental f₁ = v / [4(l + e)].
Open pipe (both ends open): all harmonics form, fₙ = nv / [2(l + 2e)], fundamental f₁ = v / [2(l + 2e)].
Here e ≈ 0.6r is the end correction.

Practical focus
Using a resonance tube with a tuning fork of known frequency f, measure two consecutive resonance lengths l₁ and l₂: λ/2 = l₂ − l₁, so v = 2f(l₂ − l₁) eliminates e.', 7, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-6', 'al-nie-2017-physics-1-3', '3.6 Doppler effect', 'Relative motion between a wave source and observer shifts the observed frequency.', 'Core concept
When a source and observer move toward each other, wavefronts are compressed and observed frequency increases; when they move apart, observed frequency decreases.

Key equation
f'' = f · (v ± v_o) / (v ∓ v_s)
where v is wave speed in the medium, v_o is observer speed, and v_s is source speed. Use top signs (+ numerator, − denominator) for approach and bottom signs for recession.

Exam focus
Check your sign choice intuitively: approaching must give f'' > f, receding must give f'' < f.', 7, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-7', 'al-nie-2017-physics-1-3', '3.7 Characteristics of sound', 'Pitch, loudness, and quality distinguish sounds; intensity obeys the inverse-square law and is measured on the decibel scale.', 'Core concept
Pitch depends on fundamental frequency, loudness depends on intensity (amplitude²), and quality (timbre) depends on the waveform and relative strengths of overtones.

Key equations
Intensity I = P / A = P / (4πr²) for a point source in free space (W m⁻²).
Intensity level β = 10 log₁₀(I / I₀) dB, where threshold of hearing I₀ = 10⁻¹² W m⁻².
Doubling intensity increases β by 3 dB; multiplying intensity by 10 increases β by 10 dB.', 6, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-8', 'al-nie-2017-physics-1-3', '3.8 Electromagnetic waves', 'Electromagnetic waves are transverse oscillations of electric and magnetic fields travelling at c in vacuum.', 'Core concept
Electromagnetic (EM) waves consist of mutually perpendicular oscillating E and B fields, both perpendicular to the direction of travel. They require no medium and travel in vacuum at c = 3.0 × 10⁸ m s⁻¹.

EM spectrum (increasing frequency, decreasing wavelength)
Radio waves → Microwaves → Infrared → Visible light (400–700 nm) → Ultraviolet → X-rays → Gamma rays.
All obey c = fλ and E = hf.', 6, 8, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-9', 'al-nie-2017-physics-1-3', '3.9 Refraction of light (geometrical optics)', 'Light bends at boundaries according to Snell''s law, undergoing total internal reflection above the critical angle and forming images through lenses and prisms.', 'Core concept
Refractive index n = c/v. Snell''s law: n₁ sin θ₁ = n₂ sin θ₂. When light travels from denser to rarer medium (n₁ > n₂), total internal reflection occurs for θ₁ > θ_c where sin θ_c = n₂ / n₁.

Prisms and thin lenses
Prism deviation: D = i₁ + i₂ − A, with A = r₁ + r₂. At minimum deviation D_min: n = sin[(A + D_min)/2] / sin(A/2).
Thin lens equation (real-is-positive): 1/f = 1/u + 1/v; linear magnification m = v/u. Lens power P = 1/f (dioptres when f is in metres).

Practical focus
Determine glass refractive index via real/apparent depth, critical angle, or spectrometer minimum deviation.', 10, 9, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-10', 'al-nie-2017-physics-1-3', '3.10 Human eye and defects of vision', 'The eye focuses light onto the retina by accommodation; myopia and hypermetropia are corrected with diverging and converging lenses.', 'Core concept
For a normal eye, the near point (least distance of distinct vision) is D ≈ 25 cm and the far point is infinity. Accommodation adjusts the focal length of the eye lens via ciliary muscles.

Defects and corrections
Myopia (short-sightedness): far point is closer than infinity; image forms in front of retina. Corrected with a diverging (concave) lens of focal length f = −(far point).
Hypermetropia (long-sightedness): near point is farther than 25 cm; image forms behind retina. Corrected with a converging (convex) lens placing an object at 25 cm to form a virtual image at the person''s near point.', 6, 10, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-3-11', 'al-nie-2017-physics-1-3', '3.11 Optical instruments', 'Simple microscopes, compound microscopes, and astronomical telescopes increase angular magnification at the eye.', 'Core concept
Angular magnification M = β / α, where β is the angle subtended at the eye by the final image and α is the angle subtended by the object at the near point (or naked eye for distant objects).

Key equations
Simple microscope (image at near point D): M = 1 + D/f; (at infinity): M = D/f.
Compound microscope (normal adjustment, image at D): M = (v_o / u_o)(1 + D / f_e).
Astronomical telescope (normal adjustment, image at infinity): M = f_o / f_e, tube length = f_o + f_e.', 8, 11, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-1', 'al-nie-2017-physics-1-4', '4.1 Temperature and thermometry', 'Temperature measures thermal equilibrium; thermometric properties define empirical and thermodynamic Kelvin scales.', 'Core concept
Zeroth law of thermodynamics: if A is in thermal equilibrium with B, and B with C, then A and C are at the same temperature. Heat flows spontaneously from higher to lower temperature.

Key equations
Kelvin scale: T(K) = θ(°C) + 273.15.
Triple point of water is defined at 273.16 K (0.01 °C).
On a constant-volume gas thermometer, T = 273.16 × (P / P_tr).', 6, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-2', 'al-nie-2017-physics-1-4', '4.2 Thermal expansion of solids and liquids', 'Solids and liquids expand on heating according to linear, area, and volume expansivities.', 'Core concept
Increased thermal vibration increases average interatomic separation, causing solids and liquids to expand when heated.

Key equations
Linear expansion: Δl = α l₀ ΔT.
Area expansion: ΔA = β A₀ ΔT, where β ≈ 2α.
Volume expansion: ΔV = γ V₀ ΔT, where γ ≈ 3α.
For a liquid in a vessel: γ_real = γ_apparent + γ_vessel.
Thermal stress when expansion is prevented: σ = E α ΔT.', 7, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-3', 'al-nie-2017-physics-1-4', '4.3 Gas laws', 'Boyle''s, Charles''s, and pressure laws combine into the ideal gas equation pV = nRT.', 'Core concept
An ideal gas obeys pV = nRT = Nk_B T, where n is moles, R = 8.31 J mol⁻¹ K⁻¹, N is number of molecules, and k_B = R / N_A = 1.38 × 10⁻²³ J K⁻¹.

Special cases (fixed mass)
Boyle''s law (constant T): p₁V₁ = p₂V₂.
Charles''s law (constant p): V₁/T₁ = V₂/T₂.
Pressure law (constant V): p₁/T₁ = p₂/T₂.
Always convert temperature to Kelvin before applying any gas law.', 7, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-4', 'al-nie-2017-physics-1-4', '4.4 Kinetic theory of gases', 'Microscopic molecular collisions explain macroscopic gas pressure and link average translational kinetic energy to Kelvin temperature.', 'Core concept
Kinetic theory assumes point-mass molecules in random elastic motion with negligible intermolecular forces except during brief collisions.

Key equations
Pressure: p = (1/3) ρ c_rms² = (1/3)(Nm/V) c_rms².
Mean translational kinetic energy per molecule: ½m c_rms² = (3/2) k_B T.
Root-mean-square speed: c_rms = √(3k_B T / m) = √(3RT / M).
Internal energy of n moles of monatomic ideal gas: U = (3/2) nRT.', 8, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-5', 'al-nie-2017-physics-1-4', '4.5 Heat capacity and heat exchange', 'Specific heat capacity quantifies energy needed per kilogram per kelvin; calorimetry balances heat lost and gained.', 'Core concept
Heat capacity C = Q / ΔT (J K⁻¹). Specific heat capacity c = Q / (m ΔT) (J kg⁻¹ K⁻¹).

Method of mixtures
In an insulated calorimeter: heat lost by hot body = heat gained by cold body + heat gained by calorimeter.
Electrical method: IVt = mc ΔT + h (cooling correction).

Exam focus
When using Newton''s law of cooling or cooling correction, ensure temperature excess above surroundings is small.', 7, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-6', 'al-nie-2017-physics-1-4', '4.6 Change of state and latent heat', 'Latent heat supplies energy to overcome intermolecular bonds during melting or vaporisation at constant temperature.', 'Core concept
During a phase change (solid ↔ liquid or liquid ↔ gas), supplied thermal energy changes potential energy rather than average molecular kinetic energy, so temperature remains constant.

Key equations
Q = mL, where L is specific latent heat (J kg⁻¹): L_f for fusion, L_v for vaporisation.
Typically L_v ≫ L_f because vaporisation completely separates molecules against intermolecular forces and does work p ΔV against atmospheric pressure.', 7, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-7', 'al-nie-2017-physics-1-4', '4.7 Vapour and humidity', 'Saturated vapour pressure depends only on temperature; relative humidity compares actual vapour pressure to SVP.', 'Core concept
A vapour in dynamic equilibrium with its liquid exerts saturated vapour pressure (SVP), which increases with temperature and is independent of container volume (as long as liquid remains). Boiling occurs when SVP equals external atmospheric pressure.

Key equations
Relative humidity (RH) = (actual vapour pressure / SVP at same temperature) × 100% = (SVP at dew point / SVP at room temperature) × 100%.

Exam focus
Unsaturated vapour obeys the ideal gas law; saturated vapour does not obey Boyle''s law when compressed at constant temperature because vapour condenses.', 7, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-8', 'al-nie-2017-physics-1-4', '4.8 Thermodynamics', 'The first law of thermodynamics relates heat supplied, internal energy change, and work done by a gas.', 'Core concept
First law of thermodynamics: ΔQ = ΔU + ΔW, where ΔQ is heat supplied to the system, ΔU is increase in internal energy, and ΔW = p ΔV is work done by the system (area under a p–V curve).

Key processes
Isobaric (constant p): W = p(V₂ − V₁).
Isochoric (constant V): W = 0, so ΔQ = ΔU = n C_v ΔT.
Isothermal (constant T): ΔU = 0, so ΔQ = ΔW = nRT ln(V₂/V₁).
Adiabatic (ΔQ = 0): ΔU = −ΔW, and pV^γ = constant, with C_p − C_v = R and γ = C_p / C_v.', 8, 8, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-4-9', 'al-nie-2017-physics-1-4', '4.9 Heat transfer', 'Thermal energy transfers by conduction, convection, and radiation; steady-state conduction follows Fourier''s law.', 'Core concept
Conduction transfers heat through lattice vibrations and free electrons without bulk motion; convection involves bulk fluid movement; radiation transfers energy via electromagnetic waves even through vacuum.

Key equations
Steady-state conduction: dQ/dt = −k A (dT/dx), where k is thermal conductivity (W m⁻¹ K⁻¹).
For rods in series, the same heat current dQ/dt flows through each section in steady state.
Newton''s law of cooling: rate of heat loss is proportional to temperature excess (T − T₀) for small excesses.', 7, 9, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-5-1', 'al-nie-2017-physics-1-5', '5.1 Newton''s law of gravitation and gravitational field', 'Gravitational force between point masses obeys an inverse-square law, defining gravitational field strength and potential.', 'Core concept
Newton''s law of universal gravitation: every pair of point masses M and m separated by distance r attracts each other with force F = G M m / r², where G = 6.67 × 10⁻¹¹ N m² kg⁻².

Key equations
Gravitational field strength: g = F/m = GM / r² (N kg⁻¹ or m s⁻²).
Gravitational potential: V = −GM / r (J kg⁻¹, zero at infinity).
Gravitational potential energy: U = mV = −GMm / r.

Exam focus
Gravitational potential is always negative and increases (becomes less negative) as r increases toward infinity.', 8, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-5-2', 'al-nie-2017-physics-1-5', '5.2 Earth''s gravitational field and satellites', 'Orbital motion balances gravitational attraction with centripetal force, yielding orbital speed, period, and escape velocity.', 'Core concept
Outside a uniform spherical Earth of mass M and radius R, gravity acts as if all mass were at the centre: g₀ = GM / R² ≈ 9.81 m s⁻², and at height h, g = g₀ R² / (R + h)².

Key equations
Circular orbit at radius r = R + h: GMm / r² = mv² / r → orbital speed v = √(GM / r).
Orbital period: T² = (4π² / GM) r³ (Kepler''s third law).
Geostationary satellite: orbits above the equator, west-to-east, with T = 24 hours.
Escape velocity from Earth''s surface: ½mv_e² = GMm / R → v_e = √(2GM / R) = √(2g₀R) ≈ 11.2 km s⁻¹.', 8, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-1', 'al-nie-2017-physics-1-6', '6.1 Electrostatic force and field', 'Coulomb''s law gives the force between point charges; electric field strength is force per unit positive test charge.', 'Core concept
Coulomb''s law: the electrostatic force between point charges Q₁ and Q₂ separated by r in a medium of permittivity ε is F = Q₁Q₂ / (4πεr²), where ε = ε₀εᵣ and 1/(4πε₀) ≈ 9.0 × 10⁹ N m² C⁻².

Key equations
Electric field strength: E = F/q = Q / (4πεr²) (N C⁻¹ or V m⁻¹).
Uniform field between parallel plates separated by d at potential difference V: E = V/d.
Electric field lines start on positive charges, end on negative charges, and never cross.', 7, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-2', 'al-nie-2017-physics-1-6', '6.2 Electric flux and Gauss''s theorem', 'Total electric flux through a closed surface is proportional to the enclosed charge.', 'Core concept
Electric flux through a small area ΔA with outward normal at angle θ to electric field E is ΔΦ = E ΔA cos θ.

Gauss''s theorem
The total electric flux through any closed Gaussian surface equals the net enclosed charge divided by permittivity:
Φ = Σ E ΔA cos θ = Q_enclosed / ε.

Applications
Infinite line charge (linear density λ): E = λ / (2πεr).
Infinite plane sheet (surface density σ): E = σ / (2ε).
Charged conducting sphere (radius R): E = 0 inside (r < R), and E = Q / (4πεr²) outside (r ≥ R).', 7, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-3', 'al-nie-2017-physics-1-6', '6.3 Electric potential and potential energy', 'Electric potential is work done per unit positive charge from infinity; equipotentials are always perpendicular to field lines.', 'Core concept
Electric potential V at a point is the work done per unit positive charge in bringing a small test charge from infinity to that point without acceleration (unit: volt, 1 V = 1 J C⁻¹).

Key equations
Point charge: V = Q / (4πεr).
Potential energy of two charges: U = qV = Qq / (4πεr).
Relation between field and potential: E = −dV/dr (field points toward decreasing potential).
Inside a charged conductor in electrostatic equilibrium, V is constant everywhere and E = 0.', 7, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-6-4', 'al-nie-2017-physics-1-6', '6.4 Capacitors', 'Capacitors store electrical energy in an electric field; capacitance depends on geometry and dielectric permittivity.', 'Core concept
Capacitance C = Q / V (farad, F = C V⁻¹). For a parallel-plate capacitor of area A, separation d, and relative permittivity εᵣ: C = ε₀εᵣ A / d.

Key equations
Energy stored: E = ½CV² = ½QV = Q² / (2C).
Capacitors in parallel: C_eq = C₁ + C₂ + ... (same V).
Capacitors in series: 1/C_eq = 1/C₁ + 1/C₂ + ... (same Q).
RC charging/discharging time constant: τ = RC; during discharge, Q = Q₀ e^(−t/RC).', 8, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-7-1', 'al-nie-2017-physics-1-7', '7.1 Force on currents and moving charges', 'A magnetic field exerts a perpendicular force on moving charges and current-carrying conductors.', 'Core concept
Magnetic flux density B is measured in tesla (T = N A⁻¹ m⁻¹). A conductor of length l carrying current I at angle θ to B experiences force F = B I l sin θ, with direction given by Fleming''s left-hand rule.

Moving charges
A charge q moving with velocity v at angle θ to B experiences Lorentz force F = Bqv sin θ.
When v ⊥ B, the charge moves in a circle of radius r = mv / (Bq) with period T = 2πm / (Bq), independent of speed.
Velocity selector (crossed E and B fields): qE = Bqv → v = E/B.', 8, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-7-2', 'al-nie-2017-physics-1-7', '7.2 Magnetic fields produced by currents', 'Electric currents generate magnetic fields whose magnitude and direction follow the Biot–Savart and right-hand grip rules.', 'Core concept
Moving charges and steady currents produce magnetic fields circling the current according to the right-hand grip rule.

Key equations (in vacuum / air, μ₀ = 4π × 10⁻⁷ T m A⁻¹)
Long straight wire at perpendicular distance r: B = μ₀I / (2πr).
Centre of circular coil (N turns, radius r): B = μ₀NI / (2r).
Inside a long solenoid (n turns per unit length): B = μ₀nI.
Force per unit length between two parallel wires separated by d: F/l = μ₀I₁I₂ / (2πd) (attractive for same direction).', 7, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-7-3', 'al-nie-2017-physics-1-7', '7.3 Torque on current loops', 'A current-carrying coil in a magnetic field experiences a torque proportional to current, area, turns, and flux density.', 'Core concept
Opposite sides of a rectangular coil carrying current I in a uniform magnetic field B experience equal and opposite forces forming a couple.

Key equations
Torque: τ = B I A N cos α (where α is the angle between the plane of the coil and B) = B I A N sin θ (where θ is the angle between the normal to the coil and B).
This principle drives moving-coil galvanometers (radial field keeps τ = BIAN proportional to I, balanced by hairspring torque kφ) and DC electric motors.', 7, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-1', 'al-nie-2017-physics-1-8', '8.1 Current, resistance and Ohm''s law', 'Electric current is charge flow rate; resistance depends on resistivity, length, area, and temperature.', 'Core concept
Current I = dQ/dt = nAvq, where n is charge-carrier density, A is cross-sectional area, v is drift velocity, and q is carrier charge.
Ohm''s law: for a metallic conductor at constant temperature, current is directly proportional to potential difference (V = IR).

Key equations
Resistance: R = ρl / A, where ρ is resistivity (Ω m).
Temperature dependence: R_θ = R₀(1 + αθ).
Resistors in series: R_eq = R₁ + R₂ + ...
Resistors in parallel: 1/R_eq = 1/R₁ + 1/R₂ + ...', 8, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-2', 'al-nie-2017-physics-1-8', '8.2 Energy and power in DC circuits', 'Electrical energy converts to heat or mechanical work at rate P = VI = I²R = V²/R.', 'Core concept
When charge Q moves through potential difference V, electrical energy transferred is W = VQ = VIt.

Key equations
Power: P = VI = I²R = V²/R (watts, W).
Commercial electrical energy unit: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.

Exam focus
Use I²R when comparing resistors in series (same I) and V²/R when comparing resistors in parallel (same V).', 6, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-3', 'al-nie-2017-physics-1-8', '8.3 Electromotive force and internal resistance', 'Real cells have internal resistance r that drops terminal potential difference as current increases.', 'Core concept
Electromotive force (e.m.f., E) is the total energy supplied per unit charge by a source. Terminal potential difference V is the energy delivered to the external circuit per unit charge.

Key equations
E = I(R + r) → V = E − Ir.
Maximum power transfer to an external load R occurs when R = r, giving P_max = E² / (4r).

Practical focus
Plotting terminal V against I yields a straight line with y-intercept E and gradient −r.', 7, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-4', 'al-nie-2017-physics-1-8', '8.4 Kirchhoff''s laws', 'Kirchhoff''s current and voltage laws solve multi-loop DC networks using charge and energy conservation.', 'Core concept
Kirchhoff''s First Law (junction rule, conservation of charge): at any junction, ΣI_in = ΣI_out.
Kirchhoff''s Second Law (loop rule, conservation of energy): around any closed loop, algebraic sum of e.m.f.s equals algebraic sum of IR drops (ΣE = ΣIR).

Exam focus
Assign current directions consistently at the start. If a solved current comes out negative, the actual current flows opposite to the assumed arrow.', 7, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-5', 'al-nie-2017-physics-1-8', '8.5 Electrical measuring instruments', 'Potentiometers, Wheatstone/metre bridges, ammeters, and voltmeters measure electrical quantities accurately.', 'Core concept
Ammeters (low resistance, connected in series) use a small parallel shunt S = I_g R_g / (I − I_g). Voltmeters (high resistance, connected in parallel) use a large series multiplier R_s = V/I_g − R_g.

Bridge and potentiometer methods
Balanced Wheatstone bridge: R₁/R₂ = R₃/R₄ (null galvanometer deflection).
Potentiometer: compares e.m.f.s without drawing current at balance, E₁/E₂ = l₁/l₂, and measures internal resistance r = R(l₁ − l₂)/l₂.', 8, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-8-6', 'al-nie-2017-physics-1-8', '8.6 Electromagnetic induction and alternating current', 'Changing magnetic flux induces e.m.f. according to Faraday''s and Lenz''s laws, powering AC generators and transformers.', 'Core concept
Magnetic flux Φ = B A cos θ (weber, Wb); flux linkage NΦ.
Faraday''s law: magnitude of induced e.m.f. E = |d(NΦ)/dt|.
Lenz''s law: induced current opposes the change in flux producing it (energy conservation).

AC and transformers
Sinusoidal AC: V = V₀ sin ωt, with V_rms = V₀ / √2 and I_rms = I₀ / √2.
Ideal transformer: V_s / V_p = N_s / N_p = I_p / I_s (power V_p I_p = V_s I_s).
Self-inductance: E = −L (dI/dt); motional e.m.f. in a moving rod: E = Blv.', 9, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-1', 'al-nie-2017-physics-1-9', '9.1 Semiconductor diodes', 'p–n junction diodes conduct in forward bias and block in reverse bias, enabling rectification and voltage regulation.', 'Core concept
Intrinsic semiconductors (Si, Ge) have equal electrons and holes. Doping with pentavalent donors gives n-type (majority electrons); trivalent acceptors give p-type (majority holes).

Diode operation
Forward bias (p positive, n negative): depletion layer narrows and current rises sharply above ~0.7 V (Si).
Reverse bias: depletion layer widens, only tiny leakage current flows until breakdown.
Applications: half-wave and full-wave bridge rectifiers (with capacitor smoothing), Zener diodes for voltage regulation, LEDs, and photodiodes.', 7, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-2', 'al-nie-2017-physics-1-9', '9.2 Transistors', 'Bipolar junction transistors amplify small base currents into larger collector currents or act as electronic switches.', 'Core concept
An NPN (or PNP) bipolar junction transistor has three regions: heavily doped Emitter, thin lightly doped Base, and moderately doped Collector.

Key equations (common-emitter mode)
I_E = I_B + I_C.
Current gain β = I_C / I_B (typically 50–300).
Input threshold V_BE ≈ 0.7 V (silicon).
Switching: cut-off (I_B = 0, V_CE ≈ V_CC) vs saturation (large I_B, V_CE ≈ 0.2 V).', 7, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-3', 'al-nie-2017-physics-1-9', '9.3 Operational amplifiers', 'Ideal op-amps have infinite open-loop gain and input impedance, enabling precise inverting and non-inverting amplifiers.', 'Core concept
An ideal operational amplifier has infinite open-loop voltage gain A_OL, infinite input resistance (zero input current), zero output resistance, and infinite bandwidth. With negative feedback, the inverting (−) and non-inverting (+) inputs are at virtually the same potential (V₋ ≈ V₊).

Key circuits
Inverting amplifier: V_out / V_in = −R_f / R_in.
Non-inverting amplifier: V_out / V_in = 1 + R_f / R₁.
Voltage follower: V_out = V_in.
Comparator (open-loop): V_out saturates to +V_sat if V₊ > V₋, or −V_sat if V₊ < V₋.', 8, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-9-4', 'al-nie-2017-physics-1-9', '9.4 Logic gates and digital circuits', 'Boolean logic gates process binary states (0 and 1) to build combinational circuits and bistable memory elements.', 'Core concept
Digital circuits represent logic levels using voltage ranges (LOW = 0, HIGH = 1). Basic gates are NOT, AND, OR, NAND, NOR, and XOR.

Key rules
NAND and NOR are universal gates (any logic function can be built from either alone).
De Morgan''s laws: NOT(A · B) = (NOT A) + (NOT B); NOT(A + B) = (NOT A) · (NOT B).
SR flip-flop (latch): cross-coupled NOR or NAND gates store 1 bit of memory.', 7, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-10-1', 'al-nie-2017-physics-1-10', '10.1 Elasticity of solids', 'Hooke''s law and Young''s modulus relate tensile stress to strain up to the proportional limit.', 'Core concept
Tensile stress σ = F / A (Pa); tensile strain ε = Δl / l₀ (dimensionless). Within the proportional limit, Hooke''s law states F = k Δl.

Key equations
Young''s modulus: E = stress / strain = (F l₀) / (A Δl) (Pa).
Elastic strain energy stored: U = ½ F Δl = ½ k (Δl)²; energy per unit volume = ½ σ ε.

Practical focus
In Searle''s apparatus, a reference wire compensates for temperature changes and support sagging.', 7, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-10-2', 'al-nie-2017-physics-1-10', '10.2 Viscosity', 'Viscous drag opposes relative motion between fluid layers; spheres reach terminal velocity according to Stokes'' law.', 'Core concept
Viscosity is internal fluid friction. Newton''s law of viscosity: tangential stress F/A = η (dv/dy), where η is coefficient of viscosity (Pa s or N s m⁻²).

Key equations
Stokes'' law for a sphere of radius r moving at speed v: viscous drag F = 6π η r v.
Terminal velocity v_t when weight = upthrust + drag:
v_t = 2 r² (ρ_s − ρ_f) g / (9 η).
Poiseuille''s formula for laminar pipe flow: Q = π P r⁴ / (8 η l).', 7, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-10-3', 'al-nie-2017-physics-1-10', '10.3 Surface tension', 'Surface tension arises from unbalanced cohesive forces at a liquid surface, causing excess pressure in drops and capillary rise.', 'Core concept
Surface tension T (or γ) is the force per unit length acting in the surface perpendicular to a line (N m⁻¹), numerically equal to surface energy per unit area (J m⁻²).

Key equations
Excess pressure inside a liquid drop (1 surface): ΔP = 2T / r.
Excess pressure inside a soap bubble (2 surfaces): ΔP = 4T / r.
Capillary rise: h = 2T cos θ / (r ρ g), where θ is contact angle (θ < 90° gives rise; θ > 90° like mercury gives depression).', 8, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-1', 'al-nie-2017-physics-1-11', '11.1 Black body radiation', 'Black bodies emit continuous thermal spectra governed by Stefan–Boltzmann''s law and Wien''s displacement law.', 'Core concept
An ideal black body absorbs all incident radiation and emits a spectrum depending only on its absolute temperature T. Planck''s quantum hypothesis (E = hf) resolved the classical ultraviolet catastrophe.

Key equations
Stefan–Boltzmann law: total power emitted P = ε σ A T⁴, where σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴ (ε = 1 for black body).
Wien''s displacement law: λ_max T = constant ≈ 2.90 × 10⁻³ m K (hotter bodies peak at shorter wavelengths).', 7, 1, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-2', 'al-nie-2017-physics-1-11', '11.2 Photoelectric effect', 'Photons eject electrons from metal surfaces above a threshold frequency, confirming light''s particle nature.', 'Core concept
Wave theory could not explain why photoelectric emission is instantaneous, why a threshold frequency f₀ exists regardless of intensity, or why maximum kinetic energy depends only on frequency.

Einstein''s photoelectric equation
hf = Φ + E_k(max) = hf₀ + e V_s
where h = 6.63 × 10⁻³⁴ J s, Φ = hf₀ is work function, and V_s is stopping potential.
Plotting E_k(max) or eV_s against f gives a straight line of gradient h (or h/e) and x-intercept f₀.', 8, 2, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-3', 'al-nie-2017-physics-1-11', '11.3 Wave-particle duality', 'Matter particles exhibit wave behaviour with de Broglie wavelength λ = h / p, verified by electron diffraction.', 'Core concept
Louis de Broglie proposed that every particle with momentum p = mv has an associated wavelength:
λ = h / p = h / (mv).

Key equation
For an electron of mass m_e and charge e accelerated through potential V:
½m_e v² = eV → p = √(2 m_e e V), so λ = h / √(2 m_e e V).
Electron diffraction through polycrystalline graphite confirms wave behaviour of electrons.', 6, 3, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-4', 'al-nie-2017-physics-1-11', '11.4 X-rays', 'Fast electrons striking a metal target produce continuous bremsstrahlung and characteristic line X-ray spectra.', 'Core concept
In an X-ray tube, thermionic electrons are accelerated through high voltage V (typically 20–100 kV) and strike a high-melting-point metal target (e.g. tungsten).

Key equations
Minimum cut-off wavelength (all electron kinetic energy becomes one photon):
eV = hf_max = hc / λ_min → λ_min = hc / (eV).
Continuous spectrum comes from deceleration (bremsstrahlung); sharp characteristic peaks arise from inner-shell electron transitions in target atoms.', 7, 4, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-5', 'al-nie-2017-physics-1-11', '11.5 Radioactivity', 'Unstable nuclei decay randomly and spontaneously by alpha, beta, or gamma emission following exponential decay.', 'Core concept
Radioactive decay is spontaneous (unaffected by temperature, pressure, or chemical state) and random.
Alpha (⁴₂He): A decreases by 4, Z by 2.
Beta-minus (⁰₋₁e): A unchanged, Z increases by 1.
Gamma (γ): excess nuclear energy emitted as high-frequency photon; A and Z unchanged.

Key equations
N = N₀ e^(−λt), Activity A = λN = A₀ e^(−λt) (becquerel, Bq = 1 decay s⁻¹).
Half-life: T_½ = ln(2) / λ ≈ 0.693 / λ. After n half-lives, N = N₀ / 2ⁿ.', 8, 5, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-6', 'al-nie-2017-physics-1-11', '11.6 Nuclear energy', 'Mass defect and binding energy explain energy release in nuclear fission of heavy nuclei and fusion of light nuclei.', 'Core concept
A nucleus has slightly less mass than the sum of its free protons and neutrons; this mass defect Δm corresponds to binding energy ΔE = Δm c² (1 u ≈ 931.5 MeV).

Fission and fusion
Binding energy per nucleon peaks near iron-56.
Nuclear fission splits a heavy nucleus (e.g. U-235) into medium-mass fragments with higher binding energy per nucleon, releasing ~200 MeV per fission.
Nuclear fusion combines light nuclei (e.g. deuterium + tritium → helium + neutron) at extreme temperature and pressure, releasing even more energy per nucleon.', 7, 6, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-physics-en-11-7', 'al-nie-2017-physics-1-11', '11.7 Fundamental particles and interactions', 'Standard Model classifies matter into quarks and leptons interacting via four fundamental forces.', 'Core concept
Four fundamental interactions (from strongest to weakest):
1. Strong nuclear force (binds quarks and nucleons, short range ~10⁻¹⁵ m, carrier: gluon).
2. Electromagnetic force (acts on electric charge, infinite range, carrier: photon).
3. Weak nuclear force (causes beta decay, short range ~10⁻¹⁸ m, carriers: W⁺, W⁻, Z⁰).
4. Gravitational force (acts on mass-energy, infinite range).

Quarks and leptons
Leptons (electron, muon, tau, and their neutrinos) are fundamental and do not feel the strong force.
Hadrons are made of quarks: baryons (3 quarks, e.g. proton uud, neutron udd) and mesons (quark + antiquark).', 6, 7, 'published', 1, 'https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf');
