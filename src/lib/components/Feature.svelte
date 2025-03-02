<script lang="ts">
	interface Props {
		title: string;
		description: string;
		backgroundImage: string;
	}
	let { title, description, backgroundImage }: Props = $props();
</script>

<div
	class="relative min-h-80 overflow-hidden rounded-lg bg-gray-800 p-6 shadow-lg transition hover:shadow-xl"
>
	<div class="relative z-10">
		<h3 class="text-xl font-semibold text-blue-400">{title}</h3>
		<p class="mt-2 text-gray-300">
			{description}
		</p>
	</div>
	<!-- prettier-ignore -->
	<div
		class="absolute -inset-3 rotate-[-5deg] top-[20px] bottom-[-10px] bg-cover bg-no-repeat"
		style="background-image: url('{backgroundImage}')"
	></div>
	<div
		class="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-800/70 via-gray-800/95 to-transparent"
	></div>
</div>
