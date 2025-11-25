const mongoose = require("mongoose");
const ClienteSchema = new mongoose.Schema({
    nombre_completo: {},
    dui: {},
    telefono: {},
    correo: {},
    direccion: {
        departamento: {},
        municipio: {},
        colonia: {},
        detalle: {}
  },
  auditoria: {
    creado_en: {
      
    },
    creado_por: {}
  }
});
module.exports = mongoose.model('Cliente', ClienteSchema);