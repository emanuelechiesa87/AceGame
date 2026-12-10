/**
 * Coefficienti di bilanciamento centralizzati. Nessuna scena o sistema deve
 * contenere numeri "magici" di gameplay: vanno aggiunti qui.
 */
export const BALANCE = {
  version: 2,
  limits: {
    maxActivePowers: 1,
    maxCompanions: 3,
    maxPartySize: 4, // protagonista + 3 compagni
    hallOfFameSize: 3,
  },
  player: {
    baseHp: 100,
    baseAtk: 12,
    baseDef: 4,
    baseSpd: 10,
    startingPotions: 1, // F2: era 2
  },
  combat: {
    defFactor: 4, // riduzione = 100 / (100 + DEF * defFactor)
    variance: 0.1, // ±10% sul danno
    critChance: 0.08,
    critMult: 1.5,
    guardMult: 0.5,
    vulnerableMult: 1.3,
    acidGrowth: 1.4, // l'acido (Limone Acido) fa il 40% di danno in più a ogni turno
    energyStart: 2,
    energyMax: 5,
    energyPerRound: 1,
    guardEnergy: 1, // energia extra quando ti difendi
    potionHealPct: 0.3, // F2: era 0.35
    /**
     * Colpi caricati (F1): le mosse "forti" dei nemici si caricano per un turno
     * (avviso nel fumetto + mirino sul bersaglio) e poi colpiscono più forte.
     * La Difesa le para quasi del tutto e ridà energia; se il bersaglio è un
     * compagno, l'eroe in Difesa si mette davanti e para al suo posto.
     */
    charged: { mult: 2.0, guardMult: 0.2, parryEnergy: 1, aimHero: 0.7 },
    /** F2: i compagni KO NON si rialzano più dopo ogni scontro; questa è la vita con cui tornano salpando verso un nuovo mare. */
    companionReviveHpPct: 0.3,
  },
  /** Compagni: crescono a ogni mare, altrimenti dal secondo in poi non scalfiscono i nemici. */
  companions: {
    hpPerArea: 0.3,
    atkPerArea: 0.35,
  },
  /** Nemici più robusti: con un solo frutto molto forte il protagonista picchia duro. */
  enemies: {
    hpMult: 1.55, // F4: era 1.22 (run più lunga, più ricompense raccolte)
    atkMult: 1.23, // F4: era 1.1
    /**
     * 0.11.0 · Nemici in base alla squadra: moltiplicatori di HP e ATT con 0, 1, 2 o 3 compagni
     * reclutati (anche se KO), dal mare `teamFromArea` (0 = primo) in poi. Il primo mare, dove la
     * squadra si sta formando, resta com'era. Prima, chi saltava un incontro non poteva quasi vincere.
     */
    teamFromArea: 1,
    /**
     * 0.13.0 · «La marea sale»: negli scontri normali, dal 2° round, i nemici guadagnano questa quota
     * di ATT a ogni round (per mare: 0 = primo). Rende pericolosi gli scontri lunghi nei mari 3-4.
     */
    risingTide: [0, 0, 0.12, 0.3],
    team: [{ hp: 0.55, atk: 0.55 }, { hp: 0.7, atk: 0.7 }, { hp: 0.85, atk: 0.85 }, { hp: 1.03, atk: 1.03 }],
    /** Ritocchi per grado: scontri normali che logorano, boss meno "muro" (fase 6). */
    tier: {
      normal: { hp: 1.1, atk: 1.4 },
      elite: { hp: 1, atk: 1.2 },
      boss: { hp: 0.85, atk: 0.9 },
    },
    /**
     * Chi colpiscono gli attacchi a bersaglio singolo (F1): probabilità di mirare
     * all'eroe e all'alleato più malconcio (in % di HP); il resto è a caso.
     */
    /** Affissi delle élite (F1): valori di ciascun tratto. */
    affix: {
      armored: { shieldPct: 0.25, def: 4 },
      swift: { every: 3 },
      vampire: { lifesteal: 0.4 },
      spiky: { reflect: 0.2 },
      regen: { pct: 0.05 },
      commander: { atkUp: 0.2 },
    },
    aim: {
      normal: { hero: 0.45, weakest: 0.35 },
      elite: { hero: 0.5, weakest: 0.4 },
      boss: { hero: 0.55, weakest: 0.35 },
    },
  },
  /**
   * Mappa (19/11): tappe "libere" per mare in cui si può evitare lo scontro.
   * Le altre tappe di mezzo offrono solo scontro o élite.
   */
  /**
   * F4 (0.9.0): mari da 11 tappe. Tappa `miniBossStep` = Capobanda obbligatorio,
   * `campStep` = Fuoco o Mercante, penultima = riposo, ultima = boss.
   * `earlySteps` = tappe con i gruppi di nemici più leggeri.
   */
  map: { freeSteps: 2, eliteFromStep: 2, miniBossStep: 4, campStep: 5, earlySteps: 2 },
  rewards: {
    restHealPct: 0.35,
    maxHpUp: 8,
    healRewardPct: 0.2, // F2: era 0.25
    /** Cura (su HP max) di eroe e compagni quando si salpa verso un nuovo mare (F2: era 0.5). */
    areaHealPct: 0.3,
    /** F2: negli scontri normali la scelta 1 su 3 esce solo con questa probabilità (élite e boss: sempre). */
    normalRewardChance: 0.25, // F4: era 0.4 (mari più lunghi)
    weights: { awaken: 26, artifact: 22, potion: 20, heal: 18, maxHp: 16 },
  },
  /**
   * F2 · Fuoco da campo: UNA sola scelta tra cura (eroe e compagni in piedi),
   * rianimazione dei compagni KO e allenamento (potenziamento permanente della run).
   */
  rest: { healPct: 0.3, reviveHpPct: 0.4, trainAtk: 1, trainMaxHp: 4 },
  /**
   * F2 · Monete e negozio. Le monete valgono solo nella run (nessun vantaggio permanente).
   * Prezzi alti: il negozio sostituisce in parte le ricompense tolte, non le aggiunge.
   */
  economy: {
    coins: { battle: [8, 12], elite: [22, 28], miniboss: [28, 34], boss: [35, 45], chest: [10, 15] } as Record<string, [number, number]>,
    prices: { potion: 25, heal: 35, revive: 30, awaken: 100, artifact: { common: 60, rare: 80, epic: 100 } },
    /** Cura comprata al negozio (su HP max dell'eroe). */
    shopHealPct: 0.3,
  },
  /** Sorteggio del frutto iniziale: peso per rarità e penalità per i frutti delle ultime run. */
  fruitDraw: {
    rarityWeight: { common: 60, rare: 30, epic: 10 },
    /** Moltiplicatore del peso per il frutto dell'ultima run, della penultima, della terzultima. */
    recentPenalty: [0.1, 0.35, 0.65],
  },
  unlocks: {
    pointsVictory: 2,
    pointsDefeat: 1,
    pointsPerFruit: 2, // ogni 2 punti un nuovo frutto entra nel pool iniziale
  },
  score: {
    enemy: 10,
    elite: 50,
    boss: 200,
    areaCleared: 100,
    eventCompleted: 15,
    noKoBossBonus: 50,
  },
  /** F3 · Maree: valori dei malus in `data/tides.ts`. */
  tides: { scoreBonus: 0.1 },
  exploration: {
    walkSpeedPxPerSec: 120,
  },
} as const;
