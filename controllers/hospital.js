const hospital = require('../models/hospital');

exports.createHosp = (req, res) => {
    const hos = new hospital(req.body);
    hos.save().then(
        () => {
            res.status(201).json({
                message: "post save succesfully"
            })
        }
    ).catch(
        (err) => {
            res.status(401).json({
                error: err
            })
        }
    );
};

exports.getAllHos = (req, res) => {
    hospital.find().then(
        (hos) => {
            res.status(200).json(hos);
        }
    ).catch(
        (err) => {
            res.status(400).json({
                error: err
            });
        }
    );
};
