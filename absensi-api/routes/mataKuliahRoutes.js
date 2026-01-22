const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/mataKuliahController');

router.post('/', auth, ctrl.createMatkul);
router.get('/', auth, ctrl.getAllMatkul);
router.get('/:id', auth, ctrl.getMatkulById);
router.put('/:id', auth, ctrl.updateMatkul);
router.delete('/:id', auth, ctrl.deleteMatkul);

module.exports = router;
