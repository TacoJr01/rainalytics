import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(body: {
        email: string;
        password: string;
    }): Promise<import("./schemas/user.schema").User>;
    login(body: {
        email: string;
        password: string;
    }): Promise<{
        message: string;
        user?: undefined;
    } | {
        message: string;
        user: import("./schemas/user.schema").User;
    }>;
}
