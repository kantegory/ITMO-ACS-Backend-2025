import {env} from 'process';

class Settings {
    APP_HOST: string = env.BOOKING_SERVICE_HOST || env.APP_HOST || 'localhost';
    APP_PORT: number = env.BOOKING_SERVICE_PORT ? parseInt(env.BOOKING_SERVICE_PORT) : (env.APP_PORT ? parseInt(env.APP_PORT) : 3003);
    APP_PROTOCOL: string = env.APP_PROTOCOL || 'http';
    APP_CONTROLLERS_PATH: string =
        env.APP_CONTROLLERS_PATH || '/controllers/*.controller.ts';

    DB_HOST = env.BOOKING_DB_HOST || env.DB_HOST || 'localhost';
    DB_PORT = env.BOOKING_DB_PORT ? parseInt(env.BOOKING_DB_PORT) : (env.DB_PORT ? parseInt(env.DB_PORT) : 5432);
    DB_NAME = env.BOOKING_DB_NAME || env.DB_NAME || 'booking_service_db';
    DB_USER = env.BOOKING_DB_USER || env.DB_USER || 'booking_service_user';
    DB_PASSWORD = env.BOOKING_DB_PASSWORD || env.DB_PASSWORD || 'booking_service_password';

    DB_ENTITIES = env.DB_ENTITIES || 'dist/models/*.entity.js';
    DB_SUBSCRIBERS = env.DB_SUBSCRIBERS || 'dist/models/*.subscriber.js';
    JWT_SECRET_KEY = env.JWT_SECRET_KEY || 'secret';
    JWT_TOKEN_TYPE = env.JWT_TOKEN_TYPE || 'Bearer';
    JWT_ACCESS_TOKEN_LIFETIME: number = env.JWT_ACCESS_TOKEN_LIFETIME ?
        parseInt(env.JWT_ACCESS_TOKEN_LIFETIME) : 60 * 5;
}

const SETTINGS = new Settings();

export default SETTINGS;
