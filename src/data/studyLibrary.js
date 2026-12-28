/**
 * SkillForge Study Library
 * - 7 Class 10th–12th Essential Academic Courses (Physics, Chemistry, Biology,
 *   Mathematics, English, Economics & Business, History & Civics)
 * - Structured Study Notes for BOTH Class 10–12 subjects AND recent Coding courses
 */

export const ACADEMIC_ENROLL_KEY = "sf_academic_enrolled";
export const ACADEMIC_DONE_KEY = "sf_academic_completed_lessons";

export const ACADEMIC_COURSES = [
  {
    course_id: "physics-10-12",
    isAcademic: true,
    course_name: "Physics (Class 10–12)",
    category: "Science (10th–12th)",
    level: "Class 10–12",
    icon: "atom",
    variant: "cyan",
    description:
      "Master Mechanics, Electricity, Magnetism, Optics, and Modern Physics with formula sheets, derivations, and solved board-exam examples.",
    total_lessons: 4,
    lessons: [
      {
        lesson_id: "phy-1",
        lesson_order: 1,
        lesson_title: "Laws of Motion, Force & Work-Energy",
        duration: "35 min",
        summary:
          "Understand Newton's three laws, momentum conservation, friction, work, kinetic and potential energy with solved problems.",
        keyPoints: [
          "Newton's 1st Law (Inertia): An object stays at rest or uniform motion unless acted on by an external net force.",
          "Newton's 2nd Law: Force equals rate of change of momentum (F = ma for constant mass).",
          "Newton's 3rd Law: Every action has an equal and opposite reaction acting on two different bodies.",
          "Law of Conservation of Energy: Total mechanical energy (KE + PE) remains constant in an isolated frictionless system.",
        ],
        formulas: [
          "F = m × a",
          "p = m × v  (Momentum)",
          "W = F × d × cos(θ)",
          "KE = ½mv²  |  PE = mgh",
          "P = W / t  (Power in Watts)",
        ],
        example: {
          problem: "A 2 kg ball accelerates from rest to 10 m/s in 4 s. Find the net force applied.",
          solution: "a = (v - u) / t = (10 - 0) / 4 = 2.5 m/s². Therefore F = m × a = 2 × 2.5 = 5 N.",
        },
        examTip: "Always draw a Free Body Diagram (FBD) first and keep all values in SI units (kg, m, s, N).",
      },
      {
        lesson_id: "phy-2",
        lesson_order: 2,
        lesson_title: "Electricity, Ohm's Law & Circuits",
        duration: "40 min",
        summary:
          "Learn electric current, potential difference, resistance, series/parallel networks, and Joule heating effects.",
        keyPoints: [
          "Ohm's Law: At constant temperature, current through a conductor is directly proportional to potential difference (V = IR).",
          "Series combination: Same current flows through all resistors; total resistance adds up.",
          "Parallel combination: Same voltage across each branch; equivalent resistance is less than the smallest resistor.",
          "Commercial unit of energy: 1 kWh (1 unit) = 3.6 × 10⁶ Joules.",
        ],
        formulas: [
          "I = Q / t  |  V = W / Q",
          "V = I × R",
          "R_series = R₁ + R₂ + R₃",
          "1/R_parallel = 1/R₁ + 1/R₂ + 1/R₃",
          "P = V × I = I²R = V²/R  |  H = I²Rt",
        ],
        example: {
          problem: "Two 6 Ω resistors are connected in parallel across a 12 V battery. Find total current.",
          solution: "1/Rp = 1/6 + 1/6 = 2/6 ⇒ Rp = 3 Ω. Current I = V / Rp = 12 / 3 = 4 A.",
        },
        examTip: "Remember: Ammeter is always connected in series (low resistance); Voltmeter in parallel (high resistance).",
      },
      {
        lesson_id: "phy-3",
        lesson_order: 3,
        lesson_title: "Ray Optics: Mirrors, Lenses & Refraction",
        duration: "35 min",
        summary:
          "Master reflection, refraction, Snell's Law, mirror/lens formulas, magnification, and power of a lens.",
        keyPoints: [
          "Angle of incidence equals angle of reflection (∠i = ∠r) in the same plane.",
          "Snell's Law describes light bending when moving between media of different refractive indices.",
          "Concave mirrors and convex lenses are converging; convex mirrors and concave lenses are diverging.",
          "Power of a lens is measured in Diopters (D), positive for convex and negative for concave.",
        ],
        formulas: [
          "n = c / v  |  n₁ sin(i) = n₂ sin(r)",
          "Mirror Formula: 1/f = 1/v + 1/u",
          "Lens Formula: 1/f = 1/v − 1/u",
          "Power: P = 1 / f(in meters)",
          "Magnification (Lens): m = h'/h = v/u",
        ],
        example: {
          problem: "Find the power of a convex lens with focal length +25 cm.",
          solution: "f = +25 cm = +0.25 m. Power P = 1 / 0.25 = +4 D.",
        },
        examTip: "Master the New Cartesian Sign Convention: object distance u is almost always negative.",
      },
      {
        lesson_id: "phy-4",
        lesson_order: 4,
        lesson_title: "Modern Physics & Semiconductors",
        duration: "30 min",
        summary:
          "Cover photoelectric effect, Bohr's atomic model, radioactive decay basics, and p-n junction diodes.",
        keyPoints: [
          "Photoelectric effect proves light behaves as particles (photons) with energy E = hν.",
          "Threshold frequency (ν₀) is the minimum frequency needed to eject electrons from a metal surface.",
          "p-type semiconductors are doped with trivalent impurities (holes); n-type with pentavalent (electrons).",
          "A p-n junction diode conducts easily in forward bias and blocks current in reverse bias (used as a rectifier).",
        ],
        formulas: [
          "E = hν = hc / λ",
          "Einstein's Photoelectric Eq: K_max = hν − Φ₀",
          "de Broglie Wavelength: λ = h / (mv)",
          "Mass–Energy Equivalence: E = mc²",
        ],
        example: {
          problem: "If photon energy is 4.2 eV and work function is 2.2 eV, find maximum kinetic energy of emitted electrons.",
          solution: "K_max = hν − Φ₀ = 4.2 − 2.2 = 2.0 eV.",
        },
        examTip: "Contrast Half-Wave vs Full-Wave Rectifier diagrams clearly for guaranteed board marks.",
      },
    ],
  },
  {
    course_id: "chemistry-10-12",
    isAcademic: true,
    course_name: "Chemistry (Class 10–12)",
    category: "Science (10th–12th)",
    level: "Class 10–12",
    icon: "sparkles",
    variant: "magenta",
    description:
      "Concise notes for Physical, Inorganic, and Organic Chemistry covering reactions, periodic trends, acids/bases, and named mechanisms.",
    total_lessons: 4,
    lessons: [
      {
        lesson_id: "che-1",
        lesson_order: 1,
        lesson_title: "Atomic Structure & Periodic Trends",
        duration: "30 min",
        summary:
          "Electronic configuration, quantum numbers, atomic radius, ionization enthalpy, and electronegativity across periods and groups.",
        keyPoints: [
          "Aufbau Principle fills orbitals in increasing energy order (1s, 2s, 2p, 3s, 3p, 4s, 3d...).",
          "Across a period (left → right): Atomic size decreases; Ionization energy & Electronegativity increase.",
          "Down a group (top → bottom): Atomic size increases; Metallic character increases.",
          "Pauli Exclusion Principle: No two electrons in an atom can share all four quantum numbers.",
        ],
        formulas: [
          "Max electrons in shell n = 2n²",
          "c = ν × λ  (Wave relation)",
          "Z_eff = Z − σ  (Effective nuclear charge)",
        ],
        example: {
          problem: "Why is the atomic radius of Fluorine smaller than Lithium?",
          solution: "Both have 2 shells, but Fluorine has a higher nuclear charge (+9 vs +3), pulling electrons closer to the nucleus.",
        },
        examTip: "Remember the classic exceptions: Nitrogen > Oxygen in ionization energy due to half-filled 2p³ stability.",
      },
      {
        lesson_id: "che-2",
        lesson_order: 2,
        lesson_title: "Chemical Reactions, Acids, Bases & pH",
        duration: "35 min",
        summary:
          "Types of reactions, balancing equations, redox, pH scale, neutralization, and everyday salts.",
        keyPoints: [
          "Types: Combination, Decomposition, Displacement, Double Displacement, and Redox reactions.",
          "OIL RIG: Oxidation Is Loss of electrons; Reduction Is Gain of electrons.",
          "pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic (each step changes [H⁺] by 10×).",
          "Important salts: Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), Plaster of Paris (CaSO₄·½H₂O).",
        ],
        formulas: [
          "pH = −log₁₀[H⁺]",
          "pOH = −log₁₀[OH⁻]  |  pH + pOH = 14 (at 25°C)",
          "Acid + Base → Salt + Water (Neutralization)",
        ],
        example: {
          problem: "Calculate the pH of a 0.001 M HCl solution.",
          solution: "HCl dissociates completely, so [H⁺] = 10⁻³ M. pH = −log₁₀(10⁻³) = 3.",
        },
        examTip: "Always verify both atoms AND charges are balanced in redox half-equations.",
      },
      {
        lesson_id: "che-3",
        lesson_order: 3,
        lesson_title: "Organic Chemistry: Functional Groups & Reactions",
        duration: "40 min",
        summary:
          "IUPAC nomenclature, isomerism, substitution vs elimination, and high-yield named organic reactions.",
        keyPoints: [
          "Carbon forms strong covalent bonds due to tetravalency and catenation.",
          "Key functional groups: −OH (alcohol), −CHO (aldehyde), −CO− (ketone), −COOH (carboxylic acid).",
          "Markovnikov's Rule: In HX addition to unsymmetrical alkenes, H attaches to the carbon with more H atoms.",
          "Esterification: Alcohol + Carboxylic Acid ⇌ Ester + Water (in presence of conc. H₂SO₄).",
        ],
        formulas: [
          "Alkanes: CₙH₂ₙ₊₂",
          "Alkenes: CₙH₂ₙ",
          "Alkynes: CₙH₂ₙ₋₂",
          "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",
        ],
        example: {
          problem: "Name the product when ethanol is heated with excess conc. H₂SO₄ at 170°C.",
          solution: "Dehydration removes H₂O to form Ethene (CH₂=CH₂).",
        },
        examTip: "Create a one-page conversion flowchart (Alkene → Alcohol → Aldehyde → Acid) for last-minute revision.",
      },
      {
        lesson_id: "che-4",
        lesson_order: 4,
        lesson_title: "Solutions, Mole Concept & Electrochemistry",
        duration: "35 min",
        summary:
          "Molarity, molality, colligative properties, galvanic cells, and the Nernst equation.",
        keyPoints: [
          "1 mole = 6.022 × 10²³ particles (Avogadro's number).",
          "Molality (m) is temperature-independent; Molarity (M) depends on volume/temperature.",
          "Anode is where oxidation occurs; Cathode is where reduction occurs (AN OX, RED CAT).",
          "Colligative properties depend only on the number of solute particles, not their chemical nature.",
        ],
        formulas: [
          "n = Given mass / Molar mass",
          "Molarity M = moles of solute / V(in Liters)",
          "Molality m = moles of solute / mass of solvent(kg)",
          "E°_cell = E°_cathode − E°_anode",
        ],
        example: {
          problem: "Find molarity of 4 g NaOH dissolved in 500 mL water (Molar mass of NaOH = 40 g/mol).",
          solution: "moles n = 4 / 40 = 0.1 mol. V = 0.5 L. Molarity M = 0.1 / 0.5 = 0.2 M.",
        },
        examTip: "In exams, clearly state whether mass of solvent (kg) or volume of solution (L) is used.",
      },
    ],
  },
  {
    course_id: "biology-10-12",
    isAcademic: true,
    course_name: "Biology (Class 10–12)",
    category: "Science (10th–12th)",
    level: "Class 10–12",
    icon: "globe",
    variant: "emerald",
    description:
      "Crisp revision notes for Cell Biology, Genetics, Human Physiology, Plant Life, Ecology, and Biotechnology.",
    total_lessons: 4,
    lessons: [
      {
        lesson_id: "bio-1",
        lesson_order: 1,
        lesson_title: "Cell Structure, Mitosis & Meiosis",
        duration: "30 min",
        summary:
          "Compare prokaryotic vs eukaryotic cells, organelles, and the stages and purposes of cell division.",
        keyPoints: [
          "Mitochondria produce ATP (cellular respiration); Ribosomes synthesize proteins.",
          "Lysosomes contain digestive enzymes; Chloroplasts perform photosynthesis in plant cells.",
          "Mitosis produces 2 identical diploid daughter cells (growth & repair).",
          "Meiosis produces 4 genetically varied haploid gametes (sexual reproduction).",
        ],
        formulas: [
          "Mitosis: 1 cell (2n) → 2 identical cells (2n)",
          "Meiosis: 1 cell (2n) → 4 haploid gametes (n)",
          "Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
        ],
        example: {
          problem: "Why is Meiosis called reductional division?",
          solution: "Because it halves the chromosome number from diploid (2n) to haploid (n) so fertilization restores 2n.",
        },
        examTip: "Practice neat comparison tables (Prokaryote vs Eukaryote, Mitosis vs Meiosis) for quick marks.",
      },
      {
        lesson_id: "bio-2",
        lesson_order: 2,
        lesson_title: "Genetics, DNA & Mendel's Laws",
        duration: "35 min",
        summary:
          "Mendelian inheritance, Punnett squares, DNA structure, transcription, and translation basics.",
        keyPoints: [
          "DNA is a double helix with complementary base pairing: A=T (2 H-bonds), G≡C (3 H-bonds).",
          "Central Dogma: DNA → (Transcription) → mRNA → (Translation) → Protein.",
          "Mendel's Laws: Dominance, Segregation, and Independent Assortment.",
          "Monohybrid F2 phenotypic ratio is 3:1 (genotypic 1:2:1); Dihybrid ratio is 9:3:3:1.",
        ],
        formulas: [
          "Chargaff's Rule: [A] = [T]  and  [G] = [C]",
          "Monohybrid Ratio: 3 : 1  |  Dihybrid Ratio: 9 : 3 : 3 : 1",
        ],
        example: {
          problem: "If a DNA strand reads 5'-ATGCGTA-3', write its complementary strand.",
          solution: "3'-TACGCAT-5' (pairing A↔T and G↔C).",
        },
        examTip: "Always label parental gametes, F1, and F2 generations when drawing Punnett squares.",
      },
      {
        lesson_id: "bio-3",
        lesson_order: 3,
        lesson_title: "Human Physiology: Heart, Lungs & Nervous System",
        duration: "35 min",
        summary:
          "Understand double circulation, gas exchange in alveoli, nephron filtration, and reflex arcs.",
        keyPoints: [
          "Human heart has 4 chambers ensuring oxygenated & deoxygenated blood never mix (double circulation).",
          "Alveoli provide huge surface area and thin walls for rapid O₂/CO₂ diffusion.",
          "Nephron is the structural and functional unit of the kidney (ultrafiltration & reabsorption).",
          "Reflex arc bypasses the brain via the spinal cord for instant protective responses.",
        ],
        formulas: [
          "Aerobic Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36–38 ATP",
          "Blood flow: Vena Cava → RA → RV → Lungs → LA → LV → Aorta",
        ],
        example: {
          problem: "Why do ventricles have thicker muscular walls than atria?",
          solution: "Ventricles must pump blood under high pressure to the lungs and entire body, while atria only push blood into nearby ventricles.",
        },
        examTip: "Keep arrows clear in circulation flow diagrams — examiners scan flow order first!",
      },
      {
        lesson_id: "bio-4",
        lesson_order: 4,
        lesson_title: "Ecology, Environment & Biotechnology",
        duration: "30 min",
        summary:
          "Food chains, 10% energy law, biodiversity conservation, PCR, and recombinant DNA essentials.",
        keyPoints: [
          "10% Law (Lindeman): Only ~10% of energy transfers to the next trophic level; the rest is lost as heat.",
          "Biomagnification: Non-biodegradable toxins (like DDT) concentrate up the food chain.",
          "Restriction enzymes ('molecular scissors') cut DNA at specific palindromic recognition sites.",
          "PCR amplifies DNA through 3 steps: Denaturation, Annealing, and Extension.",
        ],
        formulas: [
          "Energy Transfer: E_next = 0.10 × E_previous",
          "PCR Steps: Denaturation (94°C) → Annealing (55°C) → Extension (72°C)",
        ],
        example: {
          problem: "If producers hold 10,000 J of energy, how much reaches secondary consumers?",
          solution: "Primary consumers get 1,000 J (10%); secondary consumers get 100 J (10% of 1,000 J).",
        },
        examTip: "Mention real applications like insulin production and Bt crops for Biotechnology answers.",
      },
    ],
  },
  {
    course_id: "mathematics-10-12",
    isAcademic: true,
    course_name: "Mathematics (Class 10–12)",
    category: "Mathematics",
    level: "Class 10–12",
    icon: "trendUp",
    variant: "violet",
    description:
      "Essential board & competitive math notes: Algebra, Trigonometry, Coordinate Geometry, Calculus, and Probability.",
    total_lessons: 4,
    lessons: [
      {
        lesson_id: "mat-1",
        lesson_order: 1,
        lesson_title: "Quadratic Equations & Arithmetic Progressions",
        duration: "30 min",
        summary:
          "Quadratic formula, nature of roots via discriminant, and AP nth-term and sum formulas.",
        keyPoints: [
          "For ax² + bx + c = 0, discriminant D = b² − 4ac decides root nature.",
          "D > 0: two distinct real roots; D = 0: equal real roots; D < 0: complex/no real roots.",
          "AP has a constant common difference d = aₙ − aₙ₋₁.",
        ],
        formulas: [
          "x = (−b ± √(b² − 4ac)) / (2a)",
          "aₙ = a + (n − 1)d",
          "Sₙ = (n/2) × [2a + (n − 1)d] = (n/2)(a + l)",
        ],
        example: {
          problem: "Find the 10th term of the AP: 3, 7, 11, 15, ...",
          solution: "a = 3, d = 4, n = 10 ⇒ a₁₀ = 3 + (10 − 1)×4 = 3 + 36 = 39.",
        },
        examTip: "State the values of a, b, c (or a, d, n) before substituting into formulas for step marking.",
      },
      {
        lesson_id: "mat-2",
        lesson_order: 2,
        lesson_title: "Trigonometry & Standard Identities",
        duration: "35 min",
        summary:
          "Primary trigonometric ratios, exact values at standard angles, identities, and heights & distances.",
        keyPoints: [
          "SOH-CAH-TOA: sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj.",
          "sin(90° − θ) = cos θ  and  tan(90° − θ) = cot θ.",
          "Angle of elevation looks UP from the horizontal; angle of depression looks DOWN.",
        ],
        formulas: [
          "sin²θ + cos²θ = 1",
          "1 + tan²θ = sec²θ",
          "1 + cot²θ = cosec²θ",
          "sin(2θ) = 2sinθcosθ",
        ],
        example: {
          problem: "If sin θ = 3/5 (acute angle), find cos θ and tan θ.",
          solution: "cos θ = √(1 − 9/25) = 4/5. tan θ = sin θ / cos θ = 3/4.",
        },
        examTip: "In identity proofs, always convert tricky terms to sin θ and cos θ first.",
      },
      {
        lesson_id: "mat-3",
        lesson_order: 3,
        lesson_title: "Calculus: Limits, Derivatives & Integrals",
        duration: "45 min",
        summary:
          "Core Class 11–12 differentiation and integration rules with maxima/minima applications.",
        keyPoints: [
          "Derivative measures instantaneous rate of change (slope of the tangent line).",
          "Integration is the reverse of differentiation (area under the curve for definite integrals).",
          "At local maxima/minima, f'(x) = 0; check f''(x) < 0 (max) or f''(x) > 0 (min).",
        ],
        formulas: [
          "d/dx(xⁿ) = n·xⁿ⁻¹  |  d/dx(sin x) = cos x",
          "Product Rule: (uv)' = u'v + uv'",
          "∫xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)",
          "∫sin x dx = −cos x + C  |  ∫eˣ dx = eˣ + C",
        ],
        example: {
          problem: "Differentiate f(x) = 3x⁴ − 5x² + 7.",
          solution: "f'(x) = 12x³ − 10x.",
        },
        examTip: "Never forget '+ C' (constant of integration) in indefinite integrals!",
      },
      {
        lesson_id: "mat-4",
        lesson_order: 4,
        lesson_title: "Probability & Statistics",
        duration: "30 min",
        summary:
          "Mean, median, mode, variance, conditional probability, and Bayes' theorem overview.",
        keyPoints: [
          "Probability always lies between 0 (impossible) and 1 (certain).",
          "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
          "Two events A & B are independent if P(A ∩ B) = P(A) × P(B).",
        ],
        formulas: [
          "P(E) = Favorable outcomes / Total outcomes",
          "P(not E) = 1 − P(E)",
          "Conditional: P(A|B) = P(A ∩ B) / P(B)",
          "Empirical Relation: 3 Median = Mode + 2 Mean",
        ],
        example: {
          problem: "Find the probability of getting at least one head when tossing two fair coins.",
          solution: "Sample space = {HH, HT, TH, TT}. P(at least 1 head) = 1 − P(TT) = 1 − 1/4 = 3/4.",
        },
        examTip: "Using the complement rule '1 − P(none)' saves time on 'at least one' problems.",
      },
    ],
  },
  {
    course_id: "english-10-12",
    isAcademic: true,
    course_name: "English (Class 10–12)",
    category: "Languages",
    level: "Class 10–12",
    icon: "book",
    variant: "amber",
    description:
      "Grammar mastery, reading comprehension tactics, formal writing templates (letters, essays, reports), and literature analysis.",
    total_lessons: 3,
    lessons: [
      {
        lesson_id: "eng-1",
        lesson_order: 1,
        lesson_title: "Grammar Essentials: Tenses, Voice & Reported Speech",
        duration: "30 min",
        summary:
          "High-scoring grammar rules covering subject-verb agreement, active/passive voice, and direct/indirect speech.",
        keyPoints: [
          "Subject-Verb Agreement: Singular subjects take singular verbs; collective nouns depend on meaning.",
          "Active → Passive: Object becomes subject + 'be' verb (matching tense) + Past Participle (V₃).",
          "Reported Speech: Present tense shifts back to past ('am/is' → 'was', 'will' → 'would', 'can' → 'could').",
          "Modals (should, must, might, could) are always followed by the base verb (V₁).",
        ],
        formulas: [
          "Passive Present Perfect: has/have + been + V₃",
          "Indirect: She said, 'I am studying.' → She said that she was studying.",
        ],
        example: {
          problem: "Convert to passive voice: 'The students completed the project.'",
          solution: "'The project was completed by the students.'",
        },
        examTip: "Check tense consistency across the whole sentence before finalizing editing/omission answers.",
      },
      {
        lesson_id: "eng-2",
        lesson_order: 2,
        lesson_title: "Writing Skills: Essays, Formal Letters & Reports",
        duration: "35 min",
        summary:
          "Exam-ready templates for formal letters, analytical paragraphs, notices, articles, and reports.",
        keyPoints: [
          "Formal Letter Order: Sender's Address → Date → Receiver's Address → Subject → Salutation → 3-Part Body → Sign-off.",
          "Essay Structure: Hook + Thesis (Intro) → 2–3 PEEL Body Paragraphs (Point, Evidence, Explain, Link) → Summary Conclusion.",
          "Notice Writing: Always keep inside a box with heading, date, crisp 50-word body, and issuer name/role.",
        ],
        formulas: [
          "Body Flow: Problem/Context → Key Arguments/Effects → Practical Solution",
        ],
        example: {
          problem: "What makes a high-scoring Article title?",
          solution: "Keep it short, catchy, and directly tied to the central theme (e.g., 'Digital Detox: Reclaiming Focus in a Wired World').",
        },
        examTip: "Neat formatting, proper paragraph breaks, and staying within word limits easily earn 2–3 bonus marks.",
      },
      {
        lesson_id: "eng-3",
        lesson_order: 3,
        lesson_title: "Reading Comprehension & Literature Analysis",
        duration: "30 min",
        summary:
          "Skimming/scanning strategies for unseen passages plus literary devices and character analysis frameworks.",
        keyPoints: [
          "Read questions FIRST before reading an unseen passage so your eyes scan for exact clues.",
          "Key Literary Devices: Metaphor (direct comparison), Simile (uses 'like/as'), Alliteration, Personification, Irony.",
          "In long-answer literature responses, cite 1–2 short exact lines or key incidents to support your point.",
        ],
        formulas: [
          "Inference Answer = Textual Clue + Author's Intent",
        ],
        example: {
          problem: "Identify the literary device: 'The wind whispered secrets through the pines.'",
          solution: "Personification — giving a human action ('whispered') to a non-human element ('wind').",
        },
        examTip: "Paraphrase comprehension answers in your own words instead of copying whole paragraphs verbatim.",
      },
    ],
  },
  {
    course_id: "economics-10-12",
    isAcademic: true,
    course_name: "Economics & Business (10–12)",
    category: "Commerce & Humanities",
    level: "Class 10–12",
    icon: "analytics",
    variant: "emerald",
    description:
      "Clear notes on Microeconomics, Demand & Supply, Macroeconomics (GDP, Inflation & Banking), and Management basics.",
    total_lessons: 3,
    lessons: [
      {
        lesson_id: "eco-1",
        lesson_order: 1,
        lesson_title: "Demand, Supply & Market Equilibrium",
        duration: "30 min",
        summary:
          "Law of Demand, elasticity, supply shifts, and equilibrium price determination.",
        keyPoints: [
          "Law of Demand: Inverse relationship between price and quantity demanded (ceteris paribus).",
          "Law of Supply: Direct relationship between price and quantity supplied.",
          "Market Equilibrium occurs where Quantity Demanded = Quantity Supplied.",
        ],
        formulas: [
          "Price Elasticity of Demand: Ed = (% ΔQ) / (% ΔP)",
          "Profit = Total Revenue (TR) − Total Cost (TC)",
        ],
        example: {
          problem: "If price rises by 10% and demand falls by 20%, calculate |Ed|.",
          solution: "|Ed| = 20% / 10% = 2 (Elastic demand).",
        },
        examTip: "Always label both axes (Price on Y, Quantity on X) and equilibrium point E on graphs.",
      },
      {
        lesson_id: "eco-2",
        lesson_order: 2,
        lesson_title: "Macroeconomics: GDP, Money & Banking",
        duration: "30 min",
        summary:
          "National income basics, inflation, central bank (RBI) monetary policy tools, and fiscal deficits.",
        keyPoints: [
          "GDP measures the total market value of final goods & services produced domestically in a year.",
          "Repo Rate ↑ makes borrowing costlier → slows inflation; Repo Rate ↓ encourages growth.",
          "Fiscal Deficit = Total Expenditure − Total Receipts (excluding borrowings).",
        ],
        formulas: [
          "GDP = C + I + G + (X − M)",
          "Real GDP = (Nominal GDP / Price Index) × 100",
        ],
        example: {
          problem: "Why are intermediate goods excluded from GDP?",
          solution: "To avoid double counting — their value is already included in the final product price.",
        },
        examTip: "Use crisp bullet points to contrast Monetary Policy (RBI) vs Fiscal Policy (Government).",
      },
      {
        lesson_id: "eco-3",
        lesson_order: 3,
        lesson_title: "Principles of Management & Entrepreneurship",
        duration: "25 min",
        summary:
          "POSDCORB functions, Fayol's principles, marketing mix (4 Ps), and financial literacy essentials.",
        keyPoints: [
          "5 core management functions: Planning, Organizing, Staffing, Directing, Controlling.",
          "Marketing Mix (4 Ps): Product, Price, Place, Promotion.",
          "Unity of Command: Each employee should receive orders from only one manager.",
        ],
        formulas: [
          "Working Capital = Current Assets − Current Liabilities",
        ],
        example: {
          problem: "Why is Planning considered the primary function of management?",
          solution: "It sets the goals and direction that all other functions (organizing, directing, controlling) depend on.",
        },
        examTip: "Include one short real-world brand example in business case-study answers.",
      },
    ],
  },
  {
    course_id: "history-civics-10-12",
    isAcademic: true,
    course_name: "History & Civics (10–12)",
    category: "Commerce & Humanities",
    level: "Class 10–12",
    icon: "library",
    variant: "magenta",
    description:
      "Structured timelines for Modern History, Indian Freedom Movement, Constitutional Rights, Democracy, and Governance.",
    total_lessons: 3,
    lessons: [
      {
        lesson_id: "his-1",
        lesson_order: 1,
        lesson_title: "Nationalism & Indian Freedom Movement Timeline",
        duration: "30 min",
        summary:
          "Key milestones from 1857 to 1947 with causes, leaders, and lasting impact.",
        keyPoints: [
          "1857: First War of Independence — sparked unified anti-colonial consciousness.",
          "1919–1922: Jallianwala Bagh & Non-Cooperation Movement led by Mahatma Gandhi.",
          "1930: Civil Disobedience & Dandi Salt March challenging British salt monopoly.",
          "1942: Quit India Movement ('Do or Die') → 1947: Indian Independence Act.",
        ],
        formulas: [
          "Timeline Anchor: 1857 → 1885 (INC) → 1920 (NCM) → 1930 (CDM) → 1942 (QIM) → 1947",
        ],
        example: {
          problem: "Why did Gandhi choose Salt for the 1930 Civil Disobedience Movement?",
          solution: "Salt was an everyday necessity used by every citizen regardless of caste, class, or region — uniting the whole nation.",
        },
        examTip: "Write history answers chronologically: Background → Event → Impact.",
      },
      {
        lesson_id: "his-2",
        lesson_order: 2,
        lesson_title: "Indian Constitution & Fundamental Rights",
        duration: "30 min",
        summary:
          "Preamble values, 6 Fundamental Rights, Directive Principles, and Federalism.",
        keyPoints: [
          "Preamble defines India as Sovereign, Socialist, Secular, Democratic, Republic.",
          "6 Fundamental Rights: Equality, Freedom, Against Exploitation, Religion, Culture & Education, Constitutional Remedies (Art. 32).",
          "Separation of Powers: Legislature makes laws, Executive implements, Judiciary interprets.",
        ],
        formulas: [
          "3 Lists: Union List (Defense, Currency) | State List (Police, Agriculture) | Concurrent List (Education)",
        ],
        example: {
          problem: "Why is Article 32 called the 'Heart and Soul' of the Constitution?",
          solution: "It empowers citizens to move the Supreme Court directly if any Fundamental Right is violated.",
        },
        examTip: "Quote Article numbers like Art. 14, 19, 21, and 32 to make civics answers stand out.",
      },
      {
        lesson_id: "his-3",
        lesson_order: 3,
        lesson_title: "Global History: Industrialization & World Wars",
        duration: "25 min",
        summary:
          "Industrial Revolution, rise of nationalism in Europe, World Wars, and the formation of the United Nations.",
        keyPoints: [
          "Industrial Revolution shifted economies from agrarian to factory-based manufacturing and urbanization.",
          "WWI (1914–1918) → Treaty of Versailles (1919) → economic crisis → rise of authoritarian regimes.",
          "WWII (1939–1945) led to decolonization and creation of the UN to maintain international peace.",
        ],
        formulas: [
          "M.A.I.N. Causes of WWI: Militarism · Alliances · Imperialism · Nationalism",
        ],
        example: {
          problem: "Name two primary organs of the United Nations.",
          solution: "The UN General Assembly and the UN Security Council (plus ICJ, ECOSOC, Secretariat).",
        },
        examTip: "Acronyms like M.A.I.N. make long-answer cause questions effortless to recall.",
      },
    ],
  },
];

/**
 * Rich revision study notes for existing/recent Coding courses too!
 */
export const CODING_COURSE_NOTES = {
  java: [
    {
      title: "Java Core & OOP Pillars",
      keyPoints: [
        "Encapsulation: Wrap data (private fields) with public getters/setters.",
        "Inheritance: Reuse parent behavior via `extends`.",
        "Polymorphism: Compile-time (overloading) and runtime (overriding).",
        "Abstraction: Hide complexity using `abstract` classes and `interface`s.",
      ],
      formulas: ["public class Main { public static void main(String[] args) { ... } }"],
      examTip: "Always differentiate `==` (reference equality) from `.equals()` (content equality).",
    },
    {
      title: "Collections, Exceptions & Best Practices",
      keyPoints: [
        "Use `ArrayList` for fast index access, `HashMap` for O(1) average key-value lookups, `HashSet` for unique items.",
        "Always close resources using try-with-resources (`try (Scanner sc = ...) {}`).",
        "Prefer checked vs unchecked exception clarity — never swallow exceptions with empty catch blocks.",
      ],
      formulas: ["Map<String, Integer> freq = new HashMap<>();"],
      examTip: "Know time complexities of `ArrayList`, `LinkedList`, and `HashMap` for interviews.",
    },
  ],
  python: [
    {
      title: "Python Core Syntax & Data Structures",
      keyPoints: [
        "`list` (mutable, ordered), `tuple` (immutable, ordered), `set` (unique), `dict` (key-value).",
        "Use list comprehensions for clean, readable transforms.",
        "Indentation defines code blocks — stick strictly to 4 spaces.",
      ],
      formulas: ["squares = [x*x for x in range(10) if x % 2 == 0]"],
      examTip: "Remember: default mutable arguments like `def fn(a=[])` persist across calls — use `None` instead!",
    },
    {
      title: "Functions, OOP & Modules",
      keyPoints: [
        "Use `with open('file.txt') as f:` for safe file handling.",
        "Classes use `__init__(self, ...)` constructor to initialize instance attributes.",
        "Use virtual environments (`python -m venv venv`) to isolate project dependencies.",
      ],
      formulas: ["class Student:\n  def __init__(self, name): self.name = name"],
      examTip: "Practice `map`, `filter`, slicing (`arr[::-1]`), and dictionary `.get(key, default)`.",
    },
  ],
  react: [
    {
      title: "React Components, Props & Hooks",
      keyPoints: [
        "Components are reusable UI functions returning JSX; props flow downward (one-way data flow).",
        "`useState` manages local interactive state; updating state triggers a re-render.",
        "`useEffect` runs side effects (API fetches, timers) — always clean up intervals/listeners!",
      ],
      formulas: ["const [count, setCount] = useState(0);"],
      examTip: "Always give list items a stable unique `key` prop — avoid array index when lists reorder.",
    },
    {
      title: "Routing, API State & Performance",
      keyPoints: [
        "Use React Router (`<Routes>`, `<Link>`, `useNavigate`) for instant SPA navigation.",
        "Always handle 3 UI states for API calls: **Loading**, **Error**, and **Success/Empty**.",
        "Memoize expensive calculations with `useMemo` and keep components focused and modular.",
      ],
      formulas: ["useEffect(() => { fetchData(); }, [userId]);"],
      examTip: "Centralize API requests (like `src/services/api.js`) to inject auth tokens cleanly.",
    },
  ],
  html: [
    {
      title: "Semantic HTML5 & Accessibility",
      keyPoints: [
        "Prefer `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` over generic `<div>`s.",
        "Always add `alt` text on images, `<label htmlFor>` on inputs, and `aria-label` on icon buttons.",
        "Use one clear `<h1>` per page followed by logical `<h2>`/`<h3>` hierarchy.",
      ],
      formulas: ["<meta name='viewport' content='width=device-width, initial-scale=1.0'>"],
      examTip: "Semantic HTML improves SEO, screen reader usability, and maintainability at the same time.",
    },
    {
      title: "CSS Flexbox, Grid & Responsive Design",
      keyPoints: [
        "Flexbox excels at 1-D layouts (navbars, rows); CSS Grid excels at 2-D card/dashboard grids.",
        "Use `overflow-x: clip`, `min()` / `clamp()`, and media queries (`@media (max-width: 768px)`) to prevent mobile collisions.",
        "Prefer `aspect-ratio` and percentage widths instead of fixed pixel positions.",
      ],
      formulas: ["grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));"],
      examTip: "Always test layouts at `375px` phone width and `768px` tablet width before deploying.",
    },
  ],
  sql: [
    {
      title: "SQL Queries, Joins & Aggregations",
      keyPoints: [
        "Clause order: `SELECT` → `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY`.",
        "`INNER JOIN` returns matching rows; `LEFT JOIN` keeps all rows from the left table.",
        "Use `WHERE` to filter raw rows and `HAVING` to filter grouped aggregates.",
      ],
      formulas: ["SELECT category, COUNT(*) FROM courses GROUP BY category HAVING COUNT(*) > 1;"],
      examTip: "Always use parameterized queries (`?`) in backend code to stop SQL Injection!",
    },
    {
      title: "Database Design, Keys & Indexing",
      keyPoints: [
        "Primary Key uniquely identifies each row; Foreign Key enforces relational integrity.",
        "Normalization (1NF → 2NF → 3NF) reduces duplicate data and update anomalies.",
        "Add indexes on columns frequently used in `WHERE`, `JOIN`, and `ORDER BY`.",
      ],
      formulas: ["CREATE INDEX idx_users_email ON users(email);"],
      examTip: "Explain `mysql.createPool` connection pooling — it scales far better than single connections.",
    },
  ],
};

export function getCodingNotesForCourse(courseName = "") {
  const lower = String(courseName).toLowerCase();
  if (lower.includes("java") && !lower.includes("javascript")) return CODING_COURSE_NOTES.java;
  if (lower.includes("python")) return CODING_COURSE_NOTES.python;
  if (lower.includes("react")) return CODING_COURSE_NOTES.react;
  if (lower.includes("html") || lower.includes("css")) return CODING_COURSE_NOTES.html;
  if (lower.includes("sql") || lower.includes("database")) return CODING_COURSE_NOTES.sql;
  return [
    {
      title: "Quick Study Strategy",
      keyPoints: [
        "Break each lesson into 25-minute focused study blocks (Pomodoro method).",
        "Take short bullet notes in your own words and build one small practice example.",
        "Review notes 24 hours and 7 days later (spaced repetition) for long-term memory.",
      ],
      formulas: ["Learn → Practice → Test → Revise"],
      examTip: "Ask SkillForge AI Mentor anytime you want a summary or practice question!",
    },
  ];
}

export function getAcademicCourseById(courseId) {
  return ACADEMIC_COURSES.find((c) => String(c.course_id) === String(courseId)) || null;
}

export function getEnrolledAcademicIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(ACADEMIC_ENROLL_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveEnrolledAcademicIds(ids) {
  try {
    localStorage.setItem(ACADEMIC_ENROLL_KEY, JSON.stringify([...new Set(ids)]));
  } catch {
    // ignore storage errors
  }
}

export function getCompletedAcademicLessons() {
  try {
    const raw = JSON.parse(localStorage.getItem(ACADEMIC_DONE_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function markAcademicLessonDone(lessonId) {
  const current = getCompletedAcademicLessons();
  if (!current.includes(lessonId)) {
    const next = [...current, lessonId];
    localStorage.setItem(ACADEMIC_DONE_KEY, JSON.stringify(next));
    return next;
  }
  return current;
}
