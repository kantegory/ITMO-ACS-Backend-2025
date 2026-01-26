import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany, BaseEntity,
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
    password: string;

    @Column({
        type: "enum",
        enum: UserRole,
    })
    role: UserRole;
}
