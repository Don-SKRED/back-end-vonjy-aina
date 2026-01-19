const mongoose = require("mongoose");

const drugSchema = mongoose.Schema({
    name: {type: String, required: true},
    use: {type: String, required: true},
    note: {type: String, required: true}
})

module.exports = mongoose.model("Drug", drugSchema);