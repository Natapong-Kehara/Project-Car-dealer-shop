import { DealerService } from './dealer.service';
import { Dealer } from './dealer.entity';
export declare class DealerController {
    private readonly DealerService;
    constructor(DealerService: DealerService);
    findAll(): Promise<Dealer[]>;
    findOne(id: string): Promise<Dealer>;
    create(Dealer: Dealer): Promise<Dealer>;
    update(id: string, Dealer: Dealer): Promise<Dealer>;
    remove(id: string): Promise<void>;
}
