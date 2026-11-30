import { Subject, Topic } from "../types/quizora";

export const SUBJECTS: Subject[] = [
  {
    id: "web_dev",
    name: "Web Development",
    code: "CSE101",
    accentColor: "#0EA5E9",
    icon: "Globe",
    description: "Semantic HTML5, responsive CSS Flexbox/Grid, JavaScript ES6, DOM events, and browser APIs.",
    semesterTag: "Sem 1 Core",
  },
  {
    id: "design_thinking",
    name: "Design Thinking",
    code: "HUM102",
    accentColor: "#EC4899",
    icon: "Compass",
    description: "Human-centered empathy mapping, problem framing, rapid ideation, wireframing, and usability testing.",
    semesterTag: "Sem 1 Innovation",
  },
  {
    id: "cs_fundamentals",
    name: "CS Fundamentals",
    code: "CSE103",
    accentColor: "#8B5CF6",
    icon: "Cpu",
    description: "Number systems, Boolean algebra, logic gates, Von Neumann architecture, CPU cycles, and OS basics.",
    semesterTag: "Sem 1 Core",
  },
  {
    id: "maths",
    name: "Engineering Maths",
    code: "MAT101",
    accentColor: "#6366F1",
    icon: "Sigma",
    description: "Matrices, eigenvalues, differential & integral calculus, propositional logic, and probability.",
    semesterTag: "Sem 1 Foundation",
  },
  {
    id: "physics",
    name: "Engineering Physics",
    code: "PHY101",
    accentColor: "#14B8A6",
    icon: "Atom",
    description: "Classical mechanics, wave optics, interference, semiconductors, p-n junctions, and lasers.",
    semesterTag: "Sem 1 Science",
  },
  {
    id: "chemistry",
    name: "Engineering Chemistry",
    code: "CHM101",
    accentColor: "#F59E0B",
    icon: "FlaskConical",
    description: "Atomic orbitals, chemical bonding, Nernst electrochemistry, corrosion control, and polymers.",
    semesterTag: "Sem 1 Science",
  },
  {
    id: "biology",
    name: "Biology for Engineers",
    code: "BIO101",
    accentColor: "#10B981",
    icon: "Dna",
    description: "Cell architecture, DNA replication & genetics, human systems, biosensors, and CRISPR basics.",
    semesterTag: "Sem 1 Interdisciplinary",
  },
  {
    id: "python",
    name: "Python Programming",
    code: "CSE104",
    accentColor: "#3B82F6",
    icon: "Terminal",
    description: "Pythonic syntax, control flow, functions, lists/dicts/sets, comprehensions, OOP, and file handling.",
    semesterTag: "Sem 1 Programming",
  },
  {
    id: "c_prog",
    name: "C Programming",
    code: "CSE105",
    accentColor: "#F97316",
    icon: "Code2",
    description: "C memory model, loops, functions, recursion, pointers, arrays, structs, and dynamic allocation.",
    semesterTag: "Sem 1 Systems",
  },
  {
    id: "db_sql",
    name: "Database & SQL Basics",
    code: "CSE106",
    accentColor: "#06B6D4",
    icon: "Database",
    description: "Relational keys, ER modeling, normalization (1NF–3NF), SQL queries, JOINs, GROUP BY, and ACID.",
    semesterTag: "Sem 1 Data",
  },
];

export const TOPICS: Topic[] = [
  // 1. WEB DEV
  {
    id: "web_html_css",
    subjectId: "web_dev",
    name: "HTML5 & CSS Layout",
    shortName: "HTML & CSS",
    wikiQuery: "CSS_Flexible_Box_Layout",
    concepts: ["Semantic HTML", "CSS Box Model", "Flexbox", "CSS Grid", "Specificity", "Responsive Media Queries"],
    resources: {
      books: [
        { title: "HTML and CSS: Design and Build Websites", author: "Jon Duckett", chapter: "Ch. 10–15 (Box Model & Layout)", note: "Visual reference ideal for first-year students." },
        { title: "CSS: The Definitive Guide", author: "Eric A. Meyer", chapter: "Ch. 12–13 (Flexbox & Grid)", note: "Deep clarity on alignment axes and grid tracks." },
        { title: "Learning Web Design (5th Ed.)", author: "Jennifer Niederst Robbins", chapter: "Part II–III (Semantic Markup & CSS)", note: "Includes lab exercises matching college practicals." },
      ],
      youtube: [
        { title: "HTML & CSS Full Course for Beginners", channel: "Apna College / SuperSimpleDev", searchQuery: "HTML CSS Flexbox Grid full course beginner", durationHint: "6h playlist" },
        { title: "Learn Flexbox & CSS Grid Visually", channel: "Kevin Powell", searchQuery: "Kevin Powell CSS Flexbox Grid tutorial", durationHint: "35 min" },
        { title: "CSS Box Model & Specificity Explained", channel: "Web Dev Simplified", searchQuery: "Web Dev Simplified CSS box model specificity", durationHint: "18 min" },
      ],
      links: [
        { title: "MDN Web Docs — CSS Layout Guide", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout", provider: "Mozilla MDN", note: "Gold-standard reference for Flexbox, Grid & positioning." },
        { title: "CSS-Tricks Complete Guide to Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", provider: "CSS-Tricks", note: "Visual cheat-sheet for container vs item properties." },
        { title: "Flexbox Froggy Interactive Game", url: "https://flexboxfroggy.com/", provider: "Codepip", note: "24 quick interactive layout puzzles." },
      ],
      practiceSteps: [
        "Build a 3-card responsive pricing grid using display: grid and repeat(auto-fit, minmax(240px, 1fr)).",
        "Inspect box-sizing: border-box vs content-box inside Browser DevTools.",
        "Rewrite a div-heavy page using semantic tags: header, nav, main, article, and footer.",
      ],
      offlineCheatSheet: [
        { heading: "Box Model Formula", summary: "With box-sizing: border-box, declared width includes content + padding + border (not margin).", snippet: "*, *::before, *::after { box-sizing: border-box; }" },
        { heading: "Flexbox Alignment Axes", summary: "justify-content aligns along the main axis; align-items aligns along the cross axis.", snippet: ".row { display: flex; justify-content: space-between; align-items: center; }" },
        { heading: "CSS Specificity Order", summary: "Inline styles (1000) > ID #id (100) > Class/Attr/Pseudo-class (10) > Element tag (1)." },
      ],
    },
  },
  {
    id: "web_js_dom",
    subjectId: "web_dev",
    name: "JavaScript & DOM",
    shortName: "JS & DOM",
    wikiQuery: "Document_Object_Model",
    concepts: ["let/const Scope", "DOM Manipulation", "Event Bubbling", "Promises & async/await", "Array Methods", "Closures"],
    resources: {
      books: [
        { title: "Eloquent JavaScript (4th Ed.)", author: "Marijn Haverbeke", chapter: "Ch. 3–6 & Ch. 14–15 (Functions, DOM & Events)", note: "Free online book with interactive exercises." },
        { title: "You Don't Know JS Yet: Get Started", author: "Kyle Simpson", chapter: "Ch. 2–4 (Scope & Closures)", note: "Clears up hoisting, ===, and closures." },
        { title: "JavaScript: The Definitive Guide", author: "David Flanagan", chapter: "Ch. 13 & 15 (Async JS & Browser DOM)", note: "Great exam reference for event loops." },
      ],
      youtube: [
        { title: "Namaste JavaScript (Execution Context & Closures)", channel: "Akshay Saini", searchQuery: "Namaste JavaScript closures event loop", durationHint: "Playlist" },
        { title: "JavaScript DOM Manipulation Crash Course", channel: "Traversy Media / freeCodeCamp", searchQuery: "JavaScript DOM manipulation crash course", durationHint: "1h 20m" },
        { title: "Async JS, Promises & Fetch API", channel: "CodeWithHarry", searchQuery: "CodeWithHarry JavaScript promises async await", durationHint: "45 min" },
      ],
      links: [
        { title: "JavaScript.info — Modern JS Tutorial", url: "https://javascript.info/", provider: "JavaScript.info", note: "Crystal-clear explanations from basics to DOM & Promises." },
        { title: "MDN — Introduction to Events", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events", provider: "Mozilla MDN", note: "Covers addEventListener, bubbling, and delegation." },
        { title: "W3Schools JavaScript Array Methods", url: "https://www.w3schools.com/js/js_array_methods.asp", provider: "W3Schools", note: "Quick sandbox for map, filter, and reduce." },
      ],
      practiceSteps: [
        "Build a live to-do list using event delegation on a single parent <ul> element.",
        "Practice converting a .then() Promise chain into clean async/await with try/catch.",
        "Predict the output of 5 hoisting and closure snippets before running them in Console.",
      ],
      offlineCheatSheet: [
        { heading: "var vs let vs const", summary: "var is function-scoped and hoisted as undefined; let & const are block-scoped with Temporal Dead Zone." },
        { heading: "Event Delegation Pattern", summary: "Attach one listener to a parent container and check e.target.closest('button') for dynamic children.", snippet: "list.addEventListener('click', (e) => { const btn = e.target.closest('button'); });" },
        { heading: "Strict Equality (===)", summary: "=== checks both value AND type without coercion; == converts types first ('5' == 5 is true, '5' === 5 is false)." },
      ],
    },
  },

  // 2. DESIGN THINKING
  {
    id: "dt_empathize_define",
    subjectId: "design_thinking",
    name: "Empathize & Define",
    shortName: "Empathize & Define",
    wikiQuery: "Design_thinking",
    concepts: ["Empathy Mapping", "User Personas", "Journey Mapping", "Point of View (POV)", "How Might We (HMW)", "5 Whys Root Cause"],
    resources: {
      books: [
        { title: "The Design of Everyday Things", author: "Don Norman", chapter: "Ch. 1–2 (Affordances & Mental Models)", note: "Foundational classic every CSE designer reads." },
        { title: "Change by Design", author: "Tim Brown (IDEO)", chapter: "Ch. 1–3 (Human-Centered Inspiration)", note: "Explains real-world empathy research." },
        { title: "Sprint: Solve Big Problems in 5 Days", author: "Jake Knapp", chapter: "Monday: Map & Target", note: "Practical HMW and user-journey templates." },
      ],
      youtube: [
        { title: "Design Thinking 5-Stage Framework Explained", channel: "AJ&Smart / NNgroup", searchQuery: "Design thinking process empathize define HMW", durationHint: "20 min" },
        { title: "How to Create Empathy Maps & Personas", channel: "Nielsen Norman Group", searchQuery: "NNgroup empathy mapping user personas tutorial", durationHint: "15 min" },
        { title: "NPTEL Design Thinking Primer", channel: "NPTEL IIT Madras", searchQuery: "NPTEL design thinking empathize define lecture", durationHint: "45 min" },
      ],
      links: [
        { title: "Stanford d.school Design Thinking Bootleg", url: "https://dschool.stanford.edu/resources/design-thinking-bootleg", provider: "Stanford d.school", note: "Free official toolkit cards for all 5 stages." },
        { title: "Interaction Design Foundation — Design Thinking", url: "https://www.interaction-design.org/literature/topics/design-thinking", provider: "IxDF", note: "Detailed guides on POV statements and HMW framing." },
        { title: "NN/g — Empathy Mapping Guide", url: "https://www.nngroup.com/articles/empathy-mapping/", provider: "Nielsen Norman Group", note: "Says, Thinks, Does, Feels quadrant walkthrough." },
      ],
      practiceSteps: [
        "Interview 2 classmates about a campus pain point using open-ended 'Why?' questions.",
        "Fill a 4-quadrant Empathy Map (Says, Thinks, Does, Feels) from your notes.",
        "Convert your insight into 1 POV statement and 3 'How Might We...' questions.",
      ],
      offlineCheatSheet: [
        { heading: "5 Stages of Design Thinking", summary: "Empathize → Define → Ideate → Prototype → Test (non-linear & iterative loop)." },
        { heading: "POV Statement Formula", summary: "[User] needs a way to [Need] because [Surprising Insight]. Never prescribe the final solution inside the POV!" },
        { heading: "Empathy Map Quadrants", summary: "Says (direct quotes) • Thinks (beliefs/worries) • Does (observable actions) • Feels (emotional state)." },
      ],
    },
  },
  {
    id: "dt_ideate_proto",
    subjectId: "design_thinking",
    name: "Ideate, Prototype & Test",
    shortName: "Ideate & Proto",
    wikiQuery: "Usability_testing",
    concepts: ["Divergent vs Convergent", "Crazy 8s & SCAMPER", "Low vs High Fidelity", "Wireframing", "Usability Testing", "Heuristic Evaluation"],
    resources: {
      books: [
        { title: "Don't Make Me Think (Revisited)", author: "Steve Krug", chapter: "Ch. 9 (Usability Testing on 10 Cents a Day)", note: "Fast, practical testing tips for student projects." },
        { title: "Sketching User Experiences", author: "Bill Buxton", chapter: "Part II (Rapid Prototyping)", note: "Why cheap paper sketches beat premature code." },
        { title: "Universal Principles of Design", author: "Lidwell, Holden & Butler", chapter: "Fitts's Law, Hick's Law & Prototyping", note: "Concise 2-page visual breakdowns." },
      ],
      youtube: [
        { title: "Crazy 8s & SCAMPER Brainstorming Guide", channel: "AJ&Smart", searchQuery: "Crazy 8s SCAMPER ideation workshop tutorial", durationHint: "16 min" },
        { title: "Low-Fidelity Wireframing to Testing", channel: "Flux Academy / Figma", searchQuery: "low fidelity wireframe usability testing beginner", durationHint: "25 min" },
        { title: "Jakob Nielsen's 10 Usability Heuristics", channel: "Nielsen Norman Group", searchQuery: "10 usability heuristics explained NNgroup", durationHint: "22 min" },
      ],
      links: [
        { title: "NN/g — 10 Usability Heuristics for UI Design", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", provider: "Nielsen Norman Group", note: "Must-know checklist for college UI evaluations." },
        { title: "Laws of UX (Hick's, Fitts's, Jakob's Law)", url: "https://lawsofux.com/", provider: "Laws of UX", note: "Visual summary of psychology principles in design." },
        { title: "IDEO Design Kit — Ideation Methods", url: "https://www.designkit.org/methods", provider: "IDEO.org", note: "Step-by-step cards for prototyping and feedback." },
      ],
      practiceSteps: [
        "Run a 8-minute Crazy 8s sketching sprint on paper for a college timetable app.",
        "Test your paper wireframe with a friend without guiding them; record where they hesitate.",
        "Apply SCAMPER (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse) to an everyday object.",
      ],
      offlineCheatSheet: [
        { heading: "SCAMPER Acronym", summary: "Substitute • Combine • Adapt • Modify/Magnify • Put to another use • Eliminate • Reverse." },
        { heading: "Low-Fi vs High-Fi Prototypes", summary: "Low-fi (paper/wireframes) tests structure fast & cheaply; High-fi (clickable UI) tests visual polish & micro-flows." },
        { heading: "Rule of 5 Users", summary: "Jakob Nielsen showed testing with ~5 representative users uncovers roughly 85% of major usability issues." },
      ],
    },
  },

  // 3. CS FUNDAMENTALS
  {
    id: "cs_binary_logic",
    subjectId: "cs_fundamentals",
    name: "Binary & Logic Gates",
    shortName: "Binary & Logic",
    wikiQuery: "Boolean_algebra",
    concepts: ["Binary/Hex/Octal", "Two's Complement", "Logic Gates", "Universal Gates (NAND/NOR)", "De Morgan's Laws", "K-Map Basics"],
    resources: {
      books: [
        { title: "Digital Design (6th Ed.)", author: "M. Morris Mano & Michael D. Ciletti", chapter: "Ch. 1–3 (Binary Systems, Boolean Algebra & K-Maps)", note: "Standard Indian B.Tech university textbook." },
        { title: "Code: The Hidden Language of Computer Hardware", author: "Charles Petzold", chapter: "Ch. 8–14 (Binary & Logic Gates)", note: "Makes gates and adders click intuitively." },
        { title: "Fundamentals of Digital Logic", author: "Stephen Brown & Zvonko Vranesic", chapter: "Ch. 2 (Logic Circuits)", note: "Clear truth tables and simplification rules." },
      ],
      youtube: [
        { title: "Number Systems & Two's Complement Made Easy", channel: "Neso Academy", searchQuery: "Neso Academy number system two's complement", durationHint: "Playlist" },
        { title: "Logic Gates & De Morgan's Laws", channel: "Gate Smashers", searchQuery: "Gate Smashers digital logic gates De Morgan", durationHint: "30 min" },
        { title: "Crash Course Computer Science — Boolean Logic", channel: "CrashCourse", searchQuery: "Crash Course Computer Science Boolean logic ALU", durationHint: "24 min" },
      ],
      links: [
        { title: "GeeksforGeeks — Digital Electronics & Logic Design", url: "https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/", provider: "GeeksforGeeks", note: "Exam-oriented notes with solved conversions." },
        { title: "CircuitVerse Free Online Logic Simulator", url: "https://circuitverse.org/", provider: "CircuitVerse", note: "Build and test NAND, XOR, and Half Adder circuits live." },
        { title: "All About Circuits — Boolean Algebra", url: "https://www.allaboutcircuits.com/textbook/digital/", provider: "All About Circuits", note: "Free digital textbook with clear diagrams." },
      ],
      practiceSteps: [
        "Convert 5 decimal numbers to Binary, Octal, and Hexadecimal without a calculator.",
        "Compute -18 in 8-bit Two's Complement (invert all bits, then add 1).",
        "Build NOT, AND, and OR gates using only NAND gates and verify truth tables.",
      ],
      offlineCheatSheet: [
        { heading: "De Morgan's Two Laws", summary: "(A · B)' = A' + B'  and  (A + B)' = A' · B'. Break the bar, change the operator!" },
        { heading: "Two's Complement Negative Formula", summary: "To negate a binary number: flip every bit (1's complement), then add 1. Range for n bits: -2^(n-1) to 2^(n-1)-1." },
        { heading: "Universal Gates", summary: "NAND and NOR are functionally complete — any Boolean circuit can be built from either alone." },
      ],
    },
  },
  {
    id: "cs_os_cpu",
    subjectId: "cs_fundamentals",
    name: "OS & CPU Architecture",
    shortName: "OS & CPU",
    wikiQuery: "Von_Neumann_architecture",
    concepts: ["Von Neumann Architecture", "Fetch-Decode-Execute", "Memory Hierarchy & Cache", "Process vs Thread", "CPU Scheduling", "Virtual Memory & Paging"],
    resources: {
      books: [
        { title: "Operating System Concepts (10th Ed.)", author: "Silberschatz, Galvin & Gagne", chapter: "Ch. 1–5 (Processes, Threads & Scheduling)", note: "The iconic 'Dinosaur Book' for B.Tech OS." },
        { title: "Computer Organization and Architecture", author: "William Stallings", chapter: "Ch. 3–4 (CPU Cycle & Cache Memory)", note: "Clear pipeline and bus diagrams." },
        { title: "Computer Systems: A Programmer's Perspective", author: "Randal Bryant & David O'Hallaron", chapter: "Ch. 1 & 6 (Memory Hierarchy)", note: "Connects hardware directly to C/Python speed." },
      ],
      youtube: [
        { title: "Operating Systems Complete Playlist", channel: "Gate Smashers", searchQuery: "Gate Smashers operating system scheduling paging", durationHint: "Playlist" },
        { title: "How a CPU Works (Registers & Cache)", channel: "Ben Eater / Branch Education", searchQuery: "How CPU fetch decode execute cycle works", durationHint: "25 min" },
        { title: "NPTEL Computer Organization", channel: "NPTEL IIT", searchQuery: "NPTEL computer organization memory hierarchy", durationHint: "50 min" },
      ],
      links: [
        { title: "GeeksforGeeks — Operating Systems Notes", url: "https://www.geeksforgeeks.org/operating-systems/", provider: "GeeksforGeeks", note: "Concise process states, scheduling, and deadlock tables." },
        { title: "OSTEP — Operating Systems: Three Easy Pieces", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", provider: "UW-Madison (Free PDF)", note: "Best free OS textbook on virtualization & concurrency." },
        { title: "Wikipedia — Memory Hierarchy", url: "https://en.wikipedia.org/wiki/Memory_hierarchy", provider: "Wikipedia", note: "Latency comparison from Registers to SSD." },
      ],
      practiceSteps: [
        "Trace the 4 steps of the Fetch-Decode-Execute-Writeback cycle using PC, MAR, MDR, and IR registers.",
        "Calculate average waiting time for 3 processes under FCFS vs Shortest Job First (SJF).",
        "Draw the memory pyramid from CPU Registers (fastest/smallest) down to HDD/Cloud (slowest/largest).",
      ],
      offlineCheatSheet: [
        { heading: "Memory Speed Pyramid", summary: "Registers (<1 ns) → L1/L2/L3 Cache → Main RAM → NVMe/SSD → HDD (slowest, largest)." },
        { heading: "Process vs Thread", summary: "A Process has its own isolated memory space; Threads share the parent process's heap/code but keep separate stacks & registers." },
        { heading: "Key CPU Registers", summary: "PC (next instruction address) • IR (current instruction) • MAR/MDR (memory interface) • ALU (arithmetic/logic)." },
      ],
    },
  },

  // 4. ENGINEERING MATHS
  {
    id: "math_matrices_calc",
    subjectId: "maths",
    name: "Matrices & Calculus",
    shortName: "Matrices & Calc",
    wikiQuery: "Eigenvalues_and_eigenvectors",
    concepts: ["Determinants & Rank", "Inverse & Linear Systems", "Eigenvalues & Eigenvectors", "Limits & L'Hopital", "Partial Derivatives", "Definite Integrals"],
    resources: {
      books: [
        { title: "Higher Engineering Mathematics", author: "B.S. Grewal", chapter: "Ch. 2 (Matrices) & Ch. 4–6 (Calculus)", note: "Most widely used B.Tech 1st-year engineering math text." },
        { title: "Advanced Engineering Mathematics", author: "Erwin Kreyszig", chapter: "Ch. 7–8 (Linear Algebra & Eigenvalues)", note: "Excellent conceptual intuition and proofs." },
        { title: "Calculus: Early Transcendentals", author: "James Stewart", chapter: "Ch. 2–5 & 14 (Derivatives, Integrals, Partials)", note: "Clean step-by-step worked problems." },
      ],
      youtube: [
        { title: "Essence of Linear Algebra (Visual Intuition)", channel: "3Blue1Brown", searchQuery: "3Blue1Brown essence of linear algebra eigenvalues", durationHint: "Playlist" },
        { title: "Engineering Maths 1 — Matrices & Calculus", channel: "Gajendra Purohit", searchQuery: "Gajendra Purohit matrices eigenvalues partial derivatives", durationHint: "Playlist" },
        { title: "MIT 18.06 Linear Algebra", channel: "MIT OpenCourseWare (Gilbert Strang)", searchQuery: "Gilbert Strang MIT 18.06 eigenvalues matrices", durationHint: "Lectures" },
      ],
      links: [
        { title: "Paul's Online Math Notes (Calculus & Linear Algebra)", url: "https://tutorial.math.lamar.edu/", provider: "Lamar University", note: "Free worked examples and cheat-sheets." },
        { title: "Khan Academy — Linear Algebra & Calculus", url: "https://www.khanacademy.org/math/linear-algebra", provider: "Khan Academy", note: "Interactive step-by-step practice sets." },
        { title: "Desmos Graphing & Matrix Calculator", url: "https://www.desmos.com/matrix", provider: "Desmos", note: "Verify determinants, inverses, and integrals visually." },
      ],
      practiceSteps: [
        "Solve det(A - λI) = 0 by hand for two 2×2 matrices and verify Trace(A) = λ₁ + λ₂ and Det(A) = λ₁ · λ₂.",
        "Practice 5 indeterminate 0/0 limits using L'Hôpital's Rule.",
        "Compute ∂f/∂x and ∂f/∂y for f(x, y) = x²y + sin(xy).",
      ],
      offlineCheatSheet: [
        { heading: "Eigenvalue Quick Checks", summary: "Sum of eigenvalues = Trace(A) (sum of diagonal). Product of eigenvalues = det(A). Characteristic eq: det(A - λI) = 0." },
        { heading: "Matrix Invertibility", summary: "A square matrix A is invertible (non-singular) if and only if det(A) ≠ 0 (full rank)." },
        { heading: "Fundamental Theorem of Calculus", summary: "∫[a to b] f(x) dx = F(b) - F(a), where F'(x) = f(x). Chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x)." },
      ],
    },
  },
  {
    id: "math_discrete_prob",
    subjectId: "maths",
    name: "Discrete Logic & Probability",
    shortName: "Discrete & Prob",
    wikiQuery: "Bayes'_theorem",
    concepts: ["Propositional Logic", "Truth Tables & Implication", "Sets & Functions", "Permutations & Combinations", "Conditional Probability", "Bayes' Theorem"],
    resources: {
      books: [
        { title: "Discrete Mathematics and Its Applications", author: "Kenneth H. Rosen", chapter: "Ch. 1, 2, 6, 7 (Logic, Sets, Counting & Probability)", note: "Global gold standard for CSE discrete math." },
        { title: "Introduction to Probability", author: "Dimitri Bertsekas & John Tsitsiklis", chapter: "Ch. 1 (Conditioning & Bayes' Rule)", note: "Crystal-clear tree diagrams." },
        { title: "Discrete Mathematical Structures", author: "Bernard Kolman", chapter: "Ch. 1–3 (Fundamentals & Logic)", note: "Great for quick B.Tech semester prep." },
      ],
      youtube: [
        { title: "Discrete Mathematics Full Course", channel: "Neso Academy / Kimberly Brehm", searchQuery: "Neso Academy discrete mathematics propositional logic", durationHint: "Playlist" },
        { title: "Bayes' Theorem Visually Explained", channel: "3Blue1Brown / Veritasium", searchQuery: "3Blue1Brown Bayes theorem visual explanation", durationHint: "15 min" },
        { title: "Permutations, Combinations & Probability", channel: "The Organic Chemistry Tutor", searchQuery: "Organic Chemistry Tutor permutations combinations conditional probability", durationHint: "40 min" },
      ],
      links: [
        { title: "GeeksforGeeks — Discrete Mathematics Tutorial", url: "https://www.geeksforgeeks.org/discrete-mathematics-tutorial/", provider: "GeeksforGeeks", note: "Tautologies, sets, pigeonhole, and Bayes notes." },
        { title: "Seeing Theory — Visual Intro to Probability", url: "https://seeing-theory.brown.edu/", provider: "Brown University", note: "Interactive probability simulations." },
        { title: "Brilliant Wiki — Propositional Logic", url: "https://brilliant.org/wiki/propositional-logic/", provider: "Brilliant", note: "Clear equivalence laws and truth tables." },
      ],
      practiceSteps: [
        "Verify p → q ≡ ¬p ∨ q and contrapositive ¬q → ¬p using a 4-row truth table.",
        "Solve 3 Bayes' Theorem medical-test problems using a probability tree diagram.",
        "Distinguish order-matters (nPr) vs order-doesn't-matter (nCr) on 5 counting word problems.",
      ],
      offlineCheatSheet: [
        { heading: "Implication Equivalence", summary: "p → q is ONLY false when p is True and q is False. Equivalent to ¬p ∨ q; Contrapositive is ¬q → ¬p." },
        { heading: "Counting Formulas", summary: "Permutation nPr = n! / (n-r)! (order matters). Combination nCr = n! / [r!(n-r)!] (order ignored)." },
        { heading: "Bayes' Theorem", summary: "P(A|B) = [P(B|A) · P(A)] / P(B). Independent events satisfy P(A ∩ B) = P(A)·P(B)." },
      ],
    },
  },

  // 5. ENGINEERING PHYSICS
  {
    id: "phy_mech_optics",
    subjectId: "physics",
    name: "Mechanics & Wave Optics",
    shortName: "Mech & Optics",
    wikiQuery: "Wave_interference",
    concepts: ["Newton's Laws & Momentum", "Work-Energy & Rotational Motion", "Young's Double Slit", "Thin Film Interference", "Diffraction & Resolving Power", "Polarization"],
    resources: {
      books: [
        { title: "Fundamentals of Physics", author: "Halliday, Resnick & Walker", chapter: "Ch. 5–10 & Ch. 35–36 (Mechanics & Optics)", note: "Unmatched conceptual clarity." },
        { title: "A Textbook of Engineering Physics", author: "M.N. Avadhanulu & P.G. Kshirsagar", chapter: "Ch. 2–4 (Interference, Diffraction & Polarization)", note: "Aligned directly to B.Tech 1st-year syllabus." },
        { title: "Optics (5th Ed.)", author: "Eugene Hecht", chapter: "Ch. 9–10 (Interference & Diffraction)", note: "Rich diagrams of fringe patterns." },
      ],
      youtube: [
        { title: "Engineering Physics — Interference & Diffraction", channel: "Technical Physics / Pankaj Physics Gulati", searchQuery: "Engineering Physics Young double slit thin film diffraction", durationHint: "Playlist" },
        { title: "MIT 8.01 Classical Mechanics", channel: "Walter Lewin / MIT OCW", searchQuery: "MIT 8.01 classical mechanics conservation energy", durationHint: "Lectures" },
        { title: "Optics & Polarization Visualized", channel: "Physics Wallah / Khan Academy", searchQuery: "Brewster law Malus law polarization physics", durationHint: "30 min" },
      ],
      links: [
        { title: "HyperPhysics — Mechanics & Light Optics", url: "http://hyperphysics.phy-astr.gsu.edu/hbase/hframe.html", provider: "Georgia State Univ.", note: "Fast visual concept map with equation calculators." },
        { title: "PhET Interactive Wave Interference Sim", url: "https://phet.colorado.edu/en/simulations/wave-interference", provider: "Univ. of Colorado", note: "Visualize slits, wavelength, and fringe spacing." },
        { title: "OpenStax University Physics Vol. 1 & 3", url: "https://openstax.org/subjects/science", provider: "OpenStax (Free)", note: "Free peer-reviewed physics textbooks." },
      ],
      practiceSteps: [
        "Derive fringe width β = λD/d and check what happens when the apparatus is immersed in water (λ drops by μ).",
        "Practice Brewster's angle tan(θp) = n and Malus's Law I = I₀ cos²θ numericals.",
        "Compare elastic vs inelastic collisions using momentum and kinetic energy conservation.",
      ],
      offlineCheatSheet: [
        { heading: "Young's Double Slit (YDSE)", summary: "Fringe width β = λD/d. Constructive path diff = nλ; Destructive path diff = (n + ½)λ." },
        { heading: "Polarization Laws", summary: "Brewster's Law: tan(θp) = n₂/n₁ (reflected & refracted rays are 90° apart). Malus's Law: I = I₀ cos²θ." },
        { heading: "Work-Energy & Impulse", summary: "Net work W = ΔKE = ½mv² - ½mu². Impulse J = F·Δt = Δp (always conserved in isolated systems)." },
      ],
    },
  },
  {
    id: "phy_semi_waves",
    subjectId: "physics",
    name: "Semiconductors & Lasers",
    shortName: "Semi & Lasers",
    wikiQuery: "Semiconductor",
    concepts: ["Energy Bands & Band Gap", "Intrinsic vs Extrinsic (p/n)", "p-n Junction & Diode", "Hall Effect", "LASER Population Inversion", "Optical Fiber & NA"],
    resources: {
      books: [
        { title: "Engineering Physics", author: "H.K. Malik & A.K. Singh", chapter: "Ch. 8, 12, 13 (Lasers, Fibers & Semiconductors)", note: "Standard B.Tech exam guide with derivations." },
        { title: "Solid State Electronic Devices", author: "Ben Streetman & Sanjay Banerjee", chapter: "Ch. 3–5 (Charge Carriers & p-n Junctions)", note: "Bridge between physics and VLSI/electronics." },
        { title: "Lasers and Non-Linear Optics", author: "B.B. Laud", chapter: "Ch. 1–3 (Einstein Coefficients & Ruby/He-Ne Lasers)", note: "Clear optical cavity explanations." },
      ],
      youtube: [
        { title: "Semiconductors, Fermi Level & Hall Effect", channel: "Neso Academy / Technical Physics", searchQuery: "Engineering Physics semiconductor Fermi level Hall effect", durationHint: "Playlist" },
        { title: "How Lasers & Optical Fibers Work", channel: "Veritasium / Lesics", searchQuery: "How laser population inversion optical fiber total internal reflection works", durationHint: "25 min" },
        { title: "p-n Junction Forward & Reverse Bias", channel: "The Organic Chemistry Tutor", searchQuery: "pn junction diode forward reverse bias depletion region", durationHint: "20 min" },
      ],
      links: [
        { title: "Electronics Tutorials — Semiconductor Basics", url: "https://www.electronics-tutorials.ws/diode/diode_1.html", provider: "Electronics Tutorials", note: "Clear diagrams of depletion zones & V-I curves." },
        { title: "RP Photonics Encyclopedia — Lasers & Fibers", url: "https://www.rp-photonics.com/encyclopedia.html", provider: "RP Photonics", note: "Accurate definitions of Numerical Aperture & coherence." },
        { title: "NPTEL Engineering Physics Archive", url: "https://nptel.ac.in/", provider: "NPTEL", note: "Free IIT lecture notes and problem sheets." },
      ],
      practiceSteps: [
        "Sketch energy band diagrams comparing Conductors, Semiconductors (~1.1 eV for Si), and Insulators (>5 eV).",
        "Compute Numerical Aperture NA = √(n₁² - n₂²) and Acceptance Angle θₐ = sin⁻¹(NA) for a step-index fiber.",
        "List the 3 mandatory conditions for lasing: Population Inversion, Metastable State, and Optical Resonator.",
      ],
      offlineCheatSheet: [
        { heading: "Doping & Majority Carriers", summary: "n-type = pentavalent (P, As, Sb) → electrons majority. p-type = trivalent (B, Al, Ga) → holes majority. Law: n·p = nᵢ²." },
        { heading: "p-n Junction Knee Voltage", summary: "Silicon barrier potential ≈ 0.7 V; Germanium ≈ 0.3 V. Forward bias narrows depletion layer; reverse bias widens it." },
        { heading: "Optical Fiber & LASER", summary: "Fiber works on Total Internal Reflection (n_core > n_clad); NA = √(n₁² - n₂²). LASER = stimulated emission + population inversion." },
      ],
    },
  },

  // 6. ENGINEERING CHEMISTRY
  {
    id: "chm_atomic_bond",
    subjectId: "chemistry",
    name: "Atomic Structure & Bonding",
    shortName: "Atomic & Bond",
    wikiQuery: "Molecular_orbital_theory",
    concepts: ["Quantum Numbers", "Aufbau, Pauli & Hund", "Ionic vs Covalent Bonding", "VSEPR Geometry", "Hybridization (sp/sp²/sp³)", "Molecular Orbital Theory (MOT)"],
    resources: {
      books: [
        { title: "Engineering Chemistry (16th Ed.)", author: "P.C. Jain & Monika Jain", chapter: "Ch. 1–2 (Atomic Structure & Chemical Bonding)", note: "Go-to textbook for Indian engineering exams." },
        { title: "Concise Inorganic Chemistry", author: "J.D. Lee", chapter: "Ch. 3 (VSEPR, Hybridization & MOT)", note: "Crystal-clear bond order tables." },
        { title: "Chemistry: The Central Science", author: "Brown, LeMay & Bursten", chapter: "Ch. 6–9 (Orbitals & Bonding)", note: "Rich visual orbital shapes." },
      ],
      youtube: [
        { title: "Quantum Numbers & Electronic Configuration", channel: "The Organic Chemistry Tutor", searchQuery: "quantum numbers Aufbau Pauli Hund rule chemistry", durationHint: "30 min" },
        { title: "VSEPR Theory & Hybridization Tricks", channel: "Professor Dave Explains / Physics Wallah", searchQuery: "VSEPR molecular geometry hybridization sp sp2 sp3", durationHint: "25 min" },
        { title: "Molecular Orbital Theory & Bond Order", channel: "Engineering Chemistry Lectures", searchQuery: "Molecular orbital theory O2 N2 bond order paramagnetic", durationHint: "22 min" },
      ],
      links: [
        { title: "ChemLibreTexts — Molecular Orbital Theory", url: "https://chem.libretexts.org/", provider: "LibreTexts", note: "Free university-level chemistry encyclopedia." },
        { title: "PhET Molecule Shapes 3D Simulator", url: "https://phet.colorado.edu/en/simulations/molecule-shapes", provider: "PhET Colorado", note: "Rotate tetrahedral, trigonal planar, and bent shapes." },
        { title: "Khan Academy — Chemical Bonds", url: "https://www.khanacademy.org/science/chemistry/chemical-bonds", provider: "Khan Academy", note: "Interactive orbital hybridization exercises." },
      ],
      practiceSteps: [
        "Calculate MOT bond order = ½(Nb - Na) for N₂ (3), O₂ (2, paramagnetic), and He₂ (0, unstable).",
        "Predict hybridization and bond angles for CH₄ (109.5°), NH₃ (107°), H₂O (104.5°), and CO₂ (180°).",
        "Verify valid vs impossible quantum number sets (n, l, ml, ms).",
      ],
      offlineCheatSheet: [
        { heading: "4 Quantum Numbers Rules", summary: "n ≥ 1 (shell) • l = 0..n-1 (s,p,d,f) • ml = -l..+l (orientation) • ms = +½ or -½ (spin)." },
        { heading: "MOT Bond Order Formula", summary: "Bond Order = ½(Bonding e⁻ - Antibonding e⁻). Higher BO = shorter & stronger bond. Unpaired e⁻ → paramagnetic." },
        { heading: "VSEPR Lone-Pair Repulsion", summary: "LP–LP > LP–BP > BP–BP. That's why H₂O (2 lone pairs) compresses from 109.5° down to 104.5°." },
      ],
    },
  },
  {
    id: "chm_electro_poly",
    subjectId: "chemistry",
    name: "Electrochemistry & Polymers",
    shortName: "Electro & Poly",
    wikiQuery: "Nernst_equation",
    concepts: ["Galvanic vs Electrolytic", "Nernst Equation", "Lithium-Ion & Fuel Cells", "Corrosion & Prevention", "Addition vs Condensation Polymers", "Conducting & Biodegradable Polymers"],
    resources: {
      books: [
        { title: "Engineering Chemistry", author: "Shashi Chawla", chapter: "Electrochemistry, Corrosion & High Polymers", note: "Crisp exam notes and reaction mechanisms." },
        { title: "Textbook of Polymer Science", author: "Fred W. Billmeyer", chapter: "Ch. 1–4 (Polymerization & Properties)", note: "Standard reference on thermoplastics & elastomers." },
        { title: "Engineering Chemistry", author: "O.G. Palanna", chapter: "Ch. 3–6 (Batteries & Corrosion)", note: "Clean diagrams of Li-ion & H₂-O₂ fuel cells." },
      ],
      youtube: [
        { title: "Electrochemistry & Nernst Equation Solved", channel: "The Organic Chemistry Tutor / Arvind Arora", searchQuery: "Nernst equation galvanic cell electrochemistry numericals", durationHint: "35 min" },
        { title: "Corrosion Mechanisms & Cathodic Protection", channel: "Last Moment Tuitions / Engineering Chemistry", searchQuery: "Electrochemical corrosion galvanization sacrificial anode", durationHint: "20 min" },
        { title: "Polymers — Addition, Condensation & Kevlar/Nylon", channel: "CrashCourse Chemistry", searchQuery: "polymers addition condensation thermoplastic thermosetting chemistry", durationHint: "18 min" },
      ],
      links: [
        { title: "ChemLibreTexts — Electrochemistry & Nernst", url: "https://chem.libretexts.org/Bookshelves/Analytical_Chemistry", provider: "LibreTexts", note: "Worked EMF and standard potential tables." },
        { title: "Polymer Science Learning Center", url: "https://pslc.ws/macrog/maindir.htm", provider: "Macrogalleria", note: "Visual guide to Nylon-6,6, PVC, Teflon, and Bakelite." },
        { title: "Wikipedia — Lithium-ion Battery", url: "https://en.wikipedia.org/wiki/Lithium-ion_battery", provider: "Wikipedia", note: "Anode/cathode chemistry for modern electronics." },
      ],
      practiceSteps: [
        "Practice calculating E_cell = E°_cathode - E°_anode and applying E = E° - (0.0591/n) log Q at 298 K.",
        "Compare Thermoplastics (PVC, PE — recyclable, linear) vs Thermosets (Bakelite — cross-linked, non-remeltable).",
        "Explain why Zinc protects Iron even when scratched (galvanization = sacrificial anode), whereas Tin accelerates rust at scratches.",
      ],
      offlineCheatSheet: [
        { heading: "Nernst Equation (at 298 K)", summary: "E_cell = E°_cell - (0.0591 / n) · log₁₀([Products]/[Reactants]). Anode = Oxidation (AN OX), Cathode = Reduction (RED CAT)." },
        { heading: "Galvanic Corrosion Prevention", summary: "Sacrificial Anode (Zn/Mg connected to steel pipeline) corrodes preferentially because it has a more negative reduction potential." },
        { heading: "Key Engineering Polymers", summary: "Addition: PE, PVC, Teflon (PTFE). Condensation (releases H₂O/HCl): Nylon-6,6, Bakelite, PET. Conducting: Polyaniline/Polyacetylene." },
      ],
    },
  },

  // 7. BIOLOGY FOR ENGINEERS
  {
    id: "bio_cell_genetics",
    subjectId: "biology",
    name: "Cell Biology & Genetics",
    shortName: "Cells & Genetics",
    wikiQuery: "Central_dogma_of_molecular_biology",
    concepts: ["Prokaryote vs Eukaryote", "Cell Organelles & ATP", "DNA Structure & Replication", "Central Dogma (Transcription/Translation)", "Mendelian Genetics", "Mutations & Enzymes"],
    resources: {
      books: [
        { title: "Biology for Engineers", author: "Arthur T. Johnson", chapter: "Ch. 2–5 (Cells, Genetics & Biomolecules)", note: "Written specifically from an engineering systems perspective." },
        { title: "Biology for Engineers (McGraw Hill)", author: "G.K. Suraishkumar", chapter: "Ch. 2–4 (Molecular Biology & Enzymes)", note: "Popular Indian B.Tech curriculum textbook." },
        { title: "Campbell Biology", author: "Urry, Cain & Wasserman", chapter: "Ch. 6 & 16–17 (Cell & Gene Expression)", note: "World-class diagrams of organelles and ribosomes." },
      ],
      youtube: [
        { title: "Cell Organelles & Prokaryote vs Eukaryote", channel: "Amoeba Sisters / CrashCourse", searchQuery: "Amoeba Sisters cell organelles prokaryote eukaryote", durationHint: "18 min" },
        { title: "DNA Replication, Transcription & Translation", channel: "CrashCourse Biology", searchQuery: "Central dogma DNA transcription translation ribosome", durationHint: "25 min" },
        { title: "NPTEL Biology for Engineers", channel: "NPTEL IIT Madras", searchQuery: "NPTEL biology for engineers cell genetics biomolecules", durationHint: "Playlist" },
      ],
      links: [
        { title: "Khan Academy — Central Dogma & Genetics", url: "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation", provider: "Khan Academy", note: "Clear base-pairing and codon charts." },
        { title: "Learn.Genetics — Univ. of Utah", url: "https://learn.genetics.utah.edu/", provider: "Utah Genetics", note: "Interactive DNA-to-protein visualizers." },
        { title: "NCBI Bookshelf — Molecular Biology of the Cell", url: "https://www.ncbi.nlm.nih.gov/books/NBK21054/", provider: "NIH / NCBI", note: "Free authoritative molecular biology chapters." },
      ],
      practiceSteps: [
        "Transcribe the DNA template strand 3'-TAC GGA CCT-5' into mRNA (5'-AUG CCU GGA-3') and spot the start codon AUG.",
        "Build a 2-column engineering analogy table (Nucleus = CPU/ROM, Mitochondria = Power Supply, Ribosome = 3D Printer, Membrane = Firewall).",
        "Work through a monohybrid Aa × Aa Punnett square (3:1 phenotype, 1:2:1 genotype).",
      ],
      offlineCheatSheet: [
        { heading: "Central Dogma Flow", summary: "DNA —(Replication)→ DNA —(Transcription)→ mRNA —(Translation at Ribosome)→ Protein." },
        { heading: "Base Pairing Rules", summary: "DNA: A=T (2 H-bonds), G≡C (3 H-bonds). RNA replaces Thymine (T) with Uracil (U). Start codon = AUG (Methionine)." },
        { heading: "Prokaryote vs Eukaryote", summary: "Prokaryotes (bacteria): no true nucleus, circular DNA, 70S ribosomes. Eukaryotes: membrane-bound nucleus, organelles, 80S ribosomes." },
      ],
    },
  },
  {
    id: "bio_physio_biotech",
    subjectId: "biology",
    name: "Physiology & Bio-Engineering",
    shortName: "Physio & BioTech",
    wikiQuery: "Biosensor",
    concepts: ["Homeostasis & Feedback Loops", "Nervous System & Neurons", "Circulatory & ECG Basics", "PCR Amplification", "CRISPR-Cas9 Gene Editing", "Biosensors & Biomimicry"],
    resources: {
      books: [
        { title: "Biology for Engineers", author: "S. Thyagarajan et al. (Tata McGraw Hill)", chapter: "Unit 4–5 (Human Systems, Biosensors & Bio-inspired Design)", note: "Directly maps to B.Tech Bio-Engineering modules." },
        { title: "Introduction to Biomedical Engineering", author: "John Enderle & Joseph Bronzino", chapter: "Ch. 1 & 10 (Physiology & Biosensors)", note: "Explains ECG, EEG, and glucose sensors." },
        { title: "Principles of Gene Manipulation", author: "S.B. Primrose & R.M. Twyman", chapter: "Ch. 2–3 (PCR & Recombinant DNA)", note: "Great for biotechnology basics." },
      ],
      youtube: [
        { title: "How PCR & CRISPR-Cas9 Work Visually", channel: "Kurzgesagt / Amoeba Sisters", searchQuery: "How CRISPR Cas9 PCR DNA amplification works", durationHint: "20 min" },
        { title: "Neurons, Action Potentials & Neural Nets", channel: "CrashCourse Anatomy", searchQuery: "action potential neuron synapse physiology explained", durationHint: "15 min" },
        { title: "Biosensors & Biomimicry for Engineers", channel: "NPTEL / TED-Ed", searchQuery: "biosensor glucose transducer biomimicry engineering", durationHint: "25 min" },
      ],
      links: [
        { title: "Khan Academy — Human Body Systems", url: "https://www.khanacademy.org/science/high-school-biology/hs-human-body-systems", provider: "Khan Academy", note: "Fast visual review of neurons, heart, and homeostasis." },
        { title: "Broad Institute — CRISPR Basics", url: "https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/questions-and-answers-about-crispr", provider: "Broad Institute", note: "Accurate Q&A on guide RNA and Cas9." },
        { title: "AskNature — Biomimicry Engineering Examples", url: "https://asknature.org/", provider: "Biomimicry Institute", note: "Real tech inspired by nature (Velcro, Shinkansen, Lotus)." },
      ],
      practiceSteps: [
        "Map the 3 steps of a PCR cycle (Denaturation ~95°C, Annealing ~55°C, Extension ~72°C with Taq polymerase).",
        "Identify the 3 core components of a Biosensor: Bioreceptor → Transducer → Signal Processor/Display.",
        "Compare Negative Feedback (body temperature/insulin) vs Positive Feedback (blood clotting/oxytocin).",
      ],
      offlineCheatSheet: [
        { heading: "PCR Thermal Cycle (2ⁿ growth)", summary: "1. Denaturation (~94–96°C, splits DNA) → 2. Annealing (~50–65°C, primers bind) → 3. Extension (~72°C, Taq polymerase synthesizes)." },
        { heading: "Biosensor Architecture", summary: "Analyte → Bioreceptor (enzyme/antibody) → Transducer (optical/electrochemical) → Amplifier & Display (e.g., Glucometer)." },
        { heading: "Action Potential & ECG", summary: "Neurons fire via Na⁺ influx (depolarization) & K⁺ efflux (repolarization). ECG waves: P (atrial), QRS (ventricular), T (repolarization)." },
      ],
    },
  },

  // 8. PYTHON PROGRAMMING (NEW)
  {
    id: "py_core_ds",
    subjectId: "python",
    name: "Python Core & Data Structures",
    shortName: "Python Core",
    wikiQuery: "Python_(programming_language)",
    concepts: ["Dynamic Typing & Slicing", "Lists vs Tuples", "Dictionaries & Sets", "List Comprehensions", "Mutability & References", "Exception Handling"],
    resources: {
      books: [
        { title: "Automate the Boring Stuff with Python", author: "Al Sweigart", chapter: "Ch. 1–6 (Flow, Lists, Dicts & Strings)", note: "Free online book loved by 1st-year CS students." },
        { title: "Python Crash Course (3rd Ed.)", author: "Eric Matthes", chapter: "Ch. 2–7 (Data Structures & Loops)", note: "Hands-on mini projects with clear syntax." },
        { title: "Think Python (3rd Ed.)", author: "Allen B. Downey", chapter: "Ch. 8–12 (Strings, Lists, Dicts, Tuples)", note: "Builds true computer science thinking." },
      ],
      youtube: [
        { title: "Python Full Course for Beginners", channel: "CodeWithHarry / Apna College", searchQuery: "CodeWithHarry Python full course list dictionary tuple", durationHint: "Playlist" },
        { title: "Python Lists, Tuples, Sets & Dicts in 30 Mins", channel: "Corey Schafer", searchQuery: "Corey Schafer Python lists tuples sets dictionaries", durationHint: "30 min" },
        { title: "Python Slicing & List Comprehensions", channel: "freeCodeCamp / Tech With Tim", searchQuery: "Python list comprehension slicing tutorial", durationHint: "22 min" },
      ],
      links: [
        { title: "Official Python 3 Tutorial", url: "https://docs.python.org/3/tutorial/", provider: "Python.org", note: "Authoritative guide to built-in data structures." },
        { title: "Python Tutor — Visualize Code Execution", url: "https://pythontutor.com/", provider: "Python Tutor", note: "Step through variables, references, and mutability visually!" },
        { title: "Real Python — Dictionaries & Comprehensions", url: "https://realpython.com/", provider: "Real Python", note: "In-depth examples and idiomatic Python tips." },
      ],
      practiceSteps: [
        "Trace why a = [1,2]; b = a; b.append(3) mutates a, whereas b = a.copy() keeps them separate.",
        "Rewrite 3 nested for-loops as clean 1-line list and dictionary comprehensions.",
        "Count word frequencies in a sentence using a dict with .get(word, 0) + 1.",
      ],
      offlineCheatSheet: [
        { heading: "Mutable vs Immutable Types", summary: "Mutable (can change in-place): list, dict, set. Immutable (hashable): int, float, str, tuple, bool." },
        { heading: "Slicing Syntax s[start:stop:step]", summary: "stop is excluded! Reverse any string or list with s[::-1]. Negative indices count from the end (-1 = last)." },
        { heading: "Average Lookup Speed", summary: "dict & set membership ('x in d') is O(1) hash lookup; list membership ('x in lst') is O(n) linear scan.", snippet: "squares = [x*x for x in range(10) if x % 2 == 0]" },
      ],
    },
  },
  {
    id: "py_func_oop",
    subjectId: "python",
    name: "Functions, OOP & Files",
    shortName: "Python OOP",
    wikiQuery: "Object-oriented_programming",
    concepts: ["*args & **kwargs", "Lambda, map & filter", "Recursion & Scope (LEGB)", "Classes, __init__ & self", "Inheritance & Polymorphism", "File I/O & with Context"],
    resources: {
      books: [
        { title: "Fluent Python (2nd Ed.)", author: "Luciano Ramalho", chapter: "Ch. 1 & 7 (Data Model & Functions)", note: "Great for understanding dunder methods like __str__." },
        { title: "Python Crash Course (3rd Ed.)", author: "Eric Matthes", chapter: "Ch. 8–10 (Functions, Classes & Files)", note: "Crystal-clear OOP examples for beginners." },
        { title: "Introduction to Computation & Programming Using Python", author: "John V. Guttag (MIT)", chapter: "Ch. 4 & 8 (Recursion & OOP)", note: "Used in MIT 6.0001." },
      ],
      youtube: [
        { title: "Python OOP Tutorial (Classes, Inheritance, Dunder)", channel: "Corey Schafer", searchQuery: "Corey Schafer Python OOP classes inheritance", durationHint: "6 videos" },
        { title: "Python File Handling & Context Managers", channel: "Apna College / Telusko", searchQuery: "Python file handling with open read write tutorial", durationHint: "25 min" },
        { title: "Lambda, Map, Filter & *args/**kwargs", channel: "Bro Code", searchQuery: "Python lambda map filter args kwargs tutorial", durationHint: "20 min" },
      ],
      links: [
        { title: "Python Docs — Classes & OOP", url: "https://docs.python.org/3/tutorial/classes.html", provider: "Python.org", note: "Covers self, inheritance, and method resolution." },
        { title: "GeeksforGeeks — Python OOP Concepts", url: "https://www.geeksforgeeks.org/python-oops-concepts/", provider: "GeeksforGeeks", note: "Exam-ready examples of encapsulation & polymorphism." },
        { title: "W3Schools Python File Handling", url: "https://www.w3schools.com/python/python_file_handling.asp", provider: "W3Schools", note: "Quick reference for 'r', 'w', 'a', and 'r+' modes." },
      ],
      practiceSteps: [
        "Build a Student class with __init__, add_mark(), average(), and __str__() methods.",
        "Always open files with 'with open(\"data.txt\", \"r\") as f:' so handles close automatically even on error.",
        "Never use a mutable list as a default parameter (def add(x, items=[])) — use items=None instead.",
      ],
      offlineCheatSheet: [
        { heading: "LEGB Scope Resolution", summary: "Python searches names in order: Local → Enclosing → Global → Built-in." },
        { heading: "Context Manager for Files", summary: "'with open(...) as f:' guarantees f.close() runs automatically when leaving the block.", snippet: "with open('notes.txt', 'a', encoding='utf-8') as f:\n    f.write('Hello Quizora\\n')" },
        { heading: "self & __init__", summary: "__init__ initializes a new object; self refers to that specific instance and is passed automatically on method calls." },
      ],
    },
  },

  // 9. C PROGRAMMING (NEW)
  {
    id: "c_basics_ctrl",
    subjectId: "c_prog",
    name: "C Basics, Loops & Functions",
    shortName: "C Basics",
    wikiQuery: "C_(programming_language)",
    concepts: ["Compilation Pipeline", "Data Types & sizeof", "Operators & Precedence", "Loops & switch-case", "Storage Classes (auto/static)", "Recursion & Call Stack"],
    resources: {
      books: [
        { title: "The C Programming Language (K&R, 2nd Ed.)", author: "Brian Kernighan & Dennis Ritchie", chapter: "Ch. 1–4 (Types, Control Flow & Functions)", note: "Written by the creator of C — concise and legendary." },
        { title: "Let Us C (19th Ed.)", author: "Yashavant Kanetkar", chapter: "Ch. 1–8 (Decisions, Loops & Functions)", note: "Classic first-year Indian B.Tech companion." },
        { title: "C Programming: A Modern Approach", author: "K.N. King", chapter: "Ch. 2–9 (Expressions, Loops & Functions)", note: "Clear explanations of undefined behavior." },
      ],
      youtube: [
        { title: "C Programming Full Course for Beginners", channel: "Jenny's Lectures CS IT", searchQuery: "Jenny's Lectures C programming playlist", durationHint: "Playlist" },
        { title: "C Language One-Shot & Viva Questions", channel: "Apna College / CodeWithHarry", searchQuery: "Apna College C language tutorial functions recursion", durationHint: "10h course" },
        { title: "CS50 Week 1 — C Fundamentals", channel: "Harvard CS50", searchQuery: "CS50 C programming compilation loops functions", durationHint: "2h lecture" },
      ],
      links: [
        { title: "CPPReference — C Language Reference", url: "https://en.cppreference.com/w/c", provider: "cppreference", note: "Accurate C standard library & operator precedence table." },
        { title: "GeeksforGeeks — C Programming Tutorial", url: "https://www.geeksforgeeks.org/c-programming-language/", provider: "GeeksforGeeks", note: "Includes output-prediction MCQs for exams." },
        { title: "OnlineGDB Free C Compiler & Debugger", url: "https://www.onlinegdb.com/online_c_compiler", provider: "OnlineGDB", note: "Run and step-debug C code in any browser." },
      ],
      practiceSteps: [
        "Trace the 4 GCC stages: Preprocessing (#include/#define) → Compiling → Assembling → Linking.",
        "Test ++i (pre-increment) vs i++ (post-increment) and watch integer division (5 / 2 == 2 vs 5.0 / 2 == 2.5).",
        "Write a recursive factorial and Fibonacci function and trace stack frames on paper.",
      ],
      offlineCheatSheet: [
        { heading: "Format Specifiers (printf/scanf)", summary: "%d (int) • %f (float) • %lf (double in scanf) • %c (char) • %s (string) • %p (pointer address). scanf needs &var (except arrays)." },
        { heading: "static Local Variable", summary: "Initialized only once (default 0) and retains its value across multiple calls to the same function." },
        { heading: "switch-case Fallthrough", summary: "Without 'break;', execution falls through into subsequent cases. Only integer/char constants are allowed in case labels." },
      ],
    },
  },
  {
    id: "c_pointers_mem",
    subjectId: "c_prog",
    name: "Pointers, Arrays & Memory",
    shortName: "C Pointers",
    wikiQuery: "Pointer_(computer_programming)",
    concepts: ["Address (&) & Dereference (*)", "Pointer Arithmetic", "Arrays & Strings ('\\0')", "Call by Reference", "malloc, calloc & free", "Structs & Unions"],
    resources: {
      books: [
        { title: "Understanding and Using C Pointers", author: "Richard Reese", chapter: "Ch. 1–4 (Memory, Dynamic Allocation & Arrays)", note: "Eliminates pointer confusion forever." },
        { title: "The C Programming Language (K&R)", author: "Kernighan & Ritchie", chapter: "Ch. 5–6 (Pointers, Arrays & Structures)", note: "Concise reference for pointer arithmetic." },
        { title: "Programming in ANSI C", author: "E. Balagurusamy", chapter: "Ch. 10–12 (Structures, Pointers & Dynamic Memory)", note: "Directly matches Indian university question banks." },
      ],
      youtube: [
        { title: "Pointers in C/C++ Complete Visual Course", channel: "mycodeschool / freeCodeCamp", searchQuery: "mycodeschool pointers in C visual explanation", durationHint: "3h playlist" },
        { title: "Dynamic Memory: malloc, calloc, realloc, free", channel: "Jenny's Lectures / Neso Academy", searchQuery: "Jenny's Lectures malloc calloc realloc free C", durationHint: "30 min" },
        { title: "Structures vs Unions in C", channel: "Neso Academy", searchQuery: "Neso Academy structures unions C programming", durationHint: "25 min" },
      ],
      links: [
        { title: "GeeksforGeeks — Pointers in C", url: "https://www.geeksforgeeks.org/c-pointers/", provider: "GeeksforGeeks", note: "Covers NULL, void, wild, and dangling pointers." },
        { title: "Learn-C.org Interactive Pointers Lab", url: "https://www.learn-c.org/en/Pointers", provider: "Learn-C", note: "Run pointer snippets right in the browser." },
        { title: "Python Tutor — C Memory Visualizer", url: "https://pythontutor.com/c.html", provider: "Python Tutor", note: "Draws stack & heap pointer arrows live!" },
      ],
      practiceSteps: [
        "Write swap(int *a, int *b) using pointers and verify why pass-by-value cannot swap caller variables.",
        "Allocate an array with malloc(n * sizeof(int)), check for NULL, use it, call free(ptr), and set ptr = NULL.",
        "Verify sizeof(struct) vs sizeof(union) with an int, char, and double field.",
      ],
      offlineCheatSheet: [
        { heading: "Pointer Operators", summary: "&x gives memory address of x; *p dereferences (reads/writes) the value stored at address p. arr[i] ≡ *(arr + i)." },
        { heading: "malloc vs calloc", summary: "malloc(bytes) allocates uninitialized (garbage) heap memory; calloc(n, size) allocates and zero-initializes every byte. Always free()!" },
        { heading: "struct vs union", summary: "struct allocates separate memory for every member (sum + padding); union shares one memory block sized to its largest member.", snippet: "int *arr = (int *)calloc(5, sizeof(int));\nif (arr) { arr[0] = 42; free(arr); arr = NULL; }" },
      ],
    },
  },

  // 10. DATABASE & SQL BASICS (NEW)
  {
    id: "db_sql_queries",
    subjectId: "db_sql",
    name: "SQL Queries & Joins",
    shortName: "SQL Queries",
    wikiQuery: "SQL",
    concepts: ["SELECT, WHERE & ORDER BY", "Aggregate Functions & GROUP BY", "WHERE vs HAVING", "INNER/LEFT/RIGHT/FULL JOIN", "DDL vs DML vs DCL", "Subqueries & Parameterized SQL"],
    resources: {
      books: [
        { title: "Learning SQL (3rd Ed.)", author: "Alan Beaulieu", chapter: "Ch. 3–8 (Filtering, Joins & Grouping)", note: "Friendly, hands-on SQL query guide." },
        { title: "SQL Practice Problems", author: "Sylvia Moestl Vasilik", chapter: "Introductory & Intermediate Problems", note: "57 real-world queries to build muscle memory." },
        { title: "Database System Concepts (7th Ed.)", author: "Silberschatz, Korth & Sudarshan", chapter: "Ch. 3 (Introduction to SQL)", note: "Standard B.Tech DBMS textbook." },
      ],
      youtube: [
        { title: "SQL Complete Course for Beginners", channel: "Apna College / freeCodeCamp", searchQuery: "Apna College SQL full course joins group by", durationHint: "3h video" },
        { title: "SQL Joins Explained Visually (Venn + Tables)", channel: "Gate Smashers / Alex The Analyst", searchQuery: "SQL inner left right full join explained visually", durationHint: "20 min" },
        { title: "WHERE vs HAVING & Execution Order", channel: "Kudvenkat / CodeWithHarry", searchQuery: "SQL execution order WHERE vs HAVING GROUP BY", durationHint: "18 min" },
      ],
      links: [
        { title: "SQLBolt — Interactive SQL Lessons", url: "https://sqlbolt.com/", provider: "SQLBolt", note: "Best free in-browser interactive SQL practice." },
        { title: "SQLite Tutorial", url: "https://www.sqlitetutorial.net/", provider: "SQLiteTutorial", note: "Matches Python sqlite3 projects directly." },
        { title: "W3Schools SQL Try-It Editor", url: "https://www.w3schools.com/sql/", provider: "W3Schools", note: "Instant sandbox for JOINs and aggregates." },
      ],
      practiceSteps: [
        "Memorize SQL logical execution order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.",
        "Practice a LEFT JOIN query to find students who have NOT attempted any quiz (WHERE attempts.id IS NULL).",
        "Always use parameterized placeholders (?, $1) in Python/JS SQL queries to stop SQL injection.",
      ],
      offlineCheatSheet: [
        { heading: "SQL Execution Order", summary: "1. FROM/JOIN → 2. WHERE (filters rows) → 3. GROUP BY → 4. HAVING (filters groups) → 5. SELECT → 6. ORDER BY → 7. LIMIT." },
        { heading: "JOIN Comparison", summary: "INNER JOIN = matching rows only. LEFT JOIN = all left rows + matched right (NULL if no match). CROSS JOIN = Cartesian product." },
        { heading: "DDL vs DML", summary: "DDL (schema): CREATE, ALTER, DROP, TRUNCATE. DML (rows): SELECT, INSERT, UPDATE, DELETE.", snippet: "SELECT dept, AVG(score) FROM students\nWHERE active = 1 GROUP BY dept HAVING AVG(score) >= 75;" },
      ],
    },
  },
  {
    id: "db_design_norm",
    subjectId: "db_sql",
    name: "ER Design, Keys & Normalization",
    shortName: "DB Design & Norm",
    wikiQuery: "Database_normalization",
    concepts: ["Primary, Foreign & Candidate Keys", "ER Diagrams & Cardinality", "1NF, 2NF & 3NF", "BCNF & Anomalies", "ACID Transactions", "Indexes & B-Trees"],
    resources: {
      books: [
        { title: "Database System Concepts (7th Ed.)", author: "Silberschatz, Korth & Sudarshan", chapter: "Ch. 6, 7, 17 (ER Model, Normalization & Transactions)", note: "Definitive DBMS textbook." },
        { title: "Fundamentals of Database Systems", author: "Ramez Elmasri & Shamkant Navathe", chapter: "Ch. 3 & 14 (ER Modeling & Functional Dependencies)", note: "Clear normalization step-by-step proofs." },
        { title: "Database Design for Mere Mortals", author: "Michael J. Hernandez", chapter: "Ch. 7–10 (Keys & Relationships)", note: "Super intuitive for beginners." },
      ],
      youtube: [
        { title: "DBMS Complete Playlist (Keys, Normalization, ACID)", channel: "Gate Smashers", searchQuery: "Gate Smashers DBMS normalization 1NF 2NF 3NF ACID", durationHint: "Playlist" },
        { title: "Normalization in 15 Minutes (1NF to 3NF)", channel: "Decomplexify / KnowledgeGate", searchQuery: "Database normalization 1NF 2NF 3NF explained simply", durationHint: "16 min" },
        { title: "ER Diagrams & Cardinality Made Easy", channel: "Lucidchart / Neso Academy", searchQuery: "ER diagram cardinality keys DBMS tutorial", durationHint: "20 min" },
      ],
      links: [
        { title: "GeeksforGeeks — DBMS Normalization & ACID", url: "https://www.geeksforgeeks.org/dbms/", provider: "GeeksforGeeks", note: "Concise normal form checklists and examples." },
        { title: "PostgreSQL Docs — Indexes & Transactions", url: "https://www.postgresql.org/docs/current/indexes.html", provider: "PostgreSQL", note: "How B-Tree indexes speed up SELECT queries." },
        { title: "dbdiagram.io Free ER Diagram Tool", url: "https://dbdiagram.io/", provider: "Holistics", note: "Sketch clean relational schemas from text." },
      ],
      practiceSteps: [
        "Design a 4-table Quizora schema (users, subjects, topics, attempts) with Primary & Foreign Keys.",
        "Spot Insertion, Update, and Deletion anomalies in an unnormalized spreadsheet table and split it to 3NF.",
        "Explain each letter of ACID using a bank transfer (Debit A, Credit B) scenario.",
      ],
      offlineCheatSheet: [
        { heading: "Normal Forms Mantra (1NF → 3NF)", summary: "1NF: Atomic values (no repeating groups). 2NF: No partial dependency on composite key. 3NF: No transitive dependency (non-key → non-key)." },
        { heading: "ACID Transaction Properties", summary: "Atomicity (all or nothing) • Consistency (valid state) • Isolation (concurrent safety) • Durability (committed data survives crash)." },
        { heading: "Key Hierarchy", summary: "Super Key (uniquely identifies row) ⊃ Candidate Key (minimal super key) ⊃ Primary Key (chosen, NOT NULL & UNIQUE)." },
      ],
    },
  },
];
