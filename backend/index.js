const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const SECRET_KEY = 'mi_clave_secreta';
const REFRESH_SECRET = 'mi_clave_refresh_secreta';

// Simulacion de DB con roles
const users = [
    { id: 1, username: 'kevin', password: '123456', role: 'admin' },
    { id: 2, username: 'usuario', password: '123456', role: 'user' }
];

// Almacen temporal de refresh tokens
let refreshTokens = [];

const verifyToken = require('./middleware/auth.js');
const verifyRole = require('./middleware/role.js');

// POST /login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Credenciales inválidas - HERNANDEZ CASTRO KEVIN IVAN' });
    }

    const accessToken = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '5m' });
    const refreshToken = jwt.sign({ id: user.id, role: user.role }, REFRESH_SECRET, { expiresIn: '7d' });

    refreshTokens.push(refreshToken);

    res.json({ accessToken, refreshToken });
});

// POST /refresh
app.post('/refresh', (req, res) => {
    const { token } = req.body;

    if (!token || !refreshTokens.includes(token)) {
        return res.status(403).json({ message: 'Refresh token inválido o no proporcionado' });
    }

    jwt.verify(token, REFRESH_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Refresh token expirado' });
        }

        const newAccessToken = jwt.sign({ id: decoded.id, role: decoded.role }, SECRET_KEY, { expiresIn: '5m' });
        res.json({ accessToken: newAccessToken });
    });
});

// POST /logout
app.post('/logout', (req, res) => {
    const { token } = req.body;
    refreshTokens = refreshTokens.filter(t => t !== token);
    res.json({ message: 'Sesión cerrada correctamente' });
});

// GET /dashboard (cualquier usuario autenticado)
app.get('/dashboard', verifyToken, (req, res) => {
    res.json({ message: 'Bienvenido al dashboard - :D', user: req.user });
});

// GET /admin (solo admins)
app.get('/admin', verifyToken, verifyRole('admin'), (req, res) => {
    res.json({ message: 'Panel de administrador - HERNANDEZ CASTRO KEVIN IVAN', user: req.user });
});

// GET /public
app.get('/public', (req, res) => {
    res.json({ message: 'Ruta pública - HERNANDEZ CASTRO KEVIN IVAN' });
});

// GET /
app.get('/', (req, res) => {
    res.json({ message: '¡Hola mundo HERNANDEZ CASTRO KEVIN IVAN!' });
});

app.get('/steal', (req, res) => {
    console.log("TOKEN ROBADO:", req.query.token);
    res.sendStatus(200);
});

app.listen(4000, () => {
    console.log('Servidor corriendo - HERNANDEZ CASTRO en http://localhost:4000');
});
