<script lang="ts">
	import { onMount } from 'svelte';
	import { developers, developersTranslations } from './translations';

	// Idioma lido da mesma preferência usada pela home e pelo jogo.
	let language: 'pt' | 'en' = 'pt';

	onMount(() => {
		const savedLanguage = localStorage.getItem('dark-island-language');
		if (savedLanguage === 'pt' || savedLanguage === 'en') language = savedLanguage;
	});

	$: t = developersTranslations[language];
</script>

<!-- Cabeçalho e conteúdo da página de créditos, traduzidos conforme o idioma selecionado. -->
<svelte:head><title>{t.pageTitle}</title></svelte:head>

<main class="developers-page">
	<section class="developers-box">
		<h1>{t.title}</h1>
		<div class="names">
			{#each developers as developer}
				<div class="developer-name">{developer}</div>
			{/each}
		</div>
		<a href="/">{t.back}</a>
	</section>
</main>
