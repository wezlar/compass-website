<script lang="ts">
	interface Props {
		title: string;
		description: string;
		backgroundImage: string;
		/** CSS background-position for the image. Defaults to the bottom left corner. */
		backgroundPosition?: string;
		/** CSS background-size, e.g. "250%" to zoom into part of a screenshot. Defaults to cover. */
		backgroundSize?: string;
	}
	let {
		title,
		description,
		backgroundImage,
		backgroundPosition = 'left bottom',
		backgroundSize = 'cover'
	}: Props = $props();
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
		class="absolute -inset-3 rotate-[-5deg] top-[20px] bottom-[-10px] bg-no-repeat"
		style="background-image: url('{backgroundImage}'); background-position: {backgroundPosition}; background-size: {backgroundSize}"
	></div>
	<div
		class="absolute inset-0"
		style="background: linear-gradient(to bottom, #1f2937 0%, #1f2937 30%, rgba(30, 58, 138, 0) 100%);"
	></div>
</div>
