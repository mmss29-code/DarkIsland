<script lang="ts">
	export let playerAttackFx: boolean;
</script>

<svg class="character-art" viewBox="0 0 180 220" aria-hidden="true" focusable="false">
	<ellipse cx="90" cy="210" rx="43" ry="7" fill="rgba(0,0,0,.45)" />
	<path
		class="hero-cape"
		d="M70 76 48 93 38 181Q58 197 82 184L95 123 119 189Q142 191 151 177L127 94 108 75Z"
		fill="#26243e"
		stroke="#958bb9"
		stroke-width="3"
	/>
	<path
		class="hero-legs"
		d="m75 151-5 41-15 9-1 7h34l8-47 10 43h34l-2-8-15-7-10-42Z"
		fill="#343047"
		stroke="#171624"
		stroke-width="3"
	/>
	<path
		d="m55 198 30 1 4 9H54Zm56 0 28-2 7 11h-35Z"
		fill="#171521"
		stroke="#b48b58"
		stroke-width="2"
	/>
	<path
		class="hero-torso"
		d="m67 83 23-10 26 10 9 66-34 12-37-13Z"
		fill="#765238"
		stroke="#d0a76e"
		stroke-width="3"
	/>
	<path
		class="hero-armor"
		d="m73 92 17-11 20 10 8 51-27 9-27-10Z"
		fill="#38465a"
		stroke="#9eacc1"
		stroke-width="2"
	/>
	<path
		class="hero-left-arm"
		d="m65 91-16 9-10 37 10 7 21-31Z"
		fill="#4a3b36"
		stroke="#c49b66"
		stroke-width="3"
	/>
	<path
		class="hero-left-hand"
		d="m48 137-5 14 9 5 10-12Z"
		fill="#c69a68"
		stroke="#60452f"
		stroke-width="2"
	/>
	<g class="hero-head">
		<path
			d="m62 78 7-28q21-20 43 0l8 29-17-8-14 8-14-7Z"
			fill="#29263e"
			stroke="#aaa0ca"
			stroke-width="3"
		/>
		<path
			d="M73 57q17-13 34 0l-2 23q-15 14-29 0Z"
			fill="#c89570"
			stroke="#744d3e"
			stroke-width="2"
		/>
		<path d="m73 62 12-5 2 4-11 4Zm18-1 12-4 2 4-12 5Z" fill="#1b1a29" />
		<path
			d="m65 50 7-20 20-10 22 11 8 22-18-9-13 6-14-5Z"
			fill="#201e34"
			stroke="#aaa0ca"
			stroke-width="3"
		/>
	</g>
	<g class="hero-sword-arm" class:weapon-swing={playerAttackFx}>
		<path
			class="hero-right-arm"
			d="m121 92 13 9 8 27-9 10-17-25Z"
			fill="#4a3b36"
			stroke="#c49b66"
			stroke-width="3"
		/>
		<path d="m128 121 12 10 7-5-5-13Z" fill="#c69a68" stroke="#60452f" stroke-width="2" />
		<path d="m117 119 34-48 7 5-27 53Z" fill="#d9e3ed" stroke="#66758c" stroke-width="3" />
		<path d="m147 70 9-13 5 17-10 8Z" fill="#f3e7c7" stroke="#876d4f" stroke-width="2" />
		<path
			d="m128 121-9-7m16-2-9-7"
			fill="none"
			stroke="#b58a54"
			stroke-width="4"
			stroke-linecap="round"
		/>
	</g>
	<path d="m79 143 13 8 14-8" fill="none" stroke="#e4c384" stroke-width="3" />
	<path d="M88 128h8v8h-8z" fill="#e4c384" stroke="#6b513c" stroke-width="2" />
</svg>
