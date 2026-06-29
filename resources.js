/*
  Resource catalogue
  ------------------
  This shelf intentionally keeps primary / issuer sources first. A few user-provided
  mirrors are retained only where they provide an older NCERT edition or a specific
  chapter PDF; these are visibly marked as reference material.
*/
window.studyResources = [
  {
    title: "OAVS official website & notices",
    description: "The first place to check for OAVS recruitment updates, notices and official announcements.",
    url: "https://oav.edu.in/",
    category: "Official updates",
    type: "Official portal",
    icon: "⌂",
    status: "Check first",
    tags: ["oav", "oavs", "recruitment", "notice", "vacancy", "official", "tgt science"]
  },
  {
    title: "OAVS notifications page",
    description: "A direct official noticeboard. Use it to confirm current recruitment-linked documents, dates and eligibility.",
    url: "https://oav.edu.in/notifications.php?GROUP_CODE=OAVS",
    category: "Official updates",
    type: "Official noticeboard",
    icon: "▤",
    status: "Check first",
    tags: ["oav", "oavs", "notice", "notification", "recruitment", "official", "tgt science", "syllabus"]
  },
  {
    title: "OAVS TGT Science syllabus — study reference",
    description: "The user-provided TGT Science syllabus PDF. Use it to structure revision, but confirm the active recruitment-specific syllabus from OAVS before treating it as final.",
    url: "https://www.adda247.com/jobs/wp-content/uploads/sites/13/2022/01/25133616/230309062854_TGT_Science.pdf",
    category: "Syllabus map",
    type: "Third-party reference PDF",
    icon: "§",
    status: "Verify current",
    tags: ["oavs", "tgt", "science", "syllabus", "2026", "english", "odia", "reasoning", "chemistry", "life processes", "teaching methodology"]
  },
  {
    title: "NCERT textbooks — Classes I to XII",
    description: "The official NCERT textbook catalogue. Use it whenever a direct chapter link changes or you want the current edition.",
    url: "https://ncert.nic.in/textbook.php",
    category: "Foundation",
    type: "Official eBooks",
    icon: "▰",
    status: "Start here",
    tags: ["ncert", "books", "textbook", "class 10", "class 11", "class 12", "science", "chemistry", "biology", "pedagogy"]
  },
  {
    title: "Periodic Classification of Elements — NCERT Class XI",
    description: "Class XI Chemistry Part I, Chapter 4. Prioritise trends, periodicity, electronic configuration and common exceptions.",
    url: "https://ncert.nic.in/textbook.php?kech1=4-6",
    category: "TGT Science — Chemistry",
    type: "Official NCERT chapter",
    icon: "⚗",
    status: "Very important",
    tags: ["chemistry", "periodic classification", "periodic table", "elements", "periodicity", "electronic configuration", "class 11", "ncert"]
  },
  {
    title: "Chemical Equilibrium — NCERT Class XI",
    description: "Class XI Chemistry Part I, Chapter 6. Focus on ionic equilibrium, acid-base concepts, pH, pOH, pKw and indicators.",
    url: "https://ncert.nic.in/textbook.php?kech1=6-6",
    category: "TGT Science — Chemistry",
    type: "Official NCERT chapter",
    icon: "⚗",
    status: "Very important",
    tags: ["chemistry", "chemical substances", "equilibrium", "acid", "base", "salt", "brønsted lowry", "lewis acid", "pH", "pOH", "pkw", "ionic equilibrium", "indicators", "class 11", "ncert"]
  },
  {
    title: "Old NCERT Class XI Chemistry Part I — reference copy",
    description: "A user-provided older-edition Chemistry Part I PDF. Useful for cross-checking legacy wording; prefer the current NCERT edition for core reading.",
    url: "https://www.drishtiias.com/images/pdf/NCERT-Class-11-Chemistry-Part-1.pdf",
    category: "TGT Science — Chemistry",
    type: "Reference PDF mirror",
    icon: "◫",
    status: "Reference only",
    tags: ["old ncert", "class 11 chemistry", "periodic classification", "chemical equilibrium", "acid", "base", "salt"]
  },
  {
    title: "Chemical Reactions and Equations — NCERT Class X",
    description: "Class X Science, Chapter 1. Cover formulation, balancing and types of reactions with examples.",
    url: "https://ncert.nic.in/textbook.php?jesc1=1-13",
    category: "TGT Science — Chemistry",
    type: "Official NCERT chapter",
    icon: "↔",
    status: "Very important",
    tags: ["chemical reactions", "chemical equations", "balancing", "combination", "decomposition", "displacement", "double displacement", "oxidation", "reduction", "class 10", "ncert"]
  },
  {
    title: "Old NCERT Class X Science — reference copy",
    description: "A user-provided older-edition Class X Science PDF. Helpful for legacy chapter coverage; use current NCERT for the authoritative edition.",
    url: "https://www.drishtiias.com/images/pdf/NCERT-Class-10-Science.pdf",
    category: "TGT Science — Chemistry",
    type: "Reference PDF mirror",
    icon: "◫",
    status: "Reference only",
    tags: ["old ncert", "class 10 science", "chemical reactions", "carbon compounds", "life processes", "natural resources"]
  },
  {
    title: "Metals and Non-metals — NCERT Class X",
    description: "Official Class X Science coverage of properties, reactions, reactivity series, ores, extraction, corrosion and prevention.",
    url: "https://ncert.nic.in/textbook/pdf/jesc103.pdf",
    category: "TGT Science — Chemistry",
    type: "Official NCERT PDF",
    icon: "Fe",
    status: "Very important",
    tags: ["metals", "non metals", "metallurgy", "ore", "mineral", "enrichment", "extraction", "corrosion", "rusting", "prevention", "reactivity series", "class 10", "ncert"]
  },
  {
    title: "Metals and Non-Metals — Class VIII bridge reading",
    description: "A user-provided Class VIII PDF for a quick property-and-application refresher. Supplement it with the official Class X chapter above.",
    url: "https://www.ssgopalganj.in/online/Class%20VIII/Sc/ch4.pdf",
    category: "TGT Science — Chemistry",
    type: "Reference PDF",
    icon: "Fe",
    status: "Supplement",
    tags: ["metals", "non metals", "class 8", "properties", "applications", "bridge reading"]
  },
  {
    title: "Carbon and Its Compounds — NCERT Class X",
    description: "Class X Science, Chapter 4. Cover carbon’s position, covalent bonding, functional groups, homologous series, reactions, isomerism and nomenclature.",
    url: "https://ncert.nic.in/textbook.php?jesc1=4-13",
    category: "TGT Science — Chemistry",
    type: "Official NCERT chapter",
    icon: "C",
    status: "Very important",
    tags: ["carbon compounds", "carbon", "hybridisation", "covalent bond", "functional group", "homologous series", "isomerism", "iupac nomenclature", "organic chemistry", "class 10", "ncert"]
  },
  {
    title: "Hydrocarbons — NCERT Class XI",
    description: "NCERT Unit 9. Study classification, coal and petroleum, industrial sources, and the preparation and properties of alkanes.",
    url: "https://ncert.nic.in/textbook/pdf/kech203.pdf",
    category: "TGT Science — Chemistry",
    type: "Official NCERT PDF",
    icon: "CH₄",
    status: "Very important",
    tags: ["hydrocarbons", "alkanes", "alkenes", "alkynes", "aromatic", "coal", "petroleum", "industrial source", "preparation", "properties", "class 11", "ncert"]
  },
  {
    title: "Alcohols, Phenols and Ethers — NCERT Class XII",
    description: "NCERT Unit 7. Use this for alcohol preparation and properties, functional-group analysis, qualitative testing and related organic concepts.",
    url: "https://ncert.nic.in/textbook/pdf/lech202.pdf",
    category: "TGT Science — Chemistry",
    type: "Official NCERT PDF",
    icon: "OH",
    status: "Very important",
    tags: ["alcohols", "phenols", "ethers", "iodoform test", "qualitative analysis", "carboxylic acids", "functional group", "organic chemistry", "class 12", "ncert"]
  },
  {
    title: "Life Processes — NCERT Class X",
    description: "Class X Science, Chapter 5. A direct base for nutrition, photosynthesis, respiration, transport and excretion.",
    url: "https://ncert.nic.in/textbook.php?jesc1=5-13",
    category: "TGT Science — Biology",
    type: "Official NCERT chapter",
    icon: "✿",
    status: "Very important",
    tags: ["life processes", "nutrition", "photosynthesis", "holozoic nutrition", "aerobic respiration", "anaerobic respiration", "transportation", "human beings", "plants", "animals", "excretion", "class 10", "ncert"]
  },
  {
    title: "Control and Coordination — NCERT Class X",
    description: "Use for nervous system, neuron, reflex action, human brain, plant tropisms, hormones and endocrine glands.",
    url: "https://ncert.nic.in/textbook.php?jesc1=6-13",
    category: "TGT Science — Biology",
    type: "Official NCERT chapter",
    icon: "⌁",
    status: "Important",
    tags: ["control coordination", "nervous system", "neuron", "reflex action", "human brain", "geotropism", "hormones", "endocrine", "exocrine", "plants", "class 10", "ncert"]
  },
  {
    title: "How Do Organisms Reproduce? — NCERT Class X",
    description: "Use for asexual and sexual reproduction, human reproduction, fertilisation, variation and family-planning concepts.",
    url: "https://ncert.nic.in/textbook.php?jesc1=7-13",
    category: "TGT Science — Biology",
    type: "Official NCERT chapter",
    icon: "◎",
    status: "Important",
    tags: ["reproduction", "variation", "asexual reproduction", "sexual reproduction", "plants", "animals", "human beings", "fertilisation", "family planning", "class 10", "ncert"]
  },
  {
    title: "Heredity and Evolution — NCERT Class X",
    description: "Use for Mendelian inheritance, sex determination, evolution, traits, homologous / analogous organs, fossils and human evolution.",
    url: "https://ncert.nic.in/textbook.php?jesc1=8-13",
    category: "TGT Science — Biology",
    type: "Official NCERT chapter",
    icon: "↟",
    status: "Important",
    tags: ["heredity", "mendel", "sex determination", "evolution", "classification", "acquired traits", "inherited traits", "homologous organs", "analogous organs", "fossils", "human evolution", "class 10", "ncert"]
  },
  {
    title: "The Human Eye and the Colourful World — NCERT Class X",
    description: "Use this for the structure of the eye, common defects and their correction.",
    url: "https://ncert.nic.in/textbook.php?jesc1=9-13",
    category: "TGT Science — Biology",
    type: "Official NCERT chapter",
    icon: "◉",
    status: "Important",
    tags: ["human eye", "eye structure", "myopia", "hypermetropia", "presbyopia", "defects", "correction", "class 10", "ncert"]
  },
  {
    title: "Class X Science — full current NCERT book",
    description: "A single official book link covering Chemical Reactions, Carbon Compounds, Life Processes, Control and Coordination, Reproduction, Heredity, Eye and Environment.",
    url: "https://ncert.nic.in/textbook/pdf/jesc1ps.pdf",
    category: "Foundation",
    type: "Official NCERT PDF",
    icon: "▣",
    status: "Core book",
    tags: ["class 10 science", "chemical reactions", "metals", "carbon", "life processes", "control coordination", "reproduction", "heredity", "human eye", "environment", "conservation natural resources", "man made materials", "soaps and detergents", "biogeochemical cycles", "ncert"]
  },
  {
    title: "ePathshala by NCERT",
    description: "Official digital learning platform with textbooks and supplementary educational resources across web and mobile.",
    url: "https://ciet.ncert.gov.in/initiative/epathshala",
    category: "Foundation",
    type: "Official platform",
    icon: "▱",
    status: "Official",
    tags: ["ncert", "epathshala", "ebooks", "learning", "videos", "teacher", "science"]
  },
  {
    title: "Odisha e-Textbooks — OSEPA",
    description: "Official Odisha school e-textbooks. Particularly useful for state-context language and school-level foundations.",
    url: "https://osepa.odisha.gov.in/?p=content&page=10",
    category: "Odisha resources",
    type: "Official eBooks",
    icon: "ଓ",
    status: "Official",
    tags: ["odisha", "osepa", "odia", "textbooks", "school", "state", "language"]
  },
  {
    title: "DIKSHA courses for teachers",
    description: "Official teacher-learning platform with structured courses and practical professional-development content.",
    url: "https://diksha.gov.in/help/courses/overview/",
    category: "Teaching methodology",
    type: "Official platform",
    icon: "✣",
    status: "Teacher toolkit",
    tags: ["diksha", "teacher", "pedagogy", "courses", "professional development", "teaching methodology", "lesson plan", "evaluation"]
  },
  {
    title: "CBSE Academic — curriculum & sample papers",
    description: "Official curriculum, sample papers and marking schemes. Use for subject depth and for thinking like a school-science teacher.",
    url: "https://cbseacademic.nic.in/",
    category: "Practice",
    type: "Official portal",
    icon: "□",
    status: "Practice",
    tags: ["cbse", "sample paper", "curriculum", "question papers", "teaching", "science", "practice"]
  },
  {
    title: "Press Information Bureau — daily current affairs",
    description: "Official Government of India releases. Use as a reliable base for schemes, awards, policy updates and international visits.",
    url: "https://pib.gov.in/",
    category: "General paper",
    type: "Official portal",
    icon: "◌",
    status: "Daily read",
    tags: ["current affairs", "sports", "awards", "politics", "finance", "banking", "international", "government schemes", "pib"]
  },
  {
    title: "RBI — banking & finance updates",
    description: "Official Reserve Bank sources for banking vocabulary, policy terms, financial-awareness basics and current notifications.",
    url: "https://www.rbi.org.in/",
    category: "General paper",
    type: "Official portal",
    icon: "₹",
    status: "Weekly read",
    tags: ["current affairs", "finance", "banking", "rbi", "economy", "monetary policy"]
  }
];

/* Display references ------------------------------------------------------
   These fields intentionally make every source readable before it is opened:
   book = book/platform name, chapter = exact chapter or coverage, sourceLabel = context.
*/
(() => {
  const details = {
    "OAVS official website & notices": { book: "Official OAVS portal", chapter: "Recruitment notices, announcements and main website", sourceLabel: "Official update" },
    "OAVS notifications page": { book: "Official OAVS noticeboard", chapter: "Recruitment-linked notices, eligibility and downloads", sourceLabel: "Official update" },
    "OAVS TGT Science syllabus — study reference": { book: "OAVS TGT Science preparation syllabus", chapter: "Full syllabus PDF — verify active version with OAVS", sourceLabel: "Preparation reference" },
    "NCERT textbooks — Classes I to XII": { book: "NCERT textbook catalogue", chapter: "Classes I–XII — use to locate the current edition", sourceLabel: "Official library" },
    "Periodic Classification of Elements — NCERT Class XI": { book: "NCERT Chemistry Part I · Class XI", chapter: "Chapter 4 — Classification of Elements and Periodicity in Properties", sourceLabel: "Primary reading" },
    "Chemical Equilibrium — NCERT Class XI": { book: "NCERT Chemistry Part I · Class XI", chapter: "Chapter 6 — Chemical Equilibrium", sourceLabel: "Primary reading" },
    "Old NCERT Class XI Chemistry Part I — reference copy": { book: "Old NCERT Chemistry Part I · Class XI", chapter: "Legacy edition — periodic classification and equilibrium cross-reference", sourceLabel: "Reference only" },
    "Chemical Reactions and Equations — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter 1 — Chemical Reactions and Equations", sourceLabel: "Primary reading" },
    "Old NCERT Class X Science — reference copy": { book: "Old NCERT Science · Class X", chapter: "Legacy edition — reactions, carbon compounds, life processes and natural resources", sourceLabel: "Reference only" },
    "Metals and Non-metals — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter 3 — Metals and Non-metals", sourceLabel: "Primary reading" },
    "Metals and Non-Metals — Class VIII bridge reading": { book: "NCERT Science · Class VIII (reference PDF)", chapter: "Chapter 4 — Metals and Non-metals", sourceLabel: "Supplementary reading" },
    "Carbon and Its Compounds — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter 4 — Carbon and Its Compounds", sourceLabel: "Primary reading" },
    "Hydrocarbons — NCERT Class XI": { book: "NCERT Chemistry · Class XI", chapter: "Unit — Hydrocarbons", sourceLabel: "Primary reading" },
    "Alcohols, Phenols and Ethers — NCERT Class XII": { book: "NCERT Chemistry · Class XII", chapter: "Unit — Alcohols, Phenols and Ethers", sourceLabel: "Primary reading" },
    "Life Processes — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter 5 — Life Processes", sourceLabel: "Primary reading" },
    "Control and Coordination — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter — Control and Coordination", sourceLabel: "Primary reading" },
    "How Do Organisms Reproduce? — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter — How Do Organisms Reproduce?", sourceLabel: "Primary reading" },
    "Heredity and Evolution — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter — Heredity and Evolution", sourceLabel: "Primary reading" },
    "The Human Eye and the Colourful World — NCERT Class X": { book: "NCERT Science · Class X", chapter: "Chapter — The Human Eye and the Colourful World", sourceLabel: "Primary reading" },
    "Class X Science — full current NCERT book": { book: "NCERT Science · Class X", chapter: "Complete current textbook — use alongside the direct chapter links", sourceLabel: "Full textbook" },
    "ePathshala by NCERT": { book: "NCERT ePathshala", chapter: "Digital library for textbooks, audio/video and learning resources", sourceLabel: "Official library" },
    "Odisha e-Textbooks — OSEPA": { book: "OSEPA e-Textbooks", chapter: "Odisha school textbooks and state-context learning resources", sourceLabel: "Official library" },
    "DIKSHA courses for teachers": { book: "DIKSHA teacher-learning platform", chapter: "Courses for lesson planning, pedagogy, assessment and professional learning", sourceLabel: "Teacher toolkit" },
    "CBSE Academic — curriculum & sample papers": { book: "CBSE Academic", chapter: "Curriculum, sample papers and marking schemes", sourceLabel: "Practice resource" },
    "Press Information Bureau — daily current affairs": { book: "Press Information Bureau", chapter: "Government releases, schemes, awards and policy updates", sourceLabel: "Current affairs" },
    "RBI — banking & finance updates": { book: "Reserve Bank of India", chapter: "Banking terminology, policy and financial-awareness updates", sourceLabel: "Current affairs" }
  };

  window.studyResources = window.studyResources.map((resource) => ({
    ...resource,
    book: details[resource.title]?.book || resource.title,
    chapter: details[resource.title]?.chapter || resource.description,
    sourceLabel: details[resource.title]?.sourceLabel || resource.type
  }));
})();
