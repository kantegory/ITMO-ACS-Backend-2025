import {AmenityService} from "../services/amenity.service";
import EntityController from "../common/entity-controller";
import {Amenity} from "../models/amenity.entity";
import {Body, Get, Param, Patch, Post, Delete, UseBefore, QueryParam} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const amenityService = new AmenityService();

@EntityController({
    baseRoute: '/amenities',
    entity: Amenity,
})
export class AmenityController {
    @Post('')
    @UseBefore(authMiddleware)
    async create(@Body() amenity: Amenity) {
        return await amenityService.create(amenity);
    }

    @Get('')
    @UseBefore(authMiddleware)
    async all() {
        return await amenityService.all();
    }

    @Get('/property/:propertyId')
    @UseBefore(authMiddleware)
    async getByPropertyId(@Param('propertyId') propertyId: string) {
        return await amenityService.findByPropertyId(propertyId);
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Amenity | null> {
        return await amenityService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() amenity: Partial<Amenity>,
    ): Promise<Amenity | null> {
        return await amenityService.update(id, amenity);
    }

    @Delete('/:id')
    @UseBefore(authMiddleware)
    async delete(@Param('id') id: string) {
        return await amenityService.delete(id);
    }

    @Delete('/property/:propertyId')
    @UseBefore(authMiddleware)
    async deleteByPropertyId(@Param('propertyId') propertyId: string) {
        return await amenityService.deleteByPropertyId(propertyId);
    }
}
