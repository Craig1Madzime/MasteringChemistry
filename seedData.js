// Real course content, built from the teacher's own worksheets/handouts.
// Each lesson of type "document" renders its `content` HTML inline on the
// student dashboard, and links to the original PDF via `pdfUrl` so students
// can also download/print it.

function equilibriumCourse() {
  return {
    course: {
      title: "Equilibrium Mastery: Kc, Le Chatelier's Principle & Exam Technique",
      description: "A complete walkthrough of A-Level chemical equilibria: dynamic equilibrium, Kc, Le Chatelier's Principle, and how concentration, pressure, temperature and catalysts each affect a system — plus a worked exam-question bank and a weekly live Q&A.",
      price: 25,
      currency: 'USD',
      level: 'AS/A Level (9701)',
      coverImage: '/img/course-cover.svg'
    },
    lessons: [
      {
        order: 1, title: 'Dynamic Equilibrium: the big idea', type: 'document', freePreview: true,
        pdfUrl: '/materials/equilibrium-survival-kit.pdf',
        content: `
          <h3>Dynamic Equilibrium</h3>
          <p>In a closed system, the forward and reverse reactions never stop. At equilibrium, the forward rate equals the reverse rate, so concentrations stay constant — the reaction hasn't stopped, it has <em>balanced</em>.</p>
          <div class="formula">REACTANTS ⇌ PRODUCTS<br>forward rate = reverse rate</div>
          <div class="tip">Exam survival tip: at equilibrium, forward rate = reverse rate — not "equal concentrations".</div>
          <h4>Reaching equilibrium over time</h4>
          <p>Early on, the forward rate is high and the reverse rate is low. As products build up, the forward rate falls and the reverse rate rises, until the two meet — that's equilibrium.</p>
          <h4>Key exam phrase</h4>
          <p>"The system is in dynamic equilibrium because the forward and reverse reactions occur at equal rates."</p>
          <h4>Common mistake to avoid</h4>
          <p>"Equilibrium means the reaction has stopped" — wrong. Both directions continue; only the <em>rates</em> are equal, not the concentrations.</p>
        `
      },
      {
        order: 2, title: "Le Chatelier's Principle & the exam decision map", type: 'document', freePreview: false,
        pdfUrl: '/materials/equilibrium-visual-summary.pdf',
        content: `
          <h3>Le Chatelier's Principle</h3>
          <p>If a change is made to a system at equilibrium, the equilibrium position shifts to oppose that change.</p>
          <table>
            <tr><th>Change</th><th>System responds</th></tr>
            <tr><td>Add reactant</td><td>Shifts towards products</td></tr>
            <tr><td>Remove reactant</td><td>Shifts towards reactants</td></tr>
            <tr><td>Add product</td><td>Shifts towards reactants</td></tr>
            <tr><td>Remove product</td><td>Shifts towards products</td></tr>
          </table>
          <div class="tip">Memory hook: the equilibrium "moves away" from what you add and "towards" what you remove.</div>
          <h4>The exam decision tree</h4>
          <ol>
            <li>Identify the change: concentration, pressure, temperature or catalyst?</li>
            <li>Apply the correct rule.</li>
            <li>State the direction of shift — left or right.</li>
            <li>State the consequence — more reactants or more products.</li>
            <li>If Kc is involved, ask whether temperature changed.</li>
            <li>Explain using Le Chatelier's principle.</li>
          </ol>
          <table>
            <tr><th>Change</th><th>Shift?</th><th>Kc changes?</th></tr>
            <tr><td>Concentration</td><td>Yes</td><td>No</td></tr>
            <tr><td>Pressure</td><td>Sometimes</td><td>No</td></tr>
            <tr><td>Temperature</td><td>Yes</td><td>Yes</td></tr>
            <tr><td>Catalyst</td><td>No</td><td>No</td></tr>
          </table>
        `
      },
      {
        order: 3, title: 'Concentration changes', type: 'document', freePreview: false,
        content: `
          <h3>Changing concentration</h3>
          <p>For A + B ⇌ C + D: adding A shifts the equilibrium right, forming more C and D. Removing A shifts it left, regenerating A.</p>
          <div class="tip">Exam warning: changing concentration changes the equilibrium <em>position</em>, but at constant temperature, Kc does not change. Don't say "the equilibrium constant changes."</div>
        `
      },
      {
        order: 4, title: 'Pressure changes in gaseous equilibria', type: 'document', freePreview: false,
        content: `
          <h3>Pressure</h3>
          <p>Increasing pressure favours the side with fewer moles of gas. Decreasing pressure favours the side with more moles of gas. If both sides have the same number of gaseous moles, changing pressure causes no shift.</p>
          <div class="formula">2SO₂(g) + O₂(g) ⇌ 2SO₃(g)<br>Left: 3 mol gas · Right: 2 mol gas<br>Increase pressure → shifts RIGHT</div>
          <div class="tip">Pressure only affects equilibria involving gases.</div>
        `
      },
      {
        order: 5, title: 'Temperature and Kc', type: 'document', freePreview: false,
        content: `
          <h3>Temperature is different</h3>
          <p>Unlike concentration and pressure, temperature changes can alter the actual value of Kc. Treat heat as if it were a reactant or a product.</p>
          <ul>
            <li>Exothermic forward reaction: A + B ⇌ C + heat</li>
            <li>Endothermic forward reaction: A + B + heat ⇌ C</li>
          </ul>
          <div class="tip">Memory hook: add heat → the system uses heat → shift endothermic. Remove heat → shift exothermic.</div>
        `
      },
      {
        order: 6, title: 'Catalysts: the classic exam trap', type: 'document', freePreview: false,
        content: `
          <h3>What a catalyst actually does</h3>
          <p>A catalyst provides an alternative pathway with lower activation energy, speeding up <em>both</em> the forward and reverse reactions equally. Equilibrium is reached faster, but the equilibrium position — and Kc — are unchanged.</p>
          <div class="tip">Classic exam trap: a catalyst does NOT move equilibrium towards products. It only gets you there sooner.</div>
        `
      },
      {
        order: 7, title: 'The Kc expression, quick map', type: 'document', freePreview: false,
        content: `
          <h3>Writing a Kc expression</h3>
          <p>For aA + bB ⇌ cC + dD:</p>
          <div class="formula">Kc = [C]<sup>c</sup>[D]<sup>d</sup> / [A]<sup>a</sup>[B]<sup>b</sup></div>
          <p>Example — N₂(g) + 3H₂(g) ⇌ 2NH₃(g):</p>
          <div class="formula">Kc = [NH₃]² / ([N₂][H₂]³)</div>
          <p>Products on top, reactants underneath, each raised to its coefficient from the balanced equation. Pure solids and liquids are normally omitted.</p>
          <table>
            <tr><th>Kc value</th><th>Interpretation</th></tr>
            <tr><td>Very large</td><td>Products strongly favoured at equilibrium</td></tr>
            <tr><td>Very small</td><td>Reactants strongly favoured at equilibrium</td></tr>
            <tr><td>Changes?</td><td>Only when temperature changes</td></tr>
          </table>
        `
      },
      {
        order: 8, title: 'Exam-style questions with worked answers', type: 'document', freePreview: false,
        content: `
          <h3>10 exam-style questions</h3>
          <ol>
            <li>Define dynamic equilibrium.<br><em>Worked answer:</em> A state in a closed system where forward and reverse reactions continue at equal rates, so concentrations remain constant.</li>
            <li>For N₂ + 3H₂ ⇌ 2NH₃, write Kc.<br><em>Worked answer:</em> Kc = [NH₃]² / ([N₂][H₂]³).</li>
            <li>What happens if more N₂ is added?<br><em>Worked answer:</em> Equilibrium shifts right, consuming some added N₂ and forming more NH₃.</li>
            <li>What happens when pressure increases for 2SO₂ + O₂ ⇌ 2SO₃?<br><em>Worked answer:</em> Shift right — the product side has fewer moles of gas (2 vs 3).</li>
            <li>What happens when temperature increases for an exothermic forward reaction?<br><em>Worked answer:</em> Equilibrium shifts left, favouring the endothermic reverse direction.</li>
            <li>What does a catalyst do?<br><em>Worked answer:</em> Increases both forward and reverse rates, reaching equilibrium faster without changing its position.</li>
            <li>Why do equilibrium concentrations stay constant?<br><em>Worked answer:</em> Because the forward and reverse rates are equal.</li>
            <li>If Kc is very large, what does it generally indicate?<br><em>Worked answer:</em> Products are favoured at equilibrium.</li>
            <li>Explain the effect of removing a product.<br><em>Worked answer:</em> The system shifts toward products to replace some of what was removed.</li>
            <li>Give the four-step exam method.<br><em>Worked answer:</em> Identify the stress → predict the shift → explain how it opposes the stress → state the effect on composition.</li>
          </ol>
        `
      },
      {
        order: 9, title: 'Live Q&A: equilibrium exam questions', type: 'live', freePreview: false,
        liveLink: 'https://meet.google.com/replace-with-real-link', liveTime: 'Every Thursday, 17:30 CAT'
      }
    ]
  };
}

function hessLawCourse() {
  return {
    course: {
      title: "Hess's Law & Thermochemistry Workshop",
      description: "Master Hess's Law for AS/A Level Chemistry: build enthalpy cycles, reverse and scale equations correctly, and calculate enthalpy changes from standard enthalpies of formation and combustion, with differentiated practice at three levels.",
      price: 18,
      currency: 'USD',
      level: 'AS/A Level (9701)',
      coverImage: '/img/course-cover.svg'
    },
    lessons: [
      {
        order: 1, title: "The big idea: Hess's Law", type: 'document', freePreview: true,
        pdfUrl: '/materials/hess-law-worksheet.pdf',
        content: `
          <h3>Hess's Law</h3>
          <p>The enthalpy change of a reaction is independent of the route taken, provided the initial and final conditions are the same. Think of travelling between two places by different routes — the route changes, but the start and finish are the same.</p>
          <h4>Three essential rules</h4>
          <ol>
            <li><strong>Reverse an equation</strong> — change the sign of ΔH. Example: −50 becomes +50 kJ mol⁻¹.</li>
            <li><strong>Multiply an equation</strong> — multiply ΔH by the same factor. Double the equation, double ΔH.</li>
            <li><strong>Add equations</strong> — add the enthalpy changes, and cancel species appearing on both sides.</li>
          </ol>
        `
      },
      {
        order: 2, title: 'Worked example: enthalpy of formation of CO', type: 'document', freePreview: false,
        content: `
          <h3>Calculate ΔH for: C(s) + ½O₂(g) → CO(g)</h3>
          <p>Given:</p>
          <div class="formula">
            C(s) + O₂(g) → CO₂(g) &nbsp; ΔH = −394 kJ mol⁻¹<br>
            CO(g) + ½O₂(g) → CO₂(g) &nbsp; ΔH = −283 kJ mol⁻¹
          </div>
          <p><strong>Step 1.</strong> Reverse the second equation so CO is formed: CO₂(g) → CO(g) + ½O₂(g), ΔH = +283 kJ mol⁻¹.</p>
          <p><strong>Step 2.</strong> Add the equations and cancel CO₂. Net equation: C(s) + ½O₂(g) → CO(g).</p>
          <p><strong>Step 3.</strong> Add the enthalpy changes: ΔH = −394 + 283 = <strong>−111 kJ mol⁻¹</strong> (exothermic).</p>
        `
      },
      {
        order: 3, title: 'Practice — additional support', type: 'document', freePreview: false,
        content: `
          <h3>Group 1 — Additional support</h3>
          <p><strong>Activity 1.</strong> Complete the table (reverse/multiply the given ΔH):</p>
          <table>
            <tr><th>Operation</th><th>Original ΔH</th><th>New ΔH</th></tr>
            <tr><td>Reverse reaction</td><td>−120</td><td>?</td></tr>
            <tr><td>Reverse reaction</td><td>+85</td><td>?</td></tr>
            <tr><td>Multiply by 2</td><td>−45</td><td>?</td></tr>
            <tr><td>Multiply by 3</td><td>+30</td><td>?</td></tr>
          </table>
          <p><strong>Activity 2.</strong> Given A → B, ΔH = −60 kJ mol⁻¹ and B → C, ΔH = +25 kJ mol⁻¹, calculate ΔH for A → C.</p>
          <p><strong>Activity 3.</strong> In one sentence, explain why reversing a chemical equation changes the sign of ΔH.</p>
        `
      },
      {
        order: 4, title: 'Practice — expected level', type: 'document', freePreview: false,
        content: `
          <h3>Group 2 — Expected level</h3>
          <p><strong>Activity 1.</strong> A → B has ΔH = −120 kJ mol⁻¹. A → C has ΔH = −200 kJ mol⁻¹. Calculate ΔH for C → B and draw a labelled Hess cycle.</p>
          <p><strong>Activity 2.</strong> Use the same CO/CO₂ data from the worked example to calculate ΔH for C(s) + ½O₂(g) → CO(g) yourself, without looking back.</p>
        `
      },
      {
        order: 5, title: 'Practice — advanced learners', type: 'document', freePreview: false,
        content: `
          <h3>Group 3 — Advanced learners</h3>
          <p><strong>Activity 1.</strong> Using standard enthalpies of formation (CH₄(g) −75, CO₂(g) −394, H₂O(l) −286, O₂(g) 0 kJ mol⁻¹), calculate ΔH° for the complete combustion of methane:</p>
          <div class="formula">CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)</div>
          <p>Use: ΔH°<sub>reaction</sub> = Σ ΔH<sub>f</sub>°(products) − Σ ΔH<sub>f</sub>°(reactants).</p>
          <p><strong>Activity 2.</strong> Explain why this statement is incorrect: "If two reactions have different pathways, they must have different overall enthalpy changes."</p>
          <p><strong>Activity 3.</strong> Explain why the standard enthalpy of formation of an element in its standard state is zero.</p>
        `
      },
      {
        order: 6, title: 'Independent examination challenge', type: 'document', freePreview: false,
        content: `
          <h3>Exam-style questions</h3>
          <p><strong>Q1 (2 marks).</strong> State Hess's Law and explain how it relates to conservation of energy.</p>
          <p><strong>Q2 (4 marks).</strong> X → Y, ΔH = +45 kJ mol⁻¹; Y → Z, ΔH = −125 kJ mol⁻¹. Calculate ΔH for Z → X, showing your working.</p>
          <p><strong>Q3 (4 marks).</strong> Using CO(g) −111, H₂O(l) −286, CO₂(g) −394, H₂(g) 0 kJ mol⁻¹, calculate ΔH° for CO(g) + H₂O(l) → CO₂(g) + H₂(g).</p>
        `
      },
      {
        order: 7, title: "Teacher's answer key", type: 'document', freePreview: false,
        content: `
          <h3>Answer key &amp; marking guidance</h3>
          <h4>Group 1</h4>
          <p>Activity 1: +120; −85; −90; +90 kJ mol⁻¹. Activity 2: −60 + 25 = −35 kJ mol⁻¹. Activity 3: reversing a reaction reverses the direction of energy transfer, so ΔH changes sign.</p>
          <h4>Group 2</h4>
          <p>Activity 1: −120 = −200 + x, so x = +80 kJ mol⁻¹. Activity 2: ΔH = −394 − (−283) = −111 kJ mol⁻¹.</p>
          <h4>Group 3</h4>
          <p>Activity 1: ΔH° = [−394 + 2(−286)] − [−75 + 0] = −891 kJ mol⁻¹. Activity 2: enthalpy is a state function — the overall change depends only on initial and final states. Activity 3: an element in its standard state is its own reference state, so forming it from itself involves no enthalpy change.</p>
          <h4>Independent challenge</h4>
          <p>Q1: enthalpy change is independent of pathway when start/end states match — follows from conservation of energy. Q2: Z→Y = +125, Y→X = −45, total = +80 kJ mol⁻¹. Q3: ΔH° = [−394 + 0] − [−111 + (−286)] = +3 kJ mol⁻¹.</p>
          <div class="tip">Teaching note: accept any correct Hess-cycle method. Award marks for a correct cycle, correct sign changes, correct arithmetic and a final answer with units.</div>
        `
      }
    ]
  };
}

function examPrepLiveCourse() {
  return {
    course: {
      title: 'AS/A Level Chemistry Exam-Prep Live Group',
      description: "A live, small-group course that drills the exam habits that cost students the most marks — command words, mole calculations, mechanisms, electrochemistry sign errors and more — taught live twice a week by Tafadzwa Madzime (40+ years teaching Chemistry).",
      price: 99,
      currency: 'USD',
      level: 'AS/A Level (9701)',
      coverImage: '/img/course-cover.svg'
    },
    lessons: [
      {
        order: 1, title: 'Free preview: Top 10 Chemistry exam mistakes', type: 'document', freePreview: true,
        pdfUrl: '/materials/top-10-exam-mistakes.pdf',
        content: `
          <h3>Top 10 Chemistry Exam Mistakes</h3>
          <p>Fix these and you will gain marks you already deserve — by Tafadzwa Madzime, Chemistry teacher with over 40 years of experience.</p>
          <ol>
            <li><strong>Ignoring the command word.</strong> State needs only the fact. Explain needs a reason. Describe needs what you observe. Suggest means apply your knowledge to something new.</li>
            <li><strong>Not using the marks as a guide.</strong> A 3-mark question needs 3 separate points.</li>
            <li><strong>Units, significant figures and early rounding.</strong> Carry the full calculator value through every step and round only at the end, usually to 3 s.f. Always include units.</li>
            <li><strong>Unbalanced equations and missing state symbols.</strong> Check atoms and charges on both sides; add (s), (l), (g), (aq); remove spectator ions from ionic equations.</li>
            <li><strong>Skipping the mole steps.</strong> Write n = m/Mr and n = cV every time, and find the limiting reagent before calculating yield.</li>
            <li><strong>Equilibrium — what a catalyst does.</strong> A catalyst speeds up both directions equally; it does not change the position of equilibrium or Kc. Only temperature changes Kc.</li>
            <li><strong>Curly arrows in mechanisms.</strong> An arrow starts from a lone pair or a bond, never from an atom, and ends where the electrons go. Show δ+ / δ− and lone pairs where they matter.</li>
            <li><strong>Breaking the wrong bonds.</strong> Melting or boiling a simple molecular substance overcomes intermolecular forces, not covalent bonds — name the type (London forces, permanent dipole, hydrogen bonding).</li>
            <li><strong>Electrochemistry sign errors.</strong> Oxidation is loss of electrons, at the anode. E°cell = E°(more positive) − E°(less positive). Don't flip the sign of E° when multiplying a half-equation.</li>
            <li><strong>Displayed vs skeletal formulae.</strong> A displayed formula shows every bond, including O–H, C–H and N–H. A skeletal formula hides C and H on carbon. Read which one the question asks for.</li>
          </ol>
        `
      },
      {
        order: 2, title: 'Live class: Monday session', type: 'live', freePreview: false,
        liveLink: 'https://meet.google.com/replace-with-real-link', liveTime: 'Every Monday, 18:00–19:30'
      },
      {
        order: 3, title: 'Live class: Thursday session', type: 'live', freePreview: false,
        liveLink: 'https://meet.google.com/replace-with-real-link', liveTime: 'Every Thursday, 18:00–19:30'
      }
    ]
  };
}

module.exports = { equilibriumCourse, hessLawCourse, examPrepLiveCourse };
