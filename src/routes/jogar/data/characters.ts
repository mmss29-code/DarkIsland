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
		finisherEffect: 'fire'
	}
};

function createCharacterAttacks(
	id: CharacterId,
	element: Exclude<ElementalEffect, 'physical'>
): CombatAttack[] {
	// Cada personagem recebe o mesmo conjunto estrutural, variando o elemento exclusivo.
	return [
		{
			id: `${id}-quick`,
			kind: 'common',
			damage: 25,
			speed: 5,
			range: 3,
			effect: 'physical',
			animation: 'slash'
		},
		{
			id: `${id}-heavy`,
			kind: 'common',
			damage: 50,
			speed: 3,
			range: 2,
			effect: 'physical',
			animation: 'thrust'
		},
		{
			id: `${id}-defend`,
			kind: 'common',
			damage: 6,
			speed: 5,
			range: 1,
			effect: 'physical',
			animation: 'spin'
		},
		{
			id: `${id}-headbutt`,
			kind: 'common',
			damage: 30,
			speed: 2,
			range: 2,
			effect: 'physical',
			animation: 'thrust'
		},
		{
			id: `${id}-exclusive`,
			kind: 'exclusive',
			damage: 75,
			speed: 4,
			range: 5,
			effect: element,
			animation: 'beam'
		}
	];
}

export const defaultAttackLibrary: Record<CharacterId, CombatAttack[]> = {
	brasa: createCharacterAttacks('brasa', 'fire')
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

function createDefaultCombos(attacks: CombatAttack[]): ComboDefinition[] {
	// Combinações básicas e avançadas são formadas pelos primeiros ataques da biblioteca.
	return [
		{
			name: 'Sequência de Impacto',
			level: 'basic',
			attackIds: [attacks[0].id, attacks[1].id]
		},
		{
			name: 'Ritual Elemental',
			level: 'advanced',
			attackIds: [attacks[0].id, attacks[1].id, attacks[2].id]
		}
	];
}

export const defaultComboLibrary: Record<CharacterId, ComboDefinition[]> = {
	brasa: createDefaultCombos(defaultAttackLibrary.brasa)
};

export const defaultEnemyProfiles = createDefaultEnemyProfiles();
