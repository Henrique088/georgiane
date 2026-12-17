<script lang="ts">
	import Butterfly from '#lib/components/ui/Butterfly.svelte';
	import Brand from '#lib/components/ui/Brand.svelte';
	let menuOpen = $state(false);

	const links = [
		{ label: 'Início', href: '#inicio' },
		{ label: 'Sobre mim', href: '#sobre' },
		{ label: 'Abordagem', href: '#abordagem' },
		{ label: 'Atendimentos', href: '#atendimentos' }
	];

	function closeMenu() {
		menuOpen = false;
	}
</script>

<header class="navbar">
	<div class="navbar-container">
		<Brand onNavigate={closeMenu} />
		<nav id="primary-navigation" class:open={menuOpen} aria-label="Navegação principal">
			{#each links as link}
				<a href={link.href} onclick={closeMenu}>
					<span>{link.label}</span>
					<span class="nav-flower" aria-hidden="true">
						<span class="flower-symbol">✿</span>
						<span class="petal petal-one"></span>
						<span class="petal petal-two"></span>
						<span class="petal petal-three"></span>
						<span class="petal petal-four"></span>
					</span>
				</a>
			{/each}

			<a href="#contato" class="nav-contact" onclick={closeMenu}>
				<span>Entre em contato</span>
				<span class="button-arrow">↗</span>
				<span class="nav-flower" aria-hidden="true">
					<span class="flower-symbol">✿</span>
					<span class="petal petal-one"></span>
					<span class="petal petal-two"></span>
					<span class="petal petal-three"></span>
					<span class="petal petal-four"></span>
				</span>
			</a>
		</nav>

		<button
			class="menu-toggle"
			class:active={menuOpen}
			aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
			aria-expanded={menuOpen}
			aria-controls="primary-navigation"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span></span>
			<span></span>
		</button>
	</div>
</header>

<style>
	.navbar {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		z-index: 100;
		padding: 20px 0;
		border-bottom: 1px solid rgba(135, 153, 130, 0.12);
		background: rgba(248, 246, 241, 0.78);
		backdrop-filter: blur(14px);
	}

	.navbar-container {
		width: min(var(--container-width), calc(100% - 64px));
		margin: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 30px;
	}

	nav {
		display: flex;
		align-items: center;
		gap: 34px;
	}

	nav a {
		position: relative;
		display: inline-flex;
		align-items: center;
		font-size: 13px;
		color: var(--color-text-soft);
		transition:
			color var(--transition-fast),
			transform var(--transition-normal);
	}

	nav a:hover {
		color: var(--color-primary-dark);
		transform: translateY(-2px);
	}

	/* Flor decorativa */

	.nav-flower {
		position: absolute;
		top: -13px;
		right: -12px;
		width: 20px;
		height: 20px;
		display: grid;
		place-items: center;
		color: var(--color-secondary);
		opacity: 0;
		transform: scale(0.2) rotate(-45deg);
		transition:
			opacity 300ms ease,
			transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
		pointer-events: none;
	}

	.flower-symbol {
		position: relative;
		z-index: 1;
		font-size: 15px;
		line-height: 1;
	}

	nav a:hover .nav-flower {
		opacity: 1;
		transform: scale(1) rotate(15deg);
	}

	/* Pétalas */

	.petal {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 5px;
		height: 8px;
		border-radius: 80% 20% 80% 20%;
		background: var(--color-secondary);
		opacity: 0;
		transform: translate(-50%, -50%) scale(0.3);
	}

	nav a:hover .petal {
		animation: petal-flight 900ms ease-out forwards;
	}

	.petal-one {
		--petal-x: -13px;
		--petal-y: -13px;
		--petal-rotation: -35deg;
		animation-delay: 0ms;
	}

	.petal-two {
		--petal-x: 13px;
		--petal-y: -11px;
		--petal-rotation: 55deg;
		animation-delay: 100ms;
	}

	.petal-three {
		--petal-x: 14px;
		--petal-y: 12px;
		--petal-rotation: 110deg;
		animation-delay: 180ms;
	}

	.petal-four {
		--petal-x: -12px;
		--petal-y: 13px;
		--petal-rotation: -80deg;
		animation-delay: 260ms;
	}

	@keyframes petal-flight {
		0% {
			opacity: 0;
			transform: translate(-50%, -50%) scale(0.3) rotate(0deg);
		}

		20% {
			opacity: 0.9;
		}

		70% {
			opacity: 0.65;
		}

		100% {
			opacity: 0;
			transform: translate(var(--petal-x), var(--petal-y)) rotate(var(--petal-rotation)) scale(0.8);
		}
	}

	nav .nav-contact {
		position: relative;
		padding: 12px 20px;
		border: 1px solid var(--color-primary);
		border-radius: 3px;
		color: var(--color-primary-dark);
	}

	.nav-contact span {
		margin-left: 8px;
	}

	nav .nav-contact:hover {
		background: var(--color-primary);
		color: white;
	}

	nav .nav-contact .nav-flower {
		color: var(--color-secondary);
	}

	.menu-toggle {
		display: none;
		background: transparent;
		width: 30px;
		height: 30px;
		flex-direction: column;
		justify-content: center;
		gap: 6px;
	}

	.menu-toggle span {
		width: 24px;
		height: 1.5px;
		background: var(--color-text);
		transition: var(--transition-normal);
	}

	@media (max-width: 850px) {
		.navbar-container {
			width: calc(100% - 40px);
		}

		.menu-toggle {
			display: flex;
			z-index: 102;
		}

		nav {
			position: absolute;
			top: 100%;
			left: 0;
			width: 100%;
			padding: 30px 24px;
			background: var(--color-surface);
			flex-direction: column;
			align-items: stretch;
			gap: 22px;
			opacity: 0;
			visibility: hidden;
			transform: translateY(-10px);
			transition: var(--transition-normal);
			border-bottom: 1px solid var(--color-border);
		}

		nav.open {
			opacity: 1;
			visibility: visible;
			transform: translateY(0);
		}

		nav a {
			font-size: 15px;
		}

		nav .nav-contact {
			text-align: center;
		}

		.menu-toggle.active span:first-child {
			transform: translateY(3.75px) rotate(45deg);
		}

		.menu-toggle.active span:last-child {
			transform: translateY(-3.75px) rotate(-45deg);
		}
	}

	@media (hover: none) {
		.nav-flower,
		.petal {
			display: none;
		}

		nav a:hover {
			transform: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.navbar *,
		.navbar *::before,
		.navbar *::after {
			transition: none !important;
			animation: none !important;
		}
	}
</style>
