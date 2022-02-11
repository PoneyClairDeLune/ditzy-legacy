"use strict";

self.NumBase = {};
{
	const map = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-~,!.:;()<>[]{}$^+/='`&?@#|*%\"\\";
	const legalBase = [2n, 3n, 4n, 5n, 6n, 7n, 8n, 9n, 10n, 16n, 36n, 62n, 64n, 67n, 72n, 74n, 85n, 94n];
	const legalLength = [127n, 80n, 63n, 54n, 49n, 45n, 42n, 40n, 38n, 31n, 24n, 21n, 21n, 20n, 20n, 20n, 19n, 19n];
	NumBase.parse = function (base, original) {
		let baseIndex = legalBase.indexOf(base);
		if (baseIndex < 0) {
			throw(new Error("Unknown base"));
		};
		let result = 0n, stack = 0n, minus = 1n;
		if (original[0] == "-") {
			original = original.slice(1);
			minus = -1n;
		};
		if (original.length > legalLength[baseIndex]) {
			throw(new RangeError("Exceeded maximum parsing."));
		};
		if (base > 10n && base < 37n) {
			original = original.toLowerCase();
		};
		let limit = Number(base);
		for (let pointer = original.length - 1; pointer >= 0; pointer --) {
			let index = map.indexOf(original[pointer]);
			if (index >= 0 && index < base) {
				result += BigInt(index) * (base ** stack);
				stack ++;
			};
		};
		if (stack == 0n) {
			throw(new Error("Tried to parse nothing."));
		};
		return result * minus;
	};
	NumBase.stringify = function (base, bigInt) {
		if (legalBase.indexOf(base) < 0) {
			throw(new Error("Unknown base"));
		};
		let reverse = "", minus = "", forward = "";
		if (bigInt < 0n) {
			minus = "-";
			bigInt = -1n * bigInt;
		};
		while (bigInt > 0) {
			reverse += map[bigInt % base];
			bigInt /= base;
		};
		reverse += minus;
		for (let pointer = 1; pointer <= reverse.length; pointer ++) {
			forward += reverse[reverse.length - pointer];
		};
		return forward;
	};
};
