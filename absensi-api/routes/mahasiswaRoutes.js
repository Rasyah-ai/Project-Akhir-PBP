const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/mahasiswaController');
const auth = require('../middleware/authMiddleware');

// Semua route mahasiswa dilindungi JWT
router.post('/', auth, ctrl.createMahasiswa);
router.get('/', auth, ctrl.getAllMahasiswa);
router.get('/:id', auth, ctrl.getMahasiswaById);
router.put('/:id', auth, ctrl.updateMahasiswa);
router.delete('/:id', auth, ctrl.deleteMahasiswa);

module.exports = router;
