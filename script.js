const contenidos = {

    problema: `
        <h2>Planteamiento del problema</h2>

        <p>
        Antes de ingresar a la universidad, los estudiantes
        construyen ideas sobre lo que significa estudiar
        una profesión.
        </p>

        <p>
        En Psicología, las redes sociales pueden funcionar
        como una fuente de información mediante testimonios,
        publicaciones y representaciones de la vida
        universitaria y profesional.
        </p>

        <p>
        Sin embargo, estas representaciones pueden mostrar
        solamente algunos aspectos de la disciplina.
        Por ello, resulta importante explorar las expectativas
        previas y los cambios que los estudiantes identifican
        después de iniciar su formación.
        </p>

        <h3>Pregunta de investigación</h3>

        <p>
        ¿Qué relación existe entre la exposición a contenidos
        sobre Psicología en redes sociales antes del ingreso
        y las expectativas que construyen los estudiantes,
        así como los cambios que identifican después de su
        experiencia universitaria?
        </p>
        ${imagenSeccion("planteamiento.webp", "Planteamiento del problema")}
    `,

    objetivos: `
        <h2>Objetivos</h2>

        <h3>Objetivo general</h3>

        <p>
        Analizar la relación entre la exposición a contenidos
        sobre Psicología en redes sociales, las expectativas
        previas de los estudiantes y los cambios que identifican
        después de iniciar su formación universitaria.
        </p>

        <h3>Objetivos específicos</h3>

        <ul>
            <li>Identificar las redes sociales y contenidos consultados.</li>
            <li>Describir las expectativas previas sobre la carrera.</li>
            <li>Explorar la influencia atribuida a los contenidos digitales.</li>
            <li>Describir la percepción actual de la licenciatura.</li>
            <li>Identificar las diferencias percibidas entre expectativas y experiencia.</li>
        </ul>
        ${imagenSeccion("Objetivo.jpg", "Objetivos de la investigación")}
    `,

    hipotesis: `
        <h2>Hipótesis</h2>

        <p>
        A mayor exposición recordada a contenidos sobre
        Psicología en redes sociales antes del ingreso,
        mayor será la puntuación de influencia atribuida
        a dichas plataformas en la construcción de
        expectativas previas sobre la carrera.
        </p>

        <p>
        La hipótesis se plantea en términos de asociación
        entre variables y no implica una relación causal.
        </p>
        ${imagenSeccion("Hipotesis.webp", "Hipótesis de la investigación")}
    `,

    justificacion: `
       <h2>Importancia de la investigación</h2>

        <p>
        Las redes sociales se han convertido en espacios
        de consulta donde los jóvenes conocen diferentes
        profesiones y experiencias universitarias.
        </p>

        <p>
        Investigar su participación en la construcción
        de expectativas permite reflexionar sobre la
        orientación vocacional, el consumo crítico
        de contenidos digitales y el conocimiento
        de los campos de aplicación de la Psicología.
        </p>

        <p>
        Los resultados pueden aportar información
        para comprender cómo los estudiantes construyen
        su percepción de una profesión.
        </p>
        ${imagenSeccion("Justificacion.jpg", "Justificación")}
    `,

    metodo: `
        <h2>Metodología</h2>

        <p><strong>Enfoque:</strong> Cuantitativo.</p>

        <p><strong>Tipo:</strong> No experimental.</p>

        <p><strong>Alcance:</strong> Descriptivo-correlacional.</p>

        <p><strong>Diseño:</strong> Transversal y retrospectivo.</p>

        <p><strong>Participantes:</strong> 52 estudiantes.</p>

        <p><strong>Muestreo:</strong> No probabilístico por conveniencia.</p>

        <p><strong>Instrumento:</strong> Cuestionario de elaboración propia.</p>

        <h3>Procedimiento</h3>

        <p>
        Se recopilaron las respuestas mediante un cuestionario,
        posteriormente se organizaron y codificaron los datos
        para realizar el análisis correspondiente.
        </p>
        ${imagenSeccion("metodologia.webp", "Metodología")}
    `,

    conclusiones: `
        <h2>Conclusiones</h2>

        <p>
        Los resultados disponibles permiten reconocer
        que las redes sociales constituyen una fuente
        de información que puede participar en la
        construcción de expectativas sobre la
        Licenciatura en Psicología.
        </p>

        <p>
        La distribución observada muestra que el grado
        de influencia percibida varía entre los participantes.
        </p>

        <p>
        Es importante contrastar las representaciones
        digitales con la formación académica y los diferentes
        campos de aplicación de la Psicología.
        </p>
        ${imagenSeccion("conclusion.jpg", "Conclusiones")}
    `,

    cartelGrande: `
        <h2>Cartel científico</h2>
        <img
            src="Cartel.png"
            alt="Cartel científico de la investigación"
            class="cartel-grande"
        >
    `
};



function imagenSeccion(archivo, descripcion) {
    return `
        <div class="modal-imagen">
            <img
                src="${archivo}"
                alt="${descripcion}"
                onerror="
                    this.style.display='none';
                    this.parentElement.classList.add('sin-imagen');
                    this.nextElementSibling.style.display='block';
                "
            >

            <span class="texto-imagen">
                ESPACIO PARA IMAGEN REPRESENTATIVA
                <br><br>
                Archivo: ${archivo}
            </span>
        </div>
    `;
}


function abrirModal(nombre) {

    const modal = document.getElementById("modal");
    const contenidoModal = document.getElementById("contenidoModal");

    if (!modal || !contenidoModal) {
        console.error("No se encontró el elemento del modal.");
        return;
    }

    if (contenidos[nombre]) {
        contenidoModal.innerHTML = contenidos[nombre];
        modal.classList.add("activo");

        document.body.style.overflow = "hidden";
    } else {
        console.error("No existe el contenido:", nombre);
    }
}


function cerrarModal() {

    const modal = document.getElementById("modal");

    if (!modal) return;

    modal.classList.remove("activo");

    document.body.style.overflow = "auto";
}



document.addEventListener("click", function(event) {

    const modal = document.getElementById("modal");

    if (modal && event.target === modal) {
        cerrarModal();
    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        cerrarModal();
    }

});
