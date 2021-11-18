"use strict";

self.NetworkAddress = class NetworkAddress {};
NetworkAddress.IPNumber = class IPNumber extends Array {
	#bitLength = 0n;
	constructor(input) {
		super(input);
		let upThis = this;
		switch (input.constructor) {
			case Uint8Array:
			case Uint8ClampedArray: {
				upThis.#bitLength = 8n;
				for (let pos = 0; pos < 4; pos ++) {
					upThis[pos] = BigInt(input[pos]);
				};
				break;
			};
			case Uint16Array: {
				upThis.#bitLength = 16n;
				for (let pos = 0; pos < 8; pos ++) {
					upThis[pos] = BigInt(input[pos]);
				};
				break;
			};
			default: {
				throw(new TypeError("Unknown protocol"));
			};
		};
	};
	valueOf() {
		let biresult = 0n, biaLength = BigInt(this.length);
		for (let pos = 0n; pos < biaLength; pos ++) {
			biresult += this[pos] << this.#bitLength * (biaLength - pos - 1n);
		};
		return biresult;
	};
	toString() {
		return this.valueOf().toString();
	};
};
NetworkAddress.IPv4 = class IPv4 {
	#address = new Uint8ClampedArray(4);
	constructor(iAddress) {
		let upThis = this;
		switch (iAddress.constructor) {
			case String: {
				iAddress.split(".").forEach(function (e, i) {
					if (i < 4) {
						upThis.#address[i] = Number.parseInt(e.trim());
					};
				});
				break;
			};
			case BigInt: {
				iAddress = Number(iAddress % 4294967296n);
			};
			case Number: {
				let times = 4;
				while (times > 0) {
					times --;
					upThis.#address[times] = Math.floor(iAddress % 256);
					iAddress /= 256;
				};
				break;
			};
			case Array: {
				iAddress.forEach(function (e, i) {
					if (i < 4) {
						let currentValue = 0;
						if (e.constructor == String) {
							currentValue = Number.parseFloat(e);
						} else if (e.constructor == BigInt) {
							currentValue = Number(e);
						} else if (e.constructor == Number) {
							currentValue = e;
						};
						upThis.#address[i] = currentValue;
					};
				});
			};
			case Uint8Array:
			case Uint8ClampedArray: {
				iAddress.forEach(function (e, i) {
					if (i < 4) {
						upThis.#address[i] = e;
					};
				});
				break;
			};
			default: {
				throw(new TypeError("Only strings, numbers and arrays are allowed"));
			};
		};
	};
	valueOf(useInt) {
		let intres = 0;
		for (let pos = 0; pos < 4; pos ++) {
			this.#address[pos];
		};
		return (new NetworkAddress.IPNumber(this.#address));
	};
	toString() {
		let str = "";
		this.#address.forEach(function (e, i) {
			if (i > 0) {
				str += ".";
			};
			str += e.toString();
		});
		return str;
	};
};
