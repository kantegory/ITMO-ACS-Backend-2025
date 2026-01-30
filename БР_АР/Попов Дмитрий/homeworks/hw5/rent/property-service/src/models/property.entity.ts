import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    CreateDateColumn,
} from "typeorm";
import {Photo} from "./photo.entity";

export enum PropertyStatus {
    AVAILABLE = "available",
    RENTED = "rented",
}

@Entity()
export class Property {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    ownerId: string;

    @Column({type: 'varchar', length: 300})
    title: string;

    @Column({type: 'text'})
    description: string;

    @Column({type: 'varchar', length: 100})
    type: string;

    @Column({type: 'varchar', length: 200})
    address: string;

    @Column({type: 'varchar', length: 100})
    city: string;

    @Column({type: 'varchar', length: 100})
    country: string;

    @Column("decimal")
    price: number;

    @Column({type: 'varchar', length: 10})
    currency: string;

    @Column({
        type: "enum",
        enum: PropertyStatus,
    })
    status: PropertyStatus;

    @Column("float")
    lat: number;

    @Column("float")
    lng: number;

    @CreateDateColumn()
    listed_at: Date;
}
