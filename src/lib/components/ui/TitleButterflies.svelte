
<script lang="ts">
	import { onMount } from 'svelte';
	import Butterfly from '#lib/components/ui/Butterfly.svelte';

	let stage: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	const butterflies = [24, 19, 22, 30];

	onMount(() => {
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		);

		if (reducedMotion.matches) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const elements = stage.querySelectorAll<HTMLElement>('.flight-butterfly');

		type Point = {
			x: number;
			y: number;
			time: number;
		};

		type Flyer = {
			x: number;
			y: number;
			vx: number;
			vy: number;
			targetX: number;
			targetY: number;
			nextTargetAt: number;
			nextDepthAt: number;
			lastTrailAt: number;
			maxSpeed: number;
			front: boolean;
			points: Point[];
			element: HTMLElement;
		};

		let width = 0;
		let height = 0;
		let frame = 0;
		let previousTime = 0;

		const trailDuration = 5000;
		const trailInterval = 18;

		const colors = ['#C7A49A', '#879982', '#D9C4A9'];

		const random = (min: number, max: number) =>
			Math.random() * (max - min) + min;

		function resize() {
			const rect = stage.getBoundingClientRect();
			const dpr = window.devicePixelRatio || 1;

			width = rect.width;
			height = rect.height;

			canvas.width = width * dpr;
			canvas.height = height * dpr;

			ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
		}

		function newTarget(flyer: Flyer, time: number) {
			const margin = 25;

			flyer.targetX = random(margin, Math.max(margin, width - margin));
			flyer.targetY = random(margin, Math.max(margin, height - margin));

			flyer.nextTargetAt = time + random(4500, 7000);
		}

		function changeDepth(flyer: Flyer, time: number) {
			flyer.front = !flyer.front;
			flyer.element.style.zIndex = flyer.front ? '2' : '0';

			flyer.nextDepthAt = time + random(3500, 6000);
		}

		const flyers: Flyer[] = Array.from(elements).map((element) => ({
			x: 0,
			y: 0,
			vx: random(-10, 10),
			vy: random(-10, 10),
			targetX: 0,
			targetY: 0,
			nextTargetAt: 0,
			nextDepthAt: random(1500, 3500),
			lastTrailAt: 0,
			maxSpeed: random(55, 75),
			front: false,
			points: [],
			element
		}));

		function drawTrail(flyer: Flyer, color: string, time: number) {
			const points = flyer.points;

			for (let i = 1; i < points.length; i++) {
				const previous = points[i - 1];
				const current = points[i];

				const age = (time - current.time) / trailDuration;
				const alpha = Math.pow(Math.max(0, 1 - age), 1.5);

				if (alpha <= 0) continue;

				ctx!.beginPath();
				ctx!.moveTo(previous.x, previous.y);
				ctx!.lineTo(current.x, current.y);

				ctx!.strokeStyle = color;
				ctx!.globalAlpha = alpha * 0.5;
				ctx!.lineWidth = 1.7 * alpha;
				ctx!.lineCap = 'round';
				ctx!.stroke();
			}
		}

		function animate(time: number) {
			const dt = previousTime
				? Math.min((time - previousTime) / 1000, 0.04)
				: 0;

			previousTime = time;

			ctx!.clearRect(0, 0, width, height);

			flyers.forEach((flyer, index) => {
				const dx = flyer.targetX - flyer.x;
				const dy = flyer.targetY - flyer.y;
				const distance = Math.hypot(dx, dy);

				if (distance < 30 || time > flyer.nextTargetAt) {
					newTarget(flyer, time);
				}

				if (time > flyer.nextDepthAt) {
					changeDepth(flyer, time);
				}

				// Reduz a velocidade ao se aproximar do destino.
				const desiredSpeed = Math.min(
					flyer.maxSpeed,
					distance * 0.9
				);

				const targetAngle = Math.atan2(dy, dx);

				const desiredVx = Math.cos(targetAngle) * desiredSpeed;
				const desiredVy = Math.sin(targetAngle) * desiredSpeed;

				// Ajuste gradual da velocidade e da direção.
				let ax = desiredVx - flyer.vx;
				let ay = desiredVy - flyer.vy;

				const acceleration = 65;
				const accelerationLength = Math.hypot(ax, ay);
				const maxChange = acceleration * dt;

				if (accelerationLength > maxChange && accelerationLength > 0) {
					const factor = maxChange / accelerationLength;
					ax *= factor;
					ay *= factor;
				}

				flyer.vx += ax;
				flyer.vy += ay;

				flyer.x += flyer.vx * dt;
				flyer.y += flyer.vy * dt;

				// Pequena margem de segurança para não sair da área.
				flyer.x = Math.max(8, Math.min(width - 8, flyer.x));
				flyer.y = Math.max(8, Math.min(height - 8, flyer.y));

				// Captura pontos mais frequentes para formar rastros suaves.
				if (time - flyer.lastTrailAt >= trailInterval) {
					flyer.points.push({
						x: flyer.x,
						y: flyer.y,
						time
					});

					flyer.lastTrailAt = time;
				}

				flyer.points = flyer.points.filter(
					(point) => time - point.time < trailDuration
				);

				drawTrail(flyer, colors[index], time);

				const angle =
					Math.atan2(flyer.vy, flyer.vx) * (180 / Math.PI);

				flyer.element.style.transform =
					`translate(${flyer.x}px, ${flyer.y}px) translate(-50%, -50%) rotate(${angle}deg)`;
			});

			ctx!.globalAlpha = 1;
			frame = requestAnimationFrame(animate);
		}

		const observer = new ResizeObserver(() => {
			resize();
		});

		observer.observe(stage);
		resize();

		flyers.forEach((flyer) => {
			flyer.x = random(20, Math.max(20, width - 20));
			flyer.y = random(15, Math.max(15, height - 15));

			newTarget(flyer, 0);
			flyer.element.style.zIndex = '0';
		});

		frame = requestAnimationFrame(animate);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	});
</script>

<div class="title-flight-layer" bind:this={stage} aria-hidden="true">
	<canvas bind:this={canvas}></canvas>

	{#each butterflies as size, i}
		<div class="flight-butterfly">
			<Butterfly size={size} />
		</div>
	{/each}
</div>

<style>
	.title-flight-layer {
		position: absolute;
		inset: -30px -25px;
		pointer-events: none;
		overflow: visible;
	}

	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
	}

	.flight-butterfly {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 0;
		will-change: transform;
		opacity: 0.85;
	}

	@media (prefers-reduced-motion: reduce) {
		.title-flight-layer {
			display: none;
		}
	}
</style>
