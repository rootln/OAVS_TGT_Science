/*
  OAVS TGT Science preparation map
  ---------------------------------
  This is a learning map based on the user's supplied syllabus brief and
  reference PDF. It intentionally does NOT represent a current OAVS notification.
*/
window.studySyllabus = [
  {
    id: "general-paper",
    label: "General paper",
    kicker: "Language · awareness · logic",
    icon: "✦",
    summary: "Build speed and accuracy through small daily drills. Keep these sections alive alongside Science instead of saving them for the final week.",
    topics: [
      {
        id: "english-language",
        title: "English Language",
        priority: "Daily 20-minute drill",
        bullets: [
          "Synonyms and antonyms.",
          "Spelling / detecting mis-spelt words.",
          "Idioms and phrases; one-word substitution.",
          "Sentence improvement and shuffling of sentence parts.",
          "Active / passive voice; direct / indirect narration."
        ],
        tags: ["english", "synonyms", "antonyms", "spelling", "mis-spelt", "idioms", "phrases", "one word substitution", "sentence improvement", "active passive", "voice", "direct indirect", "narration", "shuffling"]
      },
      {
        id: "odia-language",
        title: "Odia Language",
        priority: "Daily 20-minute drill",
        bullets: [
          "Spot the error and fill in the blanks.",
          "Synonyms, antonyms, spelling / detecting mis-spelt words.",
          "Idioms and phrases; one-word substitution.",
          "Sentence improvement, active / passive voice and narration.",
          "Shuffling of sentence parts."
        ],
        tags: ["odia", "odia language", "spot error", "fill blanks", "synonyms", "antonyms", "spelling", "idioms", "phrases", "one word substitution", "voice", "narration", "shuffling"]
      },
      {
        id: "current-affairs",
        title: "Current Affairs",
        priority: "15 minutes daily + weekly revision",
        bullets: [
          "Sports and awards.",
          "Politics, government programmes and major appointments.",
          "Finance and banking sector.",
          "International developments and important events."
        ],
        tags: ["current affairs", "sports", "awards", "politics", "finance", "banking", "international happenings", "current events"]
      },
      {
        id: "reasoning",
        title: "Reasoning",
        priority: "1 timed set every day",
        bullets: [
          "Series, ranks and direction.",
          "Arrangement, coding and decoding.",
          "Analogy, classification and odd pair.",
          "Syllogism and statement–conclusion."
        ],
        tags: ["reasoning", "series", "ranks", "direction", "arrangement", "coding", "decoding", "analogy", "classification", "odd pair", "syllogism", "statement conclusion"]
      },
      {
        id: "nonverbal-reasoning",
        title: "Non-Verbal Reasoning",
        priority: "Alternate-day practice",
        bullets: [
          "Figure formation, dice and triangles.",
          "Rule detection and images.",
          "Pattern completion and mirror images.",
          "Figure matrix and paper folding."
        ],
        tags: ["non verbal", "nonverbal reasoning", "figure formation", "dice", "triangle", "rule detection", "images", "pattern completion", "mirror images", "figure matrix", "paper folding"]
      }
    ]
  },
  {
    id: "chemistry",
    label: "Concerned subject — Chemistry",
    kicker: "Very high-yield NCERT spine",
    icon: "⚗",
    summary: "Start from the listed NCERT chapters; then use the bullet map to turn each topic into short notes, examples and questions.",
    topics: [
      {
        id: "periodic-classification",
        title: "Periodic Classification of Elements",
        priority: "Very important — Class XI NCERT",
        bullets: [
          "Periodic table structure, modern classification and electronic configuration.",
          "Periodic trends: atomic radius, ionisation enthalpy, electron gain enthalpy, electronegativity and valency.",
          "Position of elements and frequently tested exceptions."
        ],
        resources: ["Periodic Classification of Elements — NCERT Class XI"],
        tags: ["periodic classification", "periodic table", "elements", "periodicity", "electronic configuration", "atomic radius", "ionisation enthalpy", "electronegativity", "valency"]
      },
      {
        id: "chemical-substances",
        title: "Chemical Substances: Nature and Behaviour — Acids, Bases and Salts",
        priority: "Very important — Class XI + Class X bridge",
        bullets: [
          "Classical definitions of acids and bases; Brønsted–Lowry theory and Lewis concept.",
          "Relative strengths of acids and bases; logarithmic pH scale, pOH and pKw.",
          "Ionic equilibria in solution and action of indicators.",
          "Sources of acids and bases; classification of salts and pH of salts."
        ],
        resources: ["Chemical Equilibrium — NCERT Class XI", "Old NCERT Class XI Chemistry Part I — reference copy"],
        tags: ["chemical substances", "acids", "bases", "salts", "brønsted lowry", "bronsted lowry", "lewis", "pH", "pOH", "pKw", "ionic equilibrium", "indicators", "salt classification", "relative strength"]
      },
      {
        id: "chemical-reactions",
        title: "Chemical Reactions and Equations",
        priority: "Very important — Class X NCERT",
        bullets: [
          "Formulation and balancing of chemical equations.",
          "Types of reactions with examples: combination, decomposition, displacement, double displacement, oxidation and reduction.",
          "Observation-to-equation practice: precipitate, gas, colour and temperature change."
        ],
        resources: ["Chemical Reactions and Equations — NCERT Class X"],
        tags: ["chemical reactions", "equations", "formulation", "balancing", "combination", "decomposition", "displacement", "double displacement", "oxidation", "reduction"]
      },
      {
        id: "metals-nonmetals",
        title: "Metals and Non-Metals",
        priority: "Very important — Class X NCERT",
        bullets: [
          "Characteristics, physical and chemical properties, applications and exceptions.",
          "Occurrence in nature: minerals and ores; enrichment of ores and basic metallurgical operations.",
          "Corrosion, rusting of iron and prevention of corrosion."
        ],
        resources: ["Metals and Non-metals — NCERT Class X", "Metals and Non-Metals — Class VIII bridge reading"],
        tags: ["metals", "non metals", "properties", "applications", "ores", "minerals", "enrichment of ores", "metallurgy", "corrosion", "rusting", "prevention"]
      },
      {
        id: "carbon-compounds",
        title: "Carbon Compounds",
        priority: "Very important — Class X NCERT",
        bullets: [
          "Position of carbon in the periodic table; hybridisation, molecular shapes, structural formulae and models.",
          "Types of organic reactions; homologous series and functional groups.",
          "Isomerism and IUPAC nomenclature of organic compounds."
        ],
        resources: ["Carbon and Its Compounds — NCERT Class X"],
        tags: ["carbon compounds", "carbon", "periodic table", "hybridisation", "molecular shapes", "structural formula", "organic reactions", "homologous series", "functional groups", "isomerism", "iupac nomenclature"]
      },
      {
        id: "hydrocarbons",
        title: "Hydrocarbons",
        priority: "Very important — Class XI NCERT",
        bullets: [
          "Classification of hydrocarbons: alkanes, alkenes, alkynes and aromatic hydrocarbons.",
          "Formation of coal and petroleum; industrial sources.",
          "Preparation and properties of alkanes, with clear reaction examples."
        ],
        resources: ["Hydrocarbons — NCERT Class XI"],
        tags: ["hydrocarbons", "alkanes", "alkenes", "alkynes", "aromatic hydrocarbons", "coal", "petroleum", "industrial source", "preparation", "properties"]
      },
      {
        id: "alcohols-soaps",
        title: "Alcohols, Carboxylic Acids, Soaps and Detergents",
        priority: "Very important — Class XII + Class X NCERT",
        bullets: [
          "Preparation and properties of alcohols; qualitative analysis, including iodoform test and effects of alcohols on living beings.",
          "Carboxylic acids: preparation, properties and functional-group analysis.",
          "Soaps, detergents and biodegradable detergents; surfactant basics.",
          "Carbon fibres as a high-strength material: properties, applications and comparison with conventional fibres."
        ],
        resources: ["Alcohols, Phenols and Ethers — NCERT Class XII", "Carbon and Its Compounds — NCERT Class X"],
        tags: ["alcohols", "carboxylic acids", "iodoform test", "qualitative analysis", "functional group", "soaps", "detergents", "soaps and detergents", "biodegradable detergents", "carbon fibres", "carbon fibers", "ethanol"]
      },
      {
        id: "conservation-natural-resources",
        title: "Conservation of Natural Resources",
        priority: "Very important — environment + application questions",
        bullets: [
          "River-water pollution: sources, indicators, impacts and prevention.",
          "Ganga Action Plan: understand purpose, water-quality improvement context and limitations through a basic environmental lens.",
          "Need for sustainable management of natural resources.",
          "Non-conventional energy resources: solar, wind, biogas, tidal and geothermal; link each to pollution prevention and atmospheric conservation."
        ],
        resources: ["Class X Science — full current NCERT book"],
        tags: ["conservation natural resources", "river water pollution", "ganga action plan", "sustainable management", "non conventional energy", "solar", "wind", "biogas", "tidal", "geothermal", "pollution prevention", "atmospheric conservation"]
      },
      {
        id: "man-made-materials",
        title: "Man-Made Materials",
        priority: "Short-note friendly — revise through properties and uses",
        bullets: [
          "Ceramics, cement, porcelain and glass: composition-level basics, key properties and everyday applications.",
          "Carbon fibres: strength-to-weight advantage, uses and limitations.",
          "Polymers, fibres and plastics: classification, examples, advantages, environmental risks and disposal concerns.",
          "Soaps and detergents: hard-water behaviour, cleansing action and biodegradable options."
        ],
        resources: ["Carbon and Its Compounds — NCERT Class X", "Alcohols, Phenols and Ethers — NCERT Class XII"],
        tags: ["man made material", "man made materials", "ceramics", "cement", "porcelain", "glass", "carbon fibres", "carbon fibers", "soaps", "detergents", "soaps and detergents", "polymers", "fibers", "fibres", "plastics"]
      }
    ]
  },
  {
    id: "biology",
    label: "Concerned subject — Biology",
    kicker: "Class X NCERT core",
    icon: "✿",
    summary: "Prioritise processes, diagrams, comparisons and the exact vocabulary needed to teach each concept clearly.",
    topics: [
      {
        id: "life-processes",
        title: "Life Processes",
        priority: "Very important — Class X NCERT",
        bullets: [
          "What are life processes and why organisms need nutrition.",
          "Modes of nutrition in animals; photosynthesis and its conditions.",
          "Steps of holozoic nutrition; aerobic and anaerobic respiration.",
          "Transportation in human beings, plants and animals.",
          "Excretion in animals including human beings; excretion in plants."
        ],
        resources: ["Life Processes — NCERT Class X"],
        tags: ["life processes", "nutrition", "modes of nutrition", "photosynthesis", "holozoic nutrition", "aerobic respiration", "anaerobic respiration", "transportation human beings", "transportation in human beings", "transportation plants", "transportation in plants", "transportation animals", "transportation in animals", "excretion", "excretion animals", "excretion in animals", "excretion plants", "excretion in plants"]
      },
      {
        id: "control-coordination",
        title: "Control and Co-ordination",
        priority: "Important — Class X NCERT",
        bullets: [
          "Animal nervous system and basic unit of the nervous system.",
          "Reflex action and human brain.",
          "Co-ordination in plants; geotropism (positive and negative).",
          "Hormones in animals; endocrine and exocrine glands."
        ],
        resources: ["Control and Coordination — NCERT Class X"],
        tags: ["control coordination", "nervous system", "basic unit nervous system", "neuron", "reflex action", "human brain", "plant coordination", "geotropism", "positive geotropism", "negative geotropism", "hormones", "endocrine", "exocrine glands"]
      },
      {
        id: "reproduction",
        title: "Reproduction",
        priority: "Important — Class X NCERT",
        bullets: [
          "Importance of variation.",
          "Modes of reproduction in single organisms.",
          "Sexual reproduction in plants and animals; reproduction in human beings.",
          "What happens when the egg is not fertilised; modes of avoiding pregnancy / family planning."
        ],
        resources: ["How Do Organisms Reproduce? — NCERT Class X"],
        tags: ["reproduction", "variation", "single organisms", "asexual", "sexual reproduction", "plants", "animals", "human reproduction", "egg not fertilised", "fertilisation", "pregnancy", "family planning"]
      },
      {
        id: "heredity-evolution",
        title: "Heredity and Evolution",
        priority: "Important — Class X NCERT",
        bullets: [
          "What is heredity; Mendel’s laws of inheritance and sex determination.",
          "Evolution and classification; acquired and inherited traits.",
          "Homologous and analogous organs; fossils and human evolution."
        ],
        resources: ["Heredity and Evolution — NCERT Class X"],
        tags: ["heredity", "mendel", "mendals law", "inheritance", "sex determination", "evolution", "classification", "acquired traits", "inherited traits", "homologous", "analogous", "fossils", "human evolution"]
      },
      {
        id: "human-eye",
        title: "The Human Eye and the Colourful World",
        priority: "Short, scoring revision unit",
        bullets: [
          "Structure of the eye and image formation.",
          "Defects of vision and their correction."
        ],
        resources: ["The Human Eye and the Colourful World — NCERT Class X"],
        tags: ["human eye", "eye", "structure eye", "defects of eye", "correction", "myopia", "hypermetropia", "presbyopia"]
      },
      {
        id: "cell",
        title: "The Fundamental Unit of Life",
        priority: "Foundation refresh",
        bullets: [
          "What living organisms are made of.",
          "Structure and organisation of the cell; key plant-versus-animal cell comparisons."
        ],
        resources: ["NCERT textbooks — Classes I to XII"],
        tags: ["fundamental unit of life", "cell", "living organisms", "cell structure", "cell organisation", "plant cell", "animal cell"]
      },
      {
        id: "tissues",
        title: "Tissues",
        priority: "Foundation refresh",
        bullets: [
          "Definition and purpose of tissues.",
          "Types of plant tissues and animal tissues; structure-to-function comparisons."
        ],
        resources: ["NCERT textbooks — Classes I to XII"],
        tags: ["tissues", "define tissue", "plant tissues", "animal tissues", "meristematic", "permanent tissue"]
      },
      {
        id: "diversity-living-organisms",
        title: "Diversity of Living Organisms",
        priority: "Foundation refresh",
        bullets: [
          "Basis of classification; classification and evolution.",
          "Hierarchy of classification groups; Plantae and Animalia.",
          "Rules and purpose of nomenclature."
        ],
        resources: ["NCERT textbooks — Classes I to XII"],
        tags: ["diversity", "living organisms", "classification", "evolution", "hierarchy", "plantae", "animalia", "nomenclature"]
      },
      {
        id: "why-fall-ill",
        title: "Why Do We Fall Ill?",
        priority: "Concept + prevention questions",
        bullets: [
          "Health and its failure; diseases and their causes.",
          "Infectious and non-infectious diseases.",
          "Prevention of diseases and immunisation."
        ],
        resources: ["NCERT textbooks — Classes I to XII"],
        tags: ["why do we fall ill", "health", "diseases", "infectious", "non infectious", "prevention", "immunisation", "communization"]
      }
    ]
  },
  {
    id: "environment-food",
    label: "Environment & Food Resources",
    kicker: "Science in daily life",
    icon: "◌",
    summary: "Study these as linked systems: air, water, soil, living organisms and how our choices alter each one.",
    topics: [
      {
        id: "our-environment",
        title: "Natural Resources and Our Environment",
        priority: "Very important — learn as linked causes and effects",
        bullets: [
          "Atmosphere and its role in climate control; wind and rain.",
          "Air pollution: global warming, greenhouse effect, acid rain, particulate pollutants, smog and photochemical smog.",
          "Ozone: formation, breakdown, ozone-hole causes, polar vortex and effects of depletion on living organisms.",
          "Water pollution: oxygen demand, chemical oxygen demand, drinking-water standards and basic water treatment.",
          "Soil pollution: waste recycling, collection, disposal and strategies to control environmental pollution."
        ],
        resources: ["Class X Science — full current NCERT book"],
        tags: ["natural resources", "our environment", "atmosphere", "climate control", "wind", "rain", "air pollution", "global warming", "greenhouse effect", "acid rain", "particulate pollutants", "smog", "photochemical smog", "ozone", "ozone hole", "polar vortex", "water pollution", "oxygen demand", "bod", "chemical oxygen demand", "cod", "drinking water", "soil pollution", "waste recycling", "waste disposal"]
      },
      {
        id: "biogeochemical-cycles",
        title: "Biogeochemical Cycles",
        priority: "Diagram-based revision",
        bullets: [
          "Water cycle, nitrogen cycle, carbon cycle and oxygen cycle.",
          "Breath of life: air and air pollution.",
          "Water as a resource and water pollution.",
          "Greenhouse effect and the ozone layer: protection, depletion causes and daily-life impacts."
        ],
        resources: ["Class X Science — full current NCERT book"],
        tags: ["biogeochemical cycles", "water cycle", "nitrogen cycle", "carbon cycle", "oxygen cycle", "air", "air pollution", "water", "water pollution", "greenhouse effect", "ozone layer", "ozone depletion"]
      },
      {
        id: "food-resources",
        title: "Improvement in Food Resources",
        priority: "Short-notes + application examples",
        bullets: [
          "Improvement in crop yield and its major approaches.",
          "Animal husbandry basics.",
          "Need for intercropping and the core idea behind cross-breeding."
        ],
        resources: ["NCERT textbooks — Classes I to XII"],
        tags: ["improvement in food resources", "crop yield", "animal husbandry", "intercropping", "cross breeding", "agriculture"]
      }
    ]
  },
  {
    id: "teaching-methodology",
    label: "Teaching Methodology",
    kicker: "Teach science, not just recall it",
    icon: "✣",
    summary: "Keep a separate pedagogy notebook. For every method, know definition, steps, classroom use, merits and limitations.",
    topics: [
      {
        id: "nature-scope-science",
        title: "Nature and Scope of Science",
        priority: "Core theory",
        bullets: [
          "Brief introduction to Oriental and Western sciences.",
          "Nature and scope of science.",
          "Substantive and syntactic structure of science."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["nature of science", "scope of science", "oriental science", "western science", "substantive structure", "syntactic structure"]
      },
      {
        id: "aims-values-science",
        title: "Aims, Values and Objectives of Teaching Science",
        priority: "Core theory",
        bullets: [
          "Aims of teaching science and values of teaching science.",
          "Importance of objectives of teaching science.",
          "Bloom’s Taxonomy: educational objectives, limitations, instructional objectives and specifications."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["aims teaching science", "values teaching science", "objectives teaching science", "bloom taxonomy", "instructional objectives", "specifications", "educational objectives"]
      },
      {
        id: "approaches-methods",
        title: "Approaches and Methods of Teaching Science",
        priority: "Very important — compare method-by-method",
        bullets: [
          "Inductive and deductive approaches.",
          "Lecture method; lecture-cum-demonstration method; heuristic method.",
          "Project method; experimental method; laboratory method."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["approaches methods teaching science", "inductive", "deductive", "lecture method", "demonstration method", "heuristic method", "project method", "experimental method", "laboratory method"]
      },
      {
        id: "planning-instruction",
        title: "Planning for Effective Instruction",
        priority: "Practice writing at least one of each",
        bullets: [
          "Year plan, unit plan and lesson plan.",
          "Herbartian and Bloom’s approaches; criteria for lesson-plan evaluation.",
          "Self-evaluation and peer evaluation; learning experiences: characteristics, classification, sources and relevance.",
          "Teaching-learning material and resources; use of computers."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["planning effective instruction", "year plan", "unit plan", "lesson plan", "herbartian", "bloom approach", "lesson plan evaluation", "self evaluation", "peer evaluation", "learning experiences", "teaching learning material", "computers"]
      },
      {
        id: "science-laboratories",
        title: "Science Laboratories",
        priority: "Practical teaching lens",
        bullets: [
          "Science laboratory planning, procurement, care and maintenance.",
          "Safety, first aid and development of improvised apparatus."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["science laboratory", "laboratory planning", "procurement", "care maintenance", "safety", "first aid", "improvised apparatus"]
      },
      {
        id: "science-curriculum",
        title: "Science Curriculum",
        priority: "Theory + short answers",
        bullets: [
          "Principles of curriculum construction and defects in the existing school-science curriculum.",
          "Correlation of science with other school subjects.",
          "Qualities of a good science textbook."
        ],
        resources: ["CBSE Academic — curriculum & sample papers"],
        tags: ["science curriculum", "curriculum construction", "defects curriculum", "correlation science", "science textbook", "qualities good textbook"]
      },
      {
        id: "science-teacher",
        title: "Science Teacher",
        priority: "Straightforward scoring area",
        bullets: [
          "Qualifications, qualities, roles and responsibilities of a good science teacher."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["science teacher", "qualifications", "qualities", "roles", "responsibilities"]
      },
      {
        id: "nonformal-science",
        title: "Non-Formal Science Education",
        priority: "Application examples matter",
        bullets: [
          "Science club, eco-club and science fairs: objectives, levels of organisation and importance.",
          "Role of NGOs and Government in popularising science education."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["non formal science education", "science club", "eco club", "science fairs", "ngos", "government", "popularising science"]
      },
      {
        id: "evaluation",
        title: "Evaluation",
        priority: "Very important — know sequence and tools",
        bullets: [
          "Concept and process of measurement and evaluation.",
          "Continuous and Comprehensive Evaluation (CCE).",
          "Tools of evaluation; Scholastic Achievement Test (SAT): preparation, analysis and interpretation."
        ],
        resources: ["DIKSHA courses for teachers"],
        tags: ["evaluation", "measurement", "continuous comprehensive evaluation", "cce", "tools evaluation", "scholastic achievement test", "sat", "analysis", "interpretation"]
      }
    ]
  }
];
