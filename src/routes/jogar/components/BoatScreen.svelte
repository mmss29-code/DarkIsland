<script lang="ts">
	import { phaseRewards, relicIcons } from '../data/phases';
	import type { Translations } from '../data/translations';

	export let t: Translations;
	export let language: 'pt' | 'en';
	export let phaseIntro: boolean, boatActivation: boolean, boatPuzzleCompleted: boolean;
	export let boatSlots: (number | null)[], boatMessage: string, collectedRelics: Set<number>;
	export let placeBoatRelic: (slotIndex: number) => void;
</script>

<section class="boat-stage" class:boat-awakening={boatActivation} aria-labelledby="boat-title">
	{#if phaseIntro}
		<div class="phase-overlay phase-intro" role="status" aria-live="polite">
			<div class="phase-icon">5</div>
			<h2>{t.phase} 5</h2>
		</div>
	{/if}
	<div class="boat-puzzle">
		<div class="boat-compartments">
			{#each t.boatSlotLabels as slotLabel, index}
				{@const installedRelic = boatSlots[index]}
				<button
					class="boat-compartment"
					class:filled={installedRelic !== null}
					class:charged={boatActivation}
					disabled={boatActivation ||
						boatPuzzleCompleted ||
						installedRelic !== null ||
						!collectedRelics.has(index)}
					on:click={() => placeBoatRelic(index)}
				>
					<span>{installedRelic !== null ? '✓' : '+'}</span>
					<strong>{installedRelic !== null ? phaseRewards[index].name[language] : slotLabel}</strong
					>
				</button>
			{/each}
		</div>
		<div
			class="boat-relic-display"
			aria-label={language === 'pt' ? 'Relíquias do barco' : 'Boat relics'}
		>
			{#each phaseRewards as relic, index}
				<div class:installed={boatSlots[index] !== null}>
					<span>{relicIcons[index]}</span>
					<strong>{relic.name[language]}</strong>
				</div>
			{/each}
		</div>
	</div>
	{#if !phaseIntro}
		<p class="event-feedback" role="status" aria-live="polite">
			{boatMessage || (boatActivation ? t.boatActivation : t.boatInstruction)}
		</p>
	{/if}
	{#if boatActivation}
		<div class="escape-animation" role="status" aria-live="assertive">
			<svg viewBox="0 0 240 120" aria-hidden="true">
				<path d="M26 78h185l-26 28H55Z" fill="#9e6843" stroke="#f0c98e" stroke-width="5" />
				<path d="M117 22v55H73Zm9 7 50 46h-50Z" fill="#e8dcc0" stroke="#f0c98e" stroke-width="4" />
				<path
					d="M15 112q22-11 44 0t44 0 44 0 44 0 44 0"
					fill="none"
					stroke="#83d8ed"
					stroke-width="5"
				/>
			</svg>
			<strong>{t.boatActivation}</strong>
			<p>{t.escapeInProgress}</p>
		</div>
	{/if}
</section>
