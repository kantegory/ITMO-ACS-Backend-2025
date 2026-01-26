import {Entity, PrimaryGeneratedColumn, Column, ManyToOne} from "typeorm";
import {Property} from "./property.entity";

@Entity()
export class Photo {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @ManyToOne(() => Property, (property) => property.photos, {
        onDelete: "CASCADE",
    })
    property: Property;

    @Column()
    url: string;
}
