import {Entity, PrimaryGeneratedColumn, Column, ManyToOne} from "typeorm";
import {Booking} from "./booking.entity";

export enum TransactionStatus {
    PENDING = "pending",
    SUCCESS = "success",
    FAILED = "failed",
}

@Entity()
export class Transaction {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @ManyToOne(() => Booking, (booking) => booking.transactions)
    booking: Booking;

    @Column("decimal")
    amount: number;

    @Column({
        type: "enum",
        enum: TransactionStatus,
    })
    status: TransactionStatus;
}
