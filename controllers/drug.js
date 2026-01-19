const Drug = require('../models/drug');

exports.createDrug = (req, res) => {
    const drugVar = new Drug(req.body);

    drugVar.save().then(
        () => {
            console.log("drug create");
            res.status(201).json({
                message: "drug create"
            })
        }
    ).catch(
        (err) => {

            res.status(400).json({
                error: err
            })
        }
    )
}

exports.getAllDrug = (req, res) => {
    Drug.find().then(
        (result) => {
            console.log("get All drug")
            res.status(201).json(
                {
                    data: result
                }
            )
        }
    ).catch(
        (err) => {
            res.status(400).json({
                error: err
            })
        }
    )
}