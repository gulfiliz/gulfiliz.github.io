// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-erotapokriseis-xiii",
        
          title: "Erotapokriseis XIII",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/erotapokriseis-xiii/";
          
        },
      },{id: "post-the-art-of-being-wrong-convincingly-a-field-guide-to-logical-fallacies",
        
          title: "The Art of Being Wrong Convincingly — A Field Guide to Logical Fallacies...",
        
        description: "From Aristotle&#39;s Sophists to our own intellectual habits: an essay on logical fallacies, ad hominem, and the freedom to be wrong.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/the-art-of-being-wrong-convincingly/";
          
        },
      },{id: "post-the-spin-statistics-theorem-why-half-the-universe-cannot-share-a-quantum-state",
        
          title: "The Spin-Statistics Theorem — Why Half the Universe Cannot Share a Quantum State...",
        
        description: "The deepest theorem in quantum field theory: why integer-spin particles are sociable and half-integer-spin particles are antisocial, and why the universe depends on this distinction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/spin-statistics/";
          
        },
      },{id: "post-bose-einstein-condensation-when-quantum-mechanics-becomes-visible",
        
          title: "Bose-Einstein Condensation — When Quantum Mechanics Becomes Visible",
        
        description: "The theoretical prediction took 70 years to realize experimentally. The result: a new state of matter where quantum mechanics operates at macroscopic scales, and a laboratory for everything from superfluidity to quantum simulation to analogue gravity.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/bose-einstein-condensate/";
          
        },
      },{id: "post-hesiod-the-theogony-and-our-oedipal-wounds-on-myths-that-know-us-better-than-we-know-ourselves",
        
          title: "Hesiod, the Theogony, and Our Oedipal Wounds — On Myths That Know Us...",
        
        description: "On Hesiod&#39;s cosmogony, the violence at the origin of things, and why the myth of Oedipus is not about incest but about the unbearable desire to know.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/theogony-oedipus/";
          
        },
      },{id: "post-erotapokriseis-xii",
        
          title: "Erotapokriseis XII",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/erotapokriseis-xii/";
          
        },
      },{id: "post-entropy-and-the-arrow-of-time-why-you-cannot-unscramble-an-egg",
        
          title: "Entropy and the Arrow of Time — Why You Cannot Unscramble an Egg...",
        
        description: "The only law in physics that knows which way time flows.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/entropy-and-the-arrow-of-time/";
          
        },
      },{id: "post-the-planck-scale-where-physics-ends-and-the-unknown-begins",
        
          title: "The Planck Scale: Where Physics Ends and the Unknown Begins",
        
        description: "At 10⁻³⁵ meters, our best theories break down simultaneously. This is the edge of what we can know, not a technical problem.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/planck-scale/";
          
        },
      },{id: "post-filizko-went-to-la-for-quantum-things",
        
          title: "Filizko Went to LA for Quantum Things",
        
        description: "A small life update from Los Angeles, UCLA, and quantum things.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/la-quantum/";
          
        },
      },{id: "post-the-fine-tuned-universe-why-the-constants-are-what-they-are",
        
          title: "The Fine-Tuned Universe: Why the Constants Are What They Are",
        
        description: "The fundamental constants of nature appear to be precisely calibrated for the existence of complexity. Change any of them slightly, and the universe becomes sterile. This is either the deepest fact about reality, or the most dangerous idea in physics.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/fine-tuned-universe/";
          
        },
      },{id: "post-the-problem-of-the-self-does-quot-you-quot-exist",
        
          title: "The Problem of the Self: Does &quot;You&quot; Exist?",
        
        description: "Hume, Parfit, Buddhism, and the unsettling possibility that nobody is home.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/problem-of-the-self/";
          
        },
      },{id: "post-on-an-mri-machine-a-forgotten-memory-and-the-most-important-thing-i-have-learned-about-myself",
        
          title: "On an MRI Machine, a Forgotten Memory, and the Most Important Thing I...",
        
        description: "I owe myself happiness. This is how I learned that.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/i-owe-myself-happiness/";
          
        },
      },{id: "post-what-is-time-augustine-heidegger-and-the-physics-of-the-passing-moment",
        
          title: "What Is Time? Augustine, Heidegger, and the Physics of the Passing Moment",
        
        description: "The most intimate and most mysterious of all phenomena. We live inside it. We cannot step outside it to examine it. And the closer we look, the stranger it becomes.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/time/";
          
        },
      },{id: "post-erotapokriseis-xi",
        
          title: "Erotapokriseis XI",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/erotapokriseis-xi/";
          
        },
      },{id: "post-the-renormalization-group-the-deepest-idea-in-physics",
        
          title: "The Renormalization Group: The Deepest Idea in Physics",
        
        description: "Why physics at different scales decouples, how universality emerges from microscopic chaos, and why the RG is not a technique but a way of thinking about reality.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/renormalization-group/";
          
        },
      },{id: "post-a-manifesto-against-pseudo-intellectualism-on-the-most-dangerous-people-in-the-room",
        
          title: "A Manifesto Against Pseudo-Intellectualism — On the Most Dangerous People in the Room...",
        
        description: "Not a polite essay. A reckoning with the people who weaponize the appearance of knowledge while being its most committed enemies.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/against-pseudo-intellectuals/";
          
        },
      },{id: "post-is-life-worth-living-camus-seneca-and-the-only-question-that-matters",
        
          title: "Is Life Worth Living? Camus, Seneca, and the Only Question That Matters",
        
        description: "Camus called it the only serious philosophical question. Seneca said time is the only thing that belongs to us. Both are asking the same thing from different directions.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/is-life-worth-living/";
          
        },
      },{id: "post-seneca-on-time-death-and-the-art-of-living-before-you-die",
        
          title: "Seneca: On Time, Death, and the Art of Living Before You Die",
        
        description: "The most human of the Stoics. On wasted time, genuine friendship, and why we are all dying badly.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/seneca/";
          
        },
      },{id: "post-erotapokriseis-x",
        
          title: "Erotapokriseis X",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/erotapokriseis-x/";
          
        },
      },{id: "post-logical-operators-code-degeneracy-and-the-geometry-of-quantum-codes",
        
          title: "Logical Operators, Code Degeneracy, and the Geometry of Quantum Codes",
        
        description: "The deep structure of quantum error correcting codes, the symplectic geometry of Pauli space, the algebraic definition of logical operators, code degeneracy, and why the distance of a code is a geometric quantity.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/logical-operators-code-geometry/";
          
        },
      },{id: "post-quantum-error-correction-protecting-quantum-information-from-decoherence",
        
          title: "Quantum Error Correction: Protecting Quantum Information From Decoherence",
        
        description: "Why quantum computers need error correction, how the stabilizer formalism works, what LDPC codes bring to the table, and the current state of fault-tolerant quantum computation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/qec/";
          
        },
      },{id: "post-camus-39-s-the-stranger-on-indifference-honesty-and-the-unbearable-lightness-of-not-pretending",
        
          title: "Camus&#39;s The Stranger: On Indifference, Honesty, and the Unbearable Lightness of Not Pretending...",
        
        description: "A close reading of the most misread novel of the twentieth century.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/the-stranger/";
          
        },
      },{id: "post-the-system-that-rewards-visibility-over-knowledge",
        
          title: "The System That Rewards Visibility Over Knowledge",
        
        description: "On the structural inversion at the heart of contemporary intellectual life, where being seen has replaced knowing, where platform has replaced depth, and where the loudest voice wins regardless of what it says.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/visibility-over-knowledge/";
          
        },
      },{id: "post-erotapokriseis-ix",
        
          title: "Erotapokriseis IX",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/erotapokriseis-ix/";
          
        },
      },{id: "post-the-holographic-principle-is-the-universe-a-projection",
        
          title: "The Holographic Principle: Is the Universe a Projection?",
        
        description: "On Bekenstein, Hawking, &#39;t Hooft, Susskind, and Maldacena, and why the universe may contain less information than you think.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/holographic-principle/";
          
        },
      },{id: "post-quantum-computing-separating-the-revolution-from-the-hype",
        
          title: "Quantum Computing: Separating the Revolution from the Hype",
        
        description: "A quantum researcher&#39;s honest guide to what quantum computers can and cannot do, and why the headlines are almost always wrong.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/quantum-computing-hype/";
          
        },
      },{id: "post-the-philosopher-39-s-nephew-on-nepotism-merit-and-the-betrayal-of-ideas",
        
          title: "The Philosopher&#39;s Nephew: On Nepotism, Merit, and the Betrayal of Ideas",
        
        description: "Plato gave the Academy to his nephew instead of Aristotle. It is the oldest academic scandal in history. It is also happening right now, everywhere.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/nepotism/";
          
        },
      },{id: "post-the-standard-model-the-most-successful-theory-ever-written",
        
          title: "The Standard Model: The Most Successful Theory Ever Written",
        
        description: "How we fit the entire universe onto one page, and what that page cannot explain.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/the-standard-model/";
          
        },
      },{id: "post-bell-39-s-theorem-the-most-profound-discovery-in-the-history-of-physics",
        
          title: "Bell&#39;s Theorem: The Most Profound Discovery in the History of Physics",
        
        description: "In 1964, John Bell proved that no theory of local hidden variables can reproduce quantum mechanics. In 1982, Aspect confirmed it experimentally. The universe is nonlocal. This changes everything.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/bells-theorem/";
          
        },
      },{id: "post-erotapokriseis-viii",
        
          title: "Erotapokriseis VIII",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/erotapokriseis-viii/";
          
        },
      },{id: "post-airo-i-adopted-a-second-shiba-inu",
        
          title: "Airo — I adopted a second Shiba Inu :)",
        
        description: "A small life update, Ai-chan joined us.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/airo/";
          
        },
      },{id: "post-sartre-existence-precedes-essence-and-that-is-terrifying",
        
          title: "Sartre: Existence Precedes Essence, and That Is Terrifying",
        
        description: "On radical freedom, bad faith, and the philosopher who said you are condemned to be free.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/sartre/";
          
        },
      },{id: "post-new-orleans-where-jazz-lives-in-the-streets",
        
          title: "New Orleans — Where Jazz Lives in the Streets",
        
        description: "Christmas ticket to Türkiye didn&#39;t happen. Instead, New Orleans and jazz everywhere.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/new-orleans/";
          
        },
      },{id: "post-nietzsche-god-is-dead-and-we-have-killed-him",
        
          title: "Nietzsche: God Is Dead, and We Have Killed Him",
        
        description: "On the most misread philosopher in history: will to power, eternal recurrence, and the Übermensch.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/nietzsche/";
          
        },
      },{id: "post-goethe-ii-faust-part-two",
        
          title: "Goethe II: Faust, Part Two",
        
        description: "The second part of Goethe&#39;s masterwork, twenty-four years in the writing: Helena, the reclaimed land, the dead Faust left behind, and whether striving is its own redemption or only its own excuse.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/faustii/";
          
        },
      },{id: "post-goethe-i-faust-part-one",
        
          title: "Goethe I: Faust, Part One",
        
        description: "On the first part of Goethe&#39;s masterwork: the scholar at the end of knowledge, the wager in heaven, the destruction of Gretchen, and Mephistopheles, the most interesting character in literature.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/goethe-faust/";
          
        },
      },{id: "post-the-hard-problem-of-consciousness-why-the-brain-is-not-enough",
        
          title: "The Hard Problem of Consciousness: Why the Brain Is Not Enough",
        
        description: "On qualia, the explanatory gap, and the most difficult question in all of philosophy and science.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/hard-problem-consciousness/";
          
        },
      },{id: "post-the-game-of-go-the-most-human-game-ever-invented",
        
          title: "The Game of Go: The Most Human Game Ever Invented",
        
        description: "On Weiqi, AlphaGo, and why 19×19 intersections contain everything.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/the-game-of-go/";
          
        },
      },{id: "post-martin-eden-the-book-that-knows-too-much-about-you",
        
          title: "Martin Eden: The Book That Knows Too Much About You",
        
        description: "On Jack London&#39;s most personal novel, and why some books are not read but survived.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/martin-eden/";
          
        },
      },{id: "post-vacuum-energy-why-nothing-weighs-something",
        
          title: "Vacuum Energy: Why Nothing Weighs Something",
        
        description: "The quantum vacuum is not empty. It seethes with fluctuations, virtual particles, and an energy density that our best theory predicts to be 10¹²² times larger than observed. This is either the worst prediction in physics, or a clue to something we don&#39;t yet understand.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/vacuum-energy/";
          
        },
      },{id: "post-spontaneous-symmetry-breaking-when-the-universe-chose-a-direction",
        
          title: "Spontaneous Symmetry Breaking: When the Universe Chose a Direction",
        
        description: "The Lagrangian is symmetric. The vacuum is not. This asymmetry between the laws and their solution is the origin of mass, the origin of phases of matter, and possibly the origin of everything.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/spontaneous-symmetry-breaking-deep/";
          
        },
      },{id: "post-dostoevsky-the-writer-who-knew-too-much",
        
          title: "Dostoevsky: The Writer Who Knew Too Much",
        
        description: "On suffering, freedom, and the novelist who saw the twentieth century coming.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/dostoevsky/";
          
        },
      },{id: "post-general-relativity-gravity-is-not-a-force",
        
          title: "General Relativity: Gravity Is Not a Force",
        
        description: "Einstein&#39;s greatest achievement, the geometric theory of gravity, spacetime curvature, and why falling is the most natural thing in the universe.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/general-relativity/";
          
        },
      },{id: "post-erotapokriseis-vii",
        
          title: "Erotapokriseis VII",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/erotapokriseis-vii/";
          
        },
      },{id: "post-the-crisis-in-fundamental-physics-an-honest-assessment",
        
          title: "The Crisis in Fundamental Physics: An Honest Assessment",
        
        description: "The LHC found the Higgs and nothing else. String theory makes no testable predictions. The foundations of quantum mechanics remain unsettled. This is not pessimism: it is an accurate description of where we are.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/crisis-in-physics/";
          
        },
      },{id: "post-gogol-39-s-overcoat-on-invisibility-desire-and-the-weight-of-a-name",
        
          title: "Gogol&#39;s Overcoat: On Invisibility, Desire, and the Weight of a Name",
        
        description: "A close reading of the strangest, most devastating short story ever written, and what it says about being human.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/gogol-the-overcoat/";
          
        },
      },{id: "post-erotapokriseis-vi",
        
          title: "Erotapokriseis VI",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/erotapokriseis-vi/";
          
        },
      },{id: "post-look-up-a-letter-to-anyone-who-has-forgotten-the-sky",
        
          title: "Look Up — A Letter to Anyone Who Has Forgotten the Sky",
        
        description: "From Thales to Galileo to a Celestron telescope in Texas — on the oldest human practice and why it still matters.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/stargazing/";
          
        },
      },{id: "post-special-relativity-the-end-of-absolute-space-and-time",
        
          title: "Special Relativity: The End of Absolute Space and Time",
        
        description: "In 1905, a 26-year-old patent clerk destroyed Newton&#39;s universe. What he built in its place is stranger, more beautiful, and more true.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/special-relativity/";
          
        },
      },{id: "post-erotapokriseis-v",
        
          title: "Erotapokriseis V",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/erotapokriseis-v/";
          
        },
      },{id: "post-geometry-let-no-one-ignorant-of-geometry-enter",
        
          title: "Geometry: Let No One Ignorant of Geometry Enter",
        
        description: "From Thales to Riemann: the oldest science, the deepest language, and why geometry is not about shapes but about the structure of reality itself.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/geometry/";
          
        },
      },{id: "post-filizko-got-her-masters-degree-yay",
        
          title: "Filizko got her masters degree, yay!",
        
        description: "I got my masters degree in Computer Science!",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/masters/";
          
        },
      },{id: "post-wittgenstein-the-philosopher-who-tried-to-kill-philosophy",
        
          title: "Wittgenstein: The Philosopher Who Tried to Kill Philosophy",
        
        description: "On the man who wrote the most important philosophical work of the 20th century at 29, then spent the rest of his life arguing it was wrong, and why both versions are essential.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/wittgenstein/";
          
        },
      },{id: "post-post-truth-on-the-collapse-of-the-epistemic-commons",
        
          title: "Post-Truth: On the Collapse of the Epistemic Commons",
        
        description: "How we stopped agreeing on what is real, and what that means for everything.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/post-truth/";
          
        },
      },{id: "post-beautiful-but-wrong-the-most-elegant-theories-that-nature-rejected",
        
          title: "Beautiful But Wrong: The Most Elegant Theories That Nature Rejected",
        
        description: "Science is not only the history of what is true. It is also the history of beautiful ideas that turned out to be wrong, and why those ideas matter as much as the correct ones.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/beautiful-wrong-theories/";
          
        },
      },{id: "post-the-measurement-problem-why-quantum-mechanics-has-no-agreed-interpretation-after-100-years",
        
          title: "The Measurement Problem: Why Quantum Mechanics Has No Agreed Interpretation After 100 Years...",
        
        description: "The formalism works perfectly. Nobody agrees on what it means. A technical deep-dive into the most embarrassing open problem in physics.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/measurement-problem-deep/";
          
        },
      },{id: "post-erotapokriseis-iv",
        
          title: "Erotapokriseis IV",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/erotapokriseis-iv/";
          
        },
      },{id: "post-epictetus-the-slave-who-was-free",
        
          title: "Epictetus: The Slave Who Was Free",
        
        description: "On the man who owned nothing, controlled everything, and taught Marcus Aurelius how to be emperor.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/epictetus/";
          
        },
      },{id: "post-topological-phases-of-matter-when-topology-becomes-physics",
        
          title: "Topological Phases of Matter: When Topology Becomes Physics",
        
        description: "The 2016 Nobel Prize recognized a revolution in condensed matter physics: the discovery that matter can be classified not by symmetry breaking but by topology. This is the story of that revolution, from the quantum Hall effect to topological insulators to non-Abelian anyons.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/topological-phases/";
          
        },
      },{id: "post-marcus-aurelius-the-emperor-who-wrote-to-himself",
        
          title: "Marcus Aurelius: The Emperor Who Wrote to Himself",
        
        description: "On the Meditations: the most private philosophical document ever accidentally published.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/marcus-aurelius/";
          
        },
      },{id: "post-the-art-of-folding-paper-history-and-the-mathematics-of-modular-origami",
        
          title: "The Art of Folding: Paper, History, and the Mathematics of Modular Origami",
        
        description: "From Cai Lun&#39;s invention to Miura folds: everything that happens when paper meets intention.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/modular-origami/";
          
        },
      },{id: "post-the-country-that-ate-its-own-geniuses-america-and-the-intellectuals-it-could-not-love",
        
          title: "The Country That Ate Its Own Geniuses: America and the Intellectuals It Could...",
        
        description: "Poe died in a gutter. Melville died forgotten. Emily Dickinson published almost nothing in her lifetime. America does not merely ignore its geniuses, it has a specific, structural relationship with them that ends, repeatedly, in the same way.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/america-and-its-geniuses/";
          
        },
      },{id: "post-erotapokriseis-iii",
        
          title: "Erotapokriseis III",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/erotapokriseis-iii/";
          
        },
      },{id: "post-nikko-i-adopted-a-shiba-inu",
        
          title: "Nikko — I adopted a Shiba Inu :)",
        
        description: "A small life update, I adopted a Shiba Inu.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/nikko/";
          
        },
      },{id: "post-quantum-chromodynamics-the-violent-heart-of-matter",
        
          title: "Quantum Chromodynamics — The Violent Heart of Matter",
        
        description: "The theory of the strong nuclear force — asymptotic freedom, color confinement, instantons, and the deep mystery of why quarks can never be free. The most mathematically rich and least understood of the fundamental forces.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/quantum-chromodynamics/";
          
        },
      },{id: "post-kant-the-man-who-never-left-königsberg-and-changed-everything",
        
          title: "Kant: The Man Who Never Left Königsberg and Changed Everything",
        
        description: "On synthetic a priori judgments, the categorical imperative, and the most boring revolutionary in the history of philosophy.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/kant/";
          
        },
      },{id: "post-why-american-intellectuals-are-invisible-a-philosophical-diagnosis",
        
          title: "Why American Intellectuals Are Invisible: A Philosophical Diagnosis",
        
        description: "France has public intellectuals. Germany has public intellectuals. Even small countries have them. America, with the world&#39;s greatest universities, systematically renders its thinkers invisible. This is not an accident. It is a structural feature of American civilization.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/american-anti-intellectualism/";
          
        },
      },{id: "post-my-biggest-red-flag-on-being-intolerant-of-superficiality-a-confession-and-a-defense",
        
          title: "My Biggest Red Flag: On Being Intolerant of Superficiality, a Confession and a...",
        
        description: "I can&#39;t pretend to be interested when I&#39;m not, or perform a depth I don&#39;t feel, or sit easily with people content to stay on the surface. Either a virtue or a flaw. Probably both.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/intolerance-for-superficiality/";
          
        },
      },{id: "post-filizko-went-to-beijing-for-go-things",
        
          title: "Filizko Went to Beijing for Go Things",
        
        description: "A small life update from Beijing, three Go games, and a very cold December in China.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/beijing/";
          
        },
      },{id: "post-erotapokriseis-ii",
        
          title: "Erotapokriseis II",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/erotapokriseis-ii/";
          
        },
      },{id: "post-chingiz-aitmatov-the-writer-who-carried-a-whole-world-on-his-back",
        
          title: "Chingiz Aitmatov — The Writer Who Carried a Whole World on His Back...",
        
        description: "On the most important writer you may never have read, and why that is a loss you should correct immediately.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chingiz-aitmatov/";
          
        },
      },{id: "post-plato-the-cave-the-sun-and-the-man-who-chose-to-die",
        
          title: "Plato — The Cave, the Sun, and the Man Who Chose to Die...",
        
        description: "On the Allegory of the Cave, the Theory of Forms, and why Socrates drank the hemlock.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/plato/";
          
        },
      },{id: "post-what-does-it-mean-to-measure-something",
        
          title: "What Does It Mean to Measure Something?",
        
        description: "The deepest unsolved problem in quantum mechanics, and why your textbook lied to you.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/the-measurement-problem/";
          
        },
      },{id: "post-filizko-became-an-american-citizen",
        
          title: "Filizko Became an American Citizen!",
        
        description: "A small life update, I became an American citizen.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/citizenship-post/";
          
        },
      },{id: "post-erotapokriseis-i",
        
          title: "Erotapokriseis I",
        
        description: "Reader questions, answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/erotapokriseis-i/";
          
        },
      },{id: "post-in-defense-of-boredom-why-doing-nothing-is-the-most-radical-act-left",
        
          title: "In Defense of Boredom: Why Doing Nothing Is the Most Radical Act Left...",
        
        description: "On the disappearance of boredom, what we lost with it, and why sitting with emptiness might be the most important thing you can do today.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/boredom/";
          
        },
      },{id: "post-pushkin-the-man-who-invented-russian-literature",
        
          title: "Pushkin — The Man Who Invented Russian Literature",
        
        description: "On the poet who created a language, wrote the first modern novel in verse, and died at thirty-seven in a duel he knew he would lose.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pushkin/";
          
        },
      },{id: "post-yaşamaya-değer-mi",
        
          title: "Yaşamaya Değer Mi?",
        
        description: "Camus soruyor, Seneca cevaplıyor — ya da tam tersi.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/yasamaya-deger-mi/";
          
        },
      },{id: "post-tokyo-or-how-i-spent-three-hours-in-a-starbucks-because-i-was-too-scared-to-leave",
        
          title: "Tokyo — Or, How I Spent Three Hours in a Starbucks Because I...",
        
        description: "On arriving in Tokyo at 23, speaking zero Japanese, ordering something called &quot;eggslut&quot; for breakfast, and falling irreversibly in love with a city that makes no sense and perfect sense at the same time.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tokyo/";
          
        },
      },{id: "post-beginnings",
        
          title: "Beginnings",
        
        description: "On starting, scattering, and the space between.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/beginnings/";
          
        },
      },{id: "post-başlangıç",
        
          title: "Başlangıç",
        
        description: "Bu alan neden var?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/baslangic/";
          
        },
      },{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%67%75%6C%66%69%6C%69%7A%61%6B%69%6E%61%6C%70@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/filiz_phys", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/gulfiliz", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/gulfilizakinalp", "_blank");
        },
      },{
        id: 'social-instagram_link',
        title: 'Instagram_link',
        section: 'Socials',
        handler: () => {
          window.open("https://www.instagram.com/gulfilizakinalp", "_blank");
        },
      },{
        id: 'social-goodreads_link',
        title: 'Goodreads_link',
        section: 'Socials',
        handler: () => {
          window.open("https://www.goodreads.com/gulfilizakinalp", "_blank");
        },
      },{
        id: 'social-pinterest_link',
        title: 'Pinterest_link',
        section: 'Socials',
        handler: () => {
          window.open("https://www.pinterest.com/GulFilizAKINALP", "_blank");
        },
      },{
        id: 'social-substack_link',
        title: 'Substack_link',
        section: 'Socials',
        handler: () => {
          window.open("https://gulfilizakinalp.substack.com", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
