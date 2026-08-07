const Cliente = require("../models/Cliente");

const obtenerClientes = async (_req, res) => {
  try {
    const clientes = await Cliente.findAll();

    res.status(200).json(clientes);
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "No fue posible obtener los clientes",
      error: error.message,
    });
  }
};

const crearCliente = async (req, res) => {
  try {
    const { nombre, email } = req.body;

    if (!nombre || !email) {
      return res.status(400).json({
        ok: false,
        mensaje: "El nombre y el email son obligatorios",
      });
    }

    const cliente = await Cliente.create({
      nombre,
      email,
    });

    res.status(201).json(cliente);
  } catch (error) {
    res.status(400).json({
      ok: false,
      mensaje: "No fue posible crear el cliente",
      error: error.message,
    });
  }
};

module.exports = {
  obtenerClientes,
  crearCliente,
};