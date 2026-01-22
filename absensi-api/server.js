const express = require('express');
const app = express();
const cors = require('cors');
const { sequelize } = require('./models');
require('dotenv').config();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/mahasiswa', require('./routes/mahasiswaRoutes'));
app.use('/api/matakuliah', require('./routes/mataKuliahRoutes'));
app.use('/api/absensi', require('./routes/absensiRoutes'));

const PORT = process.env.PORT || 5000;
sequelize.sync()
    .then(() => {
        console.log('Database synced');
        app.listen(5000, () => console.log('Server running on port 5000'));
    })
    .catch(err => console.log(err));