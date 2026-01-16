const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const SECRET = process.env.SECRET;

const tokenAutenticacion = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        res.status(401).json({ message: 'Token no proporcionado' });
    }

    jwt.verify(token, SECRET, (error, usuario) => {
        if (error) {
            res.status(403).json({ message: 'Token inválido' });
        }
        req.user = usuario;
        next();
    });
}

module.exports = tokenAutenticacion;