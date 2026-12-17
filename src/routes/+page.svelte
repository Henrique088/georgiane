<script lang="ts">
	import Navbar from '#lib/components/layout/Navbar.svelte';
	import Hero from '#lib/components/sections/Hero.svelte';
	import About from '#lib/components/sections/About.svelte';
	import Approach from '#lib/components/sections/Approach.svelte';
	import Services from '#lib/components/sections/Services.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
    import FAQ from '#lib/components/sections/FAQ.svelte';
    import SectionOrnament from '#lib/components/ui/SectionOrnament.svelte';
</script>


<svelte:head>
	<title>Georgiane Ribeiro | Psicanálise Integrativa em Sete Lagoas</title>

	<meta
		name="description"
		content="Conheça o trabalho de Georgiane Ribeiro, profissional de Psicanálise Integrativa. Atendimentos presenciais em Sete Lagoas/MG e online pelo Google Meet."
	/>
	<meta name="author" content="Georgiane Ribeiro" />
	<meta name="robots" content="index, follow" />
	<meta name="theme-color" content="#F8F6F1" />

	<link rel="canonical" href="https://georgiane.vercel.app/" />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="pt_BR" />
	<meta property="og:site_name" content="Georgiane Ribeiro" />
	<meta
		property="og:url"
		content="https://georgiane.vercel.app/"
	/>
	<meta
		property="og:title"
		content="Georgiane Ribeiro | Psicanálise Integrativa"
	/>
	<meta
		property="og:description"
		content="Um espaço de acolhimento, autoconhecimento e transformação. Atendimento presencial em Sete Lagoas/MG e online."
	/>
	<meta
		property="og:image"
		content="https://georgiane.vercel.app/images/og/og-georgiane-ribeiro.png"
	/>
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Georgiane Ribeiro — Psicanálise Integrativa"
	/>

	<!-- Twitter / X -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta
		name="twitter:title"
		content="Georgiane Ribeiro | Psicanálise Integrativa"
	/>
	<meta
		name="twitter:description"
		content="Acolhimento, autoconhecimento e transformação."
	/>
	<meta
		name="twitter:image"
		content="https://georgiane.vercel.app/images/og/og-georgiane-ribeiro.png"
	/>
</svelte:head>


<Navbar />
<main id="conteudo">
	<Hero />
	<About />
    <SectionOrnament />
	<Approach />
	<Services />
    <FAQ />
	<Contact />
	<Footer />
</main>
