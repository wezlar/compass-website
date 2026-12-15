<script lang="ts">
	import { faqs } from '$lib/faqs';
</script>

<section class="bg-gradient-to-br from-blue-900 to-black py-16">
	<div class="container mx-auto px-4">
		<h2 class="mb-8 text-center text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
		<div class="mx-auto max-w-3xl space-y-4">
			{#each faqs as faq (faq.question)}
				<details class="rounded-lg bg-white/5 p-5 ring-1 ring-white/10">
					<summary class="cursor-pointer text-lg font-semibold text-blue-300">
						{faq.question}
					</summary>
					<p class="mt-3 text-gray-300">{faq.answer}</p>
				</details>
			{/each}
		</div>
	</div>
</section>
