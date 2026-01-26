import amqplib, {Channel, ChannelModel} from 'amqplib';

let channel: Channel, connection: ChannelModel;

export async function connectRabbitMQ() {
    try {
        const amqpServer = 'amqp://rabbitmq:5672';
        connection = await amqplib.connect(amqpServer);
        channel = await connection.createChannel();

        await channel.assertQueue('booking_events');

        console.log('Connected to RabbitMQ from user-service');

        await channel.consume('booking_events', (data) => {
            if (data) {
                const eventData = JSON.parse(Buffer.from(data.content).toString());
                console.log(`User service received booking event: ${eventData.eventType}`, eventData);

                processBookingEvent(eventData);

                channel.ack(data);
            }
        });
    } catch (error) {
        console.error('Error connecting to RabbitMQ:', error);
    }
}

function processBookingEvent(eventData: any) {
    switch (eventData.eventType) {
        case 'booking-created':
            break;
        default:
            console.log(`Unknown event type: ${eventData.eventType}`);
    }
}
