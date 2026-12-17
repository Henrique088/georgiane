<script lang="ts">
	const grasses = [
		{ height: 75, left: '2%', rotation: -8, delay: '-1.2s', duration: '4.8s' },
		{ height: 105, left: '6%', rotation: 7, delay: '-2.5s', duration: '5.5s' },
		{ height: 65, left: '10%', rotation: -5, delay: '-0.5s', duration: '4.2s' },
		{ height: 95, left: '14%', rotation: 9, delay: '-3s', duration: '5.2s' },
		{ height: 72, left: '19%', rotation: -7, delay: '-1.8s', duration: '4.6s' },
		{ height: 115, left: '23%', rotation: 6, delay: '-2.2s', duration: '5.8s' },
		{ height: 80, left: '28%', rotation: -9, delay: '-0.8s', duration: '4.9s' },
		{ height: 100, left: '32%', rotation: 8, delay: '-3.5s', duration: '5.4s' },
		{ height: 68, left: '37%', rotation: -6, delay: '-1.5s', duration: '4.5s' },
		{ height: 110, left: '41%', rotation: 7, delay: '-2.8s', duration: '5.6s' },
		{ height: 78, left: '46%', rotation: -8, delay: '-0.3s', duration: '4.7s' },
		{ height: 98, left: '50%', rotation: 6, delay: '-2s', duration: '5.1s' },
		{ height: 73, left: '55%', rotation: -7, delay: '-1.4s', duration: '4.4s' },
		{ height: 108, left: '59%', rotation: 8, delay: '-2.7s', duration: '5.7s' },
		{ height: 82, left: '64%', rotation: -5, delay: '-0.9s', duration: '4.9s' },
		{ height: 96, left: '68%', rotation: 7, delay: '-3.2s', duration: '5.3s' },
		{ height: 70, left: '73%', rotation: -8, delay: '-1.7s', duration: '4.6s' },
		{ height: 112, left: '77%', rotation: 6, delay: '-2.3s', duration: '5.5s' },
		{ height: 85, left: '82%', rotation: -6, delay: '-0.6s', duration: '4.8s' },
		{ height: 102, left: '86%', rotation: 9, delay: '-3.1s', duration: '5.2s' },
		{ height: 76, left: '91%', rotation: -7, delay: '-1.1s', duration: '4.5s' },
		{ height: 100, left: '96%', rotation: 6, delay: '-2.6s', duration: '5.6s' }
	];

	const particles = Array.from({ length: 100 }, (_, i) => ({
		left: `${(i * 37 + 13) % 100}%`,
		size: 2 + (i % 3),
		delay: `${-(i % 8) * 0.8}s`,
		duration: `${5 + (i % 5) * 1.2}s`,
		drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7)}px`
	}));
</script>

<div class="footer-grass" aria-hidden="true">
	{#each particles as particle, i}
		<span
			class="particle"
			style:--left={particle.left}
			style:--size="{particle.size}px"
			style:--delay={particle.delay}
			style:--duration={particle.duration}
			style:--drift={particle.drift}
		></span>
	{/each}
	{#each grasses as grass, i}
		<div
			class="grass"
			class:accent={i % 3 === 0}
			style:--height="{grass.height}px"
			style:--left={grass.left}
			style:--rotation="{grass.rotation}deg"
			style:--delay={grass.delay}
			style:--duration={grass.duration}
		>
			<span class="stem"></span>
			<span class="seed"></span>
			<span class="leaf leaf-one"></span>
			<span class="leaf leaf-two"></span>
			<span class="leaf leaf-three"></span>
		</div>
	{/each}
</div>

<style>
	.footer-grass {
		position: absolute;
		inset: auto 0 0;
		height: 125px;
		overflow: hidden;
		pointer-events: none;
	}

	.particle {
		position: absolute;
		bottom: 8px;
		left: var(--left);
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		background: #d9c4a9;
		opacity: 0;
		pointer-events: none;
		animation: particle-float var(--duration) ease-in-out var(--delay) infinite;
	}

	@keyframes particle-float {
		0% {
			opacity: 0;
			transform: translate(0, 0) scale(0.5);
		}

		20% {
			opacity: 0.65;
		}

		70% {
			opacity: 0.4;
		}

		100% {
			opacity: 0;
			transform: translate(var(--drift), -105px) scale(0.8);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.particle {
			animation: none;
			display: none;
		}
	}

	.grass {
		position: absolute;
		bottom: -2px;
		left: var(--left);
		width: 30px;
		height: var(--height);
		transform-origin: bottom center;
		animation: sway var(--duration) ease-in-out var(--delay) infinite alternate;
	}

	.stem {
		position: absolute;
		bottom: 0;
		left: 50%;
		width: 1.5px;
		height: 100%;
		background: #879982;
		border-radius: 100%;
		transform: rotate(var(--rotation));
		transform-origin: bottom center;
	}

	.seed {
		position: absolute;
		top: -3px;
		left: 50%;
		width: 5px;
		height: 15px;
		border-radius: 100%;
		background: #879982;
		transform: translateX(-50%) rotate(18deg);
		opacity: 0.75;
	}

	.leaf {
		position: absolute;
		left: 50%;
		width: 19px;
		height: 7px;
		border-radius: 100% 0 100% 0;
		background: #879982;
		opacity: 0.75;
		transform-origin: 0% 50%;
	}

	.leaf-one {
		bottom: 28%;
		transform: rotate(-35deg);
	}

	.leaf-two {
		bottom: 48%;
		width: 16px;
		height: 6px;
		transform: rotate(35deg) scaleX(-1);
	}

	.leaf-three {
		bottom: 68%;
		width: 13px;
		height: 5px;
		transform: rotate(-30deg);
		opacity: 0.55;
	}

	.grass.accent .stem,
	.grass.accent .seed,
	.grass.accent .leaf {
		background: #c7a49a;
	}

	@keyframes sway {
		from {
			transform: rotate(-4deg);
		}
		to {
			transform: rotate(5deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.grass {
			animation: none;
		}
	}
</style>
