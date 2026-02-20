const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const { connectDB, sequelize } = require('./config/db');
const cors = require('cors');
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const registrationRoutes = require('./routes/registrationRoutes');
const loginRoutes = require('./routes/loginRoutes');

app.use('/api/register', registrationRoutes);
app.use('/api/login', loginRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: ' Shopping Website API',
        endpoints: {
            register: 'POST /api/register',
            login: 'POST /api/login',
        },
    });
});

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => {
        console.log(` Server running  → http://localhost:${PORT}`);
        console.log(` POST http://localhost:${PORT}/api/register`);
        console.log(` POST http://localhost:${PORT}/api/login`);
    });
};

startServer();