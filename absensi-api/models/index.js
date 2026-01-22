const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('admin','dosen','mahasiswa'), defaultValue: 'mahasiswa' }
}, {
    tableName: 'users', // <--- ini menyesuaikan nama tabel MySQL
    freezeTableName: true,    // <--- agar Sequelize tidak menambahkan 's'
    timestamps: false
});

const Mahasiswa = sequelize.define('Mahasiswa', {
    nim: { type: DataTypes.STRING, unique: true, allowNull: false },
    jurusan: { type: DataTypes.STRING },
    user_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'users', // <--- nama tabel users
            key: 'id'
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    }
}, {
    tableName: 'mahasiswa',
    freezeTableName: true,
    timestamps: false
});

const MataKuliah = sequelize.define('MataKuliah', {
    kode_mk: { type: DataTypes.STRING, unique: true, allowNull: false },
    nama_mk: { type: DataTypes.STRING, allowNull: false },
    sks: { type: DataTypes.INTEGER, allowNull: false }
},  {
    tableName: 'mata_kuliah',
    freezeTableName: true,
    timestamps: false
});

const Absensi = sequelize.define('Absensi', {
    tanggal: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('hadir','izin','sakit','alpa'),
        allowNull: false
    },
    mahasiswa_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    mata_kuliah_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    tableName: 'absensi',
    freezeTableName: true,
    timestamps: false
});

// Relasi
User.hasOne(Mahasiswa, { foreignKey: 'user_id' });
Mahasiswa.belongsTo(User, { foreignKey: 'user_id' });

Mahasiswa.hasMany(Absensi, { foreignKey: 'mahasiswa_id' });
Absensi.belongsTo(Mahasiswa, { foreignKey: 'mahasiswa_id' });

MataKuliah.hasMany(Absensi, { foreignKey: 'mata_kuliah_id' });
Absensi.belongsTo(MataKuliah, { foreignKey: 'mata_kuliah_id' });

module.exports = { User, Mahasiswa, MataKuliah, Absensi, sequelize };
