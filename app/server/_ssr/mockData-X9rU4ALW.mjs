import { s as reelViewerTypes } from "./organicInsights-CrY7-aq4.mjs";
import { n as playableVideoUrl } from "./videoUrls-DuDGlYIc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mockData-X9rU4ALW.js
var thumb1_default = "/assets/thumb1-DKrkbRCK.jpg";
var thumb2_default = "/assets/thumb2-DFH6RPZa.jpg";
var thumb3_default = "/assets/thumb3-CKRODvpn.jpg";
var thumb4_default = "/assets/thumb4-CGqbfVI6.jpg";
var thumb5_default = "/assets/thumb5-BsAiO-BZ.jpg";
var thumb6_default = "/assets/thumb6-B3JEQrgK.jpg";
var randomTitles = [
	"Morning vibes ☀️",
	"Night routine 🌙",
	"GRWM 💄",
	"Day in my life 📹",
	"Cooking hack 🍳",
	"Travel vlog ✈️",
	"Workout session 💪",
	"Thrift haul 🛍️",
	"Skincare routine 🧴",
	"Dance trend 💃",
	"Room makeover 🏠",
	"Study tips 📚",
	"Sunset views 🌅",
	"Coffee time ☕",
	"Pet moments 🐾",
	"Fashion inspo 👗",
	"Behind the scenes 🎬",
	"Quick recipe 🥗",
	"DIY project 🎨",
	"Street food 🍜",
	"Productivity tips 📋",
	"Book review 📖",
	"Unboxing 📦",
	"Challenge accepted 🔥",
	"Life update 💬"
];
var randomThumbs = [
	thumb1_default,
	thumb2_default,
	thumb3_default,
	thumb4_default,
	thumb5_default,
	thumb6_default
];
var fallbackInsights = (views = 0) => ({
	views,
	likes: 0,
	comments: 0,
	shares: 0,
	saves: 0,
	avgWatchTime: 18,
	totalPlayTime: Math.floor(views * .005),
	reachedAudience: Math.floor(views * .8),
	profileVisits: Math.floor(views * .03),
	followsFromPost: Math.floor(views * .003),
	watchedFull: 70,
	trafficSources: {
		forYouPage: 70,
		following: 15,
		profile: 7,
		search: 4,
		sounds: 2,
		hashtags: 2
	},
	searchQueries: [
		{
			query: "peaky motivation",
			percentage: 50
		},
		{
			query: "peaky.motivation0",
			percentage: 25
		},
		{
			query: "peaky moti",
			percentage: 25
		}
	],
	audienceRegions: [
		{
			name: "United States",
			percentage: 9.1
		},
		{
			name: "Nigeria",
			percentage: 8.2
		},
		{
			name: "Indonesia",
			percentage: 4.4
		},
		{
			name: "France",
			percentage: 3.5
		},
		{
			name: "South Africa",
			percentage: 3.2
		},
		{
			name: "Brazil",
			percentage: 3.1
		},
		{
			name: "Ghana",
			percentage: 3
		},
		{
			name: "Egypt",
			percentage: 2.9
		},
		{
			name: "Côte d'Ivoire",
			percentage: 1.9
		},
		{
			name: "Colombia",
			percentage: 1.9
		},
		{
			name: "India",
			percentage: 1.8
		},
		{
			name: "Other",
			percentage: 57
		}
	],
	viewsByDay: [
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat",
		"Sun"
	].map((day, i) => ({
		day,
		views: Math.floor(views * [
			.15,
			.2,
			.18,
			.15,
			.12,
			.1,
			.1
		][i])
	})),
	genderSplit: {
		male: 40,
		female: 55,
		other: 5
	},
	ageGroups: [
		{
			range: "13-17",
			percentage: 15
		},
		{
			range: "18-24",
			percentage: 45
		},
		{
			range: "25-34",
			percentage: 25
		},
		{
			range: "35-44",
			percentage: 10
		},
		{
			range: "45+",
			percentage: 5
		}
	]
});
var normalizeReelData = (raw, index = 0) => {
	const base = generateRandomReel(index + 1);
	const insights = raw?.insights || fallbackInsights();
	const safeInsights = fallbackInsights(insights.views || 0);
	return {
		...base,
		...raw,
		id: String(raw?.id || base.id),
		title: raw?.title || base.title,
		description: raw?.description || "",
		tags: Array.isArray(raw?.tags) ? raw.tags : [],
		thumbnail: raw?.thumbnail || base.thumbnail,
		videoUrl: raw?.videoUrl ? playableVideoUrl(raw.videoUrl) : void 0,
		duration: raw?.duration || base.duration,
		createdAt: raw?.createdAt || base.createdAt,
		music: raw?.music || "original sound",
		username: raw?.username || "@priya_creates",
		insights: {
			...safeInsights,
			...insights,
			...reelViewerTypes(String(raw?.id || base.id), insights),
			trafficSources: {
				...safeInsights.trafficSources,
				...insights.trafficSources
			},
			searchQueries: Array.isArray(insights.searchQueries) && insights.searchQueries.length ? insights.searchQueries : safeInsights.searchQueries,
			audienceRegions: Array.isArray(insights.audienceRegions) && insights.audienceRegions.length ? insights.audienceRegions : safeInsights.audienceRegions,
			viewsByDay: Array.isArray(insights.viewsByDay) && insights.viewsByDay.length ? insights.viewsByDay : safeInsights.viewsByDay,
			genderSplit: {
				...safeInsights.genderSplit,
				...insights.genderSplit
			},
			ageGroups: Array.isArray(insights.ageGroups) && insights.ageGroups.length ? insights.ageGroups : safeInsights.ageGroups
		}
	};
};
var generateRandomReel = (index) => {
	const id = Date.now().toString() + "_" + index;
	const title = randomTitles[Math.floor(Math.random() * randomTitles.length)];
	const thumbnail = randomThumbs[Math.floor(Math.random() * randomThumbs.length)];
	const views = Math.floor(Math.random() * 5e6) + 1e4;
	const likes = Math.floor(views * (Math.random() * .15 + .02));
	const comments = Math.floor(likes * (Math.random() * .1 + .01));
	const shares = Math.floor(likes * (Math.random() * .2 + .05));
	const saves = Math.floor(likes * (Math.random() * .5 + .1));
	return {
		id,
		title,
		description: `${title} - Check this out! #viral #fyp`,
		tags: [
			"viral",
			"fyp",
			"trending"
		],
		thumbnail,
		duration: `0:${Math.floor(Math.random() * 50 + 10)}`,
		createdAt: (/* @__PURE__ */ new Date(Date.now() - Math.floor(Math.random() * 90) * 864e5)).toISOString().split("T")[0],
		music: "original sound",
		username: "@priya_creates",
		insights: {
			views,
			likes,
			comments,
			shares,
			saves,
			avgWatchTime: Math.floor(Math.random() * 40 + 5),
			totalPlayTime: Math.floor(views * .005),
			reachedAudience: Math.floor(views * .8),
			profileVisits: Math.floor(views * .03),
			followsFromPost: Math.floor(views * .003),
			watchedFull: 80,
			trafficSources: {
				forYouPage: Math.floor(Math.random() * 40 + 40),
				following: Math.floor(Math.random() * 20 + 5),
				profile: Math.floor(Math.random() * 10 + 2),
				search: Math.floor(Math.random() * 8 + 1),
				sounds: Math.floor(Math.random() * 5),
				hashtags: Math.floor(Math.random() * 5)
			},
			searchQueries: [
				{
					query: "peaky motivation",
					percentage: 50
				},
				{
					query: "peaky.motivation0",
					percentage: 25
				},
				{
					query: "peaky moti",
					percentage: 25
				}
			],
			audienceRegions: [
				{
					name: "India",
					percentage: 35
				},
				{
					name: "United States",
					percentage: 22
				},
				{
					name: "United Kingdom",
					percentage: 12
				},
				{
					name: "Pakistan",
					percentage: 8
				},
				{
					name: "Canada",
					percentage: 5
				},
				{
					name: "Australia",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 13
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: Math.floor(views * .15)
				},
				{
					day: "Tue",
					views: Math.floor(views * .2)
				},
				{
					day: "Wed",
					views: Math.floor(views * .18)
				},
				{
					day: "Thu",
					views: Math.floor(views * .15)
				},
				{
					day: "Fri",
					views: Math.floor(views * .12)
				},
				{
					day: "Sat",
					views: Math.floor(views * .1)
				},
				{
					day: "Sun",
					views: Math.floor(views * .1)
				}
			],
			genderSplit: {
				male: 40,
				female: 55,
				other: 5
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 15
				},
				{
					range: "18-24",
					percentage: 45
				},
				{
					range: "25-34",
					percentage: 25
				},
				{
					range: "35-44",
					percentage: 10
				},
				{
					range: "45+",
					percentage: 5
				}
			]
		}
	};
};
var formatNumber = (num) => {
	if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
	if (num >= 1e3) return (num / 1e3).toFixed(1) + "K";
	return num.toString();
};
var formatViewsDisplay = (num) => {
	if (num >= 1e6) return (Math.floor((num + 5e4) / 1e5) / 10).toFixed(1) + "M";
	if (num >= 1e3) return (Math.floor((num + 50) / 100) / 10).toFixed(1) + "K";
	return num.toString();
};
var generateMockReels = () => [
	{
		id: "1",
		title: "Morning routine 2024 ✨",
		description: "My productive morning routine that changed my life! Follow for more tips 🌅",
		tags: [
			"morningroutine",
			"productivity",
			"lifestyle",
			"viral"
		],
		thumbnail: thumb1_default,
		duration: "0:32",
		createdAt: "2024-12-15",
		music: "original sound - priya_creates",
		username: "@priya_creates",
		insights: {
			views: 124e4,
			likes: 89400,
			comments: 3200,
			shares: 12500,
			saves: 45e3,
			avgWatchTime: 24,
			totalPlayTime: 8267,
			reachedAudience: 98e4,
			profileVisits: 34e3,
			followsFromPost: 2800,
			watchedFull: 80,
			trafficSources: {
				forYouPage: 72,
				following: 12,
				profile: 8,
				search: 4,
				sounds: 2,
				hashtags: 2
			},
			audienceRegions: [
				{
					name: "India",
					percentage: 35
				},
				{
					name: "United States",
					percentage: 22
				},
				{
					name: "United Kingdom",
					percentage: 12
				},
				{
					name: "Canada",
					percentage: 8
				},
				{
					name: "Australia",
					percentage: 5
				},
				{
					name: "Germany",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 13
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: 18e4
				},
				{
					day: "Tue",
					views: 32e4
				},
				{
					day: "Wed",
					views: 28e4
				},
				{
					day: "Thu",
					views: 19e4
				},
				{
					day: "Fri",
					views: 12e4
				},
				{
					day: "Sat",
					views: 9e4
				},
				{
					day: "Sun",
					views: 6e4
				}
			],
			genderSplit: {
				male: 38,
				female: 58,
				other: 4
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 12
				},
				{
					range: "18-24",
					percentage: 42
				},
				{
					range: "25-34",
					percentage: 28
				},
				{
					range: "35-44",
					percentage: 12
				},
				{
					range: "45+",
					percentage: 6
				}
			]
		}
	},
	{
		id: "2",
		title: "Recipe: 5 min pasta 🍝",
		description: "The easiest pasta recipe you'll ever make! Save this for later 😋",
		tags: [
			"recipe",
			"pasta",
			"cooking",
			"food"
		],
		thumbnail: thumb2_default,
		duration: "0:45",
		createdAt: "2024-12-18",
		music: "Cupid - Twin Ver.",
		username: "@priya_creates",
		insights: {
			views: 56e4,
			likes: 42e3,
			comments: 1800,
			shares: 8900,
			saves: 67e3,
			avgWatchTime: 38,
			totalPlayTime: 5911,
			reachedAudience: 42e4,
			profileVisits: 12e3,
			followsFromPost: 1500,
			watchedFull: 75,
			trafficSources: {
				forYouPage: 65,
				following: 18,
				profile: 5,
				search: 7,
				sounds: 3,
				hashtags: 2
			},
			audienceRegions: [
				{
					name: "India",
					percentage: 28
				},
				{
					name: "United States",
					percentage: 25
				},
				{
					name: "Brazil",
					percentage: 15
				},
				{
					name: "Germany",
					percentage: 10
				},
				{
					name: "Canada",
					percentage: 5
				},
				{
					name: "Australia",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 12
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: 8e4
				},
				{
					day: "Tue",
					views: 95e3
				},
				{
					day: "Wed",
					views: 12e4
				},
				{
					day: "Thu",
					views: 1e5
				},
				{
					day: "Fri",
					views: 75e3
				},
				{
					day: "Sat",
					views: 5e4
				},
				{
					day: "Sun",
					views: 4e4
				}
			],
			genderSplit: {
				male: 32,
				female: 64,
				other: 4
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 8
				},
				{
					range: "18-24",
					percentage: 35
				},
				{
					range: "25-34",
					percentage: 38
				},
				{
					range: "35-44",
					percentage: 14
				},
				{
					range: "45+",
					percentage: 5
				}
			]
		}
	},
	{
		id: "3",
		title: "Dance challenge 💃🔥",
		description: "Tried this trending dance! How did I do? 😂 #dancechallenge",
		tags: [
			"dance",
			"challenge",
			"trending",
			"fyp"
		],
		thumbnail: thumb3_default,
		duration: "0:18",
		createdAt: "2024-12-20",
		music: "Espresso - Sabrina Carpenter",
		username: "@priya_creates",
		insights: {
			views: 32e5,
			likes: 245e3,
			comments: 8900,
			shares: 34e3,
			saves: 12e3,
			avgWatchTime: 15,
			totalPlayTime: 13333,
			reachedAudience: 28e5,
			profileVisits: 89e3,
			followsFromPost: 7800,
			watchedFull: 65,
			trafficSources: {
				forYouPage: 82,
				following: 8,
				profile: 3,
				search: 2,
				sounds: 4,
				hashtags: 1
			},
			audienceRegions: [
				{
					name: "United States",
					percentage: 30
				},
				{
					name: "India",
					percentage: 25
				},
				{
					name: "Philippines",
					percentage: 12
				},
				{
					name: "Indonesia",
					percentage: 10
				},
				{
					name: "Canada",
					percentage: 5
				},
				{
					name: "Australia",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 13
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: 5e5
				},
				{
					day: "Tue",
					views: 8e5
				},
				{
					day: "Wed",
					views: 65e4
				},
				{
					day: "Thu",
					views: 48e4
				},
				{
					day: "Fri",
					views: 38e4
				},
				{
					day: "Sat",
					views: 24e4
				},
				{
					day: "Sun",
					views: 15e4
				}
			],
			genderSplit: {
				male: 45,
				female: 50,
				other: 5
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 25
				},
				{
					range: "18-24",
					percentage: 45
				},
				{
					range: "25-34",
					percentage: 20
				},
				{
					range: "35-44",
					percentage: 7
				},
				{
					range: "45+",
					percentage: 3
				}
			]
		}
	},
	{
		id: "4",
		title: "Outfit of the day 👗",
		description: "Winter outfit inspo! Everything linked in bio ❄️✨",
		tags: [
			"ootd",
			"fashion",
			"winter",
			"style"
		],
		thumbnail: thumb4_default,
		duration: "0:22",
		createdAt: "2024-12-22",
		music: "original sound - fashionista",
		username: "@priya_creates",
		insights: {
			views: 78e4,
			likes: 56e3,
			comments: 2400,
			shares: 15e3,
			saves: 89e3,
			avgWatchTime: 19,
			totalPlayTime: 4117,
			reachedAudience: 62e4,
			profileVisits: 28e3,
			followsFromPost: 3200,
			watchedFull: 82,
			trafficSources: {
				forYouPage: 58,
				following: 22,
				profile: 10,
				search: 5,
				sounds: 1,
				hashtags: 4
			},
			audienceRegions: [
				{
					name: "United States",
					percentage: 32
				},
				{
					name: "United Kingdom",
					percentage: 18
				},
				{
					name: "India",
					percentage: 15
				},
				{
					name: "Australia",
					percentage: 10
				},
				{
					name: "Canada",
					percentage: 5
				},
				{
					name: "Germany",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 15
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: 11e4
				},
				{
					day: "Tue",
					views: 14e4
				},
				{
					day: "Wed",
					views: 16e4
				},
				{
					day: "Thu",
					views: 13e4
				},
				{
					day: "Fri",
					views: 1e5
				},
				{
					day: "Sat",
					views: 8e4
				},
				{
					day: "Sun",
					views: 6e4
				}
			],
			genderSplit: {
				male: 22,
				female: 74,
				other: 4
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 15
				},
				{
					range: "18-24",
					percentage: 48
				},
				{
					range: "25-34",
					percentage: 25
				},
				{
					range: "35-44",
					percentage: 9
				},
				{
					range: "45+",
					percentage: 3
				}
			]
		}
	},
	{
		id: "5",
		title: "Study with me 📚",
		description: "3 hour study session condensed! Let's ace those exams 💪",
		tags: [
			"studywithme",
			"study",
			"motivation"
		],
		thumbnail: thumb5_default,
		duration: "0:55",
		createdAt: "2024-12-25",
		music: "Lo-fi beats - ChillHop",
		username: "@priya_creates",
		insights: {
			views: 42e4,
			likes: 31e3,
			comments: 1200,
			shares: 5600,
			saves: 52e3,
			avgWatchTime: 42,
			totalPlayTime: 4900,
			reachedAudience: 35e4,
			profileVisits: 9800,
			followsFromPost: 1100,
			watchedFull: 88,
			trafficSources: {
				forYouPage: 55,
				following: 25,
				profile: 8,
				search: 8,
				sounds: 1,
				hashtags: 3
			},
			audienceRegions: [
				{
					name: "India",
					percentage: 40
				},
				{
					name: "United States",
					percentage: 18
				},
				{
					name: "United Kingdom",
					percentage: 10
				},
				{
					name: "South Korea",
					percentage: 8
				},
				{
					name: "Canada",
					percentage: 5
				},
				{
					name: "Australia",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 14
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: 7e4
				},
				{
					day: "Tue",
					views: 65e3
				},
				{
					day: "Wed",
					views: 75e3
				},
				{
					day: "Thu",
					views: 6e4
				},
				{
					day: "Fri",
					views: 55e3
				},
				{
					day: "Sat",
					views: 5e4
				},
				{
					day: "Sun",
					views: 45e3
				}
			],
			genderSplit: {
				male: 40,
				female: 55,
				other: 5
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 22
				},
				{
					range: "18-24",
					percentage: 50
				},
				{
					range: "25-34",
					percentage: 18
				},
				{
					range: "35-44",
					percentage: 7
				},
				{
					range: "45+",
					percentage: 3
				}
			]
		}
	},
	{
		id: "6",
		title: "My puppy 🐶❤️",
		description: "My dog being the cutest ever! Part 47 🥰",
		tags: [
			"pets",
			"dog",
			"cute",
			"animals"
		],
		thumbnail: thumb6_default,
		duration: "0:28",
		createdAt: "2024-12-28",
		music: "Happy - Pharrell Williams",
		username: "@priya_creates",
		insights: {
			views: 21e5,
			likes: 198e3,
			comments: 7200,
			shares: 45e3,
			saves: 32e3,
			avgWatchTime: 26,
			totalPlayTime: 15167,
			reachedAudience: 18e5,
			profileVisits: 56e3,
			followsFromPost: 5400,
			watchedFull: 78,
			trafficSources: {
				forYouPage: 78,
				following: 10,
				profile: 4,
				search: 3,
				sounds: 2,
				hashtags: 3
			},
			audienceRegions: [
				{
					name: "United States",
					percentage: 35
				},
				{
					name: "India",
					percentage: 20
				},
				{
					name: "Japan",
					percentage: 12
				},
				{
					name: "Brazil",
					percentage: 10
				},
				{
					name: "Canada",
					percentage: 5
				},
				{
					name: "Australia",
					percentage: 5
				},
				{
					name: "Others",
					percentage: 13
				}
			],
			viewsByDay: [
				{
					day: "Mon",
					views: 3e5
				},
				{
					day: "Tue",
					views: 45e4
				},
				{
					day: "Wed",
					views: 38e4
				},
				{
					day: "Thu",
					views: 35e4
				},
				{
					day: "Fri",
					views: 28e4
				},
				{
					day: "Sat",
					views: 2e5
				},
				{
					day: "Sun",
					views: 14e4
				}
			],
			genderSplit: {
				male: 35,
				female: 60,
				other: 5
			},
			ageGroups: [
				{
					range: "13-17",
					percentage: 18
				},
				{
					range: "18-24",
					percentage: 38
				},
				{
					range: "25-34",
					percentage: 25
				},
				{
					range: "35-44",
					percentage: 12
				},
				{
					range: "45+",
					percentage: 7
				}
			]
		}
	}
];
//#endregion
export { normalizeReelData as a, generateRandomReel as i, formatViewsDisplay as n, generateMockReels as r, formatNumber as t };
