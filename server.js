const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Pedido = require('./models/pedido');

const app = express();
app.use(cors());
app.use(express.json());

// Conectar a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB conectado correctamente"))
    .catch(err => console.error(err));

app.post('/api/pedido', async (req, res) => {
    const data = req.body;

    let pedido;

    if (data.id_pedido === 0) {
        // Crear nuevo pedido
        pedido = new Pedido({
            id_pedido: Date.now(), 
            id_cliente: data.id_cliente,
            id_estado_pedido: data.id_estado_pedido,
            fecha: data.fecha,
            total: data.total
        });

        await pedido.save();
        return res.json({ mensaje: "Pedido creado", pedido });
    } else {
        // Editar un pedido que ya existe
        pedido = await Pedido.findOneAndUpdate(
            { id_pedido: data.id_pedido },
            data,
            { new: true }
        );

        return res.json({ mensaje: "Pedido actualizado", pedido });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Servidor escuchando en puerto ${process.env.PORT}`);
});
