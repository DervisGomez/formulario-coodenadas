

exports.socket = (io,socket,client) => {

	console.log(socket.id)
	socket.join('sin-filter')

	socket.on('room-add', function(room) {
        if(room.cant==1)
            socket.leave('sin-filter')
        socket.join(room.word.toUpperCase())
    });

    socket.on('room-remove', function(room) {
        if (room.cant>1) {
            for (var i = room.words.length - 1; i >= 0; i--) {
                socket.leave(room.words[i].toUpperCase())
            }
            socket.join('sin-filter')
        }else{
            socket.leave(room.word.toUpperCase())
        }        
    });

    socket.on('disconnect', () => {
    	console.log('chao')
    })

    
}