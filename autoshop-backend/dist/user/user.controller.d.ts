import { Userervice } from './user.service';
import { User } from './user.entity';
export declare class UserController {
    private readonly Userervice;
    constructor(Userervice: Userervice);
    findAll(): Promise<User[]>;
    indOne(id: string): Promise<User>;
    create(User: User): Promise<User>;
    update(id: string, User: User): Promise<User>;
    remove(id: string): Promise<void>;
}
