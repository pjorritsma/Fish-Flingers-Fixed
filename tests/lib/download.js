// Test material made by others is not in this repository. It is downloaded once, always the same version
const fs = require("fs"), path = require("path");

const folder = path.join(__dirname, "..", "downloads");
const alt1Files = "https://raw.githubusercontent.com/skillbert/alt1/5ed3a2d8f1759f1f361bc56abafe9d1d7866e28c/";

// Screenshots with the older chat font
const oldChatImages = ["activeborder", "clanchat"].map(name => "tests/chatbox/imgs/" + name + ".data.png");

async function download(url, name) {
	const file = path.join(folder, name);

	if (!fs.existsSync(file)) {
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error("Can't download " + url + ": " + response.status);
		}

		// Tests run at the same time, so a file must not be visible before it is complete
		const temporary = file + "." + process.pid;

		fs.mkdirSync(folder, { recursive: true });
		fs.writeFileSync(temporary, Buffer.from(await response.arrayBuffer()));

		try {
			fs.renameSync(temporary, file);
		}
		catch (error) {
			fs.rmSync(temporary, { force: true });

			// Another test was faster
			if (!fs.existsSync(file)) {
				throw error;
			}
		}
	}

	return fs.readFileSync(file);
}

// A file from the Alt1 libraries
const alt1File = file => download(alt1Files + file, path.basename(file));

module.exports = { alt1File, oldChatImages };
