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
		style="background-image: url('/hero.jpg');"
	></div>

	<!-- Content Container -->
	<div class="container relative mx-auto flex h-full items-center px-4">
		<!-- Text Content -->
		<div class="z-10 ml-auto w-1/2 text-center">
			{#if compact}
				<!-- Inner pages have their own h1, so the site name is not a heading here. -->
				<p class="text-4xl font-bold text-white md:text-6xl">
					<a href="/">Meet <span class="text-blue-400">Compass</span></a>
				</p>
				<p class="mt-4 text-lg text-gray-300 md:text-2xl">A productive new tab page for Chrome.</p>
			{:else}
				<h1 class="text-4xl font-bold text-white md:text-6xl">
					Meet <span class="text-blue-400">Compass</span>
					<span class="mt-4 block text-lg font-normal text-gray-300 md:text-2xl">
						A productive new tab page for Chrome.
					</span>
				</h1>
				<p class="mt-4 text-gray-300 md:text-lg">
					Meetings, to-dos, Jira tickets and GitHub reviews on one calm page.
				</p>
			{/if}
			<a
				href="https://chromewebstore.google.com/detail/igbnjcgkibljjbfcaincabedjfhcnpdc"
				class="mt-8 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
			>
				Download Now
			</a>
		</div>
	</div>
</header>
