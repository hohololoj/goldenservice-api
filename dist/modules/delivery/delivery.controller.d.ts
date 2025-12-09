import DeliveryService from "./delivery.service";
export default class DeliveryController {
    private readonly deliveryService;
    constructor(deliveryService: DeliveryService);
    getTerminals(city: string, agent: string, query: string): Promise<any>;
}
