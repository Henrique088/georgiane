<script lang="ts">
	import Butterfly from '#lib/components/ui/Butterfly.svelte';
</script>

<div class="section-ornament" aria-hidden="true">
	<svg class="ornament-line" viewBox="0 0 220 44" fill="none">
		<path
			d="M0 22 C45 22 55 8 110 22 C165 36 175 22 220 22"
			stroke="currentColor"
			stroke-width="1"
			stroke-dasharray="3 5"
		/>
		<circle cx="8" cy="22" r="2" fill="currentColor" />
		<circle cx="212" cy="22" r="2" fill="currentColor" />
	</svg>

	<div class="ornament-butterfly">
		<Butterfly />
	</div>
</div>

<style>
	.section-ornament {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 76px;
		color: var(--color-accent);
		background: linear-gradient(to bottom, var(--color-surface) 0%, var(--color-background) 100%);
		pointer-events: none;
		overflow: hidden;
	}

	.ornament-line {
		width: 190px;
		height: 44px;
	}

	.ornament-butterfly {
		position: absolute;
		display: grid;
		place-items: center;
		width: 38px;
		height: 38px;
		background: color-mix(in srgb, var(--color-surface) 50%, var(--color-background));
		border-radius: 50%;
	}

	.ornament-butterfly :global(svg) {
		width: 28px;
		height: 28px;
	}

	@media (max-width: 600px) {
		.section-ornament {
			height: 60px;
		}

		.ornament-line {
			width: 155px;
		}
	}
</style>
