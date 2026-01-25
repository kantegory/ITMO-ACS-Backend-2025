import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
} from "typeorm";
import {User} from "./user.entity";
import {Booking} from "./booking.entity";
import {Photo} from "./photo.entity";

export enum PropertyStatus {
    AVAILABLE = "available",
    RENTED = "rented",
}

@Entity()
export class Property {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @ManyToOne(() => User, (user) => user.properties)
    owner: User;

    @Column()
    address: string;

    @Column("decimal")
    price: number;

    @Column({
        type: "enum",
        enum: PropertyStatus,
    })
    status: PropertyStatus;

    @CreateDateColumn()
    listed_at: Date;

    @OneToMany(() => Booking, (booking) => booking.property)
    bookings: Booking[];

    @OneToMany(() => Photo, (photo) => photo.property)
    photos: Photo[];
}