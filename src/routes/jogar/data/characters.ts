import type {
	CharacterId,
	CombatAttack,
	CombatStats,
	ComboDefinition,
	ElementalEffect,
	HeroProfile
} from '$lib/game';

// Perfis base dos personagens: atributos usados por combate, vida máxima e finalizadores.
export const characterDefaults: Record<CharacterId, HeroProfile> = {
	brasa: {
		name: 'Você',
		power: 1.08,
		maxHp: 110,
		defense: 2,
		resistance: 5,
		critChance: 15,
		critMultiplier: 1.5,
		finisherName: 'Você venceu a fase',
		finisherEffect: 'fire',
		finisherSound: 'fire'
	},
	tempestade: {
		name: 'Tempestade',
		power: 1,
		maxHp: 105,
		defense: 3,
		resistance: 10,
		critChance: 18,
		critMultiplier: 1.55,
		finisherName: 'Você venceu a fase',
		finisherEffect: 'electricity',
		finisherSound: 'electricity'
	},
	glacial: {
		name: 'Glacial',
		power: 0.98,
		maxHp: 115,
		defense: 4,
		resistance: 12,
		critChance: 12,
		critMultiplier: 1.7,
		finisherName: 'Você venceu a fase',
		finisherEffect: 'ice',
		finisherSound: 'ice'
	}
};

function createCharacterAttacks(
	id: CharacterId,
	names: [string, string, string, string, string],
	element: Exclude<ElementalEffect, 'physical'>
): CombatAttack[] {
	// Cada personagem recebe o mesmo conjunto estrutural, variando nomes e elemento exclusivo.
	return [
		{
			id: `${id}-quick`,
			name: names[0],
			kind: 'common',
			damage: 25,
			speed: 5,
			range: 3,
			effect: 'physical',
			animation: 'slash',
			sound: 'slash'
		},
		{
			id: `${id}-heavy`,
			name: names[1],
			kind: 'common',
			damage: 50,
			speed: 3,
			range: 2,
			effect: 'physical',
			animation: 'thrust',
			sound: 'impact'
		},
		{
			id: `${id}-defend`,
			name: names[2],
			kind: 'common',
			damage: 6,
			speed: 5,
			range: 1,
			effect: 'physical',
			animation: 'spin',
			sound: 'impact'
		},
		{
			id: `${id}-headbutt`,
			name: names[3],
			kind: 'common',
			damage: 30,
			speed: 2,
			range: 2,
			effect: 'physical',
			animation: 'thrust',
			sound: 'impact'
		},
		{
			id: `${id}-exclusive`,
			name: names[4],
			kind: 'exclusive',
			damage: 75,
			speed: 4,
			range: 5,
			effect: element,
			animation: 'beam',
			sound: element
		}
	];
}

export const defaultAttackLibrary: Record<CharacterId, CombatAttack[]> = {
	brasa: createCharacterAttacks(
		'brasa',
		['Chutar', 'Golpe de socos', 'Defender', 'Cabeçada', 'Golpe especial'],
		'fire'
	),
	tempestade: createCharacterAttacks(
		'tempestade',
		['Chutar', 'Golpe de socos', 'Defender', 'Cabeçada', 'Golpe especial'],
		'electricity'
	),
	glacial: createCharacterAttacks(
		'glacial',
		['Chutar', 'Golpe de socos', 'Defender', 'Cabeçada', 'Golpe especial'],
		'ice'
	)
};

function createDefaultEnemyProfiles(): Record<string, CombatStats> {
	// Gera progressivamente atributos dos encontros de cada fase.
	const profiles: Record<string, CombatStats> = {};
	for (let phase = 1; phase <= 4; phase += 1) {
		profiles[`${phase}-0`] = {
			power: 1 + (phase - 1) * 0.18 + (phase === 4 ? 0.38 : 0),
			defense: phase * (phase === 4 ? 3 : 2),
			resistance: Math.min(50, 8 + (phase - 1) * 7 + (phase === 4 ? 12 : 0)),
			critChance: 5 + phase * 2 + (phase === 4 ? 8 : 0),
			critMultiplier: phase === 4 ? 1.65 : 1.45
		};
	}
	return profiles;
}

function createDefaultCombos(id: CharacterId, attacks: CombatAttack[]): ComboDefinition[] {
	// Combinações básicas e avançadas são formadas pelos primeiros ataques da biblioteca.
	return [
		{
			id: `${id}-combo-basic`,
			name: 'Sequência de Impacto',
			level: 'basic',
			attackIds: [attacks[0].id, attacks[1].id]
		},
		{
			id: `${id}-combo-advanced`,
			name: 'Ritual Elemental',
			level: 'advanced',
			attackIds: [attacks[0].id, attacks[1].id, attacks[2].id]
		}
	];
}

export const defaultComboLibrary: Record<CharacterId, ComboDefinition[]> = {
	brasa: createDefaultCombos('brasa', defaultAttackLibrary.brasa),
	tempestade: createDefaultCombos('tempestade', defaultAttackLibrary.tempestade),
	glacial: createDefaultCombos('glacial', defaultAttackLibrary.glacial)
};

export const defaultEnemyProfiles = createDefaultEnemyProfiles();
