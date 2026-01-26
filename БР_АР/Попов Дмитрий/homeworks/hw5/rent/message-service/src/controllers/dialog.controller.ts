import {DialogService} from "../services/dialog.service";
import EntityController from "../common/entity-controller";
import {Dialog} from "../models/dialog.entity";
import {Body, Get, Param, Patch, Post, Delete, UseBefore, QueryParam} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const dialogService = new DialogService();

@EntityController({
    baseRoute: '/dialogs',
    entity: Dialog,
})
export class DialogController {
    @Post('')
    @UseBefore(authMiddleware)
    async create(@Body() dialog: Dialog) {
        return await dialogService.create(dialog);
    }

    @Get('')
    @UseBefore(authMiddleware)
    async all() {
        return await dialogService.all();
    }

    @Get('/property/:propertyId/tenant/:tenantId')
    @UseBefore(authMiddleware)
    async getByPropertyAndTenant(
        @Param('propertyId') propertyId: string,
        @Param('tenantId') tenantId: string
    ) {
        return await dialogService.findByPropertyAndTenant(propertyId, tenantId);
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Dialog | null> {
        return await dialogService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() dialog: Partial<Dialog>,
    ): Promise<Dialog | null> {
        return await dialogService.update(id, dialog);
    }

    @Delete('/:id')
    @UseBefore(authMiddleware)
    async delete(@Param('id') id: string) {
        return await dialogService.delete(id);
    }
}
