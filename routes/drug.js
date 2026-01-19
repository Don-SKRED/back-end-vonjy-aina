const express = require('express');
const drugCtrl = require('../controllers/drug');
const router = express.Router();

router.get('/', drugCtrl.getAllDrug);
router.post('/', drugCtrl.createDrug);

module.exports = router;