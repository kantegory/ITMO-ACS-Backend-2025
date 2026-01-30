import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn} from "typeorm";

@Entity()
export class Dialog {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    property_id: string;

    @Column()
    tenant_id: string;

    @Column()
    owner_id: string;

    @CreateDateColumn()
    created_at: Date;
}
