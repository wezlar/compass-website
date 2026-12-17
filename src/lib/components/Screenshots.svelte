<script lang="ts">
	interface Screenshot {
		src: string;
		alt: string;
		caption: string;
	}

	const screenshots: Screenshot[] = [
		{
			src: '/screenshots/1-dashboard.jpg',
			alt: 'Compass new tab with greeting, clock, to-do list, meetings, Jira tickets, countdowns and quick links',
			caption: 'Your whole day on one new tab'
		},
		{
			src: '/screenshots/5-github.jpg',
			alt: 'Compass showing upcoming meetings, Jira tickets and your own GitHub pull requests marked ready to merge',
			caption: 'Meetings, tickets and pull requests at a glance'
		},
		{
			src: '/screenshots/2-pomodoro.jpg',
			alt: 'Compass focus timer counting down with the End focus session button',
			caption: 'A built-in focus timer'
		},
		{
			src: '/screenshots/3-edit-layout.jpg',
			alt: 'Compass in Edit layout mode with labelled panels ready to drag',
			caption: 'Drag panels to build your own layout'
		},
		{
			src: '/screenshots/4-whats-new.jpg',
			alt: "Compass What's new panel listing the latest release notes",
			caption: "See what's new after each update"
		},
		{
			src: '/screenshots/6-small-window.jpg',
			alt: 'Two narrow browser windows showing Compass with one column open at a time, switched with an arrow button',
			caption: 'Fits smaller windows, one column at a time'
		}
	];
</script>

<section class="bg-gray-900 py-16">
	<div class="container mx-auto px-4">
		<h2 class="mb-8 text-center text-3xl font-bold md:text-4xl">Screenshots</h2>
		<div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
			{#each screenshots as screenshot, index (screenshot.src)}
				<!-- First and last span both columns, so the four between pair up. -->
				<figure class={index === 0 || index === screenshots.length - 1 ? 'md:col-span-2' : ''}>
					<img
						src={screenshot.src}
						alt={screenshot.alt}
						width="2560"
						height="1600"
						loading="lazy"
						class="w-full rounded-lg border border-white/10 shadow-lg"
					/>
					<figcaption class="mt-3 text-center text-gray-300">{screenshot.caption}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
