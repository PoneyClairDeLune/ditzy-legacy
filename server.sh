#!/bin/bash
while : ; do
	deno run --allow-read --allow-write --allow-net --allow-env --unstable server.js "${@}"
done
exit
