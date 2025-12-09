interface Options {
    nameLength?: number;
}
export default class FilesystemService {
    private readonly baseDir;
    constructor();
    resolveDir(dir: string): string;
    generateName(length?: number): string;
    resolveExt(mime: string, rel: string): string;
    checkForExistance(path: string): Promise<boolean>;
    saveFile(ext: string, buffer: Buffer<ArrayBufferLike>, path: string, options?: Options): Promise<string | undefined>;
    saveSingleImage(dir: string, file: Express.Multer.File, options?: Options): Promise<string | undefined>;
    saveMultipleImages(dir: string, files: Express.Multer.File[], options?: Options): Promise<(string | undefined)[]>;
    deleteFile(dir: string, fileName: string): Promise<void>;
    deleteManyFiles(dir: string, fileNames: string[]): Promise<boolean[]>;
}
export {};
