document.getElementById('nuevo-id').readOnly = true;

// Delegación de eventos para la mutación y edición de registros analíticos
document.addEventListener('DOMContentLoaded', () => {
    const tablaPedidos = document.getElementById('tabla-pedidos');
    const seccionPedidoForm = document.getElementById('seccion-anadir-pedido');

    if (tablaPedidos) {
        tablaPedidos.addEventListener('click', (e) => {
            // Verificar si el click ocurrió en el botón del lápiz (o celda contenedora)
            const boton = e.target.closest('.btn-editar-pedido');
            if (!boton) return;

            const idPedido = boton.getAttribute('data-id');
            const pedidos = JSON.parse(localStorage.getItem('kimuka_pedidos')) || [];
            const pedidoEncontrado = pedidos.find(p => p.id === idPedido);

            if (pedidoEncontrado) {
                // Rellenar formulario operativo de forma síncrona
                document.getElementById('nuevo-cliente').value = pedidoEncontrado.cliente;
                document.getElementById('nuevo-correo').value = pedidoEncontrado.correo;
                document.getElementById('nuevo-id').value = pedidoEncontrado.id;
                document.getElementById('nueva-fecha').value = pedidoEncontrado.fecha;
                document.getElementById('nuevo-estado').value = pedidoEncontrado.estado;

                // Desplegar el panel visualmente
                if (seccionPedidoForm) {
                    seccionPedidoForm.style.display = 'block';
                    window.scrollTo({ top: seccionPedidoForm.offsetTop, behavior: 'smooth' });
                }
            }
        });
    }
});