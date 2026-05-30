document.addEventListener('DOMContentLoaded', () => {
    const formLogin = document.getElementById('form-login');

    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();

            // 1. Capturar los valores ingresados por el usuario en el Login
            const rolSeleccionado = document.getElementById('rol-selector').value;
            const correoIngresado = document.getElementById('user-email').value.trim().toLowerCase();
            const passwordIngresada = document.getElementById('user-pass').value;

            // 2. Extraer la lista de usuarios desde LocalStorage
            const usuariosRegistrados = JSON.parse(localStorage.getItem('kimuka_usuarios')) || [];

            // 3. AQUÍ SE DECLARA LA VARIABLE (Esto es lo que te faltaba)
            // Buscamos si en la lista hay un usuario con los mismos datos ingresados
            const usuarioValido = usuariosRegistrados.find(user => 
                user.correo === correoIngresado && 
                user.password === passwordIngresada && 
                user.rol === rolSeleccionado
            );

            // 4. Ahora el "if" sí funcionará porque "usuarioValido" ya existe arriba
            if (usuarioValido) {
                // Mostrar mensaje de éxito al usuario
                alert(`¡Autenticación Exitosa! Bienvenido de nuevo, ${usuarioValido.nombre}.`);
                
                // GUARDAR SESIÓN ACTIVA: Empaquetamos nombres y apellidos reales
                const nombreCompleto = `${usuarioValido.nombre} ${usuarioValido.apellido}`;
                localStorage.setItem('kimuka_sesion_activa', nombreCompleto);
                
                // Enrutamiento dinámico según el rol jerárquico guardado en el registro
                if (usuarioValido.rol === 'administrador') {
                    window.location.href = 'index.html'; // Panel total del Administrador
                } else if (usuarioValido.rol === 'empleado') {
                    window.location.href = 'registroHorasE.html'; // Tu vista automatizada de Hora de Inicio
                }
            } else {
                // Es vital tener este "else" para advertir si los datos no coinciden
                alert('Acceso Denegado: El correo, la contraseña o el rol seleccionado no son correctos.');
            }
        });
    }
});