let { app } = require('./app');

let server = require('http').createServer(app);

server.listen(app.get('port'), () => {
	console.log('port ' + app.get('port'));
});

let RealTime=require('./socket/RealTime')

let io = require('socket.io')(server);

var redis = require('redis');
var client = redis.createClient(global.config.redis.port);
client.subscribe('newEvent');

client.on("message", async function(channel, message){
    let event=JSON.parse(message)
    let keywords=event.description.toUpperCase().split(' ')
    for (var i = keywords.length - 1; i >= 0; i--) {
    	io.sockets.in(keywords[i]).emit(channel,event)
    }
    io.sockets.in('sin-filter').emit(channel,event)
}) 

io.on('connection', socket => {

	RealTime.socket(io,socket,client);

})