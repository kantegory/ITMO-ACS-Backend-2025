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
    @UseBefore(authMiddleware)
    async create(@Body() message: Message) {
        return await messageService.create(message);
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
}
