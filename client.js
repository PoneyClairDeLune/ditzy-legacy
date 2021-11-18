"use strict";

import {softwareVersion as appVersion, softwareName as appName} from "./mutuals/manifest.mod.js";
import {} from "./libs/lightfelt/sys/stdio.js";
import {} from "./libs/lightfelt/spec/ip.js";

console.info(`\n${appName} v${appVersion}\n`);

let debugMode = true, workDir = Deno.env.get("PWD"), jsConfig = {listen:8081,allowedIPs:["127.0.0.0/8"]};
let serverListen, httpServer;

console.info(`Current directory: ${workDir}`);
{
	let configText = "";
	try {
		configText = await Deno.readTextFile(`${workDir}/client.json`);
		jsConfig = JSON.parse(configText);
		console.info("Configuration loaded.");
	} catch (err) {
		console.error(`Error reading configuration: ${err.stack}`);
	};
};

serverListen = Deno.listen({hostname: "localhost", port: jsConfig.listen || 8081, transport: "tcp"});
httpServer = Deno.serveHttp();
