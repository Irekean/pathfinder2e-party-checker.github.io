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
    combatHeal: 80,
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
    combatHeal: 70,
    multiTarget: 45
  },
  Primal: {
    multiTarget: 90,
    damageTypes: 90,
    combatHeal: 80,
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
    label: "Someone has Battle Medicine",
    bonus: { combatHeal: 40, stabilize: 40 }
  },
  {
    id: "continualRecovery",
    label: "Continual Recovery / Ward Medic",
    bonus: { outOfCombatHeal: 85 }
  },
  {
    id: "focusHeal",
    label: "Someone has a Focus Healing Spell (Lay on Hands, Hymn of Healing, Goodberry...)",
    bonus: { combatHeal: 30, outOfCombatHeal: 51 }
  },
  {
    id: "blessedOne",
    label: "Medic / Blessed One Dedication",
    bonus: { combatHeal: 40, stabilize: 35 }
  },
  {
    id: "bonMotDemoralize",
    label: "Dedicated Demoralize / Bon Mot User",
    bonus: { debuffs: 35, targetAC: 20, targetWill: 15 }
  },
  {
    id: "consumableBurst",
    label: "Party uses offensive consumables / bombs / scrolls for burst spikes",
    bonus: { burstDamage: 35, damageTypes: 15 }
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
        combatHeal: 15,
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
          "Harmful Font": { burstDamage: 0, singleTarget: 0, multiTarget: 0, combatHeal: -25 }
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