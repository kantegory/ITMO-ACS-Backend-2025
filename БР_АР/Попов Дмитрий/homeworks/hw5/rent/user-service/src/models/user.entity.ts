import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany, BaseEntity,
    CreateDateColumn,
} from "typeorm";

export enum UserRole {
    OWNER = "owner",
    TENANT = "tenant",
}

@Entity()
export class User extends BaseEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({type: 'varchar', length: 300, unique: true, nullable: false})
    email: string;

    @Column({type: 'varchar', length: 300, nullable: false})
    name: string;

    @Column({type: 'varchar', length: 150, nullable: false})
    password_hash: string;

    @Column({type: 'varchar', length: 20, nullable: true})
    phone: string;

    @Column({type: 'varchar', length: 500, nullable: true})
    avatar_url: string;

    @Column({
        type: "enum",
        enum: UserRole,
    })
    role: UserRole;

    @CreateDateColumn()
    created_at: Date;
}
