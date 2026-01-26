import {Request, Response} from "express";
import {MessageService} from "../services/message.service";
import EntityController from "../common/entity-controller";
import {Message} from "../models/message.entity";
import {Body, Get, Param, Patch, Post, UseBefore} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const messageService = new MessageService();

@EntityController({
    baseRoute: '/messages',
    entity: Message,
})
export class MessageController {
    @Post('')
    async create(@Body() message: Message) {
        return await messageService.create(message);
    }

    @Get('')
    async all() {
        return await messageService.all();
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Message | null> {
        return await messageService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() message: Partial<Message>,
    ): Promise<Message | null> {
        return await messageService.update(id, message);
    }

    async delete(req: Request, res: Response) {
        await messageService.delete(req.params.id as string);
        res.status(204).send();
    }
}
