const mongoose = require("mongoose");
const EnvioSchema = new mongoose.Schema({
  destino: {
    departamento: {},
    municipio: {},
    colonia: {},
    detalle: {}
  },
  peso_kg: {},
  costo_usd: {},
  estado_actual: {},
  historial_estado: [
    {
      estado: {},
      fecha_cambio: {

      },
      comentario: {},
      usuario: {}
    },
    {
      estado: {},
      fecha_cambio: {

      },
      comentario: {},
      usuario: {}
    }
  ],
  id_repartidor_asignado: {},
  auditoria: {
    creado_en: {

    },
    creado_por: {}
  }
});
module.exports = mongoose.model('Envio', EnvioSchema);