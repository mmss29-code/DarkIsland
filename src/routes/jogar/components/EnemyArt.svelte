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
	{#if enemyVisual === 'rat'}
		<path
			class="enemy-feature"
			d="M62 145Q24 148 34 180Q42 198 61 184Q42 184 45 172Q47 161 67 162Z"
		/>
	{:else if enemyVisual === 'crab'}
		<path
			class="enemy-feature"
			d="m51 98-22-20-10 8 15 23-19 18 10 8 24-16Zm78 0 22-20 10 8-15 23 19 18-10 8-24-16Z"
		/>
	{:else if enemyVisual === 'bat'}
		<path
			class="enemy-feature"
			d="M65 91 15 55 31 99 10 118 48 126 60 151 77 126Zm50 0 50-36-16 44 21 19-38 8-12 25-17-25Z"
		/>
	{:else if enemyVisual === 'raider'}
		<path class="enemy-claw" d="m132 92 25 10-7 12-10-4-7 22-10-4 8-25-10-4Z" />
	{:else if enemyVisual === 'guardian'}
		<path class="enemy-accent" d="M25 108 49 94l22 10-5 43-26 8-18-22Z" />
	{:else if enemyVisual === 'wolf'}
		<path class="enemy-feature" d="M57 154Q22 157 27 188Q38 199 58 180Q37 184 40 170Z" />
	{:else if enemyVisual === 'spider'}
		<path
			class="enemy-body"
			d="m51 90-35-23-4 8 31 30-34 2 3 10 39 1Zm77 0 35-23 4 8-31 30 34 2-3 10-39 1ZM52 121l-37 14 2 9 40-7Zm76 0 37 14-2 9-40-7Z"
		/>
	{:else if enemyVisual === 'spirit'}
		<path
			class="enemy-feature"
			d="M44 76Q19 89 39 106Q11 127 40 139Q18 158 48 170L61 148 53 127 63 105Z"
			opacity=".75"
		/>
	{:else if enemyVisual === 'owl'}
		<path
			class="enemy-feature"
			d="M64 83 21 75 37 108 23 132 59 137 75 116Zm52 0 43-8-16 33 14 24-36-5-16-21Z"
		/>
	{:else if enemyVisual === 'root-master'}
		<path
			class="enemy-feature"
			d="M56 133Q23 121 31 98Q9 88 23 67Q35 88 48 87Q42 60 59 45Q56 74 75 82Z"
		/>
	{:else if enemyVisual === 'fish'}
		<path
			class="enemy-feature"
			d="M64 145 28 160 45 175 22 190 64 185 80 165Zm53-48 21-26 8 29 22 13-27 4-17 20Z"
		/>
	{:else if enemyVisual === 'miner'}
		<path class="enemy-claw" d="m139 55 8-5 24 61-8 4Zm-13-3 20 2-3 9-19-2Z" />
	{:else if enemyVisual === 'golem'}
		<path class="enemy-feature" d="m51 87-24-30 27 9 11-34 20 30Zm53-25 16-36 13 35 25-12-20 41Z" />
	{:else if enemyVisual === 'siren'}
		<path
			class="enemy-feature"
			d="M58 123Q26 135 35 164Q18 183 48 193Q71 178 65 154L83 139Zm56 0q32 12 23 41 17 19-13 29-23-15-17-39l-18-15Z"
		/>
	{:else if enemyVisual === 'water-master'}
		<path
			class="enemy-feature"
			d="M34 157Q50 141 66 157T98 157T130 157T162 157L154 177Q138 162 122 177T90 177T58 177T26 177Z"
		/>
	{:else if enemyVisual === 'sentinel'}
		<path class="enemy-accent" d="m20 96 29-13 23 17-5 54-28 10-21-26Z" />
	{:else if enemyVisual === 'knight'}
		<path class="enemy-claw" d="m140 100 8-5 24 49-9 5Zm-8-9 21 2-1 8-21-2Z" />
	{:else if enemyVisual === 'chimera'}
		<path
			class="enemy-feature"
			d="M65 86 13 60 30 96 11 117 45 123 62 146Zm50 0 52-26-17 36 19 21-34 6-17 23ZM110 164q34-4 39 21l-9 6q-8-14-31-12Z"
		/>
	{:else if enemyVisual === 'cultist'}
		<path class="enemy-claw" d="M151 64h7v91h-7z" />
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
	{#if enemyVisual === 'rat'}
		<path class="enemy-head" d="m68 49-15-28 25 15 13-20 8 30Zm42-4 21-23-7 35-16 8Z" />
		<path class="enemy-claw" d="m73 77 10 4 8-3 9 3 9-5-7 13-13 4-13-5Z" />
	{:else if enemyVisual === 'crab'}
		<path
			class="enemy-feature"
			d="m71 42-7-21 13 8 13-15 13 15 14-7-8 22Zm-10 20-12-11 13-1Zm58 0 12-11-13-1Z"
		/>
	{:else if enemyVisual === 'bat'}
		<path class="enemy-feature" d="m67 51-12-25 22 17 13-24 8 29 22-17-11 29Z" />
	{:else if enemyVisual === 'raider'}
		<path class="enemy-accent" d="m58 49 9-18 27-8 31 13-3 11-29-7-26 12Z" />
	{:else if enemyVisual === 'guardian'}
		<path class="enemy-claw" d="m64 48 8-23 18 14 17-16 9 27-17-5-12 9-15-7Z" />
	{:else if enemyVisual === 'wolf'}
		<path class="enemy-head" d="m68 50-20-27 27 13 15-21 8 29Zm42-3 22-24-8 35-16 8Z" />
		<path class="enemy-claw" d="m72 76 18 8 18-8-7 15-12 5-12-5Z" />
	{:else if enemyVisual === 'spider'}
		<path class="enemy-feature" d="m70 57 1-13 8 12Zm12-4 7-16 5 17Zm16 1 11-13 1 16Z" />
	{:else if enemyVisual === 'spirit'}
		<path
			class="enemy-feature"
			d="M90 17 97 34 114 28 104 44 119 54 100 53 91 70 84 53 65 56 80 43 70 28 87 34Z"
		/>
	{:else if enemyVisual === 'owl'}
		<path class="enemy-feature" d="m65 49 4-24 17 14 5-23 13 24 19-13-5 27-24 10Z" />
		<path class="enemy-claw" d="m82 70 9 7 9-7-9 19Z" />
	{:else if enemyVisual === 'root-master'}
		<path
			class="enemy-feature"
			d="M64 54Q46 36 56 17Q72 31 80 36Q79 13 93 9Q101 29 99 39Q117 25 132 20Q130 44 113 56Z"
		/>
	{:else if enemyVisual === 'fish'}
		<path class="enemy-feature" d="m65 46 10-27 15 21 16-19 8 29-23 9Z" />
		<path d="m64 68 8 5m-8 4 8 5" fill="none" stroke="#b5c5b8" stroke-width="3" />
	{:else if enemyVisual === 'miner'}
		<path class="enemy-claw" d="m58 49 5-20 26-9 29 9 7 22-18-7-14 8-16-6Z" />
		<path d="M83 31h15" stroke="#ffe78a" stroke-width="4" />
	{:else if enemyVisual === 'golem'}
		<path class="enemy-feature" d="m65 47 14-29 12 20 15-31 13 38-25 16Z" />
	{:else if enemyVisual === 'siren'}
		<path
			class="enemy-feature"
			d="M62 54Q57 26 74 12Q73 35 91 37Q106 24 120 13Q121 42 110 57L91 67Z"
		/>
	{:else if enemyVisual === 'water-master'}
		<path class="enemy-feature" d="m63 50 8-30 19 22 18-23 11 33-27 13Z" />
		<path d="M76 69q15-9 30 0" fill="none" stroke="#b5c5b8" stroke-width="3" />
	{:else if enemyVisual === 'sentinel'}
		<path class="enemy-claw" d="m66 49 8-25 17 15 17-16 10 29-19-7-13 9Z" />
	{:else if enemyVisual === 'knight'}
		<path class="enemy-claw" d="m63 50 8-24 20 13 18-15 10 27-19-5-14 9Z" />
	{:else if enemyVisual === 'chimera'}
		<path class="enemy-feature" d="m65 49 7-26 17 19 13-27 15 30-23 11Z" />
		<path class="enemy-head" d="M56 70 47 61l-7 8 13 15Zm69 0 9-9 7 8-13 15Z" />
	{:else if enemyVisual === 'cultist'}
		<path class="enemy-body" d="m56 70 6-39 28-22 31 24 4 39-17-15-15-9-18 8Z" />
		<path class="enemy-feature" d="m88 23 4-10 4 10-4 10Z" />
	{:else if enemyVisual === 'sovereign'}
		<path class="enemy-feature" d="m62 49 3-27 15 17 11-27 12 27 17-17 1 29-29 12Z" />
	{/if}
	<path d="m70 65 17-8-2 10-15 5Zm26-8 18 8-3 8-15-6Z" fill="#ffe78a" />
	<path d="m82 91 9 5 9-6" fill="none" stroke="#211421" stroke-width="4" stroke-linecap="round" />
	<path d="m72 112 18 12 19-12-5 30-14 8-14-8Z" fill="rgba(12,10,24,.55)" />
</svg>
