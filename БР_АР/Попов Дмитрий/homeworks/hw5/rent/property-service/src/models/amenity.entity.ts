import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity("property_amenity")
export class Amenity {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    property_id: string;

    @Column({type: 'varchar', length: 100})
    name: string;
}
