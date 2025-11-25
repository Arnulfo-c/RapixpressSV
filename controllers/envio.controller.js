const Envio = require("../models/envio");

// mostrar envios
exports.obtenerEnvios = async (req, res) => {
    try {
        const nuevoEnvio = await Envio.find();
        res.json(nuevoEnvio);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.crearEnvios = async (req, res) => {
    try {
        const nuevoEnvio = await Envio.create(req.body);
        res.json(nuevoEnvio);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.actualizarEnvios = async (req, res) => {
    try {
        const EnvioActualizado = await Envio.findByIdAndUpdate(req.params.id, req.body, { new: true});
        res.json(EnvioActualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.eliminarEnvios = async (req, res) => {
    try {
        await Envio.findByIdAndDelete(req.params.id);
        res.json({ message: "Envio eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.obtenerEnvioPorId = async (req, res) => {
    try {
        const envio = await Envio.findById(req.params.id);
        res.json(envio);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};