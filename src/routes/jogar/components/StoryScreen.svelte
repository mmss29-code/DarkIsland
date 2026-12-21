<script lang="ts">
	import { renderStoryTemplate } from '../data/story';
	import storyTemplate from '../data/story.html?raw';
	import type { Translations } from '../data/translations';

	export let t: Translations;
	export let screen: string;

	$: storyHtml = renderStoryTemplate(storyTemplate, t);
</script>

<section class="story-box">
	{@html storyHtml}
	<div class="story-actions">
		<a class="secondary" href="/">{t.back}</a>
		<button class="primary" on:click={() => (screen = 'map')}>{t.next}</button>
	</div>
</section>
