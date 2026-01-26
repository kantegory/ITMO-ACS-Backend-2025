import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn} from "typeorm";

@Entity()
export class Message {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    dialog_id: string;

    @Column()
    sender_id: string;

    @Column("text")
    text: string;

    @CreateDateColumn()
    created_at: Date;

    @Column({type: 'timestamp', nullable: true})
    read_at: Date;
}
