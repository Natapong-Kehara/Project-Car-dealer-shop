import { CarService } from './car.service';
import { Car } from './car.entity';
export declare class CarController {
    private readonly CarService;
    constructor(CarService: CarService);
    findAll(): Promise<Car[]>;
    findOne(id: string): Promise<Car>;
    create(Car: Car): Promise<Car>;
    update(id: string, Car: Car): Promise<Car>;
    remove(id: string): Promise<void>;
}
