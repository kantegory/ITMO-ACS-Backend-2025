import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity("property_rule")
export class Rule {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    property_id: string;

    @Column({type: 'varchar', length: 200})
    rule: string;
}
