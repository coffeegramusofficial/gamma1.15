import { GameCard, UnitCard, BonusCard } from './cardGame';

export const UNIT_CARDS: UnitCard[] = [
  {
    id: 'baba_yaga',
    name: 'Baba Yaga',
    type: 'unit',
    rarity: 'legendary',
    supplyCost: 6,
    attack: 3,
    defense: 2,
    health: 6,
    buildingDamage: 4,
    description: 'Deep in the dark forest, where the trees whisper ancient secrets, lives the cunning Baba Yaga in her chicken-legged hut. This powerful witch commands nature itself, weaving curses that weaken even the mightiest warriors. Her mystical knowledge and dark magic make her a fearsome ally.',
    imageColor: '#9D7C9E',
    ability: {
      name: 'Curse',
      description: 'Reduce enemy unit defense by 1',
      effect: 'curse'
    }
  },
  {
    id: 'leshy',
    name: 'Leshy',
    type: 'unit',
    rarity: 'epic',
    supplyCost: 4,
    attack: 4,
    defense: 3,
    health: 5,
    buildingDamage: 2,
    description: 'Guardian of the ancient woodlands, Leshy is the protector spirit who watches over all forest creatures. With moss-covered skin and eyes that glow like fireflies, he can blend seamlessly with the trees. The forest itself heals those under his protection, restoring their strength each dawn.',
    imageColor: '#6B8E6B',
    ability: {
      name: 'Forest Blessing',
      description: 'Heal 2 health at turn start',
      effect: 'heal'
    }
  },
  {
    id: 'domovoi',
    name: 'Domovoi',
    type: 'unit',
    rarity: 'common',
    supplyCost: 2,
    attack: 2,
    defense: 3,
    health: 4,
    buildingDamage: 1,
    description: 'A loyal household spirit who dwells beneath the hearth, Domovoi protects the home and family from harm. Though small in stature with a long gray beard, his dedication to defending his territory is unwavering. He may be humble, but his protective instincts are fierce.',
    imageColor: '#D4A574'
  },
  {
    id: 'firebird',
    name: 'Firebird',
    type: 'unit',
    rarity: 'legendary',
    supplyCost: 7,
    attack: 6,
    defense: 1,
    health: 5,
    buildingDamage: 5,
    description: 'A magnificent creature whose feathers burn with eternal flames that never consume, the Firebird is both a blessing and a doom. Its radiant plumage illuminates the darkest night, and its cry can shatter stone. When it spreads its wings, waves of searing fire wash over all who oppose it.',
    imageColor: '#FF6B6B',
    ability: {
      name: 'Fire Strike',
      description: 'Deal 2 damage to all enemies',
      effect: 'aoe_damage'
    }
  },
  {
    id: 'rusalka',
    name: 'Rusalka',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 3,
    attack: 3,
    defense: 1,
    health: 3,
    buildingDamage: 2,
    description: 'A beautiful yet melancholic water nymph who haunts rivers and lakes, Rusalka sings enchanting songs that lure travelers to the depths. Her flowing hair dances like seaweed in the current, and her pale skin glows beneath the moonlight. Swift and elusive, she strikes with the fury of a rushing tide.',
    imageColor: '#7EBDC3'
  },
  {
    id: 'vodyanoy',
    name: 'Vodyanoy',
    type: 'unit',
    rarity: 'epic',
    supplyCost: 5,
    attack: 5,
    defense: 4,
    health: 7,
    buildingDamage: 3,
    description: 'The ancient ruler of all rivers and lakes, Vodyanoy sits upon a throne of drowned treasures. With his green beard flowing like algae and scales that shimmer like pearls, he commands the waters with absolute authority. His tidal waves can repel any assault, protecting his aquatic domain.',
    imageColor: '#4A90A4',
    ability: {
      name: 'Tidal Wave',
      description: 'Push back enemy attacks',
      effect: 'counter'
    }
  },
  {
    id: 'odin',
    name: 'Odin',
    type: 'unit',
    rarity: 'legendary',
    supplyCost: 8,
    attack: 7,
    defense: 5,
    health: 10,
    buildingDamage: 6,
    description: 'The one-eyed Allfather, king of the gods of Asgard, who sacrificed his eye for infinite wisdom. With his ravens Huginn and Muninn whispering secrets of the world, and his spear Gungnir that never misses, Odin is the most powerful of all Norse deities. His knowledge grants strategic advantage in any battle.',
    imageColor: '#8B7355',
    ability: {
      name: 'Wisdom',
      description: 'Draw 1 card',
      effect: 'draw'
    }
  },
  {
    id: 'thor',
    name: 'Thor',
    type: 'unit',
    rarity: 'epic',
    supplyCost: 6,
    attack: 6,
    defense: 3,
    health: 7,
    buildingDamage: 7,
    description: 'The mighty God of Thunder wields Mjölnir, a hammer so powerful it can level mountains and summon lightning from the heavens. Thor is the protector of both gods and humans, and when he rides across the sky in his chariot, thunder shakes the earth. His lightning strikes devastate even the strongest fortifications.',
    imageColor: '#E8B86D',
    ability: {
      name: 'Lightning',
      description: 'Deal 3 damage to towers',
      effect: 'tower_damage'
    }
  },
  {
    id: 'valkyrie',
    name: 'Valkyrie',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 4,
    attack: 4,
    defense: 2,
    health: 5,
    buildingDamage: 2,
    description: 'Warrior maidens of Odin who soar over battlefields on winged horses, Valkyries choose which heroes shall die and which shall live. Clad in gleaming armor with shields that reflect the northern lights, they are fierce combatants who guide fallen warriors to Valhalla. Their presence on the battlefield inspires courage.',
    imageColor: '#C4A7E7'
  },
  {
    id: 'fenrir',
    name: 'Fenrir',
    type: 'unit',
    rarity: 'epic',
    supplyCost: 5,
    attack: 7,
    defense: 2,
    health: 6,
    buildingDamage: 4,
    description: 'The monstrous wolf prophesied to devour Odin himself at Ragnarök, Fenrir grows larger and more savage with each passing day. Bound by magical chains, his rage knows no bounds. When unleashed, he attacks with terrifying speed and ferocity, his massive jaws capable of rending steel and stone alike.',
    imageColor: '#6C5F5F',
    ability: {
      name: 'Rampage',
      description: 'Attack twice',
      effect: 'double_attack'
    }
  },
  {
    id: 'draugr',
    name: 'Draugr',
    type: 'unit',
    rarity: 'common',
    supplyCost: 2,
    attack: 3,
    defense: 1,
    health: 3,
    buildingDamage: 1,
    description: 'These undead Norse warriors rise from ancient burial mounds, cursed to guard their treasures for eternity. With decaying flesh and hollow eyes that glow with unnatural light, Draugr possess supernatural strength and an unyielding will. Though their bodies are frail, their determination to fight never wavers.',
    imageColor: '#8B9A8B'
  },
  {
    id: 'frost_giant',
    name: 'Frost Giant',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 5,
    attack: 5,
    defense: 5,
    health: 8,
    buildingDamage: 3,
    description: 'Towering beings from the frozen realm of Jotunheim, Frost Giants are ancient enemies of the gods. Their skin is blue as glacial ice, and their breath freezes the air itself. These colossal warriors are nearly impervious to harm, their thick hides as hard as the mountains they call home.',
    imageColor: '#B4D4E1'
  },
  {
    id: 'zmey_gorynych',
    name: 'Zmey Gorynych',
    type: 'unit',
    rarity: 'legendary',
    supplyCost: 7,
    attack: 6,
    defense: 4,
    health: 9,
    buildingDamage: 6,
    description: 'A fearsome three-headed dragon from Slavic legend, Zmey Gorynych breathes fire, spits poison, and commands storms. Each of his heads possesses different deadly power, making him a terror to all who dare challenge him.',
    imageColor: '#8B0000',
    ability: {
      name: 'Triple Threat',
      description: 'Attack 3 random targets',
      effect: 'multi_attack'
    }
  },
  {
    id: 'kikimora',
    name: 'Kikimora',
    type: 'unit',
    rarity: 'common',
    supplyCost: 2,
    attack: 2,
    defense: 2,
    health: 3,
    buildingDamage: 2,
    description: 'A mischievous household spirit who appears as a small woman with chicken legs. She torments lazy housekeepers and causes trouble in poorly kept homes, but rewards those who keep their dwellings clean and orderly.',
    imageColor: '#9B7653'
  },
  {
    id: 'loki',
    name: 'Loki',
    type: 'unit',
    rarity: 'epic',
    supplyCost: 5,
    attack: 4,
    defense: 3,
    health: 6,
    buildingDamage: 3,
    description: 'The trickster god of Norse mythology, Loki is cunning, unpredictable, and dangerous. Master of deception and shapeshifting, he sows chaos wherever he goes. His silver tongue and clever schemes make him a formidable opponent.',
    imageColor: '#228B22',
    ability: {
      name: 'Deception',
      description: 'Swap positions with enemy',
      effect: 'swap'
    }
  },
  {
    id: 'berserker',
    name: 'Berserker',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 4,
    attack: 6,
    defense: 1,
    health: 5,
    buildingDamage: 3,
    description: 'Elite Viking warriors who fight in a trance-like fury, impervious to pain and fear. They wear bearskins into battle and are said to possess the strength and ferocity of wild animals. Their rage makes them devastating attackers.',
    imageColor: '#8B4513'
  },
  {
    id: 'bannik',
    name: 'Bannik',
    type: 'unit',
    rarity: 'common',
    supplyCost: 3,
    attack: 3,
    defense: 2,
    health: 4,
    buildingDamage: 1,
    description: 'The bathhouse spirit from Slavic folklore, Bannik can be helpful or harmful depending on how visitors treat his domain. With control over steam and water, he scalds those who disrespect the bath rituals.',
    imageColor: '#A9A9A9'
  },
  {
    id: 'troll',
    name: 'Troll',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 4,
    attack: 5,
    defense: 4,
    health: 7,
    buildingDamage: 4,
    description: 'Massive, dim-witted creatures from Norse legend who dwell in caves and mountains. Trolls turn to stone in sunlight, but in darkness they are nearly unstoppable. Their incredible strength makes them dangerous foes.',
    imageColor: '#696969'
  }
];

export const BONUS_CARDS: BonusCard[] = [
  {
    id: 'perun_blessing',
    name: "Perun's Blessing",
    type: 'bonus',
    rarity: 'rare',
    supplyCost: 2,
    bonusType: 'attack',
    bonusAmount: 2,
    targetType: 'single',
    description: 'Invoke the power of Perun, the Slavic god of thunder and war! His mighty axe crackles with lightning as he bestows martial prowess upon your chosen warrior, granting them devastating striking power that can cleave through any defense.',
    imageColor: '#FFD93D'
  },
  {
    id: 'svarog_forge',
    name: "Svarog's Forge",
    type: 'bonus',
    rarity: 'rare',
    supplyCost: 2,
    bonusType: 'defense',
    bonusAmount: 2,
    targetType: 'single',
    description: 'Channel the divine craftsmanship of Svarog, the Slavic god of fire and blacksmithing! From his celestial forge, he tempers your warrior with magical armor that glows like molten metal, providing protection as strong as the earth itself.',
    imageColor: '#FF9E80'
  },
  {
    id: 'lada_healing',
    name: "Lada's Healing",
    type: 'bonus',
    rarity: 'epic',
    supplyCost: 3,
    bonusType: 'health',
    bonusAmount: 3,
    targetType: 'single',
    description: 'Call upon Lada, the Slavic goddess of spring, love, and harmony! Her gentle touch brings renewal and vitality, as warm sunlight and blooming flowers restore your warrior\'s wounds. Life itself flows from her compassionate embrace.',
    imageColor: '#98D8C8'
  },
  {
    id: 'dazhbog_fury',
    name: "Dazhbog's Fury",
    type: 'bonus',
    rarity: 'epic',
    supplyCost: 3,
    bonusType: 'building_damage',
    bonusAmount: 3,
    targetType: 'single',
    description: 'Summon the wrath of Dazhbog, the Slavic sun god whose radiance burns with righteous fury! His solar flames engulf your warrior\'s weapons, turning them into instruments of destruction capable of reducing the mightiest towers to ash and rubble.',
    imageColor: '#F7A072'
  },
  {
    id: 'mokosh_protection',
    name: "Mokosh's Protection",
    type: 'bonus',
    rarity: 'legendary',
    supplyCost: 4,
    bonusType: 'defense',
    bonusAmount: 3,
    targetType: 'single',
    description: 'Invoke the ancient power of Mokosh, the Slavic earth goddess and protector of women! She weaves an impenetrable shield around your warrior, as strong as the earth itself and blessed by the harvest moon.',
    imageColor: '#8B4789'
  },
  {
    id: 'veles_cunning',
    name: "Veles's Cunning",
    type: 'bonus',
    rarity: 'legendary',
    supplyCost: 4,
    bonusType: 'attack',
    bonusAmount: 3,
    targetType: 'single',
    description: 'Channel the serpent god Veles, master of the underworld and magic! His cunning grants your warrior supernatural speed and precision, striking with the swiftness of a viper and the force of ancient magic.',
    imageColor: '#4B0082'
  }
];

export const ALL_CARDS: GameCard[] = [...UNIT_CARDS, ...BONUS_CARDS];

export function getDefaultDeck(): GameCard[] {
  const deck: GameCard[] = [
    ...BONUS_CARDS,
    UNIT_CARDS.find(c => c.id === 'domovoi')!,
    UNIT_CARDS.find(c => c.id === 'draugr')!,
    UNIT_CARDS.find(c => c.id === 'rusalka')!,
    UNIT_CARDS.find(c => c.id === 'valkyrie')!,
    UNIT_CARDS.find(c => c.id === 'leshy')!,
    UNIT_CARDS.find(c => c.id === 'vodyanoy')!,
    UNIT_CARDS.find(c => c.id === 'thor')!,
    UNIT_CARDS.find(c => c.id === 'fenrir')!,
    UNIT_CARDS.find(c => c.id === 'frost_giant')!,
    UNIT_CARDS.find(c => c.id === 'firebird')!,
    UNIT_CARDS.find(c => c.id === 'baba_yaga')!,
    UNIT_CARDS.find(c => c.id === 'odin')!
  ];
  
  return deck;
}
