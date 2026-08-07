require('dotenv').config();

const express = require('express');
const cors = require('cors');
const sequelize = require("./config/database");
const clientesRoutes = require("./routes/clientes.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/clientes", clientesRoutes);

const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión con PostgreSQL establecida correctamente");

    await sequelize.sync();
    console.log("Modelo sincronizado con la base de datos");

    app.listen(PORT, () => {
      console.log(`Servidor funcionando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(
      "No fue posible iniciar la aplicación:",
      error.message
    );
  }
};

iniciarServidor();

