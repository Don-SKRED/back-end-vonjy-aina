const mongoose = require("mongoose");

const diseaseSchema = mongoose.Schema(
	{
		name: { type: String, required: true },
		medicine: { type: String, required: true },
		treatment: { type: String, required: true }
	});

module.exports = mongoose.model('Disease', diseaseSchema);