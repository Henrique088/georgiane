<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import CursorButterfly from '#lib/components/ui/CursorButterfly.svelte';
	import type { LayoutProps } from './$types';
	import '../lib/styles/global.css';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip-link" href="#conteudo">
	Pular para o conteúdo
</a>

{@render children()}
<CursorButterfly />
