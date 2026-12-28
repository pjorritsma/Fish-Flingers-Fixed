// Tips from other players are found, and only once
const { check, known } = require("./lib/check");
const { alt1File, oldChatImages } = require("./lib/download");
const { bigFish, cod, decode, draw, fonts, game, hasTip, lastLines, readChat, ready, screen, startApp, toImage, trout } =
	require("./lib/chat");

const tip = "Ann: trout lake";
const talk = [["12:08:01", "Bob: hello all"], ["12:08:02", "Ann: hi there"], ["12:08:03", "Bob: good luck"],
	["12:08:09", "Cat: ready when you are"], ["12:08:12", "Dan: lets start now"], ["12:08:15", "Eve: going first"],
	["12:08:18", "Bob: nice one there"], ["12:08:22", "Ann: thanks a lot"], ["12:08:25", "Dan: well played team"],
	["12:08:28", "Eve: next one please"]].map(([time, text]) => ({ time, text }));

const show = (lines, count = 10, options) => game.screen = draw(lastLines(lines, count), options);

async function testFonts() {
	for (const [name, font] of Object.entries(fonts)) {
		const chat = await startApp();

		show(talk, 10, { font });
		readChat(chat, 3);
		show([...talk, { time: "12:09:30", text: tip }], 10, { font });

		const tips = readChat(chat, 5);

		check("font " + name, hasTip(tips, trout), tips);
	}
}

async function testRepeatedLines() {
	const line = "Some player: gz gz gz gz";

	for (const [name, last] of [["tip", tip], ["big fish", bigFish]]) {
		const chat = await startApp();

		show(Array(10).fill(line));
		readChat(chat, 2);
		show([...Array(9).fill(line), last]);

		const tips = readChat(chat, 3);

		check(`the same message many times, then a ${name}`, last == tip ? hasTip(tips, trout) : chat.alerts() == 1, tips);
	}
}

async function testScrolling() {
	const chat = await startApp();
	const lines = [...talk, { time: "12:09:30", text: tip }];

	show(talk, 8);
	readChat(chat, 3);
	show(lines, 8);

	const first = readChat(chat, 4);

	show(lines.slice(0, 8), 8);
	readChat(chat, 4);
	show(lines, 8);

	const second = readChat(chat, 4);

	check("scrolling back gives no second tip", hasTip(first, trout) && !second.length, [first, second]);
}

// The time of a message is sometimes misread
async function testMisreadTimes() {
	const misread = time => ({ time, text: "Cat: thanks you too" });
	const news = [{ time: "12:09:20", text: tip }, { time: "12:09:21", ...bigFish }];

	for (const time of ["12:38:31", "29:10:31", "12:68:31"]) {
		for (const stays of [true, false]) {
			const chat = await startApp();
			const line = misread(stays ? time : "12:08:31");

			show(talk);
			readChat(chat, 3);
			show([...talk, misread(time)]);
			readChat(chat, 5);
			show([...talk, line]);
			readChat(chat, 3);
			show([...talk, line, ...news]);

			let tips = readChat(chat, 4);
			const name = `time misread as ${time}${stays ? "" : ", read right later"}: `;

			check(name + "next tip and big fish", hasTip(tips, trout) && chat.alerts() == 1, [tips, chat.alerts()]);

			show([...talk, line, ...news, { time: "12:09:40", text: "Ann: cod beach" }]);
			tips = readChat(chat, 4);
			check(name + "the tip after it", hasTip(tips, cod) && !hasTip(tips, trout), tips);
		}
	}

	const chat = await startApp(), start = talk.slice(0, 3);

	show(start);
	readChat(chat, 2);
	show([...start, misread("12:38:04")]);
	readChat(chat, 2);
	show([...start, misread("12:08:04"), { time: "12:08:20", text: tip }]);
	known("tip in the same second as the misread time is corrected", hasTip(readChat(chat, 3), trout));
}

async function testOldFont() {
	for (const file of oldChatImages) {
		const chat = await startApp(), image = toImage(await decode(await alt1File(file)));
		const showAt = lines => game.screen = screen(image.width + 900, Math.max(image.height, 520),
			[[draw(lastLines(lines, 10), { width: 560 }), image.width + 20, 30]]);

		game.screen = image;
		readChat(chat, 2);

		const usedOldFont = chat.ffChat.readers && !chat.ffChat.readers[0].readNew;

		showAt(["Ann: lower text", "Ann: more lower"]);
		readChat(chat, 25);
		showAt(["Ann: lower text", "Ann: more lower", tip]);

		const tips = readChat(chat, 3);

		check("older font, then the current one: " + file.split("/").pop(), usedOldFont && hasTip(tips, trout), tips);
	}
}

(async () => {
	await ready();
	await testFonts();
	await testRepeatedLines();
	await testScrolling();
	await testMisreadTimes();
	await testOldFont();

	const chat = await startApp();
	const wrong = ["Ann: trouble at the lake", "Ann: code for the beach", "Ann: base near the river", "Ann: spike at the docks"]
		.filter(text => chat.ffParseChat(text).length);

	check("words that look like a fish are no tip", !wrong.length, wrong);
})();
