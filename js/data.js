// ==========================================================================
// 1. DÉFINITION DES REVENUS ET EXPÉDITIONS
// ==========================================================================
const EXPLORATIONS = {
    foretBaies: {
        name: "Forêt des Baies",
        duration: 60000, // 1 minute
        rewards: ["baieOran", "baieChérim", "baiePommo", "potion"],
        description: "Envoie tes Pokémon chercher des baies fraîches et des soins de base."
    },
    grottePierre: {
        name: "Grotte Sombre",
        duration: 300000, // 5 minutes
        rewards: [
            "pierreEau", "pierreFeu", "pierrePlante", "pierreFoudre", 
            "pierreGlace", "pierreLune", "pierreSoleil", "pierreNuit", 
            "pierreOvale", "pierreAube", "pierreEclat", "obsidienne", "superPotion"
        ],
        description: "Une caverne mystérieuse regorgeant de pierres élémentaires et d'objets minéraux."
    },
    centraleElectrique: {
        name: "Centrale Électrique",
        duration: 600000, // 10 minutes
        rewards: [
            "cableLien", "sachetSenteur", "greninDecharme", "ameliorator", 
            "électriseur", "magmariseur", "cdDouteux", "hyperPotion"
        ],
        description: "Un complexe technologique chargé en électricité et en composants rares."
    },
    manoirPokemon: {
        name: "Manoir Pokémon",
        duration: 1200000, // 20 minutes
        rewards: [
            "rocheRoyale", "peauMetal", "ecailleDraco", "belEcaille", 
            "tissuFauche", "dentOcean", "ecailleOcean", "griffeRasoir", 
            "protecteur", "crocRasoir", "encensBizarre", "ballonBonheur"
        ],
        description: "Un vieux manoir abandonné où l'on trouve des artefacts d'évolution oubliés."
    },
    academiePaldea: {
        name: "Archives de Paldea",
        duration: 1800000, // 30 minutes
        rewards: [
            "ctDraconique", "pommeNectar", "pommeSucrée", "pommeAcidulée", 
            "ctProvoc", "objetInconnu", "pieceDeMordudor", "bolMedicore", 
            "rouleauDesTénèbres", "armureDeLaRancune", "armureDeLaFortune", 
            "bonbonMeltan", "chantiBonbon", "emblèmeDuGénéral", "pokeball", 
            "rubanSoleil", "rubanLune", "poupéePokemon", "blocDeTourbe", 
            "ctSprintBouclier", "ctDoubleLaser", "ctHyperceuse", "ctCoupDouble", 
            "ctDracoChoc", "ctEcrasement", "ctCopie", "ctPouvoirAntique", 
            "ctRoulade", "ctMachPunch", "ctBalayette", "ctPoingdeColère"
        ],
        description: "Une zone de recherche avancée pour dénicher les objets rares, les CTs et les reliques des dernières générations."
    }
};

const REVENUS_RARETE = {
    commun: { min: 21, max: 30 },
    peuCommun: { min: 31, max: 50 },
    rare: { min: 51, max: 80 },
    tresRare: { min: 81, max: 99 },
    legendaire: { min: 100, max: 250 }
};

// ==========================================================================
// CORRESPONDANCE DES NOMS FRANÇAIS VERS LES ID OFFICIELS DU POKÉDEX
// ==========================================================================
const POKEDEX_IDS = {
    "Bulbizarre": 1, "Herbizarre": 2, "Florizarre": 3, "Salamèche": 4, "Reptincel": 5, "Dracaufeu": 6,
    "Carapuce": 7, "Carabaffe": 8, "Tortank": 9, "Chenipan": 10, "Chrysacier": 11, "Papilusion": 12,
    "Aspicot": 13, "Coconfort": 14, "Dardargnan": 15, "Roucool": 16, "Roucoups": 17, "Roucarnage": 18,
    "Rattata": 19, "Rattatac": 20, "Piafabec": 21, "Rapasdepic": 22, "Abo": 23, "Arbok": 24,
    "Pikachu": 25, "Raichu": 26, "Sabelette": 27, "Sablaireau": 28, "Nidoran♀": 29, "Nidorina": 30,
    "Nidoqueen": 31, "Nidoran♂": 32, "Nidorino": 33, "Nidoking": 34, "Mélofée": 35, "Mélodelfe": 36,
    "Goupix": 37, "Feunard": 38, "Rondoudou": 39, "Grodoudou": 40, "Nosferapti": 41, "Nosferalto": 42,
    "Mystherbe": 43, "Ortide": 44, "Rafflesia": 45, "Paras": 46, "Parasect": 47, "Mimitoss": 48,
    "Aéromite": 49, "Taupiqueur": 50, "Triopikeur": 51, "Miaouss": 52, "Persian": 53, "Psykokwak": 54,
    "Akwakwak": 55, "Férosinge": 56, "Colossinge": 57, "Caninos": 58, "Arcanin": 59, "Ptitard": 60,
    "Têtarte": 61, "Tartard": 62, "Abra": 63, "Kadabra": 64, "Alakazam": 65, "Machoc": 66,
    "Machopeur": 67, "Mackogneur": 68, "Chétiflor": 69, "Boustiflor": 70, "Empiflor": 71, "Tentacool": 72,
    "Tentacruel": 73, "Racaillou": 74, "Gravalanch": 75, "Grolem": 76, "Ponyta": 77, "Galopa": 78,
    "Ramoloss": 79, "Flagadoss": 80, "Magnéti": 81, "Magnéton": 82, "Canarticho": 83, "Doduo": 84,
    "Dodrio": 85, "Otaria": 86, "Lamantine": 87, "Tadmorv": 88, "Grotadmorv": 89, "Kokiyas": 90,
    "Crustabri": 91, "Fantominus": 92, "Spectrum": 93, "Ectoplasma": 94, "Onix": 95, "Soporifik": 96,
    "Hypnomade": 97, "Krabby": 98, "Krabboss": 99, "Voltorbe": 100, "Électrode": 101, "Noeunoeuf": 102,
    "Noadkoko": 103, "Osselait": 104, "Ossatueur": 105, "Kicklee": 106, "Tygnon": 107, "Excelangue": 108,
    "Smogo": 109, "Smogogo": 110, "Rhinocorne": 111, "Rhinoféros": 112, "Leveinard": 113, "Saquedeneu": 114,
    "Kangourex": 115, "Hypotrempe": 116, "Hypocéan": 117, "Poissirène": 118, "Poissoroy": 119, "Stari": 120,
    "Staross": 121, "M. Mime": 122, "Insécateur": 123, "Lippoutou": 124, "Élektek": 125, "Magmar": 126,
    "Scarabrute": 127, "Tauros": 128, "Magicarpe": 129, "Léviator": 130, "Lokhlass": 131, "Métamorph": 132,
    "Évoli": 133, "Aquali": 134, "Voltali": 135, "Pyroli": 136, "Porygon": 137, "Amonita": 138,
    "Amonistar": 139, "Kabuto": 140, "Kabutops": 141, "Ptera": 142, "Ronflex": 143, "Artikodin": 144,
    "Électhor": 145, "Sulfura": 146, "Minidraco": 147, "Draco": 148, "Dracolosse": 149, "Mewtwo": 150,
    "Mew": 151,

    // 2ème génération
    "Germignon": 152, "Macronium": 153, "Méganium": 154, "Héricendre": 155,
     "Feurisson": 156, "Typhlosion": 157, "Kaiminus": 158, "Crocrodil": 159, "Aligatueur": 160, 
     "Fouinette": 161, "Fouinar": 162, "Hoothoot": 163,"Noarfang": 164, "Coxy": 165,
      "Coxyclaque": 166, "Mimigal": 167, "Migalos": 168, "Nostenfer": 169,"Loupio": 170, 
      "Lanturn": 171, "Pichu": 172, "Mélo": 173, "Toudoudou": 174, "Togepi": 175,
    "Togetic": 176, "Natu": 177, "Xatu": 178, "Wattouat": 179, "Lainergie": 180, 
    "Pharamp": 181,"Joliflor": 182, "Marill": 183, "Azumarill": 184, "Simularbre": 185, 
    "Tarpaud": 186, "Granivol": 187,"Floravol": 188, "Cotovol": 189, "Capumain": 190, 
    "Tournegrin": 191, "Héliatronc": 192, "Yanma": 193,"Axoloto": 194, "Maraiste": 195, 
    "Mentali": 196, "Noctali": 197, "Cornèbre": 198, "Roigada": 199,"Feuforêve": 200, 
    "Zarbi": 201, "Qulbutoké": 202, "Girafarig": 203, "Pomdepik": 204, "Forretress": 205,
    "Insolourdo": 206, "Scorplane": 207, "Steelix": 208, "Snubbull": 209, 
    "Granbull": 210,"Qwilfish": 211, "Cizayox": 212, "Caratroc": 213, "Scarhino": 214, 
    "Farfuret": 215, "Teddiursa": 216,"Ursaring": 217, "Limagma": 218, "Volcaropod": 219, 
    "Marcacrin": 220, "Cochignon": 221, "Corayon": 222,"Rémoraid": 223, "Octillery": 224,
     "Cadoizo": 225, "Démanta": 226, "Airmure": 227, "Malosse": 228,"Démolosse": 229, 
     "Hyporoi": 230, "Phanpy": 231, "Donphan": 232, "Porygon2": 233, "Cerfrousse": 234,"Queulorior": 235,
    "Debugant":236, "Kapoera": 237,  "Lippouti": 238, "Élekid": 239,
     "Magby": 240,"Écrémeuh": 241, "Leuphorie": 242, "Raikou": 243, "Entei": 244,
    "Suicune": 245, "Embrylex": 246,"Ymphect": 247, "Tyranocif": 248, "Lugia": 249, 
      "Ho-Oh": 250,"Celebi": 251,

    // 3ème génération
    "Arcko": 252, "Massko": 253, "Jungko": 254, "Poussifeu": 255, "Galifeu": 256, "Braségali": 257,
    "Gobou": 258, "Flobio": 259, "Laggron": 260, "Medhyèna": 261, "Grahyèna": 262, "Zigzaton": 263,
    "Linéon": 264, "Chenipotte": 265, "Armulys": 266, "Charmillon": 267, "Blindalys": 268, "Papinox": 269,
    "Nénupiot": 270, "Lombre": 271, "Ludicolo": 272, "Grainipiot": 273, "Pifeuil": 274, "Tengalice": 275,
    "Nirondelle": 276, "Hélédelle": 277, "Goélise": 278, "Bekipan": 279, "Tarsal": 280, "Kirlia": 281,
    "Gardevoir": 282, "Arakdo": 283, "Maskadra": 284, "Balignon": 285, "Chapignon": 286, "Parecool": 287,
    "Vigoroth": 288, "Monaflèmit": 289, "Ningale": 290, "Ninjask": 291, "Munja": 292, "Chuchmur": 293,
    "Ramboum": 294, "Brouhabam": 295, "Makuhita": 296, "Hariyama": 297, "Azurill": 298, "Tarinor": 299,
    "Skitty": 300, "Delcatty": 301, "Ténéfix": 302, "Mysdibule": 303, "Galekid": 304, "Galegon": 305,
    "Galeking": 306, "Méditikka": 307,"Charmina": 308, "Dynavolt": 309, "Élecsprint": 310, "Posipi": 311,
     "Négapi": 312,"Muciole": 313, "Lumivole": 314, "Rosélia": 315, "Gloupti": 316, "Avaltout": 317,
    "Carvanha": 318, "Sharpedo": 319, "Wailmer": 320, "Wailord": 321, "Chamallot": 322,
    "Camérupt": 323, "Chartor": 324, "Spoink": 325, "Groret": 326, "Spinda": 327,
    "Kraknoix": 328, "Vibraninf": 329, "Libégon": 330, "Cacnea": 331, "Cacturne": 332,
    "Tylton": 333, "Altaria": 334, "Mangriff": 335, "Séviper": 336, "Séléroc": 337,
    "Solaroc": 338, "Barloche": 339, "Barbicha": 340, "Écrapince": 341, "Colhomard": 342,
    "Balbuto": 343, "Kaorine": 344, "Lilia": 345, "Vacilys": 346, "Anorith": 347,
    "Armaldo": 348, "Barpau": 349, "Milobellus": 350, "Morpheo": 351, "Kecleon": 352,
    "Polichombr": 353, "Branette": 354, "Skelénox": 355, "Téraclope": 356, "Tropius": 357,
    "Éoko": 358, "Absol": 359, "Okéoké": 360, "Stalgamin": 361, "Oniglali": 362,
    "Obalie": 363, "Phogleur": 364, "Kaimorse": 365, "Coquiperl": 366, "Serpang": 367,
    "Rosabyss": 368, "Relicanth": 369, "Lovdisc": 370, "Draby": 371, "Drackhaus": 372,
    "Drattak": 373, "Terhal": 374, "Métang": 375, "Métalosse": 376, "Regirock": 377,
    "Regice": 378, "Registeel": 379, "Latias": 380, "Latios": 381, "Kyogre": 382,
    "Groudon": 383, "Rayquaza": 384, "Jirachi": 385, "Deoxys": 386,

    //4ème génération
    "Tortipouss": 387 ,"Boskara": 388, "Torterra": 389,"Ouisticram": 390,
    "Chimpenfeu": 391, "Simiabraz": 392, "Tiplouf": 393,"Prinplouf": 394,"Pingoléon": 395,
    "Étourmi": 396, "Étourvol": 397, "Étouraptor": 398, "Keunotor": 399, "Castorno": 400,
    "Crikzik": 401, "Mélokrik": 402, "Lixy": 403, "Luxio": 404 , "Luxray": 405,
    "Rozbouton": 406,"Roserade":407,"Kranidos":408,"Charkos":409,"Dinoclier":410,
    "Blastiodon":411,"Cheniti":412,"Cheniselle":413,"Papilord":414,"Apitrini":415,
    "Apireine":416,"Pachirisu":417,"Mustébouée":418,"Mustéflott":419,"Ceribou":420,
    "Ceriflor":421,"Sancoki":422,"Tritosor":423,"Capidextre":424,"Baudrive":425,
    "Grodrive":426,"Laporeille": 427,"Lockpin":428,"Magirêve":429,"Corboss,":430,
    "Chaglam":431,"Chaffreux":432,"Korillon":433,"Moufouette":434,"Moufflair":435,
    "Archéomire":436,"Archéodong":437,"Manzaï":438,"Mime Jr":439,"Ptitravi":440,
    "Pijako":441,"Spiritomb":442,"Griknot":443,"Carmache":444,"Carchacrok":445,
    "Goinfrex":446,"Riolu":447,"Lucario":448,"Hippopotas":449,"Hippodocus":450,
    "Rapion":451,"Drascore":452,"Cradopaud":453,"Coatox":454, "Vortente":455,
    "Écayon":456,"Luminéon":457,"Babimanta":458,"Blizzi":459,"Blizzaroi":460,
    "Dimoret":461,"Magnézone":462,"Coudlangue":463,"Rhinastoc":464,"Bouldeneu":465,
    "Élekable":466,"Maganon":467,"Togekiss":468,"Yanmega":469,"Phyllali":470,
    "Givrali":471,"Scorvol":472,"Mammochon":473,"Porygon-Z":474,"Gallame":475,
    "Tarinorme":476,"Noctunoir":477,"Momartik":478,"Motisma":479,"Créhelf":480,
    "Créfollet":481,"Créfadet":482,"Dialga":483,"Palkia":484,"Heatran":485,
    "Regigigas":486,"Giratina":487,"Cresselia":488,"Phione":489,"Manaphy":490,
    "Darkrai":491,"Shaymin":492,"Arceus":493,

    // 5ème génération
    "Victini":494,"Vipélierre":495,
    "Lianaja":496,"Majaspic":497,"Gruikui":498,"Grotichon":499,"Roitiflam":500,
    "Moustillon":501,"Mateloutre":502,"Clamiral":503,"Ratentif":504,"Miradar":505,
    "Ponchiot":506,"Ponchien":507,"Mastouffe":508,"Chacripan":509,"Léopardus":510,
    "Feuillajou":511,"Feuiloutan":512,"Flamajou":513,"Flamoutan":514,"Florajou":515,
    "Flotoutan":516,"Munna":517,"Mushana":518,"Poichigeon":519,"Colombeau":520,
    "Déflaisan":521, "Zébribon":522, "Zéblitz":523, "Nodulithe":524, "Géolithe":525,
    "Gigalithe":526, "Chovsourir":527, "Rhinolove":528, "Rototaupe":529, "Minotaupe":530,
    "Nanméouïe":531, "Charpenti":532, "Ouvrifier":533, "Bétochef" : 534, "Tritonde":535,
    "Batracné":536, "Crapustule":537, "Judokrak":538, "Karaclée":539, "Larveyette":540,
    "Couverdure":541, "Manternel":542, "Venipatte":543, "Scobolide":544, "Brutapode":545,
   "Doudouvet":546, "Farfaduvet":547, "Chlorobule":548, "Fragilady":549, "Bargantua":550, 
   "Mascaïman":551, "Escroco":552, "Crocorible":553, "Darumarond":554, "Darumacho":555, 
   "Maracachi":556, "Crabicoque":557, "Crabaraque":558, "Baggiguane":559, "Baggaïd":560,
    "Cryptéro":561, "Tutafeh":562, "Tutankafer":563, "Carapagos":564, "Mégapagos":565, 
    "Arkéapti":566, "Aéroptéryx":567, "Miamiasme":568, "Miasmax":569, "Zorua":570, 
    "Zoroark":571, "Chinchidou":572, "Pashmilla":573, "Scrutella":574, "Mesmérella":575,
    "Sidérella":576, "Nucléos":577, "Méios":578, "Symbios":579, "Couaneton":580,
    "Lakmécygne":581, "Sorbébé":582, "Sorboul":583, "Sorbouboul":584, "Vivaldaim":585, 
    "Haydaim":586, "Emolga":587, "Carabing":588, "Lançargot":589, "Trompignon":590, 
    "Gaulet":591, "Viskuse":592, "Moyade":593, "Mamanbo":594, "Statitik":595,
    "Mygavolt":596, "Grindur":597, "Noacier":598, "Tic":599, "Clic":600,
    "Cliticlic":601, "Anchwatt":602, "Lampéroie":603, "Ohmassacre":604, "Lewsor":605,
     "Neitram":606, "Funécire":607, "Mélancolux":608, "Lugulabre":609, "Coupenotte":610,
     "Incisache":611, "Tranchodon":612, "Polarhume":613, "Polagriffe":614, "Hexagel":615,
    "Escargaume":616, "Limaspeed":617, "Limonde":618, "Kungfouine":619, "Shaofouine":620,
    "Drakkkarmin":621, "Gringolem":622, "Golemastoc":623, "Scalpion":624, "Scalproie":625, 
    "Frison":626, "Furaiglon":627, "Gueriaigle":628, "Vostourno":629, "Vaututrice":630,
     "Aflamanoir":631, "Fermite":632, "Solochi":633, "Diamat":634, "Trioxhydre":635, 
    "Pyronille":636, "Pyrax":637, "Cobaltium":638, "Terrakium":639, "Viridium": 640,
     "Boréas":641, "Fulguris":642, "Reshiram":643, "Zekrom":644, "Démétéros":645,
     "Kyurem":646, "Keldeo":647, "Meloetta":648, "Genesect":649,

     //6ème génération
    "Marisson":650,
    "Boguérisse":651,"Blindépique":652,"Feunnec":653,"Roussil":654,"Goupelin":655,
    "Grenousse":656,"Croâporal":657,"Amphinobi":658,"Sapereau":659,"Excavarenne":660,
    "Passerouge":661,"Braisillon":662,"Flambusard":663,"Lépidonille":664,"Pérégrain":665,
    "Prismillon":666,"Hélionceau":667,"Némélios":668,"Flabébé":669,"Floette":670,
    "Florges":671,"Cabriolaine":672,"Chevroum":673,"Pandespiègle":674,"Pandarbare":675,
    "Couafarel":676,"Psystigri":677,"Mistigrix":678,"Monorpale":679,"Dimoclès":680,
    "Exagide":681,"Fluvetin":682,"Cocotine":683,"Sucroquin":684,"Cupcanaille":685,
    "Sepiatop":686,"Sepiatroce":687,"Opermine":688,"Golgopathe":689,"Venalgue":690,
    "Kravarech":691,"Flingouste":692,"Gamblast":693,"Galvaran":694,"Iguolta":695,
    "Ptyranidur":696,"Rexillius":697,"Amagara":698,"Dragmara":699,"Nymphali":700,
    "Brutalibré":701,"Dedenne":702,"Strassie":703,"Mucuscule":704,"Colimucus":705,
    "Muplodocus":706,"Trousselin":707,"Brocélôme":708,"Desséliande":709,"Pitrouille":710,
    "Banshitrouye":711,"Grelaçon":712,"Séracrawl":713,"Sonistrelle":714,"Bruyverne":715,
    "Xerneas":716,"Yveltal":717,"Zygarde":718,"Diancie":719,"Hoopa":720,"Volcanion":721,

     //7eme generation
     "Brindibou":722,"Efflèche":723,"Archéduc":724,"Flamiaou":725,
     "Matoufeu":726,"Félinferno":727,"Otaquin":728,"Otarlette":729,"Oratoria":730,
     "Picassaut":731,"Piclairon":732,"Bazoucan":733,"Manglouton":734,"Argouste":735,
     "Larvibule":736,"Chrysapile":737,"Lucanon":738,"Crabagarre":739,"Crabominable":740,
     "Plumeline":741,"Bombydou":742,"Rubombelle":743,"Rocabot":744,"Lougaroc":745,
     "Froussardine":746,"Vorastérie":747,"Prédastérie":748,"Tiboudet":749,"Bourrinos":750,
     "Araqua":751,"Tarenbulle":752,"Mimantis":753,"Floramantis":754,"Spododo":755,
     "Lampignon":756,"Tritox":757,"Malamandre":758,"Nounourson":759,"Chelours":760,
     "Croquine":761,"Candine":762,"Sucreine":763,"Guérilande":764,"Gouroutant":765,
     "Quartemac":766,"Sovkipou":767,"Samuraï":768,"Bacabouh":769,"Trépassable":770,
     "Concombaffe":771,"Type:0":772,"Silvallié":773,"Météno":774,"Dodoala":775,
     "Boumata":776,"Togedemaru":777,"Mimiqui":778,"Denticrisse":779,"Draïeul":780,
     "Sinistrail":781,"Bébécaille":782,"Écaïd":783,"Ékaïser":784,"Tokorico":785,
     "Tokopiyon":786,"Tokotoro":787,"Tokopisco":788,"Cosmog":789,"Cosmovum":790,
     "Solgaleo":791,"Lunala":792,"Zéroïd":793,"Mouscoto":794,"Cancrelove":795,
     "Câblifère":796,"Bamboiselle":797,"Katagami":798,"Engloutyran":799,"Necrozma":800,
     "Magearna":801,"Marshadow":802,"Vémini":803,"Mandrillon":804,"Ama-Ama":805,
     "Pierroteknik":806,"Zeraora":807,"Meltan":808,"Melmetal":809,

     //8eme generation
    "Ouistempo":810,
    "Badabouin":811,"Gorythmic":812,"Flambino":813,"Lapyro":814,"Pyrobut":815,
    "Larméléon":816,"Arrozard":817,"Lézargus":818,"Rongourmand":819,"Rongrigou":820,
    "Minisange":821,"Bleuseille":822,"Corvaillus":823,"Larvadar":824,"Coléodôme":825,
    "Astronelle":826,"Goupilou":827,"Roublenard":828,"Tournicoton":829,"Blancoton":830,
    "Moumouton":831,"Moumouflon":832,"Khélocrok":833,"Torgamord":834,"Voltoutou":835,
    "Fulgudog":836,"Charbi":837,"Wagomine":838,"Monthracite":839,"Verpom":840,
    "Pomdrapi":841,"Dratatin":842,"Dunaja":843,"Dunaconda":844,"Nigosier":845,
    "Embrochet":846,"Hastacuda":847,"Toxizap":848,"Salarsen":849,"Grillepattes":850,
    "Scolocendre":851,"Poulpaf":852,"Krakos":853,"Théffroi":854,"Polthégeist":855,
    "Bibichut":856,"Chapotus":857,"Sorcilence":858,"Grimalin":859,"Fourbelin":860,
    "Angoliath":861,"Ixon":862,"Berserkatt":863,"Corayôme":864,"Palarticho":865,
    "M.Glaquette":866,"Tutétékri":867,"Crèmy":868,"Charmilly":869,"Hexadron":870,
    "Wattapik":871,"Frissonille":872,"Beldeneige":873,"Dolman":874,"Bekaglaçon":875,
    "Wimessir":876,"Morpeko":877,"Charibari":878,"Pachyradjah":879,"Galvagon":880,
    "Galvagla":881,"Hydragon":882,"Hydragla":883,"Duralugon":884,"Fantyrm":885,
    "Dispareptil":886,"Lanssorien":887,"Zacian":888,"Zamazenta":889,"Éthernatos":890,
    "Wushours":891,"Shifours":892,"Zarude":893,"Regieleki":894,"Regidrago":895,
    "Blizzeval":896,"Spectreval":897,"Sylveroy":898,"Cerbyllin":899,"Hachécateur":900,
    "Ursaking":901,"Paragruel":902,"Farfurex":903,"Qwilpik":904,"Amovénus":905,

  //9eme generation
    "Poussacha":906,"Matourgeon":907, "Miascarade":908,"Chochodile":909,"Crocogril":910,
    "Flâmigator":911,"Coiffeton":912,"Canarbello":913,"Palmaval":914,"Gourmelet":915,
    "Fragroin":916,"Tissenboule":917,"Filentrappe":918,"Lilliterelle":919,"Gambex":920,
    "Pohm":921,"Pohmotte":922,"Pohmarmotte":923,"Compagnol":924,"Famignol":925,
    "Pâtachiot":926,"Briochien":927,"Olivini":928,"Olivado":929,"Arboliva":930,
    "Tapatoès":931,"Selutin":932,"Amassel":933,"Gigansel":934,"Charbambin":935,
    "Carmadura":936,"Malvalame":937,"Têtampoule":938,"Ampibidou":939,"Zapétrel":940,
    "Fulgulairo":941,"Grondogue":942,"Dogrino":943,"Gribouraigne":944,"Tag-Tag":945,
    "Virovent":946,"Virevorreur":947,"Terracool":948,"Terracruel":949,"Craparoi":950,
    "Pimito":951,"Scovilain":952,"Léboulérou":953,"Bérasca":954,"Flotillon":955,
    "Cléopsytra":956,"Forgerette":957,"Forgella":958,"Forgelina":959,"Taupikeau":960,
    "Triopikeau":961,"Lestombaile":962,"Dofin":963,"Superdofin":964,"Vrombi":965,
    "Vrombotor":966,"Motorizard":967,"Ferdeter":968,"Germéclat":969,"Floréclat":970,
    "Toutombe":971,"Tomberro":972,"Flamenroule":973,"Piétacé":974,"Balbalèze":975,
    "Délestin":976,"Oyacata":977,"Nigirigon":978,"Courrousinge":979,"Terraiste":980,
    "Farigiraf":981,"Deusolourdo":982,"Scalpereur":983,"Fort-Ivoire":984,"Hurle-Queue":985,
    "Fongus-Furie":986,"Flotte-Mèche":987,"Rampe-Ailes":988,"Pelage-Sablé":989,"Roue-de-Fer":990,
    "Hotte-de-Fer":991,"Paume-de-Fer":992,"Têtes-de-Fer":993,"Mite-de-Fer":994,"Épine-de-Fer":995,
    "Frigodo":996,"Cryodo":997,"Glaivodo":998,"Mordudor":999,"Gromago":1000,
    "Chongjian":1001,"Baojian":1002,"Dinglu":1003,"Yuyu":1004,"Rugit-Lune":1005,
    "Garde-de-Fer":1006,"Koraidon":1007,"Miraidon":1008,"Serpente-Eau":1009,"Vert-de-Fer":1010,
    "Pomdramour":1011,"Polchageist":1012,"Théffroyable":1013,"Félicanis":1014,"Fortusimia":1015,
    "Favianos":1016,"Ogerpon":1017,"Pondralugon":1018,"Pomdorochi":1019,"Feu-Perçant":1020,
    "Ire-Foudre":1021,"Roc-de-fer":1022,"Chef-de-fer":1023,"Terapagos":1024,"Pêchaminus":1025,

    // --- FORMES RÉGIONALES ---
    "Rattata d'Alola": 10091, "Rattatac d'Alola": 10092, "Raichu d'Alola": 10100,
    "Sabelette d'Alola": 10101, "Sablaireau d'Alola": 10102, "Goupix d'Alola": 10103,
    "Feunard d'Alola": 10104, "Taupiqueur d'Alola": 10105, "Triopikeur d'Alola": 10106,
    "Miaouss d'Alola": 10107, "Persian d'Alola": 10108, "Racaillou d'Alola": 10109,
    "Gravalanch d'Alola": 10110, "Grolem d'Alola": 10111, "Tadmorv d'Alola": 10112,
    "Grotadmorv d'Alola": 10113, "Noadkoko d'Alola": 10114, "Ossatueur d'Alola": 10115,

    "Miaouss de Galar": 10161, "Ponyta de Galar": 10162, "Galopa de Galar": 10163,
    "Ramoloss de Galar": 10164, "Flagadoss de Galar": 10165, "Canarticho de Galar": 10166,
    "Smogo de Galar": 10167, "M. Mime de Galar": 10168, "Corayon de Galar": 10169,
    "Zigzaton de Galar": 10170, "Linéon de Galar": 10171, "Roigada de Galar": 10172,
    "Darumarond de Galar": 10173, "Darumacho de Galar": 10174, "Tutafeh de Galar": 10175,
    "Limonde de Galar": 10176, "Artikodin de Galar": 10177, "Électhor de Galar": 10178, "Sulfura de Galar": 10179,

    "Tauros de Paldea": 10250, "Axoloto de Paldea": 10253
};

// ==========================================================================
// 2. LISTE BRUTE DES POKÉMON PAR RÉGION
// ==========================================================================
const LISTE_KANTO = {
    commun: [
        "Rattata", "Roucool", "Piafabec", "Abo", "Sabelette", "Nidoran♀", "Nidoran♂", 
        "Nosferapti", "Paras", "Mimitoss", "Taupiqueur", "Miaouss", "Psykokwak", 
        "Férosinge", "Ptitard", "Machoc", "Chétiflor", "Tentacool", "Racaillou", 
        "Ponyta", "Magnéti", "Doduo", "Tadmorv", "Krabby", "Voltorbe", "Magicarpe"
    ],
    peuCommun: [
         "Chenipan", "Aspicot", "Pikachu", 
        "Goupix", "Rondoudou", "Mystherbe", "Caninos", "Abra", "Ramoloss", "Otaria", 
        "Soporifik", "Kokiyas", "Osselait", "Smogo", "Rhinocorne", "Hypotrempe"
    ],
    rare: [
        "Mélofée", "Canarticho", "Fantominus", "Noeunoeuf", "Kicklee", "Tygnon", 
        "Excelangue", "Saquedeneu", "Poissirène", "Stari", "M. Mime", "Insécateur", 
        "Lippoutou", "Élektek", "Magmar", "Scarabrute", "Tauros", "Évoli", "Porygon"
    ],
    tresRare: [
        "Bulbizarre", "Salamèche", "Carapuce","Kangourex", "Lokhlass", "Métamorph", "Amonita", "Kabuto", "Ptera", 
        "Ronflex", "Minidraco", "Onix", "Leveinard"
    ],
    legendaire: [
        "Artikodin", "Électhor", "Sulfura", "Mewtwo", "Mew"
    ]
};

const LISTE_JOHTO = {
    commun: [
        "Fouinette", "Hoothoot", "Coxy", "Mimigal", "Wattouat", "Loupio", "Natu", 
        "Marill", "Granivol", "Axoloto", "Pomdepik", "Snubbull", "Limagma", 
        "Marcacrin", "Rémoraid", "Phanpy"
    ],
    peuCommun: [
         "Togepi", "Yanma", "Cornèbre", 
        "Feuforêve", "Zarbi", "Girafarig", "Insolourdo", "Scorplane", "Qwilfish", 
        "Caratroc", "Scarhino", "Farfuret", "Teddiursa", "Corayon", "Cadoizo", 
        "Démanta", "Malosse", "Cerfrousse", "Queulorior", "Debugant", "Lippouti", 
        "Élekid", "Magby", "Écrémeuh"
    ],
    rare: [
        "Pichu", "Mélo", "Toudoudou", "Azurill", "Simularbre", "Capumain"
    ],
    tresRare: [
        "Embrylex","Germignon", "Héricendre", "Kaiminus", "Évoli",
    ],
    legendaire: [
        "Raikou", "Entei", "Suicune", "Lugia", "Ho-Oh", "Celebi"
    ]
}; 

const LISTE_HOENN = {
    commun: [
        "Medhyèna", "Zigzaton", "Chenipotte", "Nirondelle", "Goélise", "Tarsal", "Chuchmur", 
        "Makuhita", "Gloupti", "Arakdo", "Balignon", "Ténéfix", "Dynavolt",
        "Wailmer", "Chamallot", "Spoink", "Kraknoix", "Cacnea", "Tylton", "Barloche"
    ],
    peuCommun: [
         "Nénupiot", "Grainipiot", "Ningale", "Mysdibule", 
        "Galekid", "Méditikka", "Muciole", "Lumivole", "Rosélia", "Carvanha", "Chartor", 
        "Mangriff", "Séviper", "Séléroc", "Solaroc", "Écrapince", "Balbuto", "Lilia", 
        "Anorith", "Barpau", "Morpheo", "Kecleon", "Polichombr", "Skelénox", "Tropius", 
        "Absol", "Stalgamin", "Obalie"
    ],
    rare: [
        "Azurill", "Tarinor", "Skitty", "Spinda", "Éoko", "Okéoké", "Coquiperl", 
        "Relicanth", "Lovdisc", "Draby", "Terhal"
    ],
    tresRare: [
        "Regirock", "Regice", "Registeel","Arcko", "Poussifeu", "Gobou","Latias", "Latios", 
    ],
    legendaire: [
        "Kyogre", "Groudon", "Rayquaza", "Jirachi", "Deoxys"
    ]
};

const LISTE_SINNOH= {
    commun:[
       "Tortipouss", "Ouisticram", "Tiplouf", "Étourmi", "Keunotor", 
       "Crikzik", "Lixy", "Rozbouton", "Mustébouée", "Sancoki", 
       "Baudrive", "Laporeille", "Korillon"
    ],
    peuCommun:[
        "Ceribou", "Apitrini", "Rapion", "Cradopaud", "Écayon",
         "Blizzi", "Pachirisu", "Hippopotas", "Moufouette", "Chaglam"
    ],
    rare:[
        "Ptitravi","Cheniselle","Ceriflor"
    ],
    tresRare:[
        "Riolu","Griknot","Pijako","Vortente","Kranidos","Dinoclier",
        "Spiritomb","Motisma","Archéomire"
    ],
    legendaire:[
        "Dialga","Palkia","Giratina","Créhelf","Créfollet","Créfadet",
        "Heatran","Regigigas","Cresselia","Phione","Manaphy","Darkrai",
        "Shaymin","Arceus"
    ],
};

const LISTE_UNYS = {
    commun: [
        "Ratentif", "Ponchiot", "Chacripan", "Poichigeon", "Tritonde", "Larveyette", 
        "Venipatte", "Doudouvet", "Chlorobule", "Baggiguane", "Carabing", "Tarinor", "Couaneton"
    ],
    peuCommun: [
        "Vipélierre", "Gruikui", "Moustillon", "Chinchidou", "Sorbébé", "Grindur", "Tic", 
        "Statitik", "Tutafeh", "Miamiasme", "Escargaume", "Zorua", "Cabriolaine"
    ],
    rare: [
        "Mascaïman", "Arkéapti", "Carapagos", "Emolga", "Kungfouine", "Coupenotte", 
        "Gringolem", "Furaiglon", "Vostourno", "Diadinde", "Frison"
    ],
    tresRare: [
        "Rototaupe", "Batracné", "Judokrak", "Karaclée", "Sorboul", "Funécire", "Polarhume", 
        "Anchwatt", "Lewsor", "Solochi"
    ],
    legendaire: [
        "Victini", "Cobaltium", "Terrakium", "Viridium", "Boréas", "Fulguris", 
        "Reshiram", "Zekrom", "Démétéros", "Kyurem", "Keldeo", "Meloetta", "Genesect"
    ]
};

const LISTE_KALOS = {
    commun: [
        "Marisson", "Feunnec", "Grenousse", "Sapereau", "Passerouge", 
        "Lépidonille", "Hélionceau", "Flabébé"
    ],
    peuCommun: [
        "Cabriolaine", "Pandespiègle", "Couafarel", "Psystigri", 
        "Monorpale", "Fluvetin", "Sucroquin", "Opermine"
    ],
    rare: [
        "Venalgue", "Flingouste", "Galvaran", 
         "Carabing", "Dedenne", "Strassie", 
         "Trousselin", "Brocélôme", "Pitrouille", 
        "Grelaçon",  "Évoli",
    ],
    tresRare: [
    "Ptyranidur", "Amagara","Mucuscule","Sonistrelle"
    ],
    legendaire: [
        "Xerneas", "Yveltal", "Zygarde", "Diancie", "Hoopa", "Volcanion"
    ]
};

const LISTE_ALOLA = {
    commun: [
        "Brindibou", "Flamiaou", "Otaquin", "Picassaut", "Manglouton", 
        "Larvibule", "Crabagarre", "Plumeline", 
        "Rattata d'Alola", "Sabelette d'Alola", "Taupiqueur d'Alola", "Miaouss d'Alola", "Racaillou d'Alola", "Tadmorv d'Alola"
    ],
    peuCommun: [
        "Bombydou", " Rocabot", "Froussardine", "Vorastérie", 
        "Tiboudet", "Tritox", "Nounourson", "Bacabouh",
        "Goupix d'Alola", "Noadkoko d'Alola", "Ossatueur d'Alola", "Raichu d'Alola"
    ],
    rare: [
        "Concombaffe", "Type:0", "Mimiqui", "Denticrisse", 
        "Dhelmise", "Bébécaille", "Dodoala", "Boumata", 
        "Togedemaru", "Sovkipou"
    ],
    tresRare: [
        "Lougaroc ", "Silvallié"
    ],
    legendaire: [
        "Tokorico", "Tokopiyon", "Tokotoro", "Tokopisco", 
        "Cosmog","Necrozma", "Magearna", "Marshadow", "Zeraora"
    ]
};

const LISTE_GALAR = {
    commun: [
        "Ouistempo", "Flambino", "Larméléon", "Rongourmand", "Minisange", 
        "Larvadar", "Tournicoton", "Laine",
        "Miaouss de Galar", "Zigzaton de Galar"
    ],
    peuCommun: [
        "Khélocrok", "Voltoutou", "Charbi", "Verpom", "Salarsen", 
        "Polthégeist", "Sinistrail", "Bibichut",
        "Ponyta de Galar", "Canarticho de Galar", "Ramoloss de Galar", "Smogo de Galar", "M. Mime de Galar", "Corayon de Galar", "Darumarond de Galar", "Tutafeh de Galar", "Limonde de Galar"
    ],
    rare: [
        "Grimalin", "Tokorico", "Wimessir", "Charibari", "Frissonille", 
        "Dolman", "Hexadron", "Brouhabam", "Crèmy", "Trompignon", 
        "Gorythmic", "Pyrobut", "Lézargus"
    ],
    tresRare: [
         "Éthernatos"
    ],
    legendaire: [
        "Zacian", "Zamazenta", "Éthernatos", "Wushours", "Shifours", 
        "Regieleki", "Regidrago", "Sylveroy", "Blizzeval", "Spectreval",
        "Artikodin de Galar", "Électhor de Galar", "Sulfura de Galar"
    ]
};

const LISTE_PALDEA = {
    commun: [
        "Gourmelet", "Tissenboule", "Lilliterelle", "Compagnol", "Pâtachiot",
        "Olivini", "Selutin", "Zapétrel", "Grondogue", "Virovent",
        "Terracool", "Taupikeau", "Flamenroule", "Pohm",
        "Axoloto de Paldea"
    ],
    peuCommun: [
        "Fragroin", "Filentrappe", "Gambex", "Pohmotte", "Famignol",
        "Briochien", "Olivado", "Amassel", "Fulgulairo", "Dogrino",
        "Gribouraigne", "Tag-Tag", "Virevorreur", "Terracruel", "Pimito",
        "Léboulérou", "Flotillon", "Forgerette", "Triopikeau", "Lestombaile",
        "Vrombi", "Ferdeter", "Toutombe", "Piétacé", "Délestin", "Terraiste",
        "Tauros de Paldea"
    ],
    rare: [
        "Poussacha", "Matourgeon", "Miascarade", "Chochodile", "Crocogril",
        "Flâmigator", "Coiffeton", "Canarbello", "Palmaval", "Pohmarmotte",
        "Arboliva", "Gigansel", "Têtampoule", "Ampibidou", "Craparoi",
        "Scovilain", "Bérasca", "Cléopsytra", "Forgella", "Dofin",
        "Vrombotor", "Motorizard", "Germéclat", "Tomberro", "Balbalèze",
        "Oyacata", "Nigirigon", "Courrousinge", "Farigiraf", "Deusolourdo",
        "Pomdramour", "Polchageist"
    ],
    tresRare: [
        "Tapatoès", "Charbambin", "Carmadura", "Malvalame", "Forgelina",
        "Superdofin", "Floréclat", "Scalpereur", "Frigodo", "Cryodo",
        "Glaivodo", "Mordudor", "Gromago", "Fort-Ivoire", "Hurle-Queue",
        "Fongus-Furie", "Flotte-Mèche", "Rampe-Ailes", "Pelage-Sablé",
        "Roue-de-Fer", "Hotte-de-Fer", "Paume-de-Fer", "Têtes-de-Fer",
        "Mite-de-Fer", "Épine-de-Fer", "Pondralugon", "Pomdorochi"
    ],
    legendaire: [
        "Rugit-Lune", "Garde-de-Fer", "Chongjian", "Baojian", "Dinglu",
        "Yuyu", "Koraidon", "Miraidon", "Serpente-Eau", "Vert-de-Fer",
        "Félicanis", "Fortusimia", "Favianos", "Ogerpon", "Feu-Perçant",
        "Ire-Foudre", "Roc-de-fer", "Chef-de-fer", "Terapagos", "Pêchaminus"
    ]
};

// ========================================================================== //
//                    DICTIONNAIRE COMPLET DES ÉVOLUTIONS                     //
// ========================================================================== //
const EVOLUTIONS = {
    
"Bulbizarre":{nextForm:"Herbizarre",condition:"level",levelNeeded: 16},"Herbizarre":{nextForm:"Florizarre",condition:"level",levelNeeded: 32},
"Salamèche":{nextForm:"Reptincel",condition:"level",levelNeeded: 16},"Reptincel":{nextForm:"Dracaufeu",condition:"level",levelNeeded: 36},
"Carapuce":{nextForm:"Carabaffe",condition:"level",levelNeeded: 16},"Carabaffe":{nextForm:"Tortank",condition:"level",levelNeeded: 36},
"Chenipan":{nextForm:"Chrysacier",condition:"level",levelNeeded: 7},"Chrysacier":{nextForm:"Papilusion",condition:"level",levelNeeded: 10},
"Aspicot":{nextForm:"Coconfort",condition:"level",levelNeeded: 7},"Coconfort":{nextForm:"Dardargnan",condition:"level",levelNeeded: 10},
"Roucool":{nextForm:"Roucoups",condition:"level",levelNeeded: 18},"Roucoups":{nextForm:"Roucarnage",condition:"level",levelNeeded: 36},
"Rattata":{nextForm:"Rattatac",condition:"level",levelNeeded: 20},
"Piafabec":{nextForm:"Rapasdepic",condition:"level",levelNeeded: 20},
"Abo":{nextForm:"Arbok",condition:"level",levelNeeded: 22},
"Pichu":{nextForm:"Pikachu",condition:"item",itemNeeded:"ballonBonheur"},"Pikachu":{nextForm:"Raichu",condition:"item",itemNeeded:"pierreFoudre"},
"Sabelette": { nextForm: "Sablaireau", condition: "level", levelNeeded: 22 },
"Nidoran♀": { nextForm: "Nidorina", condition: "level", levelNeeded: 16 },"Nidorina":{nextForm:"Nidoqueen",condition:"item",itemNeeded:"pierreLune"},
"Nidoran♂": { nextForm: "Nidorino", condition: "level", levelNeeded: 16 },"Nidorino":{nextForm:"Nidoking",condition:"item",itemNeeded:"pierreLune"},
"Mélo":{nextForm:"Mélofée",condition:"item",itemNeeded:"ballonBonheur"},"Mélofée":{nextForm:"Mélodelfe",condition:"item",itemNeeded:"pierreLune"},
"Goupix":{nextForm:"Feunard",condition:"item",itemNeeded:"pierreFeu"},
"Toudoudou":{nextForm:"Rondoudou",condition:"item",itemNeeded:"ballonBonheur"},"Rondoudou":{nextForm:"Grodoudou",condition:"item",itemNeeded:"pierreLune"},
"Nosferapti": { nextForm: "Nosferalto", condition: "level", levelNeeded: 22 },"Nosferalto":{nextForm:"Nostenfer",condition:"item",itemNeeded:"ballonBonheur"},
"Mystherbe":{nextForm:"Ortide",condition:"level",levelNeeded: 21},"Ortide":{nextForm:["Rafflesia","Joliflor"],condition:["item", "item"],itemNeeded:["pierrePlante","pierreSoleil"]},
"Paras":{nextForm:"Parasect",condition:"level",levelNeeded: 24}, 
"Mimitoss":{nextForm:"Aéromite",condition:"level",levelNeeded: 31},
"Taupiqueur":{nextForm:"Triopikeur",condition:"level",levelNeeded: 26},
"Psykokwak":{nextForm:"Akwakwak",condition:"level",levelNeeded: 33},
"Miaouss":{nextForm:"Persian",condition:"level",levelNeeded: 28},
"Férosinge":{nextForm:"Colossinge",condition:"level",levelNeeded: 28},"Colossinge":{nextForm:"Courrousinge",condition:"item",itemNeeded:"ctPoingdeColère"},
"Caninos":{nextForm:"Arcanin",condition:"item",itemNeeded:"pierreFeu"},
"Ptitard":{nextForm:"Têtarte",condition:"level",levelNeeded: 25},"Têtarte":{nextForm:["Tartard","Tarpaud"],condition:["item", "item"],itemNeeded:["pierreEau","rocheRoyale"]},
"Abra":{nextForm:"Kadabra",condition:"level",levelNeeded: 16},"Kadabra":{nextForm:"Alakazam",condition:"item",itemNeeded:"cableLien"},
"Machoc":{nextForm:"Machopeur",condition:"level",levelNeeded: 28},"Machopeur":{nextForm:"Mackogneur",condition:"item",itemNeeded:"cableLien"},
"Chétiflor":{nextForm:"Boustiflor",condition:"level",levelNeeded: 21},"Boustiflor":{nextForm:"Empiflor",condition:"item",itemNeeded:"pierrePlante"},
"Tentacool":{nextForm:"Tentacruel",condition:"level",levelNeeded: 30},
"Racaillou":{nextForm:"Gravalanch",condition:"level",levelNeeded: 25},"Gravalanch":{nextForm:"Grolem",condition:"item",itemNeeded:"cableLien"},
"Ponyta":{nextForm:"Galopa",condition:"level",levelNeeded: 40},
"Ramoloss":{nextForm:["Flagadoss","Roigada"],condition:["level", "item"], levelNeeded: [37, 0],itemNeeded:["none","rocheRoyale"]},
"Magnéti":{nextForm:"Magnéton",condition:"level",levelNeeded: 30},"Magnéton":{nextForm:"Magnézone",condition:"item",itemNeeded:"pierreFoudre"},
"Doduo":{nextForm:"Dodrio",condition:"level",levelNeeded: 31},
"Otaria":{nextForm:"Lamantine",condition:"level",levelNeeded: 34},
"Tadmorv":{nextForm:"Grotadmorv",condition:"level",levelNeeded: 38},
"Kokiyas":{nextForm:"Crustabri",condition:"item",itemNeeded:"pierreEau"},
"Fantominus":{nextForm:"Spectrum",condition:"level",levelNeeded: 25},"Spectrum":{nextForm:"Ectoplasma",condition:"item",itemNeeded:"cableLien"},
"Onix":{nextForm:"Steelix",condition:"item",itemNeeded:"peauMetal"},
"Soporifik":{nextForm:"Hypnomade",condition:"level",levelNeeded: 26},
"Krabby":{nextForm:"Krabboss",condition:"level",levelNeeded: 28},
"Voltorbe":{nextForm:"Électrode",condition:"level",levelNeeded: 30},
"Noeunoeuf":{nextForm:"Noadkoko",condition:"item",itemNeeded:"pierrePlante"},
"Osselait":{nextForm:"Ossatueur",condition:"level",levelNeeded: 28},
"Debugant":{nextForm:["Kicklee","Tygnon","Kapoera"],condition:["item", "item","level"], levelNeeded: [0, 0, 20],itemNeeded:["ctBalayette","ctMachPunch", "none"]},
"Excelangue":{nextForm:"Coudlangue",condition:"item",itemNeeded:"ctRoulade"},
"Smogo":{nextForm:"Smogogo",condition:"level",levelNeeded: 35},
"Rhinocorne":{nextForm:"Rhinoféros",condition:"level",levelNeeded: 42},"Rhinoféros":{nextForm:"Rhinastoc",condition:"item",itemNeeded:"protecteur"},
"Ptitravi":{nextForm:"Leveinard",condition:"item",itemNeeded:"pierreOvale"},"Leveinard":{nextForm:"Leuphorie",condition:"item",itemNeeded:"ballonBonheur"},
"Saquedeneu":{nextForm:"Bouldeneu",condition:"item",itemNeeded:"ctPouvoirAntique"},
"Hypotrempe":{nextForm:"Hypocéan",condition:"level",levelNeeded: 32},"Hypocéan":{nextForm:"Hyporoi",condition:"item",itemNeeded:"ecailleDraco"},
"Poissirène":{nextForm:"Poissoroy",condition:"level",levelNeeded: 33},
"Stari":{nextForm:"Staross",condition:"item",itemNeeded:"pierreEau"},
"Mime Jr":{nextForm:"M.Mime",condition:"item",itemNeeded:"ctCopie"},"M.Mime":{nextForm:"M.Glaquette",condition:"item",itemNeeded:"encensBizarre"},
"Insécateur":{nextForm:["Cizayox","Hachécateur"],condition:["item", "item"],itemNeeded:["peauMetal","obsidienne"]},
"Lippouti":{nextForm:"Lippoutou",condition:"level",levelNeeded: 30},
"Élekid":{nextForm:"Élektek",condition:"level",levelNeeded: 30},"Élektek":{nextForm:"Élekable",condition:"item",itemNeeded:"électriseur"},
"Magby":{nextForm:"Magmar",condition:"level",levelNeeded: 30},"Magmar":{nextForm:"Maganon",condition:"item",itemNeeded:"magmariseur"},
"Magicarpe":{nextForm:"Léviator",condition:"level",levelNeeded: 20},
"Évoli":{nextForm:["Aquali","Voltali","Pyroli","Mentali","Noctali","Phyllali","Givrali","Nymphali"],condition:["item", "item","item", "item","item", "item","item", "item"],itemNeeded:["pierreEau","pierreFoudre","pierreFeu","pierreSoleil","pierreNuit","pierrePlante","pierreGlace","ballonBonheur"]},
"Porygon":{nextForm:"Porygon2",condition:"item",itemNeeded:"améliorator"},"Porygon2":{nextForm:"Porygon-Z",condition:"item",itemNeeded:"cdDouteux"},
"Amonita":{nextForm:"Amonistar",condition:"level",levelNeeded: 40},
"Kabuto":{nextForm:"Kabutops",condition:"level",levelNeeded: 40},
"Goinfrex":{nextForm:"Ronflex",condition:"item",itemNeeded:"ballonBonheur"},
"Minidraco":{nextForm:"Draco",condition:"level",levelNeeded: 30},"Draco":{nextForm:"Dracolosse",condition:"level",levelNeeded: 55},

//2g
"Germignon":{nextForm:"Macronium",condition:"level",levelNeeded: 16},"Macronium":{nextForm:"Méganium",condition:"level",levelNeeded: 32},
"Héricendre":{nextForm:"Feurisson",condition:"level",levelNeeded: 17},"Feurisson":{nextForm:"Typhlosion",condition:"level",levelNeeded: 36},
"Kaiminus":{nextForm:"Crocrodil",condition:"level",levelNeeded: 18},"Crocrodil":{nextForm:"Aligatueur",condition:"level",levelNeeded: 30},
"Fouinette":{nextForm:"Fouinard",condition:"level",levelNeeded: 15},
"Hoothoot":{nextForm:"Noarfang",condition:"level",levelNeeded: 20},
"Coxy":{nextForm:"Coxyclaque",condition:"level",levelNeeded: 18},
"Mimigal":{nextForm:"Migalos",condition:"level",levelNeeded: 22},
"Loupio":{nextForm:"Lanturn",condition:"level",levelNeeded: 27},
"Togepi":{nextForm:"Togetic",condition:"item",itemNeeded:"ballonBonheur"},"Togetic":{nextForm:"Togekiss",condition:"item",itemNeeded:"pierreEclat"},
"Natu":{nextForm:"Xatu",condition:"level",levelNeeded: 25},
"Wattouat":{nextForm:"Lainergie",condition:"level",levelNeeded: 15},"Lainergie":{nextForm:"Pharamp",condition:"level",levelNeeded: 30},
"Azurill":{nextForm:"Marill",condition:"item",itemNeeded:"ballonBonheur"},"Marill":{nextForm:"Azumarill",condition:"level",levelNeeded: 18},
"Manzaï":{nextForm:"Simularbre",condition:"item",itemNeeded:"ctCopie"},
"Granivol":{nextForm:"Floravol",condition:"level",levelNeeded: 18},"Floravol":{nextForm:"Cotovol",condition:"level",levelNeeded: 30},
"Capumain":{nextForm:"Capidextre",condition:"item",itemNeeded:"ctCoupDouble"},
"Tournegrin":{nextForm:"Heliatronc",condition:"item",itemNeeded:"pierreSoleil"},
"Yanma":{nextForm:"Yanmega",condition:"item",itemNeeded:"ctPouvoirAntique"},
"Axoloto":{nextForm:"Maraiste",condition:"level",levelNeeded: 25},
"Cornèbre":{nextForm:"Corboss",condition:"item",itemNeeded:"pierreNuit"},
"Feuforêve":{nextForm:"Magirêve",condition:"item",itemNeeded:"pierreNuit"},
"Okéoké":{nextForm:"Qulbutoké",condition:"level",levelNeeded: 15},
"Girafarig":{nextForm:"Farigiraf",condition:"item",itemNeeded:"ctDoubleLaser"},
"Pomdepik":{nextForm:"Forretress",condition:"level",levelNeeded: 31},
"Insolourdo":{nextForm:"Deusolourdo",condition:"item",itemNeeded:"ctHyperceuse"},
"Scorplane":{nextForm:"Scorvol",condition:"item",itemNeeded:"crocRasoir"},
"Snubbull":{nextForm:"Granbull",condition:"level",levelNeeded: 23},
"Farfuret":{nextForm:"Dimoret",condition:"item",itemNeeded:"griffeRasoir"},
"Teddiursa":{nextForm:"Ursaring",condition:"level",levelNeeded: 30},"Ursaring":{nextForm:"Ursaking",condition:"item",itemNeeded:"blocDeTourbe"},
"Limagma":{nextForm:"Volcaropod",condition:"level",levelNeeded: 38},
"Marcacrin":{nextForm:"Cochignon",condition:"level",levelNeeded: 33},"Cochingon":{nextForm:"Mammochon",condition:"item",itemNeeded:"ctPouvoirAntique"},
"Rémoraid":{nextForm:"Octillery",condition:"level",levelNeeded: 25},
"Babimanta":{nextForm:"Démanta",condition:"item",itemNeeded:"poupéePokemon"},
"Malosse":{nextForm:"Démolosse",condition:"level",levelNeeded: 24},
"Phanpy":{nextForm:"Donphan",condition:"level",levelNeeded: 25},
"Cerfrousse":{nextForm:"Cerbyllin",condition:"item",itemNeeded:"ctSprintBouclier"},
"Embrylex":{nextForm:"Ymphect",condition:"level",levelNeeded: 30},"Ymphect":{nextForm:"Tyranocif",condition:"level",levelNeeded: 55},

//3g
"Arcko":{nextForm:"Massko",condition:"level",levelNeeded: 16},"Massko":{nextForm:"Jungko",condition:"level",levelNeeded: 36},
"Poussifeu":{nextForm:"Galifeu",condition:"level",levelNeeded: 16},"Galifeu":{nextForm:"Braségali",condition:"level",levelNeeded: 36},
"Gobou":{nextForm:"Flobio",condition:"level",levelNeeded: 16},"Flobio":{nextForm:"Laggron",condition:"level",levelNeeded: 36},
"Medhyèna":{nextForm:"Grahyèna",condition:"level",levelNeeded: 18},
"Zigzaton":{nextForm:"Linéon",condition:"level",levelNeeded: 20},
"Chenipotte":{nextForm:["Armulys","Blindalys"],condition:["item", "item"],itemNeeded:["rubanSoleil","rubanLune"]},"Armulys":{nextForm:"Charmillon",condition:"level",levelNeeded: 10},"Blindalys":{nextForm:"Papinox",condition:"level",levelNeeded: 10},
"Nénupiot":{nextForm:"Lombre",condition:"level",levelNeeded: 14},"Lombre":{nextForm:"Ludicolo",condition:"item",itemNeeded:"pierreEau"},
"Grainipiot":{nextForm:"Pifeuil",condition:"level",levelNeeded: 14},"Pifeuil":{nextForm:"Tengalice",condition:"item",itemNeeded:"pierrePlante"},
"Nirondelle":{nextForm:"Hélédelle",condition:"level",levelNeeded: 22},
"Goélise":{nextForm:"Békipan",condition:"level",levelNeeded: 25},
"Tarsal":{nextForm:"Kirlia",condition:"level",levelNeeded: 16},"Kirlia":{nextForm:["Gardevoir","Gallame"],condition:["level", "item"], levelNeeded: [30, 0],itemNeeded:["none","pierreAube"]},
"Arakdo":{nextForm:"Maskadra",condition:"level",levelNeeded: 22},
"Balignon":{nextForm:"Chapignon",condition:"level",levelNeeded: 23},
"Paracool":{nextForm:"Vigoroth",condition:"level",levelNeeded: 18},"Vigoroth":{nextForm:"Monaflémit",condition:"level",levelNeeded: 36},
"Ningale": { nextForm: "Ninjack", condition: "level", levelNeeded: 20, bonusEvolution: { form: "Munja", itemNeeded: "pokeball" } },
"Chuchmur":{nextForm:"Ramboum",condition:"level",levelNeeded: 20},"Ramboum":{nextForm:"Brouhabam",condition:"level",levelNeeded: 40},
"Makuhita":{nextForm:"Hariyama",condition:"level",levelNeeded: 24},
"Tarinor":{nextForm:"Tarinorme",condition:"item",itemNeeded:"pierreFoudre"},
"Skitty":{nextForm:"Delcatty",condition:"item",itemNeeded:"pierreLune"},
"Galekid":{nextForm:"Galegon",condition:"level",levelNeeded: 32},"Galegon":{nextForm:"Galeking",condition:"level",levelNeeded: 42},
"Rozbouton":{nextForm:"Rosélia",condition:"item",itemNeeded:"ballonBonheur"},"Rosélia":{nextForm:"Roserade",condition:"item",itemNeeded:"pierreEclat"},
"Gloupti":{nextForm:"Avaltout",condition:"level",levelNeeded: 26},
"Carvanha":{nextForm:"Sharpedo",condition:"level",levelNeeded: 26},
"Wailmer":{nextForm:"Wailord",condition:"level",levelNeeded: 40},
"Chamallot":{nextForm:"Camérupt",condition:"level",levelNeeded: 33},
"Spoink":{nextForm:"Groret",condition:"level",levelNeeded: 32},
"Kraknoix":{nextForm:"Vibraninf",condition:"level",levelNeeded: 35},"Vibraninf":{nextForm:"Libégon",condition:"level",levelNeeded: 45},
"Cacnea":{nextForm:"Cacturne",condition:"level",levelNeeded: 32},
"Tylton":{nextForm:"Altaria",condition:"level",levelNeeded: 35},
"Barloche":{nextForm:"Barbicha",condition:"level",levelNeeded: 30},
"Écrapince":{nextForm:"Colhomard",condition:"level",levelNeeded: 30},
"Balbuto":{nextForm:"Kaorine",condition:"level",levelNeeded: 36},
"Lilia":{nextForm:"Vacilys",condition:"level",levelNeeded: 40},
"Anorith":{nextForm:"Armaldo",condition:"level",levelNeeded: 40},
"Barpau":{nextForm:"Milobellus",condition:"item",itemNeeded:"belEcaille"},
"Polichombr":{nextForm:"Branette",condition:"level",levelNeeded: 37},
"Skelénox":{nextForm:"Teraclope",condition:"level",levelNeeded: 37},"Teraclope":{nextForm:"Noctunoir",condition:"item",itemNeeded:"tissuFauche"},
"Korillon":{nextForm:"Éoko",condition:"item",itemNeeded:"ballonBonheur"},
"Stalgamin":{nextForm:["Oniglali","Momartik"],condition:["level", "item"], levelNeeded: [42, 0],itemNeeded:["none","pierreAube"]},
"Obalie":{nextForm:"Phogleur",condition:"level",levelNeeded: 32},"Phogleur":{nextForm:"Kaimorse",condition:"level",levelNeeded: 44},
"Coquiperl":{nextForm:["Serpang","Rosabyss"],condition:["item", "item"],itemNeeded:["dentOcéan","ecailleOcéan"]},
"Draby":{nextForm:"Drackhaus",condition:"level",levelNeeded: 30},"Drackhaus":{nextForm:"Drattak",condition:"level",levelNeeded: 50},
"Terhal":{nextForm:"Métang",condition:"level",levelNeeded: 20},"Métang":{nextForm:"Métalosse",condition:"level",levelNeeded: 45},

//4g
"Tortipouss":{nextForm:"Boskara",condition:"level",levelNeeded: 18},"Boskara":{nextForm:"Torterra",condition:"level",levelNeeded: 32},
"Ouisticram":{nextForm:"Chimpenfeu",condition:"level",levelNeeded: 14},"Chimpenfeu":{nextForm:"Simiabraz",condition:"level",levelNeeded: 36},
"Tiplouf":{nextForm:"Prinplouf",condition:"level",levelNeeded: 16},"Prinplouf":{nextForm:"Pingoléon",condition:"level",levelNeeded: 36},
"Étourmi":{nextForm:"Étourvol",condition:"level",levelNeeded: 14},"Étourvol":{nextForm:"Étouraptor",condition:"level",levelNeeded: 34},
"Keunotor":{nextForm:"Castorno",condition:"level",levelNeeded: 15},
"Crikzik":{nextForm:"Mélokrik",condition:"level",levelNeeded: 10},
"Lixy":{nextForm:"Luxio",condition:"level",levelNeeded: 15},"Luxio":{nextForm:"Luxray",condition:"level",levelNeeded: 30},
"Kranidos":{nextForm:"Charkos",condition:"level",levelNeeded: 30},
"Dinoclier":{nextForm:"Bastiodon",condition:"level",levelNeeded: 30},
"Cheniti":{nextForm:["Papilord","Cheniselle"],condition:["item", "item"],itemNeeded:["rubanSoleil","rubanLune"]},
"Apitrini":{nextForm:"Apireine",condition:"level",levelNeeded: 21},
"Mustébouée":{nextForm:"Mustéflott",condition:"level",levelNeeded: 26},
"Ceribou":{nextForm:"Ceriflor",condition:"level",levelNeeded: 25},
"Sancoki":{nextForm:"Tritosor",condition:"level",levelNeeded: 30},
"Baudrive":{nextForm:"Grodrive",condition:"level",levelNeeded: 28},
"Laporeille":{nextForm:"Lockpin",condition:"item",itemNeeded:"ballonBonheur"},
"Chaglam":{nextForm:"Chaffreux",condition:"level",levelNeeded: 38},
"Moufouette":{nextForm:"Moufflair",condition:"level",levelNeeded: 34},
"Archéomire":{nextForm:"Archéodong",condition:"level",levelNeeded: 33},
"Griknot":{nextForm:"Carmache",condition:"level",levelNeeded: 24},"Carmache":{nextForm:"Carchacrok",condition:"level",levelNeeded: 48},
"Riolu":{nextForm:"Lucario",condition:"item",itemNeeded:"ballonBonheur"},
"Hippopotas":{nextForm:"Hippodocus",condition:"level",levelNeeded: 34},
"Rapion":{nextForm:"Drascore",condition:"level",levelNeeded: 40},
"Cradopaud":{nextForm:"Coatox",condition:"level",levelNeeded: 37},
"Écayon":{nextForm:"Luminéon",condition:"level",levelNeeded: 31},
"Blizzi":{nextForm:"Blizzaroi",condition:"level",levelNeeded: 40},

//5G
"Vipélierre":{nextForm:"Lianaja",condition:"level",levelNeeded: 17},"Lianaja":{nextForm:"Majaspic",condition:"level",levelNeeded: 36},
"Gruikui":{nextForm:"Grotichon",condition:"level",levelNeeded: 17},"Grotichon":{nextForm:"Roitiflam",condition:"level",levelNeeded: 36},
"Moustillon":{nextForm:"Mateloutre",condition:"level",levelNeeded: 17},"Mateloutre":{nextForm:"Clamiral",condition:"level",levelNeeded: 36},
"Ratentif":{nextForm:"Miradar",condition:"level",levelNeeded: 20},
"Ponchiot":{nextForm:"Ponchien",condition:"level",levelNeeded: 16},"Ponchien":{nextForm:"Mastouffe",condition:"level",levelNeeded: 32},
"Chacripan":{nextForm:"Léopardus",condition:"level",levelNeeded: 20},
"Feuillajou":{nextForm:"Feuiloutan",condition:"item",itemNeeded:"pierrePlante"},
"Flamajou":{nextForm:"Flamoutan",condition:"item",itemNeeded:"pierreFeu"},
"Flotajou":{nextForm:"Flotoutan",condition:"item",itemNeeded:"pierreEau"},
"Munna":{nextForm:"Mushana",condition:"item",itemNeeded:"pierreLune"},
"Poichigeon":{nextForm:"Colombeau",condition:"level",levelNeeded: 21},"Colombeau":{nextForm:"Déflaison",condition:"level",levelNeeded: 32},
"Zébribron":{nextForm:"Zéblitz",condition:"level",levelNeeded: 27},
"Nodulithe":{nextForm:"Géolithe",condition:"level",levelNeeded: 25},"Géolithe":{nextForm:"Gigalithe",condition:"item",itemNeeded:"cableLien"},
"Chovsourir":{nextForm:"Rhinolove",condition:"item",itemNeeded:"ballonBonheur"},
"Rototaupe":{nextForm:"Minotaupe",condition:"level",levelNeeded: 31},
"Charpenti":{nextForm:"Ouvrifier",condition:"level",levelNeeded: 25},"Ouvrifier":{nextForm:"Bétochef",condition:"item",itemNeeded:"cableLien"},
"Tritonde":{nextForm:"Batracné",condition:"level",levelNeeded: 25},"Batracné":{nextForm:"Crapustule",condition:"level",levelNeeded: 36},
"Larveyette":{nextForm:"Couverdure",condition:"level",levelNeeded: 20},"Couverdure":{nextForm:"Manternel",condition:"item",itemNeeded:"ballonBonheur"},
"Venipatte":{nextForm:"Scobolide",condition:"level",levelNeeded: 22},"Scobolide":{nextForm:"Brutapode",condition:"level",levelNeeded: 30},
"Doudouvet":{nextForm:"Farfaduvet",condition:"item",itemNeeded:"pierreSoleil"},
"Chlorobule":{nextForm:"Fragilady",condition:"item",itemNeeded:"pierreSoleil"},
"Mascaïman":{nextForm:"Escroco",condition:"level",levelNeeded: 29},"Escroco":{nextForm:"Crocorible",condition:"level",levelNeeded: 40},
"Darumarond":{nextForm:"Darumacho",condition:"level",levelNeeded: 35},
"Crabicoque":{nextForm:"Crabaraque",condition:"level",levelNeeded: 34},
"Baggiguane":{nextForm:"Baggaïd",condition:"level",levelNeeded: 39},
"Tutafeh":{nextForm:"Tutankafer",condition:"level",levelNeeded: 34},
"Carapagos":{nextForm:"Mégapagos",condition:"level",levelNeeded: 37},
"Arkéapti":{nextForm:"Aéroptéryx",condition:"level",levelNeeded: 37},
"Zorua":{nextForm:"Zoroark",condition:"level",levelNeeded: 30},
"Chinchidou":{nextForm:"Pashmilla",condition:"item",itemNeeded:"pierreEclat"},
"Scrutella":{nextForm:"Mesmérella",condition:"level",levelNeeded: 32},"Mesmérella":{nextForm:"Sidérella",condition:"level",levelNeeded: 41},
"Nucléos":{nextForm:"Méios",condition:"level",levelNeeded: 32},"Méios":{nextForm:"Symbios",condition:"level",levelNeeded: 41},
"Couaneton":{nextForm:"Lakmécygne",condition:"level",levelNeeded: 35},
"Sorbébé":{nextForm:"Sorboul",condition:"level",levelNeeded: 35},"Sorboul":{nextForm:"Sorboulboul",condition:"level",levelNeeded: 47},
"Vivaldaim":{nextForm:"Haydaim",condition:"level",levelNeeded: 34},
"Carabing":{nextForm:"Lançargot",condition:"item",itemNeeded:"cableLien"},
"Trompignon":{nextForm:"Gaulet",condition:"level",levelNeeded: 39},
"Viskuse":{nextForm:"Moyade",condition:"level",levelNeeded: 40},
"Statitik":{nextForm:"Mygavolt",condition:"level",levelNeeded: 36},
"Grindur":{nextForm:"Noacier",condition:"level",levelNeeded: 40},
"Tic":{nextForm:"Clic",condition:"level",levelNeeded: 38},"Clic":{nextForm:"Cliticlic",condition:"level",levelNeeded: 49},
"Anchwatt":{nextForm:"Lampéroie",condition:"level",levelNeeded: 34},"Lampéroie":{nextForm:"Ohmassacre",condition:"item",itemNeeded:"pierreFoudre"},
"Lewsor":{nextForm:"Neitram",condition:"level",levelNeeded: 42},
"Funécire":{nextForm:"Mélancolux",condition:"level",levelNeeded: 34},"Mélancolux":{nextForm:"Lugulabre",condition:"item",itemNeeded:"pierreNuit"},
"Coupenotte":{nextForm:"Incisache",condition:"level",levelNeeded: 38},"Incisache":{nextForm:"Tranchodon",condition:"level",levelNeeded: 48},
"Polarhume":{nextForm:"Polagriffe",condition:"level",levelNeeded: 37},
"Escargaume":{nextForm:"Limaspeed",condition:"item",itemNeeded:"cableLien"},
"Kungfouine":{nextForm:"Shaofouine",condition:"level",levelNeeded: 50},
"Gringolem":{nextForm:"Golemastoc",condition:"level",levelNeeded: 43},
"Scalpion":{nextForm:"Scalproie",condition:"level",levelNeeded: 52},"Scalproie":{nextForm:"Scalpereur",condition:"item",itemNeeded:"emblèmeDuGénéral"},
"Furaiglon":{nextForm:"Gueriaigle",condition:"level",levelNeeded: 54},
"Vostourno":{nextForm:"Vaututrice",condition:"level",levelNeeded: 54},
"Solochi":{nextForm:"Diamat",condition:"level",levelNeeded: 50},"Diamat":{nextForm:"Trioxhydre",condition:"level",levelNeeded: 64},
"Pyronille":{nextForm:"Pyrax",condition:"level",levelNeeded: 59},

//6G
"Marisson":{nextForm:"Boguérisse",condition:"level",levelNeeded: 16},"Boguérisse":{nextForm:"Blindepique",condition:"level",levelNeeded: 36},
"Feunnec":{nextForm:"Roussil",condition:"level",levelNeeded: 16},"Roussil":{nextForm:"Goupelin",condition:"level",levelNeeded: 36},
"Grenousse":{nextForm:"Croâporal",condition:"level",levelNeeded: 16},"Croâporal":{nextForm:"Amphinobi",condition:"level",levelNeeded: 36},
"Sapereau":{nextForm:"Excavarenne",condition:"level",levelNeeded: 20},
"Passerouge":{nextForm:"Braisillon",condition:"level",levelNeeded: 17},"Braisillon":{nextForm:"Flambusard",condition:"level",levelNeeded: 35},
"Lépidonille":{nextForm:"Pérégrain",condition:"level",levelNeeded: 9},"Pérégrain":{nextForm:"Prismillon",condition:"level",levelNeeded: 12},
"Hélionceau":{nextForm:"Némelios",condition:"level",levelNeeded: 35},
"Flabébé":{nextForm:"Floette",condition:"level",levelNeeded: 19},"Floette":{nextForm:"Florges",condition:"item",itemNeeded:"pierreEclat"},
"Cabriolaine":{nextForm:"Chevroum",condition:"level",levelNeeded: 32},
"Pandespiègle":{nextForm:"Pandarbare",condition:"level",levelNeeded: 32},
"Psytigri":{nextForm:"Mistigrix",condition:"level",levelNeeded: 25},
"Monorpale":{nextForm:"Dimoclès",condition:"level",levelNeeded: 35},"Dimoclès":{nextForm:"Exagide",condition:"item",itemNeeded:"pierreNuit"},
"Fluvetin":{nextForm:"Cocotine",condition:"item",itemNeeded:"sachetSenteur"},
"Sucroquin":{nextForm:"Cupcanaille",condition:"item",itemNeeded:"chantiBonbon"},
"Sepiatop":{nextForm:"Sepiatrace",condition:"level",levelNeeded: 30},
"Opermine":{nextForm:"Golgopathe",condition:"level",levelNeeded: 39},
"Venalgue":{nextForm:"Kravarech",condition:"level",levelNeeded: 48},
"Flingouste":{nextForm:"Gamblast",condition:"level",levelNeeded: 37},
"Galvaran":{nextForm:"Iguolta",condition:"item",itemNeeded:"pierreSoleil"},
"Ptyranidur":{nextForm:"Rexilluis",condition:"level",levelNeeded: 39},
"Amagara":{nextForm:"Dragmara",condition:"level",levelNeeded: 39},
"Mucuscule":{nextForm:"Colimucus",condition:"level",levelNeeded: 40},"Colimucus":{nextForm:"Muplodocus",condition:"level",levelNeeded: 50},
"Brocélôme":{nextForm:"Desséliande",condition:"item",itemNeeded:"cableLien"},
"Pitrouille":{nextForm:"Banshitrouye",condition:"item",itemNeeded:"cableLien"},
"Grelaçon":{nextForm:"Séracrawl",condition:"level",levelNeeded: 37},
"Sonistrelle":{nextForm:"Bruyverne",condition:"level",levelNeeded: 48},

//7G
"Brindibou":{nextForm:"Efflèche",condition:"level",levelNeeded: 17},"Efflèche":{nextForm:"Archéduc",condition:"level",levelNeeded: 34},
"Flamiaou":{nextForm:"Matoufeu",condition:"level",levelNeeded: 17},"Matoufeu":{nextForm:"Félinferno",condition:"level",levelNeeded: 34},
"Otaquin":{nextForm:"Otarlette",condition:"level",levelNeeded: 17},"Otarlette":{nextForm:"Oratoria",condition:"level",levelNeeded: 34},
"Picassaut":{nextForm:"Piclairon",condition:"level",levelNeeded: 14},"Piclairon":{nextForm:"Bazoucan",condition:"level",levelNeeded: 28},
"Manglouton":{nextForm:"Argouste",condition:"level",levelNeeded: 20},
"Larvibule":{nextForm:"Chrysapile",condition:"level",levelNeeded: 20},"Chrysapile":{nextForm:"Lucanon",condition:"item",itemNeeded:"pierreFoudre"},
"Crabagarre":{nextForm:"Crabominable",condition:"item",itemNeeded:"pierreGlace"},
"Bombydou":{nextForm:"Rubombelle",condition:"level",levelNeeded: 25},
"Rocabot":{nextForm:"Lougaroc",condition:"level",levelNeeded: 25},
"Vorastérie":{nextForm:"Prédastérie",condition:"level",levelNeeded: 38},
"Tiboudet":{nextForm:"Bourrinos",condition:"level",levelNeeded: 30},
"Araqua":{nextForm:"Tarenbulle",condition:"level",levelNeeded: 22},
"Mimantis":{nextForm:"Floramantis",condition:"level",levelNeeded: 34},
"Spododo":{nextForm:"Lampignon",condition:"level",levelNeeded: 24},
"Tritox":{nextForm:"Malamandre",condition:"level",levelNeeded: 33},
"Nounourson":{nextForm:"Chelours",condition:"level",levelNeeded: 27},
"Croquine":{nextForm:"Candine",condition:"level",levelNeeded: 18},"Candine":{nextForm:"Sucreine",condition:"item",itemNeeded:"CTÉcrasement"},
"Sovkipou":{nextForm:"Sarmuraï",condition:"level",levelNeeded: 30},
"Bacabouh":{nextForm:"Trépassable",condition:"level",levelNeeded: 42},
"Type:0":{nextForm:"Silvallié",condition:"item",itemNeeded:"ballonBonheur"},
"Bébécaille":{nextForm:"Écaïd",condition:"level",levelNeeded: 35},"Écaïd":{nextForm:"Ékaïser",condition:"level",levelNeeded: 45},
"Cosmog":{nextForm:"Cosmovum",condition:"level",levelNeeded: 43},"Cosmovum": { nextForm: ["Solgaleo", "Lunala"], condition: ["item", "item"], itemNeeded: ["pierreSoleil", "pierreLune"] },
"Vémini":{nextForm:"Mandrillon",condition:"item",itemNeeded:"CTDraco-Choc"},
"Meltan":{nextForm:"Melmetal",condition:"item",itemNeeded:"bonbonMeltan"},

// 8G
"Ouistempo":{nextForm:"Badabouin",condition:"level",levelNeeded: 16},"Badabouin":{nextForm:"Gorythmic",condition:"level",levelNeeded: 35},
"Flambino":{nextForm:"Lapyro",condition:"level",levelNeeded: 16},"Lapyro":{nextForm:"Pyrobut",condition:"level",levelNeeded: 35},
"Larméléon":{nextForm:"Arrozard",condition:"level",levelNeeded: 16},"Arrozard":{nextForm:"Lézargus",condition:"level",levelNeeded: 35},
"Rongourmand":{nextForm:"Rongrigou",condition:"level",levelNeeded: 24},
"Minisange":{nextForm:"Bleuseille",condition:"level",levelNeeded: 18},"Bleuseille":{nextForm:"Corvaillus",condition:"level",levelNeeded: 38},
"Larvadar":{nextForm:"Coléodôme",condition:"level",levelNeeded: 10},"Coléodôme":{nextForm:"Astronelle",condition:"level",levelNeeded: 30},
"Goupilou":{nextForm:"Roublenard",condition:"level",levelNeeded: 18},
"Tournicoton":{nextForm:"Blancoton",condition:"level",levelNeeded: 20},
"Moumouton":{nextForm:"Moumouflon",condition:"level",levelNeeded: 24},
"Khélocrok":{nextForm:"Torgamord",condition:"level",levelNeeded: 22},
"Voltoutou":{nextForm:"Fulgudog",condition:"level",levelNeeded: 25},
"Charbi":{nextForm:"Wagomine",condition:"level",levelNeeded: 18},"Wagomine":{nextForm:"Monthracite",condition:"level",levelNeeded: 34},
"Verpom": { nextForm: ["Pomdrapi", "Dratatin", "Pomdramour"], condition: ["item", "item", "item"], itemNeeded: ["pommeAcidulée", "pommeSucrée", "pommeNectar"] },"Pomdramour":{nextForm:"Pomdorochi",condition:"item",itemNeeded:"CTDraconique"},
"Dunaja":{nextForm:"Dunaconda",condition:"level",levelNeeded: 36},
"Embrochet":{nextForm:"Hastacuda",condition:"level",levelNeeded: 26},
"Toxizap":{nextForm:"Salarsen",condition:"level",levelNeeded: 30},
"Grillepattes":{nextForm:"Scolocendre",condition:"level",levelNeeded: 28},
"Poulpaf":{nextForm:"Krakos",condition:"item",itemNeeded:"CTProvoc"},
"Théffroi":{nextForm:"Polthégeist",condition:"item",itemNeeded:"théièreFêlée"},
"Bibichut":{nextForm:"Chapotus",condition:"level",levelNeeded: 32},"Chapotus":{nextForm:"Sorcilence",condition:"level",levelNeeded: 42},
"Grimalin":{nextForm:"Fourbelin",condition:"level",levelNeeded: 32},"Fourbelin":{nextForm:"Angoliath",condition:"level",levelNeeded: 42},
"Crèmy":{nextForm:"Charmilly",condition:"item",itemNeeded:"baieSucrée"},
"Frissonille":{nextForm:"Beldeneige",condition:"item",itemNeeded:"ballonBonheur"},
"Charibari":{nextForm:"Pachyradjah",condition:"level",levelNeeded: 34},
"Fantyrm":{nextForm:"Dispareptil",condition:"level",levelNeeded: 50},"Dispareptil":{nextForm:"Lanssorien",condition:"level",levelNeeded: 60},
"Wushours":{nextForm:"Shifours",condition:"item",itemNeeded:"rouleauDesTénèbres"},

// 9G
"Poussacha":{nextForm:"Matourgeon",condition:"level",levelNeeded: 16},"Matourgeon":{nextForm:"Miascarade",condition:"level",levelNeeded: 36},
"Chochodile":{nextForm:"Crocogril",condition:"level",levelNeeded: 16},"Crocogril":{nextForm:"Flâmigator",condition:"level",levelNeeded: 36},
"Coiffeton":{nextForm:"Canarbello",condition:"level",levelNeeded: 16},"Canarbello":{nextForm:"Palmaval",condition:"level",levelNeeded: 36},
"Gourmelet":{nextForm:"Fragroin",condition:"level",levelNeeded: 18},
"Tissenboule":{nextForm:"Filentrappe",condition:"level",levelNeeded: 15},
"Lilliterelle":{nextForm:"Gambex",condition:"level",levelNeeded: 24},
"Pohm":{nextForm:"Pohmotte",condition:"level",levelNeeded: 18},"Pohmotte":{nextForm:"Pohmarmotte",condition:"item",itemNeeded:"pierreFoudre"},
"Compagnol":{nextForm:"Famignol",condition:"level",levelNeeded: 25},
"Pâtachiot":{nextForm:"Briochien",condition:"level",levelNeeded: 26},
"Olivini":{nextForm:"Olivado",condition:"level",levelNeeded: 25},"Olivado":{nextForm:"Arboliva",condition:"level",levelNeeded: 35},
"Selutin":{nextForm:"Amassel",condition:"level",levelNeeded: 24},"Amassel":{nextForm:"Gigansel",condition:"level",levelNeeded: 38},
"Charbambin": { nextForm: ["Carmadura", "Malvalame"], condition: ["item", "item"], itemNeeded: ["armureDeLaFortune", "armureDeLaRancune"] },
"Têtampoule":{nextForm:"Ampibidou",condition:"item",itemNeeded:"pierreFoudre"},
"Zapétrel":{nextForm:"Fulgulairo",condition:"level",levelNeeded: 25},
"Grondogue":{nextForm:"Dogrino",condition:"level",levelNeeded: 30},
"Gribouraigne":{nextForm:"Tag-Tag",condition:"level",levelNeeded: 28},
"Virovent":{nextForm:"Virevorreur",condition:"item",itemNeeded:"pierreNuit"},
"Terracool":{nextForm:"Terracruel",condition:"level",levelNeeded: 30},
"Pimito":{nextForm:"Scovilain",condition:"item",itemNeeded:"pierreFeu"},
"Léboulérou":{nextForm:"Bérasca",condition:"item",itemNeeded:"objetInconnu"},
"Flotillon":{nextForm:"Cléopsytra",condition:"level",levelNeeded: 35},
"Forgerette":{nextForm:"Forgella",condition:"level",levelNeeded: 24},"Forgella":{nextForm:"Forgelina",condition:"level",levelNeeded: 38},
"Taupiqueur":{nextForm:"Triopikeur",condition:"level",levelNeeded: 26},
"Dofin":{nextForm:"Superdofin",condition:"level",levelNeeded: 38},
"Vrombi":{nextForm:"Vrombotor",condition:"level",levelNeeded: 40},
"Germéclat":{nextForm:"Floréclat",condition:"level",levelNeeded: 35},
"Toutombe":{nextForm:"Tomberro",condition:"level",levelNeeded: 30},
"Piétacé":{nextForm:"Balbalèze",condition:"item",itemNeeded:"pierreGlace"},
"Frigodo":{nextForm:"Cryodo",condition:"level",levelNeeded: 35},"Cryodo":{nextForm:"Glaivodo",condition:"level",levelNeeded: 54},
"Mordudor":{nextForm:"Gromago",condition:"item",itemNeeded:"pieceDeMordudor"},
"Polchageist":{nextForm:"Théffroyable",condition:"item",itemNeeded:"bolMedicore"},

// --- ÉVOLUTIONS DES FORMES RÉGIONALES ---
"Rattata d'Alola": { nextForm: "Rattatac d'Alola", condition: "level", levelNeeded: 20 },
"Sabelette d'Alola": { nextForm: "Sablaireau d'Alola", condition: "item", itemNeeded: "pierreGlace" },
"Goupix d'Alola": { nextForm: "Feunard d'Alola", condition: "item", itemNeeded: "pierreGlace" },
"Taupiqueur d'Alola": { nextForm: "Triopikeur d'Alola", condition: "level", levelNeeded: 26 },
"Miaouss d'Alola": { nextForm: "Persian d'Alola", condition: "level", levelNeeded: 28 },
"Racaillou d'Alola": { nextForm: "Gravalanch d'Alola", condition: "level", levelNeeded: 25 },
"Gravalanch d'Alola": { nextForm: "Grolem d'Alola", condition: "item", itemNeeded: "cableLien" },
"Tadmorv d'Alola": { nextForm: "Grotadmorv d'Alola", condition: "level", levelNeeded: 38 },

"Miaouss de Galar": { nextForm: "Berserkatt", condition: "level", levelNeeded: 28 },
"Ponyta de Galar": { nextForm: "Galopa de Galar", condition: "level", levelNeeded: 40 },
"Ramoloss de Galar": { nextForm: ["Flagadoss de Galar", "Roigada de Galar"], condition: ["item", "item"], itemNeeded: ["rocheRoyale", "rocheRoyale"] },
"Canarticho de Galar": { nextForm: "Palarticho", condition: "level", levelNeeded: 35 },
"Corayon de Galar": { nextForm: "Corayôme", condition: "level", levelNeeded: 38 },
"Zigzaton de Galar": { nextForm: "Linéon de Galar", condition: "level", levelNeeded: 20 },
"Linéon de Galar": { nextForm: "Ixon", condition: "level", levelNeeded: 35 },
"Darumarond de Galar": { nextForm: "Darumacho de Galar", condition: "item", itemNeeded: "pierreGlace" },
"Tutafeh de Galar": { nextForm: "Tutétékri", condition: "level", levelNeeded: 34 },

"Axoloto de Paldea": { nextForm: "Terraiste", condition: "level", levelNeeded: 20 }

};

// ==========================================================================
// CONFIGURATION DES OBJETS D'ÉVOLUTION
// ==========================================================================
const ITEMS_CONFIG = {
    // --- OBJETS D'ÉVOLUTION ---
    ctDraconique: { name: "CT Draconique",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    pommeNectar:{ name: "Pomme Nectar",   type:"evolution", image: "https://www.pokepedia.fr/images/0/0b/Miniature_Pomme_Nectar_EV.png", price: 1000, categorie: "evolution" },
    pommeSucrée:{ name: "Pomme Sucrée",   type:"evolution", image: "https://www.pokepedia.fr/images/0/0d/Miniature_Pomme_Sucr%C3%A9e_EV.png", price: 1000, categorie: "evolution" },
    pommeAcidulée:{ name: "Pomme Acidulée",   type:"evolution", image: "https://www.pokepedia.fr/images/4/49/Miniature_Pomme_Acidul%C3%A9e_EV.png", price: 1000, categorie: "evolution" },
    ctProvoc: { name: "CT Provoc",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    objetInconnu:{ name: "Objet Inconnu",   type:"evolution", image: "https://www.pokepedia.fr/images/4/4e/Sprite_Radar_Rocket_GO.png", price: 1000, categorie: "evolution" },
    pieceDeMordudor:{ name: "Pièce de Mordudor",   type:"evolution", image: "https://www.pokepedia.fr/images/e/e3/Miniature_Pi%C3%A8ce_de_Mordudor_LPZA.png", price: 1000, categorie: "evolution" },
    bolMedicore:{ name: "Bol Médicore",   type:"evolution", image: "https://www.pokepedia.fr/images/7/70/Miniature_Bol_M%C3%A9diocre_EV.png", price: 1000, categorie: "evolution" },
    rouleauDesTénèbres:{ name: "Rouleayu des Ténèbres",   type:"evolution", image: "https://www.pokepedia.fr/images/3/39/Miniature_Rouleau_des_T%C3%A9n%C3%A8bres_EV.png", price: 1000, categorie: "evolution" },
    armureDeLaRancune:{ name: "Armure de la Rancune",   type:"evolution", image: "https://www.pokepedia.fr/images/f/f3/Miniature_Armure_de_la_Rancune_LPZA.png", price: 1000, categorie: "evolution" },
    armureDeLaFortune:{ name: "Armure de la Fortune",   type:"evolution", image: "https://www.pokepedia.fr/images/0/06/Miniature_Armure_de_la_Fortune_LPZA.png", price: 1000, categorie: "evolution" },
    bonbonMeltan:   {name:"Bonbon Meltan", type:"evolution", image:"https://www.media.pokekalos.fr/img/pokemon/objets/big/bonbon.png" , price:200, categorie:"evolution"},
    chantiBonbon:   {name:"Chantibonbon", type:"evolution", image:"https://www.pokepedia.fr/images/0/01/Miniature_Chantibonbon_LPZA.png" , price:200, categorie:"evolution"},
    sachetSenteur:   {name:"Sachet Senteur", type:"evolution", image:"https://www.pokepedia.fr/images/f/f4/Miniature_Sachet_Senteur_LPZA.png" , price:2200, categorie:"evolution"},
    emblèmeDuGénéral:   {name:"Emblème du Général", type:"evolution", image:"https://www.pokepedia.fr/images/6/65/Miniature_Embl%C3%A8me_du_G%C3%A9n%C3%A9ral_EV.png" , price:2300, categorie:"evolution"},
    pokeball:    { name: "Pokéball",   type:"evolution", image: "https://www.pokepedia.fr/images/c/cb/Miniature_Pok%C3%A9_Ball_LPZA.png?20251015154747", price: 1000, categorie: "evolution" },
    rubanSoleil:    { name: "Ruban Soleil",   type:"evolution", image: "https://www.pokepedia.fr/images/2/2f/Sprite_Ruban_Soleil_PDMTO.png", price: 1000, categorie: "evolution" },
    rubanLune:    { name: "Ruban Lune",   type:"evolution", image: "https://www.pokepedia.fr/images/d/d7/Sprite_Ruban_Lune_PDMTO.png", price: 1000, categorie: "evolution" },
    poupéePokemon:    { name: "Poupée Pokémon",   type:"evolution", image: "https://www.pokepedia.fr/images/d/d6/Miniature_Poup%C3%A9e_Pok%C3%A9shi_LPA.png", price: 1000, categorie: "evolution" },
    blocDeTourbe:    { name: "Bloc de Tourbe",   type:"evolution", image: "https://www.pokepedia.fr/images/0/09/Miniature_Bloc_de_Tourbe_LPA.png", price: 1000, categorie: "evolution" },
    ctSprintBouclier:    { name: "CT Sprint Bouclier",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctDoubleLaser:    { name: "CT Double Laser",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctHyperceuse:    { name: "CT Hyperceuse",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctCoupDouble:    { name: "CT Coup Double",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    obsidienne:    { name: "Obsidienne",   type:"evolution", image: "https://www.pokepedia.fr/images/9/93/Miniature_Obsidienne_LPZA.png?20251210165637", price: 1000, categorie: "evolution" },
    encensBizarre:    { name: "Encens Bizarre",   type:"evolution", image: "https://www.pokepedia.fr/images/6/63/Sprite_Encens_GO.png", price: 1000, categorie: "evolution" },
    ctDracoChoc:    { name: "CT Draco Choc",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctEcrasement:    { name: "CT Ecrasement",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctCopie:    { name: "CT Copie",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctPouvoirAntique:    { name: "CT Pouvoir Antique",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctRoulade:    { name: "CT Roulade",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctMachPunch:    { name: "CT Mach Punch",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctBalayette:    { name: "CT Balayette",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    ctPoingdeColère:    { name: "CT Poing de Colère",   type:"evolution", image: "https://www.pokepedia.fr/images/6/6c/Miniature_Bo%C3%AEte_CT_LGPE.png", price: 1000, categorie: "evolution" },
    pierreEau:    { name: "Pierre Eau",   type:"evolution", image: "https://www.pokepedia.fr/images/2/2a/Pierre_Eau-CA.png", price: 1000, categorie: "evolution" },
    pierreFeu:    { name: "Pierre Feu",  type:"evolution",  image: "https://www.pokepedia.fr/images/6/6c/Pierre_Feu-CA.png", price: 1000 , categorie: "evolution"},
    pierreFoudre: { name: "Pierre Foudre", type:"evolution",image: "https://www.pokepedia.fr/images/e/ea/Pierre_Foudre-CA.png", price: 1000 , categorie: "evolution"},
    pierrePlante: { name: "Pierre Plante", type:"evolution",image: "https://www.pokepedia.fr/images/5/52/Pierre_Plante-CA.png", price: 1000 , categorie: "evolution"},
    pierreLune:   { name: "Pierre Lune", type:"evolution", image: "https://www.pokepedia.fr/images/3/34/Pierre_Lune-CA.png", price: 1500 , categorie: "evolution"},
    pierreSoleil: { name: "Pierre Soleil",type:"evolution", image: "https://www.pokepedia.fr/images/a/a7/Pierre_Soleil-CA.png", price: 1500, categorie: "evolution" },
    pierreNuit:    { name: "Pierre Nuit",   type:"evolution", image: "https://www.pokepedia.fr/images/0/09/Pierre_Nuit-CA.png", price: 1800 , categorie: "evolution"},
    pierreOvale:    { name: "Pierre Ovale",   type:"evolution", image: "https://www.pokepedia.fr/images/a/a5/Pierre_Ovale-CA.png", price: 1800, categorie: "evolution" },
    pierreAube:     {name: "Pierre Aube", type:"evolution",image: "https://www.pokepedia.fr/images/8/81/Pierre_Aube-CA.png", price: 2500, categorie: "evolution" },
    pierreEclat:    {name: "Pierre Eclat",type:"evolution", image: "https://www.pokepedia.fr/images/8/86/Pierre_%C3%89clat-CA.png", price: 2500 , categorie: "evolution"},
    pierreGlace:    { name: "Pierre Glace",   type:"evolution", image: "https://www.pokepedia.fr/images/3/3e/Pierre_Glace-CA.png", price: 1000 , categorie: "evolution"},
    cableLien:    { name: "Câble Lien",  type:"evolution",  image: "https://www.pokepedia.fr/images/f/f5/Miniature_Fil_de_Liaison_LPA.png", price: 2500, categorie: "evolution" },
    rocheRoyale:  { name: "Roche Royale", type:"evolution", image: "https://www.pokepedia.fr/images/7/7a/Roche_Royale-CA.png", price: 2000 , categorie: "evolution"},
    peauMetal:    { name: "Peau Métal",  type:"evolution",  image: "https://www.pokepedia.fr/images/5/56/Miniature_Peau_M%C3%A9tal_LPZA.png", price: 2500 , categorie: "evolution"},
    ameliorator:  { name: "Améliorator", type:"evolution",  image: "https://www.pokepedia.fr/images/0/08/Am%C3%A9liorator-CA.png", price: 2500 , categorie: "evolution"},
    ecailleDraco: { name: "Écaille Draco",type:"evolution", image: "https://www.pokepedia.fr/images/d/d1/Sprite_%C3%89caille_Draco_GO.png", price: 2500 , categorie: "evolution"},
    belEcaille: { name: "Bel'Écaille",type:"evolution", image: "https://www.pokepedia.fr/images/c/cf/Bel%27%C3%89caille-CA.png", price: 2500 , categorie: "evolution"},
    tissuFauche: { name: "Tissu Fauche",type:"evolution", image: "https://www.pokepedia.fr/images/8/81/Tissu_Fauche-CA.png", price: 2500 , categorie: "evolution"},
    dentOcean:{ name:"Dent Océan", type :"evolution",image: "https://www.pokepedia.fr/images/b/b5/Miniature_Dent_Oc%C3%A9an_DEPS.png", price: 1500 , categorie: "evolution"},
    ecailleOcean:{ name: "Écaille Océan", type: "evolution",image: "https://www.pokepedia.fr/images/7/70/Miniature_%C3%89caille_Oc%C3%A9an_DEPS.png", price: 1500 , categorie: "evolution"},
    griffeRasoir:    { name: "Griffe Rasoir",   type:"evolution", image: "https://www.pokepedia.fr/images/7/73/Griffe_Rasoir-CA.png", price: 3200 , categorie: "evolution"},
    protecteur:    { name: "Protecteur",   type:"evolution", image: "https://www.pokepedia.fr/images/5/5f/Miniature_Protecteur_EV.png", price: 3200, categorie: "evolution" },
    électriseur:    { name: " Électriseur ",   type:"evolution", image: "https://www.pokepedia.fr/images/1/10/Miniature_%C3%89lectriseur_EV.png", price: 3200, categorie: "evolution" },
    magmariseur:    { name: " Magmariseur ",   type:"evolution", image: "https://www.pokepedia.fr/images/5/52/Miniature_Magmariseur_EV.png", price: 3200 , categorie: "evolution"},
    crocRasoir:    { name: "Croc Rasoir",   type:"evolution", image: "https://www.pokepedia.fr/images/8/8d/Croc_Rasoir-CA.png", price: 1000 , categorie: "evolution"},
    cdDouteux:    { name: "CD Douteux",   type:"evolution", image: "https://www.pokepedia.fr/images/3/3e/Miniature_CD_Douteux_LPZA.png", price: 5000 , categorie: "evolution"},
    sachetSenteur:    { name: "Sachet Senteur",   type:"evolution", image: "https://www.pokepedia.fr/images/f/f4/Miniature_Sachet_Senteur_LPZA.png", price: 1000 , categorie: "evolution"},
    greninDecharme:    { name: "Chantibonbon",   type:"evolution", image: "https://www.pokepedia.fr/images/0/01/Miniature_Chantibonbon_LPZA.png?20251015154725", price: 1000 , categorie: "evolution"},
    ballonBonheur:    { name: "Ballon Bonheur",   type:"evolution", image: "https://www.pokepedia.fr/images/4/45/Miniature_Ballon_EV.png?20231228163321", price: 1000 , categorie: "evolution"},


    // --- BAIES ---
    baieOran:     { name: "Baie Oran",     effect: "bonheur", value: 10, image: "https://www.pokepedia.fr/images/b/bf/Miniature_Baie_Oran_LPZA.png?20251015154719", price: 500, categorie: "baies" },
    baiePommo:    { name: "Baie Pommo",    effect: "bonheur", value: 20, image: "https://www.pokepedia.fr/images/2/2a/Miniature_Baie_Pommo_EV.png?20231228190649", price: 1000 , categorie: "baies"},
    baieChérim:    { name: "Baie Chérim",    effect: "bonheur", value: 30, image: "https://www.pokepedia.fr/images/2/2d/Miniature_Baie_Ch%C3%A9rim_EV.png?20231228190605", price: 2000, categorie: "baies" },
    
    // --- POTIONS ---
    potion:       { name: "Potion",        effect: "energie", value: 1, image: "https://www.pokepedia.fr/images/d/d6/Miniature_Potion_LPZA.png", price: 500 , categorie: "soins"},
    superPotion:  { name: "Super Potion",  effect: "energie", value: 2, image: "https://www.pokepedia.fr/images/8/83/Miniature_Super_Potion_LPZA.png", price: 1000 , categorie: "soins"},
    hyperPotion:  { name: "Hyper Potion",  effect: "energie", value: 3, image: "https://www.pokepedia.fr/images/0/04/Miniature_Hyper_Potion_LPZA.png", price: 2000, categorie: "soins"}
};

// ==========================================================================
// 3. LES TALENTS DISPONIBLES
// ==========================================================================
const TALENTS_DISPONIBLES = [
    "Ramassage", // +10% argent global
    "Productif", // +20% revenu perso
    "Chanceux",  // +5% chance shiny
    "Loyal",     // x2 récup bonheur
    "Leader"     // Boost les autres (x2)
];

// ==========================================================================
// 4. CONSTRUCTION AUTOMATIQUE DU POKÉDEX (GÉNÉRATION)
// ==========================================================================
const POKEDEX = { kanto: {}, johto: {} };

// Génération de Kanto
Object.keys(LISTE_KANTO).forEach(rarete => {
    POKEDEX.kanto[rarete] = LISTE_KANTO[rarete].map(nom => {
        let minPO = REVENUS_RARETE[rarete].min;
        let maxPO = REVENUS_RARETE[rarete].max;
        
        let idPoke = POKEDEX_IDS[nom] || 1; 
        
        return {
            name: nom,
            rareté: rarete,
            incomePerMin: Math.floor(Math.random() * (maxPO - minPO + 1)) + minPO,
            imagePlaceholder: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${idPoke}.gif`
        };
    });
});

// Génération de Johto (CORRIGÉ - C'était écrit "LISTE_HGSS" avant)
Object.keys(LISTE_JOHTO).forEach(rarete => {
    POKEDEX.johto[rarete] = LISTE_JOHTO[rarete].map(nom => {
        let minPO = REVENUS_RARETE[rarete].min;
        let maxPO = REVENUS_RARETE[rarete].max;
        
        let idPoke = POKEDEX_IDS[nom] || 1; 
        
        return {
            name: nom,
            rareté: rarete,
            incomePerMin: Math.floor(Math.random() * (maxPO - minPO + 1)) + minPO,
            imagePlaceholder: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${idPoke}.gif`
        };
    });
});