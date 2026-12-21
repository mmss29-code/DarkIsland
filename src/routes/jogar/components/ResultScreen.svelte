<script lang="ts">
	import { phaseRewards } from '../data/phases';
	import type { Translations } from '../data/translations';

	export let t: Translations;
	export let language: 'pt' | 'en';
	export let resultType: 'victory' | 'loss' | null, boatPuzzleCompleted: boolean;
	export let completedPhase: number, score: number;
	export let restartToMap: () => void, returnToMap: () => void;
</script>

<section
	class="result-box"
	class:boss-victory={resultType === 'victory'}
	class:player-defeat={resultType === 'loss'}
>
	{#if resultType === 'victory'}
		<div class="result-burst" aria-hidden="true"></div>
		{#if boatPuzzleCompleted}
			<h1>{t.escapeTitle}</h1>
			<p>
				{language === 'pt'
					? 'Parabéns! Você venceu os inimigos, chegou ao barco e fugiu da ilha. O que quer fazer agora?'
					: 'Congratulations! You defeated the enemies, reached the boat and escaped the island. What would you like to do now?'}
			</p>
		{:else}
			<p class="boss-clear-label">{t.bossDefeated}</p>
			<h1>{t.escapeTitle}</h1>
			<p>{t.victoryText}</p>
			<div class="reward-notice">
				<span>{t.reward}</span>
				<strong>{phaseRewards[completedPhase - 1]?.name[language] ?? ''}</strong>
				<p>{phaseRewards[completedPhase - 1]?.description[language] ?? ''}</p>
			</div>
		{/if}
	{:else}
		<div class="result-burst" aria-hidden="true"></div>
		<h1>{t.loss}</h1>
		<p>{t.lossText}</p>
	{/if}
	<p class="result-score">{t.currentScore}: <strong>{score}</strong></p>
	<div class="result-actions">
		{#if boatPuzzleCompleted}
			<button class="primary" on:click={restartToMap}
				>{language === 'pt' ? 'Jogar novamente' : 'Play again'}</button
			>
			<a class="secondary" href="/">{language === 'pt' ? 'Voltar para a home' : 'Back to home'}</a>
		{:else if resultType === 'loss'}
			<button class="primary" on:click={restartToMap}
				>{language === 'pt' ? 'Reiniciar (voltar ao nível 1)' : 'Restart (back to level 1)'}</button
			>
			<button class="secondary" on:click={returnToMap}
				>{language === 'pt'
					? 'Continuar do nível desbloqueado'
					: 'Continue from unlocked level'}</button
			>
			<a class="secondary" href="/">{t.backHome}</a>
		{:else}
			<button class="primary" on:click={returnToMap}>{t.backMap}</button>
			<a class="secondary" href="/">{t.backHome}</a>
		{/if}
	</div>
</section>
