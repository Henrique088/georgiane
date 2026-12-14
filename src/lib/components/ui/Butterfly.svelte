
<script lang="ts">
	type Props = {
		size?: number;
	};

	let { size = 64 }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 120 100"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
	class="butterfly"
	aria-hidden="true"
>
	<g class="left-wing">
		<path
			d="M58 47 C43 20 20 8 9 20 C-2 34 18 54 54 57 C39 61 30 79 39 85 C48 91 57 72 60 54 Z"
			fill="#C7A49A"
			fill-opacity=".75"
		/>
		<path
			d="M52 48 C35 29 19 22 13 25 C8 35 27 49 52 53"
			stroke="#A98277"
			stroke-opacity=".65"
			stroke-width="1"
		/>
	</g>

	<g class="right-wing">
		<path
			d="M62 47 C77 20 100 8 111 20 C122 34 102 54 66 57 C81 61 90 79 81 85 C72 91 63 72 60 54 Z"
			fill="#879982"
			fill-opacity=".8"
		/>
		<path
			d="M68 48 C85 29 101 22 107 25 C112 35 93 49 68 53"
			stroke="#657761"
			stroke-opacity=".65"
			stroke-width="1"
		/>
	</g>

	<path
		d="M60 39 C55 53 57 69 60 76 C63 69 65 53 60 39Z"
		fill="#51483F"
	/>

	<path
		d="M58 40 C53 28 48 26 44 25 M62 40 C67 28 72 26 76 25"
		stroke="#51483F"
		stroke-width="1.5"
		stroke-linecap="round"
	/>
</svg>

<style>
	.butterfly {
		overflow: visible;
	}

	.left-wing {
		transform-origin: 60px 49px;
		animation: flap-left 2.8s ease-in-out infinite;
	}

	.right-wing {
		transform-origin: 60px 49px;
		animation: flap-right 2.8s ease-in-out infinite;
	}

	@keyframes flap-left {
		0%, 100% { transform: scaleX(1) rotate(0deg); }
		50% { transform: scaleX(.65) rotate(-5deg); }
	}

	@keyframes flap-right {
		0%, 100% { transform: scaleX(1) rotate(0deg); }
		50% { transform: scaleX(.65) rotate(5deg); }
	}

	@media (prefers-reduced-motion: reduce) {
		.left-wing,
		.right-wing {
			animation: none;
		}
	}
</style>
