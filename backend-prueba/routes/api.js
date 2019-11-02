let express = require('express')
let	router = require('express-promise-router')()
let RouterEvents = require('./RouterEvents')

router.use('/event', RouterEvents);

router.get('/', (req, res, next) => {
    res.send('api prueba tecnica las rutas de los end point deben seguir la regla :  /api/url')
});

module.exports = router;