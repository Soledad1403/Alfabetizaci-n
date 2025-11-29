// Función para mostrar/ocultar subtemas
function toggleSubtopic(id) {
    const element = document.getElementById(id);

    // Ocultar si ya estaba visible
    if (element.style.display === "block") {
        element.style.display = "none";
    } else {
        // Ocultar todos los subtemas primero
        const allSubtopics = document.querySelectorAll(".subtopic-content");
        allSubtopics.forEach(sub => sub.style.display = "none");

        // Mostrar el subtema seleccionado
        element.style.display = "block";
    }
}
