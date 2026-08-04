const proyectos = [
  {
    nombre: "Página web de recetas",
    desc: "Aplicación web para compartir recetas familiares.",
    tech: "HTML, CSS, JavaScript"
  },
  {
    nombre: "App Android de registro clínico",
    desc: "Prototipo para digitalizar admisión y triaje en un centro de salud.",
    tech: "Java, XML, Android Studio"
  },
  {
    nombre: "Calendario financiero",
    desc: "Herramienta para registrar ingresos y gastos diarios.",
    tech: "Python, python-docx"
  },
  {
    nombre: "Diseño gráfico",
    desc: "Creación de logotipos y cuadros personalizados.",
    tech: "CorelDRAW, Photoshop"
  }
];

const contenedor = document.getElementById("listaProyectos");

proyectos.forEach(p => {
  const div = document.createElement("div");
  div.className = "proyecto";
  div.innerHTML = `
    <h3>${p.nombre}</h3>
    <p>${p.desc}</p>
    <p><strong>Tecnologías:</strong> ${p.tech}</p>
  `;
  contenedor.appendChild(div);
});
