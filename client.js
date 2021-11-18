"use strict";

import {} from "./libs/lightfelt/sys/stdio.js";
import {} from "{workDir}/libs/lightfelt/spec/ip.js";

let debugMode = true, workDir = Deno.env.get("PWD"), jsConfig = {listen:8081,allowedIPs:["127.0.0.0/8"]};
let serverListen, httpServer;

console.log(`Current directory: ${workDir}`);
{
	let configText = "";
	try {
		configText = await Deno.readTextFile(`${workDir}/client.json`);
		jsConfig = JSON.parse(configText);
		console.log("Configuration loaded.");
	} catch (err) {
		console.error(`Error reading configuration: ${err.stack}`);
	};
};

serverListen = Deno.listen({hostname: "localhost", port: jsConfig.listen || 8081, transport: "tcp"});
httpServer = Deno.serveHttp()
