import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn} from "typeorm";

@Entity()
export class Review {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    booking_id: string;

    @Column()
    author_id: string;

    @Column()
    rating: number;

    @Column({type: 'text'})
    comment: string;

    @CreateDateColumn()
    created_at: Date;
}
