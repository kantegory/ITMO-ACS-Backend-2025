import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
} from "typeorm";
import {Property} from "./Property";
import {Booking} from "./Booking";
import {Message} from "./Message";

export enum UserRole {
    OWNER = "owner",
    TENANT = "tenant",
}

@Entity()
export class User {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({unique: true})
    email: string;

    @Column()
    name: string;

    @Column({
        type: "enum",
        enum: UserRole,
    })
    role: UserRole;

    @OneToMany(() => Property, (property) => property.owner)
    properties: Property[];

    @OneToMany(() => Booking, (booking) => booking.tenant)
    bookings: Booking[];

    @OneToMany(() => Message, (message) => message.sender)
    sentMessages: Message[];
}