import amqplib, {Channel, ChannelModel} from 'amqplib';
import {PropertyService} from './services/property.service';
import {PropertyStatus} from './models/property.entity';

const propertyService = new PropertyService();

let channel: Channel, connection: ChannelModel;

export async function connectRabbitMQ() {
    try {
        const amqpServer = 'amqp://rabbitmq:5672';
        connection = await amqplib.connect(amqpServer);
        channel = await connection.createChannel();

        await channel.assertQueue('booking_events');

        console.log('Connected to RabbitMQ from property-service');

        await channel.consume('booking_events', (data) => {
            if (data) {
                const eventData = JSON.parse(Buffer.from(data.content).toString());
                console.log(`Property service received booking event: ${eventData.eventType}`, eventData);

                processBookingEvent(eventData);

                channel.ack(data);
            }
        });
    } catch (error) {
        console.error('Error connecting to RabbitMQ:', error);
    }
}

async function processBookingEvent(eventData: { eventType: string; propertyId: string }) {
    switch (eventData.eventType) {
        case 'booking-created':
            try {
                const {propertyId} = eventData;
                if (propertyId) {
                    await propertyService.update(propertyId, {status: PropertyStatus.RENTED});
                    console.log(`Property ${propertyId} status updated to RENTED due to booking creation`);
                } else {
                    console.warn('Received booking-created event without propertyId', eventData);
                }
            } catch (error) {
                console.error('Error updating property status:', error);
            }
            break;
        default:
            console.log(`Unknown event type: ${eventData.eventType}`);
    }
}
