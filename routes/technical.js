const express = require('express');
const router = express.Router();
const technicalCtrl = require('../controllers/technical');
const multer = require('../middleware/multer-config');
router.get('/', technicalCtrl.getAllTechn);
router.post('/',technicalCtrl.uploadTechnicalImage, technicalCtrl.createTech);

router.get('/:id', technicalCtrl.getOneTech);
router.put('/:id',technicalCtrl.uploadTechnicalImage, technicalCtrl.modifyTech);


module.exports = router;