<script lang="ts">
	export let enemyVisual: string;
</script>

<svg class="character-art" viewBox="0 0 180 220" aria-hidden="true" focusable="false">
	<ellipse cx="90" cy="210" rx="47" ry="8" fill="rgba(0,0,0,.5)" />
	<path
		class="enemy-aura"
		d="M90 13 101 34 124 22 123 47 151 47 137 67 160 81 137 95 153 116 127 119 134 147 111 135 91 158 76 135 49 150 55 121 28 116 46 95 23 78 49 65 39 40 66 48 74 23Z"
		opacity=".18"
	/>
	{#if enemyVisual === 'guardian'}
		<path class="enemy-accent" d="M25 108 49 94l22 10-5 43-26 8-18-22Z" />
	{:else if enemyVisual === 'root-master'}
		<path
			class="enemy-feature"
			d="M56 133Q23 121 31 98Q9 88 23 67Q35 88 48 87Q42 60 59 45Q56 74 75 82Z"
		/>
	{:else if enemyVisual === 'water-master'}
		<path
			class="enemy-feature"
			d="M34 157Q50 141 66 157T98 157T130 157T162 157L154 177Q138 162 122 177T90 177T58 177T26 177Z"
		/>
	{:else if enemyVisual === 'sovereign'}
		<path
			class="enemy-feature"
			d="M62 73 37 103 47 177 73 196 89 161 108 196 134 177 143 103 118 73 90 96Z"
			opacity=".75"
		/>
	{/if}
	<path
		class="enemy-body"
		d="M65 70 47 82 32 148 52 157 64 126 57 190Q90 207 123 190L116 126 132 158 151 146 132 82 111 69Z"
		stroke="#171421"
		stroke-width="4"
	/>
	<path
		class="enemy-accent"
		d="m68 83 22-12 22 12 11 57-31 16-34-16Z"
		stroke="#171421"
		stroke-width="3"
	/>
	<path
		class="enemy-body"
		d="m55 90-18 17-10 31 12 11 21-27Zm70 0 18 18 9 29-12 10-20-27Z"
		stroke="#171421"
		stroke-width="4"
	/>
	<path
		class="enemy-claw"
		d="m37 142-13 9 5 7 8-4 1 11 7 1 3-14Zm97 1 13 9-5 7-8-4-1 11-7 1-3-14Z"
	/>
	<path
		class="enemy-body"
		d="m62 181-5 18 25 3 8-19Zm48 0 6 19 24-2-8-18Z"
		stroke="#171421"
		stroke-width="3"
	/>
	<path
		class="enemy-head"
		d="m62 66 5-25 23-16 24 15 6 27-12 25-35-1Z"
		stroke="#171421"
		stroke-width="4"
	/>
	{#if enemyVisual === 'guardian'}
		<path class="enemy-claw" d="m64 48 8-23 18 14 17-16 9 27-17-5-12 9-15-7Z" />
	{:else if enemyVisual === 'root-master'}
		<path
			class="enemy-feature"
			d="M64 54Q46 36 56 17Q72 31 80 36Q79 13 93 9Q101 29 99 39Q117 25 132 20Q130 44 113 56Z"
		/>
	{:else if enemyVisual === 'water-master'}
		<path class="enemy-feature" d="m63 50 8-30 19 22 18-23 11 33-27 13Z" />
		<path d="M76 69q15-9 30 0" fill="none" stroke="#b5c5b8" stroke-width="3" />
	{:else if enemyVisual === 'sovereign'}
		<path class="enemy-feature" d="m62 49 3-27 15 17 11-27 12 27 17-17 1 29-29 12Z" />
	{/if}
	<path d="m70 65 17-8-2 10-15 5Zm26-8 18 8-3 8-15-6Z" fill="#ffe78a" />
	<path d="m82 91 9 5 9-6" fill="none" stroke="#211421" stroke-width="4" stroke-linecap="round" />
	<path d="m72 112 18 12 19-12-5 30-14 8-14-8Z" fill="rgba(12,10,24,.55)" />
</svg>
