/*
  Interactive periodic table
  --------------------------
  Atomic masses are standard atomic weights where applicable. Values in square
  brackets are the mass number of the most stable known isotope for elements
  with no standard atomic weight. The colour swatches are study-friendly,
  illustrative sample colours, not laboratory identification standards.
*/
(() => {
  const raw = [
    [1,'H','Hydrogen','1.008','nonmetal',1,1,'Gas'], [2,'He','Helium','4.0026','noble-gas',18,1,'Gas'],
    [3,'Li','Lithium','6.94','alkali-metal',1,2,'Solid'], [4,'Be','Beryllium','9.0122','alkaline-earth-metal',2,2,'Solid'], [5,'B','Boron','10.81','metalloid',13,2,'Solid'], [6,'C','Carbon','12.011','nonmetal',14,2,'Solid'], [7,'N','Nitrogen','14.007','nonmetal',15,2,'Gas'], [8,'O','Oxygen','15.999','nonmetal',16,2,'Gas'], [9,'F','Fluorine','18.998','halogen',17,2,'Gas'], [10,'Ne','Neon','20.180','noble-gas',18,2,'Gas'],
    [11,'Na','Sodium','22.990','alkali-metal',1,3,'Solid'], [12,'Mg','Magnesium','24.305','alkaline-earth-metal',2,3,'Solid'], [13,'Al','Aluminium','26.982','post-transition-metal',13,3,'Solid'], [14,'Si','Silicon','28.085','metalloid',14,3,'Solid'], [15,'P','Phosphorus','30.974','nonmetal',15,3,'Solid'], [16,'S','Sulfur','32.06','nonmetal',16,3,'Solid'], [17,'Cl','Chlorine','35.45','halogen',17,3,'Gas'], [18,'Ar','Argon','39.948','noble-gas',18,3,'Gas'],
    [19,'K','Potassium','39.098','alkali-metal',1,4,'Solid'], [20,'Ca','Calcium','40.078','alkaline-earth-metal',2,4,'Solid'], [21,'Sc','Scandium','44.956','transition-metal',3,4,'Solid'], [22,'Ti','Titanium','47.867','transition-metal',4,4,'Solid'], [23,'V','Vanadium','50.942','transition-metal',5,4,'Solid'], [24,'Cr','Chromium','51.996','transition-metal',6,4,'Solid'], [25,'Mn','Manganese','54.938','transition-metal',7,4,'Solid'], [26,'Fe','Iron','55.845','transition-metal',8,4,'Solid'], [27,'Co','Cobalt','58.933','transition-metal',9,4,'Solid'], [28,'Ni','Nickel','58.693','transition-metal',10,4,'Solid'], [29,'Cu','Copper','63.546','transition-metal',11,4,'Solid'], [30,'Zn','Zinc','65.38','transition-metal',12,4,'Solid'], [31,'Ga','Gallium','69.723','post-transition-metal',13,4,'Solid'], [32,'Ge','Germanium','72.630','metalloid',14,4,'Solid'], [33,'As','Arsenic','74.922','metalloid',15,4,'Solid'], [34,'Se','Selenium','78.971','nonmetal',16,4,'Solid'], [35,'Br','Bromine','79.904','halogen',17,4,'Liquid'], [36,'Kr','Krypton','83.798','noble-gas',18,4,'Gas'],
    [37,'Rb','Rubidium','85.468','alkali-metal',1,5,'Solid'], [38,'Sr','Strontium','87.62','alkaline-earth-metal',2,5,'Solid'], [39,'Y','Yttrium','88.906','transition-metal',3,5,'Solid'], [40,'Zr','Zirconium','91.224','transition-metal',4,5,'Solid'], [41,'Nb','Niobium','92.906','transition-metal',5,5,'Solid'], [42,'Mo','Molybdenum','95.95','transition-metal',6,5,'Solid'], [43,'Tc','Technetium','[98]','transition-metal',7,5,'Solid'], [44,'Ru','Ruthenium','101.07','transition-metal',8,5,'Solid'], [45,'Rh','Rhodium','102.91','transition-metal',9,5,'Solid'], [46,'Pd','Palladium','106.42','transition-metal',10,5,'Solid'], [47,'Ag','Silver','107.87','transition-metal',11,5,'Solid'], [48,'Cd','Cadmium','112.41','transition-metal',12,5,'Solid'], [49,'In','Indium','114.82','post-transition-metal',13,5,'Solid'], [50,'Sn','Tin','118.71','post-transition-metal',14,5,'Solid'], [51,'Sb','Antimony','121.76','metalloid',15,5,'Solid'], [52,'Te','Tellurium','127.60','metalloid',16,5,'Solid'], [53,'I','Iodine','126.90','halogen',17,5,'Solid'], [54,'Xe','Xenon','131.29','noble-gas',18,5,'Gas'],
    [55,'Cs','Caesium','132.91','alkali-metal',1,6,'Solid'], [56,'Ba','Barium','137.33','alkaline-earth-metal',2,6,'Solid'], [57,'La','Lanthanum','138.91','lanthanide',3,6,'Solid'], [58,'Ce','Cerium','140.12','lanthanide',3,6,'Solid'], [59,'Pr','Praseodymium','140.91','lanthanide',3,6,'Solid'], [60,'Nd','Neodymium','144.24','lanthanide',3,6,'Solid'], [61,'Pm','Promethium','[145]','lanthanide',3,6,'Solid'], [62,'Sm','Samarium','150.36','lanthanide',3,6,'Solid'], [63,'Eu','Europium','151.96','lanthanide',3,6,'Solid'], [64,'Gd','Gadolinium','157.25','lanthanide',3,6,'Solid'], [65,'Tb','Terbium','158.93','lanthanide',3,6,'Solid'], [66,'Dy','Dysprosium','162.50','lanthanide',3,6,'Solid'], [67,'Ho','Holmium','164.93','lanthanide',3,6,'Solid'], [68,'Er','Erbium','167.26','lanthanide',3,6,'Solid'], [69,'Tm','Thulium','168.93','lanthanide',3,6,'Solid'], [70,'Yb','Ytterbium','173.05','lanthanide',3,6,'Solid'], [71,'Lu','Lutetium','174.97','lanthanide',3,6,'Solid'], [72,'Hf','Hafnium','178.49','transition-metal',4,6,'Solid'], [73,'Ta','Tantalum','180.95','transition-metal',5,6,'Solid'], [74,'W','Tungsten','183.84','transition-metal',6,6,'Solid'], [75,'Re','Rhenium','186.21','transition-metal',7,6,'Solid'], [76,'Os','Osmium','190.23','transition-metal',8,6,'Solid'], [77,'Ir','Iridium','192.22','transition-metal',9,6,'Solid'], [78,'Pt','Platinum','195.08','transition-metal',10,6,'Solid'], [79,'Au','Gold','196.97','transition-metal',11,6,'Solid'], [80,'Hg','Mercury','200.59','transition-metal',12,6,'Liquid'], [81,'Tl','Thallium','204.38','post-transition-metal',13,6,'Solid'], [82,'Pb','Lead','207.2','post-transition-metal',14,6,'Solid'], [83,'Bi','Bismuth','208.98','post-transition-metal',15,6,'Solid'], [84,'Po','Polonium','[209]','metalloid',16,6,'Solid'], [85,'At','Astatine','[210]','halogen',17,6,'Solid'], [86,'Rn','Radon','[222]','noble-gas',18,6,'Gas'],
    [87,'Fr','Francium','[223]','alkali-metal',1,7,'Solid'], [88,'Ra','Radium','[226]','alkaline-earth-metal',2,7,'Solid'], [89,'Ac','Actinium','[227]','actinide',3,7,'Solid'], [90,'Th','Thorium','232.04','actinide',3,7,'Solid'], [91,'Pa','Protactinium','231.04','actinide',3,7,'Solid'], [92,'U','Uranium','238.03','actinide',3,7,'Solid'], [93,'Np','Neptunium','[237]','actinide',3,7,'Solid'], [94,'Pu','Plutonium','[244]','actinide',3,7,'Solid'], [95,'Am','Americium','[243]','actinide',3,7,'Solid'], [96,'Cm','Curium','[247]','actinide',3,7,'Solid'], [97,'Bk','Berkelium','[247]','actinide',3,7,'Solid'], [98,'Cf','Californium','[251]','actinide',3,7,'Solid'], [99,'Es','Einsteinium','[252]','actinide',3,7,'Solid'], [100,'Fm','Fermium','[257]','actinide',3,7,'Solid'], [101,'Md','Mendelevium','[258]','actinide',3,7,'Solid'], [102,'No','Nobelium','[259]','actinide',3,7,'Solid'], [103,'Lr','Lawrencium','[266]','actinide',3,7,'Solid'], [104,'Rf','Rutherfordium','[267]','transition-metal',4,7,'Unknown (synthetic)'], [105,'Db','Dubnium','[268]','transition-metal',5,7,'Unknown (synthetic)'], [106,'Sg','Seaborgium','[269]','transition-metal',6,7,'Unknown (synthetic)'], [107,'Bh','Bohrium','[270]','transition-metal',7,7,'Unknown (synthetic)'], [108,'Hs','Hassium','[277]','transition-metal',8,7,'Unknown (synthetic)'], [109,'Mt','Meitnerium','[278]','transition-metal',9,7,'Unknown (synthetic)'], [110,'Ds','Darmstadtium','[281]','transition-metal',10,7,'Unknown (synthetic)'], [111,'Rg','Roentgenium','[282]','transition-metal',11,7,'Unknown (synthetic)'], [112,'Cn','Copernicium','[285]','transition-metal',12,7,'Unknown (synthetic)'], [113,'Nh','Nihonium','[286]','post-transition-metal',13,7,'Unknown (synthetic)'], [114,'Fl','Flerovium','[289]','post-transition-metal',14,7,'Unknown (synthetic)'], [115,'Mc','Moscovium','[290]','post-transition-metal',15,7,'Unknown (synthetic)'], [116,'Lv','Livermorium','[293]','post-transition-metal',16,7,'Unknown (synthetic)'], [117,'Ts','Tennessine','[294]','halogen',17,7,'Unknown (synthetic)'], [118,'Og','Oganesson','[294]','noble-gas',18,7,'Unknown (synthetic)']
  ];

  const labels = {
    'alkali-metal': 'Alkali metal',
    'alkaline-earth-metal': 'Alkaline earth metal',
    'transition-metal': 'Transition metal',
    'post-transition-metal': 'Post-transition metal',
    metalloid: 'Metalloid',
    nonmetal: 'Non-metal',
    halogen: 'Halogen',
    'noble-gas': 'Noble gas',
    lanthanide: 'Lanthanide',
    actinide: 'Actinide'
  };

  const colours = {
    'alkali-metal': ['#C7D0DA', 'silvery grey'],
    'alkaline-earth-metal': ['#DADFE6', 'pale silver'],
    'transition-metal': ['#B8C0C8', 'steel grey'],
    'post-transition-metal': ['#C9CCD0', 'soft metallic grey'],
    metalloid: ['#7F8B91', 'charcoal grey'],
    nonmetal: ['#BCCBAE', 'soft green-grey'],
    halogen: ['#C7D88B', 'yellow-green'],
    'noble-gas': ['#C8B7E8', 'lavender'],
    lanthanide: ['#E6BF97', 'warm bronze'],
    actinide: ['#D99B9B', 'muted rose']
  };

  const facts = {
    H: 'The lightest element and the most abundant element in the universe; it is a key part of water.',
    He: 'A very unreactive noble gas used in cryogenics and, because it is lighter than air, in balloons.',
    Li: 'The lightest metal; widely used in rechargeable lithium-ion batteries.',
    C: 'The backbone of organic chemistry and a central element in living systems.',
    N: 'Makes up about 78% of Earth’s atmosphere and is essential to proteins and DNA.',
    O: 'Supports respiration and combustion; molecular oxygen makes up about one-fifth of the atmosphere.',
    Na: 'A highly reactive alkali metal that reacts vigorously with water; sodium ions are vital in nerve signalling.',
    Mg: 'The central metal ion in chlorophyll, so it is fundamental to photosynthesis.',
    Al: 'Light, corrosion-resistant and widely used in packaging, transport and construction.',
    Si: 'A metalloid central to glass, ceramics and semiconductor technology.',
    P: 'Important in DNA, ATP and fertilisers; it occurs in several allotropes.',
    S: 'A yellow non-metal used in fertiliser and sulfuric-acid production.',
    Cl: 'A reactive halogen used in water disinfection; chloride is also an essential electrolyte.',
    K: 'An alkali metal and an essential plant nutrient; potassium ions are important in living cells.',
    Ca: 'The most abundant metal in the human body, important in bones, teeth and signalling.',
    Ti: 'Strong, low-density and corrosion-resistant; valued in aerospace and medical implants.',
    Cr: 'Used in stainless steel because chromium helps form a protective oxide layer.',
    Mn: 'Used in steelmaking and as an important trace element in biological enzymes.',
    Fe: 'The principal metal in steel and essential in haemoglobin for oxygen transport.',
    Co: 'Used in high-performance alloys, pigments and some battery chemistries.',
    Ni: 'Corrosion-resistant and important in alloys, plating and rechargeable batteries.',
    Cu: 'An excellent electrical conductor; copper is widely used in wires and plumbing.',
    Zn: 'Used to galvanise steel and protect it from corrosion; it is also a biological trace nutrient.',
    Ga: 'Has a melting point close to body temperature, so a small piece can melt in a warm hand.',
    Ge: 'A semiconductor used historically in early electronics and now in specialised optics.',
    As: 'A toxic metalloid with a long industrial history; its compounds require careful handling.',
    Se: 'A trace nutrient at low levels and used in some photovoltaic and photoelectric applications.',
    Br: 'The only non-metal that is liquid at room temperature; its vapour is reddish-brown.',
    Ag: 'The best electrical conductor of all elements and prized for reflective surfaces.',
    I: 'Needed for thyroid hormones; iodine solutions have long been used as antiseptics.',
    Sn: 'Used in coatings and alloys; tin-plated steel helps reduce corrosion in food cans.',
    Au: 'A very unreactive, malleable metal that resists tarnishing and conducts electricity.',
    Hg: 'The only metal that is liquid at room temperature; it is toxic and requires controlled handling.',
    Pb: 'Dense and soft; historical uses include batteries and shielding, but it is toxic.',
    W: 'Has the highest melting point of the pure metals and is used in hard, heat-resistant alloys.',
    Pt: 'A corrosion-resistant metal used in catalysts, jewellery and specialised laboratory equipment.',
    U: 'A dense radioactive actinide used as fuel in some nuclear reactors.',
    Rn: 'A radioactive noble gas that can accumulate indoors and presents a health risk at elevated levels.'
  };

  function genericFact(element) {
    const groupFacts = {
      'alkali-metal': 'An alkali metal with one outer electron; members of this group are generally reactive and form +1 ions.',
      'alkaline-earth-metal': 'An alkaline earth metal; members typically form +2 ions and are reactive, though less so than alkali metals.',
      'transition-metal': 'A transition metal; these elements commonly form coloured compounds and can show more than one oxidation state.',
      'post-transition-metal': 'A post-transition metal whose properties bridge the more reactive metals and the neighbouring metalloids.',
      metalloid: 'A metalloid with intermediate properties between metals and non-metals; several metalloids are valuable semiconductors.',
      nonmetal: 'A non-metal; non-metals are generally poor conductors and often form covalent bonds.',
      halogen: 'A halogen in Group 17; halogens are reactive non-metals that commonly form −1 ions.',
      'noble-gas': 'A noble gas in Group 18; its filled outer shell makes it notably unreactive under ordinary conditions.',
      lanthanide: 'A lanthanide, part of the rare-earth series; these elements often have specialised optical, magnetic or alloy uses.',
      actinide: 'An actinide; many actinides are radioactive and several are produced or used only in controlled research and nuclear settings.'
    };
    return groupFacts[element.category] || 'An element with distinctive physical and chemical properties determined by its atomic structure.';
  }

  function tablePosition(atomicNumber, group, period) {
    if (atomicNumber >= 57 && atomicNumber <= 71) return { col: atomicNumber - 54, row: 9 };
    if (atomicNumber >= 89 && atomicNumber <= 103) return { col: atomicNumber - 86, row: 10 };
    return { col: group, row: period };
  }

  window.periodicElements = raw.map(([number, symbol, name, mass, category, group, period, phase]) => {
    const [swatch, colourName] = colours[category];
    return {
      number, symbol, name, mass, category, categoryLabel: labels[category], group, period, phase,
      swatch, colourName,
      fact: facts[symbol] || genericFact({ category }),
      position: tablePosition(number, group, period),
      tags: [symbol, name, labels[category], `group ${group}`, `period ${period}`, phase, 'atomic mass', 'atomic weight', 'periodic table']
    };
  });
})();
