import { ObjectId } from "mongodb";
import { randomUUID } from "node:crypto";

/**
 * Возвращает количество байт в переданном числе мегабайт
 * @param q - Количество мегабайт.
 * @returns Количество байт.
 */
export function mb(q: number): number {
	return q * 1024 * 1024;
}

interface ExtDescriptor {
	[key: string]: string
}
export const imageExts: ExtDescriptor = {
	'image/jpeg': '.jpg',
	'image/png': '.png',
	'image/svg+xml': '.svg',
	'image/gif': '.gif',
	'image/webp': '.webp',
	'image/avif': '.avif',
	'image/apng': '.apng',
	'image/bmp': '.bmp',
	'image/x-icon': '.ico',
	'image/tiff': '.tif',
	'image/vnd.microsoft.icon': '.ico'
}

export function generateRandomString(length: number) {
	const chars = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
	let name = '';
	for (let i = 0; i < length; i++) {
		name += chars[Math.floor(Math.random() * chars.length)];
	}
	return name
}

export const singleImageFileInterceptorOptions = {
	limits: {
		fileSize: mb(20),
		files: 1
	},
	fileFilter: (req, file, cb) => {
		const isImage = file.mimetype.startsWith('image/');
		if (isImage) {
			cb(null, true)
		}
		else {
			cb(new Error('Accepts only images'), false)
		}
	}
}

export function validObjectId(possibleObjectId: string | undefined) {
	try {
		if(!possibleObjectId){return false}
		return new ObjectId(possibleObjectId)
	}
	catch {
		return false
	}
}

type div = (a: number, b: number) => number

export const div: div = (a, b) => {
	return Math.floor(a / b);
}

export function generateSKU(num: number) {
	const chars = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
	const nums = num % 10000;
	let cache = div(num, 10000);
	let a = Math.floor(cache / 676);       // 26^2
	let b = Math.floor((cache % 676) / 26);
	let c = cache % 26;
	const sku = `${chars[a].toUpperCase()}${chars[b].toUpperCase()}${chars[c].toUpperCase()}-${nums.toString().padStart(4, '0')}`;
	return sku
}

export type Simple = string | boolean | number;

export function compareArrays(arr1: unknown[], arr2: unknown[]) {
	if (arr1.length !== arr2.length) { return false }
	for (let i = 0; i < arr1.length; i++) {
		if (!compare(arr1[i], arr2[i])) { return false }
	}
	return true
}

export function compareObjects(object1: object, object2: object) {
	const keys1 = Object.keys(object1);
	const keys2 = Object.keys(object2);

	if (keys1.length !== keys2.length) { return false }

	const keysSet = new Set();
	keys1.forEach((key) => { keysSet.add(key) })
	keys2.forEach((key) => { keysSet.add(key) })
	if (keysSet.size !== keys1.length) { return false }

	for (let i = 0; i < keys1.length; i++) {
		if (!compare(object1[keys1[i]], object2[keys1[i]])) { return false }
	}
	return true
}

export function compareSimples(simple1: Simple, simple2: Simple) {
	if ((typeof simple1 === 'number' && typeof simple2 === 'number') && isNaN(simple1) && isNaN(simple2)) { return true }
	return simple1 === simple2;
}

export function isObject(val: unknown) {
	return (typeof val === 'object' && val !== null)
}
export function isArray(val: unknown) {
	return Array.isArray(val)
}
export function isSimple(val: unknown) {
	return ['boolean', 'string', 'number'].indexOf(typeof val) !== -1
}

export function compare(data1: unknown, data2: unknown) {
	if (isSimple(data1) && isSimple(data2)) { return compareSimples(data1 as Simple, data2 as Simple) }
	else if (isArray(data1) && isArray(data2)) { return compareArrays(data1, data2) }
	else if (data1 === undefined && data2 === undefined) { return true }
	else if (isObject(data1) && isObject(data2)) { return compareObjects(data1, data2) }
	else if (data1 === null || data2 === null) { return data1 === data2 }
	else { return false }
}

/**
	* Оборачивает переданные аргументы в Promise.all()
	* @param promises - любые промисы
	* @example const [res1, res2] = await waitAll(promise1, promise2)
*/
export const waitAll = async <T extends Promise<any>[]>(...promises: T): Promise<{[K in keyof T]: Awaited<T[K]>}> => {
	return Promise.all(promises)
}