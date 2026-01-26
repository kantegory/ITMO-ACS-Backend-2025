import dataSource from "../config/data-source";
import {Booking} from "../models/booking.entity";

export class BookingService {
    private bookingRepository = dataSource.getRepository(Booking);

    create(data: Partial<Booking>) {
        const booking = this.bookingRepository.create(data);
        return this.bookingRepository.save(booking);
    }

    all() {
        return this.bookingRepository.find();
    }

    one(id: string) {
        return this.bookingRepository.findOneBy({id});
    }

    async update(id: string, data: Partial<Booking>) {
        await this.bookingRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.bookingRepository.delete(id);
    }
}
