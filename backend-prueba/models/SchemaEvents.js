let mongoose = require('mongoose'),
      Schema = mongoose.Schema;

const eventSchema = new Schema({
    description: { type: String, required: [true, 'Descripción es requerido']},
    location: {
       type: { type: String },
       coordinates: []
    },

    status : { type:Number, default:1 },
    createAt : { type: Date, default: Date.now }
});
eventSchema.index({ description: 'text'})
eventSchema.index({ location: "2dsphere" });
module.exports = mongoose.model('event',eventSchema);