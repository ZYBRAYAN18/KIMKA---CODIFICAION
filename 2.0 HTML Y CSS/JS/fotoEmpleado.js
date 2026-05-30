// Captura y renderizado de recursos multimedia en el cliente
document.addEventListener('DOMContentLoaded', () => {
    const fotoInput = document.getElementById('foto-input');
    const vistaPrevia = document.getElementById('vista-previa');

    if (fotoInput && vistaPrevia) {
        fotoInput.addEventListener('change', (e) => {
            const archivo = e.target.files[0];
            
            if (archivo) {
                // Validar que el archivo sea una imagen
                if (!archivo.type.startsWith('image/')) {
                    alert('El archivo seleccionado debe ser una imagen.');
                    return;
                }

                const lector = new FileReader();
                lector.onload = (evento) => {
                    vistaPrevia.src = evento.target.result;
                };
                lector.readAsDataURL(archivo);
            }
        });
    }
});