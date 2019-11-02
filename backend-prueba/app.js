var express = require('express');
var path = require('path');
var db = require('mongoose');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var multer = require('multer');
var cors =  require('cors');
var bodyParser = require('body-parser');
global.config = require('./config');
var apiRouter = require('./routes/api');

db.Promise = global.Promise;

db.connect(global.config.db.port,{useCreateIndex: true, useNewUrlParser: true, useUnifiedTopology: true})
.then(db => console.log('db is conected '+ global.config.db.port))
.catch(err => console.log(err));

var app = express();

app.set('port',global.config.server.port);

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use('/uploads', express.static(__dirname +'/uploads'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors())

app.use('/api', apiRouter);

module.exports = { app, db };