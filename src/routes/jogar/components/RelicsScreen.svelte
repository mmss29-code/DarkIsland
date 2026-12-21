<script lang="ts">
	import { phaseRewards, relicIcons } from '../data/phases';
	import type { Translations } from '../data/translations';

	export let t: Translations;
	export let language: 'pt' | 'en';
	export let altarSlots: (number | null)[], selectedAltarRelic: number | null, altarMessage: string;
	export let collectedRelics: Set<number>;
	export let relicActivationStarted: boolean, relicActivationComplete: boolean;
	export let selectAltarRelic: (relicIndex: number) => void;
	export let placeAltarRelic: (slotIndex: number) => void;
	export let continueFromRelicEvent: () => void;
</script>

<section
	class="relic-event"
	class:altar-awakening={relicActivationStarted}
	aria-labelledby="relic-event-title"
>
	<header class="event-heading">
		<p class="eyebrow">{t.phase} 4</p>
		<h1 id="relic-event-title">{t.relicsTitle}</h1>
		<p>{t.relicsIntro}</p>
	</header>
	<div class="altar-stage">
		<svg class="altar-illustration" viewBox="0 0 760 340" role="img" aria-label={t.relicsTitle}>
			<defs>
				<linearGradient id="altar-stone" x1="0" x2="1" y1="0" y2="1">
					<stop stop-color="#65536d" />
					<stop offset="1" stop-color="#211e34" />
				</linearGradient>
				<radialGradient id="altar-glow">
					<stop stop-color="#83e8ff" stop-opacity=".85" />
					<stop offset="1" stop-color="#83e8ff" stop-opacity="0" />
				</radialGradient>
			</defs>
			<ellipse cx="380" cy="292" rx="300" ry="33" fill="#070a18" opacity=".7" />
			<ellipse
				class="altar-light-pool"
				cx="380"
				cy="270"
				rx="170"
				ry="60"
				fill="url(#altar-glow)"
			/>
			<path
				d="M225 235 270 198h220l45 37-30 30H255Z"
				fill="url(#altar-stone)"
				stroke="#bca7ca"
				stroke-opacity=".5"
				stroke-width="4"
			/>
			<path
				d="m270 198 30-45h160l30 45Z"
				fill="#7e6a87"
				stroke="#dac6df"
				stroke-opacity=".45"
				stroke-width="4"
			/>
			<path
				d="M300 153 323 91h114l23 62Z"
				fill="url(#altar-stone)"
				stroke="#c7b1d0"
				stroke-opacity=".5"
				stroke-width="4"
			/>
			<path
				d="m325 91 19-38h72l19 38Z"
				fill="#82708a"
				stroke="#dac6df"
				stroke-opacity=".45"
				stroke-width="4"
			/>
			<path
				d="M380 65v143m-36-80 36 23 36-23"
				fill="none"
				stroke="#b8efff"
				stroke-opacity=".55"
				stroke-width="5"
			/>
			<circle cx="380" cy="131" r="52" fill="url(#altar-glow)" opacity=".3" />
		</svg>
		<div class="altar-sockets">
			{#each phaseRewards as relic, index}
				{@const placedRelic = altarSlots[index]}
				<button
					class="relic-socket"
					class:filled={placedRelic !== null}
					class:charged={relicActivationStarted}
					style={`--socket-index:${index};`}
					aria-label={`${t.relicSlotLabels[index]}: ${placedRelic !== null ? relic.name[language] : t.socketEmpty}`}
					disabled={relicActivationStarted || placedRelic !== null || selectedAltarRelic === null}
					on:click={() => placeAltarRelic(index)}
				>
					<span>{placedRelic !== null ? relicIcons[placedRelic] : '◇'}</span>
					<strong>{t.relicSlotLabels[index]}</strong>
					<small>{placedRelic !== null ? relic.name[language] : t.socketEmpty}</small>
				</button>
			{/each}
		</div>
		{#if relicActivationStarted}
			<div class="altar-energy" aria-hidden="true">
				<span></span><span></span><span></span><span></span>
			</div>
		{/if}
	</div>
	<div class="event-relic-inventory">
		{#each phaseRewards as relic, index}
			<button
				class="event-relic-card"
				class:selected={selectedAltarRelic === index}
				class:slotted={altarSlots.includes(index)}
				disabled={!collectedRelics.has(index) ||
					altarSlots.includes(index) ||
					relicActivationStarted}
				on:click={() => selectAltarRelic(index)}
			>
				<span aria-hidden="true">{relicIcons[index]}</span>
				<strong>{relic.name[language]}</strong>
				<small>{altarSlots.includes(index) ? t.relicPlaced : t.relicsInstruction}</small>
			</button>
		{/each}
	</div>
	<p class="event-feedback" role="status" aria-live="polite">
		{altarMessage || (relicActivationStarted ? t.relicActivation : t.relicsInstruction)}
	</p>
	<button
		class="primary continue-journey"
		disabled={!relicActivationComplete}
		on:click={continueFromRelicEvent}>{t.relicsContinue}</button
	>
</section>
