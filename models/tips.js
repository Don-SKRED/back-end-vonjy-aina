const mongoose = require('mongoose');

const tipsSchema = mongoose.Schema({
    tipsValue: {type: String, required: true},
    
});

module.exports = mongoose.model('Tips', tipsSchema);