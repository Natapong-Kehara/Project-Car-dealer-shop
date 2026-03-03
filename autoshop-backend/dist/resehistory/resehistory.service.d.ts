import { Repository } from 'typeorm';
import { Resehistory } from './resehostory.entity';
export declare class ResehistoryService {
    private ResehistorysRepository;
    constructor(ResehistorysRepository: Repository<Resehistory>);
    findAll(): Promise<Resehistory[]>;
    findOne(id: number): Promise<Resehistory>;
    create(Resehistory: Resehistory): Promise<Resehistory>;
    update(id: number, Resehistory: Partial<Resehistory>): Promise<Resehistory>;
    remove(id: number): Promise<void>;
}
