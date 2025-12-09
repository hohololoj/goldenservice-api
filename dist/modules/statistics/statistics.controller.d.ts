import StatisticsService from "./statistics.service";
export default class StatisticsController {
    private readonly statisticsService;
    constructor(statisticsService: StatisticsService);
    getStatistics(): Promise<{
        clients: number;
        products: number;
        avgSales: number;
    }>;
    recalculateField(field: string): Promise<{
        status: boolean;
        count: number;
    } | {
        status: boolean;
        message: string;
    }>;
}
