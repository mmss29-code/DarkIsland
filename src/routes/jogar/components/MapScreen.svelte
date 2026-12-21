<script lang="ts">
	import { mapMatrix, mapPointPositions } from '../data/phases';
	import type { Translations } from '../data/translations';
	import { getPhaseName, getPhaseRequirements, isPhaseCompleted, isPhaseUnlocked } from '../utils';

	export let t: Translations;
	export let language: 'pt' | 'en';
	export let selectedPhase: number, unlockedPhase: number;
	export let rewardedPhases: Set<number>, collectedRelics: Set<number>;
	export let boatPuzzleCompleted: boolean, phaseFiveJustUnlocked: boolean, journeyStarting: boolean;
	export let difficultyLevel: number, difficultyName: string;
	export let selectPhase: (phase: number) => void, startJourney: () => void;

	$: selectedPhaseUnlocked = isPhaseUnlocked(
		selectedPhase,
		unlockedPhase,
		rewardedPhases,
		collectedRelics
	);
	$: selectedPhaseName = getPhaseName(selectedPhase, language, t);
</script>

<section class="map-layout" class:journey-exiting={journeyStarting}>
	<div class="map-panel">
		<div class="island-map" aria-label={t.mapTitle}>
			<img
				src={language === 'pt' ? '/images/mapa.jpeg' : '/images/mapaingles.jpeg'}
				alt={t.mapImageAlt}
			/>
			<div class="map-matrix" aria-hidden="true">
				<table>
					{#each mapMatrix as row}
						<tr>
							{#each row as cell}
								<td>{cell}</td>
							{/each}
						</tr>
					{/each}
				</table>
			</div>
			<!-- Pontos do mapa para cada fase e seu estado atual. -->
			{#each mapPointPositions as position, index}
				{@const phase = index + 1}
				{@const phaseUnlocked = isPhaseUnlocked(
					phase,
					unlockedPhase,
					rewardedPhases,
					collectedRelics
				)}
				<button
					class="map-point"
					class:selected={selectedPhase === phase}
					class:locked={!phaseUnlocked}
					class:unlocked={phaseUnlocked}
					class:completed={isPhaseCompleted(phase, rewardedPhases, boatPuzzleCompleted)}
					class:newly-unlocked={phase === 5 && phaseFiveJustUnlocked}
					style={`left:${position.left}; top:${position.top};`}
					on:click={() => selectPhase(phase)}
					aria-pressed={selectedPhase === phase}
					aria-label={`${t.phase} ${phase}: ${getPhaseName(phase, language, t)}`}
					title={`${t.phase} ${phase}: ${getPhaseName(phase, language, t)}`}
				>
					<span>{phase}</span>
					{#if !phaseUnlocked}
						<svg class="map-point-lock" viewBox="0 0 16 18" aria-hidden="true">
							<rect x="2" y="7" width="12" height="9" rx="2" />
							<path d="M5 7V5a3 3 0 0 1 6 0v2" />
						</svg>
					{/if}
				</button>
			{/each}
		</div>
	</div>
	<aside class="journey-panel">
		<div class="journey-card">
			{#if phaseFiveJustUnlocked}
				<p class="phase-unlock-notice" role="status" aria-live="polite">
					{t.phaseUnlockedNotice(5, t.boatTitle)}
				</p>
			{/if}
			<p class="eyebrow">{t.selectedPhase}</p>
			<div
				class={`phase-preview phase-preview-${selectedPhase}`}
				class:preview-locked={!selectedPhaseUnlocked}
				role="img"
				aria-label={`${t.phase} ${selectedPhase}: ${selectedPhaseName}`}
			>
				<span>{t.phase} {selectedPhase}</span>
				{#if !selectedPhaseUnlocked}
					<svg class="phase-preview-lock" viewBox="0 0 32 36" aria-hidden="true">
						<rect x="3" y="15" width="26" height="19" rx="4" />
						<path d="M9 15V10a7 7 0 0 1 14 0v5" />
					</svg>
				{/if}
			</div>
			<div class="phase-heading">
				<span class="phase-number">{selectedPhase}</span>
				<h2>{selectedPhaseName}</h2>
			</div>
			<div
				class="phase-availability"
				class:available={selectedPhaseUnlocked}
				class:completed={isPhaseCompleted(selectedPhase, rewardedPhases, boatPuzzleCompleted)}
				role="status"
			>
				<span aria-hidden="true">{selectedPhaseUnlocked ? '✓' : '🔒'}</span>
				<strong>
					{selectedPhase === 5 && boatPuzzleCompleted
						? t.phaseCompleted
						: selectedPhaseUnlocked
							? t.phaseUnlocked
							: t.phaseLocked}
				</strong>
			</div>
			{#if selectedPhase === 1}
				<p class="phase-requirement-summary">{t.phaseAvailableFromStart}</p>
			{:else}
				<section class="phase-requirements" aria-labelledby="phase-requirements-title">
					<h3 id="phase-requirements-title">{t.phaseRequirementTitle}</h3>
					<ul>
						{#each getPhaseRequirements(selectedPhase, rewardedPhases, collectedRelics, t) as requirement}
							<li class:requirement-complete={requirement.complete}>
								<span class={`requirement-icon requirement-${requirement.kind}`} aria-hidden="true">
									{requirement.complete ? '✓' : requirement.kind === 'phase' ? '🔒' : '◇'}
								</span>
								<span class="requirement-label">{requirement.label}</span>
								<strong
									>{requirement.complete ? t.phaseCompletedStatus : t.phasePendingStatus}</strong
								>
							</li>
						{/each}
					</ul>
				</section>
				{#if !selectedPhaseUnlocked}
					<p class="phase-lock-explanation">{t.phaseLockExplanation}</p>
				{/if}
			{/if}
			{#if selectedPhase < 5}
				<p class="difficulty-row">
					<span>{t.difficulty}</span>
					<strong class="difficulty-value">{t.level} {difficultyLevel} · {difficultyName}</strong>
				</p>
			{/if}
			<button
				class="primary start-journey"
				class:starting={journeyStarting}
				disabled={!selectedPhaseUnlocked ||
					journeyStarting ||
					(selectedPhase === 5 && boatPuzzleCompleted)}
				on:click={startJourney}>{t.start}</button
			>
			<a class="home-link" href="/"><span aria-hidden="true">←</span>{t.home}</a>
		</div>
	</aside>
</section>
