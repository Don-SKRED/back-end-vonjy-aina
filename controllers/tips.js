const tipsModel = require("../models/tips");

exports.createTips = (req, res) => {

	const tipsVar = new tipsModel(req.body);
	tipsVar.save().then(
		() => {
			   console.log("tips create");
            res.status(201).json({
                message: "tips create"
            });
		}
		)
	.catch(
		(error) => {
			res.status(400).json({
				ErrorMessage: error
			});
		}
		)
}

exports.getAllTips = (req, res) => {

	tipsModel.find().then(
		(result) => {
			console.log('get Tips');
			res.status(201).json({
				data: result
			});
		}
		)
	.catch(
		(error) => {
			res.status(400).json({
				ErrorMessage: error
			});
		}
		)
}