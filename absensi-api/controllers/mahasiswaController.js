const { Mahasiswa, User } = require('../models');

exports.createMahasiswa = async (req, res) => {
    try {
        const { user_id, nim, jurusan } = req.body;
        const mahasiswa = await Mahasiswa.create({ user_id, nim, jurusan });
        res.json({ message: 'Mahasiswa berhasil dibuat', mahasiswa });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllMahasiswa = async (req, res) => {
    try {
        const mahasiswa = await Mahasiswa.findAll({ include: User });
        res.json(mahasiswa);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMahasiswaById = async (req, res) => {
    try {
        const mahasiswa = await Mahasiswa.findByPk(req.params.id, { include: User });
        if (!mahasiswa) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
        res.json(mahasiswa);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateMahasiswa = async (req, res) => {
    try {
        const mahasiswa = await Mahasiswa.findByPk(req.params.id);
        if (!mahasiswa) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
        await mahasiswa.update(req.body);
        res.json({ message: 'Mahasiswa berhasil diperbarui', mahasiswa });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteMahasiswa = async (req, res) => {
    try {
        const mahasiswa = await Mahasiswa.findByPk(req.params.id);
        if (!mahasiswa) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
        await mahasiswa.destroy();
        res.json({ message: 'Mahasiswa berhasil dihapus' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
