document.addEventListener('DOMContentLoaded', () => {
    const formPersonal = document.getElementById('form-personal');
    const inputFecha = document.getElementById('emp-fecha');

    // Autocompletar la fecha actual del año 2026 por comodidad del operario
    if (inputFecha) {
        inputFecha.value = new Date().toISOString().split('T')[0];
    }

    if (formPersonal) {
        formPersonal.addEventListener('submit', (e) => {
            e.preventDefault();

            // Captura estructurada de datos de la UI
            const nuevoUsuario = {
                nombre: document.getElementById('emp-nombre').value.trim(),
                apellido: document.getElementById('emp-apellido').value.trim(),
                edad: document.getElementById('emp-edad').value,
                correo: document.getElementById('emp-correo').value.trim().toLowerCase(),
                celular: document.getElementById('emp-celular').value.trim(),
                fecha: document.getElementById('emp-fecha').value,
                rol: document.getElementById('emp-cargo').value,
                password: document.getElementById('emp-password').value // Clave vinculada
            };

            // Extraer base de datos local de credenciales existentes o inicializarla
            let usuariosRegistrados = JSON.parse(localStorage.getItem('kimuka_usuarios')) || [];

            // Validar si el correo ya existe en el sistema para evitar duplicados
            const existe = usuariosRegistrados.some(user => user.correo === nuevoUsuario.correo);
            if (existe) {
                alert('Error: Este correo electrónico ya se encuentra registrado en Kimuka.');
                return;
            }

            // Persistencia limpia de datos
            usuariosRegistrados.push(nuevoUsuario);
            localStorage.setItem('kimuka_usuarios', JSON.stringify(usuariosRegistrados));

            alert('¡Registro de Personal Completado con Éxito! Redirigiendo al acceso corporativo...');
            
            // Redirección limpia controlada por el controlador de eventos
            window.location.href = 'inicioSesion.html';
        });
    }
});