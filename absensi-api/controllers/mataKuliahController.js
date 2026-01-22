const { MataKuliah } = require('../models');

exports.createMatkul = async (req, res) => {
    try {
        const matkul = await MataKuliah.create(req.body);
        res.json({ message: 'Mata Kuliah berhasil dibuat', matkul });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllMatkul = async (req, res) => {
    try {
        const matkul = await MataKuliah.findAll();
        res.json(matkul);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMatkulById = async (req, res) => {
    try {
        const matkul = await MataKuliah.findByPk(req.params.id);
        if (!matkul) return res.status(404).json({ message: 'Mata Kuliah tidak ditemukan' });
        res.json(matkul);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateMatkul = async (req, res) => {
    try {
        const matkul = await MataKuliah.findByPk(req.params.id);
        if (!matkul) return res.status(404).json({ message: 'Mata Kuliah tidak ditemukan' });
        await matkul.update(req.body);
        res.json({ message: 'Mata Kuliah berhasil diperbarui', matkul });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteMatkul = async (req, res) => {
    try {
        const matkul = await MataKuliah.findByPk(req.params.id);
        if (!matkul) return res.status(404).json({ message: 'Mata Kuliah tidak ditemukan' });
        await matkul.destroy();
        res.json({ message: 'Mata Kuliah berhasil dihapus' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
