import {RuleService} from "../services/rule.service";
import EntityController from "../common/entity-controller";
import {Rule} from "../models/rule.entity";
import {Body, Get, Param, Patch, Post, Delete, UseBefore, QueryParam} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const ruleService = new RuleService();

@EntityController({
    baseRoute: '/rules',
    entity: Rule,
})
export class RuleController {
    @Post('')
    @UseBefore(authMiddleware)
    async create(@Body() rule: Rule) {
        return await ruleService.create(rule);
    }

    @Get('')
    @UseBefore(authMiddleware)
    async all() {
        return await ruleService.all();
    }

    @Get('/property/:propertyId')
    @UseBefore(authMiddleware)
    async getByPropertyId(@Param('propertyId') propertyId: string) {
        return await ruleService.findByPropertyId(propertyId);
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Rule | null> {
        return await ruleService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() rule: Partial<Rule>,
    ): Promise<Rule | null> {
        return await ruleService.update(id, rule);
    }

    @Delete('/:id')
    @UseBefore(authMiddleware)
    async delete(@Param('id') id: string) {
        return await ruleService.delete(id);
    }

    @Delete('/property/:propertyId')
    @UseBefore(authMiddleware)
    async deleteByPropertyId(@Param('propertyId') propertyId: string) {
        return await ruleService.deleteByPropertyId(propertyId);
    }
}
