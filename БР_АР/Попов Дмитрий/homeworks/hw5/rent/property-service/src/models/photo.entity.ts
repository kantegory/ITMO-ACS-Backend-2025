import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()
export class Photo {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    property_id: string;

    @Column()
    url: string;
}
