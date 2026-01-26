import express from 'express';
import {createProxyMiddleware} from 'http-proxy-middleware';
import SETTINGS from './config/settings';
import cors from 'cors';

const app = express();
app.use(cors());

const PORT = SETTINGS.APP_PORT;
const HOST = SETTINGS.APP_HOST;


app.use('/api/auth', createProxyMiddleware({
    target: `http://${SETTINGS.API_USER_HOST}:${SETTINGS.API_USER_PORT}`,
    pathRewrite: {
        '^': '/auth',
    },
}));

app.use('/api/users', createProxyMiddleware({
    target: `http://${SETTINGS.API_USER_HOST}:${SETTINGS.API_USER_PORT}`,
    pathRewrite: {
        '^': '/users',
    },
}));

app.use('/api/properties', createProxyMiddleware({
    target: `http://${SETTINGS.API_PROPERTY_HOST}:${SETTINGS.API_PROPERTY_PORT}`,
    pathRewrite: {
        '^': '/properties',
    },
}));

app.use('/api/photos', createProxyMiddleware({
    target: `http://${SETTINGS.API_PROPERTY_HOST}:${SETTINGS.API_PROPERTY_PORT}`,
    pathRewrite: {
        '^': '/photo',
    },
}));

app.use('/api/bookings', createProxyMiddleware({
    target: `http://${SETTINGS.API_BOOKING_HOST}:${SETTINGS.API_BOOKING_PORT}`,
    pathRewrite: {
        '^': '/bookings',
    },
}));

app.use('/api/transactions', createProxyMiddleware({
    target: `http://${SETTINGS.API_BOOKING_HOST}:${SETTINGS.API_BOOKING_PORT}`,
    pathRewrite: {
        '^': '/transactions',
    },
}));

app.use('/api/messages', createProxyMiddleware({
    target: `http://${SETTINGS.API_MESSAGE_HOST}:${SETTINGS.API_MESSAGE_PORT}`,
    pathRewrite: {
        '^': '/messages',
    },
}));

app.get('/', (req, res) => {
    res.json({message: 'API Gateway is running'});
});

app.use(express.json());

app.listen(PORT, HOST, () => {
    console.log(`API Gateway is running on http://${HOST}:${PORT}`);
});
