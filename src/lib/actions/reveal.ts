
type RevealOptions = {
	threshold?: number;
	rootMargin?: string;
	delay?: number;
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const {
		threshold = 0.15,
		rootMargin = '0px 0px -40px 0px',
		delay = 0
	} = options;

	const prefersReducedMotion = window.matchMedia(
		'(prefers-reduced-motion: reduce)'
	).matches;

	if (prefersReducedMotion || !('IntersectionObserver' in window)) {
		return;
	}

	node.classList.add('reveal');

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					observer.unobserve(node);

					window.setTimeout(() => {
						node.classList.add('is-visible');
					}, delay);
				}
			});
		},
		{
			threshold,
			rootMargin
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
