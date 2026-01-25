import {Request, Response} from "express";
import {UserService} from "../services/user.service";

const userService = new UserService();

export class UserController {
    async create(req: Request, res: Response) {
        const user = await userService.create(req.body);
        res.status(201).json(user);
    }

    async all(res: Response) {
        const users = await userService.all();
        res.json(users);
    }

    async one(req: Request, res: Response) {
        const user = await userService.one(req.params.id as string);
        if (!user) {
            return res.status(404).json({message: "User not found"});
        }
        res.json(user);
    }

    async update(req: Request, res: Response) {
        const user = await userService.update(req.params.id as string, req.body);
        res.json(user);
    }

    async delete(req: Request, res: Response) {
        await userService.delete(req.params.id as string);
        res.status(204).send();
    }
}