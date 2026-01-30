import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from "typeorm";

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

    @Column()
    guests_count: number;

    @Column("decimal")
    total_price: number;

    @Column({
        type: "enum",
        enum: BookingStatus,
    })
    status: BookingStatus;

    @CreateDateColumn()
    created_at: Date;
}
