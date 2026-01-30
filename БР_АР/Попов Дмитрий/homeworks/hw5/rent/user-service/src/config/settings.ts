import {env} from 'process';

class Settings {
    APP_HOST: string = env.USER_SERVICE_HOST || env.APP_HOST || 'localhost';
    APP_PORT: number = env.USER_SERVICE_PORT ? parseInt(env.USER_SERVICE_PORT) : (env.APP_PORT ? parseInt(env.APP_PORT) : 3001);
    APP_PROTOCOL: string = env.APP_PROTOCOL || 'http';
    APP_CONTROLLERS_PATH: string =
        env.APP_CONTROLLERS_PATH || '/controllers/*.controller.ts';

    DB_HOST = env.USER_DB_HOST || env.DB_HOST || 'localhost';
    DB_PORT = env.USER_DB_PORT ? parseInt(env.USER_DB_PORT) : (env.DB_PORT ? parseInt(env.DB_PORT) : 5432);
    DB_NAME = env.USER_DB_NAME || env.DB_NAME || 'user_service_db';
    DB_USER = env.USER_DB_USER || env.DB_USER || 'user_service_user';
    DB_PASSWORD = env.USER_DB_PASSWORD || env.DB_PASSWORD || 'user_service_password';

    DB_ENTITIES = env.DB_ENTITIES || 'dist/models/*.entity.js';
    DB_SUBSCRIBERS = env.DB_SUBSCRIBERS || 'dist/models/*.subscriber.js';
    JWT_SECRET_KEY = env.JWT_SECRET_KEY || 'secret';
    JWT_TOKEN_TYPE = env.JWT_TOKEN_TYPE || 'Bearer';
    JWT_ACCESS_TOKEN_LIFETIME: number = env.JWT_ACCESS_TOKEN_LIFETIME ?
        parseInt(env.JWT_ACCESS_TOKEN_LIFETIME) : 60 * 5;
}

const SETTINGS = new Settings();

export default SETTINGS;
