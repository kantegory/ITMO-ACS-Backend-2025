import "reflect-metadata"
import {DataSource} from "typeorm"
import {User} from "./entity/User"
import {Booking} from "./entity/Booking";
import {Photo} from "./entity/Photo";
import {Property} from "./entity/Property";
import {Transaction} from "./entity/Transaction";
import {Message} from "./entity/Message";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "postgres",
    database: "postgres",
    synchronize: true,
    logging: false,
    entities: [User, Booking, Message, Photo, Property, Transaction],
    migrations: [],
    subscribers: [],
})
