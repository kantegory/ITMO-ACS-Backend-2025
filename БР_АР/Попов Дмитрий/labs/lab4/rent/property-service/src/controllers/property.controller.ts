import {PropertyService} from "../services/property.service";
import EntityController from "../common/entity-controller";
import {Property} from "../models/property.entity";
import {Body, Get, Param, Patch, Post, UseBefore} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const propertyService = new PropertyService();

@EntityController({
    baseRoute: '/properties',
    entity: Property,
})
export class PropertyController {
    @Post('')
    @UseBefore(authMiddleware)
    async create(@Body() property: Property) {
        return await propertyService.create(property);
    }

    @Get('')
    @UseBefore(authMiddleware)
    async all() {
        return await propertyService.all();
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Property | null> {
        return await propertyService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() property: Partial<Property>,
    ): Promise<Property | null> {
        return await propertyService.update(id, property);
    }
}
