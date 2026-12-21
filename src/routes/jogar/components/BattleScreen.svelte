<script lang="ts">
	import { localizedAttackNames } from '$lib/game';
	import type { CharacterId, CombatAttack } from '$lib/game';
	import {
		characterDefaults as heroProfiles,
		defaultAttackLibrary as attackLibrary
	} from '../data/characters';
	import { MAX_HEALING_ITEMS } from '../data/constants';
	import { phaseRewards, phases } from '../data/phases';
	import type { Translations } from '../data/translations';
	import { effectLabel } from '../utils';
	import EnemyArt from './EnemyArt.svelte';
	import HeroArt from './HeroArt.svelte';

	export let t: Translations;
	export let language: 'pt' | 'en';
	export let selectedPhase: number, enemyIndex: number, phaseIntro: boolean;
	export let difficultyLevel: number, difficultyName: string, score: number;
	export let playerCharacter: CharacterId, playerHp: number, playerMaxHp: number;
	export let enemyHp: number, lastEnemyAttackIndex: number, enemyAttackDamage: number;
	export let healingItems: number, healAmount: number, lastDamageDealt: number;
	export let specialEnergy: number, specialUsesRemaining: number, exclusiveUsesRemaining: number;
	export let maxSpecialAttacksPerPhase: number;
	export let battleMessageKey: 'choose' | 'victory' | 'damaged' | 'healed';
	export let feedbackMessage: string, pointsGainMessage: string, comboName: string;
	export let activeAttack: CombatAttack, attackDurationMs: number;
	export let actionAnimating: boolean, finisherActive: boolean, lastAttackCritical: boolean;
	export let comboFx: boolean, comboFollowupFx: boolean, criticalFx: boolean;
	export let playerAttackFx: boolean, playerHitFx: boolean, playerDefeatedFx: boolean;
	export let enemyAttackFx: boolean, enemyHitFx: boolean, enemyDefeatedFx: boolean;
	export let enemyCriticalFx: boolean, bossDefeatedFx: boolean;
	export let enemyMaxHp: (phase: number) => number;
	export let canUseAttack: (attack: CombatAttack) => boolean;
	export let attack: (attackToUse: CombatAttack) => void, heal: () => void;

	// Textos localizados e estados derivados da batalha, recalculados quando as dependências mudam.
	$: activeCombatPhase = phases[Math.min(selectedPhase, phases.length) - 1];
	$: enemyVisual = activeCombatPhase.visuals[enemyIndex];
	$: enemyAttackName = activeCombatPhase.attacks[language][lastEnemyAttackIndex];
	$: battleMessage =
		battleMessageKey === 'choose'
			? t.chooseAction
			: battleMessageKey === 'victory'
				? language === 'pt'
					? `Vitória! Próximo inimigo: ${activeCombatPhase.enemies.pt[enemyIndex]}.`
					: `Victory! Next enemy: ${activeCombatPhase.enemies.en[enemyIndex]}.`
				: battleMessageKey === 'damaged'
					? language === 'pt'
						? `${enemyAttackName}! O inimigo causou ${enemyAttackDamage} pontos de dano.`
						: `${enemyAttackName}! The enemy dealt ${enemyAttackDamage} damage.`
					: language === 'pt'
						? `Você recuperou ${healAmount} pontos de vida. ${enemyAttackName} causou ${enemyAttackDamage} pontos de dano.`
						: `You recovered ${healAmount} health. ${enemyAttackName} dealt ${enemyAttackDamage} damage.`;
	$: selectedAttacks = attackLibrary[playerCharacter].map((attack, index) => ({
		...attack,
		name: localizedAttackNames(language)[index]
	}));
	$: playerProfile = heroProfiles[playerCharacter];
	$: playerHealthPercent = Math.max(0, (playerHp / playerMaxHp) * 100);
	export let requestAbandon: () => void;
</script>

<section class="battle" class:finisher-active={finisherActive}>
	<button
		class="battle-back-map"
		disabled={actionAnimating ||
			phaseIntro ||
			enemyDefeatedFx ||
			playerDefeatedFx ||
			finisherActive}
		on:click={requestAbandon}>{t.backToMapButton}</button
	>
	<header>
		<div class="battle-header-meta">
			<div class="difficulty">{t.level} {difficultyLevel} · {difficultyName}</div>
			<div class="score-display"><span>{t.score}</span><strong>{score}</strong></div>
			<div class="healing-count">{t.heal}: {healingItems}/{MAX_HEALING_ITEMS}</div>
			<div class="encounter-progress">
				{t.encounter}
				{enemyIndex + 1}/{phases[selectedPhase - 1].enemies[language].length}
			</div>
		</div>
	</header>
	{#if feedbackMessage}
		<div class="game-feedback" role="status" aria-live="polite">{feedbackMessage}</div>
	{/if}
	{#if pointsGainMessage}
		<div class="points-notification" role="status" aria-live="polite">{pointsGainMessage}</div>
	{/if}
	<div class="fighters">
		<div
			class="fighter player-fighter"
			class:attacking={playerAttackFx}
			class:attack-animation-slash={playerAttackFx && activeAttack.animation === 'slash'}
			class:attack-animation-thrust={playerAttackFx && activeAttack.animation === 'thrust'}
			class:attack-animation-burst={playerAttackFx && activeAttack.animation === 'burst'}
			class:attack-animation-spin={playerAttackFx && activeAttack.animation === 'spin'}
			class:attack-animation-beam={playerAttackFx && activeAttack.animation === 'beam'}
			class:element-fire={playerAttackFx && activeAttack.effect === 'fire'}
			class:element-electricity={playerAttackFx && activeAttack.effect === 'electricity'}
			class:element-ice={playerAttackFx && activeAttack.effect === 'ice'}
			class:element-energy={playerAttackFx && activeAttack.effect === 'energy'}
			class:element-magic={playerAttackFx && activeAttack.effect === 'magic'}
			class:combo-followup={playerAttackFx && comboFollowupFx}
			class:critical-hit={criticalFx}
			class:enemy-critical={enemyCriticalFx}
			style={`--attack-duration:${attackDurationMs}ms`}
		>
			<div
				class={`character-stage player-avatar hero-${playerCharacter}`}
				class:hit={playerHitFx}
				class:defeated={playerDefeatedFx}
			>
				<HeroArt {playerAttackFx} />
			</div>
			<div class="combatant-status">
				<h2>{language === 'en' && playerProfile.name === 'Você' ? 'You' : playerProfile.name}</h2>
				<div class="bar"><span style={`width:${playerHealthPercent}%`}></span></div>
				<p>{playerHp}/{playerMaxHp} HP</p>
				<div class="special-energy">
					<span>{t.specialEnergy}: {specialEnergy}/3</span>
					<div class="energy-pips" role="img" aria-label={`${specialEnergy}/3 ${t.specialEnergy}`}>
						{#each [0, 1, 2] as charge}
							<span class:charged={specialEnergy > charge}></span>
						{/each}
					</div>
					<span>{t.specialUses}: {specialUsesRemaining}/{maxSpecialAttacksPerPhase}</span>
					<span>{t.exclusiveUses}: {exclusiveUsesRemaining}/2</span>
				</div>
			</div>
		</div>
		<div class="versus">VS</div>
		<div
			class="fighter enemy-fighter"
			class:enemy-attacking={enemyAttackFx}
			style={`--enemy-action-duration:${Math.max(280, 380 - (difficultyLevel - 1) * 20)}ms;--enemy-movement-duration:${Math.max(400, 540 - (difficultyLevel - 1) * 25)}ms`}
		>
			<div
				class={`character-stage enemy-avatar phase-${selectedPhase} visual-${enemyVisual}`}
				class:hit={enemyHitFx}
				class:defeated={enemyDefeatedFx}
				class:boss-enemy={selectedPhase === 4 &&
					enemyIndex === phases[selectedPhase - 1].enemies.pt.length - 1}
				class:boss-defeated={selectedPhase === 4 && bossDefeatedFx}
			>
				<EnemyArt {enemyVisual} />
			</div>
			{#if lastDamageDealt > 0}
				<div class="damage-number" class:critical={lastAttackCritical}>-{lastDamageDealt}</div>
			{/if}
			<div class="combatant-status">
				<p class="enemy-rank">
					{enemyIndex === phases[selectedPhase - 1].enemies.pt.length - 1
						? selectedPhase === 4
							? t.boss
							: t.miniBoss
						: t.enemy}
				</p>
				<h2>{phases[selectedPhase - 1].enemies[language][enemyIndex]}</h2>
				<div class="bar enemy-bar">
					<span style={`width:${Math.max(0, (enemyHp / enemyMaxHp(selectedPhase)) * 100)}%`}></span>
				</div>
				<p>{Math.max(0, enemyHp)} HP</p>
			</div>
		</div>
	</div>
	{#if criticalFx || enemyCriticalFx}
		<div class="critical-banner" role="status" aria-live="polite">
			{criticalFx ? t.criticalHit : t.enemyCritical}
		</div>
	{/if}
	{#if comboFx}
		<div class="combo-banner" role="status" aria-live="polite">
			<strong>{t.comboHit}</strong>
			{comboName}
		</div>
	{/if}
	<p class="battle-message">{battleMessage}</p>
	<div class="battle-actions">
		{#each selectedAttacks as move (move.id)}
			<button
				class={`secondary attack-button attack-kind-${move.kind} attack-element-${move.effect}`}
				disabled={!canUseAttack(move) ||
					actionAnimating ||
					phaseIntro ||
					enemyDefeatedFx ||
					playerDefeatedFx ||
					finisherActive}
				on:click={() => attack(move)}
				title={`${move.damage} ${t.damage} · ${t.speed} ${move.speed} · ${t.range} ${move.range} · ${effectLabel(move.effect, t)}`}
			>
				<span>{move.name}</span>
				<small
					>{move.damage} · {effectLabel(move.effect, t)}{move.kind === 'special'
						? ` · ${specialUsesRemaining}`
						: move.kind === 'exclusive'
							? ` · ${exclusiveUsesRemaining}`
							: ''}</small
				>
			</button>
		{/each}
		<button
			class="secondary attack-button heal-attack"
			disabled={healingItems === 0 ||
				playerHp >= playerMaxHp ||
				actionAnimating ||
				phaseIntro ||
				enemyDefeatedFx ||
				playerDefeatedFx ||
				finisherActive}
			on:click={heal}>{t.heal} ({healingItems})</button
		>
	</div>

	{#if finisherActive}
		<div
			class={`finisher-overlay finisher-${playerProfile.finisherEffect}`}
			role="status"
			aria-live="assertive"
		>
			<div class="finisher-sigil" aria-hidden="true"></div>
			<div class="finisher-particles" aria-hidden="true">
				{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as particle}
					<span style={`--particle-angle:${particle * 30}deg;--particle-delay:${particle * 0.06}s`}
					></span>
				{/each}
			</div>
			<p class="finisher-kicker">{t.finisherLabel}</p>
			<h2>{language === 'pt' ? 'Você venceu a fase' : 'You won the phase'}</h2>
			<span class="finisher-caption">{phases[selectedPhase - 1].name[language]}</span>
			<strong class="phase-reward-victory">
				{language === 'pt'
					? `Você venceu o inimigo e conquistou: ${phaseRewards[selectedPhase - 1].name.pt}`
					: `You defeated the enemy and conquered: ${phaseRewards[selectedPhase - 1].name.en}`}
			</strong>
		</div>
	{/if}
	{#if phaseIntro}
		<div class="phase-overlay phase-intro" role="status" aria-live="polite">
			<div class="phase-icon">{selectedPhase}</div>
			<h2>{t.phase} {selectedPhase}</h2>
			<p class="phase-intro-name">{phases[selectedPhase - 1].name[language]}</p>
		</div>
	{/if}
	{#if playerDefeatedFx}
		<div class="defeat-overlay" role="status" aria-live="assertive">
			<h2>{t.playerDefeated}</h2>
			<p>{t.lossText}</p>
		</div>
	{/if}
</section>
