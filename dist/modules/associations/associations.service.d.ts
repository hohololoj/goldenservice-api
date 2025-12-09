import MongoService from "../mongo/mongo.service";
export default class AssociationsService {
    private readonly mongoService;
    constructor(mongoService: MongoService);
    processOrder(oid: string): Promise<void>;
}
