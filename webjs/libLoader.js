"use strict";

let loadEnd = function () {
	console.info("Loaded \"${src}\".".replace("${src}", this.src));
};
let loadError = function () {
	console.error("Failed loading \"${src}\".".replace("${src}", this.src))
};

fetch("./libsTree.txt").then((response) => {
	return response.text();
}).then((loadList) => {
	loadList.split("\n").forEach(function (e) {
		if (e.trim().length > 0) {
			let scriptLoader = document.createElement("script");
			scriptLoader.src = e;
			scriptLoader.addEventListener("error", loadError);
			scriptLoader.addEventListener("load", loadEnd);
			console.warn("Started loading \"${src}\" ...".replace("${src}", e));
			document.head.appendChild(scriptLoader);
		};
	});
});
