import * as fs from 'node:fs';
import { Injectable } from "@nestjs/common";

@Injectable()
export default class DeliveryService {
	async getTerminals(city: string, agent: string, query: string) {
		city = city.toLowerCase();
		if (agent === 'post') {
			const res = await fetch('https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/postal_unit', {
				method: "POST",
				mode: "cors",
				headers: {
					"Content-Type": "application/json",
					"Accept": "application/json",
					"Authorization": "Token fbd6df10f5a4b6ea4751f718db0adc2a8e218c1b"
				},
				body: JSON.stringify({query: `${city}${query ? ' '+query : ''}`})
			}).then((res) => res.json());
			return res.suggestions.map((item) => {
				return item.data.address_str
			})
		}
		if (agent === 'sdek' || agent === 'delline') {
			const json = JSON.parse((await fs.promises.readFile('src/modules/delivery/cdek_terminals.json')).toString());
			if(json[city] === undefined){return []}

			const response = json[city];
			return !query ? response : response.filter((item: string) => {
				return item.toLowerCase().includes(query.toLowerCase())
			})
		}
		return []
	}
}