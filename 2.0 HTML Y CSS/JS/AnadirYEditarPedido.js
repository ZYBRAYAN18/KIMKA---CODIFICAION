// CRUD Operativo: Creación de Órdenes de Confección
document.addEventListener('DOMContentLoaded', () => {
    const btnMostrarForm = document.getElementById('btn-mostrar-form');
    const seccionPedido = document.getElementById('seccion-anadir-pedido');
    const btnCancelar = document.getElementById('btn-cancelar-pedido');
    const formPedido = document.getElementById('form-nuevo-pedido');

    if (seccionPedido) seccionPedido.style.display = 'none';

    if (btnMostrarForm && seccionPedido) {
        btnMostrarForm.addEventListener('click', () => {
            seccionPedido.style.display = seccionPedido.style.display === 'none' ? 'block' : 'none';
        });
    }

    if (btnCancelar && seccionPedido) {
        btnCancelar.addEventListener('click', () => {
            seccionPedido.style.display = 'none';
            if (formPedido) formPedido.reset();
        });
    }

    if (formPedido) {
        formPedido.addEventListener('submit', (e) => {
            e.preventDefault();

            const nuevoPedido = {
                cliente: document.getElementById('nuevo-cliente').value,
                correo: document.getElementById('nuevo-correo').value,
                id: document.getElementById('nuevo-id').value,
                fecha: document.getElementById('nueva-fecha').value,
                estado: document.getElementById('nuevo-estado').value
            };

            let pedidos = JSON.parse(localStorage.getItem('kimuka_pedidos')) || [];
            
            // Si el ID ya existe, es una edición, de lo contrario es una inserción
            const index = pedidos.findIndex(p => p.id === nuevoPedido.id);
            if (index !== -1) {
                pedidos[index] = nuevoPedido; // Reemplaza/Edita
                alert('Pedido actualizado con éxito.');
            } else {
                pedidos.push(nuevoPedido); // Crea nuevo
                alert('Pedido registrado en el libro operativo.');
            }

            localStorage.setItem('kimuka_pedidos', JSON.stringify(pedidos));
            formPedido.reset();
            seccionPedido.style.display = 'none';

            // Propagar cambio global
            window.dispatchEvent(new Event('pedidosActualizados'));
        });
    }
});