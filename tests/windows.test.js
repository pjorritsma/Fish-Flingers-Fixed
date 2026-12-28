// Several chat windows, that are moved, resized, covered or closed during the game
const { check } = require("./lib/check");
const { alt1, bigFish, cod, draw, fonts, game, hasTip, lastLines, readChat, ready, screen, startApp, toImage, trout } =
	require("./lib/chat");

const tip = "Ann: trout lake";
const window = (lines, count = 8, width = 420) => draw(lastLines(lines, count), { width, left: 10, top: 20 });
const show = (...images) => game.screen = screen(1000, 700, images);

async function testSideBySide() {
	const chat = await startApp();
	const left = (...lines) => [window(["Bob: hello all", "Bob: good luck", ...lines]), 0, 300];
	const right = (...lines) => [window(["Ann: hi there", "Ann: have fun", ...lines]), 460, 300];

	show(left(), right());

	let areas = chat.ffFindChatAreas(game.screen);

	check("two windows next to each other", areas.length == 2 && areas.every(area => area.w < 450), areas);

	show([window(["Cat: small one", "Cat: hey"], 4, 200), 0, 20], left());
	areas = chat.ffFindChatAreas(game.screen).sort((a, b) => a.y - b.y);
	check("narrow window above a wide one", areas.length == 2 && areas[0].h < 150, areas);

	show(left(), right());
	readChat(chat, 2);
	show(left("Bob: trout next"), right("Ann: the lake is nice"));

	let tips = readChat(chat, 2);

	check("no tip from the words of two messages", !tips.length, tips);

	const other = await startApp();

	show(left(), right());
	readChat(other, 2);
	show(left("Bob: is there more"), right(tip));
	tips = readChat(other, 2);
	check("tip in the right window", hasTip(tips, trout), tips);
	show(left("Bob: is there more"), right(tip, bigFish));
	readChat(other, 1);
	check("big fish in the right window", other.alerts() == 1, other.alerts());
}

async function testMovedWindow() {
	const upper = [window(["Bob: upper text", "Bob: more text"]), 0, 0];
	const lower = (x, y, ...lines) => [window(["Ann: lower text", "Ann: more lower", ...lines]), x, y];

	for (const [name, before, after] of [
		["one of two moved", [upper, lower(0, 300)], (...lines) => [upper, lower(200, 400, ...lines)]],
		["one of two moved a little", [upper, lower(0, 300)], (...lines) => [upper, lower(0, 318, ...lines)]],
		["the only one moved", [lower(0, 300)], (...lines) => [lower(200, 400, ...lines)]],
		["opened later", [upper], (...lines) => [upper, lower(0, 300, ...lines)]]
	]) {
		const chat = await startApp(), windows = after().length;

		show(...before);
		readChat(chat, 2);
		show(...after());
		readChat(chat, 30);
		show(...after(tip, bigFish));

		const tips = readChat(chat, 3);

		check(`${name}: tip and big fish`, hasTip(tips, trout) && chat.alerts() == 1 && chat.ffChat.readers.length == windows,
			[tips, chat.alerts(), chat.ffChat.readers.length]);
	}

	let chat = await startApp();

	show(upper, lower(0, 300));
	readChat(chat, 2);
	show(upper, lower(200, 400, tip, bigFish));

	let tips = readChat(chat, 14);

	check("messages during the move", hasTip(tips, trout) && chat.alerts() == 1, [tips, chat.alerts()]);

	chat = await startApp();
	show(upper, lower(0, 300));
	readChat(chat, 2);
	show(upper);
	readChat(chat, 40);
	show(upper, lower(0, 300, tip));
	tips = readChat(chat, 2);
	check("covered for 40 s", hasTip(tips, trout), tips);
	show(upper);
	readChat(chat, 90);
	check("closed window is forgotten", chat.ffChat.readers.length == 1, chat.ffChat.readers.length);
}

// The only window is resized or moved, with the tip at the same time or later
async function testResizedWindow() {
	const talk = ["Bob: hello all", "Ann: hi there", "Cat: ready when you are", "Dan: lets start now", "Eve: going first",
		"Bob: nice one there", "Ann: thanks a lot", "Dan: well played team", "Eve: next one please", "Cat: on my way"];

	for (const timed of [true, false]) {
		const at = (lines, count, x, y) => [[window(lines.map((text, i) => timed ? { text, time: "12:08:" + (10 + i) } : { text }), count), x, y]];
		const first = [...talk, tip], second = [...first, "Bob: cod beach"];

		for (const [name, before, steps] of [
			["not moved", at(talk, 8, 0, 300), [[at(first, 8, 0, 300), trout]]],
			["higher", at(talk, 5, 0, 300), [[at(first, 9, 0, 240), trout]]],
			["higher, tip later", at(talk, 5, 0, 300), [[at(talk, 9, 0, 240), null], [at(first, 9, 0, 240), trout]]],
			["smaller", at(first, 9, 0, 240), [[at(second, 5, 0, 300), cod]]],
			["stretched down", at(talk, 5, 0, 300), [[at(first, 9, 0, 300), trout]]],
			["stretched down, tip later", at(talk, 5, 0, 300), [[at(talk, 9, 0, 300), null], [at(first, 9, 0, 300), trout]]],
			["moved far away", at(talk, 8, 0, 300), [[at(first, 8, 450, 20), trout]]],
			["moved 18 px, no second tip", at(first, 8, 0, 300), [[at(first, 8, 0, 318), null]]]
		]) {
			const chat = await startApp(), found = [];

			show(...before);
			readChat(chat, 3);

			for (const [position] of steps) {
				show(...position);
				found.push([...new Set(readChat(chat, 25).map(t => t.fishtype))].join());
			}

			check(`${timed ? "timed" : "untimed"}, ${name}`, found.join("/") == steps.map(([, t]) => t ? t.fishtype : "").join("/"), found);
		}
	}
}

async function testUnreadable() {
	const talk = ["Bob: hello all", "Ann: hi there", "Bob: good luck"];
	let chat = await startApp();

	game.screen = draw(lastLines(talk, 10));
	readChat(chat, 2);
	game.broken = true;
	readChat(chat, 12);
	game.broken = false;
	show([draw(lastLines(talk, 10)), 90, 70]);
	readChat(chat, 17);
	show([draw(lastLines([...talk, tip], 10)), 90, 70]);

	let tips = readChat(chat, 2);

	check("capture failed, found again at another place", hasTip(tips, trout), tips);

	// Covered by something busy
	chat = await startApp();
	game.screen = draw(lastLines(talk, 10));
	readChat(chat, 2);

	const noise = new alt1.ImageData(game.screen.width, game.screen.height);
	const times = [];
	let seed = 7;

	for (let i = 0; i < noise.data.length; i++) {
		seed = seed * 16807 % 2147483647;
		noise.data[i] = i % 4 == 3 ? 255 : seed % 256;
	}

	game.screen = toImage(noise);

	for (let i = 0; i < 40; i++) {
		const start = performance.now();
		readChat(chat);
		times.push(Math.round(performance.now() - start));
	}

	// The limit is far above the normal 90 ms, other tests run at the same time
	const middle = times.sort((a, b) => a - b)[20];

	check("covered: reading doesn't take long, ms", middle < 300, [middle, times[39]]);

	game.screen = draw(lastLines(talk, 10));
	readChat(chat, 8);
	game.screen = draw(lastLines([...talk, tip, bigFish], 10));
	tips = readChat(chat, 3);
	check("covered: tip and big fish after it", hasTip(tips, trout) && chat.alerts() == 1, [tips, chat.alerts()]);

	// Finding the lines again when only one position is tried per read, like on a slow computer
	chat = await startApp();
	chat.setSearchTime(0);
	game.screen = draw(lastLines(talk, 8));
	readChat(chat, 3);

	const reader = chat.ffChat.readers[0], good = reader.offset;
	let worst = 0;

	for (let offset = 0; offset < reader.font.line; offset++) {
		if (offset == good) {
			continue;
		}

		Object.assign(reader, { offset, lost: false, searched: 0, possible: [] });

		let reads = 0;

		do {
			reader.readNew(game.screen);
		} while (reader.offset != good && ++reads < 90);

		worst = Math.max(worst, reads);
	}

	check("slow computer: most reads to find the lines", worst <= 25, worst);
}

(async () => {
	await ready();
	await testSideBySide();
	await testMovedWindow();
	await testResizedWindow();
	await testUnreadable();
})();
