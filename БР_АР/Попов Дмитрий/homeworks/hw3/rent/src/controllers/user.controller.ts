import {Request, Response} from "express";
import {UserService} from "../services/user.service";
import EntityController from "../common/entity-controller";
import {User} from "../models/user.entity";
import {Body, Get, Param, Patch, Post, UseBefore} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const userService = new UserService();

@EntityController({
    baseRoute: '/users',
    entity: User,
})
export class UserController {
    @Post('')
    async create(@Body() user: User) {
        return await userService.create(user);
    }

    @Get('')
    async all() {
        return await userService.all();
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<User | null> {
        return await userService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() user: Partial<User>,
    ): Promise<User | null> {
        return await userService.update(id, user);
    }

    async delete(req: Request, res: Response) {
        await userService.delete(req.params.id as string);
        res.status(204).send();
    }
}