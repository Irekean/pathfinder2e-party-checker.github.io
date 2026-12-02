export const METRIC_GROUPS = [
  {
    id: "offense",
    title: "Offense",
    metrics: [
      { key: "burstDamage", label: "Burst Damage" },
      { key: "sustainDpr", label: "Sustain DPR" },
      { key: "singleTarget", label: "Single Target" },
      { key: "multiTarget", label: "Multi Target" },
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
      { key: "acrobatics", label: "Acrobatics" },
      { key: "arcana", label: "Arcana" },
      { key: "athletics", label: "Athletics" },
      { key: "crafting", label: "Crafting" },
      { key: "deception", label: "Deception" },
      { key: "diplomacy", label: "Diplomacy" },
      { key: "intimidation", label: "Intimidation" },
      { key: "lore", label: "Lore" },
      { key: "medicine", label: "Medicine" },
      { key: "nature", label: "Nature" },
      { key: "occultism", label: "Occultism" },
      { key: "performance", label: "Performance" },
      { key: "religion", label: "Religion" },
      { key: "society", label: "Society" },
      { key: "stealth", label: "Stealth" },
      { key: "survival", label: "Survival" },
      { key: "thievery", label: "Thievery" }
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
    multiTarget: 95,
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
    combatHeal: 95,
    outOfCombatHeal: 70,
    stabilize: 90,
    buffs: 90,
    silverBullet: 80,
    targetFortitude: 90,
    targetWill: 85,
    targetAC: 15,
    targetReflex: 10,
    multiTarget: 60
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
    combatHeal: 65
  },
  Primal: {
    multiTarget: 90,
    damageTypes: 90,
    combatHeal: 85,
    outOfCombatHeal: 65,
    targetFortitude: 85,
    targetReflex: 85,
    targetAC: 10,
    targetWill: 10,
    actionDenial: 75
  }
};

// Primary attribute gives 100% of these values; Secondary attribute gives 60%
export const ATTRIBUTE_BONUSES = {
  STR: {
    athletics: 85,
    sustainDpr: 10,
    burstDamage: 5,
    soakHits: 10,
    targetFortitude: 30,
    targetReflex: 20
  },
  DEX: {
    acrobatics: 85,
    stealth: 85,
    thievery: 85,
    consistency: 10,
    targetAC: 20
  },
  CON: {
    soakHits: 35,
    stabilize: 15
  },
  INT: {
    arcana: 85,
    crafting: 85,
    lore: 85,
    occultism: 85,
    society: 85,
    targetAC: 15,
    targetFortitude: 10,
    targetReflex: 10,
    targetWill: 10
  },
  WIS: {
    medicine: 85,
    nature: 85,
    religion: 85,
    survival: 85,
    stabilize: 15,
    targetFortitude: 10,
    targetWill: 15
  },
  CHA: {
    deception: 85,
    diplomacy: 85,
    intimidation: 85,
    performance: 85,
    debuffs: 15,
    targetWill: 10
  }
};

export const PARTY_FEATS = [
  {
    id: "battleMedicine",
    label: "Someone has Battle Medicine",
    bonus: { combatHeal: 45, stabilize: 40 }
  },
  {
    id: "continualRecovery",
    label: "Continual Recovery / Ward Medic",
    bonus: { outOfCombatHeal: 85 }
  },
  {
    id: "focusHeal",
    label: "Someone has a Focus Healing Spell (Lay on Hands, Hymn of Healing, Goodberry...)",
    bonus: { combatHeal: 30, outOfCombatHeal: 75 }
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
    extraSelects: [
      {
        key: "stance",
        label: "Combat Style",
        options: {
          // Vicious Swing + heavy weapon spikes burst damage above normal strikes
          "Two-Handed / Vicious Swing": { burstDamage: 30, sustainDpr: 5, actionDenial: 25, soakHits: 10 },
          "Shield & One-Hand": { burstDamage: 5, soakHits: 35, actionDenial: 20, sustainDpr: 0 },
          "Dual-Wield": { burstDamage: 10, sustainDpr: 5, singleTarget: 20, consistency: 15 },
          "Ranged / Archer": { burstDamage: 5, consistency: 25, singleTarget: 15, soakHits: -35 }
        }
      }
    ],
    base: {
      sustainDpr: 90,
      burstDamage: 25,
      singleTarget: 90,
      multiTarget: 30,
      consistency: 90,
      targetAC: 35,
      targetFortitude: 20,
      targetReflex: 20,
      targetWill: 10,
      damageTypes: 65,
      soakHits: 75,
      actionDenial: 65
    }
  },

  cleric: {
    label: "Cleric",
    fixedTradition: "Divine",
    subclasses: {
      "Cloistered Cleric": {
        combatHeal: 15,
        buffs: 15,
        debuffs: 15,
        utilitySpell: 15,
        soakHits: -15
      },
      "Warpriest": {
        soakHits: 45,
        sustainDpr: 35,
        burstDamage: 10,
        singleTarget: 45,
        combatHeal: 5,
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
          "Healing Font": { combatHeal: 25, outOfCombatHeal: 25, stabilize: 20 },
          "Harmful Font": { burstDamage: 55, singleTarget: 45, multiTarget: 20, combatHeal: -25 }
        }
      }
    ],
    base: {
      sustainDpr: 20,
      burstDamage: 35,
      consistency: 55
    }
  },

  rogue: {
    label: "Rogue",
    subclasses: {
      "Thief": { sustainDpr: 5, singleTarget: 15 },
      "Ruffian": { soakHits: 35, damageTypes: 20 },
      "Scoundrel": { debuffs: 35, actionDenial: 20 },
      "Mastermind": { targetAC: 25, debuffs: 15 }
    },
    primaryOptions: ["DEX", "STR", "CHA", "INT"],
    secondaryOptions: ["CON", "WIS", "CHA", "INT", "DEX", "STR"],
    extraSelects: [
      {
        key: "stance",
        label: "Combat Style",
        options: {
          "Melee Flanking": { sustainDpr: 5, singleTarget: 15, soakHits: 10 },
          "Ranged / Skirmisher": { consistency: 15, soakHits: -25 }
        }
      }
    ],
    base: {
      sustainDpr: 90,
      burstDamage: 20,
      singleTarget: 80,
      multiTarget: 25,
      consistency: 75,
      targetAC: 25,
      targetFortitude: 15,
      targetReflex: 15,
      targetWill: 5,
      damageTypes: 55,
      soakHits: 45,
      debuffs: 55,
      actionDenial: 50
    }
  },

  wizard: {
    label: "Wizard",
    fixedTradition: "Arcane",
    subclasses: {
      "School of Battle Magic": { burstDamage: 20, multiTarget: 15, singleTarget: 20 },
      "School of Civic Wizardry": { utilitySpell: 15, actionDenial: 25 },
      "School of Mentalism": { targetAC: 20, debuffs: 20 },
      "School of Ars Grammatica": { silverBullet: 25, buffs: 20, debuffs: 15 }
    },
    primaryOptions: ["INT"],
    secondaryOptions: ["DEX", "CON", "WIS", "CHA", "STR"],
    extraSelects: [
      {
        key: "thesis",
        label: "Arcane Thesis",
        options: {
          "Spell Blending": { burstDamage: 15, multiTarget: 10, silverBullet: 10 },
          "Improved Familiar Attunement": { utilitySpell: 15 },
          "Spell Substitution": { silverBullet: 25, utilitySpell: 20 },
          "Staff Nexus": { consistency: 20, buffs: 15 }
        }
      }
    ],
    base: {
      burstDamage: 75,
      sustainDpr: 30,
      singleTarget: 55,
      consistency: 65,
      soakHits: 20
    }
  }
};