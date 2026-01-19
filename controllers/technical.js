const techModel = require("../models/technical");
const multer = require('multer');



// const storage = multer.diskStorage({
// 	destination: (req, file, callback) => {
// 	  callback(null, 'images/technical');
// 	},
// 	filename: (req, file, callback) => {
// 	  const n = file.originalname.split(' ').join('_');
// 	  const name = n.split('.')[0];
// 	//   const extension = MIME_TYPES[file.mimetype];
// 	const extension = file.mimetype.split('/')[1];
// 	callback(null, name + Date.now() + '.' + extension);
// 	}
//   });

//   const upload = multer({
// 	storage: storage
//   });
//   exports.uploadTechnicalImage = upload.single('representation');

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		if (file.fieldname === "illustration") {
			cb(null, 'images/technical/illustration')
		}
		else if (file.fieldname === "representation") {
			cb(null, 'images/technical');
		}
	},
	filename: (req, file, callback) => {
		const n = file.originalname.split(' ').join('_');
		const name = n.split('.')[0];
		//   const extension = MIME_TYPES[file.mimetype];
		const extension = file.mimetype.split('/')[1];
		callback(null, name + Date.now() + '.' + extension);
	}
});
//lorsque l'on veut upload plusiers fichiers de field differents on utilise fields sinon single
//on utilisera plus bas files au lieu de file sachant que files est un array
const upload = multer({
	storage: storage
});
exports.uploadTechnicalImage = upload.fields([
	{
		name: "representation",
		maxCount: 1
	},
	{
		name: "illustration",
		maxCount: 1
	},
]);

exports.createTech = (req, res) => {

	const tech = req.file ? new techModel({
		name: req.body.name,
		step: req.body.step,
		representation: `/images/technical/${req.file.filename}`,
		illustration: `/images/technical/${req.file.filename}`
	}) : new techModel({ ...req.body });
	tech.save().then(
		() => {
			console.log("new technical add");
			res.status(201).json({
				message: "new technical add"
			});
		}
	)
		.catch((err) => {
			console.log(err);
			res.status(400).json({
				error: err
			})
		})
}

// exports.createTech = (res, req) => {
// 	const techn = new techModel(
// {		nom: req.body.nom,
// 		step:req.body.step,
// 		illustration:req.body.illustration,
// 	})

// 	techn.save()
// 	.then(() =>{
// 		console.log("new technical add");
// 		res.status(201).json({
// 			message: "new technical add"
// 		});
// 	})
// 	.catch((err) => {
// 		console.log(err);
// 		res.status(400).json({
// 			error: err
// 		});
// 	});
// };
exports.getAllTechn = (req, res) => {

	techModel.find()
		.then((t) => {
			console.log("get all tech");
			res.status(201).json({
				data: t
			});
		})
		.catch((error) => {
			console.log(error);
			res.status(400).json({
				error: error
			});
		})
}

exports.modifyTech = (req, res) => {
	const technical = req.files ? {
		name: req.body.name,
		step: req.body.step,
		representation: `/images/technical/${req.files.representation[0].filename}`,
		illustration: `/images/technical/illustration/${req.files.illustration[0].filename}`
	} : { ...req.body };
	techModel.findOne({ _id: req.params.id })
		.then((em) => {
			techModel.updateOne({ _id: req.params.id }, technical).then(
				() => {
					res.status(201).json({
						message: 'techn updated successfully!'
					});
				}
			).catch(
				(error) => {
					console.log(error);
					res.status(400).json({
						error: error
					});
				}
			);
		})

}
exports.getOneTech = (req, res) => {
	techModel.findOne({
		_id: req.params.id
	}).then(
		(em) => {
			console.log("technical find");

			res.status(200).json({
				data: em
			});
		}
	).catch(
		(err) => {
			res.status(404).json({
				error: err
			});
		}
	);
};
