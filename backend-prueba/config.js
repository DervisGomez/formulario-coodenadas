var config = {
	server:{
		port : process.env.PORT || 8888
	},
 	db:{
 		port: process.env.DB_URI || 'mongodb://localhost/prueba'
	},
	redis :{
 		port : process.env.REDISCLOUD_URL || 'redis://127.0.0.1:6379'
 	},
	token:{
		secret : 'wusecrettoken',
		bcrypt_salt_rounds: 10,
		bcrypt_salt: 's0/\/\P4$$w0rD',
		days:1
	},
	path: {
		uploads: './uploads'
	},	
  	application: {
    	controllers: {
      	default: 'index',
      	current: ''
    	}
 	},
};
 
module.exports = config;