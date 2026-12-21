import type { ShopCategory, ShopItem } from '$lib/game';

export const shopCategories: ShopCategory[] = ['healing', 'damage', 'health', 'defense'];

// Catálogo da loja: cada item define preço, nível máximo e efeito aplicado na compra.
export const shopItems: ShopItem[] = [
	{
		id: 'healing',
		category: 'healing',
		name: { pt: 'Poção de cura', en: 'Healing potion' },
		description: {
			pt: 'Adiciona 1 cura ao inventário (40/50/75/85 de vida conforme a fase).',
			en: 'Adds 1 healing item (40/50/75/85 health by phase).'
		},
		icon: '✚',
		basePrice: 50,
		priceMultiplier: 1,
		maxLevel: null,
		effect: { type: 'healing', amount: 1 }
	},
	{
		id: 'damage',
		category: 'damage',
		name: { pt: 'Lâmina aprimorada', en: 'Sharpened blade' },
		description: {
			pt: '+5 de dano por ataque. Até 3 níveis.',
			en: '+5 damage per attack. Up to 3 levels.'
		},
		icon: '⚔',
		basePrice: 150,
		priceMultiplier: 1.6,
		maxLevel: 3,
		effect: { type: 'damage', amount: 5 }
	},
	{
		id: 'health',
		category: 'health',
		name: { pt: 'Vitalidade', en: 'Vitality' },
		description: {
			pt: '+20 de vida máxima e restaura totalmente a vida ao comprar. Até 3 níveis.',
			en: '+20 max health and fully restores health on purchase. Up to 3 levels.'
		},
		icon: '♥',
		basePrice: 200,
		priceMultiplier: 1.6,
		maxLevel: 3,
		effect: { type: 'maxHealth', amount: 20, restoreOnPurchase: true }
	},
	{
		id: 'reinforcedArmor1',
		category: 'defense',
		name: { pt: 'Armadura reforçada - Nível 1', en: 'Reinforced armor - Level 1' },
		description: {
			pt: '+5 de força, +15 de vida máxima e -1 de dano recebido.',
			en: '+5 strength, +15 max health and -1 incoming damage.'
		},
		icon: '⬟',
		basePrice: 175,
		priceMultiplier: 1.6,
		maxLevel: 1,
		effect: { type: 'armor', damage: 5, maxHealth: 15, defense: 1 }
	},
	{
		id: 'reinforcedArmor2',
		category: 'defense',
		name: { pt: 'Armadura reforçada - Nível 2', en: 'Reinforced armor - Level 2' },
		description: {
			pt: '+12 de força, +35 de vida máxima e -3 de dano recebido.',
			en: '+12 strength, +35 max health and -3 incoming damage.'
		},
		icon: '⬟',
		basePrice: 300,
		priceMultiplier: 1.8,
		maxLevel: 1,
		effect: { type: 'armor', damage: 12, maxHealth: 35, defense: 3 }
	}
];
