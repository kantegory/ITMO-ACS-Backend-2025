import {env} from 'process';

class Settings {
    APP_HOST: string = env.GATEWAY_HOST || '0.0.0.0';
    APP_PORT: number = env.GATEWAY_PORT ? parseInt(env.GATEWAY_PORT) : 3000;
    API_USER_PORT: number = env.USER_SERVICE_PORT ? parseInt(env.USER_SERVICE_PORT) : 3001;
    API_PROPERTY_PORT: number = env.PROPERTY_SERVICE_PORT ? parseInt(env.PROPERTY_SERVICE_PORT) : 3002;
    API_BOOKING_PORT: number = env.BOOKING_SERVICE_PORT ? parseInt(env.BOOKING_SERVICE_PORT) : 3003;
    API_MESSAGE_PORT: number = env.MESSAGE_SERVICE_PORT ? parseInt(env.MESSAGE_SERVICE_PORT) : 3004;
    API_USER_HOST: string = env.USER_SERVICE_HOST || 'user-service';
    API_PROPERTY_HOST: string = env.PROPERTY_SERVICE_HOST || 'property-service';
    API_BOOKING_HOST: string = env.BOOKING_SERVICE_HOST || 'booking-service';
    API_MESSAGE_HOST: string = env.MESSAGE_SERVICE_HOST || 'message-service';
}

const SETTINGS = new Settings();

export default SETTINGS;
