export type ChapterId = 'contents' | 'rules' | 'spells' | 'monsters' | 'classes' | 'bookmarks';

export type RuleCategory =
  | 'Core Mechanics'
  | 'Combat'
  | 'Damage & Death'
  | 'Conditions'
  | 'Spellcasting'
  | 'Adventuring & Rest';

export interface RuleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface RuleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: RuleTable;
}

export interface RuleEntry {
  id: string;
  title: string;
  category: RuleCategory;
  chapterNumber: string;
  summary: string;
  keywords: string[];
  sections: RuleSection[];
}

export type SpellSchool =
  | 'Abjuration'
  | 'Conjuration'
  | 'Divination'
  | 'Enchantment'
  | 'Evocation'
  | 'Illusion'
  | 'Necromancy'
  | 'Transmutation';

export type SpellClass =
  | 'Bard'
  | 'Cleric'
  | 'Druid'
  | 'Paladin'
  | 'Ranger'
  | 'Sorcerer'
  | 'Warlock'
  | 'Wizard';

export interface SpellEntry {
  id: string;
  name: string;
  level: number; // 0 = Cantrip, 1..9
  school: SpellSchool;
  castingTime: string;
  range: string;
  components: string;
  material?: string;
  duration: string;
  concentration: boolean;
  ritual: boolean;
  classes: SpellClass[];
  description: string[];
  higherLevels?: string;
}

export type MonsterType =
  | 'Aberration'
  | 'Beast'
  | 'Celestial'
  | 'Construct'
  | 'Dragon'
  | 'Elemental'
  | 'Fey'
  | 'Fiend'
  | 'Giant'
  | 'Humanoid'
  | 'Monstrosity'
  | 'Ooze'
  | 'Plant'
  | 'Undead';

export type CreatureSize = 'Tiny' | 'Small' | 'Medium' | 'Large' | 'Huge' | 'Gargantuan';

export interface MonsterTrait {
  name: string;
  description: string;
}

export interface MonsterEntry {
  id: string;
  name: string;
  size: CreatureSize;
  type: MonsterType;
  subtype?: string;
  alignment: string;
  armorClass: string;
  hitPoints: string;
  speed: string;
  abilities: {
    str: number;
    dex: number;
    con: number;
    int: number;
    wis: number;
    cha: number;
  };
  savingThrows?: string;
  skills?: string;
  damageVulnerabilities?: string;
  damageResistances?: string;
  damageImmunities?: string;
  conditionImmunities?: string;
  senses: string;
  languages: string;
  cr: string;
  crNumeric: number;
  xp: number;
  traits?: MonsterTrait[];
  actions: MonsterTrait[];
  reactions?: MonsterTrait[];
  legendaryActions?: {
    intro: string;
    options: MonsterTrait[];
  };
  lore?: string;
}

export interface ClassFeature {
  level: number;
  name: string;
  description: string;
}

export interface ClassSubclass {
  name: string;
  sourceLabel: string;
  summary: string;
  highlights: string[];
}

export interface ClassEntry {
  id: string;
  name: string;
  archetype: string;
  hitDie: string;
  primaryAbility: string;
  savingThrows: string[];
  armorProficiencies: string;
  weaponProficiencies: string;
  toolProficiencies: string;
  skillChoices: string;
  startingEquipment: string[];
  summary: string;
  spellcastingAbility?: string;
  tableHeaders: string[];
  levelTable: string[][];
  features: ClassFeature[];
  subclasses: ClassSubclass[];
}

export interface BookmarkRef {
  kind: 'rule' | 'spell' | 'monster' | 'class';
  id: string;
  addedAt: number;
}

export type ReadingScale = 'compact' | 'standard' | 'large';
