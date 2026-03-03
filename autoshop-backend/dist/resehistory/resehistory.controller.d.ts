import { ResehistoryService } from './resehistory.service';
import { Resehistory } from './resehostory.entity';
export declare class ResehistoryController {
    private readonly ResehistorysService;
    constructor(ResehistorysService: ResehistoryService);
    findAll(): Promise<Resehistory[]>;
    findOne(id: string): Promise<Resehistory>;
    create(Resehistory: Resehistory): Promise<Resehistory>;
    update(id: string, Resehistory: Resehistory): Promise<Resehistory>;
    remove(id: string): Promise<void>;
}
