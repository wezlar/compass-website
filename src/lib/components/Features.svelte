<script lang="ts">
	import Feature from '$lib/components/Feature.svelte';
</script>

<section class="bg-gradient-to-br from-blue-900 to-black py-16">
	<div class="container mx-auto px-8">
		<h2 class="mb-8 text-center text-3xl font-bold md:text-4xl">Features</h2>
		<div class="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
			<!-- Feature 1 -->
			<Feature
				title="Quick Links"
				description="Instant access to your most important sites and tools."
				backgroundImage="/feature-links-and-apps.jpg"
			/>

			<!-- Feature 2 -->
			<Feature
				title="To-Do List"
				description="Stay on top of tasks with an integrated to-do list."
				backgroundImage="/feature-todo-list.jpg"
			/>

			<!-- Feature 3 -->
			<Feature
				title="Dynamic Backgrounds"
				description="Enjoy stunning landscapes every time you open a new tab."
				backgroundImage="/feature-backgrounds.jpg"
			/>

			<!-- Feature 4 -->
			<Feature
				title="Pomodoro Timer"
				description="Boost productivity with the Pomodoro Technique integrated directly."
				backgroundImage="/feature-backgrounds.jpg"
			/>

			<!-- Feature 5 -->
			<Feature
				title="Countdown Timer"
				description="Keep one eye on that upcoming holiday with a customisable countdown timer."
				backgroundImage="/feature-countdown.jpg"
			/>

			<!-- Feature 5 -->
			<Feature
				title="Built In Entertainment"
				description="Daily motivational messages and a selection of classic movie quotes to make you chuckle."
				backgroundImage="/feature-inspiration.jpg"
			/>
		</div>
	</div>
</section>
