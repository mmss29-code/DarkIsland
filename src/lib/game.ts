// Tipos compartilhados: definem ataques, personagens, itens da loja e requisitos de fases.
export type AttackKind = 'common' | 'special' | 'exclusive';
export type ElementalEffect = 'physical' | 'fire';
export type AttackAnimation = 'slash' | 'thrust' | 'spin' | 'beam';
export type ComboLevel = 'basic' | 'advanced';
export type CombatAttack = {
	id: string;
	kind: AttackKind;
	damage: number;
	speed: number;
	range: number;
	effect: ElementalEffect;
	animation: AttackAnimation;
};
export type ComboDefinition = { name: string; level: ComboLevel; attackIds: string[] };
export type CombatStats = {
	power: number;
	defense: number;
	resistance: number;
	critChance: number;
	critMultiplier: number;
};
export type HeroProfile = CombatStats & {
	name: string;
	maxHp: number;
	finisherEffect: Exclude<ElementalEffect, 'physical'>;
};
export type ShopCategory = 'healing' | 'damage' | 'health' | 'defense';
export type ShopItemId = 'healing' | 'damage' | 'health' | 'reinforcedArmor1' | 'reinforcedArmor2';
export type ShopEffect =
	| { type: 'healing'; amount: number }
	| { type: 'damage'; amount: number }
	| { type: 'maxHealth'; amount: number; restoreOnPurchase: boolean }
	| { type: 'armor'; damage: number; maxHealth: number; defense: number };
export type ShopItem = {
	id: ShopItemId;
	category: ShopCategory;
	name: Record<'pt' | 'en', string>;
	icon: string;
	basePrice: number;
	maxLevel: number | null;
	effect: ShopEffect;
};
export type PhaseRequirement = {
	label: string;
	complete: boolean;
	kind: 'phase' | 'relic';
};

export type CharacterId = 'brasa';

// Quantidade de cura disponível por fase; fases fora da tabela usam o valor da última fase.
const HEALING_AMOUNTS = [0, 40, 50, 75, 85] as const;

export function healingAmountForPhase(phase: number): number {
	return HEALING_AMOUNTS[phase] ?? HEALING_AMOUNTS[4];
}

export function phaseDamageMultiplier(completedPhases: number): number {
	return 1 + completedPhases * 0.12;
}

// Retorna os nomes dos ataques na linguagem ativa.
export function localizedAttackNames(
	language: 'pt' | 'en'
): [string, string, string, string, string] {
	return language === 'pt'
		? ['Chutar', 'Golpe de socos', 'Defender', 'Cabeçada', 'Golpe especial']
		: ['Kick', 'Punch combo', 'Defend', 'Headbutt', 'Special strike'];
}
