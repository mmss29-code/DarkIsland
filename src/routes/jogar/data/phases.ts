// Estrutura visual e encontros de cada fase.
export const phases = [
	{
		name: { pt: 'Praia dos Naufrágios', en: 'Shipwreck Beach' },
		enemies: { pt: ['Mini-Chefe Guardião do Naufrágio'], en: ['Wreck Guardian Mini-Boss'] },
		attacks: { pt: ['Maré do Naufrágio'], en: ['Wreck Tide'] },
		visuals: ['guardian'],
		attackPower: [5]
	},
	{
		name: { pt: 'Pântano das Sombras', en: 'Shadow Swamp' },
		enemies: { pt: ['Mini-Chefe Mestre das Raízes'], en: ['Root Master Mini-Boss'] },
		attacks: { pt: ['Prisão de Raízes'], en: ['Root Prison'] },
		visuals: ['root-master'],
		attackPower: [7]
	},
	{
		name: { pt: 'Cavernas de Cristal', en: 'Crystal Caverns' },
		enemies: { pt: ['Mini-Chefe Mestre da Água'], en: ['Water Master Mini-Boss'] },
		attacks: { pt: ['Maré Devastadora'], en: ['Crushing Tide'] },
		visuals: ['water-master'],
		attackPower: [9]
	},
	{
		name: { pt: 'O Castelo Sombrio', en: 'The Dark Castle' },
		enemies: { pt: ['Boss Final Soberano das Sombras'], en: ['Shadow Sovereign Final Boss'] },
		attacks: { pt: ['Eclipse Final'], en: ['Final Eclipse'] },
		visuals: ['sovereign'],
		attackPower: [12]
	}
];

export const phaseRewards = [
	{
		name: { pt: 'Bateria principal', en: 'Main battery' }
	},
	{
		name: { pt: 'Módulo de navegação', en: 'Navigation module' }
	},
	{
		name: { pt: 'Ignição', en: 'Ignition' }
	},
	{
		name: { pt: 'Controle de propulsão do barco', en: 'Boat propulsion control' }
	}
];

export const relicIcons = ['◉', '♣', '◇', '♥'];

// Matriz e posições dos pontos exibidos no mapa.
export const mapMatrix = [
	['~', '~', '~', '~', '~', '~', '~', '~', '~', '~', '~'],
	['~', '~', 'i', 'i', '~', '~', '~', '~', '~', '~', '~'],
	['~', 'i', 'i', 'i', 'i', '~', '~', 'i', 'i', '~', '~'],
	['~', 'i', 'i', 'i', 'i', 'i', 'i', 'i', 'i', 'i', '~'],
	['~', '~', 'i', 'i', 'i', 'i', '~', 'i', 'i', 'i', '~'],
	['~', '~', '~', 'i', 'i', '~', '~', '~', 'i', 'i', '~'],
	['~', '~', '~', '~', '~', '~', '~', '~', '~', '~', '~']
];
export const mapPointPositions = [
	{ left: '17.5%', top: '58.5%' },
	{ left: '63%', top: '77.5%' },
	{ left: '22.5%', top: '14%' },
	{ left: '86%', top: '7.5%' },
	{ left: '87%', top: '48%' }
];
