// The real app in a browser: the solver in the simulator, and the chat with an Alt1 that shows a game screen made here
const { check } = require("./lib/check");
const { bigFish, draw, lastLines, screen } = require("./lib/chat");
const { sleep, testApp } = require("./lib/browser");

async function testSolver({ open, run, waitFor }) {
	for (let game = 1; game <= 4; game++) {
		await open("index.html?test&hist");
		await waitFor(`document.querySelector("input[value='Test Catch']")`);

		const catches = await run(`(async () => {
			let catches = 0;

			while (catches < 60 && !/All fish have been found/i.test(document.body.innerText)) {
				document.querySelector("input[value='Test Catch']").click();
				catches++;
				await new Promise(resolve => setTimeout(resolve, 20));
			}

			return catches;
		})()`);

		check(`simulated game ${game} is solved, catches`, catches > 5 && catches < 60, catches);
	}
}

async function testChat({ open, run, show, waitFor }) {
	const window = lines => draw(lastLines(lines, 8), { width: 420, left: 10, top: 20 });
	const showChats = (left, right, x, y) => show(screen(1100, 700, [
		[window(["Bob: hello all", "Bob: good luck", ...left]), 0, 300],
		[window(["Ann: hi there", "Ann: have fun", ...right]), x, y]
	]).toData());
	const readers = () => run("(ffChat.readers || []).length");

	await open("index.html");
	await showChats([], [], 460, 300);
	check("both chats are found", await waitFor("(ffChat.readers || []).length == 2", 15000), await readers());

	// Both have to be read once before something can be new
	await sleep(2500);
	await showChats(["Bob: trout next"], ["Ann: the lake is nice", bigFish], 460, 300);
	check("big fish alert", await waitFor("ffBigFish.active", 5000));

	await run("ffBigFishStop()");
	await showChats([], ["Ann: the lake is nice", bigFish], 500, 120);
	await sleep(12500);
	check("window moved: no alert for the old message", !(await run("ffBigFish.active")));

	await showChats([], ["Ann: the lake is nice", bigFish, "Ann: got it", bigFish], 500, 120);
	check("window moved: alert for the next one", await waitFor("ffBigFish.active", 5000));
	check("window moved: still two readers", await readers() == 2, await readers());
}

testApp({ withAlt1: false }, testSolver).then(() => testApp({}, testChat));
