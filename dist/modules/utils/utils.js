"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.waitAll = exports.div = exports.singleImageFileInterceptorOptions = exports.imageExts = void 0;
exports.mb = mb;
exports.generateRandomString = generateRandomString;
exports.validObjectId = validObjectId;
exports.generateSKU = generateSKU;
exports.compareArrays = compareArrays;
exports.compareObjects = compareObjects;
exports.compareSimples = compareSimples;
exports.isObject = isObject;
exports.isArray = isArray;
exports.isSimple = isSimple;
exports.compare = compare;
const mongodb_1 = require("mongodb");
function mb(q) {
    return q * 1024 * 1024;
}
exports.imageExts = {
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
};
function generateRandomString(length) {
    const chars = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    let name = '';
    for (let i = 0; i < length; i++) {
        name += chars[Math.floor(Math.random() * chars.length)];
    }
    return name;
}
exports.singleImageFileInterceptorOptions = {
    limits: {
        fileSize: mb(20),
        files: 1
    },
    fileFilter: (req, file, cb) => {
        const isImage = file.mimetype.startsWith('image/');
        if (isImage) {
            cb(null, true);
        }
        else {
            cb(new Error('Accepts only images'), false);
        }
    }
};
function validObjectId(possibleObjectId) {
    try {
        if (!possibleObjectId) {
            return false;
        }
        return new mongodb_1.ObjectId(possibleObjectId);
    }
    catch {
        return false;
    }
}
const div = (a, b) => {
    return Math.floor(a / b);
};
exports.div = div;
function generateSKU(num) {
    const chars = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    const nums = num % 10000;
    let cache = (0, exports.div)(num, 10000);
    let a = Math.floor(cache / 676);
    let b = Math.floor((cache % 676) / 26);
    let c = cache % 26;
    const sku = `${chars[a].toUpperCase()}${chars[b].toUpperCase()}${chars[c].toUpperCase()}-${nums.toString().padStart(4, '0')}`;
    return sku;
}
function compareArrays(arr1, arr2) {
    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (!compare(arr1[i], arr2[i])) {
            return false;
        }
    }
    return true;
}
function compareObjects(object1, object2) {
    const keys1 = Object.keys(object1);
    const keys2 = Object.keys(object2);
    if (keys1.length !== keys2.length) {
        return false;
    }
    const keysSet = new Set();
    keys1.forEach((key) => { keysSet.add(key); });
    keys2.forEach((key) => { keysSet.add(key); });
    if (keysSet.size !== keys1.length) {
        return false;
    }
    for (let i = 0; i < keys1.length; i++) {
        if (!compare(object1[keys1[i]], object2[keys1[i]])) {
            return false;
        }
    }
    return true;
}
function compareSimples(simple1, simple2) {
    if ((typeof simple1 === 'number' && typeof simple2 === 'number') && isNaN(simple1) && isNaN(simple2)) {
        return true;
    }
    return simple1 === simple2;
}
function isObject(val) {
    return (typeof val === 'object' && val !== null);
}
function isArray(val) {
    return Array.isArray(val);
}
function isSimple(val) {
    return ['boolean', 'string', 'number'].indexOf(typeof val) !== -1;
}
function compare(data1, data2) {
    if (isSimple(data1) && isSimple(data2)) {
        return compareSimples(data1, data2);
    }
    else if (isArray(data1) && isArray(data2)) {
        return compareArrays(data1, data2);
    }
    else if (data1 === undefined && data2 === undefined) {
        return true;
    }
    else if (isObject(data1) && isObject(data2)) {
        return compareObjects(data1, data2);
    }
    else if (data1 === null || data2 === null) {
        return data1 === data2;
    }
    else {
        return false;
    }
}
const waitAll = async (...promises) => {
    return Promise.all(promises);
};
exports.waitAll = waitAll;
//# sourceMappingURL=utils.js.map