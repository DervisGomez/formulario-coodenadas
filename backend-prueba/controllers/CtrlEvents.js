let Events= require('../models/SchemaEvents')
var redis = require('redis');
var client = redis.createClient(global.config.redis.port)

module.exports = {
	create: async (req, res) => {
		try{
			let latitude = parseFloat(req.body.latitude)
            let longitude = parseFloat(req.body.longitude)
            req.body.location = { type:'Point', coordinates:[longitude,latitude] }
			let newEvent = new Events(req.body)
			let event = await newEvent.save()
			client.publish('newEvent', JSON.stringify(event));
			res.status(201).json({
		      message: 'saved',
		      _id: event._id
		    })
		}catch(err){
			res.status(500).json( {
		        message: 'Error al guardar el evento',
		        error: err
		    })
		}
	},
	list: async (req, res) => {
		try{
			let filter={}
			if (req.query.keywords){
				filter={ $text : { $search : req.query.keywords}}
				console.log(filter)
			}
			let events = await Events.find(filter);
			res.status(200).json(events)
		}catch(err){
			res.status(500).json( {
		        message: 'Error obteniendo la cerveza',
		        error: err
		    })
		}		
	}
}