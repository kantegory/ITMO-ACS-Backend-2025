import 'reflect-metadata';

import express from 'express';
import cors from 'cors';
import {useExpressServer} from 'routing-controllers';

import SETTINGS from './config/settings';
import dataSource from './config/data-source';
import {useSwagger} from "./swagger";
import { connectRabbitMQ } from './rabbitmq';

class App {
    public port: number;
    public host: string;
    public protocol: string;
    public controllersPath: string;

    private app: express.Application;

    constructor(
        port = SETTINGS.APP_PORT,
        host = SETTINGS.APP_HOST,
        protocol = SETTINGS.APP_PROTOCOL,
        controllersPath = SETTINGS.APP_CONTROLLERS_PATH,
    ) {
        this.port = port;
        this.host = host;
        this.protocol = protocol;

        this.controllersPath = controllersPath;

        this.app = this.configureApp();
    }

    private configureApp(): express.Application {
        let app = express();

        app.use(cors());

        const options = {
            controllers: [__dirname + this.controllersPath],
            validation: true,
            classTransformer: true,
            defaultErrorHandler: true,
        };

        app = useExpressServer(app, options);
        app = useSwagger(app, options);

        return app;
    }

    public start(): void {
        dataSource
            .initialize()
            .then(async () => {
                console.log('Property Service Data Source has been initialized!');
                
                // Connect to RabbitMQ
                await connectRabbitMQ();
                
                this.app.listen(this.port, this.host, () => {
                    console.log(
                        `Property Service running on ${this.protocol}://${this.host}:${this.port}`,
                    );
                });
            })
            .catch((err) => {
                console.error('Error during Property Service Data Source initialization:', err);
            });
    }
}

const app = new App();
app.start();

export default app;
