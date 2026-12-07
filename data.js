/* Nova catalogue. Each question: p = pack, c = category label, q = prompt,
   a = [display name, % of players expected to give it, "alias|alias"].
   Percentages are authored estimates; the live game blends them with real
   answer counts collected from play. */
window.PACKS = [
  {id:"all",       name:"Mixed",            blurb:"Everything in the catalogue"},
  {id:"geography", name:"Geography",        blurb:"Countries, capitals, rivers, seas"},
  {id:"science",   name:"Science & Nature", blurb:"Elements, space, bodies, beasts"},
  {id:"history",   name:"History",          blurb:"Empires, rulers, vanished states"},
  {id:"words",     name:"Words & Language", blurb:"Alphabets, tongues, odd spellings"},
  {id:"food",      name:"Food & Drink",     blurb:"Cheese, pasta, spice, cocktails"},
  {id:"culture",   name:"Culture",          blurb:"Music, stage, sport, games"},
  {id:"tech",      name:"Games & Code",     blurb:"Engines, consoles, languages"},
  {id:"everyday",  name:"Everyday",         blurb:"Cars, currencies, odds and ends"}
];
window.BANK = [
{p:"geography",c:"Geography",q:"Name a country in South America.",a:[
["Brazil",23],["Argentina",19],["Chile",10],["Colombia",9],["Peru",8],["Venezuela",6],["Ecuador",5],["Bolivia",5],["Uruguay",4],["Paraguay",3],["Guyana",1.2],["Suriname",0.8],["French Guiana",0.35,"guyane"]]},

{p:"geography",c:"Geography",q:"Name a landlocked country.",a:[
["Switzerland",16],["Austria",10],["Nepal",9],["Mongolia",8],["Bolivia",6],["Afghanistan",5],["Hungary",4],["Kazakhstan",4],["Czechia",3.5,"czech republic"],["Paraguay",3.5],["Ethiopia",2.4],["Zimbabwe",3],["Zambia",2.5],["Laos",2.5],["Bhutan",2],["Chad",2],["Mali",2],["Niger",2],["Uganda",2],["Belarus",2],["Rwanda",1.8],["Slovakia",1.8],["Uzbekistan",1.8],["Luxembourg",1.5],["Botswana",1.5],["Serbia",1.5],["Armenia",1.5],["Burundi",1.3],["Burkina Faso",1.3],["Liechtenstein",1.2],["Turkmenistan",1.2],["Kyrgyzstan",1.2],["Tajikistan",1.1],["Lesotho",1.2],["Malawi",1.2],["Azerbaijan",1.2],["Andorra",1],["Moldova",1],["Vatican City",1,"vatican"],["South Sudan",1.1],["Central African Republic",1,"car"],["San Marino",0.9],["North Macedonia",0.9,"macedonia"],["Eswatini",0.8,"swaziland"],["Kosovo",0.6],["Nagorno-Karabakh",0.1]]},

{p:"geography",c:"Geography",q:"Name a capital city in Africa.",a:[
["Cairo",19],["Nairobi",12],["Accra",6],["Cape Town",6],["Addis Ababa",5],["Abuja",5],["Pretoria",5],["Rabat",4],["Tunis",4],["Algiers",4],["Tripoli",3],["Khartoum",3],["Kampala",3],["Kinshasa",3],["Dakar",3],["Harare",2.5],["Bamako",2],["Ouagadougou",2],["Luanda",2],["Lusaka",2],["Mogadishu",1.8],["Niamey",1.5],["Yaounde",1.5],["Gaborone",1.5],["Windhoek",1.5],["Maputo",1.5],["Dodoma",1.5],["Brazzaville",1.5],["N'Djamena",1.2,"ndjamena"],["Libreville",1.2],["Lilongwe",1.2],["Antananarivo",1.2],["Djibouti",1],["Monrovia",1],["Freetown",1],["Juba",1],["Conakry",0.9],["Asmara",0.8],["Lome",0.8],["Maseru",0.8],["Yamoussoukro",0.8],["Port Louis",0.8],["Mbabane",0.7],["Bangui",0.7],["Nouakchott",0.7],["Porto-Novo",0.6],["Banjul",0.6],["Bissau",0.5],["Malabo",0.5],["Victoria",0.5],["Moroni",0.4],["Praia",0.4],["Sao Tome",0.4]]},

{p:"geography",c:"Geography",q:"Name an island country.",a:[
["Japan",15],["New Zealand",8],["Iceland",8],["Madagascar",8],["Cuba",8],["Philippines",7],["Indonesia",7],["Ireland",6],["Sri Lanka",5],["United Kingdom",5,"uk|britain|great britain"],["Malta",4],["Cyprus",4],["Jamaica",4],["Fiji",3],["Bahamas",3],["Maldives",3],["Singapore",3],["Taiwan",2.5],["Haiti",2],["Dominican Republic",2],["Mauritius",2],["Seychelles",2],["Papua New Guinea",2],["Trinidad and Tobago",1.5],["Barbados",1.5],["Bahrain",1.2],["Samoa",1.2],["Cape Verde",1,"cabo verde"],["Solomon Islands",1],["Vanuatu",1],["Tonga",1],["Comoros",0.8],["Timor-Leste",0.8,"east timor"],["Kiribati",0.8],["Tuvalu",0.8],["Nauru",0.8],["Saint Lucia",0.8],["Palau",0.7],["Grenada",0.7],["Marshall Islands",0.7],["Antigua and Barbuda",0.7],["Micronesia",0.6],["Dominica",0.6],["Saint Kitts and Nevis",0.6],["Sao Tome and Principe",0.5],["Saint Vincent and the Grenadines",0.5]]},

{p:"geography",c:"Geography",q:"Name a country whose name starts with the letter M.",a:[
["Mexico",24],["Morocco",12],["Malaysia",8],["Mongolia",7],["Monaco",5],["Madagascar",5],["Myanmar",4.5],["Mali",4],["Malta",3.5],["Mozambique",3],["Malawi",2.5],["Mauritius",1.8],["Maldives",1.6],["Moldova",1.5],["Montenegro",1.4],["Mauritania",1.2],["Marshall Islands",0.5],["Micronesia",0.4]]},

{p:"science",c:"Chemistry",q:"Name an element on the periodic table.",a:[
["Hydrogen",15],["Oxygen",14],["Carbon",10],["Helium",8],["Gold",6],["Iron",5],["Nitrogen",4.5],["Sodium",3],["Calcium",2.5],["Uranium",2.5],["Lead",2],["Silver",2],["Neon",1.8],["Copper",1.8],["Aluminium",1.7,"aluminum"],["Lithium",1.6],["Zinc",1.5],["Mercury",1.5],["Potassium",1.4],["Sulfur",1.4,"sulphur"],["Magnesium",1.3],["Phosphorus",1.3],["Chlorine",1.2],["Silicon",1.2],["Fluorine",1.2],["Titanium",1.1],["Iodine",1.1],["Plutonium",1],["Nickel",1],["Argon",0.9],["Arsenic",0.9],["Boron",0.9],["Krypton",0.8],["Platinum",0.8],["Chromium",0.8],["Tungsten",0.7],["Beryllium",0.7],["Xenon",0.7],["Bromine",0.7],["Cobalt",0.6],["Radon",0.6],["Manganese",0.5],["Barium",0.5],["Radium",0.5],["Gallium",0.45],["Cadmium",0.4],["Bismuth",0.4],["Vanadium",0.4],["Strontium",0.4],["Polonium",0.4],["Selenium",0.35],["Germanium",0.35],["Antimony",0.3],["Rubidium",0.3],["Caesium",0.3,"cesium"],["Thorium",0.3],["Palladium",0.3],["Rhodium",0.3],["Iridium",0.25],["Zirconium",0.25],["Osmium",0.2],["Scandium",0.2],["Indium",0.2],["Thallium",0.2],["Francium",0.2],["Neodymium",0.2],["Molybdenum",0.18],["Niobium",0.15],["Yttrium",0.15],["Ruthenium",0.15],["Tellurium",0.15],["Lanthanum",0.15],["Neptunium",0.15],["Tantalum",0.12],["Cerium",0.12],["Europium",0.12],["Americium",0.12],["Technetium",0.1],["Hafnium",0.1],["Samarium",0.1],["Gadolinium",0.1],["Actinium",0.1],["Curium",0.1],["Rhenium",0.08],["Terbium",0.08],["Erbium",0.08],["Promethium",0.08],["Californium",0.08],["Ytterbium",0.07],["Dysprosium",0.07],["Praseodymium",0.06],["Holmium",0.06],["Protactinium",0.06],["Lutetium",0.05],["Berkelium",0.05],["Einsteinium",0.05],["Thulium",0.04],["Fermium",0.04],["Mendelevium",0.04],["Nobelium",0.03],["Lawrencium",0.03],["Oganesson",0.03],["Rutherfordium",0.03],["Copernicium",0.02],["Dubnium",0.02],["Seaborgium",0.02],["Bohrium",0.02],["Hassium",0.02],["Meitnerium",0.02],["Tennessine",0.02],["Darmstadtium",0.015],["Roentgenium",0.015],["Nihonium",0.015],["Flerovium",0.015],["Moscovium",0.015],["Livermorium",0.015]]},

{p:"science",c:"Astronomy",q:"Name a constellation.",a:[
["Orion",20],["Ursa Major",12,"big dipper|great bear"],["Cassiopeia",7],["Leo",6],["Scorpius",6,"scorpio"],["Taurus",5],["Gemini",5],["Aries",4],["Virgo",4],["Sagittarius",4],["Aquarius",4],["Pisces",4],["Ursa Minor",4,"little dipper"],["Cygnus",3],["Draco",3],["Libra",3],["Cancer",3],["Capricornus",3,"capricorn"],["Andromeda",3],["Crux",2.5,"southern cross"],["Pegasus",2.5],["Lyra",2],["Perseus",2],["Centaurus",2],["Canis Major",2],["Hercules",1.5],["Ophiuchus",1.5],["Aquila",1.5],["Hydra",1.2],["Bootes",1.2],["Canis Minor",1],["Cepheus",1],["Auriga",1],["Carina",1],["Cetus",0.8],["Serpens",0.8],["Corona Borealis",0.8],["Eridanus",0.7],["Phoenix",0.6],["Vela",0.6],["Triangulum",0.6],["Puppis",0.5],["Camelopardalis",0.5],["Lepus",0.5],["Dorado",0.5],["Coma Berenices",0.5],["Corvus",0.4],["Lynx",0.4],["Monoceros",0.4],["Delphinus",0.4],["Canes Venatici",0.4],["Tucana",0.4],["Pavo",0.4],["Grus",0.4],["Ara",0.35],["Fornax",0.3],["Sculptor",0.3],["Lupus",0.3],["Musca",0.3],["Octans",0.3],["Columba",0.3],["Lacerta",0.3],["Sagitta",0.3],["Vulpecula",0.3],["Telescopium",0.3],["Leo Minor",0.3],["Chamaeleon",0.25],["Triangulum Australe",0.25],["Piscis Austrinus",0.25],["Microscopium",0.25],["Crater",0.2],["Scutum",0.2],["Sextans",0.2],["Antlia",0.2],["Pyxis",0.2],["Norma",0.2],["Circinus",0.2],["Volans",0.2],["Apus",0.2],["Horologium",0.2],["Reticulum",0.2],["Indus",0.2],["Mensa",0.2],["Pictor",0.2],["Hydrus",0.2],["Equuleus",0.2],["Corona Australis",0.2],["Caelum",0.15]]},

{p:"science",c:"Astronomy",q:"Name a moon in our solar system.",a:[
["The Moon",19,"luna"],["Europa",12],["Titan",11],["Io",8],["Ganymede",8],["Callisto",5],["Phobos",5],["Enceladus",5],["Deimos",4],["Triton",3],["Charon",3],["Mimas",2],["Iapetus",1.5],["Rhea",1.2],["Miranda",1.2],["Dione",1],["Tethys",1],["Titania",1],["Oberon",0.9],["Ariel",0.8],["Umbriel",0.7],["Hyperion",0.6],["Phoebe",0.5],["Amalthea",0.4],["Nereid",0.4],["Proteus",0.35],["Prometheus",0.3],["Pandora",0.3],["Pan",0.3],["Puck",0.25],["Nix",0.25],["Atlas",0.25],["Himalia",0.2],["Janus",0.2],["Epimetheus",0.2],["Hydra",0.2],["Thebe",0.15],["Sycorax",0.15],["Caliban",0.15],["Kerberos",0.15],["Styx",0.15],["Metis",0.12],["Telesto",0.1],["Calypso",0.1],["Helene",0.1],["Larissa",0.1],["Galatea",0.1],["Naiad",0.1],["Adrastea",0.1],["Leda",0.1],["Elara",0.1],["Dactyl",0.1],["Despina",0.08],["Thalassa",0.08],["Pasiphae",0.08],["Carme",0.08]]},

{p:"science",c:"Astronomy",q:"Name a planet or dwarf planet of the Sun.",a:[
["Mars",18],["Jupiter",15],["Saturn",13],["Earth",10],["Pluto",10],["Venus",9],["Mercury",8],["Uranus",8],["Neptune",7],["Ceres",2],["Eris",1.5],["Haumea",0.8],["Makemake",0.8],["Sedna",0.4],["Quaoar",0.3],["Gonggong",0.2],["Orcus",0.2],["Salacia",0.1]]},

{p:"science",c:"Anatomy",q:"Name a bone in the human body.",a:[
["Femur",18],["Tibia",10],["Skull",10],["Humerus",9],["Rib",8],["Clavicle",6,"collarbone"],["Fibula",5],["Radius",5],["Ulna",5],["Sternum",4],["Scapula",4],["Pelvis",3],["Patella",3],["Mandible",3,"jawbone"],["Vertebra",2.5],["Coccyx",1.5,"tailbone"],["Stapes",1.5],["Phalanx",1.5],["Metacarpal",1.5],["Incus",1.2],["Malleus",1.2],["Sacrum",1.2],["Metatarsal",1.2],["Carpal",1],["Hyoid",1],["Maxilla",1],["Calcaneus",0.8],["Tarsal",0.8],["Zygomatic",0.8],["Occipital",0.8],["Parietal",0.8],["Frontal",0.8],["Ilium",0.7],["Temporal",0.7],["Talus",0.6],["Sphenoid",0.6],["Nasal",0.6],["Ischium",0.5],["Pubis",0.5],["Ethmoid",0.5],["Scaphoid",0.5],["Navicular",0.4],["Cuboid",0.3],["Cuneiform",0.3],["Lunate",0.3],["Trapezium",0.3],["Lacrimal",0.3],["Palatine",0.3],["Pisiform",0.25],["Vomer",0.25],["Triquetrum",0.2],["Trapezoid",0.2],["Capitate",0.2],["Hamate",0.2]]},

{p:"science",c:"Zoology",q:"Name a flightless bird.",a:[
["Penguin",27],["Ostrich",22],["Emu",13],["Kiwi",9],["Cassowary",6],["Dodo",5],["Rhea",3],["Kakapo",1.5],["Moa",1],["Elephant bird",0.8],["Great auk",0.7],["Flightless cormorant",0.6],["Takahe",0.5],["Terror bird",0.4,"phorusrhacos"],["Weka",0.3],["Kagu",0.2],["Guam rail",0.2],["Inaccessible Island rail",0.15]]},

{p:"science",c:"Zoology",q:"Name a breed of dog.",a:[
["Labrador",18,"labrador retriever|lab"],["German Shepherd",15],["Golden Retriever",13],["Poodle",8],["Bulldog",7],["Beagle",6],["Husky",6,"siberian husky"],["Dachshund",5,"sausage dog"],["Rottweiler",5],["Chihuahua",5],["Boxer",4],["Pug",4],["Corgi",4],["Doberman",3],["Great Dane",3],["Border Collie",3],["Dalmatian",3],["Shih Tzu",2.5],["Pomeranian",2.5],["Mastiff",2],["Saint Bernard",2],["Shiba Inu",2],["Greyhound",2],["Jack Russell",2],["Yorkshire Terrier",2,"yorkie"],["Akita",1.5],["Basset Hound",1.5],["Cocker Spaniel",1.5],["Malamute",1.2],["Bloodhound",1.2],["Bull Terrier",1.2],["Maltese",1.2],["Newfoundland",1.2],["Samoyed",1],["Chow Chow",1],["Shar Pei",1],["Whippet",1],["Bichon Frise",1],["Scottish Terrier",1],["West Highland Terrier",1,"westie"],["Belgian Malinois",0.9],["Springer Spaniel",1],["Cane Corso",0.8],["Airedale Terrier",0.8],["Weimaraner",0.8],["Rhodesian Ridgeback",0.8],["Havanese",0.8],["Pointer",0.8],["Afghan Hound",0.7],["Vizsla",0.7],["Setter",0.7],["Papillon",0.6],["Basenji",0.5],["Cairn Terrier",0.5],["Borzoi",0.5],["Tibetan Mastiff",0.5],["Saluki",0.4],["Great Pyrenees",0.4],["Komondor",0.3],["Leonberger",0.3],["Anatolian Shepherd",0.3],["Boerboel",0.25],["Puli",0.25],["Xoloitzcuintli",0.25,"xolo"],["Catahoula",0.2],["Briard",0.2],["Beauceron",0.2],["Kuvasz",0.2],["Lagotto Romagnolo",0.2],["Azawakh",0.15],["Clumber Spaniel",0.15],["Jindo",0.15],["Harrier",0.15],["Skye Terrier",0.12],["Otterhound",0.12],["Plott Hound",0.12],["Mudi",0.1],["Lundehund",0.1],["Sealyham Terrier",0.1],["Dandie Dinmont",0.1],["Sussex Spaniel",0.1],["Thai Ridgeback",0.1],["Bergamasco",0.08],["Pumi",0.08],["Kai Ken",0.08]]},

{p:"words",c:"Language",q:"Name a letter of the Greek alphabet.",a:[
["Alpha",18],["Beta",15],["Omega",12],["Delta",9],["Pi",8],["Gamma",7],["Sigma",6],["Theta",5],["Lambda",4],["Epsilon",3],["Zeta",3],["Phi",3],["Mu",3],["Omicron",3],["Tau",2],["Kappa",2],["Chi",1.5],["Psi",1.5],["Rho",1.5],["Eta",1.5],["Iota",1.5],["Nu",1.2],["Xi",1.2],["Upsilon",1]]},

{p:"words",c:"Language",q:"Name an English word with no A, E, I, O or U in it.",a:[
["Why",14],["Shy",12],["Rhythm",11],["Myth",10],["Dry",9],["Sky",9],["Fly",8],["My",7],["Try",7],["Spy",6],["Cry",6],["Crypt",5],["Lynx",4],["Gym",4],["Hymn",3.5],["Sly",3],["Wry",2.5],["Nymph",2.5],["Glyph",2],["Sync",2],["Tryst",1.5],["Lymph",1.5],["Psych",1.2],["Crypts",1],["Syzygy",0.9],["Spry",0.9],["Pygmy",0.8],["Shyly",0.7],["Slyly",0.6],["Flyby",0.5],["Tsktsk",0.4],["Cwm",0.3],["Crwth",0.2],["Grrl",0.15],["Phpht",0.1]]},

{p:"history",c:"History",q:"Name a Roman emperor.",a:[
["Augustus",20],["Nero",18],["Caligula",12],["Marcus Aurelius",10],["Claudius",7],["Hadrian",5],["Constantine",5],["Trajan",4],["Tiberius",4],["Commodus",3],["Vespasian",2.5],["Titus",2],["Diocletian",2],["Domitian",1.5],["Septimius Severus",1.2],["Caracalla",1.2],["Nerva",1],["Antoninus Pius",1],["Aurelian",0.9],["Elagabalus",0.8,"heliogabalus"],["Justinian",0.8],["Theodosius",0.7],["Galba",0.6],["Romulus Augustulus",0.6],["Otho",0.5],["Vitellius",0.5],["Valerian",0.5],["Honorius",0.4],["Geta",0.3],["Gallienus",0.3],["Maximinus Thrax",0.25],["Macrinus",0.2],["Philip the Arab",0.2],["Decius",0.2],["Probus",0.2],["Didius Julianus",0.15],["Carus",0.15],["Pupienus",0.12],["Balbinus",0.1],["Numerian",0.1]]},

{p:"history",c:"History",q:"Name a country that no longer exists.",a:[
["Soviet Union",22,"ussr|russia soviet"],["Yugoslavia",20],["Czechoslovakia",15],["East Germany",8,"gdr"],["Ottoman Empire",6],["Prussia",5],["Persia",3],["Austria-Hungary",3],["Rhodesia",2.5],["Siam",2],["Zaire",2],["Burma",2],["Holy Roman Empire",2],["Byzantium",1.5,"byzantine empire"],["Ceylon",1.5],["Tibet",1.5],["South Vietnam",1.5],["Carthage",1.2],["Babylonia",1],["Gaul",1],["Republic of Texas",0.8],["Abyssinia",0.8],["Assyria",0.8],["Sumer",0.8],["Bohemia",0.8],["Serbia and Montenegro",0.8],["Tanganyika",0.6],["Biafra",0.6],["Sikkim",0.5],["Gran Colombia",0.5],["Zanzibar",0.5],["Two Sicilies",0.4],["Upper Volta",0.4],["Transvaal",0.4],["Orange Free State",0.35],["Etruria",0.3],["Dahomey",0.3],["Savoy",0.3],["Granada",0.3],["South West Africa",0.3],["Manchukuo",0.25],["Nyasaland",0.25],["Bechuanaland",0.25],["Basutoland",0.2],["Yemen Arab Republic",0.2],["Hejaz",0.15],["Bophuthatswana",0.15],["Tannu Tuva",0.1],["Neutral Moresnet",0.08]]},

{p:"history",c:"History",q:"Name someone who has walked on the Moon.",a:[
["Neil Armstrong",42],["Buzz Aldrin",28],["Alan Shepard",7],["Pete Conrad",4],["Eugene Cernan",3.5],["John Young",3],["Alan Bean",3],["Edgar Mitchell",2.5],["David Scott",2.5],["James Irwin",2],["Charles Duke",1.5],["Harrison Schmitt",1.5]]},

{p:"food",c:"Food",q:"Name a cheese.",a:[
["Cheddar",20],["Mozzarella",15],["Brie",10],["Parmesan",9],["Gouda",8],["Feta",6],["Swiss",5],["Camembert",4],["Blue cheese",4],["Gorgonzola",3],["Provolone",2.5],["Ricotta",2.5],["Halloumi",2],["Burrata",1.6],["Manchego",1.5],["Roquefort",1.5],["Gruyere",1.5],["Mascarpone",1.5],["Monterey Jack",1.4],["Edam",1.3],["Emmental",1.2],["Stilton",1.2],["Paneer",1.2],["Pecorino",1],["Havarti",0.9],["Queso fresco",0.9],["Asiago",0.8],["Colby",0.8],["Munster",0.7],["Raclette",0.7],["Jarlsberg",0.6],["Cotija",0.6],["Comte",0.5],["Limburger",0.5],["Wensleydale",0.5],["Fontina",0.5],["Taleggio",0.4],["Cheshire",0.4],["Red Leicester",0.4],["Grana Padano",0.4],["Oaxaca",0.4],["Quark",0.4],["Reblochon",0.3],["Labneh",0.3],["Caerphilly",0.25],["Morbier",0.25],["Epoisses",0.2],["Tilsit",0.2],["Appenzeller",0.2],["Beaufort",0.2],["Mimolette",0.2],["Casu marzu",0.2],["Cambozola",0.15],["Vacherin",0.15],["Tete de Moine",0.15],["Pule",0.1]]},

{p:"food",c:"Food",q:"Name a pasta shape.",a:[
["Spaghetti",25],["Penne",15],["Fusilli",8],["Macaroni",7],["Lasagna",7,"lasagne"],["Fettuccine",5],["Farfalle",5,"bow tie"],["Ravioli",5],["Rigatoni",4],["Linguine",4],["Tagliatelle",3],["Tortellini",3],["Gnocchi",2.5],["Rotini",2.5],["Orzo",2],["Cannelloni",1.5],["Vermicelli",1.5],["Bucatini",1.5],["Pappardelle",1.2],["Ziti",1.2],["Orecchiette",1],["Conchiglie",0.8,"shells"],["Cavatappi",0.8],["Capellini",0.6,"angel hair"],["Ditalini",0.5],["Gemelli",0.4],["Campanelle",0.4],["Paccheri",0.3],["Trofie",0.3],["Casarecce",0.3],["Radiatori",0.3],["Mafaldine",0.25],["Strozzapreti",0.25],["Garganelli",0.2],["Pici",0.2],["Fregola",0.2],["Anelli",0.2],["Lumaconi",0.2],["Trenette",0.2],["Busiate",0.15],["Calamarata",0.15],["Pizzoccheri",0.15],["Corzetti",0.1],["Rocchetti",0.1],["Testaroli",0.1],["Sagne",0.08]]},

{p:"culture",c:"Music",q:"Name an instrument found in a symphony orchestra.",a:[
["Violin",20],["Flute",10],["Cello",9],["Trumpet",8],["Piano",8],["Clarinet",7],["Viola",5],["Oboe",5],["Trombone",5],["Timpani",5,"kettledrum"],["Harp",4],["French horn",4],["Double bass",4],["Bassoon",3],["Tuba",3],["Cymbals",2],["Piccolo",2],["Xylophone",1.5],["Snare drum",1.5],["Bass drum",1.5],["Triangle",1.5],["Saxophone",1.2],["Glockenspiel",1],["Tambourine",1],["Organ",1],["Bass clarinet",0.9],["English horn",0.8,"cor anglais"],["Contrabassoon",0.7],["Vibraphone",0.6],["Celesta",0.6],["Marimba",0.6],["Tubular bells",0.5],["Harpsichord",0.5],["Castanets",0.5],["Euphonium",0.4],["Tam-tam",0.4],["Woodblock",0.3],["Sleigh bells",0.2],["Anvil",0.2],["Wagner tuba",0.2],["Crotales",0.15],["Ondes Martenot",0.1],["Flexatone",0.08]]},

{p:"culture",c:"Theatre",q:"Name a play by Shakespeare.",a:[
["Hamlet",21],["Romeo and Juliet",20],["Macbeth",15],["Othello",8],["A Midsummer Night's Dream",7],["King Lear",7],["Julius Caesar",5],["The Tempest",5],["Twelfth Night",3],["Much Ado About Nothing",3],["The Merchant of Venice",3],["The Taming of the Shrew",2.5],["As You Like It",2],["Richard III",2],["Henry V",2],["Antony and Cleopatra",1.5],["Titus Andronicus",1.2],["The Comedy of Errors",1.2],["Henry IV",1.2],["Coriolanus",1],["Measure for Measure",1],["Richard II",1],["The Winter's Tale",0.9],["Love's Labour's Lost",0.9],["Cymbeline",0.8],["All's Well That Ends Well",0.8],["The Two Gentlemen of Verona",0.8],["The Merry Wives of Windsor",0.8],["Henry VI",0.8],["Troilus and Cressida",0.7],["Pericles",0.6],["King John",0.6],["Timon of Athens",0.6],["Henry VIII",0.5],["The Two Noble Kinsmen",0.3],["Edward III",0.15]]},

{p:"culture",c:"Games",q:"Name a board game.",a:[
["Monopoly",25],["Chess",18],["Scrabble",12],["Checkers",8,"draughts"],["Risk",6],["Catan",6,"settlers of catan"],["Clue",5,"cluedo"],["Battleship",4],["Backgammon",4],["Go",3],["Sorry",3],["Connect Four",3],["Ticket to Ride",2.5],["Candy Land",2.5],["Pandemic",2],["Mahjong",1.5],["Othello",1.5],["Trouble",1.5],["Operation",1.5],["Guess Who",1.5],["Carcassonne",1.5],["Snakes and Ladders",1.5,"chutes and ladders"],["Stratego",1.2],["Mancala",1],["Ludo",1],["Wingspan",0.8],["Axis and Allies",0.8],["Gloomhaven",0.6],["Shogi",0.6],["Terraforming Mars",0.6],["Azul",0.5],["Diplomacy",0.5],["Twilight Imperium",0.5],["Blokus",0.4],["Agricola",0.4],["Dominion",0.4],["Root",0.4],["Scythe",0.4],["Xiangqi",0.4],["Hive",0.3],["Puerto Rico",0.3],["Senet",0.2],["Nine Men's Morris",0.2],["Pachisi",0.15]]},

{p:"tech",c:"Code",q:"Name a programming language.",a:[
["Python",20],["Java",15],["JavaScript",14],["C++",10],["C#",8,"c sharp"],["C",7],["TypeScript",4],["Ruby",4],["PHP",4],["Swift",3],["Go",3,"golang"],["Rust",3],["Kotlin",2.5],["SQL",2.5],["Lua",1.5],["R",1.5],["MATLAB",1.5],["Perl",1.5],["Haskell",1.5],["Assembly",1.5],["Fortran",1.5],["COBOL",1.5],["BASIC",1.5],["Pascal",1.2],["Bash",1.2],["Scala",1.2],["Objective-C",1],["Dart",1],["Lisp",1],["Visual Basic",1],["Elixir",0.8],["Julia",0.7],["Clojure",0.6],["Erlang",0.6],["PowerShell",0.6],["GDScript",0.6],["Prolog",0.6],["F#",0.5],["Scheme",0.5],["Ada",0.5],["Zig",0.5],["Awk",0.4],["Groovy",0.4],["Delphi",0.4],["OCaml",0.4],["Smalltalk",0.4],["Solidity",0.4],["Brainfuck",0.4],["Nim",0.3],["Racket",0.3],["Tcl",0.3],["Verilog",0.3],["VHDL",0.3],["ML",0.3],["GLSL",0.25],["Forth",0.25],["APL",0.25],["Crystal",0.2],["ALGOL",0.2],["HLSL",0.2],["Mojo",0.2],["Rexx",0.15],["Eiffel",0.15],["Odin",0.15],["LOLCODE",0.15],["Simula",0.12],["PL/I",0.1],["Modula-2",0.1],["Befunge",0.1],["Whitespace",0.1],["Factor",0.08],["Pony",0.08],["Io",0.08],["Hare",0.08],["Malbolge",0.08],["Piet",0.06],["Sather",0.05]]},

{p:"science",c:"Measures",q:"Name a unit of measurement.",a:[
["Metre",15,"meter"],["Kilogram",10],["Mile",8],["Second",8],["Inch",7],["Foot",7],["Pound",6],["Litre",6,"liter"],["Gram",5],["Gallon",5],["Kilometre",5,"kilometer"],["Yard",4],["Ounce",4],["Celsius",3],["Fahrenheit",3],["Volt",2.5],["Watt",2.5],["Kelvin",2.5],["Calorie",2],["Joule",2],["Newton",2],["Ampere",2],["Byte",2],["Bit",2],["Light-year",2],["Knot",1.5],["Mole",1.5],["Pascal",1.5],["Hertz",1.5],["Ohm",1.5],["Acre",1.5],["PSI",1.5],["Radian",1.2],["Stone",1.2],["Hectare",1.2],["Atmosphere",1.2],["Astronomical unit",1.2],["Candela",1],["Tesla",1],["Furlong",1],["Carat",1],["Parsec",1],["BTU",1],["Bar",1],["Lumen",0.8],["Farad",0.8],["Fathom",0.8],["League",0.8],["Angstrom",0.8],["Cubit",0.8],["Lux",0.6],["Bushel",0.6],["Micron",0.6],["Hand",0.6],["Henry",0.5],["Rod",0.5],["Grain",0.5],["Mmhg",0.5],["Siemens",0.4],["Becquerel",0.4],["Sievert",0.4],["Steradian",0.4],["Peck",0.4],["Dram",0.4],["Torr",0.4],["Weber",0.3],["Gray",0.3],["Slug",0.3],["Erg",0.3],["Dyne",0.3],["Curie",0.3],["Roentgen",0.3],["Rad",0.3],["Therm",0.3],["Rem",0.25],["Poise",0.2],["Barn",0.2],["Nit",0.2],["Hogshead",0.2],["Gill",0.2],["Scruple",0.2],["Nibble",0.2],["Stokes",0.15],["Quad",0.15],["Firkin",0.15],["Jiffy",0.15],["Jansky",0.1],["Phot",0.1],["Smoot",0.1],["Katal",0.08],["Stilb",0.08],["Shake",0.08]]},

{p:"culture",c:"Sport",q:"Name a sport contested at the Summer Olympics.",a:[
["Swimming",18],["Gymnastics",12],["Athletics",12,"track and field"],["Basketball",8],["Boxing",5],["Cycling",5],["Tennis",5],["Football",5,"soccer"],["Diving",4],["Volleyball",4],["Archery",3],["Fencing",3],["Judo",3],["Wrestling",3],["Weightlifting",3],["Rowing",3],["Table tennis",3],["Badminton",2.5],["Skateboarding",2],["Equestrian",2],["Sailing",2],["Shooting",2],["Hockey",2],["Golf",1.5],["Surfing",1.5],["Handball",1.5],["Rugby sevens",1.5],["Climbing",1.5],["Triathlon",1.5],["Taekwondo",1.5],["Water polo",1.5],["Artistic swimming",1.2,"synchronised swimming|synchronized swimming"],["Canoeing",1.2],["Baseball",1.2],["Modern pentathlon",1],["Softball",0.8],["Karate",0.8],["Trampoline",0.8],["Breaking",0.8],["BMX",0.7],["Dressage",0.5],["Racewalking",0.5]]},

{p:"words",c:"Language",q:"Name a country where Spanish is an official language.",a:[
["Spain",25],["Mexico",18],["Argentina",10],["Colombia",7],["Peru",6],["Chile",6],["Cuba",4],["Venezuela",4],["Ecuador",3],["Bolivia",3],["Guatemala",2.5],["Uruguay",2.5],["Paraguay",2],["Costa Rica",2],["Panama",2],["Honduras",1.5],["Nicaragua",1.5],["El Salvador",1.5],["Dominican Republic",1.5],["Equatorial Guinea",1.2]]},

{p:"tech",c:"Game dev",q:"Name a game engine.",a:[
["Unity",22],["Unreal Engine",20,"unreal"],["Godot",12],["GameMaker",6,"game maker studio"],["CryEngine",3],
["Source",3],["RPG Maker",2.5],["Frostbite",2],["id Tech",2],["Creation Engine",1.5],["Construct",1.5],
["Phaser",1.5],["Three.js",1.2],["Cocos2d",1],["Love2D",1],["MonoGame",1],["RE Engine",0.9],["Bevy",0.9],
["PlayCanvas",0.8],["REDengine",0.8],["Babylon.js",0.8],["Ren'Py",0.6],["Pygame",0.6],["Decima",0.6],
["Defold",0.6],["GoldSrc",0.5],["Lumberyard",0.5],["PICO-8",0.5],["Anvil",0.5],["Raylib",0.5],["LibGDX",0.4],
["Fox Engine",0.4],["IW Engine",0.4],["Build engine",0.4],["Snowdrop",0.4],["Twine",0.4],["O3DE",0.35],
["Torque",0.3],["Ogre",0.3],["Serious Engine",0.3],["Luminous",0.3],["Cocos Creator",0.3],
["RAGE",0.3,"rockstar advanced game engine"],["Clickteam Fusion",0.3],["Northlight",0.25],["4A Engine",0.25],
["Unigine",0.25],["Panda3D",0.25],["GB Studio",0.25],["Stride",0.2],["Flax",0.2],["Dunia",0.2],["Bitsy",0.2],
["Chrome Engine",0.15],["Heaps",0.15],["Solar2D",0.15],["AppGameKit",0.15],["Flame",0.15],["Ursina",0.1],
["Armory3D",0.1],["Wicked Engine",0.08]]},

{p:"tech",c:"Game dev",q:"Name a Nintendo console or handheld.",a:[
["Switch",22],["Game Boy",14],["Wii",11],["NES",9],["Nintendo 64",9,"n64"],["SNES",8],["GameCube",6],["DS",6],
["3DS",5],["Game Boy Advance",4,"gba"],["Wii U",3],["Game Boy Color",2.5],["Switch 2",1.5],["Famicom",1.5],
["Virtual Boy",1.2],["DSi",1],["Game & Watch",1],["DS Lite",0.9],["Super Famicom",0.8],
["2DS",0.8],["New 3DS",0.8],["NES Classic",0.5],["Game Boy Micro",0.4],["SNES Classic",0.4],["Super Game Boy",0.3],
["New 2DS XL",0.3],["64DD",0.3],["Pokemon Mini",0.2],["Color TV-Game",0.2],["e-Reader",0.15],["Wii Mini",0.15],
["Satellaview",0.15],["iQue Player",0.1],["Panasonic Q",0.1]]},

{p:"tech",c:"Game dev",q:"Name a video game genre.",a:[
["RPG",14],["FPS",13],["Platformer",10],["Shooter",8],["Puzzle",8],["Racing",7],["Strategy",7],["Horror",5],
["Fighting",5],["Adventure",5],["Simulation",4],["Sandbox",4],["MMORPG",4],["Survival",3.5],["Open world",3],
["Roguelike",3],["Battle royale",3],["Sports",3],["Stealth",2.5],["Metroidvania",2.5],["RTS",2.5],["MOBA",2.5],
["Turn-based strategy",2],["Visual novel",1.5],["Tower defense",1.5],["Soulslike",1.5],["Beat em up",1.2],
["Hack and slash",1.2],["Rhythm",1.2],["Roguelite",1],["City builder",1],["Point and click",1],["Tycoon",1],
["Bullet hell",0.9],["4X",0.8],["Idle",0.8],["Deckbuilder",0.8],["Dungeon crawler",0.8],["Farming sim",0.8],
["Shoot em up",0.8],["Party game",0.8],["Life sim",0.7],["Text adventure",0.6],["Puzzle platformer",0.6],
["Grand strategy",0.6],["Match three",0.6],["Soulsborne",0.5],["Twin-stick shooter",0.5],["Immersive sim",0.5],
["Walking simulator",0.5],["Cozy game",0.5],["Clicker",0.5],["Autobattler",0.4],["Colony sim",0.4],
["Extraction shooter",0.4],["Run and gun",0.4],["Trivia",0.4],["Interactive fiction",0.4],["Vehicular combat",0.3],
["Rail shooter",0.3],["Light gun",0.3],["Pinball",0.3],["Boomer shooter",0.3],["Monster taming",0.3],
["Mascot platformer",0.25],["Rhythm action",0.2]]},

{p:"science",c:"Palaeontology",q:"Name a dinosaur.",a:[
["Tyrannosaurus rex",24,"trex|t rex|tyrannosaurus"],["Velociraptor",14],["Triceratops",13],["Stegosaurus",11],
["Brachiosaurus",7],["Spinosaurus",5],["Diplodocus",5],["Brontosaurus",4],["Ankylosaurus",4],["Allosaurus",3.5],
["Apatosaurus",3],["Giganotosaurus",2],["Iguanodon",2],["Parasaurolophus",2],["Archaeopteryx",1.5],
["Pachycephalosaurus",1.5],["Carnotaurus",1.5],["Dilophosaurus",1.2],["Compsognathus",1],["Deinonychus",1],
["Utahraptor",0.8],["Therizinosaurus",0.8],["Argentinosaurus",0.8],["Protoceratops",0.7],["Oviraptor",0.7],
["Troodon",0.6],["Gallimimus",0.6],["Baryonyx",0.5],["Styracosaurus",0.5],["Microraptor",0.5],
["Edmontosaurus",0.4],["Coelophysis",0.3],["Mamenchisaurus",0.3],["Camarasaurus",0.3],["Suchomimus",0.3],
["Corythosaurus",0.3],["Maiasaura",0.3],["Acrocanthosaurus",0.25],["Psittacosaurus",0.25],["Herrerasaurus",0.2],
["Eoraptor",0.2],["Plateosaurus",0.2],["Lambeosaurus",0.2],["Supersaurus",0.2],["Seismosaurus",0.2],
["Sinosauropteryx",0.2],["Yutyrannus",0.2],["Dreadnoughtus",0.2],["Patagotitan",0.2],["Nodosaurus",0.15],
["Euoplocephalus",0.15],["Massospondylus",0.15],["Mapusaurus",0.15],["Heterodontosaurus",0.1],
["Sauropelta",0.1],["Einiosaurus",0.1],["Concavenator",0.1],["Shantungosaurus",0.1],["Minmi",0.08],
["Muttaburrasaurus",0.08],["Leaellynasaura",0.05],["Qantassaurus",0.05]]},

{p:"science",c:"Weather",q:"Name a type of cloud.",a:[
["Cumulus",22],["Cirrus",17],["Stratus",14],["Cumulonimbus",11],["Nimbostratus",6],["Altocumulus",5],
["Altostratus",4],["Stratocumulus",4],["Cirrostratus",3],["Cirrocumulus",2.5],["Lenticular",2],["Mammatus",2],
["Contrail",1.2],["Noctilucent",1],["Shelf cloud",0.6],["Virga",0.6],["Funnel cloud",0.6],["Nacreous",0.6],
["Fractus",0.5],["Pileus",0.5],["Arcus",0.5],["Wall cloud",0.5],["Asperitas",0.4],["Roll cloud",0.4],
["Congestus",0.3],["Kelvin-Helmholtz",0.3],["Humilis",0.2],["Castellanus",0.2],["Incus",0.2],
["Fibratus",0.15],["Uncinus",0.15],["Mediocris",0.1],["Calvus",0.1],["Capillatus",0.1],["Velum",0.1],
["Tuba",0.1],["Flammagenitus",0.1],["Cavum",0.08],["Volutus",0.08],["Fluctus",0.08]]},

{p:"science",c:"Anatomy",q:"Name an organ in the human body.",a:[
["Heart",20],["Brain",17],["Liver",12],["Lungs",11],["Kidney",10],["Stomach",8],["Skin",5],["Pancreas",4],
["Intestine",4],["Spleen",3.5],["Bladder",3],["Gallbladder",2.5],["Thyroid",2],["Appendix",2],["Eye",2],
["Esophagus",1.5],["Uterus",1.5],["Tongue",1.2],["Colon",1.2],["Prostate",1],["Thymus",1],["Trachea",1],
["Ovary",1],["Pituitary gland",1],["Testis",0.9],["Adrenal gland",0.8],["Diaphragm",0.8],["Larynx",0.6],
["Pineal gland",0.6],["Duodenum",0.5],["Rectum",0.5],["Bone marrow",0.5],["Tonsil",0.5],["Cervix",0.4],
["Parathyroid",0.4],["Pharynx",0.4],["Urethra",0.4],["Salivary gland",0.4],["Lymph node",0.4],["Cochlea",0.3],
["Ureter",0.3],["Bronchus",0.3],["Placenta",0.3],["Jejunum",0.2],["Ileum",0.2],["Cecum",0.2],["Sinus",0.2],
["Lacrimal gland",0.2],["Vas deferens",0.15],["Epididymis",0.15],["Mesentery",0.1]]},

{p:"geography",c:"Geography",q:"Name a US state.",a:[
["California",12],["Texas",11],["Florida",9],["New York",9],["Alaska",5],["Hawaii",5],["Ohio",3],["Nevada",3],
["Washington",3],["Arizona",3],["Colorado",2.5],["Georgia",2.5],["Michigan",2.5],["Illinois",2.5],
["Pennsylvania",2.2],["Virginia",2],["Oregon",2],["Utah",2],["Montana",2],["Maine",2],["Alabama",1.8],
["Louisiana",1.8],["Massachusetts",1.8],["New Jersey",1.8],["North Carolina",1.6],["Tennessee",1.6],
["South Carolina",1.4],["Kentucky",1.4],["Indiana",1.4],["Missouri",1.4],["Minnesota",1.4],["Wisconsin",1.4],
["Kansas",1.4],["Wyoming",1.4],["Iowa",1.2],["Oklahoma",1.2],["Arkansas",1.2],["Mississippi",1.2],
["Connecticut",1.2],["Maryland",1.2],["Idaho",1.2],["New Mexico",1.2],["Rhode Island",1.2],["Delaware",1.2],
["Nebraska",1],["West Virginia",1],["Vermont",1],["New Hampshire",1],["South Dakota",1],["North Dakota",1]]},

{p:"geography",c:"Geography",q:"Name a desert.",a:[
["Sahara",30],["Gobi",14],["Mojave",8],["Kalahari",7],["Atacama",6],["Arabian",4],["Antarctic",3],["Namib",3],
["Sonoran",3],["Death Valley",2],["Thar",2],["Patagonian",1.5],["Great Victoria",1.5],["Taklamakan",1.2],
["Karakum",1],["Chihuahuan",1],["Negev",1],["Syrian",0.8],["Great Basin",0.8],["Rub al Khali",0.8],
["Kyzylkum",0.6],["Simpson",0.6],["Great Sandy",0.6],["Wadi Rum",0.6],["Libyan",0.5],["Danakil",0.4],
["Nubian",0.4],["White Sands",0.4],["Nullarbor",0.3],["Dasht-e Kavir",0.3],["Dasht-e Lut",0.3],
["Colorado Plateau",0.3],["Gibson",0.2],["Tanami",0.2],["Black Rock",0.2],["Sechura",0.15],["Monte",0.15],
["Ordos",0.1],["Badain Jaran",0.1],["Registan",0.1],["Cholistan",0.1]]},

{p:"geography",c:"Geography",q:"Name a sea.",a:[
["Mediterranean",18],["Red Sea",13],["Dead Sea",12],["Black Sea",10],["Caribbean",7],["Caspian",6],
["North Sea",5],["Baltic",4],["Arabian Sea",3],["Aegean",2.5],["South China Sea",2.5],["Coral Sea",2],
["Bering Sea",2],["Adriatic",2],["Sea of Japan",1.5],["Yellow Sea",1.2],["Tasman",1.2],["East China Sea",1],
["Barents",0.8],["Sargasso",0.8],["Ionian",0.8],["Irish Sea",0.8],["Aral Sea",0.8],["Norwegian Sea",0.6],
["Tyrrhenian",0.6],["Philippine Sea",0.5],["Andaman",0.5],["Sea of Cortez",0.5],["Ligurian",0.4],
["Labrador Sea",0.4],["Greenland Sea",0.4],["Timor Sea",0.4],["Java Sea",0.4],["Okhotsk",0.4],
["Beaufort Sea",0.3],["Celtic Sea",0.3],["Arafura",0.3],["Banda",0.3],["Sulu",0.3],["Celebes",0.3],
["Marmara",0.3],["Azov",0.3],["Weddell",0.3],["Ross Sea",0.3],["Laptev",0.2],["Kara Sea",0.2],
["Chukchi",0.2],["White Sea",0.2],["Bismarck Sea",0.15],["Solomon Sea",0.15],["Scotia Sea",0.15],
["Amundsen",0.15],["Alboran",0.1],["Levantine",0.1],["Flores Sea",0.1],["Molucca",0.1],
["Bellingshausen",0.1],["Savu",0.08],["Halmahera",0.08]]},

{p:"geography",c:"Geography",q:"Name a river.",a:[
["Nile",22],["Amazon",20],["Mississippi",11],["Thames",6],["Danube",5],["Yangtze",5],["Ganges",4],["Congo",3.5],
["Rhine",3.5],["Volga",3],["Seine",2.5],["Colorado",2.5],["Euphrates",2.5],["Tigris",2],["Zambezi",2],
["Mekong",2],["Niger",1.8],["Indus",1.8],["Missouri",1.5],["Yellow River",1.5],["Hudson",1.5],["Rio Grande",1.5],
["Ohio",1],["Po",1],["Yukon",1],["Brahmaputra",1],["Orinoco",0.8],["Parana",0.8],["Murray",0.8],["Limpopo",0.8],
["Mackenzie",0.8],["Tiber",0.8],["Columbia",0.8],["Lena",0.6],["Ob",0.6],["Yenisei",0.6],["Orange",0.6],
["Okavango",0.6],["Severn",0.6],["Elbe",0.6],["Rhone",0.6],["Snake",0.6],["Potomac",0.6],["Amur",0.5],
["Irrawaddy",0.5],["Darling",0.5],["Shannon",0.5],["Vistula",0.5],["Dnieper",0.5],["Loire",0.5],["Don",0.4],
["Oder",0.4],["Red River",0.4],["Tennessee",0.4],["Salween",0.3],["Sao Francisco",0.3],["Magdalena",0.3],
["Senegal",0.3],["Gambia",0.3],["Volta",0.3],["Ural",0.3],["Ebro",0.3],["Tagus",0.3],["Clyde",0.3],
["Mersey",0.3],["Avon",0.3],["Fraser",0.3],["Platte",0.3],["Arkansas",0.3],["Delaware",0.3],
["Chao Phraya",0.3],["Douro",0.25],["Guadalquivir",0.2],["Meuse",0.2],["Garonne",0.2],["Tyne",0.2],
["Trent",0.2],["Han",0.2],["Ouse",0.15],["Swan",0.15],["Shinano",0.1],["Tone",0.1]]}
,

{p:"history",c:"History",q:"Name an ancient civilisation.",a:[
["Egyptians",20,"ancient egypt|egypt"],["Romans",18,"rome|roman empire"],["Greeks",15,"greece|ancient greece"],
["Mayans",10,"maya"],["Aztecs",9],["Incas",7],["Babylonians",5],["Sumerians",5],["Persians",4],
["Mesopotamians",4,"mesopotamia"],["Chinese",3],["Vikings",3],["Phoenicians",2.5],["Assyrians",2.5],
["Olmecs",1.5],["Hittites",1.5],["Carthaginians",1.5],["Minoans",1.5],["Celts",1.5],
["Indus Valley",1.5,"harappan"],["Mycenaeans",1.2],["Etruscans",1],["Akkadians",0.8],["Nubians",0.8],
["Kushites",0.6],["Khmer",0.6],["Axumites",0.5],["Scythians",0.5],["Toltecs",0.5],["Canaanites",0.5],
["Shang",0.5],["Philistines",0.4],["Parthians",0.4],["Sassanids",0.4],["Nazca",0.4],["Teotihuacan",0.4],
["Zhou",0.4],["Elamites",0.3],["Moche",0.3],["Zapotecs",0.3],["Anasazi",0.3],["Xia",0.3],["Chavin",0.2],
["Mixtecs",0.2],["Mississippian",0.2],["Thracians",0.2],["Dacians",0.2],["Lydians",0.2],["Jomon",0.2],
["Amorites",0.15],["Phrygians",0.15],["Illyrians",0.15],["Yayoi",0.15],["Goguryeo",0.15],["Srivijaya",0.15],
["Urartians",0.1],["Mitanni",0.1],["Nok",0.1],["Garamantes",0.08],["Tartessos",0.08]]},

{p:"words",c:"Language",q:"Name a language with over 50 million native speakers.",a:[
["Spanish",16],["English",15],["Mandarin",12],["French",10],["Arabic",8],["Hindi",7],["Portuguese",6],
["Russian",5],["German",5],["Japanese",4],["Bengali",2.5],["Korean",2.5],["Italian",2.5],["Turkish",2],
["Vietnamese",1.5],["Urdu",1.5],["Swahili",1.2],["Tamil",1],["Punjabi",1],["Persian",1],["Cantonese",1],
["Javanese",0.8],["Telugu",0.8],["Thai",0.8],["Marathi",0.6],["Polish",0.6],["Ukrainian",0.6],["Malay",0.5],
["Filipino",0.5,"tagalog"],["Gujarati",0.4],["Yoruba",0.4],["Hausa",0.3],["Amharic",0.3],["Malayalam",0.3],
["Kannada",0.2],["Burmese",0.2],["Igbo",0.2],["Pashto",0.2],["Wu Chinese",0.2],["Sundanese",0.15],
["Odia",0.1],["Oromo",0.1],["Bhojpuri",0.1],["Hakka",0.1],["Min Nan",0.08]]},

{p:"words",c:"Language",q:"Name a writing system.",a:[
["Latin",18],["Cyrillic",14],["Arabic",12],["Chinese",10],["Greek",8],["Hebrew",7],["Hieroglyphs",5],
["Japanese",5],["Hiragana",4],["Hangul",4],["Katakana",3],["Kanji",3],["Devanagari",3],["Cuneiform",3],
["Runes",2.5],["Braille",2.5],["Thai",1.2],["Armenian",1],["Georgian",1],["Tamil",0.8],["Bengali",0.8],
["Tibetan",0.8],["Mongolian",0.6],["Khmer",0.5],["Burmese",0.5],["Phoenician",0.5],["Cherokee",0.4],
["Lao",0.4],["Sinhala",0.4],["Linear B",0.4],["Ethiopic",0.4,"geez"],["Linear A",0.3],["Ogham",0.3],
["Telugu",0.3],["Kannada",0.3],["Malayalam",0.3],["Gurmukhi",0.3],["Gujarati",0.3],["Glagolitic",0.2],
["Brahmi",0.2],["Syriac",0.2],["Coptic",0.2],["Odia",0.2],["Javanese",0.2],["Tifinagh",0.2],["Inuktitut",0.2],
["Balinese",0.15],["Nko",0.1],["Vai",0.08],["Shavian",0.08],["Phags-pa",0.08],["Hanunoo",0.05]]},

{p:"food",c:"Food",q:"Name a fruit.",a:[
["Apple",18],["Banana",16],["Orange",13],["Strawberry",9],["Mango",7],["Grape",6],["Pineapple",5],
["Watermelon",5],["Pear",4],["Peach",4],["Cherry",3.5],["Kiwi",3],["Lemon",3],["Blueberry",3],["Raspberry",2.5],
["Plum",2.5],["Papaya",2],["Pomegranate",2],["Avocado",2],["Lime",1.5],["Apricot",1.5],["Coconut",1.5],
["Fig",1.5],["Guava",1.2],["Blackberry",1.2],["Melon",1.2],["Grapefruit",1.2],["Dragonfruit",1.2],
["Cantaloupe",1],["Nectarine",1],["Cranberry",1],["Passionfruit",1],["Lychee",1],["Durian",0.8],["Date",0.8],
["Tangerine",0.8],["Persimmon",0.6],["Mandarin",0.6],["Starfruit",0.6],["Jackfruit",0.6],["Clementine",0.5],
["Plantain",0.5],["Rambutan",0.4],["Mangosteen",0.4],["Mulberry",0.4],["Gooseberry",0.4],["Kumquat",0.4],
["Soursop",0.3],["Quince",0.3],["Elderberry",0.3],["Currant",0.3],["Tamarind",0.3],["Prickly pear",0.3],
["Yuzu",0.3],["Breadfruit",0.2],["Custard apple",0.2],["Boysenberry",0.2],["Lingonberry",0.2],["Bergamot",0.2],
["Cloudberry",0.15],["Physalis",0.15],["Feijoa",0.15],["Pawpaw",0.15],["Calamansi",0.15],["Baobab",0.15],
["Loganberry",0.1],["Sapodilla",0.1],["Marula",0.1],["Ugli fruit",0.1],["Medlar",0.08],["Salak",0.08],
["Jabuticaba",0.08],["Cupuacu",0.05]]},

{p:"food",c:"Food",q:"Name a spice or culinary herb.",a:[
["Pepper",12],["Cinnamon",11],["Basil",9],["Oregano",8],["Paprika",7],["Cumin",6],["Garlic",5],["Ginger",5],
["Thyme",5],["Rosemary",5],["Parsley",4],["Turmeric",4],["Coriander",3.5],["Nutmeg",3],["Chilli",3],
["Sage",2.5],["Mint",2.5],["Cardamom",2.5],["Cloves",2.5],["Saffron",2.5],["Dill",2],["Bay leaf",2],
["Vanilla",2],["Chives",1.5],["Tarragon",1.2],["Fennel",1.2],["Allspice",1.2],["Cayenne",1.2],
["Mustard seed",1],["Star anise",1],["Lemongrass",1],["Marjoram",0.8],["Garam masala",0.8],["Caraway",0.6],
["Wasabi",0.6],["Horseradish",0.6],["Juniper",0.5],["Sumac",0.5],["Zaatar",0.5],["Fenugreek",0.5],
["Anise",0.5],["Asafoetida",0.4],["Mace",0.4],["Curry leaf",0.4],["Sichuan pepper",0.4],["Chervil",0.3],
["Galangal",0.3],["Kaffir lime",0.3],["Nigella",0.3],["Pandan",0.3],["Herbes de Provence",0.3],["Lovage",0.2],
["Savory",0.2],["Ajwain",0.2],["Annatto",0.2],["Shiso",0.2],["Ras el hanout",0.2],["Epazote",0.15],
["Grains of paradise",0.15],["Long pepper",0.15],["Berbere",0.15],["Tonka bean",0.1],["Hyssop",0.1],
["Borage",0.1],["Angelica",0.1],["Rue",0.08],["Mahleb",0.08]]},

{p:"food",c:"Drinks",q:"Name a cocktail.",a:[
["Margarita",16],["Mojito",14],["Martini",12],["Daiquiri",7],["Cosmopolitan",6],["Old Fashioned",6],
["Pina Colada",6],["Negroni",5],["Manhattan",4],["Bloody Mary",4],["Long Island Iced Tea",3.5],
["Whiskey Sour",3],["Gin and Tonic",3],["Espresso Martini",3],["Moscow Mule",2.5],["Tequila Sunrise",2],
["Mai Tai",2],["Sex on the Beach",2],["Aperol Spritz",2],["Caipirinha",1.5],["Mimosa",1.5],["White Russian",1.5],
["Bellini",1.2],["Screwdriver",1.2],["Gimlet",1],["Black Russian",0.8],["Sidecar",0.8],["French 75",0.8],
["Dark and Stormy",0.8],["Paloma",0.8],["Irish Coffee",0.8],["Mint Julep",0.8],
["Sazerac",0.6],["Singapore Sling",0.6],["Hot Toddy",0.6],["Boulevardier",0.5],["Vesper",0.5],["Zombie",0.5],
["Amaretto Sour",0.5],["Pimms Cup",0.5],["Spritz",0.5],["Rob Roy",0.4],["Aviation",0.4],["Penicillin",0.4],
["Hurricane",0.4],["Americano",0.4],["Last Word",0.3],["Corpse Reviver",0.3],["Bramble",0.3],
["Kir Royale",0.3],["Brandy Alexander",0.25],["Clover Club",0.2],["Jungle Bird",0.2],["Grasshopper",0.2],
["Rusty Nail",0.2],["Painkiller",0.2],["Hanky Panky",0.15],["Stinger",0.15],["Godfather",0.15],
["Paper Plane",0.15],["Naked and Famous",0.08],["Chartreuse Swizzle",0.08],["Division Bell",0.05]]},

{p:"culture",c:"Music",q:"Name a music genre.",a:[
["Rock",15],["Pop",14],["Jazz",11],["Hip hop",10],["Classical",8],["Country",7],["Blues",6],["Metal",5],
["Reggae",4],["Electronic",4],["Folk",3.5],["Punk",3.5],["R&B",3],["Soul",3],["Funk",2.5],["Techno",2.5],
["House",2.5],["Disco",2],["Gospel",2],["Opera",2],["Indie",2],["Ska",1.5],["Grunge",1.5],["EDM",1.5],
["Dubstep",1.5],["Afrobeats",1.5],["K-pop",1.5],["Drum and bass",1.2],["Trance",1.2],["Ambient",1.2],
["Salsa",1.2],["Trap",1.2],["Latin",1],["Bluegrass",1],["Swing",1],["Reggaeton",1],["Lo-fi",1],
["Bossa nova",0.8],["Flamenco",0.8],["Emo",0.8],["Synthwave",0.8],["Progressive rock",0.8],["Death metal",0.8],
["Tango",0.6],["Shoegaze",0.6],["Hardcore",0.6],["Bebop",0.6],["New wave",0.6],["Black metal",0.6],
["Thrash metal",0.6],["Nu metal",0.6],["Samba",0.6],["Dancehall",0.6],["Psychedelic rock",0.6],
["Post-rock",0.5],["Garage",0.5],["Grime",0.5],["Industrial",0.5],["Dub",0.5],["Polka",0.5],["Amapiano",0.5],
["Post-punk",0.5],["Jungle",0.4],["Breakbeat",0.4],["Goth",0.4],["Doom metal",0.4],["Power metal",0.4],
["Vaporwave",0.4],["Calypso",0.4],["Bachata",0.4],["Cumbia",0.4],["Garage rock",0.3],["Krautrock",0.3],
["Chiptune",0.3],["Soca",0.3],["Merengue",0.3],["Fado",0.3],["Klezmer",0.3],["Noise",0.3],["Free jazz",0.3],
["Cool jazz",0.3],["Zydeco",0.2],["Highlife",0.2],["Gamelan",0.2],["Drone",0.2],["Hard bop",0.2],
["Acid jazz",0.2],["Throat singing",0.2],["Kwaito",0.2],["Djent",0.2],["Soukous",0.15],["Rai",0.15],
["Rocksteady",0.2],["Qawwali",0.2],["Mathcore",0.15],["Mbalax",0.1],["Forro",0.1],["Gqom",0.1],["Enka",0.1]]},

{p:"culture",c:"Games",q:"Name a card game.",a:[
["Poker",20],["Blackjack",14],["Solitaire",11],["Uno",10],["Go Fish",6],["Bridge",6],["Rummy",5],["Hearts",4],
["Spades",4],["Crazy Eights",3],["War",2.5],["Snap",2.5],["Old Maid",2],["Cribbage",2],["Texas Holdem",2],
["Canasta",1.5],["Euchre",1.5],["Baccarat",1.5],["Gin Rummy",1.5],["Cards Against Humanity",1.5],
["Pinochle",1.2],["Whist",1],["Exploding Kittens",1],["Durak",0.8],["Spoons",0.8],["Cheat",0.8],
["Slapjack",0.6],["President",0.6],["Skat",0.6],["Skip-Bo",0.6],["Phase 10",0.6],["Tarot",0.5],
["Egyptian Ratscrew",0.5],["Set",0.5],["Speed",0.5],["Big Two",0.4],["Hanabi",0.4],["Briscola",0.4],
["Scopa",0.4],["Belote",0.4],["Spit",0.4],["Dominion",0.4],["Tichu",0.3],["Rook",0.3],["Mao",0.3],
["Golf",0.3],["Sevens",0.3],["Oh Hell",0.2],["Nertz",0.2],["Casino",0.2],["Kings in the Corner",0.2],
["Piquet",0.2],["Pitch",0.2],["Hand and Foot",0.2],["Truco",0.2],["Bezique",0.15],["Sheepshead",0.15],
["Klaberjass",0.1],["Schafkopf",0.1],["Mus",0.1],["Burraco",0.1]]},

{p:"everyday",c:"Everyday",q:"Name a car manufacturer.",a:[
["Toyota",14],["Ford",12],["BMW",10],["Mercedes",9,"mercedes-benz"],["Honda",8],
["Volkswagen",7],["Audi",6],["Nissan",5],["Ferrari",5],["Tesla",5],["Chevrolet",4],["Hyundai",4],
["Porsche",4],["Lamborghini",4],["Kia",3],["Mazda",3],["Jeep",2.5],["Subaru",2.5],["Volvo",2.5],["Jaguar",2],
["Land Rover",2],["Renault",2],["Peugeot",2],["Fiat",2],["Mitsubishi",1.8],["Dodge",1.8],["Lexus",1.8],
["Suzuki",1.5],["Chrysler",1.5],["Cadillac",1.5],["Rolls-Royce",1.5],["Aston Martin",1.5],["Bugatti",1.5],
["Bentley",1.2],["McLaren",1.2],["Maserati",1.2],["Alfa Romeo",1.2],["Citroen",1],["Buick",1],["Infiniti",0.8],
["Acura",0.8],["Opel",0.8],["Skoda",0.8],["Mini",0.8],["BYD",0.8],["Seat",0.6],["Lincoln",0.6],["GMC",0.6],
["Rivian",0.6],["Lotus",0.6],["Smart",0.5],["Ram",0.5],["Saab",0.5],["Tata",0.5],["Koenigsegg",0.5],
["Pagani",0.5],["DeLorean",0.5],["Pontiac",0.5],["Hummer",0.5],["Genesis",0.4],["Lucid",0.4],["Polestar",0.4],
["Geely",0.4],["Holden",0.4],["Isuzu",0.4],["Datsun",0.4],["Lada",0.4],["Chery",0.3],["Mahindra",0.3],
["Daihatsu",0.3],["Lancia",0.3],["Rimac",0.3],["Oldsmobile",0.3],["Plymouth",0.25],["Great Wall",0.2],
["Proton",0.2],["Morgan",0.2],["Caterham",0.2],["Daewoo",0.2],["Trabant",0.2],["TVR",0.15],["Perodua",0.15],
["SsangYong",0.15],["Zastava",0.08]]},

{p:"everyday",c:"Everyday",q:"Name a national currency.",a:[
["Dollar",18],["Euro",16],["Pound",12],["Yen",10],["Rupee",6],["Peso",5],["Yuan",4],["Franc",3.5],["Won",3],
["Ruble",2.5],["Real",2],["Rand",2],["Lira",2],["Krona",1.5],["Dinar",1.5],["Dirham",1.5],["Riyal",1.2],
["Shekel",1.2],["Baht",1.2],["Zloty",1],["Krone",1],["Forint",0.8],["Koruna",0.8],["Naira",0.8],
["Shilling",0.8],["Hryvnia",0.6],["Rupiah",0.6],["Ringgit",0.6],["Deutsche Mark",0.6],["Leu",0.6],["Lev",0.5],
["Cedi",0.5],["Dong",0.5],["Drachma",0.5],["Bolivar",0.4],["Sol",0.4],["Quetzal",0.4],["Birr",0.4],
["Kwacha",0.4],["Pula",0.4],["Taka",0.4],["Kwanza",0.3],["Kip",0.3],["Riel",0.3],["Kyat",0.3],["Tugrik",0.3],
["Tenge",0.3],["Afghani",0.3],["Guarani",0.3],["Colon",0.3],["Balboa",0.3],["Guilder",0.3],
["Zimbabwean dollar",0.3],["Som",0.2],["Manat",0.2],["Lari",0.2],["Dram",0.2],["Lempira",0.2],["Cordoba",0.2],
["Boliviano",0.2],["Dalasi",0.2],["Leone",0.2],["Ariary",0.2],["Metical",0.2],["Escudo",0.2],["Rufiyaa",0.15],
["Ngultrum",0.15],["Markka",0.15],["Kina",0.15],["Gourde",0.15],["Loti",0.1],["Lilangeni",0.1],["Vatu",0.1],
["Tala",0.1],["Paanga",0.1],["Punt",0.1],["Nakfa",0.08],["Ouguiya",0.08],["Somoni",0.08]]}
];
