const { Absensi, Mahasiswa, MataKuliah } = require('../models');

exports.createAbsensi = async (req, res) => {
    try {
        const { tanggal, status, mahasiswa_id, mata_kuliah_id } = req.body;

        const absensi = await Absensi.create({
            tanggal,
            status,
            mahasiswa_id,
            mata_kuliah_id
        });

        res.status(201).json({
            message: 'Absensi berhasil ditambahkan',
            absensi
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getAllAbsensi = async (req, res) => {
    try {
        const absensi = await Absensi.findAll({
            include: [Mahasiswa, MataKuliah]
        });
        res.json(absensi);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAbsensiById = async (req, res) => {
    try {
        const absensi = await Absensi.findByPk(req.params.id, {
            include: [Mahasiswa, MataKuliah]
        });

        if (!absensi) {
            return res.status(404).json({ message: 'Absensi tidak ditemukan' });
        }

        res.json(absensi);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateAbsensi = async (req, res) => {
    try {
        const absensi = await Absensi.findByPk(req.params.id);
        if (!absensi) {
            return res.status(404).json({ message: 'Absensi tidak ditemukan' });
        }

        await absensi.update(req.body);

        res.json({
            message: 'Absensi berhasil diperbarui',
            absensi
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteAbsensi = async (req, res) => {
    try {
        const absensi = await Absensi.findByPk(req.params.id);
        if (!absensi) {
            return res.status(404).json({ message: 'Absensi tidak ditemukan' });
        }

        await absensi.destroy();

        res.json({ message: 'Absensi berhasil dihapus' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
