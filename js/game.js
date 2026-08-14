/* ==========================================================================
   IDLE POCKET RANCH - MOTEUR PRINCIPAL (game.js)
   ========================================================================== */

let gameState = { 
    money: 0, 
    fragments: 0,
    activeTeam: [], 
    reserve: [], 
    lastTick: Date.now(),
    starterChosen: false,
    pokedexUnlocked: [],
    inventory: [],
    pension: [null, null],
    activeEggIncubation: null,
    dailyQuests: [],
    lastQuestReset: new Date().toDateString(),
    eggsPurchased: 0,
    currentArenaLevel: 1,
    dernierAntreDate: null 
};

function lancerCombatArene() {
    if (!gameState.currentArenaLevel) gameState.currentArenaLevel = 1;

    if (!gameState.activeTeam || gameState.activeTeam.length === 0) {
        notify("❌ Tu dois placer au moins un Pokémon dans ton Ranch pour combattre !");
        return;
    }

    let equipePrete = true;
    gameState.activeTeam.forEach(p => {
        if (typeof p.bonheur !== 'number') p.bonheur = 3.0; 
        if (p.bonheur < 1.0) {
            equipePrete = false;
        }
    });

    if (!equipePrete) {
        notify("❌ Certains Pokémon sont trop fatigués (Bonheur < 1) pour combattre !");
        return;
    }

    gameState.activeTeam.forEach(p => {
        p.bonheur = Math.max(0, p.bonheur - 1.0);
    });

    let niveauAdversaire = gameState.currentArenaLevel;
    let nomBoss = `Dresseur d'Élite #${niveauAdversaire}`;
    
    let bossMaxHp = 200 + (niveauAdversaire * 50);
    let bossHp = bossMaxHp;
    let bossAtk = 15 + (niveauAdversaire * 8);

    let joueurHpTotal = 0;
    let joueurAtkTotal = 0;

    gameState.activeTeam.forEach(p => {
        let pAtk = 20 + (p.level * 5);
        let pHp = 100 + (p.level * 20);
        if (p.talent === "Force accrue" || p.talent === "Leader") pAtk *= 1.2;
        joueurAtkTotal += pAtk;
        joueurHpTotal += pHp;
    });

    let joueurHp = joueurHpTotal;

    const modalPopup = document.getElementById('arene-popup-modal');
    const bossNameEl = document.getElementById('anim-boss-name');
    const playerHpEl = document.getElementById('anim-player-hp');
    const bossHpEl = document.getElementById('anim-boss-hp');
    const bossBarEl = document.getElementById('anim-boss-hp-bar');
    const logEl = document.getElementById('anim-combat-log');

    if (modalPopup) modalPopup.style.display = 'flex';
    if (bossNameEl) bossNameEl.innerText = nomBoss;

    let degatsParTourBoss = Math.floor(bossAtk);
    let degatsParTourJoueur = Math.floor(joueurAtkTotal);

    if (logEl) logEl.innerText = `Le combat contre ${nomBoss} commence ! ⚔️\n(-1 Bonheur à l'équipe)`;

    let intervalCombat = setInterval(() => {
        if (bossHp > 0 && joueurHp > 0) {
            bossHp -= degatsParTourJoueur;
            if (bossHp < 0) bossHp = 0;
            
            joueurHp -= degatsParTourBoss;
            if (joueurHp < 0) joueurHp = 0;

            if (playerHpEl) playerHpEl.innerText = `${joueurHp} / ${joueurHpTotal}`;
            if (bossHpEl) bossHpEl.innerText = `${bossHp} / ${bossMaxHp}`;
            if (bossBarEl) bossBarEl.style.width = `${(bossHp / bossMaxHp) * 100}%`;
            if (logEl) logEl.innerText = `⚡ Échange de coups !\nLe boss perd ${degatsParTourJoueur} PV.`;
        } else {
            clearInterval(intervalCombat);

            if (joueurHp > 0) {
                let recompenseFragments = Math.max(1, Math.floor(niveauAdversaire / 2));
                let recompensePO = niveauAdversaire * 50; 

                if (typeof gameState.pokeballs !== 'number') gameState.pokeballs = 0;
                
                gameState.pokeballs += 1;
                let pokeballTexte = "\n+1 🔴 Pokéball !";

                gameState.fragments += recompenseFragments;
                gameState.money += recompensePO;
                gameState.currentArenaLevel++;

                if (logEl) logEl.innerText = `🎉 VICTORIEUX !\n+${recompensePO} PO | +${recompenseFragments} 💎${pokeballTexte}`;
                saveGame();
                if (typeof updateUI === "function") updateUI();
            } else {
                if (logEl) logEl.innerText = `💥 DÉFAITE...\nTon équipe s'est inclinée face au champion.`;
            }

            setTimeout(() => {
                if (modalPopup) modalPopup.style.display = 'none';
            }, 3000);
        }
    }, 800);
}

function genererQuetesJournalieres() {
    const POOLS = [
        { type: 'release', desc: 'Relâcher 3 Pokémon', goal: 3, reward: 10 },
        { type: 'hatch', desc: 'Faire éclore 1 œuf', goal: 1, reward: 10 },
        { type: 'evolve', desc: 'Faire évoluer 1 Pokémon', goal: 1, reward: 10 },
        { type: 'collect', desc: 'Récolter 5000 PO', goal: 5000, reward: 10 }
    ];

    let shuffled = POOLS.sort(() => 0.5 - Math.random());
    
    gameState.dailyQuests = shuffled.slice(0, 3).map((q, index) => ({
        ...q,
        id: index,
        progress: 0,
        completed: false,
        claimed: false 
    }));
    
    gameState.lastQuestReset = new Date().toDateString();
    saveGame();
}

let multiReleaseMode = false;
let selectedForRelease = [];
let sellMode = false;
let selectedForSale = [];

function toggleSellMode() {
    sellMode = !sellMode;
    selectedForSale = [];
    updateInventoryUI();
}

function toggleItemSelection(itemKey) {
    if (!sellMode) return;
    if (selectedForSale.includes(itemKey)) {
        selectedForSale = selectedForSale.filter(k => k !== itemKey);
    } else {
        selectedForSale.push(itemKey);
    }
    updateInventoryUI();
}

function confirmSale() {
    if (selectedForSale.length === 0) {
        notify("Aucun objet sélectionné !");
        return;
    }

    let totalGain = 0;
    selectedForSale.forEach(itemKey => {
        let invItem = gameState.inventory.find(i => i.itemKey === itemKey);
        if (invItem && invItem.quantity > 0) {
            let itemData = ITEMS_CONFIG[itemKey];
            totalGain += (itemData.price || 0);
            invItem.quantity--;
            if (invItem.quantity <= 0) gameState.inventory = gameState.inventory.filter(i => i.itemKey !== itemKey);
        }
    });

    gameState.money += totalGain;
    if (totalGain > 0) verifierQuetes('collect', totalGain);
    notify(`💰 Vente validée : +${totalGain} PO !`);
    
    selectedForSale = [];
    sellMode = false;
    saveGame();
    updateInventoryUI();
    if(typeof updateUI === "function") updateUI();
}

function notify(msg) {
    if (typeof showToast === "function") showToast(msg);
    else alert(msg);
}

function getRequiredXP(level) {
    return 100 + ((level - 1) * 50);
}

setInterval(performGameTick, 1000); 

function performGameTick() {
    const now = Date.now();
    if (!gameState.lastTick) gameState.lastTick = now;

    let expeditionFinished = false;
    let finishedIdsByKey = {};
    gameState.activeTeam.forEach(p => {
        if (p.onExpedition && p.expeditionEnd && now >= p.expeditionEnd) {
            const key = p.explorationKey || 'foretBaies';
            if (!finishedIdsByKey[key]) finishedIdsByKey[key] = [];
            finishedIdsByKey[key].push(p.id);
        }
    });
    Object.keys(finishedIdsByKey).forEach(key => {
        finishExpedition(finishedIdsByKey[key], key);
        expeditionFinished = true;
    });

    const elapsedMs = now - gameState.lastTick;
    const ticksToProcess = Math.floor(elapsedMs / 15000); 

    if (ticksToProcess > 0) {
        let totalIncome = 0;
        const totalSecondsAdded = ticksToProcess * 15;
        const oldTotalSeconds = gameState.totalSeconds || 0;
        gameState.totalSeconds = oldTotalSeconds + totalSecondsAdded;

        // --- APPLICATION DES TALENTS GLOBAUX ---
        let bonusMultGlobal = 1.0;
        gameState.activeTeam.forEach(m => {
            if (!m.onExpedition) {
                if (m.talent === "Ramassage") bonusMultGlobal += 0.10; // +10% 
                if (m.talent === "Leader") bonusMultGlobal += 0.20;    // +20%
            }
        });

        gameState.activeTeam.forEach(m => {
            if (!m.onExpedition) {
                totalIncome += (calculateTickIncome(m) / 4) * ticksToProcess;
                m.xp += (25 * ticksToProcess); 
                let xpNeeded = getRequiredXP(m.level);
                while (m.xp >= xpNeeded) {
                    m.xp -= xpNeeded;
                    m.level++;
                    xpNeeded = getRequiredXP(m.level);
                }
            }
            
            if (typeof m.bonheur !== 'number') m.bonheur = 3;
            if (m.bonheur < 3 && !m.onExpedition) {
                let vitesseRegen = 0.00166;
                if (m.talent === "Loyal") vitesseRegen *= 2; // Bonus Loyal (x2 regen bonheur)
                m.bonheur += (vitesseRegen * totalSecondsAdded);
                if (m.bonheur > 3) m.bonheur = 3;
            }
        });

        // Application du multiplicateur d'équipe
        totalIncome = Math.floor(totalIncome * bonusMultGlobal);

        const energieGagnee = 3 * (totalSecondsAdded / 3600);
        
        gameState.reserve.forEach(m => {
            if (typeof m.energie !== 'number') m.energie = 0;
            if (m.energie < 3) {
                m.energie += (0.00166 * totalSecondsAdded);
                if (m.energie > 3) m.energie = 3;
            }
            
            if (typeof m.bonheur !== 'number') m.bonheur = 3;
            if (m.bonheur < 3) {
                let vitesseRegen = 0.00166;
                if (m.talent === "Loyal") vitesseRegen *= 2; // Bonus Loyal
                m.bonheur += (vitesseRegen * totalSecondsAdded);
                if (m.bonheur > 3) m.bonheur = 3;
            }
        });

        gameState.totalSeconds = gameState.totalSeconds % 300;
        gameState.money += totalIncome;
        
        if (totalIncome > 0) verifierQuetes('collect', totalIncome);
        if (gameState.activeEggIncubation && totalIncome > 0) gameState.activeEggIncubation.progress += totalIncome;

        gameState.lastTick += (ticksToProcess * 15000);
        
        saveGame();
        if (!expeditionFinished && typeof updateUI === "function") updateUI();
    }
}

function calculateTickIncome(m) {
    let income = m.incomePerMin + (m.level - 1);
    const multiBonheur = [0.5, 1.0, 1.5, 2.0];
    let indexBonheur = Math.max(0, Math.min(2, Math.floor(m.bonheur) - 1));
    income *= multiBonheur[indexBonheur];
    if (m.talent === "Productif") income *= 1.2;
    return Math.floor(income);
}

function saveGame() {
    localStorage.setItem("idleRanchSaveV2", JSON.stringify(gameState));
}

function importSaveGame(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const v1 = JSON.parse(e.target.result);
            
            gameState.money = v1.money || 0;
            gameState.fragments = 0; 
            gameState.pokedexUnlocked = v1.discoveredPokemon || [];

            const convertirPokemon = (p) => ({
                id: p.id ? p.id.toString() : Date.now().toString() + Math.random(),
                name: p.name,
                image: p.image,
                incomePerMin: p.incomePerMin || 80,
                niveauRarete: "Echange",
                energie: 3.0,
                bonheur: 2.0,
                level: p.level || 1,
                xp: p.xp || 0,
                talent: "Leader",
                onExpedition: false
            });

            gameState.activeTeam = (v1.activeTeam || []).map(convertirPokemon);
            gameState.reserve = (v1.reserve || []).map(convertirPokemon);
            
            gameState.pension = [
                v1.pension && v1.pension[0] ? convertirPokemon(v1.pension[0]) : null,
                v1.pension && v1.pension[1] ? convertirPokemon(v1.pension[1]) : null
            ];

            saveGame();
            alert("Sauvegarde importée avec succès ! Vos Pokémon sont là.");
            location.reload(); 
        } catch (error) {
            console.error("Erreur import :", error);
            alert("Erreur lors de l'import : le fichier est invalide.");
        }
    };
    reader.readAsText(file);
}

function loadGame() {
    const oldSave = localStorage.getItem("pokemonBreeder_save");
    const newSave = localStorage.getItem("idleRanchSaveV2");

    if (oldSave && newSave === null) {
        gameState = migrateOldSave(JSON.parse(oldSave));
        localStorage.setItem("idleRanchSaveV2", JSON.stringify(gameState));
        return;
    } if (newSave !== null) {
        const dataV2 = localStorage.getItem("idleRanchSaveV2");
        gameState = JSON.parse(dataV2)
    } else {
        createNewGame();
    }
}

function createNewGame() {
    gameState = {
        money: 50000, 
        fragments: 10,
        activeTeam: [], 
        reserve: [], 
        lastTick: Date.now(), 
        starterChosen: false, 
        pokedexUnlocked: [], 
        inventory: [],
        pension: [null, null],
        activeEggIncubation: null,
        dailyQuests: [],
        lastQuestReset: new Date().toDateString(),
        dernierAntreDate: null
    };

    genererQuetesJournalieres();

    saveGame();

    const starterModal = document.getElementById('starter-modal');
    if (starterModal && gameState.starterChosen === false) {
        starterModal.style.display = 'flex';
    }
}

function migrateOldSave(oldData) {
    let newData = oldData;
    newData.starterChosen = (newData.activeTeam.length > 0 || newData.reserve.length > 0);
    if (!newData.pokedexUnlocked) newData.pokedexUnlocked = [];
    if (!newData.inventory) newData.inventory = [];
    if (!newData.pension) newData.pension = [null, null];
    if (newData.activeEggIncubation === undefined) newData.activeEggIncubation = null;
    if (!newData.lastTick) newData.lastTick = Date.now();
    if (!newData.dernierAntreDate) newData.dernierAntreDate = null;
    
    let tousLesPokemon = [...newData.activeTeam, ...newData.reserve];
    tousLesPokemon.forEach(p => {
        if (!newData.pokedexUnlocked.includes(p.name)) newData.pokedexUnlocked.push(p.name);
        if (p.xp === undefined) p.xp = 0;
        if (p.level === undefined) p.level = 1;
        if (p.talent === undefined) p.talent = TALENTS_DISPONIBLES[Math.floor(Math.random() * TALENTS_DISPONIBLES.length)];
        if (p.bonheur === undefined) p.bonheur = 2.0;
        if (p.energie === undefined) p.energie = 2.0;
    });
    return newData;
}

function chooseStarter(pokemonName) {
    const starters = {
        "Bulbizarre": { name: "Bulbizarre", type: "Plante", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/1.gif", incomePerMin: 100 },
        "Salamèche": { name: "Salamèche", type: "Feu", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/4.gif", incomePerMin: 100 },
        "Carapuce": { name: "Carapuce", type: "Eau", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/7.gif", incomePerMin: 100 }
    };

    const choice = starters[pokemonName];
    if (!choice) return;

    const newPokemon = {
        id: Date.now().toString(),
        name: choice.name,
        image: choice.image,
        incomePerMin: choice.incomePerMin,
        niveauRarete: "starter",
        energie: 3,
        bonheur: 1,
        level: 5,
        xp: 0,
        talent: "Leader",
        onExpedition: false
    };

    gameState.activeTeam.push(newPokemon);
    gameState.starterChosen = true;
    gameState.pokedexUnlocked.push(choice.name);
    gameState.lastTick = Date.now();

    document.getElementById('starter-modal').style.display = 'none';
    saveGame();
    if(typeof updateUI === "function") updateUI();
}

function switchZone(id, currentLocation) {
    if (multiReleaseMode && currentLocation === 'reserve') {
        toggleSelection(id);
        return; 
    }
    let pIndex;
    
    if (currentLocation === 'team') {
        pIndex = gameState.activeTeam.findIndex(p => p.id === id);
        if (pIndex > -1) {
            let p = gameState.activeTeam.splice(pIndex, 1)[0];
            if (p.onExpedition) {
                gameState.activeTeam.push(p); 
                notify("Ce Pokémon est en expédition !");
                return;
            }
            p.timestampStockage = Date.now();
            gameState.reserve.push(p);
        }
    } else {
        if (gameState.activeTeam.length >= 6) {
            notify("Ton équipe est pleine (Max 6) !");
            return;
        }
        pIndex = gameState.reserve.findIndex(p => p.id === id);
        if (pIndex > -1) {
            let p = gameState.reserve.splice(pIndex, 1)[0];
            delete p.timestampStockage;
            gameState.activeTeam.push(p);
        }
    }
    
    saveGame();
    if(typeof updateUI === "function") updateUI();
}

function buyEgg(region) {
    const PRIX_PO = { 
        "kanto": 2500, "johto": 5000, "hoenn": 10000, "sinnoh": 15000, "unys": 20000
    };

    const PRIX_FRAGMENTS = {
        "kalos": 100, "alola": 200, "galar": 300, "paldea": 400
    };
    
    const LISTES_REGION = {
        "kanto": typeof LISTE_KANTO !== 'undefined' ? LISTE_KANTO : null,
        "johto": typeof LISTE_JOHTO !== 'undefined' ? LISTE_JOHTO : null,
        "hoenn": typeof LISTE_HOENN !== 'undefined' ? LISTE_HOENN : null,
        "sinnoh": typeof LISTE_SINNOH !== 'undefined' ? LISTE_SINNOH : null,
        "unys" : typeof LISTE_UNYS !== 'undefined' ? LISTE_UNYS : null,
        "kalos" : typeof LISTE_KALOS !== 'undefined' ? LISTE_KALOS : null,
        "alola" : typeof LISTE_ALOLA !== 'undefined' ? LISTE_ALOLA : null,
        "galar" : typeof LISTE_GALAR !== 'undefined' ? LISTE_GALAR : null,
        "paldea" : typeof LISTE_PALDEA !== 'undefined' ? LISTE_PALDEA : null
    };

    const regionKey = region ? region.toLowerCase() : "kanto";
    const listeObj = LISTES_REGION[regionKey];

    if (!listeObj) {
        notify("Boutique fermée ou données introuvables pour : " + regionKey);
        return;
    }

    let utiliseFragments = PRIX_FRAGMENTS.hasOwnProperty(regionKey);
    let cost = utiliseFragments ? PRIX_FRAGMENTS[regionKey] : (PRIX_PO[regionKey] || 2500);

    if (utiliseFragments) {
        if (gameState.fragments < cost) {
            notify(`Pas assez de fragments ! Il te faut ${cost} 💎.`);
            return;
        }
        gameState.fragments -= cost;
    } else {
        if (gameState.money < cost) {
            notify(`Pas assez de PO ! Il te faut ${cost} PO.`);
            return;
        }
        gameState.money -= cost;
    }

    if (typeof gameState.eggsPurchased !== 'number') gameState.eggsPurchased = 0;
    gameState.eggsPurchased++;

    let nomPokemon = null;
    let rarete = "commun";

    if (gameState.eggsPurchased >= 50) {
        let tousLesPokemonsRegionales = [];
        Object.keys(listeObj).forEach(r => {
            if (Array.isArray(listeObj[r])) {
                tousLesPokemonsRegionales = tousLesPokemonsRegionales.concat(listeObj[r]);
            }
        });

        let nonDebloques = tousLesPokemonsRegionales.filter(p => !gameState.pokedexUnlocked.includes(p));

        if (nonDebloques.length > 0) {
            nomPokemon = nonDebloques[Math.floor(Math.random() * nonDebloques.length)];
            
            Object.keys(listeObj).forEach(r => {
                if (listeObj[r].includes(nomPokemon)) rarete = r;
            });
        }
        
        gameState.eggsPurchased = 0;
    } 
    
    if (!nomPokemon) {
        let roll = Math.random() * 100;
        if (roll > 97) rarete = "legendaire";
        else if (roll > 90) rarete = "tresRare";
        else if (roll > 85) rarete = "rare";
        else if (roll > 60) rarete = "peuCommun";

        let listePoke = listeObj[rarete];
        if (!listePoke || listePoke.length === 0) {
            rarete = "commun";
            listePoke = listeObj["commun"];
        }
        nomPokemon = listePoke[Math.floor(Math.random() * listePoke.length)];
    }

    let idPokedex = (typeof POKEDEX_IDS !== 'undefined' && POKEDEX_IDS[nomPokemon]) ? POKEDEX_IDS[nomPokemon] : 1;
    let imageUrl = (idPokedex <= 649) 
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${idPokedex}.gif`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idPokedex}.png`;
    
    let revenus = (typeof REVENUS_RARETE !== 'undefined' && REVENUS_RARETE[rarete]) 
        ? REVENUS_RARETE[rarete] 
        : { min: 1, max: 10 };
    let revenuBase = Math.floor(Math.random() * (revenus.max - revenus.min + 1)) + revenus.min;
    
    let talentTire = (typeof TALENTS_DISPONIBLES !== 'undefined' && TALENTS_DISPONIBLES.length > 0) 
        ? TALENTS_DISPONIBLES[Math.floor(Math.random() * TALENTS_DISPONIBLES.length)] 
        : "Aucun talent";

    let newPokemon = {
        id: Date.now().toString() + Math.floor(Math.random() * 1000),
        name: nomPokemon,
        image: imageUrl,
        incomePerMin: revenuBase,
        niveauRarete: rarete,
        energie: 2.0,
        bonheur: 2.0,
        level: 1,
        xp: 0,
        talent: talentTire,
        onExpedition: false
    };

    gameState.reserve.push(newPokemon);
    
    let isNewToPokedex = false;
    if (!gameState.pokedexUnlocked.includes(nomPokemon)) {
        gameState.pokedexUnlocked.push(nomPokemon);
        isNewToPokedex = true;
    }

    verifierQuetes('hatch', 1);

    saveGame();
    if(typeof updateUI === "function") updateUI();
    
    if(typeof showHatchPopup === "function") {
        showHatchPopup(newPokemon, isNewToPokedex);
    } else {
        notify(`🥚 Un magnifique ${nomPokemon} est sorti de l'œuf !`);
    }
}

function startExpedition(pokemonIds, explorationKey) {
    if (typeof EXPLORATIONS === 'undefined' || !EXPLORATIONS[explorationKey]) return;
    
    const exp = EXPLORATIONS[explorationKey];
    const endTime = Date.now() + exp.duration;
    
    let expStarted = false;

    pokemonIds.forEach(id => {
        let p = gameState.activeTeam.find(p => p.id === id);
        if (p) {
            if (p.energie >= 1) {
                p.energie = Math.max(0, p.energie - 1);
                p.onExpedition = true;
                p.expeditionEnd = endTime;
                p.explorationKey = explorationKey;
                expStarted = true;
            } else {
                notify(`${p.name} est trop fatigué ! (Énergie < 1)`);
            }
        }
    });

    if (expStarted) {
        notify(`🚀 L'expédition vers ${exp.name} a commencé !`);
    }

    saveGame();
    if(typeof updateUI === "function") updateUI();
}

function finishExpedition(pokemonIds, explorationKey) {
    pokemonIds.forEach(id => {
        let p = gameState.activeTeam.find(p => p.id === id);
        if (p) {
            p.onExpedition = false;
            p.expeditionEnd = null;
            p.explorationKey = null;
            p.energie = Math.max(0, p.energie - 1.0);
            p.xp += 50; 
            let xpNeeded = getRequiredXP(p.level);
            while (p.xp >= xpNeeded) { 
                p.xp -= xpNeeded;
                p.level++; 
                xpNeeded = getRequiredXP(p.level);
            }
        }
    });

    if (explorationKey === 'antrePokemon') {
        pokemonIds.forEach(() => {
            let tousLesPokemons = Object.keys(POKEDEX_IDS);
            let nonDebloques = tousLesPokemons.filter(nom => !gameState.pokedexUnlocked.includes(nom));
            
            let pool = (nonDebloques.length > 0 && Math.random() < 0.5) ? nonDebloques : tousLesPokemons;
            let nomPokemon = pool[Math.floor(Math.random() * pool.length)];
            let idPokedex = POKEDEX_IDS[nomPokemon];
            
            let imageUrl = (idPokedex <= 649) 
                ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${idPokedex}.gif`
                : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idPokedex}.png`;
            
            let talentTire = (typeof TALENTS_DISPONIBLES !== 'undefined' && TALENTS_DISPONIBLES.length > 0) 
                ? TALENTS_DISPONIBLES[Math.floor(Math.random() * TALENTS_DISPONIBLES.length)] 
                : "Chanceux";

            let nouveauPokemon = {
                id: Date.now().toString() + Math.floor(Math.random() * 1000),
                name: nomPokemon,
                image: imageUrl,
                incomePerMin: Math.floor(Math.random() * 50) + 30, 
                niveauRarete: "rare", 
                energie: 3,
                bonheur: 3,
                level: 1,
                xp: 0,
                talent: talentTire,
                onExpedition: false
            };

            gameState.reserve.push(nouveauPokemon);
            if (!gameState.pokedexUnlocked.includes(nomPokemon)) {
                gameState.pokedexUnlocked.push(nomPokemon);
            }
            notify(`🎉 Capture réussie ! Un ${nomPokemon} a été trouvé dans l'Antre !`);
        });
    } else {
        const expData = EXPLORATIONS[explorationKey];
        
        if (expData && expData.rewards && expData.rewards.length > 0) {
            pokemonIds.forEach(() => {
                const randomIndex = Math.floor(Math.random() * expData.rewards.length);
                const itemKey = expData.rewards[randomIndex];
                
                if (!itemKey) return;
                const itemData = ITEMS_CONFIG[itemKey]; 

                if (!itemData) {
                    console.error("Objet manquant dans ITEMS_CONFIG :", itemKey);
                    return;
                }

                if (!gameState.inventory) gameState.inventory = [];
                
                let existingItem = gameState.inventory.find(i => i.itemKey === itemKey);
                
                if (existingItem) {
                    existingItem.quantity += 1; 
                } else {
                    gameState.inventory.push({ 
                        itemKey: itemKey, 
                        quantity: 1,
                        price: itemData.price || 0 
                    });
                }
                notify(`Expédition : +1 ${itemData.name} trouvé !`);
            });
        } else {
            notify("Expédition finie, mais aucun objet trouvé.");
        }
    }
    
    saveGame();
    if (typeof updateUI === "function") updateUI();
}

function useItemOnPokemon(itemKey, pokemonId) {
    let target = gameState.activeTeam.find(p => p.id === pokemonId);
    if (!target) {
        notify("Ce Pokémon doit être dans le Ranch !");
        return;
    }

    const itemData = ITEMS_CONFIG[itemKey];

    if (itemData.type === "evolution") { 
        evolvePokemon(target, itemKey);
    } 
    else {
        let itemEntry = gameState.inventory.find(i => i.itemKey === itemKey);
        if (!itemEntry || itemEntry.quantity <= 0) return;
        
        if (itemData.effect === "bonheur") target.bonheur = Math.min(3, target.bonheur + itemData.value);
        if (itemData.effect === "energie") target.energie = Math.min(3, target.energie + itemData.value);

        itemEntry.quantity--;
        if (itemEntry.quantity <= 0) gameState.inventory = gameState.inventory.filter(i => i.itemKey !== itemKey);
        
        notify(`✨ ${target.name} a consommé : ${itemData.name} !`);
        saveGame();
        updateInventoryUI();
        if(typeof updateUI === "function") updateUI();
    }
}

function evolvePokemon(pokemon, itemKey = null) {
    if (typeof EVOLUTIONS === 'undefined' || !EVOLUTIONS[pokemon.name]) {
        notify("Ce Pokémon ne peut pas évoluer !");
        return;
    }

    const evoData = EVOLUTIONS[pokemon.name];
    const conditions = Array.isArray(evoData.condition) ? evoData.condition : [evoData.condition];
    const nextForms = Array.isArray(evoData.nextForm) ? evoData.nextForm : [evoData.nextForm];
    
    let index = -1;

    if (itemKey) {
        const itemNeeded = Array.isArray(evoData.itemNeeded) ? evoData.itemNeeded : [evoData.itemNeeded];
        index = itemNeeded.indexOf(itemKey);
    } else {
        index = conditions.indexOf("level");
        let reqLevel = Array.isArray(evoData.levelNeeded) ? (Array.isArray(evoData.levelNeeded) ? evoData.levelNeeded[index] : evoData.levelNeeded) : evoData.levelNeeded;
        if (index !== -1 && pokemon.level < reqLevel) index = -1;
    }

    if (index === -1) {
        let levelIdx = conditions.indexOf("level");
        if (levelIdx !== -1) {
            let needed = Array.isArray(evoData.levelNeeded) ? (Array.isArray(evoData.levelNeeded) ? evoData.levelNeeded[levelIdx] : evoData.levelNeeded) : evoData.levelNeeded;
            notify(`Niveau ${needed} requis pour évoluer ! (Actuel: ${pokemon.level})`);
        } else {
            notify("Conditions non remplies pour évoluer !");
        }
        return;
    }

    let oldName = pokemon.name;
    let nextName = nextForms[index];

    if (POKEDEX_IDS.hasOwnProperty(nextName)) {
        pokemon.name = nextName;
        
        // CORRECTION DE L'IMAGE : Choix entre GIF et PNG selon l'ID
        let newId = POKEDEX_IDS[nextName];
        pokemon.image = (newId <= 649) 
            ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${newId}.gif`
            : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${newId}.png`;
        
        if (!gameState.pokedexUnlocked.includes(pokemon.name)) {
            gameState.pokedexUnlocked.push(pokemon.name);
        }
        
        if (evoData.bonusEvolution) {
            let bonusForm = evoData.bonusEvolution.form;
            let requiertObjet = evoData.bonusEvolution.itemNeeded;
            
            let itemBonusEntry = gameState.inventory.find(i => i.itemKey === requiertObjet);
            
            if (itemBonusEntry && itemBonusEntry.quantity > 0) {
                itemBonusEntry.quantity--;
                if (itemBonusEntry.quantity <= 0) {
                    gameState.inventory = gameState.inventory.filter(i => i.itemKey !== requiertObjet);
                }
                
                let bonusId = POKEDEX_IDS[bonusForm] || 1;
                let bonusImage = (bonusId <= 649)
                    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${bonusId}.gif`
                    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${bonusId}.png`;

                let nouveauPokemon = {
                    id: Date.now().toString() + Math.floor(Math.random() * 10000), 
                    name: bonusForm,
                    image: bonusImage, // Image corrigée pour les bonus
                    incomePerMin: pokemon.incomePerMin, 
                    niveauRarete: pokemon.niveauRarete, 
                    energie: pokemon.energie,
                    bonheur: pokemon.bonheur,
                    level: pokemon.level,
                    xp: pokemon.xp,
                    talent: pokemon.talent, 
                    onExpedition: false
                };
                
                if (!gameState.pokedexUnlocked.includes(bonusForm)) {
                    gameState.pokedexUnlocked.push(bonusForm);
                }

                if (gameState.activeTeam.length < 6) {
                    gameState.activeTeam.push(nouveauPokemon);
                } else {
                    gameState.reserve.push(nouveauPokemon);
                }
                
                setTimeout(() => notify(`👻 Mystère ! Une enveloppe vide a pris vie, un ${bonusForm} est apparu !`), 2500);
            }
        }

        if (itemKey) {
            let itemEntry = gameState.inventory.find(i => i.itemKey === itemKey);
            if (itemEntry) {
                itemEntry.quantity--;
                if (itemEntry.quantity <= 0) gameState.inventory = gameState.inventory.filter(i => i.itemKey !== itemKey);
            }
        }
        
        verifierQuetes('evolve', 1);
        saveGame();
        if (typeof updateUI === "function") updateUI();
        
        if (typeof showHatchPopup === "function") {
            showHatchPopup(pokemon, true);
            setTimeout(() => notify(`✨ ${oldName} a évolué en ${pokemon.name} !`), 1000);
        } else {
            alert(`✨ ${oldName} a évolué en ${pokemon.name} !`);
        }
    } else {
        console.error("Nom introuvable dans POKEDEX_IDS :", nextName);
        notify("Erreur : Impossible de trouver " + nextName);
    }
}

let slotEnCoursDeSelection = null;

function gererClicPension(slotIndex) {
    if (gameState.pension && gameState.pension[slotIndex] !== null) {
        retirerDePension(slotIndex);
    } else {
        ouvrirSelectionPension(slotIndex);
    }
}

function ouvrirSelectionPension(slotIndex) {
    if (gameState.reserve.length === 0) {
        notify("Vous n'avez aucun Pokémon dans votre réserve à placer !");
        return;
    }

    slotEnCoursDeSelection = slotIndex;

    let ancienneModale = document.getElementById("pension-selection-modal");
    if (ancienneModale) ancienneModale.remove();

    let modal = document.createElement("div");
    modal.id = "pension-selection-modal";
    modal.style.cssText = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 3500; display: flex; justify-content: center; align-items: center; padding: 20px; box-sizing: border-box;";

    let content = document.createElement("div");
    content.style.cssText = "background: #1e293b; width: 100%; max-width: 340px; border-radius: 8px; border: 2px solid #e11d48; display: flex; flex-direction: column; max-height: 80vh;";

    content.innerHTML = `
        <div style="background: #0f172a; padding: 10px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155;">
            <span style="font-weight: bold; color: white; font-size: 13px;">❤️ Placer un parent (Slot ${slotIndex + 1})</span>
            <button onclick="document.getElementById('pension-selection-modal').remove()" style="background: #ef4444; color: white; border: none; border-radius: 4px; width: 22px; height: 22px; font-weight: bold; cursor: pointer;">✕</button>
        </div>
        <div id="pension-choices-container" style="display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; overflow-y: auto; background: #0b0f19; flex: 1;"></div>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    let choicesContainer = document.getElementById("pension-choices-container");
    gameState.reserve.forEach((m, idx) => {
        let card = document.createElement("div");
        card.style.cssText = "background: #1a1f2c; border: 1px solid #4a5568; border-radius: 6px; padding: 6px; width: calc(33.33% - 6px); display: flex; flex-direction: column; align-items: center; cursor: pointer; text-align: center;";
        card.innerHTML = `
            <img src="${m.image}" style="width: 40px; height: 40px; object-fit: contain;">
            <div style="color: white; font-size: 9px; font-weight: bold; margin-top: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; width: 100%;">${m.name}</div>
            <div style="color: #94a3b8; font-size: 8px;">Lvl ${m.level}</div>
        `;
        card.onclick = () => validerChoixPension(idx);
        choicesContainer.appendChild(card);
    });
}

function validerChoixPension(reserveIndex) {
    let p = gameState.reserve[reserveIndex];
    if (!p || slotEnCoursDeSelection === null) return;

    gameState.pension[slotEnCoursDeSelection] = gameState.reserve.splice(reserveIndex, 1)[0];
    notify(`❤️ ${p.name} est placé au Slot ${slotEnCoursDeSelection + 1} !`);

    slotEnCoursDeSelection = null;
    let modal = document.getElementById("pension-selection-modal");
    if (modal) modal.remove();

    saveGame(); 
    if(typeof updateUI === "function") updateUI();
}

function retirerDePension(slotIndex) {
    if (gameState.activeEggIncubation) {
        notify("⚠️ Impossible de retirer un parent tant que l'incubation est en cours !");
        return;
    }

    let p = gameState.pension[slotIndex]; 
    if (!p) return;
    
    gameState.reserve.push(p); 
    gameState.pension[slotIndex] = null;
    notify(`🏡 ${p.name} retourne dans la réserve.`);
    
    saveGame(); 
    if(typeof updateUI === "function") updateUI();
}

function estCompatible(p1, p2) {
    const legendaires = ["Artikodin", "Électhor", "Sulfura", "Mewtwo", "Mew", 
                         "Raikou", "Entei", "Suicune", "Lugia", "Ho-Oh", "Celebi",
                         "Regirock", "Regice", "Registeel", "Latias", "Latios", 
                         "Kyogre", "Groudon", "Rayquaza", "Jirachi", "Deoxys"];
    if (legendaires.includes(p1.name) || legendaires.includes(p2.name)) return false;
    if (p1.name === "Métamorph" || p2.name === "Métamorph") return true;
    return p1.name === p2.name;
}

function lancerIncubation() {
    let p1 = gameState.pension[0];
    let p2 = gameState.pension[1];

    if (!p1 || !p2) { 
        notify("Il faut 2 Pokémon en pension !"); 
        return; 
    }
    if (!estCompatible(p1, p2)) { 
        notify("❌ Ces Pokémon ne sont pas compatibles !"); 
        return; 
    }
    if (gameState.activeEggIncubation) { 
        notify("Une incubation est déjà en cours !"); 
        return; 
    }

    gameState.activeEggIncubation = { progress: 0 };
    notify("🧪 Incubation lancée ! Ton équipe doit maintenant récolter 50 000 PO pour le faire éclore.");
    
    saveGame(); 
    if(typeof updateUI === "function") updateUI();
}

function trouverFormeDeBase(nomPokemon) {
    if (nomPokemon === "Métamorph") return "Métamorph";
    let courant = nomPokemon;
    let securite = 0;
    while (securite < 10) {
        let trouvePrecedent = null;
        for (let base in EVOLUTIONS) {
            let evoData = EVOLUTIONS[base];
            let nextForms = Array.isArray(evoData.nextForm) ? evoData.nextForm : [evoData.nextForm];
            if (nextForms.includes(courant)) {
                trouvePrecedent = base;
                break;
            }
            if (evoData.bonusEvolution && evoData.bonusEvolution.form === courant) {
                trouvePrecedent = base;
                break;
            }
        }
        if (trouvePrecedent) courant = trouvePrecedent;
        else break;
        securite++;
    }
    return courant;
}

function recupererOeuf() {
    if (!gameState.activeEggIncubation || gameState.activeEggIncubation.progress < 50000) {
        notify("L'œuf n'est pas encore prêt !");
        return;
    }

    let parent1 = gameState.pension[0];
    let parent2 = gameState.pension[1];
    let parentCible = (parent1.name === "Métamorph") ? parent2 : parent1;
    
    let nomBaseEvolution = trouverFormeDeBase(parentCible.name);
    
    const eeveelutions = ["Aquali", "Pyroli", "Voltali", "Mentali", "Noctali", "Phyllali", "Givrali", "Nymphali"];
    let nomCible = eeveelutions.includes(nomBaseEvolution) ? "Évoli" : nomBaseEvolution; 

    let idPokedex = POKEDEX_IDS[nomCible] || 1;
    let imageUrl = (idPokedex <= 649) 
        ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${idPokedex}.gif`
        : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idPokedex}.png`;
    
    let talentTire = TALENTS_DISPONIBLES[Math.floor(Math.random() * TALENTS_DISPONIBLES.length)];

    let nouveauPokemon = {
        id: Date.now().toString() + Math.floor(Math.random() * 1000),
        name: nomCible,
        image: imageUrl,
        incomePerMin: Math.floor(parentCible.incomePerMin * (Math.random() * (1.2 - 0.8) + 0.8)), 
        niveauRarete: parentCible.niveauRarete,
        energie: 3,
        bonheur: 3,
        level: 1,
        xp: 0,
        talent: talentTire,
        onExpedition: false
    };

    gameState.reserve.push(nouveauPokemon);
    gameState.activeEggIncubation = null;
    
    if(typeof showHatchPopup === "function") showHatchPopup(nouveauPokemon, false);
    verifierQuetes('hatch', 1);
    saveGame(); 
    if(typeof updateUI === "function") updateUI();
}

function rafraichirPensionVisuelle() {
    for (let i = 0; i < 2; i++) {
        let slotDiv = document.getElementById(`pension-slot-${i + 1}`);
        if (!slotDiv) continue;
        
        let parent = gameState.pension ? gameState.pension[i] : null;
        if (parent) {
            slotDiv.innerHTML = `<img src="${parent.image}" style="width: 100%; height: 100%; object-fit: contain;">`;
            slotDiv.style.borderStyle = "solid";
            slotDiv.style.borderColor = "#e11d48";
        } else {
            slotDiv.innerHTML = `<span style="color: #475569; font-size: 24px;">${i + 1}</span>`;
            slotDiv.style.borderStyle = "dashed";
            slotDiv.style.borderColor = "#475569";
        }
    }
}

function hardResetGame() {
    if (confirm("🚨 ATTENTION ! Veux-tu vraiment effacer toute ta partie ? Tu vas perdre tous tes Pokémon et tes PO ! C'est irréversible.")) {
        localStorage.removeItem("idleRanchSaveV2");
        localStorage.removeItem("pokemonBreeder_save");
        location.reload(); 
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadGame();
    performGameTick(); 
    if(typeof updateUI === "function") updateUI();
});

function toggleSelection(pokemonId) {
    if (!multiReleaseMode) return;
    
    if (selectedForRelease.includes(pokemonId)) {
        selectedForRelease = selectedForRelease.filter(id => id !== pokemonId);
    } else {
        selectedForRelease.push(pokemonId);
    }
    updateUI();
}

function toggleMultiReleaseMode() {
    multiReleaseMode = !multiReleaseMode;
    selectedForRelease = [];
    
    const status = document.getElementById("release-status");
    const confirmBtn = document.getElementById("btn-confirm-release");
    
    if (status) {
        status.innerText = multiReleaseMode ? "ON" : "OFF";
        status.style.color = multiReleaseMode ? "#79eddf" : "#94a3b8"; 
    }
    
    if (confirmBtn) {
        confirmBtn.style.display = multiReleaseMode ? "inline-block" : "none";
    }
    
    if (typeof updateUI === "function") updateUI(); 
}

function confirmMultiRelease() {
    if (selectedForRelease.length === 0) {
        notify("Aucun Pokémon sélectionné !");
        toggleMultiReleaseMode();
        return;
    }

    let totalFragments = 0;
    const gainsParRarete = { "commun": 3, "peuCommun": 5, "rare": 10, "tresRare": 50, "legendaire": 100 };
    
    let nbReleased = selectedForRelease.length; 

    gameState.reserve.forEach(m => {
        if (selectedForRelease.includes(m.id)) {
            totalFragments += (gainsParRarete[m.niveauRarete] || 5);
        }
    });

    if (confirm(`🗑️ Relâcher ces ${selectedForRelease.length} Pokémon contre ${totalFragments} fragment(s) ?`)) {
        
        gameState.reserve = gameState.reserve.filter(m => !selectedForRelease.includes(m.id));
        
        if (typeof gameState.fragments !== 'number' || isNaN(gameState.fragments)) {
            gameState.fragments = 0;
        }

        gameState.fragments += totalFragments;
        
        selectedForRelease = [];
        multiReleaseMode = false;
        
        const status = document.getElementById("release-status");
        const confirmBtn = document.getElementById("btn-confirm-release");
        if (status) {
            status.innerText = "OFF";
            status.style.color = "#94a3b8";
        }
        if (confirmBtn) {
            confirmBtn.style.display = "none";
        }

        notify(`✨ Pokémon libérés ! Tu as gagné ${totalFragments} fragment(s).`);
        
        verifierQuetes('release', nbReleased);
        saveGame();
        if (typeof updateUI === "function") updateUI();
    }
}

function convertirFragmentsEnPO(quantiteFragments) {
    const TAUX_CONVERSION = 1000; 

    if (isNaN(quantiteFragments) || quantiteFragments <= 0) {
        notify("Veuillez entrer une quantité valide.");
        return;
    }

    if (gameState.fragments >= quantiteFragments) {
        let gainPO = quantiteFragments * TAUX_CONVERSION;
        
        gameState.fragments -= quantiteFragments;
        gameState.money += gainPO;
        verifierQuetes('collect', gainPO); 
        
        notify(`🔄 Conversion réussie : ${quantiteFragments} fragment(s) échangé(s) contre ${gainPO.toLocaleString()} PO !`);
        
        saveGame();
        if(typeof updateUI === "function") updateUI();
    } else {
        notify("Tu n'as pas assez de fragments pour cette conversion !");
    }
}

function verifierQuetes(type, increment = 1) {
    if (!gameState.dailyQuests) return;
    
    let queteMiseAJour = false; 

    gameState.dailyQuests.forEach(q => {
        if (q.type === type && !q.completed && !q.claimed) {
            q.progress += increment;
            if (q.progress >= q.goal) {
                q.progress = q.goal; 
                q.completed = true;
                notify("🎉 Quête accomplie : " + q.desc);
            }
            queteMiseAJour = true; 
        }
    });

    if (queteMiseAJour) {
        saveGame();
        if (typeof updateUI === "function") updateUI();
    }
}

function recupererRecompense(questId) {
    let q = gameState.dailyQuests.find(q => q.id === questId);
    
    if (q && q.completed && !q.claimed) {
        gameState.fragments += (q.reward || 0); 
        q.claimed = true; 
        
        notify(`🎉 Récompense reçue : +${q.reward} fragments !`);
        saveGame();
        if (typeof updateUI === "function") updateUI();
    }
}

function lancerExpeditionAntre() {
    const aujourdhui = new Date().toDateString();
    if (gameState.dernierAntreDate === aujourdhui) {
        notify("❌ Tu as déjà exploré l'Antre Pokémon aujourd'hui ! Reviens demain.");
        return;
    }

    if (!gameState.pokeballs || gameState.pokeballs < 1) {
        notify("❌ Tu n'as pas de Pokéball ! Remporte des combats d'Arène pour en trouver.");
        return;
    }

    const modal = document.getElementById('expedition-modal');
    const list = document.getElementById('expedition-list');
    if (!modal || !list) return;

    list.innerHTML = "";
    let selectionAntre = []; 

    let pokemonsDisponibles = gameState.activeTeam.filter(m => !m.onExpedition && m.energie >= 1);
    
    if (pokemonsDisponibles.length < 3) {
        notify("❌ Il te faut au moins 3 Pokémon en forme (Énergie > 0) dans ton Ranch !");
        return;
    }

    pokemonsDisponibles.forEach(m => {
        let div = document.createElement("div");
        div.style.border = "2px solid #334155";
        div.style.padding = "5px";
        div.style.borderRadius = "8px";
        div.style.textAlign = "center";
        div.style.cursor = "pointer";
        div.innerHTML = `<img src="${m.image}" style="width: 40px;"><div style="font-size: 10px; color: white;">${m.name}</div>`;
        
        div.onclick = () => {
            if (selectionAntre.includes(m.id)) {
                selectionAntre = selectionAntre.filter(id => id !== m.id);
                div.style.borderColor = "#334155";
                div.style.backgroundColor = "transparent";
            } else {
                if (selectionAntre.length >= 3) {
                    notify("❌ Tu ne peux sélectionner que 3 Pokémon max !");
                    return;
                }
                selectionAntre.push(m.id);
                div.style.borderColor = "#79eddf";
                div.style.backgroundColor = "#334155";
            }
        };
        list.appendChild(div);
    });

    const confirmBtn = document.getElementById('confirm-expedition-btn');
    if (confirmBtn) {
        confirmBtn.onclick = () => {
            if (selectionAntre.length !== 3) {
                notify("❌ Tu dois sélectionner EXACTEMENT 3 Pokémon !");
                return;
            }
            
            gameState.pokeballs -= 1;
            gameState.dernierAntreDate = aujourdhui;
            
            const endTime = Date.now() + 3600000; 

            selectionAntre.forEach(id => {
                let p = gameState.activeTeam.find(poke => poke.id === id);
                if (p) {
                    p.energie = Math.max(0, p.energie - 1.0);
                    p.onExpedition = true;
                    p.explorationKey = 'antrePokemon';
                    p.expeditionEnd = endTime;
                }
            });

            modal.style.display = 'none';
            saveGame();
            if (typeof updateUI === "function") updateUI();
            notify("🚀 L'expédition unique de la journée dans l'Antre a commencé !");
        };
    }
    
    modal.style.display = 'flex';
}