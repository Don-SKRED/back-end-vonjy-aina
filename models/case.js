const mongoose = require('mongoose');


const emergencyCase = mongoose.Schema({
    name: {type: String, required: true},
    situation: {type: String, required: true},
    //  technical: [{type: String, required: true}],
    technicals: [{type: mongoose.Schema.Types.ObjectId, ref: 'Technical'}],
    action: [String],
    representation: {
        type : String,
        required: true
    }
    // representation: {type: String},
});

module.exports = mongoose.model('EmergencyCase', emergencyCase);