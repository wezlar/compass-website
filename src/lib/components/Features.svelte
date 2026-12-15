<script lang="ts">
	import Feature from '$lib/components/Feature.svelte';

	interface FeatureItem {
		title: string;
		description: string;
		backgroundImage: string;
		backgroundPosition?: string;
		backgroundSize?: string;
	}

	const features: FeatureItem[] = [
		{
			title: 'Meetings at a Glance',
			description:
				"See today's Google Calendar meetings, highlighted as they get close, with one click to join the call.",
			backgroundImage: '/screenshots/5-github.jpg',
			backgroundPosition: '100% 18%',
			backgroundSize: '260%'
		},
		{
			title: 'Jira and GitHub',
			description:
				'Your open Jira tickets and the pull requests waiting for your review, right on the new tab.',
			backgroundImage: '/screenshots/1-dashboard.jpg',
			backgroundPosition: '100% 68%',
			backgroundSize: '260%'
		},
		{
			title: 'To-Do List',
			description: 'Stay on top of tasks with a to-do list that syncs across your Chrome devices.',
			backgroundImage: '/feature-todo-list.jpg'
		},
		{
			title: 'Focus Timer',
			description: 'Start a Pomodoro focus session in two clicks and let the clock count it down.',
			backgroundImage: '/screenshots/2-pomodoro.jpg',
			backgroundPosition: '50% 55%',
			backgroundSize: '230%'
		},
		{
			title: 'Your Layout, Your Way',
			description: 'Drag panels to wherever you want them, and hide anything you do not need.',
			backgroundImage: '/screenshots/3-edit-layout.jpg',
			backgroundPosition: '35% 30%',
			backgroundSize: '230%'
		},
		{
			title: 'Quick Links',
			description: 'Instant access to your most important sites and tools.',
			backgroundImage: '/feature-links-and-apps.jpg'
		},
		{
			title: 'Countdowns',
			description:
				'Keep one eye on that launch date or upcoming holiday with customisable countdowns.',
			backgroundImage: '/feature-countdown.jpg'
		},
		{
			title: 'Dynamic Backgrounds',
			description: 'A stunning new photo every day, or upload your own.',
			backgroundImage: '/feature-backgrounds.jpg'
		},
		{
			title: 'Built-in Entertainment',
			description:
				'Friendly welcome messages and a selection of classic movie quotes to make you chuckle.',
			backgroundImage: '/feature-inspiration.jpg'
		}
	];
</script>

<section class="bg-gradient-to-br from-blue-900 to-black py-16">
	<div class="container mx-auto px-8">
		<h2 class="mb-8 text-center text-3xl font-bold md:text-4xl">Features</h2>
		<div class="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
			{#each features as feature (feature.title)}
				<Feature {...feature} />
			{/each}
		</div>
	</div>
</section>
