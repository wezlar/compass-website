<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import IntroductionBanner from '$lib/components/IntroductionBanner.svelte';
  import Features from '$lib/components/Features.svelte';
  import Screenshots from '$lib/components/Screenshots.svelte';
  import SetupGuide from '$lib/components/SetupGuide.svelte';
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
  <section class="py-16 bg-gray-900">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-4">
        Privacy Policy
      </h2>
      <p class="text-gray-300 max-w-4xl mx-auto py-4">Your privacy is important to us. The Compass Chrome Extension does not collect, store, or access any of your personal data outside of what is necessary for the extension to function. All data used within the extension remains locally on your device and is not shared or transmitted to any external servers.</p>
      <p class="text-gray-300 max-w-4xl mx-auto py-4">Any integration with third-party services, such as Google Calendar, follows the respective privacy policies of those services. We do not have access to or store any of the data used by these services.</p>
      <p class="text-gray-300 max-w-4xl mx-auto py-4">If you have any concerns or questions about your privacy while using Compass, please feel free to reach out to us.</p>
      <p class="text-gray-300 max-w-4xl mx-auto py-4">Read our full Privacy and Cookie Policy.</p>


      






      
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-8 bg-gray-800">
    <div class="container mx-auto text-center">
      <p class="text-gray-400">
        &copy; 2024 Compass Chrome Extention. All rights reserved.
      </p>
    </div>
  </footer>
</div>