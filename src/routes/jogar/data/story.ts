// Substitui os marcadores do modelo HTML e escapa valores antes de inserir o fragmento.
export function renderStoryTemplate(
	template: string,
	story: {
		storyTitle: string;
		story1: string;
		story2: string;
		mission: string;
		missionItems: string[];
	}
) {
	const escapeHtml = (value: string) =>
		value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

	return template
		.replaceAll('{{storyTitle}}', escapeHtml(story.storyTitle))
		.replaceAll('{{story1}}', escapeHtml(story.story1))
		.replaceAll('{{story2}}', escapeHtml(story.story2))
		.replaceAll('{{mission}}', escapeHtml(story.mission))
		.replaceAll(
			'{{missionItems}}',
			story.missionItems.map((item) => `• ${escapeHtml(item)}<br />`).join('')
		);
}
