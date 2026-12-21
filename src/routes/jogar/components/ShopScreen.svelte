<script lang="ts">
	import type { ShopItem, ShopItemId } from '$lib/game';
	import { MAX_HEALING_ITEMS } from '../data/constants';
	import { phases } from '../data/phases';
	import { shopCategories, shopItems } from '../data/shop';
	import type { Translations } from '../data/translations';

	export let t: Translations;
	export let language: 'pt' | 'en';
	export let selectedPhase: number, score: number, healingItems: number;
	export let shopPurchasedLevels: Record<ShopItemId, number>, lastPurchasedItem: ShopItemId | null;
	export let shopNotice: string, shopScoreAnimating: boolean, purchaseLock: boolean;
	export let shopItemPrice: (
		item: ShopItem,
		purchasedLevels?: Record<ShopItemId, number>
	) => number;
	export let canBuyShopItem: (
		item: ShopItem,
		currentScore?: number,
		isPurchaseLocked?: boolean,
		purchasedLevels?: Record<ShopItemId, number>,
		inventoryCount?: number
	) => boolean;
	export let buyShopItem: (item: ShopItem) => void, continueFromShop: () => void;

	// Retorna uma string de status para exibir na interface da loja, indicando quantos itens foram comprados ou se o inventário está cheio.
	function shopItemStatus(
		item: ShopItem,
		purchasedLevels = shopPurchasedLevels,
		inventoryCount = healingItems,
		maxHealingItems = MAX_HEALING_ITEMS,
		translationsForLanguage = t
	) {
		if (item.effect.type === 'healing') {
			return translationsForLanguage.shopHealingCount(
				purchasedLevels[item.id],
				inventoryCount,
				maxHealingItems
			);
		}
		return translationsForLanguage.shopUpgradeCount(purchasedLevels[item.id], item.maxLevel ?? 0);
	}

	// Retorna uma string de disponibilidade para exibir na interface da loja, indicando se o jogador pode comprar o item ou se há restrições.
	function shopItemAvailability(
		item: ShopItem,
		currentScore = score,
		purchasedLevels = shopPurchasedLevels,
		inventoryCount = healingItems,
		maxHealingItems = MAX_HEALING_ITEMS,
		translationsForLanguage = t
	) {
		if (item.effect.type === 'healing' && inventoryCount >= maxHealingItems)
			return translationsForLanguage.inventoryFull;
		if (item.maxLevel !== null && purchasedLevels[item.id] >= item.maxLevel)
			return translationsForLanguage.maxUpgrades;
		if (currentScore < shopItemPrice(item, purchasedLevels))
			return translationsForLanguage.insufficientFunds;
		return '';
	}
</script>

<section class="journey-shop" aria-labelledby="shop-title">
	<header class="shop-header">
		<div>
			<p class="eyebrow">
				{t.shopPhase(selectedPhase, phases[selectedPhase - 1].name[language])}
			</p>
			<h1 id="shop-title">{t.shopTitle}</h1>
			<p>{t.shopSubtitle}</p>
		</div>
		<div class="shop-balance" class:shop-score-anim={shopScoreAnimating} aria-live="polite">
			<span>{t.shopBalance}</span>
			<strong>{score}</strong>
			<small>{t.score}</small>
		</div>
	</header>
	{#if shopNotice}
		<p class="shop-notice" role="status" aria-live="polite">{shopNotice}</p>
	{/if}
	<div class="shop-categories">
		{#each shopCategories as category}
			<section class="shop-category">
				<h2>{t.shopCategories[category]}</h2>
				<div class="shop-grid">
					{#each shopItems.filter((item) => item.category === category) as item (item.id)}
						{@const itemPrice = shopItemPrice(item, shopPurchasedLevels)}
						{@const availability = shopItemAvailability(
							item,
							score,
							shopPurchasedLevels,
							healingItems,
							MAX_HEALING_ITEMS,
							t
						)}
						<article class="shop-card" class:purchased={lastPurchasedItem === item.id}>
							<div class="shop-item-heading">
								<span class="shop-item-icon" aria-hidden="true">{item.icon}</span>
								<div>
									<h3>{item.name[language]}</h3>
								</div>
							</div>
							<div class="shop-item-details">
								<span
									>{shopItemStatus(
										item,
										shopPurchasedLevels,
										healingItems,
										MAX_HEALING_ITEMS,
										t
									)}</span
								>
								<strong>{itemPrice} {t.score}</strong>
							</div>
							{#if item.maxLevel !== null}
								<div
									class="shop-item-progress"
									role="progressbar"
									aria-label={shopItemStatus(
										item,
										shopPurchasedLevels,
										healingItems,
										MAX_HEALING_ITEMS,
										t
									)}
									aria-valuemin="0"
									aria-valuemax={item.maxLevel}
									aria-valuenow={shopPurchasedLevels[item.id]}
								>
									<span style={`width:${(shopPurchasedLevels[item.id] / item.maxLevel) * 100}%`}
									></span>
								</div>
							{/if}
							{#if availability}
								<p class="shop-item-unavailable" role="status">{availability}</p>
							{/if}
							<button
								class="primary shop-buy"
								disabled={!canBuyShopItem(
									item,
									score,
									purchaseLock,
									shopPurchasedLevels,
									healingItems
								)}
								on:click={() => buyShopItem(item)}
							>
								{t.buy} · {itemPrice}
							</button>
						</article>
					{/each}
				</div>
			</section>
		{/each}
	</div>
	<footer class="shop-footer">
		<p>{t.currentScore}: <strong>{score}</strong></p>
		<button class="primary continue-journey" disabled={purchaseLock} on:click={continueFromShop}
			>{t.continueJourney}</button
		>
	</footer>
</section>
