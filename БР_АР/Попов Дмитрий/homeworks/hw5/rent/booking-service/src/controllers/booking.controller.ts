import {BookingService} from "../services/booking.service";
import EntityController from "../common/entity-controller";
import {Booking} from "../models/booking.entity";
import {Body, Get, Param, Patch, Post, UseBefore} from "routing-controllers";
import authMiddleware from "../middlewares/auth.middleware";
import {sendBookingCreatedEvent} from "../rabbitmq";

const bookingService = new BookingService();

@EntityController({
    baseRoute: '/bookings',
    entity: Booking,
})
export class BookingController {
    @Post('')
    @UseBefore(authMiddleware)
    async create(@Body() booking: Booking) {
        const savedBooking = await bookingService.create(booking);

        await sendBookingCreatedEvent({
            bookingId: savedBooking.id,
            propertyId: savedBooking.propertyId,
            tenantId: savedBooking.tenantId,
            startDate: savedBooking.start_date,
            endDate: savedBooking.end_date,
        });

        return savedBooking;
    }

    @Get('')
    @UseBefore(authMiddleware)
    async all() {
        return await bookingService.all();
    }

    @Get('/:id')
    @UseBefore(authMiddleware)
    async one(@Param('id') id: string): Promise<Booking | null> {
        return await bookingService.one(id);
    }

    @Patch('/:id')
    @UseBefore(authMiddleware)
    async update(
        @Param('id') id: string,
        @Body() booking: Partial<Booking>,
    ): Promise<Booking | null> {
        return await bookingService.update(id, booking);
    }
}
