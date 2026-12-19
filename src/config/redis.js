const { createClient } = require('redis');


const redisclient = createClient({
    username: 'default',
    password: '*******',
    socket: {
        host: 'redis-13838.c241.us-east-1-4.ec2.cloud.redislabs.com',
        port: 13838
    }
});

module.exports = redisclient;
