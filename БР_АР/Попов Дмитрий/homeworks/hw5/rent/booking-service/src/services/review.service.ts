import dataSource from "../config/data-source";
import {Review} from "../models/review.entity";

export class ReviewService {
    private reviewRepository = dataSource.getRepository(Review);

    create(data: Partial<Review>) {
        const review = this.reviewRepository.create(data);
        return this.reviewRepository.save(review);
    }

    all() {
        return this.reviewRepository.find();
    }

    one(id: string) {
        return this.reviewRepository.findOneBy({id});
    }

    findByBookingId(bookingId: string) {
        return this.reviewRepository.findBy({booking_id: bookingId});
    }

    async update(id: string, data: Partial<Review>) {
        await this.reviewRepository.update(id, data);
        return this.one(id);
    }

    delete(id: string) {
        return this.reviewRepository.delete(id);
    }
}
