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
				<a href={link.href} onclick={closeMenu}>{link.label}</a>
			{/each}

			<a href="#contato" class="nav-contact" onclick={closeMenu}>
				Entre em contato
				<span>↗</span>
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
		font-size: 13px;
		color: var(--color-text-soft);
		transition: color var(--transition-fast);
	}

	nav a:hover {
		color: var(--color-primary-dark);
	}

	nav .nav-contact {
		padding: 12px 20px;
		border: 1px solid var(--color-primary);
		border-radius: 3px;
		color: var(--color-primary-dark);
	}

	.nav-contact span {
		margin-left: 8px;
	}

	.nav-contact:hover {
		background: var(--color-primary);
		color: white;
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

	@media (prefers-reduced-motion: reduce) {
		.navbar *,
		.navbar *::before,
		.navbar *::after {
			transition: none !important;
		}
	}
</style>
