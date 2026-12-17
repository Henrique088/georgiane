
<script lang="ts">
	import { onMount } from 'svelte';
	import Butterfly from '#lib/components/ui/Butterfly.svelte';

	let visible = $state(false);

	onMount(() => {
		const handleScroll = () => {
			visible = window.scrollY > 450;
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});

	function scrollToTop() {
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;

		window.scrollTo({
			top: 0,
			behavior: reducedMotion ? 'instant' : 'smooth'
		});
	}
</script>

<button
	class="scroll-top"
	class:visible
	onclick={scrollToTop}
	aria-label="Voltar ao início da página"
	aria-hidden={!visible}
	tabindex={visible ? 0 : -1}
>
	<span class="arrow">↑</span>
	<span class="butterfly">
		<Butterfly size={19} />
	</span>
</button>

<style>
	.scroll-top {
		position: fixed;
		right: 32px;
		bottom: 40px;
		z-index: 50;
		display: grid;
		place-items: center;
		width: 54px;
		height: 54px;
		border: 1px solid rgb(255 255 255 / 25%);
		border-radius: 50%;
		background: var(--color-primary-dark);
		color: var(--color-white);
		cursor: pointer;
		opacity: 0;
		visibility: hidden;
		transform: translateY(15px);
		transition:
			opacity 350ms ease,
			visibility 350ms ease,
			transform 350ms cubic-bezier(0.22, 1, 0.36, 1),
			background var(--transition-fast),
			box-shadow var(--transition-fast);
		box-shadow: 0 5px 18px rgb(0 0 0 / 12%);
	}

	.scroll-top.visible {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
	}

	.scroll-top:hover {
		background: var(--color-primary);
		box-shadow: 0 8px 22px rgb(0 0 0 / 18%);
		transform: translateY(-4px);
	}

	.arrow {
		font-family: var(--font-body);
		font-size: 25px;
		font-weight: 300;
		line-height: 1;
		transition: transform 300ms ease;
	}

	.scroll-top:hover .arrow {
		transform: translateY(-3px);
	}

	.butterfly {
		position: absolute;
		top: -12px;
		right: -5px;
		display: grid;
		place-items: center;
		color: var(--color-secondary);
		transform: rotate(15deg);
		transition: transform 350ms ease;
	}

	.scroll-top:hover .butterfly {
		transform: rotate(-15deg) translateY(-3px);
	}

	@media (max-width: 600px) {
		.scroll-top {
			right: 18px;
			bottom: 20px;
			width: 48px;
			height: 48px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.scroll-top,
		.scroll-top *,
		.scroll-top::before,
		.scroll-top::after {
			transition: none !important;
		}
	}
</style>
