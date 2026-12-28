// Runs the app in a real browser, with an Alt1 that shows a game screen made by the test
const fs = require("fs"), http = require("http"), os = require("os"), path = require("path");
const { spawn } = require("child_process");
const { ready } = require("./chat");

const root = path.join(__dirname, "..", "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".mp3": "audio/mpeg",
	".json": "application/json" };

const programs = [
	process.env.BROWSER_PATH,
	"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
	"C:/Program Files/Microsoft/Edge/Application/msedge.exe",
	"C:/Program Files/Google/Chrome/Application/chrome.exe",
	"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
	"/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"
];

// __screen is the game window, __overlays everything that was drawn on the game: [group, text, color, x, y, time]
const fakeAlt1 = `
	window.__screen = { width: 10, height: 10, data: new Uint8ClampedArray(400) };
	window.__overlays = [];

	window.alt1 = {
		version: "1.6.0", versionint: 1006000, maxtransfer: 4000000, skinName: "default", permissionPixel: true, permissionInstalled: true,
		get rsWidth() { return __screen.width; }, get rsHeight() { return __screen.height; }, rsX: 0, rsY: 0, events: {},
		identifyAppUrl() {}, overLayRect() { return true; }, overLayFreezeGroup() {}, overLayContinueGroup() {},
		overLaySetGroup(group) { this.group = group; },
		overLayClearGroup(group) { __overlays.push(["clear", group]); },
		overLayTextEx(text, color, size, x, y, time) { __overlays.push([this.group, text, color >>> 0, x, y, time]); return true; },
		setTooltip(text) { window.__tooltip = text; return true; }, clearTooltip() { window.__tooltip = ""; },
		capture(x, y, width, height) {
			const part = new Uint8ClampedArray(width * height * 4);

			for (let row = Math.max(0, -y); row < height && y + row < __screen.height; row++) {
				for (let column = Math.max(0, -x); column < width && x + column < __screen.width; column++) {
					const from = ((y + row) * __screen.width + x + column) * 4;
					part.set(__screen.data.subarray(from, from + 4), (row * width + column) * 4);
				}
			}

			return part;
		},
		bindRegion(x, y) { this.region = [x, y]; return window.__noGame ? 0 : 1; },
		bindGetRegionBuffer(handle, x, y, width, height) { return this.capture(this.region[0] + x, this.region[1] + y, width, height); }
	};`;

const sleep = time => new Promise(resolve => setTimeout(resolve, time));

async function startBrowser({ withAlt1 = true } = {}) {
	await ready();

	const program = programs.find(file => file && fs.existsSync(file));

	if (!program) {
		throw new Error("No Edge or Chrome found, set BROWSER_PATH to the program");
	}

	const server = http.createServer((request, response) => {
		const file = path.join(root, path.normalize(decodeURIComponent(request.url.split("?")[0])));

		if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
			response.writeHead(404);
			return response.end();
		}

		response.writeHead(200, { "content-type": types[path.extname(file)] || "text/plain" });
		fs.createReadStream(file).pipe(response);
	});

	await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));

	const profile = fs.mkdtempSync(path.join(os.tmpdir(), "fishflingers-test-"));
	const browser = spawn(program, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run",
		"--autoplay-policy=no-user-gesture-required", "about:blank"], { stdio: "ignore" });

	process.on("exit", () => browser.kill());

	// The browser writes the port that it chose to this file
	const portFile = path.join(profile, "DevToolsActivePort");
	let page = null;

	for (let i = 0; i < 100 && !page; i++) {
		await sleep(200);

		try {
			const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
			page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(target => target.type == "page");
		}
		catch { }
	}

	const socket = new WebSocket(page.webSocketDebuggerUrl);
	const waiting = {}, errors = [];
	let id = 0, loaded = () => { };

	await new Promise(resolve => socket.onopen = resolve);

	socket.onmessage = function (event) {
		const { id, method, params, result, error } = JSON.parse(event.data);

		if (id) {
			waiting[id](error ? { error } : result);
			delete waiting[id];
		}
		else if (method == "Page.loadEventFired") {
			loaded();
		}
		else if (method == "Runtime.exceptionThrown") {
			errors.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text);
		}
	};

	const send = (method, params = {}) => new Promise(resolve => {
		waiting[++id] = resolve;
		socket.send(JSON.stringify({ id, method, params }));
	});

	// Runs code in the page and returns its result
	async function run(code) {
		const { result, exceptionDetails, error } = await send("Runtime.evaluate",
			{ expression: code, returnByValue: true, awaitPromise: true, userGesture: true });

		if (exceptionDetails || error) {
			throw new Error((exceptionDetails?.exception?.description || error?.message || exceptionDetails.text) + "\n  in: " + code.slice(0, 200));
		}

		return result.value;
	}

	// Waits until code in the page returns something true, returns false if that takes too long
	async function waitFor(code, time = 10000) {
		const end = Date.now() + time;

		while (Date.now() < end) {
			if (await run(`Boolean(${code})`)) {
				return true;
			}

			await sleep(100);
		}

		return false;
	}

	async function open(file) {
		const isLoaded = new Promise(resolve => loaded = resolve);

		await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/${file}` });
		await isLoaded;
	}

	const resize = (width, height) =>
		send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });

	// Shows a screen (ImageData) as the game window
	async function show(image) {
		await run(`{
			const text = atob("${Buffer.from(image.data.buffer, image.data.byteOffset, image.data.byteLength).toString("base64")}");
			const data = new Uint8ClampedArray(text.length);

			for (let i = 0; i < text.length; i++) {
				data[i] = text.charCodeAt(i);
			}

			window.__screen = { width: ${image.width}, height: ${image.height}, data };
		} 0`);
	}

	async function close() {
		await send("Browser.close");
		server.close();
		socket.close();

		// The browser needs a moment to release its files
		for (let i = 0; i < 20 && fs.existsSync(profile); i++) {
			await sleep(200);

			try {
				fs.rmSync(profile, { recursive: true, force: true });
			}
			catch { }
		}
	}

	await send("Runtime.enable");
	await send("Page.enable");
	await resize(500, 700);

	if (withAlt1) {
		await send("Page.addScriptToEvaluateOnNewDocument", { source: fakeAlt1 });
	}

	return { close, errors, open, run, show, waitFor };
}

// Runs a test and closes the browser after it, errors in the page make the test fail
async function testApp(options, test) {
	const { check } = require("./check");
	const browser = await startBrowser(options);

	try {
		await test(browser);
		check("no errors in the page", !browser.errors.length, browser.errors.slice(0, 5));
	}
	finally {
		await browser.close();
	}
}

module.exports = { sleep, testApp };
