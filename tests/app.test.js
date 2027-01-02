// The real app in a browser: the solver in the simulator, and the chat with an Alt1 that shows a game screen made here
const path = require("path");
const { createCanvas, loadImage } = require("canvas");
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

// The game can draw its interface bigger or smaller, the app can't read that and has to say so
async function testScaledInterface({ open, run, show, waitFor }) {
	const title = await loadImage(path.join(__dirname, "..", "ffdiscoveredanchor.data.png"));
	const showTitle = percent => {
		const canvas = createCanvas(900, 600), context = canvas.getContext("2d");

		context.fillStyle = "rgb(60, 90, 50)";
		context.fillRect(0, 0, 900, 600);
		context.fillStyle = "rgb(28, 26, 22)";
		context.fillRect(200, 180, 500, 300);

		if (percent) {
			context.drawImage(title, 300, 200, title.width * percent / 100, title.height * percent / 100);
		}

		return show(context.getImageData(0, 0, 900, 600));
	};
	const press = () => run(`[...document.querySelectorAll(".menubutton")].find(button => button.innerText == "Read Ratings window").click()`);
	const message = () => run(`document.querySelector("#msgpanel .msgtitle")?.innerText + ": " + document.querySelector("#msgpanel")?.innerText`);

	await open("index.html");
	await waitFor(`[...document.querySelectorAll(".menubutton")].some(button => button.innerText == "Read Ratings window")`);

	for (const percent of [125, 200, 80]) {
		await showTitle(percent);
		await press();
		await waitFor(`/is scaled/.test(document.querySelector("#msgpanel")?.innerText)`, 8000);
		check(`Ratings window at ${percent}%: says that the interface is scaled`, (await message()).includes(`about ${percent}%`), await message());
		await run(`document.querySelector("#msgpanel").remove()`);
	}

	await showTitle(0);
	await press();
	await sleep(4000);
	check("no Ratings window: the normal message", (await message()).startsWith("Could not find the Ratings window"), await message());

	await showTitle(100);
	await press();
	await sleep(2000);
	check("Ratings window at 100%: not called scaled", !/is scaled|Could not find/.test(await message()), await message());
}

testApp({ withAlt1: false }, testSolver).then(() => testApp({}, testChat)).then(() => testApp({}, testScaledInterface));
