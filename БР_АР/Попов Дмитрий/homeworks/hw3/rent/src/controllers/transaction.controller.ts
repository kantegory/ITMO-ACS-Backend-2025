import {Request, Response} from "express";
import {TransactionService} from "../services/transaction.service";
import EntityController from "../common/entity-controller";
import {Transaction} from "../models/transaction.entity";
import {Body, Get, Param, Patch, Post, UseBefore} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const transactionService = new TransactionService();

@EntityController({
    baseRoute: '/transactions',
    entity: Transaction,
})
export class TransactionController {
    @Post('')
    async create(@Body() transaction: Transaction) {
        return await transactionService.create(transaction);
    }

    @Get('')
    async all() {
        return await transactionService.all();
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Transaction | null> {
        return await transactionService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() transaction: Partial<Transaction>,
    ): Promise<Transaction | null> {
        return await transactionService.update(id, transaction);
    }

    async delete(req: Request, res: Response) {
        await transactionService.delete(req.params.id as string);
        res.status(204).send();
    }
}
