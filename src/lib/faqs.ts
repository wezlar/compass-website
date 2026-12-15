export interface Question {
	question: string;
	answer: string;
}

/** Shared by the FAQ section and the homepage structured data, so they always match. */
export const faqs: Question[] = [
	{
		question: 'Is Compass free?',
		answer: 'Yes. Compass is free, with no adverts and no account to create.'
	},
	{
		question: 'Does Compass track me?',
		answer:
			'No. Compass has no analytics and no servers of its own. Your settings are stored in your own browser, and Compass only connects to the services you choose to use, such as Google Calendar, Jira or GitHub.'
	},
	{
		question: 'Do I need Jira, GitHub or Google Calendar?',
		answer:
			'No. Those panels are optional. You can switch off any panel in Settings and use Compass just for the clock, to-dos, countdowns, quick links and backgrounds.'
	},
	{
		question: 'Which browsers does Compass work in?',
		answer:
			'Compass is built for Google Chrome. Other Chromium browsers such as Microsoft Edge and Brave can install it from the Chrome Web Store, but Google Calendar sign-in only works in Chrome.'
	},
	{
		question: 'Will my to-dos and settings follow me to another computer?',
		answer:
			'Yes, if you are signed in to Chrome with sync turned on. Your to-dos, countdowns, quick links and settings sync through your Chrome profile. Jira and GitHub tokens stay on the device where you entered them.'
	},
	{
		question: 'Can I use my own background image?',
		answer:
			'Yes. Choose "Change background options" from the menu to upload your own image or pick a category for the daily photo.'
	},
	{
		question: 'How do I rearrange the dashboard?',
		answer:
			'Open the menu, choose "Edit layout" and drag panels to wherever you want them. Your layout is saved, and you can reset it at any time.'
	}
];
