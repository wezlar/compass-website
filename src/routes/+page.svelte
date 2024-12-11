<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import IntroductionBanner from '$lib/components/IntroductionBanner.svelte';
  import Features from '$lib/components/Features.svelte';
  import Screenshots from '$lib/components/Screenshots.svelte';
  import SetupGuide from '$lib/components/SetupGuide.svelte';
  import PrivacyBanner from '$lib/components/PrivacyBanner.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<!-- <h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p> -->
<div class="bg-black text-white font-sans">
  <!-- Hero Section -->
  <Header />
  
  <!-- Features Section -->
  <Features />

  <!-- Introduction Banner -->
  <IntroductionBanner />
  
  <!-- Screenshot Section -->
  <Screenshots />

  <!-- Setup Guide -->
  <SetupGuide />

  <!-- Privacy Policy -->
  <PrivacyBanner />

  <!-- Footer -->
  <Footer />
</div>