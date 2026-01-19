const emergency = require('../models/case');
const techModel = require("../models/technical");

exports.createCase = (req, res) => {
    //pour ajouter un fichier à la requête, le front-end doit envoyer les données de la requete
    // sous la forme form-data et non sous la forme JSON 
    //nous devons donc l'analyser à l'aide de json.parse() pour obtenir un objet utilisable
    // const emObject = JSON.parse(req.body.emergency); 
    // const em = new emergency({
    //     ...emObject,
    //     representation:
    //     `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
    // })
    const em = new emergency({
         name: req.body.name,
         situation:req.body.situation,
        //  technical: req.body.technical,
        technical: techModel._id,
         action: req.body.action,
      representation:
        // `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
          `$/images/${req.file.filename}`
 
    })
    em.save().then(
        () => {
            console.log('post saved successfully');
            res.status(201).json({
                message: 'Post Saved Successfully'
            });
        }
    ).catch(
        (err) => {
            console.log(err);
            res.status(400).json({
                error:err
            });
        }
    );
};

exports.getAllCase = (req, res) => {
    emergency.find().then(
        (em) => {
            console.log('get All case');
            res.status(200).json({
                data: em
            });
        }
    ).catch(
        (err) => {
            console.log(err);
            res.status(400).json({
                error:err
            });
        }
    );
};

exports.getOneCase = (req, res) => {
    emergency.findOne({
        _id:req.params.id
    }).then(
        (em) => {
            console.log("emergency find");

            res.status(200).json({
                data: em
            });
        }
    ).catch(
        (err) => {
            res.status(404).json({
                error:err
            });
        }
    );
};
exports.modifyCase = (req, res) => {
 
        const emerge = req.file ? {
            name: req.body.name,
            action:req.body.action,
            situation:req.body.situation,
            technical:req.body.technical,
               representation:
            // `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
             `/images/${req.file.filename}`
       } : { ...req.body };
       emergency.findOne({_id: req.params.id})
       .then((em) => {
            emergency.updateOne({ _id: req.params.id}, emerge).then(
                () => {
                    console.log('mise à jour effectué avec succès');
                  res.status(201).json({
                    message: 'Thing updated successfully!'
                  });
                }
              ).catch(
                (error) => {
                  res.status(400).json({
                    error: error
                  });
                }
              );
       })
}