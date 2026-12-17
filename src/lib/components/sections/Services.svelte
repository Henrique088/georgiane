<script lang="ts">
	import Butterfly from '#lib/components/ui/Butterfly.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import TitleButterflies from '#lib/components/ui/TitleButterflies.svelte';


	const modalities = [
		{
			number: '01',
			title: 'Atendimento Online',
			description:
				'Uma modalidade que permite realizar o acompanhamento à distância, com praticidade e flexibilidade, no conforto do seu ambiente.',
			details: ['Google Meet', 'Atendimento à distância'],
			icon: 'online'
		},
		{
			number: '02',
			title: 'Atendimento Presencial',
			description:
				'Um encontro em espaço dedicado ao acolhimento, à escuta e ao desenvolvimento do processo terapêutico.',
			details: ['Sete Lagoas - MG', 'Região central'],
			icon: 'presencial'
		}
	];

	const steps = [
		{
			number: '01',
			title: 'Primeiro contato',
			description: 'Uma conversa inicial para conhecer suas necessidades e esclarecer dúvidas.'
		},
		{
			number: '02',
			title: 'Escuta e avaliação',
			description: 'Compreensão da sua história e avaliação individual de cada caso.'
		},
		{
			number: '03',
			title: 'Cuidado individualizado',
			description: 'Definição das práticas que serão utilizadas de acordo com suas necessidades.'
		}
	];
</script>

<section class="services section-padding" id="atendimentos">
	<div class="container">
		<!-- Cabeçalho -->
		<div class="services-header" use:reveal>
			<span class="section-label">ATENDIMENTOS</span>

			<div class="services-title-animation">
				<TitleButterflies />

				<h2>
					Um espaço para você,
					<span>onde estiver.</span>
				</h2>
			</div>

			<p>
				O cuidado pode começar de diferentes maneiras. Escolha a modalidade que melhor se adapta ao
				seu momento e à sua rotina.
			</p>
		</div>

		<!-- Modalidades -->
		<div class="modalities-grid">
			{#each modalities as modality, i}
				<article class="modality-card" use:reveal={{ delay: i * 180 }}>
					<div class="modality-top">
						<span class="modality-number">{modality.number}</span>

						<div class="modality-icon">
							{#if modality.icon === 'online'}
								<svg viewBox="0 0 48 48" fill="none">
									<rect
										x="5"
										y="7"
										width="38"
										height="27"
										rx="3"
										stroke="currentColor"
										stroke-width="1.5"
									/>
									<path
										d="M18 41H30M24 34V41"
										stroke="currentColor"
										stroke-width="1.5"
										stroke-linecap="round"
									/>
									<path
										d="M17 20L22 25L32 15"
										stroke="currentColor"
										stroke-width="1.5"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
							{:else}
								<svg viewBox="0 0 48 48" fill="none">
									<path
										d="M24 42S8 27 8 17C8 9 15 5 24 5S40 9 40 17C40 27 24 42 24 42Z"
										stroke="currentColor"
										stroke-width="1.5"
									/>
									<circle cx="24" cy="17" r="6" stroke="currentColor" stroke-width="1.5" />
								</svg>
							{/if}
						</div>
					</div>

					<div class="modality-content">
						<h3>{modality.title}</h3>
						<p>{modality.description}</p>

						<div class="modality-details">
							{#each modality.details as detail}
								<div class="detail-item">
									<span class="detail-dot"></span>
									<span>{detail}</span>
								</div>
							{/each}
						</div>
					</div>

					<div class="modality-footer">
						<span>GEORGIANE RIBEIRO</span>
						<Butterfly size={35} />
					</div>
				</article>
			{/each}
		</div>

		<!-- Informações sobre os atendimentos -->
		<div class="session-info">
			<div class="session-heading" use:reveal>
				<span class="section-label">INFORMAÇÕES IMPORTANTES</span>
				<h3>Um encontro dedicado a você.</h3>
				<p>
					Conheça os detalhes de funcionamento dos atendimentos e organize seu momento de cuidado.
				</p>
			</div>

			<div class="session-details">
				<div class="session-detail" use:reveal={{ delay: 120 }}>
					<div class="session-icon">
						<icon name="clock" size="xl" > </icon>
					</div>
					<div>
						<span class="detail-label">PRIMEIRO ENCONTRO</span>
						<strong>2 horas</strong>
						<p>Tempo destinado à primeira sessão.</p>
					</div>
				</div>

				<div class="session-detail">
					<div class="session-icon">
						<icon name="calendar-clock" size="xl" > </icon>
					</div>
					<div>
						<span class="detail-label">SESSÕES SEGUINTES</span>
						<strong>1 hora</strong>
						<p>Duração dos encontros posteriores.</p>
					</div>
				</div>

				<div class="session-detail location-detail" use:reveal={{ delay: 240 }}>
					<div class="session-icon">
						<icon name="map-pin" size="xl" > </icon>

					</div>
					<div>
						<span class="detail-label">ENDEREÇO PRESENCIAL</span>
						<strong>Centro — Sete Lagoas/MG</strong>
						<p>Rua Senhor dos Passos, 278.</p>
					</div>
				</div>

				<div class="session-detail" use:reveal={{ delay: 360 }}>
					<div class="session-icon">
						<icon name="video" size="xl"> </icon>
					</div>
					<div>
						<span class="detail-label">PLATAFORMA ONLINE</span>
						<strong>Google Meet</strong>
						<p>Encontros realizados por videoconferência.</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Processo -->
		<div class="process-section">
			<div class="process-heading" use:reveal>
				<span class="section-label">COMO COMEÇA</span>

				<h3>
					Cada jornada começa
					<span>com uma escuta.</span>
				</h3>

				<p>
					O processo é construído respeitando a individualidade, a história e as necessidades de
					cada pessoa.
				</p>
			</div>

			<div class="steps-list">
				{#each steps as step, i}
					<div class="step-item" use:reveal={{ delay: i * 180 }}>
						<span class="step-number">{step.number}</span>

						<div class="step-content">
							<h4>{step.title}</h4>
							<p>{step.description}</p>
						</div>

						<span class="step-arrow">↗</span>
					</div>
				{/each}
			</div>
		</div>

		<!-- Chamada -->
		<div class="services-cta" use:reveal>
			<div class="cta-decoration">
				<Butterfly size={85} />
			</div>

			<div class="cta-content">
				<span>SEU MOMENTO DE OLHAR PARA SI</span>

				<h3>Que tal dar o primeiro passo?</h3>

				<p>
					Entre em contato para conhecer melhor os atendimentos e conversar sobre suas necessidades.
				</p>
			</div>

			<a href="#contato" class="cta-button">
				Quero conversar
				<span>↗</span>
			</a>
		</div>
	</div>
</section>

<style>
	.services {
		background: var(--color-surface);
		overflow: hidden;
	}

	/* Cabeçalho */

	.services-header {
		max-width: 680px;
		margin-bottom: 60px;
	}

	.services-header h2 {
		margin-top: 24px;
		font-size: clamp(40px, 4.5vw, 56px);
	}

	.services-header h2 span {
		display: block;
		color: var(--color-primary-dark);
		font-style: italic;
	}

	.services-title-animation {
		position: relative;
		isolation: isolate;
	}

	.services-title-animation h2 {
		position: relative;
		z-index: 1;
	}

	.services-header p {
		max-width: 510px;
		margin-top: 22px;
		font-size: 14px;
		line-height: 2;
	}

	/* Modalidades */

	.modalities-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 24px;
	}

	.modality-card {
		position: relative;
		min-height: 350px;
		padding: 35px;
		background: var(--color-background);
		border: 1px solid var(--color-border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		transition: var(--transition-normal);
	}

	.modality-card:hover {
		transform: translateY(-5px);
		border-color: var(--color-primary);
		box-shadow: 0 15px 35px rgba(64, 60, 55, 0.05);
	}

	.modality-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.modality-number {
		font-family: var(--font-heading);
		font-size: 20px;
		font-style: italic;
		color: var(--color-secondary-text);
	}

	.modality-icon {
		width: 65px;
		height: 65px;
		display: grid;
		place-items: center;
		background: #eaede5;
		border-radius: 50%;
		color: var(--color-primary-dark);
	}

	.modality-icon svg {
		width: 32px;
		height: 32px;
	}

	.modality-content {
		margin-block: 30px;
	}

	.modality-content h3 {
		font-size: 30px;
		margin-bottom: 14px;
	}

	.modality-content p {
		max-width: 430px;
		font-size: 13px;
		line-height: 1.9;
	}

	.modality-details {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 25px;
		margin-top: 25px;
	}

	/* Informações dos atendimentos */

	.session-info {
		display: grid;
		grid-template-columns: 0.75fr 1.25fr;
		gap: 70px;
		margin-top: 90px;
		padding: 55px 0;
		border-top: 1px solid var(--color-border);
		border-bottom: 1px solid var(--color-border);
	}

	.session-heading h3 {
		margin-top: 22px;
		font-size: 34px;
		line-height: 1.3;
	}

	.session-heading > p {
		margin-top: 15px;
		font-size: 13px;
		line-height: 1.9;
	}

	.session-details {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 35px 25px;
	}

	.session-detail {
		display: flex;
		align-items: flex-start;
		gap: 15px;
	}

	.session-icon {
		flex-shrink: 0;
		width: 45px;
		height: 45px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: #eaede5;
		color: var(--color-primary-dark);
	}

	.session-detail > div:last-child {
		display: flex;
		flex-direction: column;
	}

	.detail-label {
		font-size: 9px;
		letter-spacing: 1.5px;
		color: var(--color-primary-dark);
		font-weight: 600;
	}

	.session-detail strong {
		margin-top: 5px;
		font-family: var(--font-heading);
		font-size: 19px;
		font-weight: 500;
		line-height: 1.4;
	}

	.session-detail p {
		margin-top: 5px;
		font-size: 11px;
		line-height: 1.7;
	}

	@media (max-width: 900px) {
		.session-info {
			grid-template-columns: 1fr;
			gap: 35px;
		}
	}

	@media (max-width: 600px) {
		.session-info {
			margin-top: 65px;
			padding: 40px 0;
		}

		.session-details {
			grid-template-columns: 1fr;
			gap: 25px;
		}

		.session-heading h3 {
			font-size: 30px;
		}
	}

	.detail-item {
		display: flex;
		align-items: center;
		gap: 9px;
		font-size: 11px;
		color: var(--color-text-soft);
	}

	.detail-dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--color-primary);
	}

	.modality-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 18px;
		border-top: 1px solid var(--color-border);
	}

	.modality-footer > span {
		font-size: 9px;
		letter-spacing: 2px;
		color: var(--color-text-light);
	}

	/* Processo */

	.process-section {
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		gap: 90px;
		margin-top: 115px;
	}

	.process-heading h3 {
		margin-top: 25px;
		font-size: clamp(33px, 3.5vw, 43px);
	}

	.process-heading h3 span {
		display: block;
		color: var(--color-primary-dark);
		font-style: italic;
	}

	.process-heading > p {
		margin-top: 20px;
		font-size: 13px;
		line-height: 2;
	}

	.steps-list {
		border-top: 1px solid var(--color-border);
	}

	.step-item {
		display: grid;
		grid-template-columns: 45px 1fr 20px;
		align-items: center;
		gap: 20px;
		padding: 25px 0;
		border-bottom: 1px solid var(--color-border);
	}

	.step-number {
		font-family: var(--font-heading);
		font-size: 22px;
		font-style: italic;
		color: var(--color-secondary-text);
	}

	.step-content h4 {
		font-family: var(--font-body);
		font-size: 14px;
		font-weight: 600;
	}

	.step-content p {
		margin-top: 5px;
		font-size: 12px;
		line-height: 1.8;
	}

	.step-arrow {
		color: var(--color-primary-dark);
	}

	/* Chamada */

	.services-cta {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 30px;
		margin-top: 110px;
		padding: 50px 55px;
		background: #eaede5;
		overflow: hidden;
	}

	.cta-content {
		position: relative;
		z-index: 2;
		max-width: 570px;
	}

	.cta-content > span {
		font-size: 9px;
		letter-spacing: 2px;
		font-weight: 600;
		color: var(--color-primary-dark);
	}

	.cta-content h3 {
		margin-top: 12px;
		font-size: clamp(29px, 3vw, 38px);
	}

	.cta-content p {
		margin-top: 12px;
		font-size: 13px;
		line-height: 1.9;
	}

	.cta-button {
		position: relative;
		z-index: 2;
		display: inline-flex;
		align-items: center;
		gap: 25px;
		padding: 17px 25px;
		background: var(--color-primary-dark);
		color: white;
		font-size: 12px;
		white-space: nowrap;
		transition: var(--transition-normal);
	}

	.cta-button:hover {
		background: var(--color-text);
		transform: translateY(-3px);
	}

	.cta-decoration {
		position: absolute;
		right: 30%;
		top: 50%;
		transform: translateY(-50%);
		opacity: 0.25;
		animation: cta-float 5s ease-in-out infinite;
	}

	@keyframes cta-float {
		0%,
		100% {
			transform: translateY(-50%) rotate(-8deg);
		}
		50% {
			transform: translateY(calc(-50% - 10px)) rotate(8deg);
		}
	}

	/* Responsividade */

	@media (max-width: 900px) {
		.process-section {
			grid-template-columns: 1fr;
			gap: 35px;
		}

		.services-cta {
			padding: 40px;
		}
	}

	@media (max-width: 600px) {
		.services-header {
			margin-bottom: 40px;
		}

		.modalities-grid {
			grid-template-columns: 1fr;
			gap: 16px;
		}

		.modality-card {
			min-height: 320px;
			padding: 25px;
		}

		.modality-content h3 {
			font-size: 26px;
		}

		.process-section {
			margin-top: 75px;
		}

		.step-item {
			grid-template-columns: 35px 1fr 15px;
			gap: 12px;
		}

		.services-cta {
			flex-direction: column;
			align-items: flex-start;
			margin-top: 75px;
			padding: 35px 25px;
		}

		.cta-decoration {
			right: 5%;
			top: 15%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.modality-card,
		.cta-button {
			transition: none;
		}

		.cta-decoration {
			animation: none;
		}
	}
</style>
