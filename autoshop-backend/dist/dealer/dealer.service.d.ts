import { Repository } from 'typeorm';
import { Dealer } from './dealer.entity';
export declare class DealerService {
    private DealersRepository;
    constructor(DealersRepository: Repository<Dealer>);
    findAll(): Promise<Dealer[]>;
    findOne(id: number): Promise<Dealer>;
    create(Dealer: Dealer): Promise<Dealer>;
    update(id: number, Dealer: Partial<Dealer>): Promise<Dealer>;
    remove(id: number): Promise<void>;
}
