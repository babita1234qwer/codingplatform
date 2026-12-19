const { createClient } = require('redis');


const redisclient = createClient({
    username: 'default',
    password: 'N5Off5yk6rWYqYjTcHzLUe0b62HR1loM',
    socket: {
        host: 'redis-13838.c241.us-east-1-4.ec2.cloud.redislabs.com',
        port: 13838
    }
});

module.exports = redisclient;
