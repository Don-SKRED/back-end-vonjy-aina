const Disease = require('../models/disease');

exports.getAllDisease = (req, res) => {
    Disease.find().then(
        (result) => {
            res.status(201).json({
                data: result
            })
        }
    ).catch(
        (err) => {
            res.status(400).json(
                {
                    error: err
                }
            )
        }
    )
}

exports.createDisease = (req, res) => {
    const diseaseVar = new Disease(req.body);

    diseaseVar.save().then(
        () => {
            console.log("disease create")
            res.status(201).json({
                message: "disease create"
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

