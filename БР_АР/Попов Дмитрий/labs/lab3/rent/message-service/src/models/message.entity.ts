import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()
export class Message {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    senderId: string;

    @Column()
    receiverId: string;

    @Column("text")
    text: string;
}
