const mongoose = require('mongoose');

const techSchema = mongoose.Schema({
	name: {type: String, required: true},
	step: [{type: String, required: true}],
	representation: {type: String},
	illustration: {type: String},
})

module.exports = mongoose.model('Technical',techSchema);
