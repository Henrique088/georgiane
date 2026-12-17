
<script lang="ts">
	import { onMount } from 'svelte';

	type Particle = {
		x: number;
		y: number;
		size: number;
		life: number;
		speedX: number;
		speedY: number;
		color: string;
	};

	let canvas: HTMLCanvasElement;
	let butterflyElement: HTMLDivElement;

	onMount(() => {
		const media = window.matchMedia(
			'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
		);

		if (!media.matches) return;

		const context = canvas.getContext('2d');
		if (!context) return;

		const particles: Particle[] = [];
		const colors = ['#879982', '#C7A49A', '#D9C4A9', '#E6D8BC'];

		let targetX = window.innerWidth / 2;
		let targetY = window.innerHeight / 2;
		let currentX = targetX;
		let currentY = targetY;
		let active = false;
		let animationFrame = 0;
		let lastParticle = 0;

		function resizeCanvas() {
			const ratio = Math.min(window.devicePixelRatio || 1, 2);

			canvas.width = window.innerWidth * ratio;
			canvas.height = window.innerHeight * ratio;

			context!.setTransform(ratio, 0, 0, ratio, 0, 0);
		}

		function createParticle(x: number, y: number) {
			if (particles.length >= 65) {
				particles.shift();
			}

			particles.push({
				x,
				y,
				size: Math.random() * 2.2 + 1,
				life: 1,
				speedX: (Math.random() - 0.5) * 0.7,
				speedY: (Math.random() - 0.5) * 0.7,
				color: colors[Math.floor(Math.random() * colors.length)]
			});
		}

		function handlePointerMove(event: PointerEvent) {
			targetX = event.clientX;
			targetY = event.clientY;
			active = true;

			const now = performance.now();

			if (now - lastParticle > 22) {
				createParticle(targetX, targetY);
				lastParticle = now;
			}

			if (!animationFrame) {
				animationFrame = requestAnimationFrame(animate);
			}
		}

		function handlePointerLeave() {
			active = false;

			if (!animationFrame && particles.length) {
				animationFrame = requestAnimationFrame(animate);
			}
		}

		function animate() {
			context!.clearRect(0, 0, window.innerWidth, window.innerHeight);

			const dx = targetX - currentX;
			const dy = targetY - currentY;

			currentX += dx * 0.13;
			currentY += dy * 0.13;

			if (active) {
				const angle = Math.max(-20, Math.min(20, dx * 0.8));

				butterflyElement.style.left = `${currentX}px`;
				butterflyElement.style.top = `${currentY}px`;
				butterflyElement.style.transform =
					`translate(-50%, -50%) rotate(${angle}deg)`;
				butterflyElement.style.opacity = '1';
			} else {
				butterflyElement.style.opacity = '0';
			}

			for (let i = particles.length - 1; i >= 0; i--) {
				const particle = particles[i];

				particle.x += particle.speedX;
				particle.y += particle.speedY;
				particle.life -= 0.018;

				if (particle.life <= 0) {
					particles.splice(i, 1);
					continue;
				}

				context!.beginPath();
				context!.arc(
					particle.x,
					particle.y,
					particle.size * particle.life,
					0,
					Math.PI * 2
				);
				context!.fillStyle = particle.color;
				context!.globalAlpha = particle.life * 0.7;
				context!.fill();
			}

			context!.globalAlpha = 1;

			if (active || particles.length > 0) {
				animationFrame = requestAnimationFrame(animate);
			} else {
				animationFrame = 0;
			}
		}

		resizeCanvas();

		window.addEventListener('resize', resizeCanvas);
		window.addEventListener('pointermove', handlePointerMove, {
			passive: true
		});
		window.addEventListener('pointerout', (event) => {
			if (!event.relatedTarget) handlePointerLeave();
		});
		window.addEventListener('blur', handlePointerLeave);

		return () => {
			cancelAnimationFrame(animationFrame);
			window.removeEventListener('resize', resizeCanvas);
			window.removeEventListener('pointermove', handlePointerMove);
			window.removeEventListener('blur', handlePointerLeave);
		};
	});
</script>

<svelte:head>
	<meta name="theme-color" content="#F8F6F1" />
</svelte:head>

<canvas bind:this={canvas} class="particle-trail" aria-hidden="true"></canvas>

<div
	bind:this={butterflyElement}
	class="cursor-butterfly"
	aria-hidden="true"
>
	<svg viewBox="0 0 64 64" fill="none">
		<g class="wing wing-left">
			<path
				d="M31 30 C22 8 5 7 5 19 C4 30 16 39 29 35 C18 42 17 53 25 54 C33 54 35 42 32 33 Z"
				fill="#879982"
				opacity="0.88"
			/>
			<path
				d="M25 20 C18 15 12 18 13 25 C15 31 22 32 28 30"
				stroke="#E9E3D9"
				stroke-width="1.2"
				opacity="0.8"
			/>
		</g>

		<g class="wing wing-right">
			<path
				d="M33 30 C42 8 59 7 59 19 C60 30 48 39 35 35 C46 42 47 53 39 54 C31 54 29 42 32 33 Z"
				fill="#C7A49A"
				opacity="0.9"
			/>
			<path
				d="M39 20 C46 15 52 18 51 25 C49 31 42 32 36 30"
				stroke="#F8F6F1"
				stroke-width="1.2"
				opacity="0.8"
			/>
		</g>

		<path
			d="M32 27 C29 35 30 43 32 47 C34 43 35 35 32 27Z"
			fill="#596B55"
		/>
		<path
			d="M31 28 C26 19 22 19 21 18 M33 28 C38 19 42 19 43 18"
			stroke="#596B55"
			stroke-width="1.2"
			stroke-linecap="round"
		/>
	</svg>
</div>

<style>
	.particle-trail {
		position: fixed;
		inset: 0;
		z-index: 9998;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.cursor-butterfly {
		position: fixed;
		top: 50%;
		left: 50%;
		z-index: 9999;
		width: 42px;
		height: 42px;
		pointer-events: none;
		opacity: 0;
		will-change: left, top, transform;
		transition: opacity 300ms ease;
	}

	.cursor-butterfly svg {
		width: 100%;
		height: 100%;
		overflow: visible;
		filter: drop-shadow(0 2px 5px rgb(89 107 85 / 15%));
	}

	.wing {
		transform-box: fill-box;
		transform-origin: center;
		animation: wing-flutter 700ms ease-in-out infinite alternate;
	}

	.wing-right {
		animation-delay: 100ms;
	}

	@keyframes wing-flutter {
		from {
			transform: scaleY(0.88);
		}
		to {
			transform: scaleY(1.08);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cursor-butterfly,
		.particle-trail {
			display: none;
		}
	}
</style>
