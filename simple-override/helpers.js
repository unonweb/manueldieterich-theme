let themeHelpers = {
	yearsInArchive: function(startYear) {
		let years = [];
		let currentYear = new Date().getFullYear();
		for (let i = currentYear; i >= startYear; i--) {
			years.push(i);
		}
		return years;
	},
	getPostsByYear: function(posts, year) {
		return posts.filter(post => new Date(post.createdAt).getFullYear() === year);
	},
	customExcerpt: function (excerpt, length, unit = 'words', ending = '…') {
		let output = excerpt;
		let glue = unit === 'words' ? ' ' : '';

		if (unit === 'words') {
			output = output.split(' ');
		} else if (unit === 'chars') {
			output = [...output];
		}

		if (length < output.length) {
			output = output.slice(0, length);
			output = output.join(glue) + ending;
		} else {
			output = output.join(glue);
		}

		return output;
	},
	hasTag: function(post, tagName) {
		// Check if the post has tags and filter for the specific tag
		if (post.tags && post.tags.some(tag => tag.name === tagName)) {
			return true
		}
		else {
			return false
		}

	}
};

module.exports = themeHelpers;