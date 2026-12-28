// Prints the result of a check. A failed one makes the test file fail, but the checks after it still run
function check(name, passed, info) {
	if (!passed) {
		process.exitCode = 1;
	}

	console.log(passed ? "ok  " : "FAIL", name, info === undefined ? "" : JSON.stringify(info));
}

// A problem that is already known. It's shown, but doesn't make the tests fail
function known(name, passed, info) {
	console.log(passed ? "solved" : "known ", name, info === undefined ? "" : JSON.stringify(info));
}

module.exports = { check, known };
