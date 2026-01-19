const express = require('express');
const hospitalCtrl = require('../controllers/hospital');
const router = express.Router();

router.get('/', hospitalCtrl.getAllHos);
router.post('/', hospitalCtrl.createHosp);
module.exports = router;
