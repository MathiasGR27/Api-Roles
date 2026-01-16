const express = require('express');
const router = express.Router();
const Usuario = require('../models/usuario');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const dotenv = require('dotenv');
dotenv.config();

const SECRET = process.env.SECRET;

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const usuario = await Usuario.findOne({ where: { username } });

        if (!usuario) {
            res.status(404).json({ message: 'Usuario no encontrado' });
        }

        const passwordValid = await bcrypt.compare(password, usuario.password);
        if (!passwordValid) {
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }

        const token = jwt.sign({ id: usuario.id, username: usuario.username }, SECRET, { expiresIn: '5min' });

        res.status(200).json({ token });
    } catch (error) {
        console.log("Error en login: "+error);
    }
});

router.post('/registro', async (req, res) => {
    try {
        const { username, password } = req.body;
        const usuario = await Usuario.findOne({ where: { username } });
        if (usuario) {
            return res.status(400).json({ message: 'Ya existe el nombre de usuario' });
        }
        const newUsuario = await Usuario.create({ username, password });
        res.status(201).json({ message: 'Usuario registrado exitosamente', "usuario": newUsuario.username});
    } catch (error) {
        console.log("Error en registro: "+error);
        res.status(500).json({ message: 'Error al registrar usuario' });
    }
});

module.exports = router;