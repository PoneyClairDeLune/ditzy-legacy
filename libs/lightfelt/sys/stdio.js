"use strict";

self.Stdio = {};
if (self.Deno) {} else {
	Stdio.out = function (text) {
		console.info(text);
	};
	Stdio.err = function (text) {
		console.error(text);
	};
};

self.Logging = {};
