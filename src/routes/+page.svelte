<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import IntroductionBanner from '$lib/components/IntroductionBanner.svelte';
	import Features from '$lib/components/Features.svelte';
	import Screenshots from '$lib/components/Screenshots.svelte';
	import SetupGuide from '$lib/components/SetupGuide.svelte';
	import PrivacyBanner from '$lib/components/PrivacyBanner.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<div class="bg-black font-sans text-white">
	<!-- Hero Section -->
	<Header />

	<!-- Features Section -->
	<Features />

	<!-- Introduction Banner -->
	<IntroductionBanner />

	<!-- Screenshot Section -->
	<!-- waiting until live and we have better screenshots -->
	<!-- <Screenshots /> -->

	<!-- Setup Guide -->
	<SetupGuide />

	<!-- Privacy Policy -->
	<PrivacyBanner />

	<!-- Footer -->
	<Footer />
</div>
