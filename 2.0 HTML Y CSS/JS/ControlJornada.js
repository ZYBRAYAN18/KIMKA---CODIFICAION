document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos de la interfaz a modificar
    const navNombre = document.getElementById('nav-nombre');
    const tituloNombre = document.getElementById('titulo-nombre');
    const inputHora = document.getElementById('hora-inicio');
    const inputFecha = document.getElementById('fecha-inicio');
    const formEntrada = document.getElementById('form-entrada');

    // 2. Recuperar la sesión activa guardada durante el inicio de sesión
    const sesionActiva = localStorage.getItem('kimuka_sesion_activa');

    if (sesionActiva) {
        // Reflejar el nombre real del operario registrado en el HTML
        if (navNombre) navNombre.textContent = sesionActiva;
        if (tituloNombre) tituloNombre.textContent = sesionActiva;
    } else {
        // En caso de que no existan datos de login previos
        if (navNombre) navNombre.textContent = "Sin Sesión";
        if (tituloNombre) tituloNombre.textContent = "Operario No Identificado";
    }

    // 3. Obtener la hora y fecha local actual de Colombia
    const fechaActual = new Date();

    // Formatear la fecha como YYYY-MM-DD requerida por el input type="date"
    const anio = fechaActual.getFullYear();
    const mes = String(fechaActual.getMonth() + 1).padStart(2, '0');
    const dia = String(fechaActual.getDate()).padStart(2, '0');
    const fechaFormateada = `${anio}-${mes}-${dia}`;

    // Formatear la hora como HH:MM requerida por el input type="time"
    const horas = String(fechaActual.getHours()).padStart(2, '0');
    const minutos = String(fechaActual.getMinutes()).padStart(2, '0');
    const horaFormateada = `${horas}:${minutos}`;

    // Inyectar los valores de tiempo real en los inputs del formulario
    if (inputFecha) inputFecha.value = fechaFormateada;
    if (inputHora) inputHora.value = horaFormateada;

    // 4. Capturar el envío del formulario al oprimir el botón
    if (formEntrada) {
        formEntrada.addEventListener('submit', (e) => {
            e.preventDefault();

            const registroAsistencia = {
                operario: sesionActiva || "Desconocido",
                fecha: inputFecha.value,
                horaEntrada: inputHora.value,
                idRegistro: 'JOR-' + Date.now()
            };

            // Almacenar en el historial de jornadas de Kimuka
            let historialJornadas = JSON.parse(localStorage.getItem('kimuka_jornadas')) || [];
            historialJornadas.push(registroAsistencia);
            localStorage.setItem('kimuka_jornadas', JSON.stringify(historialJornadas));

            alert(`¡Ingreso Autorizado!\nOperario: ${registroAsistencia.operario}\nHora: ${registroAsistencia.horaEntrada}`);

            // Redirigir al menú operativo de administración
            window.location.href = 'index.html';
        });
    }
});