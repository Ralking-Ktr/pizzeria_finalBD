const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
    id_pedido: Number,
    id_cliente: Number,
    id_estado_pedido: Number,
    fecha: String,
    total: Number
}, {
    collection: 'pedido' 
});

module.exports = mongoose.model('Pedido', PedidoSchema);
