document.addEventListener('DOMContentLoaded', () => {
    const btnConfirmar = document.getElementById('btn-confirmar-salida');
    
    if (btnConfirmar) {
        btnConfirmar.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Sesión segura administrativa finalizada con éxito.');
            window.location.href = 'inicioSesion.html';
        });
    }
});