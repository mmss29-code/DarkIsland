import type { ShopCategory, ShopItem } from '$lib/game';

export const shopCategories: ShopCategory[] = ['healing', 'damage', 'health', 'defense'];

// Catálogo da loja: cada item define preço, nível máximo e efeito aplicado na compra.
export const shopItems: ShopItem[] = [
	{
		id: 'healing',
		category: 'healing',
		name: { pt: 'Poção de cura', en: 'Healing potion' },
		icon: '✚',
		basePrice: 50,
		maxLevel: null,
		effect: { type: 'healing', amount: 1 }
	},
	{
		id: 'damage',
		category: 'damage',
		name: { pt: 'Lâmina aprimorada', en: 'Sharpened blade' },
		icon: '⚔',
		basePrice: 150,
		maxLevel: 3,
		effect: { type: 'damage', amount: 5 }
	},
	{
		id: 'health',
		category: 'health',
		name: { pt: 'Vitalidade', en: 'Vitality' },
		icon: '♥',
		basePrice: 200,
		maxLevel: 3,
		effect: { type: 'maxHealth', amount: 20, restoreOnPurchase: true }
	},
	{
		id: 'reinforcedArmor1',
		category: 'defense',
		name: { pt: 'Armadura reforçada - Nível 1', en: 'Reinforced armor - Level 1' },
		icon: '⬟',
		basePrice: 175,
		maxLevel: 1,
		effect: { type: 'armor', damage: 5, maxHealth: 15, defense: 1 }
	},
	{
		id: 'reinforcedArmor2',
		category: 'defense',
		name: { pt: 'Armadura reforçada - Nível 2', en: 'Reinforced armor - Level 2' },
		icon: '⬟',
		basePrice: 300,
		maxLevel: 1,
		effect: { type: 'armor', damage: 12, maxHealth: 35, defense: 3 }
	}
];
