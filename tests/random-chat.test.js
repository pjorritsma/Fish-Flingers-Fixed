// A busy chat with random messages, that is also scrolled up now and then. The same chat every time, so the numbers can be compared
const { check } = require("./lib/check");
const { bigFish, draw, game, readChat, ready, startApp } = require("./lib/chat");

const names = ["Bob", "Ann", "Cat", "Dan"];
const words = ["hello", "nice", "ready", "good", "going", "luck", "thanks", "well", "next", "start"];

// The words that players use, and the numbers in the app
const fish = [["trout", 5], ["cod", 2], ["bass", 1], ["pike", 3]];
const locations = [["lake", 1], ["beach", 3], ["river", 2], ["docks", 0]];

async function play(number) {
	const chat = await startApp();
	const history = [], timed = number % 2 == 0;
	let seed = number * 7919 + 1;

	const random = max => (seed = seed * 16807 % 2147483647) % max;
	const time = seconds => [seconds / 3600, seconds / 60 % 60, seconds % 60].map(v => String(Math.floor(v)).padStart(2, "0")).join(":");

	let clock = 43000 + random(9000), tip = random(16);

	// The tips take turns, so a tip that is found belongs to the last message with it
	const addMessage = function () {
		clock += random(9);

		const kind = random(12);
		const name = () => names[random(4)] + ": ", word = () => words[random(10)];
		const message = kind == 0 ? { ...bigFish } : { text: `${name()}${word()} ${word()} ${word()}` };

		if (kind > 0 && kind < 4) {
			tip = (tip + 5) % 16;
			message.tip = tip;
			message.text = `${name()}${fish[tip >> 2][0]} ${locations[tip % 4][0]}`;
		}

		if (timed) {
			message.time = time(clock);
		}

		history.push(message);
	};

	for (let i = 0; i < 14; i++) {
		addMessage();
	}

	const first = history.length, visible = new Map(), found = new Map();
	let scrolled = 0, repeated = 0;

	for (let read = 1; read <= 450; read++) {
		clock++;

		if (random(5) == 0) {
			for (let count = 1 + random(2); count > 0; count--) {
				addMessage();
				scrolled += scrolled ? 1 : 0;
			}
		}

		if (random(20) == 0) {
			scrolled = scrolled ? 0 : 1 + random(4);
		}

		const end = history.length - scrolled;

		game.screen = draw(history.slice(end - 10, end), { width: 420 });

		for (let i = Math.max(first, end - 10); i < end; i++) {
			if (history[i].tip !== undefined) {
				visible.set(i, (visible.get(i) || 0) + 1);
			}
		}

		const tips = readChat(chat).map(({ fishtype, location }) =>
			fish.findIndex(f => f[1] == fishtype) * 4 + locations.findIndex(l => l[1] == location));

		for (const tip of new Set(tips)) {
			const message = history.slice(0, end).findLastIndex(m => m.tip === tip);

			// The app gives a new tip at a few reads in a row
			if (message < first || read - (found.get(message) ?? read) > 4) {
				repeated++;
			}

			found.set(message, read);
		}
	}

	const readable = [...visible].filter(([, reads]) => reads >= 4).map(([message]) => message);

	return { tips: readable.length, missed: readable.filter(message => !found.has(message)).length, repeated, alerts: chat.alerts(),
		bigFish: history.slice(first).filter(message => message.text == bigFish.text).length };
}

(async () => {
	await ready();

	// Tips that come in while the chat is scrolled up are missed. These are the numbers of v31, lower them after an improvement
	for (const [number, limit] of [[1, 7], [2, 5], [3, 1], [4, 7]]) {
		const result = await play(number);

		check(`chat ${number}: nothing repeated`, result.repeated == 0 && result.alerts <= result.bigFish, result);
		check(`chat ${number}: at most ${limit} tips missed`, result.tips > 20 && result.missed <= limit, result.missed);
	}
})();
