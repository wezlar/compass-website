<script lang="ts">
	interface Props {
		/** Shorter header for inner pages, with the title linking home. */
		compact?: boolean;
	}

	let { compact = false }: Props = $props();
</script>

<!-- <header class="relative bg-gradient-to-br from-blue-900 to-black py-16"> -->
<header class="relative overflow-hidden bg-black {compact ? 'py-24' : 'py-52'}">
	<!-- Background Image Container -->
	<div
		class="absolute inset-0 -rotate-[5] scale-125 bg-cover bg-center opacity-60"
		style="background-image: url('https://images.unsplash.com/photo-1495153003981-0945a0a25e46?q=80&w=3346&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');"
	></div>

	<!-- Content Container -->
	<div class="container relative mx-auto flex h-full items-center px-4">
		<!-- Text Content -->
		<div class="z-10 ml-auto w-1/2 text-center">
			<h1 class="text-4xl font-bold text-white md:text-6xl">
				{#if compact}
					<a href="/">Meet <span class="text-blue-400">Compass</span></a>
				{:else}
					Meet <span class="text-blue-400">Compass</span>
				{/if}
			</h1>
			<p class="mt-4 text-lg text-gray-300 md:text-2xl">
				Your ultimate productivity tool for Chrome.
			</p>
			<a
				href="https://chromewebstore.google.com/detail/igbnjcgkibljjbfcaincabedjfhcnpdc"
				class="mt-8 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
			>
				Download Now
			</a>
		</div>
	</div>
</header>
