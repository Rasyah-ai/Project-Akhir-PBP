const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/absensiController');

router.post('/', auth, ctrl.createAbsensi);
router.get('/', auth, ctrl.getAllAbsensi);
router.get('/:id', auth, ctrl.getAbsensiById);
router.put('/:id', auth, ctrl.updateAbsensi);
router.delete('/:id', auth, ctrl.deleteAbsensi);

module.exports = router;
