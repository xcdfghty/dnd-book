import { RuleEntry } from '../types/compendium';

export const RULES_DATA: RuleEntry[] = [
  {
    id: 'rule-ability-checks',
    title: 'Ability Scores, Modifiers & Checks',
    category: 'Core Mechanics',
    chapterNumber: 'I.01',
    summary: 'How the six abilities govern d20 rolls, proficiency bonuses, advantage/disadvantage, and difficulty classes.',
    keywords: ['ability', 'modifier', 'skill', 'dc', 'difficulty', 'advantage', 'disadvantage', 'proficiency', 'passive', 'contest'],
    sections: [
      {
        heading: 'The Core d20 Mechanic',
        paragraphs: [
          'Every ability check, attack roll, and saving throw follows a three-step sequence: roll a d20 and add the relevant ability modifier; apply bonuses (such as your proficiency bonus) and penalties; then compare the total to a target number (Difficulty Class for checks and saves, or Armor Class for attacks). If the total equals or exceeds the target number, the roll succeeds.',
        ],
        table: {
          caption: 'Ability Scores and Modifiers',
          headers: ['Score', 'Modifier', 'Score', 'Modifier', 'Score', 'Modifier'],
          rows: [
            ['1', '-5', '12–13', '+1', '22–23', '+6'],
            ['2–3', '-4', '14–15', '+2', '24–25', '+7'],
            ['4–5', '-3', '16–17', '+3', '26–27', '+8'],
            ['6–7', '-2', '18–19', '+4', '28–29', '+9'],
            ['8–9', '-1', '20–21', '+5', '30', '+10'],
            ['10–11', '+0', '—', '—', '—', '—'],
          ],
        },
      },
      {
        heading: 'Advantage & Disadvantage',
        paragraphs: [
          'When a rule grants advantage or imposes disadvantage, roll a second d20 when making the roll. Use the higher of the two rolls for advantage, or the lower roll for disadvantage.',
          'Multiple instances of advantage or disadvantage never stack. If circumstances grant both advantage and disadvantage on the same roll, they cancel out completely and you roll a single d20, regardless of how many sources of either apply.',
        ],
      },
      {
        heading: 'Difficulty Class Ladder & Skills',
        paragraphs: [
          'The Dungeon Master assigns a Difficulty Class (DC) whenever an action has a meaningful chance of failure and consequence. Passive checks equal 10 + all modifiers that normally apply (+5 for advantage, -5 for disadvantage).',
        ],
        table: {
          caption: 'Typical Difficulty Classes',
          headers: ['Task Difficulty', 'DC', 'Example'],
          rows: [
            ['Very Easy', '5', 'Climb a knotted rope; notice a loud commotion'],
            ['Easy', '10', 'Hear an approaching guard in armor; track through mud'],
            ['Medium', '15', 'Pick a standard lock; leap a 12-foot chasm'],
            ['Hard', '20', 'Swim against a raging current; decipher a coded journal'],
            ['Very Hard', '25', 'Track across bare stone after rain; persuade a hostile rival'],
            ['Nearly Impossible', '30', 'Leap 30 feet from standing; soothe an enraged ancient dragon'],
          ],
        },
      },
      {
        heading: 'The Eighteen Skills by Ability',
        paragraphs: [
          'Each skill represents a focused aspect of an ability score. Proficiency in a skill lets you add your proficiency bonus to ability checks made with that skill.',
        ],
        bullets: [
          'Strength: Athletics (climbing, jumping, swimming, grappling)',
          'Dexterity: Acrobatics, Sleight of Hand, Stealth',
          'Intelligence: Arcana, History, Investigation, Nature, Religion',
          'Wisdom: Animal Handling, Insight, Medicine, Perception, Survival',
          'Charisma: Deception, Intimidation, Performance, Persuasion',
        ],
      },
    ],
  },
  {
    id: 'rule-combat-sequence',
    title: 'Combat Sequence, Initiative & Movement',
    category: 'Combat',
    chapterNumber: 'I.02',
    summary: 'Turn order, surprise, breaking up movement, difficult terrain, jumping, and squeezing.',
    keywords: ['combat', 'initiative', 'surprise', 'movement', 'speed', 'difficult terrain', 'jump', 'climb', 'swim', 'prone', 'squeeze'],
    sections: [
      {
        heading: 'The Order of Combat',
        paragraphs: [
          'A round represents about 6 seconds in the game world. Each participant takes a turn in initiative order.',
        ],
        bullets: [
          '1. Determine Surprise: The DM compares the Stealth checks of anyone hiding with the passive Wisdom (Perception) scores of each creature on the opposing side. Any creature that does not notice a threat is surprised and cannot move or take an action on its first turn, and cannot take a reaction until that turn ends.',
          '2. Establish Positions: The DM determines where creatures and hazards are located based on marching order or stated positions.',
          '3. Roll Initiative: Every participant makes a Dexterity check. Ties among monsters or between players and monsters are resolved by the DM.',
          '4. Take Turns: On your turn you may move a distance up to your speed and take one action, plus any eligible bonus action.',
          '5. Begin the Next Round: Once everyone has had a turn, the next round starts at the top of initiative.',
        ],
      },
      {
        heading: 'Movement & Special Terrain',
        paragraphs: [
          'You can break up your movement on your turn, using some before and some after your action. If you have multiple speeds (such as walking and flying), subtract the distance already moved from the new speed when switching.',
        ],
        bullets: [
          'Difficult Terrain: Every foot of movement in difficult terrain costs 1 extra foot (2 feet per foot moved), even when multiple difficult terrain effects overlap.',
          'Dropping Prone & Standing Up: Dropping prone costs 0 feet of movement. Standing up costs an amount of movement equal to half your speed.',
          'Climbing, Swimming & Crawling: Each foot of movement costs 1 extra foot (2 extra feet in difficult terrain) unless you have a climbing or swimming speed.',
          'High & Long Jumps: With a 10-foot running start, you long jump a number of feet equal to your Strength score (half from standing) and high jump 3 + your Strength modifier feet (half from standing).',
          'Squeezing: A creature can squeeze through a space large enough for a creature one size smaller at double movement cost, with disadvantage on attack rolls and Dexterity saves, and attacks against it have advantage.',
        ],
      },
    ],
  },
  {
    id: 'rule-actions-combat',
    title: 'Actions in Combat, Grappling & Cover',
    category: 'Combat',
    chapterNumber: 'I.03',
    summary: 'All standard combat actions, bonus actions, reactions, opportunity attacks, grappling, shoving, and cover.',
    keywords: ['action', 'attack', 'dash', 'disengage', 'dodge', 'help', 'hide', 'ready', 'search', 'grapple', 'shove', 'opportunity', 'reaction', 'bonus action', 'cover', 'two-weapon'],
    sections: [
      {
        heading: 'Standard Combat Actions',
        paragraphs: [
          'When you take your action on your turn, you can choose one of the universal actions below or an action granted by a class feature, spell, or monster stat block.',
        ],
        bullets: [
          'Attack: Make one melee or ranged attack (or multiple attacks with the Extra Attack feature).',
          'Cast a Spell: Cast a spell with a casting time of 1 action.',
          'Dash: Gain extra movement for the current turn equal to your speed after applying any modifiers.',
          'Disengage: Your movement does not provoke opportunity attacks for the rest of the turn.',
          'Dodge: Until the start of your next turn, any attack roll made against you has disadvantage if you can see the attacker, and you make Dexterity saving throws with advantage (lost if incapacitated or speed drops to 0).',
          'Help: Grant an ally advantage on their next ability check for a task you assist with, or advantage on their next attack roll against a creature within 5 feet of you before your next turn.',
          'Hide: Make a Dexterity (Stealth) check in an attempt to become unseen and unheard.',
          'Ready: Choose a perceivable trigger and either an action you will take or movement up to your speed using your reaction before the start of your next turn. Readying a spell requires concentration and expends the slot even if never triggered.',
          'Search: Devote attention to finding something via a Wisdom (Perception) or Intelligence (Investigation) check.',
          'Use an Object: Interact with a second object or activate an item requiring an action.',
        ],
      },
      {
        heading: 'Reactions & Opportunity Attacks',
        paragraphs: [
          'You get one reaction per round, which refreshes at the start of your turn. You can make an opportunity attack using your reaction when a hostile creature you can see moves out of your reach. The attack interrupts the provoking creature’s movement, occurring right before it leaves your reach.',
          'Teleporting, or being moved without using movement, action, or reaction (such as falling or being shoved), does not provoke opportunity attacks.',
        ],
      },
      {
        heading: 'Grappling, Shoving & Two-Weapon Fighting',
        paragraphs: [
          'When you take the Attack action, you can replace one of your attacks with a special melee attack to grapple or shove a creature within reach that is no more than one size larger than you.',
        ],
        bullets: [
          'Grapple: Contested Strength (Athletics) check against the target’s Strength (Athletics) or Dexterity (Acrobatics) check. On success, the target is grappled. You need at least one free hand.',
          'Shove: Same contest as grappling. On success, you either knock the target prone or push it 5 feet away from you.',
          'Two-Weapon Fighting: When you take the Attack action and attack with a light melee weapon in one hand, you can use a bonus action to attack with a different light melee weapon in your other hand. You do not add your ability modifier to the bonus attack’s damage unless it is negative.',
        ],
      },
      {
        heading: 'Cover',
        paragraphs: [
          'Obstacles can protect a target from attacks and certain area effects. If a target is behind multiple sources of cover, only the most protective degree applies.',
        ],
        table: {
          caption: 'Degrees of Cover',
          headers: ['Cover', 'Benefit', 'Typical Obstacles'],
          rows: [
            ['Half Cover', '+2 bonus to AC and Dexterity saving throws', 'Low wall, furniture, creatures, narrow tree trunk'],
            ['Three-Quarters Cover', '+5 bonus to AC and Dexterity saving throws', 'Portcullis, arrow slit, thick tree trunk'],
            ['Total Cover', 'Cannot be targeted directly by an attack or spell', 'Completely concealed behind a solid wall or pillar'],
          ],
        },
      },
    ],
  },
  {
    id: 'rule-damage-healing-death',
    title: 'Damage, Healing, Temporary HP & Death',
    category: 'Damage & Death',
    chapterNumber: 'I.04',
    summary: 'Critical hits, resistances, damage types, dropping to 0 HP, death saving throws, and instant death.',
    keywords: ['damage', 'critical', 'resistance', 'vulnerability', 'immunity', 'healing', 'death', 'saving throw', 'stabilize', 'temporary hp', 'knockout'],
    sections: [
      {
        heading: 'Critical Hits, Resistance & Vulnerability',
        paragraphs: [
          'When you score a critical hit (a natural 20 on an attack roll), roll all of the attack’s damage dice twice and add them together, then add any relevant modifiers. Extra dice from features like Sneak Attack or Divine Smite are also doubled.',
          'Resistance halves damage of a given type (rounded down). Vulnerability doubles it. Resistance and vulnerability apply after all other modifiers to damage, and multiple instances of resistance or vulnerability to the same damage type do not stack.',
        ],
      },
      {
        heading: 'The Thirteen Damage Types',
        paragraphs: [
          'Damage types carry no inherent mechanical rules on their own, but traits, spells, resistances, and vulnerabilities reference them.',
        ],
        bullets: [
          'Physical: Bludgeoning, Piercing, Slashing',
          'Elemental & Energy: Acid, Cold, Fire, Force, Lightning, Poison, Radiant, Thunder',
          'Otherworldly: Necrotic, Psychic',
        ],
      },
      {
        heading: 'Dropping to 0 Hit Points & Death Saving Throws',
        paragraphs: [
          'When damage reduces you to 0 hit points and there is leftover damage, you die instantly if the remaining damage equals or exceeds your hit point maximum. Otherwise, you fall unconscious until you regain any hit points.',
          'Whenever you start your turn with 0 hit points, make a special saving throw (a death saving throw) by rolling a d20 with no modifiers:',
        ],
        bullets: [
          '10 or higher: One success. Three successes stabilize you at 0 HP.',
          '9 or lower: One failure. Three failures kill your character.',
          'Rolling a 1: Counts as two failures.',
          'Rolling a 20: You immediately regain 1 hit point and wake up.',
          'Taking Damage at 0 HP: You suffer one death save failure (two failures if the damage is from a critical hit). Any attack from within 5 feet against an unconscious creature is an automatic critical hit if it hits.',
          'Stabilizing: A DC 10 Wisdom (Medicine) check as an action stabilizes a creature at 0 HP; a stable unconscious creature regains 1 HP after 1d4 hours.',
          'Knocking a Creature Out: When an attacker reduces a creature to 0 HP with a melee attack, the attacker can choose to knock the creature unconscious and stable instead of lethal damage.',
          'Temporary Hit Points: Temporary HP are absorbed first before real HP, cannot be healed back, and never stack—when gaining new temporary HP, choose the higher value or keep your current pool.',
        ],
      },
    ],
  },
  {
    id: 'rule-spellcasting-mechanics',
    title: 'Spellcasting Rules, Concentration & Areas',
    category: 'Spellcasting',
    chapterNumber: 'I.05',
    summary: 'Spell slots, bonus action casting limits, V/S/M components, concentration saves, and AoE shapes.',
    keywords: ['spellcasting', 'concentration', 'ritual', 'components', 'verbal', 'somatic', 'material', 'focus', 'area of effect', 'cone', 'sphere', 'cube', 'line', 'cylinder', 'bonus action spell'],
    sections: [
      {
        heading: 'Casting Time & Bonus Action Restriction',
        paragraphs: [
          'Most spells require 1 action to cast, though some use 1 bonus action, 1 reaction, or minutes/hours. A spell cast with a bonus action is especially swift: if you cast any spell as a bonus action, you cannot cast another spell during the same turn, except for a cantrip with a casting time of 1 action.',
          'Ritual spells can be cast without expending a spell slot if the caster has the Ritual Casting feature (or casts from a class that allows it), adding 10 minutes to the normal casting time.',
        ],
      },
      {
        heading: 'Components (Verbal, Somatic, Material)',
        paragraphs: [
          'If a spell requires one or more components and you cannot provide them, you cannot cast the spell.',
        ],
        bullets: [
          'Verbal (V): Chanting of mystic words. Cannot be cast while gagged or in an area of silence.',
          'Somatic (S): Forceful gestures requiring free use of at least one hand.',
          'Material (M): Specific objects or a spellcasting focus/component pouch. A focus or pouch replaces costless materials that are not consumed. If a material component has a listed gold cost or is consumed, you must possess that exact item.',
        ],
      },
      {
        heading: 'Concentration',
        paragraphs: [
          'Some spells require ongoing concentration. You lose concentration if you cast another spell requiring concentration, if you are incapacitated or killed, or if you fail a Constitution saving throw after taking damage.',
          'The Constitution saving throw DC equals 10 or half the damage you take, whichever number is higher. You make a separate save for each source of damage.',
        ],
      },
      {
        heading: 'Areas of Effect',
        paragraphs: [
          'A spell’s point of origin determines where the area begins and whether solid obstacles block its spread.',
        ],
        table: {
          caption: 'Standard Spell Geometry',
          headers: ['Shape', 'Point of Origin', 'Rule'],
          rows: [
            ['Cone', 'Emitter’s square/point', 'Width at any distance equals the distance from the point of origin'],
            ['Cube', 'Any point on a face', 'Size equals the length of each side'],
            ['Cylinder', 'Center of top or bottom circle', 'Extends straight up or down to specified height'],
            ['Line', 'Emitter’s space', 'Extends its full length in a straight path of specified width'],
            ['Sphere', 'Center point', 'Extends outward in a radius in all directions'],
          ],
        },
      },
    ],
  },
  {
    id: 'rule-adventuring-rest',
    title: 'Resting, Vision, Light & Travel',
    category: 'Adventuring & Rest',
    chapterNumber: 'I.06',
    summary: 'Short and long rests, bright/dim/darkness rules, darkvision, falling, suffocation, and travel pace.',
    keywords: ['rest', 'short rest', 'long rest', 'hit dice', 'light', 'darkness', 'darkvision', 'blindsight', 'truesight', 'travel', 'falling', 'suffocation', 'obscured'],
    sections: [
      {
        heading: 'Short & Long Rests',
        paragraphs: [
          'A short rest is a period of downtime at least 1 hour long during which a character does nothing more strenuous than eating, drinking, reading, and tending to wounds. At the end of a short rest, a character can spend one or more Hit Dice up to their maximum, rolling each die and adding their Constitution modifier to regain HP.',
          'A long rest is a period of extended downtime at least 8 hours long (including at least 6 hours of sleep and no more than 2 hours of light activity such as keeping watch). At the end of a long rest, a character regains all lost HP and spent Hit Dice up to half their total number of Hit Dice (minimum 1). You can benefit from only one long rest in a 24-hour period and must have at least 1 HP at the start.',
        ],
      },
      {
        heading: 'Vision, Obscurement & Senses',
        paragraphs: [
          'The presence or absence of light creates three categories of illumination, which pair with obscurement rules for Perception checks.',
        ],
        bullets: [
          'Bright Light: Normal vision; gloomy days still count as bright light.',
          'Dim Light (Lightly Obscured): Creates shadows. Creatures have disadvantage on Wisdom (Perception) checks that rely on sight.',
          'Darkness (Heavily Obscured): Blocks vision entirely; a creature trying to see into a heavily obscured area effectively suffers from the blinded condition.',
          'Darkvision: Allows seeing in dim light within range as if it were bright light, and in darkness as if it were dim light (in shades of gray only).',
          'Blindsight: Perceives surroundings without relying on sight within a specific radius.',
          'Truesight: Sees in normal and magical darkness, sees invisible creatures and objects, detects visual illusions, perceives original forms of shapechangers, and sees into the Ethereal Plane.',
        ],
      },
      {
        heading: 'Travel Pace, Falling & Suffocation',
        paragraphs: [
          'A creature falling from a height takes 1d6 bludgeoning damage for every 10 feet fallen, to a maximum of 20d6, and lands prone unless it avoids taking damage. A creature can hold its breath for 1 + its Constitution modifier minutes (minimum 30 seconds); when out of breath, it survives for a number of rounds equal to its Constitution modifier (minimum 1) before dropping to 0 HP and dying.',
        ],
        table: {
          caption: 'Overland Travel Pace',
          headers: ['Pace', 'Minute', 'Hour', 'Day', 'Effect'],
          rows: [
            ['Fast', '400 feet', '4 miles', '30 miles', '-5 penalty to passive Wisdom (Perception) scores'],
            ['Normal', '300 feet', '3 miles', '24 miles', 'No penalty'],
            ['Slow', '200 feet', '2 miles', '18 miles', 'Able to use Stealth'],
          ],
        },
      },
    ],
  },
  // All 15 Conditions as crisp, individually searchable entries
  {
    id: 'cond-blinded',
    title: 'Condition: Blinded',
    category: 'Conditions',
    chapterNumber: 'I.07',
    summary: 'Cannot see; auto-fails sight checks; attacks against have advantage and own attacks have disadvantage.',
    keywords: ['blinded', 'condition', 'sight', 'disadvantage'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['A blinded creature suffers severe combat and perceptual penalties until sight is restored.'],
        bullets: [
          'A blinded creature cannot see and automatically fails any ability check that requires sight.',
          'Attack rolls against the creature have advantage, and the creature’s attack rolls have disadvantage.',
        ],
      },
    ],
  },
  {
    id: 'cond-charmed',
    title: 'Condition: Charmed',
    category: 'Conditions',
    chapterNumber: 'I.08',
    summary: 'Cannot attack or harm the charmer; charmer has advantage on social ability checks.',
    keywords: ['charmed', 'condition', 'social', 'charisma'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Magical or supernatural charm alters how a creature treats its charmer without stripping free will unless specified by the effect.'],
        bullets: [
          'A charmed creature cannot attack the charmer or target the charmer with harmful abilities or magical effects.',
          'The charmer has advantage on any ability check to interact socially with the creature.',
        ],
      },
    ],
  },
  {
    id: 'cond-deafened',
    title: 'Condition: Deafened',
    category: 'Conditions',
    chapterNumber: 'I.09',
    summary: 'Cannot hear and automatically fails any ability check requiring hearing.',
    keywords: ['deafened', 'condition', 'hearing'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['A deafened creature cannot hear and automatically fails any ability check that requires hearing.'],
      },
    ],
  },
  {
    id: 'cond-exhaustion',
    title: 'Condition: Exhaustion',
    category: 'Conditions',
    chapterNumber: 'I.10',
    summary: 'Six cumulative levels of fatigue ranging from ability check disadvantage to death at level 6.',
    keywords: ['exhaustion', 'condition', 'fatigue', 'levels', 'rest', 'frenzy', 'starvation'],
    sections: [
      {
        heading: 'Cumulative Exhaustion Levels',
        paragraphs: [
          'Exhaustion is measured in six levels. An effect can give a creature one or more levels of exhaustion; if an already exhausted creature suffers another effect that causes exhaustion, its current level increases by the amount specified.',
          'Finishing a long rest reduces a creature’s exhaustion level by 1, provided that the creature has also ingested some food and drink.',
        ],
        table: {
          caption: 'Levels of Exhaustion',
          headers: ['Level', 'Cumulative Effect'],
          rows: [
            ['1', 'Disadvantage on ability checks'],
            ['2', 'Speed halved'],
            ['3', 'Disadvantage on attack rolls and saving throws'],
            ['4', 'Hit point maximum halved'],
            ['5', 'Speed reduced to 0'],
            ['6', 'Death'],
          ],
        },
      },
    ],
  },
  {
    id: 'cond-frightened',
    title: 'Condition: Frightened',
    category: 'Conditions',
    chapterNumber: 'I.11',
    summary: 'Disadvantage on checks and attacks while source is in sight; cannot willingly move closer to the source.',
    keywords: ['frightened', 'fear', 'condition', 'disadvantage'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Fear restricts both offensive accuracy and movement toward its source.'],
        bullets: [
          'A frightened creature has disadvantage on ability checks and attack rolls while the source of its fear is within line of sight.',
          'The creature cannot willingly move closer to the source of its fear.',
        ],
      },
    ],
  },
  {
    id: 'cond-grappled',
    title: 'Condition: Grappled',
    category: 'Conditions',
    chapterNumber: 'I.12',
    summary: 'Speed becomes 0; ends if grappler is incapacitated or creature leaves grappler’s reach.',
    keywords: ['grappled', 'condition', 'speed', 'escape'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['A grappled creature can still attack, cast spells, and act normally except for movement.'],
        bullets: [
          'A grappled creature’s speed becomes 0, and it cannot benefit from any bonus to its speed.',
          'The condition ends if the grappler is incapacitated.',
          'The condition also ends if an effect removes the grappled creature from the reach of the grappler or grappling effect, such as when a creature is hurled away by the thunderwave spell.',
        ],
      },
    ],
  },
  {
    id: 'cond-incapacitated',
    title: 'Condition: Incapacitated',
    category: 'Conditions',
    chapterNumber: 'I.13',
    summary: 'Cannot take actions or reactions; breaks concentration.',
    keywords: ['incapacitated', 'condition', 'actions', 'reactions', 'concentration'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: [
          'An incapacitated creature cannot take actions or reactions. Being incapacitated also breaks concentration on any active spell.',
        ],
      },
    ],
  },
  {
    id: 'cond-invisible',
    title: 'Condition: Invisible',
    category: 'Conditions',
    chapterNumber: 'I.14',
    summary: 'Impossible to see without special senses; attacks have advantage and attacks against have disadvantage.',
    keywords: ['invisible', 'condition', 'stealth', 'advantage', 'heavily obscured'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Invisibility grants significant stealth and combat advantages, though the creature can still be heard or leave tracks.'],
        bullets: [
          'An invisible creature is impossible to see without the aid of magic or a special sense. For the purpose of hiding, the creature is heavily obscured. The creature’s location can be detected by any noise it makes or any tracks it leaves.',
          'Attack rolls against the creature have disadvantage, and the creature’s attack rolls have advantage.',
        ],
      },
    ],
  },
  {
    id: 'cond-paralyzed',
    title: 'Condition: Paralyzed',
    category: 'Conditions',
    chapterNumber: 'I.15',
    summary: 'Incapacitated, cannot move or speak; auto-fails STR/DEX saves; melee hits within 5 ft are critical hits.',
    keywords: ['paralyzed', 'condition', 'critical', 'incapacitated'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Paralysis is one of the deadliest combat conditions.'],
        bullets: [
          'A paralyzed creature is incapacitated and cannot move or speak.',
          'The creature automatically fails Strength and Dexterity saving throws.',
          'Attack rolls against the creature have advantage.',
          'Any attack that hits the creature is a critical hit if the attacker is within 5 feet of the creature.',
        ],
      },
    ],
  },
  {
    id: 'cond-petrified',
    title: 'Condition: Petrified',
    category: 'Conditions',
    chapterNumber: 'I.16',
    summary: 'Transformed into solid inanimate substance; weight x10; resistance to all damage; immune to poison and disease.',
    keywords: ['petrified', 'condition', 'stone', 'statue', 'resistance'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['A petrified creature and all nonmagical objects it carries are turned into a solid inanimate substance (usually stone).'],
        bullets: [
          'Weight increases by a factor of ten, and the creature ceases aging.',
          'The creature is incapacitated, cannot move or speak, and is unaware of its surroundings.',
          'Attack rolls against the creature have advantage, and it automatically fails Strength and Dexterity saving throws.',
          'The creature has resistance to all damage and is immune to poison and disease (existing poison or disease is suspended, not neutralized).',
        ],
      },
    ],
  },
  {
    id: 'cond-poisoned',
    title: 'Condition: Poisoned',
    category: 'Conditions',
    chapterNumber: 'I.17',
    summary: 'Disadvantage on attack rolls and ability checks.',
    keywords: ['poisoned', 'condition', 'disadvantage'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: [
          'A poisoned creature has disadvantage on attack rolls and ability checks. Note that saving throws are not affected by the poisoned condition.',
        ],
      },
    ],
  },
  {
    id: 'cond-prone',
    title: 'Condition: Prone',
    category: 'Conditions',
    chapterNumber: 'I.18',
    summary: 'Crawl at double cost; own attacks have disadvantage; melee attacks within 5 ft have advantage, ranged attacks have disadvantage.',
    keywords: ['prone', 'condition', 'crawl', 'melee', 'ranged'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Knocking enemies prone rewards melee allies while protecting against distant ranged fire.'],
        bullets: [
          'A prone creature’s only movement option is to crawl, unless it stands up and thereby ends the condition (standing costs half your speed).',
          'The creature has disadvantage on attack rolls.',
          'An attack roll against the creature has advantage if the attacker is within 5 feet of the creature. Otherwise, the attack roll has disadvantage.',
        ],
      },
    ],
  },
  {
    id: 'cond-restrained',
    title: 'Condition: Restrained',
    category: 'Conditions',
    chapterNumber: 'I.19',
    summary: 'Speed 0; attacks against have advantage; own attacks and Dexterity saving throws have disadvantage.',
    keywords: ['restrained', 'condition', 'speed', 'dexterity'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Unlike grappled, restrained hinders both attacks and dodging.'],
        bullets: [
          'A restrained creature’s speed becomes 0, and it cannot benefit from any bonus to its speed.',
          'Attack rolls against the creature have advantage, and the creature’s attack rolls have disadvantage.',
          'The creature has disadvantage on Dexterity saving throws.',
        ],
      },
    ],
  },
  {
    id: 'cond-stunned',
    title: 'Condition: Stunned',
    category: 'Conditions',
    chapterNumber: 'I.20',
    summary: 'Incapacitated, cannot move, speaks falteringly; auto-fails STR/DEX saves; attacks against have advantage.',
    keywords: ['stunned', 'condition', 'incapacitated', 'monk'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['Stunned strips actions and defenses without turning hits into automatic criticals.'],
        bullets: [
          'A stunned creature is incapacitated, cannot move, and can speak only falteringly.',
          'The creature automatically fails Strength and Dexterity saving throws.',
          'Attack rolls against the creature have advantage.',
        ],
      },
    ],
  },
  {
    id: 'cond-unconscious',
    title: 'Condition: Unconscious',
    category: 'Conditions',
    chapterNumber: 'I.21',
    summary: 'Incapacitated, drops everything, falls prone; unaware; auto-fails STR/DEX saves; hits within 5 ft are crits.',
    keywords: ['unconscious', 'condition', 'sleep', '0 hp', 'critical'],
    sections: [
      {
        heading: 'Effects',
        paragraphs: ['An unconscious creature is completely helpless until awakened or healed.'],
        bullets: [
          'An unconscious creature is incapacitated, cannot move or speak, and is unaware of its surroundings.',
          'The creature drops whatever it is holding and falls prone.',
          'The creature automatically fails Strength and Dexterity saving throws.',
          'Attack rolls against the creature have advantage.',
          'Any attack that hits the creature is a critical hit if the attacker is within 5 feet of the creature.',
        ],
      },
    ],
  },
];
