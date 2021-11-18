"use strict";
const port = 8085;

/*
This repeater is just a very simple WebSocket server that sends back what it received, nothing more. Perfect for debugging the meek bridge though!
Configurations are defined as constants. Run the repeater via repeater.sh to avoid entering a lengthy command.
*/

let httpServer = async function (listenerObject) {
	for await (const remoteRequest of Deno.serveHttp(listenerObject)) {
		if (remoteRequest?.request?.headers?.has("Upgrade")) {
			console.info(`Upgrade request received! Upgrading to WebSocket... ${(new Date()).toJSON()}`);
			const {socket, response} = Deno.upgradeWebSocket(remoteRequest.request);
			socket.binaryType = "arraybuffer";
			socket.onopen = function () {
				socket.send(`Welcome to the WebSocket repeater, a simple echo chamber for testing WebSocket connections out! Current time: ${(new Date()).toJSON()}`);
			};
			socket.onclose = function () {
				console.info(`WebSocket closed. ${(new Date()).toJSON()}`);
			};
			socket.onerror = function (err) {
				console.info(`WebSocket error: ${err.stack}`);
			};
			socket.onmessage = function (msg) {
				socket.send(msg.data);
			};
			remoteRequest.respondWith(response);
		} else {
			console.info(`Normal request received! ${(new Date()).toJSON()}`);
			remoteRequest.respondWith(new Response("This is a WebSocket message echo chamber. You will receive what you sent, mostly."));
		};
	};
};

for await (const listener of Deno.listen({port: port})) {
	httpServer(listener);
};
