document.addEventListener('DOMContentLoaded', () => {
    const btnMostrar = document.getElementById('btn-mostrar-form');
    const btnCancelar = document.getElementById('btn-cancelar');
    const seccionForm = document.getElementById('seccion-anadir-materiaPrima');
    const formRegistro = document.getElementById('form-materia-prima');
    const porUnidades = ['moldes', 'marquillas', 'cremalleras'];

    if (seccionForm) seccionForm.style.display = 'none';

    if (btnMostrar && seccionForm) {
        btnMostrar.addEventListener('click', () => {
            seccionForm.style.display = 'block';
            seccionForm.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (btnCancelar && seccionForm) {
        btnCancelar.addEventListener('click', () => {
            seccionForm.style.display = 'none';
            if (formRegistro) formRegistro.reset();
        });
    }

    if (formRegistro) {
        formRegistro.addEventListener('submit', (e) => {
            e.preventDefault();

            const categoria = document.getElementById('categoria-select').value;
            const nombre = document.getElementById('nombre-material').value.trim();
            const cantidad = parseFloat(document.getElementById('cantidad').value);
            const referenciaColor = document.getElementById('color-material').value.trim() || 'Ej: Negro Mate';
            const imagenInput = document.getElementById('imagen-material');
            const unidad = porUnidades.includes(categoria) ? "unidades" : "metros";

            const procesarYGuardar = (imgSrc) => {
                const nuevoItem = { 
                    id: 'INS-' + Date.now(),
                    nombre, 
                    cantidad, 
                    unidad, 
                    categoria, 
                    referenciaColor,
                    imagen: imgSrc 
                };
                
                const inventario = JSON.parse(localStorage.getItem('inventarioKimuka')) || [];
                inventario.push(nuevoItem);
                localStorage.setItem('inventarioKimuka', JSON.stringify(inventario));

                alert(`¡Material ${nombre} registrado con éxito en el stock!`);
                formRegistro.reset();
                if (seccionForm) seccionForm.style.display = 'none';

                // Avisar al script de filtrado que refresque la interfaz
                window.dispatchEvent(new Event('inventarioActualizado'));
            };

            if (imagenInput.files && imagenInput.files[0]) {
                const reader = new FileReader();
                reader.onload = (event) => procesarYGuardar(event.target.result);
                reader.readAsDataURL(imagenInput.files[0]);
            } else {
                procesarYGuardar("../img/default.png");
            }
        });
    }
});