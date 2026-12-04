export const METRIC_GROUPS = [
  {
    id: "offense",
    title: "Offense",
    metrics: [
      { key: "burstDamage", label: "Burst Damage", mode: "sum" },
      { key: "sustainDpr", label: "Sustain DPR", mode: "sum" },
      { key: "singleTarget", label: "Single Target", mode: "sum" },
      { key: "multiTarget", label: "Multi Target", mode: "sum" },
      { key: "consistency", label: "Consistency of Damage" },
      { key: "targetAC", label: "Target AC" },
      { key: "targetFortitude", label: "Target Fortitude" },
      { key: "targetReflex", label: "Target Reflex" },
      { key: "targetWill", label: "Target Will" },
      { key: "damageTypes", label: "Damage Types" }
    ]
  },
  {
    id: "defense",
    title: "Defense",
    metrics: [
      { key: "combatHeal", label: "Combat Heal" },
      { key: "outOfCombatHeal", label: "Heal Between Combats" },
      { key: "stabilize", label: "Stabilize (Prevent Death Saves)" },
      { key: "soakHits", label: "Soak Hits" }
    ]
  },
  {
    id: "outOfCombat",
    title: "Out of Combat",
    metrics: [
      { key: "utilitySpell", label: "Utility Spell" },
      { key: "strSkill", label: "STR Skill" },
      { key: "dexSkill", label: "DEX Skill" },
      { key: "intSkill", label: "INT Skill" },
      { key: "wisSkill", label: "WIS Skill" },
      { key: "chaSkill", label: "CHA Skill" }
    ]
  },
  {
    id: "special",
    title: "Special",
    metrics: [
      { key: "actionDenial", label: "Enemy Action Denial" },
      { key: "silverBullet", label: "Silver Bullet Effects" },
      { key: "buffs", label: "Buffs (Circumstance, Status)" },
      { key: "debuffs", label: "Debuffs (Circumstance, Status)" }
    ]
  }
];

export const TRADITIONS = {
  Arcane: {
    multiTarget: 50,
    targetAC: 90,
    targetFortitude: 80,
    targetReflex: 80,
    targetWill: 80,
    damageTypes: 90,
    utilitySpell: 95,
    silverBullet: 85,
    debuffs: 70,
    buffs: 55
  },
  Divine: {
    combatHeal: 75,
    stabilize: 90,
    buffs: 90,
    silverBullet: 80,
    targetFortitude: 90,
    targetWill: 85,
    targetAC: 15,
    targetReflex: 10,
    multiTarget: 50
  },
  Occult: {
    targetWill: 90,
    targetAC: 60,
    debuffs: 90,
    buffs: 85,
    actionDenial: 80,
    utilitySpell: 80,
    targetFortitude: 15,
    targetReflex: 10,
    combatHeal: 65,
    multiTarget: 45
  },
  Primal: {
    multiTarget: 90,
    damageTypes: 90,
    combatHeal: 75,
    targetFortitude: 85,
    targetReflex: 85,
    targetAC: 10,
    targetWill: 10,
    actionDenial: 75,
    multiTarget: 50
  }
};

// Primary attribute gives 100% of these values; Secondary attribute gives 60%
export const ATTRIBUTE_BONUSES = {
  STR: {
    strSkill: 85,
    targetFortitude: 20,
    targetReflex: 20
  },
  DEX: {
    dexSkill: 85,
  },
  CON: {
    soakHits: 35,
  },
  INT: {
    intSkill: 85,
  },
  WIS: {
    wisSkill: 85,
  },
  CHA: {
    chaSkill: 85,
  }
};

export const PARTY_FEATS = [
  {
    id: "battleMedicine",
    label: "Party members with Battle Medicine",
    bonus: { combatHeal: 20, stabilize: 20 }
  },
  {
    id: "continualRecovery",
    label: "Party members with Continual Recovery",
    bonus: { outOfCombatHeal: 45 }
  },
  {
    id: "wardMedic",
    label: "Party members with Continual Recovery and Ward Medic",
    bonus: { outOfCombatHeal: 85 }
  },
  {
    id: "focusHeal",
    label: "Party members with a Focus Healing Spell (Lay on Hands, Hymn of Healing, Goodberry...)",
    bonus: { combatHeal: 30, outOfCombatHeal: 40 }
  },
  {
    id: "bonMotDemoralize",
    label: "Party members that frequently uses Demoralize and/or Bon Mot",
    bonus: { debuffs: 35, targetWill: 15 }
  },
  {
    id: "trickMagicItem",
    label: "Extra traditions in which people use Trick Magic Items and buy utility scroll",
    bonus: { utilitySpell: 33 }
  },
  {
    id: "shieldRaiser",
    label: "Party members that actively raises shield or similar action",
    bonus: { soakHits: 15 }
  },
  {
    id: "shieldBlocker",
    label: "Party members that actively shield blocks",
    bonus: { soakHits: 15 }
  }
];

export const CLASSES = {
  fighter: {
    label: "Fighter",
    subclasses: null,
    primaryOptions: ["STR", "DEX"],
    secondaryOptions: ["CON", "DEX", "WIS", "CHA", "INT", "STR"],
  
    base: {
      sustainDpr: 45,
      singleTarget: 35,
      targetAC: 35,
      damageTypes: 25,
      soakHits: 75
    }
  },

  cleric: {
    label: "Cleric",
    fixedTradition: "Divine",
    subclasses: {
      "Cloistered Cleric": {
        burstDamage: 50,
        singleTarget: 5,
        buffs: 15,
        debuffs: 15,
        utilitySpell: 15,
        soakHits: -15
      },
      "Warpriest": {
        soakHits: 45,
        sustainDpr: 35,
        burstDamage: 40,
        singleTarget: 35,
        debuffs: -15,
        targetFortitude: 35,
        targetWill: 25,
        targetAC: 15,
        targetReflex: 5
      }
    },
    primaryOptions: ["WIS"],
    secondaryOptions: ["CHA", "CON", "STR", "DEX", "INT"],
    extraSelects: [
      {
        key: "font",
        label: "Divine Font",
        options: {
          "Healing Font": { combatHeal: 25, stabilize: 20 },
          "Harmful Font": { burstDamage: 10 }
        }
      }
    ],
    base: {
      burstDamage: 0,
      consistency: 55,
    }
  },

  rogue: {
    label: "Rogue",
    subclasses: {
      "Thief": { sustainDpr: 0, singleTarget: 0 },
      "Ruffian": { soakHits: 35, damageTypes: 20 },
      "Scoundrel": { debuffs: 35, actionDenial: 20 },
      "Mastermind": { targetAC: 25, debuffs: 15 }
    },
    primaryOptions: ["DEX", "STR", "CHA", "INT"],
    secondaryOptions: ["CON", "WIS", "CHA", "INT", "DEX", "STR"],
    base: {
      sustainDpr: 45,
      singleTarget: 45,
      consistency: 15,
      targetAC: 50,
      damageTypes: 55,
      soakHits: 45,
      debuffs: 55,
      actionDenial: 50
    }
  },

  wizard: {
    label: "Wizard",
    fixedTradition: "Arcane",
    primaryOptions: ["INT"],
    secondaryOptions: ["DEX", "CON", "WIS", "CHA", "STR"],
    base: {
      burstDamage: 45,
      sustainDpr: 0,
      singleTarget: 10,
      consistency: 75,
      soakHits: 20
    }
  }
};