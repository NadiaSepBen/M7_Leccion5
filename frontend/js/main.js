const API_URL = "http://localhost:3000/clientes";

const formulario = document.getElementById("cliente-form");
const botonCargar = document.getElementById("cargar-clientes");
const clientesList = document.getElementById("clientes-list");
const mensaje = document.getElementById("mensaje");

const mostrarMensaje = (texto, tipo) => {
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;
};

const renderClientes = (clientes) => {
  clientesList.innerHTML = "";

  if (clientes.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No hay clientes registrados.";
    item.classList.add("sin-registros");

    clientesList.appendChild(item);
    return;
  }

  clientes.forEach((cliente) => {
    const item = document.createElement("li");

    item.textContent = `${cliente.nombre} — ${cliente.email}`;

    clientesList.appendChild(item);
  });
};

const obtenerClientes = async () => {
  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error("No fue posible obtener los clientes");
    }

    const clientes = await respuesta.json();

    renderClientes(clientes);
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
};

const crearCliente = async (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nombre || !email) {
    mostrarMensaje(
      "Debes ingresar el nombre y el correo electrónico.",
      "error"
    );

    return;
  }

  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        nombre,
        email,
      }),
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(
        resultado.mensaje || "No fue posible agregar el cliente"
      );
    }

    mostrarMensaje("Cliente agregado correctamente.", "exito");

    formulario.reset();

    await obtenerClientes();
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
};

botonCargar.addEventListener("click", obtenerClientes);
formulario.addEventListener("submit", crearCliente);





