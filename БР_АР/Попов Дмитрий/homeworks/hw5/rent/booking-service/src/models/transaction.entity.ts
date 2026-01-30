import {Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn} from "typeorm";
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

    @Column()
    booking_id: string;

    @Column("decimal")
    amount: number;

    @Column({
        type: "enum",
        enum: TransactionStatus,
    })
    status: TransactionStatus;

    @Column({type: 'varchar', length: 50})
    payment_method: string;

    @Column({type: 'varchar', length: 100})
    provider: string;

    @CreateDateColumn()
    created_at: Date;
}
