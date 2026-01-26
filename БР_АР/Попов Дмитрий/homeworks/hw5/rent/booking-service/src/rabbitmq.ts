import amqplib, {Channel, ChannelModel} from 'amqplib';

let channel: Channel, connection: ChannelModel;

export async function connectRabbitMQ() {
    try {
        const amqpServer = 'amqp://rabbitmq:5672';
        connection = await amqplib.connect(amqpServer);
        channel = await connection.createChannel();

        await channel.assertQueue('booking_events');

        console.log('Connected to RabbitMQ from booking-service');
    } catch (error) {
        console.error('Error connecting to RabbitMQ:', error);
    }
}

export async function sendBookingCreatedEvent(data: any) {
    if (channel) {
        channel.sendToQueue(
            'booking_events',
            Buffer.from(JSON.stringify({
                ...data,
                eventType: 'booking-created',
                timestamp: new Date().toISOString(),
            })),
        );
        console.log('Booking created event sent to RabbitMQ');
    }
}
