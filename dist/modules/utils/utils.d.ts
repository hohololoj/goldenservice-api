import { ObjectId } from "mongodb";
export declare function mb(q: number): number;
interface ExtDescriptor {
    [key: string]: string;
}
export declare const imageExts: ExtDescriptor;
export declare function generateRandomString(length: number): string;
export declare const singleImageFileInterceptorOptions: {
    limits: {
        fileSize: number;
        files: number;
    };
    fileFilter: (req: any, file: any, cb: any) => void;
};
export declare function validObjectId(possibleObjectId: string | undefined): false | ObjectId;
type div = (a: number, b: number) => number;
export declare const div: div;
export declare function generateSKU(num: number): string;
export type Simple = string | boolean | number;
export declare function compareArrays(arr1: unknown[], arr2: unknown[]): boolean;
export declare function compareObjects(object1: object, object2: object): boolean;
export declare function compareSimples(simple1: Simple, simple2: Simple): boolean;
export declare function isObject(val: unknown): val is object;
export declare function isArray(val: unknown): val is any[];
export declare function isSimple(val: unknown): boolean;
export declare function compare(data1: unknown, data2: unknown): boolean;
export declare const waitAll: <T extends Promise<any>[]>(...promises: T) => Promise<{ [K in keyof T]: Awaited<T[K]>; }>;
export {};
