#!/bin/bash
while : ; do
	deno run --allow-read --allow-write --allow-net --unstable index.js "${@}"
done
exit
