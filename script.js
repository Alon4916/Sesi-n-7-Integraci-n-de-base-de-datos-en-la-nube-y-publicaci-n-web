const nombre = document.getElementById("nombre");
const grupo = document.getElementById("grupo");
const fecha = document.getElementById("fecha");
const actividad = document.getElementById("actividad");
const descripcion = document.getElementById("descripcion");
const resultado = document.getElementById("resultado");
const conclusion = document.getElementById("conclusion");

const salida = document.getElementById("salida");

const btnGuardar = document.getElementById("btnGuardar");
const btnConsultar = document.getElementById("btnConsultar");

function obtenerDatos() {
  return {
    nombre: nombre.value,
    grupo: grupo.value,
    fecha: fecha.value,
    actividad: actividad.value,
    descripcion: descripcion.value,
    resultado: resultado.value,
    conclusion: conclusion.value
  };
}

btnGuardar.addEventListener("click", async () => {

  const datos = obtenerDatos();

  try {
    await addDoc(collection(db, "bitacora"), datos);
    alert("Guardado en Firebase");
  } catch (e) {
    console.log(e);
  }
});

btnConsultar.addEventListener("click", async () => {

  salida.textContent = "Cargando...\n";

  const querySnapshot = await getDocs(collection(db, "bitacora"));

  let texto = "";

  querySnapshot.forEach((doc) => {
    const d = doc.data();

    texto += `
Nombre: ${d.nombre}
Actividad: ${d.actividad}
Grupo: ${d.grupo}

`;
  });

  salida.textContent = texto;
});