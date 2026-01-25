import {Request, Response} from "express";
import {PhotoService} from "../services/photo.service";
import EntityController from "../common/entity-controller";
import {Photo} from "../models/photo.entity";
import {Body, Get, Param, Patch, Post, UseBefore} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const photoService = new PhotoService();

@EntityController({
    baseRoute: '/photos',
    entity: Photo,
})
export class PhotoController {
    @Post('')
    async create(@Body() photo: Photo) {
        return await photoService.create(photo);
    }

    @Get('')
    async all() {
        return await photoService.all();
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Photo | null> {
        return await photoService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() photo: Partial<Photo>,
    ): Promise<Photo | null> {
        return await photoService.update(id, photo);
    }

    async delete(req: Request, res: Response) {
        await photoService.delete(req.params.id as string);
        res.status(204).send();
    }
}
