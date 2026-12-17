<script lang="ts">
	import Brand from '#lib/components/ui/Brand.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import FooterGrass from '#lib/components/ui/FooterGrass.svelte';

	const currentYear = new Date().getFullYear();

	const links = [
		{ label: 'Início', href: '#inicio' },
		{ label: 'Sobre mim', href: '#sobre' },
		{ label: 'Abordagem', href: '#abordagem' },
		{ label: 'Atendimentos', href: '#atendimentos' },
		{ label: 'Contato', href: '#contato' }
	];
</script>

<footer class="footer" use:reveal>
	<FooterGrass />
	<div class="container">
		<div class="footer-main">
			<div class="footer-brand">
				<Brand variant="dark" size={36} />

				<p>
					Um espaço de acolhimento, autoconhecimento e transformação, respeitando a história e o
					tempo de cada pessoa.
				</p>
			</div>

			<div class="footer-navigation">
				<span class="footer-label">NAVEGAÇÃO</span>

				<nav aria-label="Navegação do rodapé">
					{#each links as link}
						<a href={link.href}>{link.label}</a>
					{/each}
				</nav>
			</div>

			<div class="footer-contact">
				<span class="footer-label">ATENDIMENTOS</span>

				<p>Presencial em Sete Lagoas/MG</p>
				<p>Online via Google Meet</p>

				<a href="#contato" class="footer-contact-link">
					Entre em contato <span>↗</span>
				</a>
			</div>
		</div>

		<div class="footer-bottom">
			<span>© {currentYear} Georgiane Ribeiro. Todos os direitos reservados.</span>
			<span class="footer-signature">Feito com cuidado e propósito <span>♡</span></span>
		</div>
	</div>
</footer>

<style>
	.footer {
		position: relative;
		overflow: hidden;
		padding: 75px 0 25px;
		background: #403f38;
		color: #f8f6f1;
	}

	.footer-main {
		display: grid;
		grid-template-columns: 1.5fr 0.7fr 1fr;
		gap: 70px;
		padding-bottom: 65px;
	}

	.footer-brand {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.footer-brand p {
		max-width: 340px;
		margin-top: 22px;
		color: #d0ccc3;
		font-size: 13px;
		line-height: 1.9;
	}

	.footer-label {
		display: block;
		margin-bottom: 22px;
		color: #c7a49a;
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 2px;
	}

	.footer-navigation nav {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 11px;
	}

	.footer-navigation a,
	.footer-contact p {
		color: #d0ccc3;
		font-size: 13px;
		transition: color var(--transition-fast);
	}

	.footer-navigation a:hover,
	.footer-contact-link:hover {
		color: #c7a49a;
	}

	.footer-contact p + p {
		margin-top: 8px;
	}

	.footer-contact-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-top: 22px;
		color: #f8f6f1;
		font-size: 13px;
		font-weight: 600;
		transition: color var(--transition-fast);
	}

	.footer-contact-link span {
		font-size: 17px;
	}

	.footer-bottom {
		display: flex;
		justify-content: space-between;
		gap: 20px;
		padding-top: 22px;
		border-top: 1px solid rgb(255 255 255 / 13%);
		color: #b8b3a9;
		font-size: 11px;
	}

	.footer-signature span {
		color: #c7a49a;
	}

	@media (max-width: 800px) {
		.footer-main {
			grid-template-columns: 1fr 1fr;
			gap: 45px;
		}

		.footer-brand {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 550px) {
		.footer {
			padding-top: 55px;
		}

		.footer-main {
			grid-template-columns: 1fr;
			gap: 38px;
			padding-bottom: 45px;
		}

		.footer-brand {
			grid-column: auto;
		}

		.footer-bottom {
			flex-direction: column;
			gap: 10px;
			font-size: 10px;
		}
	}
</style>
