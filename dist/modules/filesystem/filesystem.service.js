"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const path = require("path");
const fs = require("node:fs");
const utils_1 = require("../utils/utils");
(0, common_1.Injectable)();
class FilesystemService {
    baseDir = 'res';
    constructor() {
    }
    resolveDir(dir) {
        return path.resolve(`${this.baseDir}/${dir}`);
    }
    generateName(length = 15) {
        return (0, utils_1.generateRandomString)(length);
    }
    resolveExt(mime, rel) {
        switch (rel) {
            case 'image': {
                return utils_1.imageExts[mime];
            }
            default: {
                throw new Error('Unsupported mimetype');
            }
        }
    }
    async checkForExistance(path) {
        try {
            await fs.promises.access(path, fs.constants.F_OK);
            return true;
        }
        catch (err) {
            return false;
        }
    }
    async saveFile(ext, buffer, path, options) {
        const name = this.generateName(options?.nameLength);
        const exists = await this.checkForExistance(`${path}/${name}${ext}`);
        if (!exists) {
            try {
                await fs.promises.writeFile(`${path}/${name}${ext}`, buffer);
                return `${name}${ext}`;
            }
            catch (err) {
                console.error(err);
                throw new common_1.BadRequestException('Что-то пошло не так при сохранении файла');
            }
        }
        else {
            this.saveFile(ext, buffer, path, options);
        }
    }
    async saveSingleImage(dir, file, options) {
        const path = this.resolveDir(dir);
        const ext = this.resolveExt(file.mimetype, 'image');
        if (!ext) {
            throw new common_1.BadRequestException('Неподдерживаемое расширение файла');
        }
        return this.saveFile(ext, file.buffer, path, options);
    }
    async saveMultipleImages(dir, files, options) {
        const path = this.resolveDir(dir);
        const processedImages = [];
        for (let i = 0; i < files.length; i++) {
            processedImages.push({
                buffer: files[i].buffer,
                ext: this.resolveExt(files[i].mimetype, 'image')
            });
        }
        return Promise.all(processedImages.map((img) => {
            return this.saveFile(img.ext, img.buffer, path);
        }));
    }
    async deleteFile(dir, fileName) {
        const file = this.resolveDir(`${dir}/${fileName}`);
        return fs.promises.unlink(file);
    }
    async deleteManyFiles(dir, fileNames) {
        return Promise.all(fileNames.map(async (fileName) => {
            try {
                await fs.promises.unlink(this.resolveDir(`${dir}/${fileName}`));
                return true;
            }
            catch (err) {
                console.error(`Не удалось удалить файл ${fileName}: \n${err}`);
                return false;
            }
        }));
    }
}
exports.default = FilesystemService;
//# sourceMappingURL=filesystem.service.js.map