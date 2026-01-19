const express = require("express");
const tipsCtrl = require('../controllers/tips');

const router = express.Router();

router.get('/', tipsCtrl.getAllTips);
router.post('/', tipsCtrl.createTips);

module.exports = router;