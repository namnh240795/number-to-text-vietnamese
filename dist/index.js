Object.defineProperties(exports, {
	__esModule: { value: true },
	[Symbol.toStringTag]: { value: "Module" }
});
// lib/utils.js
const toString = Object.prototype.toString;
function getTag(value) {
	if (value == null) return value === void 0 ? "[object Undefined]" : "[object Null]";
	return toString.call(value);
}
function isObjectLike(value) {
	return typeof value === "object" && value !== null;
}
function isNumber(value) {
	return typeof value === "number" || isObjectLike(value) && getTag(value) == "[object Number]";
}
// lib/index.js
const base = [
	"không",
	"một",
	"hai",
	"ba",
	"bốn",
	"năm",
	"sáu",
	"bảy",
	"tám",
	"chín"
];
const base_ten = [
	"mười",
	"hai mươi",
	"ba mươi",
	"bốn mươi",
	"năm mươi",
	"sáu mươi",
	"bảy mươi",
	"tám mươi",
	"chín mươi"
];
const base_hundred = [
	"không trăm",
	"một trăm",
	"hai trăm",
	"ba trăm",
	"bốn trăm",
	"năm trăm",
	"sáu trăm",
	"bảy trăm",
	"tám trăm",
	"chín trăm"
];
function buildTens(number) {
	const tens = Math.floor(number / 10);
	const units = number % 10;
	if (units === 0) return base_ten[tens - 1];
	if (units === 5) return `${base_ten[tens - 1]} lăm`;
	if (units === 4) return tens === 1 ? `${base_ten[0]} bốn` : `${base_ten[tens - 1]} tư`;
	if (units === 1) return tens === 1 ? `${base_ten[0]} một` : `${base_ten[tens - 1]} mốt`;
	return `${base_ten[tens - 1]} ${base[units]}`;
}
const twoWords = new Array(100);
for (let n = 0; n < 100; n += 1) twoWords[n] = n < 10 ? base[n] : buildTens(n);
function buildHundred(number) {
	const hundreds = Math.floor(number / 100);
	const rest = number % 100;
	const prefix = base_hundred[hundreds];
	if (rest >= 10) return `${prefix} ${twoWords[rest]}`;
	if (rest === 0) return prefix;
	if (rest === 4) return `${prefix} linh tư`;
	return `${prefix} linh ${base[rest]}`;
}
const hundredWords = new Array(1e3);
for (let n = 0; n < 1e3; n += 1) hundredWords[n] = buildHundred(n);
const leadingWords = new Array(1e3);
for (let n = 0; n < 1e3; n += 1) leadingWords[n] = n < 100 ? twoWords[n] : hundredWords[n];
function readThousands(number, separator) {
	const before = Math.floor(number / 1e3);
	const after = number % 1e3;
	let result = `${leadingWords[before]} nghìn`;
	if (after !== 0) result += `${separator} ${hundredWords[after]}`;
	return result;
}
function readMillions(number, separator) {
	const before = Math.floor(number / 1e6);
	const after = number % 1e6;
	let result = `${leadingWords[before]} triệu`;
	if (after !== 0) {
		result += `${separator} `;
		result += after > 999 ? readThousands(after, separator) : hundredWords[after];
	}
	return result;
}
function readBillions(number, separator) {
	const before = Math.floor(number / 1e9);
	const after = number % 1e9;
	let result;
	if (before < 1e3) result = leadingWords[before];
	else if (before < 1e6) result = readThousands(before, "");
	else result = readMillions(before, "");
	result += " tỷ";
	if (after !== 0) {
		result += `${separator} `;
		if (after > 999999) result += readMillions(after, separator);
		else if (after > 999) result += readThousands(after, separator);
		else result += hundredWords[after];
	}
	return result;
}
const getText = (number, seperator = "") => {
	if (!isNumber(number)) throw new Error("Input is not a number");
	if (Number.isNaN(number)) throw new Error("Input is not a number");
	if (!isFinite(number)) throw new Error("Your number is too big");
	if (!Number.isInteger(number)) throw new Error("Input must be an integer");
	if (Math.abs(number) >= 0x20000000000000) throw new Error("Your number is too big");
	if (number < 0) return `âm ${getText(Math.abs(number))}`;
	if (number < 10) return base[number];
	if (number < 100) return twoWords[number];
	if (number < 1e3) return hundredWords[number];
	if (number < 1e6) return readThousands(number, seperator);
	if (number < 1e9) return readMillions(number, seperator);
	return readBillions(number, seperator);
};
const numberToText = { getText };
exports.default = numberToText;
exports.getText = getText;

//# sourceMappingURL=index.js.map