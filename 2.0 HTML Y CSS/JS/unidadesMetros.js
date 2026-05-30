document.addEventListener('DOMContentLoaded', () => {
    const categoriaSelect = document.getElementById('categoria-select');
    const labelCantidad = document.getElementById('label-cantidad');
    const inputCantidad = document.getElementById('cantidad');
    const selectorCantidadInterno = document.getElementById('filtro-cantidad');
    const filtroCategoriaTop = document.getElementById('filtro-categoria-top');
    const filtroCantidadTop = document.getElementById('filtro-cantidad-top');

    const porUnidades = ['moldes', 'marquillas', 'cremalleras'];

    // 1. Control dinámico dentro del formulario de Añadir Insumo
    if (categoriaSelect) {
        categoriaSelect.addEventListener('change', (e) => {
            const valor = e.target.value;
            const esUnidad = porUnidades.includes(valor);
            
            // Cambiar textos del Label y Placeholder de Cantidad
            labelCantidad.innerText = esUnidad ? "CANTIDAD (UNIDADES)" : "CANTIDAD (METROS)";
            inputCantidad.placeholder = esUnidad ? "Ej: 50" : "Ej: 15.5";

            // Mutar el selector interno del formulario de ingreso
            const tipo = esUnidad ? "unidades" : "metros";
            if (selectorCantidadInterno) {
                selectorCantidadInterno.innerHTML = `
                    <option value="todos">Todos</option>
                    <option value="5">Más de 5 ${tipo}</option>
                    <option value="15">Más de 15 ${tipo}</option>
                    <option value="30">Más de 30 ${tipo}</option>
                `;
            }
        });
    }

    // 2. Control dinámico en la barra de búsqueda superior (Toolbar Filtros)
    if (filtroCategoriaTop && filtroCantidadTop) {
        filtroCategoriaTop.addEventListener('change', (e) => {
            const valor = e.target.value;
            const tipoTop = porUnidades.includes(valor) ? "unidades" : (valor === "todos" ? "unidades/metros" : "metros");
            
            filtroCantidadTop.innerHTML = `
                <option value="todos">Todos los stock</option>
                <option value="5">Más de 5 ${tipoTop}</option>
                <option value="25">Más de 25 ${tipoTop}</option>
                <option value="50">Más de 50 ${tipoTop}</option>
            `;
        });
    }
});