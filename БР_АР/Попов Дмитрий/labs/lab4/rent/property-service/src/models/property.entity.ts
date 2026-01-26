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

    @OneToMany(() => Photo, (photo) => photo.property)
    photos: Photo[];
}
