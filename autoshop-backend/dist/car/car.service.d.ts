import { Repository } from 'typeorm';
import { Car } from './car.entity';
export declare class CarService {
    private CarsRepository;
    constructor(CarsRepository: Repository<Car>);
    findAll(): Promise<Car[]>;
    findOne(id: number): Promise<Car>;
    create(Car: Car): Promise<Car>;
    update(id: number, Car: Partial<Car>): Promise<Car>;
    remove(id: number): Promise<void>;
}
