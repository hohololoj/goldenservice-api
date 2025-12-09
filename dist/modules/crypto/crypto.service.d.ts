export default class CryptoService {
    private readonly key;
    private readonly iv;
    private readonly salt;
    constructor();
    encrypt(str: string): string;
    decrypt(str: string): string;
    hash(str: string): string;
}
