import { Injectable } from "@nestjs/common";
import * as crypto from 'node:crypto';

@Injectable()
export default class CryptoService{
	private readonly key: Buffer;
	private readonly iv: Buffer;
	private readonly salt: Buffer;
	constructor(){
		if(!process.env.ENCRYPTION_KEY || !process.env.IV){throw new Error('Задайте ключ/iv в .env')}
		if(!process.env.HASH_SALT){throw new Error('Задайте соль для хеширования')}
		this.key = Buffer.from(process.env.ENCRYPTION_KEY, 'base64');
		this.iv = Buffer.from(process.env.IV, 'base64');
		this.salt = Buffer.from(process.env.HASH_SALT, 'base64');
		if(!(this.key.length === 32) || !(this.iv.length === 16)){throw new Error('Неправильная длина ключа/iv')}
	}
	encrypt(str: string){
		const cipher = crypto.createCipheriv('aes-256-ctr', this.key, this.iv);
		try{
			const encrypted = Buffer.concat([
				cipher.update(str, 'utf8'),
				cipher.final()
			]);
			return encrypted.toString('base64')
		}
		catch(err){
			throw new Error(`Ошибка в шифровании: ${err}`)
		}
	}
	decrypt(str: string){
		const buffer = Buffer.from(str, 'base64');
		const decipher = crypto.createDecipheriv('aes-256-ctr', this.key, this.iv);
		try{
			const decrypted = Buffer.concat([
				decipher.update(buffer),
				decipher.final()
			])
			return decrypted.toString('utf8')
		}
		catch(err){
			throw new Error(`Ошибка в расшифровке: ${err}`)
		}
	}
	hash(str: string){
		try{
			return crypto.createHmac('sha256', this.salt).update(str).digest('base64');
		}
		catch(err){
			throw new Error(`Ошибка в хешировании: ${err}`)
		}
	}
}