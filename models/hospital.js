const mongoose = require('mongoose');

const hospitalSchema = mongoose.Schema({
    name:{type: String, required: true},
    position:{type: String, required: true},
    number:{type: String, required: true}
});

module.exports = mongoose.model('hospital', hospitalSchema);