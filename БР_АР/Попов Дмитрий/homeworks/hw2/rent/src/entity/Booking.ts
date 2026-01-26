import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
} from "typeorm";
import {Property} from "./Property";
import {User} from "./User";
import {Transaction} from "./Transaction";

export enum BookingStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
}

@Entity()
export class Booking {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @ManyToOne(() => Property, (property) => property.bookings)
    property: Property;

    @ManyToOne(() => User, (user) => user.bookings)
    tenant: User;

    @Column({type: "date"})
    start_date: string;

    @Column({type: "date"})
    end_date: string;

    @Column({
        type: "enum",
        enum: BookingStatus,
    })
    status: BookingStatus;

    @OneToMany(() => Transaction, (transaction) => transaction.booking)
    transactions: Transaction[];
}