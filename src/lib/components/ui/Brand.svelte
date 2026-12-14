
<script lang="ts">
	import Butterfly from '#lib/components/ui/Butterfly.svelte';

	type Props = {
		variant?: 'light' | 'dark';
		size?: number;
		onNavigate?: () => void;
	};

	let {
		variant = 'light',
		size = 34,
		onNavigate
	}: Props = $props();
</script>

<a
	href="#inicio"
	class="brand"
	class:brand-dark={variant === 'dark'}
	onclick={onNavigate}
	aria-label="Georgiane Ribeiro — início"
>
	<Butterfly {size} />

	<span class="brand-text">
		<span class="brand-name">Georgiane Ribeiro</span>
		<span class="brand-subtitle">Psicanálise Integrativa</span>
	</span>
</a>

<style>
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		color: #51483F;
		text-decoration: none;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.brand-name {
		font-family: var(--font-heading);
		font-size: 19px;
		font-weight: 500;
		line-height: 1.2;
		white-space: nowrap;
	}

	.brand-subtitle {
		margin-top: 4px;
		color: var(--color-primary-dark);
		font-family: var(--font-body);
		font-size: 8px;
		font-weight: 500;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		white-space: nowrap;
	}

	.brand-dark {
		color: #F8F6F1;
	}

	.brand-dark .brand-subtitle {
		color: #C7A49A;
	}

	@media (max-width: 400px) {
		.brand-name {
			font-size: 17px;
		}

		.brand-subtitle {
			font-size: 7px;
		}
	}
</style>
