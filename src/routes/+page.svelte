<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import IntroductionBanner from '$lib/components/IntroductionBanner.svelte';
	import Features from '$lib/components/Features.svelte';
	import PromoVideo from '$lib/components/PromoVideo.svelte';
	import Screenshots from '$lib/components/Screenshots.svelte';
	import SetupGuide from '$lib/components/SetupGuide.svelte';
	import Faq from '$lib/components/Faq.svelte';
	import { faqs } from '$lib/faqs';
	import PrivacyBanner from '$lib/components/PrivacyBanner.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const siteUrl = 'https://www.compassbrowserextension.co.uk';
	const title = 'Compass | A productive new tab page for Chrome';
	const description =
		'Compass replaces your Chrome new tab with a calm dashboard: meetings, to-dos, Jira tickets, GitHub reviews, a focus timer and countdowns. Free, with no tracking.';
	const image = `${siteUrl}/og-image.jpg`;

	/** Structured data so search engines know this page describes a browser extension. */
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Compass',
		applicationCategory: 'BrowserApplication',
		operatingSystem: 'Chrome',
		description,
		url: siteUrl,
		image,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
		author: {
			'@type': 'Person',
			name: 'Dean Pugh',
			url: 'https://www.deanpugh.com',
			sameAs: [
				'https://www.linkedin.com/in/dean-pugh-74996b9b',
				'https://www.instagram.com/wezlar11'
			]
		}
	};
	/** FAQ markup lets search results show the answers directly. */
	const faqData = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: { '@type': 'Answer', text: faq.answer }
		}))
	};

	/**
	 * @param data structured data object
	 * @returns a JSON-LD script tag
	 */
	const jsonLd = (data: object): string =>
		`<script type="application/ld+json">${JSON.stringify(data)}</` + 'script>';
	const structuredDataTag = jsonLd(structuredData) + jsonLd(faqData);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="{siteUrl}/" />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Compass" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{siteUrl}/" />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:locale" content="en_GB" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html structuredDataTag}
</svelte:head>

<div class="bg-black font-sans text-white">
	<!-- Hero Section -->
	<Header />

	<!-- Features Section -->
	<Features />

	<!-- Promo Video -->
	<PromoVideo />

	<!-- Introduction Banner -->
	<IntroductionBanner />

	<!-- Screenshot Section -->
	<Screenshots />

	<!-- Setup Guide -->
	<SetupGuide />

	<!-- FAQ -->
	<Faq />

	<!-- Privacy Policy -->
	<PrivacyBanner />

	<!-- Footer -->
	<Footer />
</div>
