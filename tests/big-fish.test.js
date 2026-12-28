// The alert for a big fish is given exactly once, also when the chat window is moved or resized
const { check } = require("./lib/check");
const { bigFish, draw, game, lastLines, readBigFish, readChat, ready, screen, startApp } = require("./lib/chat");

const talk = ["Bob: hello all", "Ann: hi there", "Cat: ready when you are", "Dan: lets start now", "Eve: going first",
	"Bob: nice one there", "Ann: thanks a lot", "Dan: well played team", "Eve: next one please", "Cat: on my way"]
	.map((text, i) => ({ text, time: "12:08:" + (10 + i) }));

const window = (lines, count = 8) => draw(lastLines(lines, count), { width: 420, left: 10, top: 20 });
const show = (...images) => game.screen = screen(1000, 700, images);

async function testMovedWindow() {
	const withFish = [...talk, { ...bigFish, time: "12:08:20" }];

	for (const [name, [count, x, y], [newCount, newX, newY]] of [
		["not moved", [5, 0, 300], [5, 0, 300]],
		["stretched down", [5, 0, 300], [9, 0, 300]],
		["higher", [5, 0, 300], [9, 0, 240]],
		["smaller", [9, 0, 240], [5, 0, 300]],
		["moved 18 px down", [8, 0, 300], [8, 0, 318]],
		["moved far away", [8, 0, 300], [8, 450, 20]]
	]) {
		for (const later of [false, true]) {
			const chat = await startApp();

			show([window(talk, count), x, y]);
			readBigFish(chat, 3);

			if (later) {
				show([window(talk, newCount), newX, newY]);
				readBigFish(chat, 25);
			}

			show([window(withFish, newCount), newX, newY]);
			readBigFish(chat, 25);
			check(`${name}, big fish ${later ? "later" : "at the same time"}`, chat.alerts() == 1, chat.alerts());
		}
	}
}

async function testSeveralWindows() {
	const left = (...lines) => window(["Bob: hello all", "Bob: good luck", ...lines]);
	const right = (...lines) => window(["Ann: hi there", "Ann: have fun", ...lines]);

	for (const [name, images] of [
		["one window", fish => [[right(...fish), 460, 300]]],
		["right one, lower", fish => [[left(), 0, 250], [right(...fish), 460, 300]]],
		["right one, same height", fish => [[left(), 0, 300], [right(...fish), 460, 300]]],
		["left one, same height", fish => [[left(...fish), 0, 300], [right(), 460, 300]]]
	]) {
		for (const quick of [false, true]) {
			const chat = await startApp();

			show(...images([]));
			readChat(chat, 2);

			if (quick) {
				chat.ffPollBigFish();
			}

			show(...images([bigFish]));

			if (quick) {
				chat.ffPollBigFish();
			}

			readChat(chat, 2);
			check(`${name}${quick ? ", with the quick check" : ""}`, chat.alerts() == 1, chat.alerts());
		}
	}
}

// In a nearly empty chat the big fish messages are most of the text, and only their times are different
async function testNearlyEmpty() {
	for (const count of [1, 2, 3]) {
		const chat = await startApp(), alerts = [];
		const lines = talk.slice(0, count), fish = time => ({ ...bigFish, time });

		for (const next of [[], [fish("12:09:00")], [fish("12:09:00"), fish("12:09:40")], [fish("12:09:00"), fish("12:39:40")],
			[fish("12:09:00"), fish("12:09:40")], [fish("12:09:00"), fish("12:09:40"), fish("12:10:30")]]) {
			show([window([...lines, ...next]), 0, 300]);
			readBigFish(chat, 15);
			alerts.push(chat.alerts());
		}

		check(`${count} other message${count > 1 ? "s" : ""}: one alert per big fish, also with a misread time`,
			alerts.join() == "0,1,2,2,2,3", alerts);
	}
}

(async () => {
	await ready();
	await testNearlyEmpty();
	await testMovedWindow();
	await testSeveralWindows();
})();
