import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
} from "typeorm";
import {Transaction} from "./transaction.entity";

export enum BookingStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
}

@Entity()
export class Booking {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    propertyId: string;

    @Column()
    tenantId: string;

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
