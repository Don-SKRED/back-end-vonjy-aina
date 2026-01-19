const express = require('express');
const diseaseCtrl = require('../controllers/disease');

const router = express.Router();

router.get('/', diseaseCtrl.getAllDisease);
router.post('/', diseaseCtrl.createDisease);

module.exports = router;