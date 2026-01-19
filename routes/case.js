const express = require('express');
const caseCtrl = require('../controllers/case');
const multer = require('../middleware/multer-config');

const router = express.Router();

router.get('/', caseCtrl.getAllCase);
router.post('/',multer, caseCtrl.createCase);

router.get('/:id', caseCtrl.getOneCase);
router.put('/:id',multer, caseCtrl.modifyCase);
module.exports = router;