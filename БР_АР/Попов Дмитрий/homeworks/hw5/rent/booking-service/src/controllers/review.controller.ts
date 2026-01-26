import {ReviewService} from "../services/review.service";
import EntityController from "../common/entity-controller";
import {Review} from "../models/review.entity";
import {Body, Get, Param, Patch, Post, Delete, UseBefore, QueryParam} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";

const reviewService = new ReviewService();

@EntityController({
    baseRoute: '/reviews',
    entity: Review,
})
export class ReviewController {
    @Post('')
    @UseBefore(authMiddleware)
    async create(@Body() review: Review) {
        return await reviewService.create(review);
    }

    @Get('')
    @UseBefore(authMiddleware)
    async all() {
        return await reviewService.all();
    }

    @Get('/booking/:bookingId')
    @UseBefore(authMiddleware)
    async getByBookingId(@Param('bookingId') bookingId: string) {
        return await reviewService.findByBookingId(bookingId);
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Review | null> {
        return await reviewService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() review: Partial<Review>,
    ): Promise<Review | null> {
        return await reviewService.update(id, review);
    }

    @Delete('/:id')
    @UseBefore(authMiddleware)
    async delete(@Param('id') id: string) {
        return await reviewService.delete(id);
    }
}
