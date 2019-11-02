let express = require('express')
let router = require('express-promise-router')()
let CtrlEvents = require('../controllers/CtrlEvents')

router.post('/',CtrlEvents.create);

router.get('/',CtrlEvents.list);

module.exports = router;
