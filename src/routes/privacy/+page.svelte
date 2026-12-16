<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const lastUpdated: string = '15 December 2026';
	const contactEmail: string = 'support@compassbrowserextension.co.uk';
</script>

<svelte:head>
	<title>Privacy Policy | Compass</title>
	<meta name="description" content="How the Compass Chrome extension handles your data." />
	<link rel="canonical" href="https://www.compassbrowserextension.co.uk/privacy" />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="Compass" />
	<meta property="og:title" content="Privacy Policy | Compass" />
	<meta property="og:description" content="How the Compass Chrome extension handles your data." />
	<meta property="og:url" content="https://www.compassbrowserextension.co.uk/privacy" />
	<meta property="og:image" content="https://www.compassbrowserextension.co.uk/og-image.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="min-h-screen bg-black font-sans text-white">
	<Header compact />

	<main class="bg-gradient-to-br from-blue-900 to-black px-8 py-16">
		<article class="prose prose-invert mx-auto max-w-3xl prose-a:text-blue-400">
			<a href="/" class="no-underline hover:text-blue-300">&larr; Back to Compass</a>

			<h1 class="mt-8">Privacy Policy</h1>
			<p><em>Last updated: {lastUpdated}</em></p>

			<p>
				Compass is a Chrome extension that replaces your New Tab page with a dashboard. This policy
				explains what data Compass uses, where it goes and how to remove it.
			</p>

			<h2>The short version</h2>
			<ul>
				<li>Compass has no servers of its own. We never receive, see or store your data.</li>
				<li>Your settings are kept in your own browser using Chrome's storage.</li>
				<li>
					Compass only talks to the services you choose to use (Google Calendar, Unsplash, Jira,
					GitHub and Google Search), directly from your browser.
				</li>
				<li>There are no analytics, tracking, adverts or cookies. We never sell or share data.</li>
			</ul>

			<h2>Data stored in your browser</h2>
			<p>Compass saves the following using Chrome's storage, on your device:</p>
			<ul>
				<li>
					<strong>Settings that sync:</strong> your name for the greeting, display options, layout,
					quick links, to-do items, countdowns, background options, Google Calendar options, your
					Jira site address and GitHub options. If Chrome Sync is turned on, Chrome syncs these
					between your own devices using your Google account. Compass doesn't control this.
				</li>
				<li>
					<strong>Data kept on this device only:</strong> your Jira email and API token, your
					GitHub token, today's background image (or one you upload) and the Pomodoro timer.
				</li>
			</ul>
			<p>None of this is sent to us.</p>

			<h2>Google user data</h2>
			<p>
				If you turn on the Google Calendar panel and sign in, Compass asks Google for
				<strong>read-only access to your calendar</strong>
				(<code>calendar.readonly</code>). Google's sign-in also includes your email address
				(<code>userinfo.email</code>), which Compass does not use.
			</p>
			<ul>
				<li>
					<strong>What is accessed:</strong> today's events from your primary calendar, including
					their titles, times, Google Meet links and whether you have accepted them.
				</li>
				<li>
					<strong>How it's used:</strong> only to show your meetings for today on your New Tab
					page.
				</li>
				<li>
					<strong>Storage:</strong> calendar events are not saved. They are fetched each time you
					open a new tab and are gone when you close it. Your sign-in token is managed by Chrome.
				</li>
				<li>
					<strong>Sharing:</strong> Google user data is never sent to us or to anyone else, never
					sold, never used for adverts and never used to train AI or machine learning models.
					Nobody reads it.
				</li>
			</ul>
			<p>
				Compass's use and transfer to any other app of information received from Google APIs will
				adhere to the
				<a
					href="https://developers.google.com/terms/api-services-user-data-policy"
					target="_blank"
					rel="noopener noreferrer">Google API Services User Data Policy</a
				>, including the Limited Use requirements.
			</p>

			<h2>How your data is protected</h2>
			<p>Compass protects sensitive data, including your Google user data, in these ways:</p>
			<ul>
				<li>
					<strong>No servers:</strong> Compass has no backend and no database. Your data is never
					sent to us, so there is no central store of user data that could be breached.
				</li>
				<li>
					<strong>Encryption in transit:</strong> every request Compass makes (to Google, Unsplash,
					Jira and GitHub) uses HTTPS, so data is encrypted with TLS while it travels between your
					browser and the service.
				</li>
				<li>
					<strong>Calendar data is never stored:</strong> calendar events are only held in memory
					while your New Tab page is open. They are never written to storage, logged or sent
					anywhere else.
				</li>
				<li>
					<strong>Sign-in tokens:</strong> Google access tokens are issued and managed by Chrome's
					identity system. Compass does not save them, and they expire after a short time. Your Jira
					and GitHub tokens are kept only in Compass's local storage on your device (never synced)
					and are only sent to Jira or GitHub.
				</li>
				<li>
					<strong>Isolated storage:</strong> Chrome keeps each extension's storage separate. Websites
					and other extensions cannot read Compass's data. If Chrome Sync is on, synced settings are
					protected by your Google account and encrypted in transit, and you can add a sync
					passphrase to encrypt them end to end.
				</li>
				<li>
					<strong>Least privilege:</strong> Compass only asks for read-only calendar access, and only
					reads today's events.
				</li>
				<li>
					<strong>No human access:</strong> the developer has no access to your data. Nobody reads
					your Google user data.
				</li>
				<li>
					<strong>No remote code:</strong> all of Compass's code is packaged with the extension and
					reviewed by the Chrome Web Store. It does not download or run code from elsewhere.
				</li>
				<li>
					<strong>You stay in control:</strong> you can revoke Google access or delete all stored
					data at any time (see below).
				</li>
			</ul>
			<p>
				If you find a security issue, please email
				<a href="mailto:{contactEmail}">{contactEmail}</a>.
			</p>

			<h2>Third-party services</h2>
			<p>
				These features send requests from your browser straight to the service. Each service's own
				privacy policy applies.
			</p>
			<ul>
				<li>
					<strong>Unsplash</strong> (daily background): your chosen image category is sent to
					Unsplash to pick a photo, which is then downloaded from Unsplash.
					<a href="https://unsplash.com/privacy" target="_blank" rel="noopener noreferrer"
						>Unsplash privacy policy</a
					>.
				</li>
				<li>
					<strong>Google Search</strong> (search bar): what you type is sent to Google for search
					suggestions and results.
				</li>
				<li>
					<strong>Quick link icons:</strong> the web addresses of your quick links are sent to
					Google's favicon service to fetch each site's icon.
					<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
						>Google privacy policy</a
					>.
				</li>
				<li>
					<strong>Jira</strong> (optional): your Jira email and API token are sent only to the Jira
					site you enter, to list your tickets.
					<a
						href="https://www.atlassian.com/legal/privacy-policy"
						target="_blank"
						rel="noopener noreferrer">Atlassian privacy policy</a
					>.
				</li>
				<li>
					<strong>GitHub</strong> (optional): your GitHub token is sent only to GitHub's API, to
					list your pull requests.
					<a
						href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
						target="_blank"
						rel="noopener noreferrer">GitHub privacy statement</a
					>.
				</li>
			</ul>

			<h2>Permissions</h2>
			<ul>
				<li><strong>Storage:</strong> to save your settings, as described above.</li>
				<li><strong>Identity:</strong> to sign in to Google Calendar through Chrome.</li>
				<li><strong>Alarms and notifications:</strong> for the Pomodoro timer.</li>
				<li>
					<strong>Access to websites and scripting:</strong> to show the Pomodoro timer on the page
					you're viewing, and to reach your own Jira site, whatever its address. Compass does not
					read or collect anything from the pages you visit.
				</li>
			</ul>

			<h2>Removing your data</h2>
			<ul>
				<li>
					<strong>Google access:</strong> in Compass, open Settings and click
					<em>Clear Google Authorisation</em>, or remove Compass at
					<a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer"
						>myaccount.google.com/permissions</a
					>.
				</li>
				<li>
					<strong>Settings and stored data:</strong> in Compass, open Settings and click
					<em>Clear Data</em>, or uninstall the extension to remove everything it has stored.
				</li>
			</ul>

			<h2>This website</h2>
			<p>
				This website has no analytics, tracking or cookies. It is hosted by Vercel, which may keep
				standard server logs (such as IP addresses) to run and secure the service.
			</p>

			<h2>Children</h2>
			<p>Compass is not aimed at children under 13 and does not knowingly collect their data.</p>

			<h2>Changes to this policy</h2>
			<p>
				If this policy changes, the new version will be posted on this page with a new "Last
				updated" date.
			</p>

			<h2>Contact</h2>
			<p>
				Questions about privacy? Email <a href="mailto:{contactEmail}">{contactEmail}</a>.
			</p>
		</article>
	</main>

	<Footer />
</div>
