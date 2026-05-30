document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('contenedor-inventario');
    const filtroCat = document.getElementById('filtro-categoria-top');
    const filtroCant = document.getElementById('filtro-cantidad-top');
    const buscador = document.getElementById('input-busqueda');

    function renderizarInventario() {
        if (!contenedor) return;
        contenedor.innerHTML = ''; // Vaciar la grilla

        const inventario = JSON.parse(localStorage.getItem('inventarioKimuka')) || [];
        const buscaValue = buscador ? buscador.value.toLowerCase().trim() : '';
        const catValue = filtroCat ? filtroCat.value.toLowerCase() : 'todos';
        const cantValue = filtroCant ? filtroCant.value : 'todos';

        // Filtrado lógico multidimensional
        const itemsFiltrados = inventario.filter(item => {
            const coincideNombre = buscaValue === "" || item.nombre.toLowerCase().includes(buscaValue);
            const coincideCat = catValue === "todos" || item.categoria === catValue;
            
            let coincideCant = true;
            if (cantValue !== "todos") {
                coincideCant = item.cantidad >= parseFloat(cantValue);
            }

            return coincideNombre && coincideCat && coincideCant;
        });

        if (itemsFiltrados.length === 0) {
            contenedor.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; padding: 20px;">No se encontraron materiales con los filtros seleccionados.</p>`;
            return;
        }

        // Construcción limpia de las tarjetas de materiales
        itemsFiltrados.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card-materia-prima'; // Usa tus estilos css nativos
            card.setAttribute('data-categoria', item.categoria);
            
            card.innerHTML = `
                <h2>${item.nombre}</h2>
                <span class="badge-cantidad">${item.cantidad} ${item.unidad}</span>
                <p style="font-size: 0.85em; color: #aaa; margin: 4px 0;">Ref: ${item.referenciaColor}</p>
                <div class="image-wrapper-stock" style="margin-t: 10px;">
                    <img src="${item.imagen}" alt="${item.nombre}" style="width: 100%; border-radius: 4px;">
                </div>
            `;
            contenedor.appendChild(card);
        });
    }

    // Escuchadores reactivos para renderizado automático
    if (buscador) buscador.addEventListener('input', renderizarInventario);
    if (filtroCat) filtroCat.addEventListener('change', renderizarInventario);
    if (filtroCant) filtroCant.addEventListener('change', renderizarInventario);
    
    // Escuchar actualizaciones cuando se agregue un material nuevo
    window.addEventListener('inventarioActualizado', renderizarInventario);

    // Inicialización automática de la tabla al abrir la pestaña
    renderizarInventario();
});