<script lang="ts">
	// Importações: Importa funções, tipos e dados necessários para o funcionamento do jogo, incluindo utilitários de jogo, perfis de personagens, ataques, combos, inimigos e traduções.
	import { onMount } from 'svelte';
	import { healingAmountForPhase, phaseDamageMultiplier } from '$lib/game';
	import type {
		CharacterId,
		CombatAttack,
		ComboDefinition,
		HeroProfile,
		ShopItem,
		ShopItemId
	} from '$lib/game';
	import './styles/index.css';
	import BattleScreen from './components/BattleScreen.svelte';
	import BoatScreen from './components/BoatScreen.svelte';
	import MapScreen from './components/MapScreen.svelte';
	import RelicsScreen from './components/RelicsScreen.svelte';
	import ResultScreen from './components/ResultScreen.svelte';
	import ShopScreen from './components/ShopScreen.svelte';
	import StoryScreen from './components/StoryScreen.svelte';
	import {
		characterDefaults,
		defaultAttackLibrary,
		defaultComboLibrary,
		defaultEnemyProfiles
	} from './data/characters';
	import {
		MAX_HEALING_ITEMS,
		MAX_DIFFICULTY_LEVEL,
		HEAL_DROP_BASE_CHANCE,
		HEAL_DROP_PHASE_BONUS,
		HEAL_DROP_ELITE_BONUS,
		HEAL_DROP_BOSS_BONUS
	} from './data/constants';
	import { mapPointPositions, phases } from './data/phases';
	import { translations } from './data/translations';
	import {
		isPhaseUnlocked as isPhaseUnlockedUtil,
		getDifficultyLevel as getDifficultyLevelUtil,
		getPlayerMaxHp as getPlayerMaxHpUtil,
		enemyMaxHp as enemyMaxHpUtil
	} from './utils';

	// Estado do jogo: Variáveis que representam o estado atual do jogo, incluindo tela ativa, fase selecionada, saúde do jogador e inimigo, idioma, mensagens de batalha e progresso do jogador.
	let screen: 'story' | 'map' | 'battle' | 'store' | 'relics' | 'boat' | 'result' = 'story';
	let selectedPhase = 1;
	let unlockedPhase = 1;
	let completedPhase = 0;
	let phaseIntro = false;
	let journeyStarting = false;
	let resultType: 'victory' | 'loss' | null = null;
	let enemyIndex = 0;
	let playerHp = 100;
	let enemyHp = 80;
	let language: 'pt' | 'en' = 'pt';
	let battleMessageKey: 'choose' | 'victory' | 'damaged' | 'healed' = 'choose';
	let lastEnemyAttackIndex = 0;
	let enemyAttackDamage = 0;
	let healAmount = 0;
	let healingItems = 0;
	let score = 0;
	let defeatedEnemyCount = 0;
	let completedPhaseCount = 0;
	let rewardedEncounters = new Set<string>();
	let rewardedPhases = new Set<number>();
	let collectedRelics = new Set<number>();
	let altarSlots: (number | null)[] = [null, null, null, null];
	let selectedAltarRelic: number | null = null;
	let relicActivationStarted = false;
	let relicActivationComplete = false;
	let phaseFiveJustUnlocked = false;
	let altarMessage = '';
	let boatSlots: (number | null)[] = [null, null, null, null];
	let boatActivation = false;
	let boatPuzzleCompleted = false;
	let boatMessage = '';
	let shopPurchasedLevels: Record<ShopItemId, number> = {
		healing: 0,
		damage: 0,
		health: 0,
		reinforcedArmor1: 0,
		reinforcedArmor2: 0
	};
	let damageBonus = 0;
	let maxHealthBonus = 0;
	let defenseBonus = 0;
	let purchaseLock = false;
	let shopNotice = '';
	let shopNoticeTimer: ReturnType<typeof setTimeout> | null = null;
	let lastPurchasedItem: ShopItemId | null = null;
	let shopScoreAnimating = false;
	let feedbackMessage = '';
	let pointsGainMessage = '';
	let feedbackTimer: ReturnType<typeof setTimeout> | null = null;
	let pointsGainTimer: ReturnType<typeof setTimeout> | null = null;
	let specialEnergy = 0;
	const maxSpecialAttacksPerPhase = 2;
	let specialUsesRemaining = maxSpecialAttacksPerPhase;
	let exclusiveUsesRemaining = 2;
	const playerCharacter: CharacterId = 'brasa';
	const heroProfiles: Record<CharacterId, HeroProfile> = characterDefaults;
	const enemyProfiles = defaultEnemyProfiles;
	const comboLibrary: Record<CharacterId, ComboDefinition[]> = defaultComboLibrary;
	let activeAttack: CombatAttack = defaultAttackLibrary.brasa[0];
	let comboSequence: string[] = [];
	let comboResetTimer: ReturnType<typeof setTimeout> | null = null;
	let comboName = '';
	let comboFx = false;
	let comboFollowupFx = false;
	let attackDurationMs = 560;
	let lastAttackCritical = false;
	let enemyCriticalFx = false;
	let lastDamageDealt = 0;
	let criticalFx = false;
	let finisherActive = false;
	let actionAnimating = false;
	let playerAttackFx = false;
	let enemyAttackFx = false;
	let playerHitFx = false;
	let enemyHitFx = false;
	let enemyDefeatedFx = false;
	let bossDefeatedFx = false;
	let playerDefeatedFx = false;

	onMount(() => {
		const savedLanguage = localStorage.getItem('dark-island-language');
		if (savedLanguage === 'pt' || savedLanguage === 'en') language = savedLanguage;
	});

	// Altera o idioma do jogo, atualizando o estado e salvando a preferência no armazenamento local.
	function setLanguage(nextLanguage: 'pt' | 'en') {
		if (nextLanguage === language) return;
		language = nextLanguage;
		localStorage.setItem('dark-island-language', nextLanguage);
		feedbackMessage = '';
		shopNotice = '';
		altarMessage = '';
		boatMessage = '';
		if (feedbackTimer) clearTimeout(feedbackTimer);
		if (shopNoticeTimer) clearTimeout(shopNoticeTimer);
		feedbackTimer = null;
		shopNoticeTimer = null;
	}

	// Derivados reativos: Svelte recalcula estes valores sempre que suas dependências mudarem.
	// Eles mantêm textos localizados e estados derivados da batalha sincronizados com a interface.
	$: t = translations[language];
	$: selectedCombos = comboLibrary[playerCharacter];
	$: enemyProfileKey = `${selectedPhase}-${enemyIndex}`;
	$: difficultyLevel = getDifficultyLevel(selectedPhase);
	$: difficultyName = t.difficultyNames[difficultyLevel - 1];
	$: playerMaxHp = getPlayerMaxHp(selectedPhase);

	// Verifica se uma fase específica está desbloqueada, considerando fases desbloqueadas, fases concluídas e relíquias coletadas.
	function isPhaseUnlocked(
		phase: number,
		highestUnlocked = unlockedPhase,
		completedPhases = rewardedPhases,
		relics = collectedRelics
	) {
		return isPhaseUnlockedUtil(phase, highestUnlocked, completedPhases, relics);
	}

	// Converte os ataques usados em sequência em uma combo conhecida.
	// Combos incompletos continuam acumulando até o limite de três passos;
	// uma combinação válida aplica seu multiplicador e reinicia o tempo de espera.
	function registerComboStep(attackId: string): { multiplier: number; name: string } {
		const nextSequence = [...comboSequence, attackId].slice(-3);
		const exactCombo = selectedCombos.find(
			(combo) =>
				combo.attackIds.length === nextSequence.length &&
				combo.attackIds.every((id, index) => id === nextSequence[index])
		);
		const canContinue = selectedCombos.some(
			(combo) =>
				combo.attackIds.length > nextSequence.length &&
				nextSequence.every((id, index) => combo.attackIds[index] === id)
		);
		if (exactCombo) {
			comboSequence = canContinue ? nextSequence : [];
			if (comboResetTimer) clearTimeout(comboResetTimer);
			comboResetTimer = comboSequence.length
				? setTimeout(() => {
						comboSequence = [];
						comboResetTimer = null;
					}, 1300)
				: null;
			comboName = exactCombo.name;
			comboFx = true;
			setTimeout(() => (comboFx = false), 850);
			return { multiplier: exactCombo.level === 'advanced' ? 1.45 : 1.25, name: exactCombo.name };
		}
		comboSequence = selectedCombos.some((combo) =>
			nextSequence.every((id, index) => combo.attackIds[index] === id)
		)
			? nextSequence
			: selectedCombos.some((combo) => combo.attackIds[0] === attackId)
				? [attackId]
				: [];
		if (comboResetTimer) clearTimeout(comboResetTimer);
		if (comboSequence.length) {
			comboResetTimer = setTimeout(() => {
				comboSequence = [];
				comboResetTimer = null;
			}, 1300);
		} else {
			comboResetTimer = null;
		}
		return { multiplier: 1, name: '' };
	}

	// Calcula o nível de dificuldade atual com base na fase, no número de inimigos derrotados e no número de fases concluídas.
	function getDifficultyLevel(phase: number) {
		return getDifficultyLevelUtil(
			phase,
			defeatedEnemyCount,
			completedPhaseCount,
			MAX_DIFFICULTY_LEVEL
		);
	}

	// Calcula a saúde máxima do jogador com base na fase, no perfil do herói, no nível de dificuldade e em bônus de saúde.
	function getPlayerMaxHp(phase: number) {
		return getPlayerMaxHpUtil(
			phase,
			heroProfiles[playerCharacter].maxHp,
			getDifficultyLevel(phase),
			maxHealthBonus
		);
	}

	// Calcula a saúde máxima do inimigo com base na fase e no nível de dificuldade.
	function enemyMaxHp(phase: number, index = enemyIndex) {
		return enemyMaxHpUtil(phase, getDifficultyLevel(phase));
	}

	// Exibe uma mensagem temporária de feedback, desaparecendo após um curto período.
	function showFeedback(messages: string[]) {
		if (!messages.length) return;
		feedbackMessage = messages.join('\n');
		if (feedbackTimer) clearTimeout(feedbackTimer);
		feedbackTimer = setTimeout(() => {
			feedbackMessage = '';
			feedbackTimer = null;
		}, 3200);
	}

	// Exibe uma mensagem temporária de pontos ganhos, desaparecendo após um curto período.
	function showPoints(points: number) {
		if (points <= 0) return;
		pointsGainMessage = t.pointsEarned(points);
		if (pointsGainTimer) clearTimeout(pointsGainTimer);
		pointsGainTimer = setTimeout(() => {
			pointsGainMessage = '';
			pointsGainTimer = null;
		}, 2400);
	}

	// Recompensa o jogador por derrotar um inimigo, concedendo pontos, itens de cura e mensagens de feedback.
	function rewardDefeatedEnemy() {
		const encounterKey = `${selectedPhase}-${enemyIndex}`;
		if (rewardedEncounters.has(encounterKey)) return { points: 0, messages: [] as string[] };

		const previousLevel = getDifficultyLevel(selectedPhase);
		const isBoss =
			selectedPhase === 4 && enemyIndex === phases[selectedPhase - 1].enemies.pt.length - 1;
		const points = 25 + selectedPhase * 12 + enemyIndex * 14 + (isBoss ? 120 : 0);
		score += points;
		defeatedEnemyCount += 1;
		rewardedEncounters = new Set(rewardedEncounters).add(encounterKey);
		const messages: string[] = [];

		const dropChance = Math.min(
			0.72,
			HEAL_DROP_BASE_CHANCE +
				selectedPhase * HEAL_DROP_PHASE_BONUS +
				(isBoss ? HEAL_DROP_BOSS_BONUS : enemyIndex >= 3 ? HEAL_DROP_ELITE_BONUS : 0)
		);
		if (healingItems < MAX_HEALING_ITEMS && Math.random() < dropChance) {
			healingItems += 1;
			messages.push(t.healingCollected(healingItems));
		}

		const nextLevel = getDifficultyLevel(selectedPhase);
		if (nextLevel > previousLevel) {
			messages.push(t.difficultyIncreased(nextLevel, t.difficultyNames[nextLevel - 1]));
		}
		return { points, messages };
	}

	// Configura o estado da batalha para uma fase específica, reiniciando a saúde do jogador e do inimigo, bem como outros estados relacionados à batalha.
	function setupBattle(phase: number, resetHealth = true) {
		selectedPhase = phase;
		enemyIndex = 0;
		const maxHealth = getPlayerMaxHp(phase);
		playerHp = resetHealth ? maxHealth : Math.min(playerHp, maxHealth);
		enemyHp = enemyMaxHp(phase, 0);
		battleMessageKey = 'choose';
		enemyAttackDamage = 0;
		healAmount = 0;
		lastDamageDealt = 0;
		specialEnergy = 0;
		specialUsesRemaining = maxSpecialAttacksPerPhase;
		exclusiveUsesRemaining = 2;
		comboSequence = [];
		if (comboResetTimer) clearTimeout(comboResetTimer);
		comboResetTimer = null;
		comboFx = false;
		comboFollowupFx = false;
		criticalFx = false;
		lastAttackCritical = false;
		enemyCriticalFx = false;
		finisherActive = false;
		actionAnimating = false;
		playerAttackFx = false;
		enemyAttackFx = false;
		playerHitFx = false;
		enemyHitFx = false;
		enemyDefeatedFx = false;
		bossDefeatedFx = false;
		playerDefeatedFx = false;
	}

	// Inicia a jornada em uma fase selecionada, configurando o estado da batalha ou do evento do barco.
	function startJourney() {
		if (
			!isPhaseUnlocked(selectedPhase) ||
			journeyStarting ||
			(selectedPhase === 5 && boatPuzzleCompleted)
		)
			return;
		const phaseToStart = selectedPhase;
		journeyStarting = true;
		setTimeout(() => {
			if (phaseToStart === 5) {
				phaseFiveJustUnlocked = false;
				screen = 'boat';
				phaseIntro = true;
				setTimeout(() => {
					phaseIntro = false;
					journeyStarting = false;
				}, 3000);
				return;
			}
			setupBattle(phaseToStart);
			screen = 'battle';
			phaseIntro = true;
			setTimeout(() => {
				phaseIntro = false;
				journeyStarting = false;
			}, 1700);
		}, 420);
	}

	// Seleciona a fase atual, garantindo que seja válida e desbloqueada.
	function selectPhase(phase: number) {
		if (!journeyStarting && phase >= 1 && phase <= mapPointPositions.length) selectedPhase = phase;
	}

	// Verifica se o jogador tem recursos suficientes para usar um ataque específico, considerando energia especial e usos restantes.
	function canUseAttack(attack: CombatAttack) {
		if (attack.kind === 'special') return specialEnergy >= 3 && specialUsesRemaining > 0;
		if (attack.kind === 'exclusive') return exclusiveUsesRemaining > 0;
		return true;
	}

	// Orquestra um ataque completo: valida recursos, calcula dano crítico/elemental,
	// ativa animações temporárias e decide se o inimigo, o chefe ou a fase progride.
	function attack(attackToUse: CombatAttack) {
		if (phaseIntro || actionAnimating || enemyDefeatedFx || playerDefeatedFx || finisherActive)
			return;
		if (!canUseAttack(attackToUse)) return;
		comboFollowupFx = comboSequence.length > 0;
		const combo = registerComboStep(attackToUse.id);
		actionAnimating = true;
		playerAttackFx = true;
		activeAttack = attackToUse;
		attackDurationMs = Math.max(320, 900 - attackToUse.speed * 95);
		lastAttackCritical = Math.random() * 100 < heroProfiles[playerCharacter].critChance;
		criticalFx = lastAttackCritical;
		setTimeout(() => {
			actionAnimating = false;
			playerAttackFx = false;
			enemyAttackFx = false;
			playerHitFx = false;
			enemyHitFx = false;
			criticalFx = false;
			enemyCriticalFx = false;
			comboFollowupFx = false;
			lastDamageDealt = 0;
		}, attackDurationMs + 180);
		const phase = selectedPhase;
		const profile = heroProfiles[playerCharacter];
		const targetProfile = enemyProfiles[enemyProfileKey];
		const level = getDifficultyLevel(phase);
		if (attackToUse.kind === 'special') {
			specialEnergy -= 3;
			specialUsesRemaining -= 1;
		} else if (attackToUse.kind === 'exclusive') {
			exclusiveUsesRemaining -= 1;
		} else {
			specialEnergy = Math.min(3, specialEnergy + 1);
		}
		const targetRange = enemyIndex === phases[selectedPhase - 1].enemies.pt.length - 1 ? 3 : 2;
		const rangeMultiplier = attackToUse.range >= targetRange ? 1 : 0.65;
		const criticalMultiplier = lastAttackCritical ? profile.critMultiplier : 1;
		const playerPower = profile.power * (1 + (level - 1) * 0.025) * (1 + (phase - 1) * 0.1);
		const enemyResistance = Math.min(55, targetProfile.resistance + (level - 1) * 1.5);
		const enemyDefense = targetProfile.defense + Math.floor((level - 1) / 2);
		const phaseDamageIncrease = phaseDamageMultiplier(completedPhaseCount);
		const rawDamage =
			(attackToUse.damage + damageBonus) *
			playerPower *
			combo.multiplier *
			rangeMultiplier *
			criticalMultiplier *
			phaseDamageIncrease;
		const damage = Math.max(1, Math.round(rawDamage * (1 - enemyResistance / 100) - enemyDefense));
		lastDamageDealt = damage;
		enemyHp -= damage;
		if (enemyHp <= 0) {
			enemyDefeatedFx = true;
			const reward = rewardDefeatedEnemy();
			if (enemyIndex === phases[selectedPhase - 1].enemies.pt.length - 1) {
				bossDefeatedFx = true;
				completePhase(reward.messages, reward.points);
				return;
			}
			showPoints(reward.points);
			showFeedback(reward.messages);
			setTimeout(
				() => {
					enemyIndex += 1;
					enemyHp = enemyMaxHp(phase, enemyIndex);
					battleMessageKey = 'victory';
					enemyDefeatedFx = false;
				},
				Math.max(480, attackDurationMs)
			);
			return;
		}
		enemyHitFx = true;
		enemyAttack(false, attackToUse.id.endsWith('-defend'));
	}

	// Resolve o turno do inimigo após um ataque do jogador (ou cura).
	// O dano considera defesa, resistência, critério de crítico e defesa ativa.
	function enemyAttack(preserveMessage = false, defending = false) {
		lastEnemyAttackIndex = enemyIndex;
		enemyAttackFx = true;
		playerHitFx = true;
		const enemyProfile = enemyProfiles[enemyProfileKey];
		const level = getDifficultyLevel(selectedPhase);
		const rawDamage =
			(3 +
				selectedPhase +
				Math.floor(Math.random() * 5) +
				phases[selectedPhase - 1].attackPower[enemyIndex]) *
			enemyProfile.power *
			(1 + (level - 1) * 0.045) *
			(defending ? 0.25 : 1);
		const criticalChance = Math.min(35, enemyProfile.critChance + (level - 1) * 1.5);
		const critical = Math.random() * 100 < criticalChance;
		const playerDefense =
			heroProfiles[playerCharacter].defense + Math.floor((level - 1) / 2) + defenseBonus;
		const playerResistance = Math.min(45, heroProfiles[playerCharacter].resistance + (level - 1));
		const damage = Math.max(
			1,
			Math.round(
				rawDamage * (critical ? enemyProfile.critMultiplier : 1) * (1 - playerResistance / 100) -
					playerDefense
			)
		);
		playerHp -= damage;
		enemyAttackDamage = damage;
		enemyCriticalFx = critical;
		if (!preserveMessage) {
			battleMessageKey = 'damaged';
		}
		if (playerHp <= 0) {
			playerHp = 0;
			resultType = 'loss';
			playerDefeatedFx = true;
			setTimeout(() => {
				if (playerDefeatedFx && screen === 'battle') screen = 'result';
			}, 720);
		}
	}

	//Cura o jogador, consumindo um item de cura e ativando animações temporárias.
	function heal() {
		if (
			phaseIntro ||
			actionAnimating ||
			enemyDefeatedFx ||
			playerDefeatedFx ||
			finisherActive ||
			healingItems === 0 ||
			playerHp >= playerMaxHp
		)
			return;
		healingItems -= 1;
		actionAnimating = true;
		setTimeout(() => {
			actionAnimating = false;
			enemyAttackFx = false;
			playerHitFx = false;
			enemyCriticalFx = false;
		}, 560);
		const healed = Math.min(healingAmountForPhase(selectedPhase), playerMaxHp - playerHp);
		playerHp += healed;
		healAmount = healed;
		battleMessageKey = 'healed';
		enemyAttack(true);
	}

	//finaliza a fase atual, recompensando o jogador com pontos e desbloqueando a próxima fase.
	function completePhase(messages: string[], defeatedEnemyPoints = 0) {
		const previousLevel = getDifficultyLevel(selectedPhase);
		completedPhase = selectedPhase;
		let phaseBonus = 0;
		if (!rewardedPhases.has(selectedPhase)) {
			phaseBonus = 150 + selectedPhase * 50;
			score += phaseBonus;
			completedPhaseCount += 1;
			rewardedPhases = new Set(rewardedPhases).add(selectedPhase);
			collectedRelics = new Set(collectedRelics).add(selectedPhase - 1);
		}
		const nextLevel = getDifficultyLevel(selectedPhase);
		if (nextLevel > previousLevel) {
			messages.push(t.difficultyIncreased(nextLevel, t.difficultyNames[nextLevel - 1]));
		}
		showPoints(defeatedEnemyPoints + phaseBonus);
		showFeedback(messages);
		finisherActive = true;
		if (selectedPhase <= 4) unlockedPhase = Math.max(unlockedPhase, selectedPhase + 1);
		setTimeout(() => {
			finisherActive = false;
			if (selectedPhase === 4) {
				phaseFiveJustUnlocked = false;
				screen = 'boat';
				phaseIntro = true;
				setTimeout(() => {
					phaseIntro = false;
				}, 5000);
			} else {
				screen = 'store';
			}
		}, 3000);
	}

	// Avança da tela de evento de relíquia para a loja, se o jogador tiver completado a ativação do altar.
	function continueFromRelicEvent() {
		if (screen !== 'relics' || !relicActivationComplete) return;
		screen = 'store';
		shopNotice = '';
	}

	// Calcula o preço de um item da loja com base em seu nível de compra atual.
	function shopItemPrice(item: ShopItem, purchasedLevels = shopPurchasedLevels) {
		return item.basePrice;
	}

	// Verifica se o jogador pode comprar um item da loja, considerando pontuação, limite de inventário e nível máximo.
	function canBuyShopItem(
		item: ShopItem,
		currentScore = score,
		isPurchaseLocked = purchaseLock,
		purchasedLevels = shopPurchasedLevels,
		inventoryCount = healingItems
	) {
		const atMaxLevel = item.maxLevel !== null && purchasedLevels[item.id] >= item.maxLevel;
		const inventoryFull = item.effect.type === 'healing' && inventoryCount >= MAX_HEALING_ITEMS;
		return (
			!isPurchaseLocked &&
			currentScore >= shopItemPrice(item, purchasedLevels) &&
			!atMaxLevel &&
			!inventoryFull
		);
	}

	// Executa a compra de um item da loja, atualizando pontuação, inventário e atributos do jogador, e exibindo mensagens de sucesso ou erro.
	function buyShopItem(item: ShopItem) {
		if (screen !== 'store' || !canBuyShopItem(item)) return;
		const price = shopItemPrice(item);
		purchaseLock = true;
		score -= price;
		shopPurchasedLevels = { ...shopPurchasedLevels, [item.id]: shopPurchasedLevels[item.id] + 1 };
		switch (item.effect.type) {
			case 'healing':
				healingItems = Math.min(MAX_HEALING_ITEMS, healingItems + item.effect.amount);
				break;
			case 'damage':
				damageBonus += item.effect.amount;
				break;
			case 'maxHealth': {
				maxHealthBonus += item.effect.amount;
				const nextMaxHealth = getPlayerMaxHp(selectedPhase);
				playerHp = item.effect.restoreOnPurchase
					? nextMaxHealth
					: Math.min(nextMaxHealth, playerHp);
				break;
			}
			case 'armor':
				damageBonus += item.effect.damage;
				maxHealthBonus += item.effect.maxHealth;
				defenseBonus += item.effect.defense;
				playerHp = getPlayerMaxHp(selectedPhase);
				break;
		}
		lastPurchasedItem = item.id;
		shopScoreAnimating = true;
		shopNotice = t.purchaseSuccess(item.name[language]);
		if (shopNoticeTimer) clearTimeout(shopNoticeTimer);
		shopNoticeTimer = setTimeout(() => {
			shopNotice = '';
			shopNoticeTimer = null;
		}, 2400);
		setTimeout(() => {
			purchaseLock = false;
			lastPurchasedItem = null;
			shopScoreAnimating = false;
		}, 420);
	}

	// Avança da tela de loja para a próxima fase, se o jogador tiver completado a ativação do altar.
	function continueFromShop() {
		if (screen !== 'store' || purchaseLock) return;
		shopNotice = '';
		if (selectedPhase === 4) {
			if (!isPhaseUnlocked(5)) return;
			selectedPhase = 5;
			screen = 'map';
			return;
		}
		const previousLevel = getDifficultyLevel(selectedPhase);
		setupBattle(selectedPhase + 1, false);
		const nextLevel = getDifficultyLevel(selectedPhase);
		screen = 'battle';
		phaseIntro = true;
		setTimeout(() => {
			phaseIntro = false;
			if (nextLevel > previousLevel) {
				showFeedback([t.difficultyIncreased(nextLevel, t.difficultyNames[nextLevel - 1])]);
			}
		}, 1700);
	}

	// Funções auxiliares para o evento de relíquia e o quebra-cabeça do barco.
	function selectAltarRelic(relicIndex: number) {
		if (
			relicActivationStarted ||
			altarSlots.includes(relicIndex) ||
			!collectedRelics.has(relicIndex)
		)
			return;
		selectedAltarRelic = relicIndex;
		altarMessage = '';
	}

	// Coloca a relíquia selecionada no slot do altar, verificando se a posição está correta.
	function placeAltarRelic(slotIndex: number) {
		if (relicActivationStarted || selectedAltarRelic === null || altarSlots[slotIndex] !== null)
			return;
		if (selectedAltarRelic !== slotIndex) {
			altarMessage = t.wrongRelicSocket;
			return;
		}
		// Os espaços do altar representam posições fixas; só quando todos
		// estiverem ocupados corretamente começa a sequência de ativação.
		const nextSlots = [...altarSlots];
		nextSlots[slotIndex] = selectedAltarRelic;
		altarSlots = nextSlots;
		selectedAltarRelic = null;
		altarMessage = '';
		if (nextSlots.every((relic) => relic !== null)) {
			relicActivationStarted = true;
			altarMessage = t.relicActivation;
			setTimeout(() => {
				relicActivationComplete = true;
				unlockedPhase = Math.max(unlockedPhase, 5);
				phaseFiveJustUnlocked = true;
			}, 2800);
		}
	}

	// Coloca a relíquia selecionada no slot do barco, verificando se a posição está correta.
	function placeBoatRelic(slotIndex: number) {
		if (
			boatActivation ||
			boatPuzzleCompleted ||
			boatSlots[slotIndex] !== null ||
			!collectedRelics.has(slotIndex)
		)
			return;
		const nextSlots = [...boatSlots];
		nextSlots[slotIndex] = slotIndex;
		boatSlots = nextSlots;
		boatMessage = '';
		// Ao completar o quebra-cabeça, uma animação aguarda antes de
		// concluir a viagem e enviar a tela de resultado para vitória.
		if (nextSlots.every((relic) => relic !== null)) {
			boatActivation = true;
			boatMessage = t.boatActivation;
			setTimeout(() => {
				boatPuzzleCompleted = true;
				boatActivation = false;
				resultType = 'victory';
				screen = 'result';
			}, 3600);
		}
	}

	// Confirmação de abandono: aberta pelo botão "Voltar para o mapa" da batalha, loja, altar e barco.
	let abandonConfirmOpen = false;

	function requestAbandon() {
		abandonConfirmOpen = true;
	}

	// "Sim": volta ao mapa e reinicia a jornada a partir do nível 1.
	function confirmAbandon() {
		abandonConfirmOpen = false;
		restartToMap();
	}

	// "Não": fecha a mensagem e o jogador continua de onde estava.
	function cancelAbandon() {
		abandonConfirmOpen = false;
	}

	// Funções auxiliares para reiniciar a jornada ou retornar ao mapa.
	function returnToMap() {
		screen = 'map';
		resultType = null;
	}

	// Reinicia toda a jornada, incluindo fases, pontuação, inventário e atributos do jogador.
	function restartToMap() {
		resetJourney();
		screen = 'map';
	}

	// Reinicia toda a jornada, incluindo fases, pontuação, inventário e atributos do jogador.
	function resetJourney() {
		screen = 'story';
		selectedPhase = 1;
		unlockedPhase = 1;
		completedPhase = 0;
		resultType = null;
		score = 0;
		healingItems = 0;
		defeatedEnemyCount = 0;
		completedPhaseCount = 0;
		rewardedEncounters = new Set();
		rewardedPhases = new Set();
		collectedRelics = new Set();
		altarSlots = [null, null, null, null];
		selectedAltarRelic = null;
		relicActivationStarted = false;
		relicActivationComplete = false;
		phaseFiveJustUnlocked = false;
		altarMessage = '';
		boatSlots = [null, null, null, null];
		boatActivation = false;
		boatPuzzleCompleted = false;
		boatMessage = '';
		shopPurchasedLevels = {
			healing: 0,
			damage: 0,
			health: 0,
			reinforcedArmor1: 0,
			reinforcedArmor2: 0
		};
		damageBonus = 0;
		maxHealthBonus = 0;
		defenseBonus = 0;
		purchaseLock = false;
		shopNotice = '';
		lastPurchasedItem = null;
		shopScoreAnimating = false;
		if (shopNoticeTimer) clearTimeout(shopNoticeTimer);
		shopNoticeTimer = null;
		if (feedbackTimer) clearTimeout(feedbackTimer);
		feedbackTimer = null;
		feedbackMessage = '';
		journeyStarting = false;
	}
</script>

<svelte:head><title>{t.pageTitle}</title></svelte:head>

<!-- Estrutura principal das telas do jogo. -->
<main
	class="game-page"
	class:lang-en={language === 'en'}
	class:map-screen={screen === 'map'}
	class:combat-layout={screen === 'battle'}
	class:phase-five-screen={screen === 'boat'}
	class:phase-one-battle={screen === 'battle' && selectedPhase === 1}
	class:phase-two-battle={screen === 'battle' && selectedPhase === 2}
	class:phase-three-battle={screen === 'battle' && selectedPhase === 3}
	class:phase-four-battle={screen === 'battle' && selectedPhase === 4}
	style={screen === 'boat'
		? `background-image:url('${language === 'en' ? '/images/fase5ingles.jpeg' : '/images/fase5.jpeg'}');background-position:center;background-size:cover;background-repeat:no-repeat`
		: undefined}
>
	<!-- Barra de alternância de idioma. -->
	<div class="language-switcher" role="group" aria-label={t.language}>
		<span>{t.language}</span>
		<button
			class:active={language === 'pt'}
			aria-pressed={language === 'pt'}
			on:click={() => setLanguage('pt')}>{t.portuguese}</button
		>
		<button
			class:active={language === 'en'}
			aria-pressed={language === 'en'}
			on:click={() => setLanguage('en')}>{t.english}</button
		>
	</div>
	{#if screen === 'story'}
		<!-- Tela inicial: apresenta contexto, missão e ações de entrada/retorno. -->
		<StoryScreen {t} bind:screen />
	{:else if screen === 'map'}
		<!-- Mapa e painel de jornada: seleção de fases, requisitos e início da jornada. -->
		<MapScreen
			{t}
			{language}
			{selectedPhase}
			{unlockedPhase}
			{rewardedPhases}
			{collectedRelics}
			{boatPuzzleCompleted}
			{phaseFiveJustUnlocked}
			{journeyStarting}
			{difficultyLevel}
			{difficultyName}
			{selectPhase}
			{startJourney}
		/>
	{:else if screen === 'battle'}
		<!-- Combate: status dos personagens, inimigos, ações e efeitos temporários. -->
		<BattleScreen
			{t}
			{language}
			{selectedPhase}
			{enemyIndex}
			{phaseIntro}
			{difficultyLevel}
			{difficultyName}
			{score}
			{playerCharacter}
			{playerHp}
			{playerMaxHp}
			{enemyHp}
			{lastEnemyAttackIndex}
			{enemyAttackDamage}
			{healingItems}
			{healAmount}
			{lastDamageDealt}
			{specialEnergy}
			{specialUsesRemaining}
			{exclusiveUsesRemaining}
			{maxSpecialAttacksPerPhase}
			{battleMessageKey}
			{feedbackMessage}
			{pointsGainMessage}
			{comboName}
			{activeAttack}
			{attackDurationMs}
			{actionAnimating}
			{finisherActive}
			{lastAttackCritical}
			{comboFx}
			{comboFollowupFx}
			{criticalFx}
			{playerAttackFx}
			{playerHitFx}
			{playerDefeatedFx}
			{enemyAttackFx}
			{enemyHitFx}
			{enemyDefeatedFx}
			{enemyCriticalFx}
			{bossDefeatedFx}
			{enemyMaxHp}
			{canUseAttack}
			{attack}
			{heal}
			{requestAbandon}
		/>
	{:else if screen === 'store'}
		<!-- Loja: apresenta itens, custos, níveis e disponibilidade de compra. -->
		<ShopScreen
			{t}
			{language}
			{selectedPhase}
			{score}
			{healingItems}
			{shopPurchasedLevels}
			{lastPurchasedItem}
			{shopNotice}
			{shopScoreAnimating}
			{purchaseLock}
			{shopItemPrice}
			{canBuyShopItem}
			{buyShopItem}
			{continueFromShop}
		/>
	{:else if screen === 'relics'}
		<!-- Evento de relíquias: seleção e encaixe correto nos sockets do altar. -->
		<RelicsScreen
			{t}
			{language}
			{altarSlots}
			{selectedAltarRelic}
			{altarMessage}
			{collectedRelics}
			{relicActivationStarted}
			{relicActivationComplete}
			{selectAltarRelic}
			{placeAltarRelic}
			{continueFromRelicEvent}
		/>
	{:else if screen === 'boat'}
		<!-- Quebra-cabeça final do barco e sequência de ativação da embarcação. -->
		<BoatScreen
			{t}
			{language}
			{phaseIntro}
			{boatActivation}
			{boatPuzzleCompleted}
			{boatSlots}
			{boatMessage}
			{collectedRelics}
			{placeBoatRelic}
		/>
	{:else}
		<!-- Tela final: informa vitória ou derrota e oferece reinício ou retorno. -->
		<ResultScreen
			{t}
			{language}
			{resultType}
			{boatPuzzleCompleted}
			{completedPhase}
			{score}
			{restartToMap}
			{returnToMap}
		/>
	{/if}
	{#if screen === 'store' || screen === 'relics' || screen === 'boat'}
		<!-- Botão "Voltar para o mapa" na loja, no altar da Fase 4 e no barco da Fase 5. -->
		<button
			class="battle-back-map"
			disabled={screen === 'store'
				? purchaseLock
				: screen === 'relics'
					? relicActivationStarted && !relicActivationComplete
					: phaseIntro || boatActivation || boatPuzzleCompleted}
			on:click={requestAbandon}>{t.backToMapButton}</button
		>
	{/if}
	{#if abandonConfirmOpen}
		<!-- Mensagem de confirmação para abandonar o jogo e reiniciar do nível 1. -->
		<div class="abandon-confirm-backdrop">
			<div
				class="abandon-confirm"
				role="alertdialog"
				aria-modal="true"
				aria-labelledby="abandon-confirm-title"
			>
				<h2 id="abandon-confirm-title">{t.abandonConfirm}</h2>
				<div class="abandon-confirm-actions">
					<button class="primary" on:click={confirmAbandon}>{t.abandonYes}</button>
					<button class="secondary" on:click={cancelAbandon}>{t.abandonNo}</button>
				</div>
			</div>
		</div>
	{/if}
</main>
