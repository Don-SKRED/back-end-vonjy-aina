const express = require('express');
const app = express();
const routerCase = require('./routes/case');
const routerHospital = require('./routes/hospital');
const routerTechnical = require('./routes/technical');
const routerTips = require('./routes/tips');
const routerDrug = require('./routes/drug');
const routerDisease = require('./routes/disease');
const mongoose = require('mongoose');
var bodyParser = require('body-parser');
var fs = require('fs');
var path = require('path');
require('dotenv/config');


//connection to the database mongodb
mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("connection successfull"))
    .catch((err) => console.log(err));

// Pour gérer la requête POST venant de l'application front-end,
// Avec ceci, Express prend toutes les requêtes qui ont comme Content-Type  application/json  et met à disposition leur  body  directement sur l'objet req, ce qui nous permet d'écrire le middleware
// app.use(express.json());



//CORS Cross Origin Resource Sharing 
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
  });

  //Le module « body-parser » permet de lire (parser) les données HTTP-POST.
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

//router
//cela indique à Express qu'il faut gérer la ressource images de maniére statique à chaque fois qu'il y a une requête vers la route /uploads
// app.use('/images', express.static(path.join(__dirname, '/images')));
app.use('/images', express.static(path.join(__dirname, 'images')));
app.use('/api/case', routerCase);
app.use('/api/hospital', routerHospital);
app.use('/api/technical', routerTechnical);
app.use('/api/drug', routerDrug);
app.use('/api/disease', routerDisease);
app.use('/api/tips', routerTips);




module.exports = app;
