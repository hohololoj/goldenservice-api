import { Injectable } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import { Product } from "../orders/dto/addOrder.dto";
import { validObjectId } from "../utils/utils";

@Injectable()
export default class AssociationsService{
	constructor(private readonly mongoService: MongoService){}
	async processOrder(oid: string){
		const order = await this.mongoService.getOne('orders', {_id: validObjectId(oid)}) as unknown as {products: Product[]};
		if(!order){throw new Error('Заказ не найден в сервисе ассоциаций')}

		const products = order.products;

		const pids = products.reduce((acc: string[], product: Product) => {
			const pid = validObjectId(product.pid);
			if(pid){acc.push(product.pid)}
			return acc
		}, [] as string[])

		const pairs: string[][] = [];
		for(let i = 0; i < pids.length; i++){
			for(let j = i + 1; j < pids.length; j++){
				pairs.push([pids[i], pids[j]]);
				pairs.push([pids[j], pids[i]])
			}
		}

		const updateOps = pairs.map(([product1, product2]) => {
			return{
				updateOne: { //Создание updateOne операции
					filter: {pid: product1}, //Фильтр для поиска
					update: [{ //обернуто в [] для активации режима update pipeline в mongodb, без этого операторы типа $gt, $mergeObjects и.т.д будут восприниматься буквально - 
							   //как ключи, а не как операторы, которые нужно выполнить
						$set: { // жестко обновляется поле associations
							associations: { 
								$mergeObjects: [ // объединяет старое поле associations с новым
									"$associations",
									{
										[product2]: { // создает новый ключ по product2
											$cond: [ // оператор условия
												{$gt: [`$associations.${product2}`, null]}, //условие проверки существования product2 в качестве ключа товара ассоциации для product1
												{$add: [`$associations.${product2}`, 1]}, //если ключ существует: прибавляет 1 к старому значению
												1 //если не существует - делает значение 1 по умолчанию
											]
										}
									}
								] // Далее mergeObjects объединяет два объекта. если до этого такого ключа не было - он после создания вписывается, если был - вписывается с увеличенным значением
							}
						}
					}],
					upsert: true // upsert для случая, когда записи с pid не существует. будет создана
				}
			}
		})
		this.mongoService.bulkWrite('associations', updateOps)
	}
}